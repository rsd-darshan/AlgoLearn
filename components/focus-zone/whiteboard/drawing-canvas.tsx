"use client";

import { useEffect, useRef, useState } from "react";
import { useFocusZone } from "@/lib/focus-zone/focus-context";
import { DrawingTool, DrawingPoint } from "@/lib/focus-zone/types";

interface DrawingCanvasProps {
  selectedTool: DrawingTool;
  strokeColor: string;
  fillColor: string;
  strokeWidth: number;
  zoom: number;
}

export function DrawingCanvas({
  selectedTool,
  strokeColor,
  fillColor,
  strokeWidth,
  zoom,
}: DrawingCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { session } = useFocusZone();
  const [isDrawing, setIsDrawing] = useState(false);
  const [currentPoints, setCurrentPoints] = useState<DrawingPoint[]>([]);

  // Initialize canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    canvas.width = canvas.offsetWidth * window.devicePixelRatio;
    canvas.height = canvas.offsetHeight * window.devicePixelRatio;

    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }

    redrawCanvas();
  }, []);

  const redrawCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw existing elements from all visible layers
    session.whiteboard.layers.forEach((layer) => {
      if (layer.visible) {
        layer.elements.forEach((element) => {
          // Simple rendering - in production would use proper drawing engine
          if ("points" in element) {
            ctx.strokeStyle = element.color;
            ctx.lineWidth = element.strokeWidth;
            ctx.globalAlpha = element.opacity;

            const points = element.points;
            if (points.length > 0) {
              ctx.beginPath();
              ctx.moveTo(points[0].x, points[0].y);
              points.forEach((p) => ctx.lineTo(p.x, p.y));
              ctx.stroke();
            }
          }
        });
      }
    });

    ctx.globalAlpha = 1;
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (selectedTool === "eraser") return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    setIsDrawing(true);
    setCurrentPoints([{ x, y, pressure: 1, timestamp: Date.now() }]);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing || selectedTool === "eraser") return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    setCurrentPoints((prev) => [...prev, { x, y, pressure: 1, timestamp: Date.now() }]);

    // Draw real-time line
    const ctx = canvas.getContext("2d");
    if (ctx && currentPoints.length > 0) {
      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = strokeWidth;
      ctx.globalAlpha = 1;
      ctx.beginPath();
      const last = currentPoints[currentPoints.length - 1];
      ctx.moveTo(last.x, last.y);
      ctx.lineTo(x, y);
      ctx.stroke();
    }
  };

  const handleMouseUp = () => {
    if (!isDrawing) return;

    setIsDrawing(false);

    // Save stroke to session (would be implemented fully)
    if (currentPoints.length > 1) {
      // Add to drawing session
      redrawCanvas();
    }

    setCurrentPoints([]);
  };

  return (
    <div className="w-full h-full bg-white overflow-hidden">
      <canvas
        ref={canvasRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        className="w-full h-full cursor-crosshair"
        style={{
          transform: `scale(${zoom})`,
          transformOrigin: "top left",
          transition: selectedTool === "pencil" ? "none" : "cursor 0.2s",
        }}
      />
    </div>
  );
}
