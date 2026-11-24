"use client";

import { useEffect, useRef, useState } from "react";
import { DrawingTool } from "@/lib/focus-zone/types";

interface DrawingCanvasProps {
  selectedTool: DrawingTool;
  strokeColor: string;
  fillColor: string;
  strokeWidth: number;
}

export function DrawingCanvas({
  selectedTool,
  strokeColor,
  fillColor,
  strokeWidth,
}: DrawingCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [startX, setStartX] = useState(0);
  const [startY, setStartY] = useState(0);
  const [imageData, setImageData] = useState<ImageData | null>(null);

  // Initialize canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.parentElement?.getBoundingClientRect();
    if (!rect) return;

    canvas.width = rect.width;
    canvas.height = rect.height;

    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }

    window.addEventListener("resize", () => {
      const newRect = canvas.parentElement?.getBoundingClientRect();
      if (!newRect) return;
      canvas.width = newRect.width;
      canvas.height = newRect.height;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }
    });
  }, []);

  const getContext = () => canvasRef.current?.getContext("2d");
  const getCanvas = () => canvasRef.current;

  const drawLine = (fromX: number, fromY: number, toX: number, toY: number) => {
    const ctx = getContext();
    if (!ctx) return;

    ctx.strokeStyle = strokeColor;
    ctx.lineWidth = strokeWidth;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(fromX, fromY);
    ctx.lineTo(toX, toY);
    ctx.stroke();
  };

  const drawRectangle = (fromX: number, fromY: number, toX: number, toY: number) => {
    const ctx = getContext();
    if (!ctx) return;

    const width = toX - fromX;
    const height = toY - fromY;

    ctx.fillStyle = fillColor;
    ctx.fillRect(fromX, fromY, width, height);

    ctx.strokeStyle = strokeColor;
    ctx.lineWidth = strokeWidth;
    ctx.strokeRect(fromX, fromY, width, height);
  };

  const redrawCanvas = () => {
    const canvas = getCanvas();
    const ctx = getContext();
    if (!canvas || !ctx) return;

    if (imageData) {
      ctx.putImageData(imageData, 0, 0);
    }
  };

  const saveCanvasState = () => {
    const canvas = getCanvas();
    const ctx = getContext();
    if (!canvas || !ctx) return;
    setImageData(ctx.getImageData(0, 0, canvas.width, canvas.height));
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (selectedTool === "text") return;

    const canvas = getCanvas();
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    setStartX(x);
    setStartY(y);
    setIsDrawing(true);

    saveCanvasState();
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;

    const canvas = getCanvas();
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    redrawCanvas();

    if (selectedTool === "pencil") {
      drawLine(startX, startY, x, y);
      setStartX(x);
      setStartY(y);
    } else if (selectedTool === "shape") {
      drawRectangle(startX, startY, x, y);
    }
  };

  const handleMouseUp = () => {
    setIsDrawing(false);
    saveCanvasState();
  };

  const handleMouseLeave = () => {
    if (isDrawing) {
      setIsDrawing(false);
      saveCanvasState();
    }
  };

  return (
    <canvas
      ref={canvasRef}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseLeave}
      className="absolute inset-0 bg-white cursor-crosshair"
      style={{
        pointerEvents: selectedTool === "pencil" || selectedTool === "shape" ? "auto" : "none",
      }}
    />
  );
}
