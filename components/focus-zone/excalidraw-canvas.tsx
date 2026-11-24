"use client";

import { useEffect, useRef, useState } from "react";
import { DrawingTool } from "@/lib/focus-zone/types";

interface Element {
  id: string;
  type: "pencil" | "rectangle" | "text";
  points?: Array<{ x: number; y: number }>;
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  color: string;
  fillColor: string;
  strokeWidth: number;
  text?: string;
}

interface ExcalidrawCanvasProps {
  selectedTool: DrawingTool;
  strokeColor: string;
  fillColor: string;
  strokeWidth: number;
  zoom: number;
  panX: number;
  panY: number;
  onZoomChange: (zoom: number) => void;
  onPanChange: (x: number, y: number) => void;
}

export function ExcalidrawCanvas({
  selectedTool,
  strokeColor,
  fillColor,
  strokeWidth,
  zoom,
  panX,
  panY,
  onZoomChange,
  onPanChange,
}: ExcalidrawCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [isPanning, setIsPanning] = useState(false);
  const [startX, setStartX] = useState(0);
  const [startY, setStartY] = useState(0);
  const [lastPanX, setLastPanX] = useState(0);
  const [lastPanY, setLastPanY] = useState(0);
  const [elements, setElements] = useState<Element[]>([]);
  const [currentElement, setCurrentElement] = useState<Element | null>(null);

  // Initialize canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const parent = canvas.parentElement;
    if (!parent) return;

    const rect = parent.getBoundingClientRect();
    canvas.width = rect.width;
    canvas.height = rect.height;

    const handleResize = () => {
      const newRect = parent.getBoundingClientRect();
      if (!newRect) return;
      canvas.width = newRect.width;
      canvas.height = newRect.height;
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Redraw canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.save();

    // Apply zoom and pan transformation
    ctx.translate(canvas.width / 2, canvas.height / 2);
    ctx.scale(zoom, zoom);
    ctx.translate(panX, panY);
    ctx.translate(-canvas.width / 2, -canvas.height / 2);

    // Draw grid
    drawGrid(ctx);

    // Draw all elements
    elements.forEach((el) => drawElement(ctx, el));

    // Draw current element being drawn
    if (currentElement) {
      drawElement(ctx, currentElement);
    }

    ctx.restore();
  }, [zoom, panX, panY, elements, currentElement]);

  const drawGrid = (ctx: CanvasRenderingContext2D) => {
    const gridSize = 20;
    ctx.strokeStyle = "#f0f0f0";
    ctx.lineWidth = 0.5 / zoom;

    const offsetX = panX % gridSize;
    const offsetY = panY % gridSize;

    for (let x = -5000; x < 5000; x += gridSize) {
      ctx.beginPath();
      ctx.moveTo(x + offsetX, -5000);
      ctx.lineTo(x + offsetX, 5000);
      ctx.stroke();
    }

    for (let y = -5000; y < 5000; y += gridSize) {
      ctx.beginPath();
      ctx.moveTo(-5000, y + offsetY);
      ctx.lineTo(5000, y + offsetY);
      ctx.stroke();
    }
  };

  const drawElement = (ctx: CanvasRenderingContext2D, el: Element) => {
    if (el.type === "pencil" && el.points) {
      ctx.strokeStyle = el.color;
      ctx.lineWidth = el.strokeWidth / zoom;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.beginPath();
      ctx.moveTo(el.points[0].x, el.points[0].y);
      for (let i = 1; i < el.points.length; i++) {
        ctx.lineTo(el.points[i].x, el.points[i].y);
      }
      ctx.stroke();
    } else if (el.type === "rectangle" && el.x !== undefined) {
      ctx.fillStyle = el.fillColor || "transparent";
      if (el.fillColor && el.fillColor !== "transparent") {
        ctx.fillRect(el.x, el.y!, el.width!, el.height!);
      }
      ctx.strokeStyle = el.color;
      ctx.lineWidth = el.strokeWidth / zoom;
      ctx.strokeRect(el.x, el.y!, el.width!, el.height!);
    } else if (el.type === "text" && el.text) {
      ctx.fillStyle = el.color;
      ctx.font = `16px Arial`;
      ctx.fillText(el.text, el.x!, el.y!);
    }
  };

  const screenToCanvas = (screenX: number, screenY: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };

    const rect = canvas.getBoundingClientRect();
    const x = screenX - rect.left;
    const y = screenY - rect.top;

    const canvasX = (x - canvas.width / 2) / zoom + canvas.width / 2 - panX;
    const canvasY = (y - canvas.height / 2) / zoom + canvas.height / 2 - panY;

    return { x: canvasX, y: canvasY };
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    // Hand tool, Space + drag, or middle mouse = pan
    if (e.button === 1 || (e.button === 0 && e.shiftKey) || (e.button === 0 && selectedTool === "hand")) {
      setIsPanning(true);
      setLastPanX(e.clientX);
      setLastPanY(e.clientY);
      return;
    }

    if (e.button !== 0) return;
    if (selectedTool === "hand") return;

    const pos = screenToCanvas(e.clientX, e.clientY);
    setStartX(pos.x);
    setStartY(pos.y);
    setIsDrawing(true);

    if (selectedTool === "pencil") {
      setCurrentElement({
        id: `el-${Date.now()}`,
        type: "pencil",
        points: [{ x: pos.x, y: pos.y }],
        color: strokeColor,
        fillColor: fillColor,
        strokeWidth: strokeWidth,
      });
    } else if (selectedTool === "shape") {
      setCurrentElement({
        id: `el-${Date.now()}`,
        type: "rectangle",
        x: pos.x,
        y: pos.y,
        width: 0,
        height: 0,
        color: strokeColor,
        fillColor: fillColor,
        strokeWidth: strokeWidth,
      });
    } else if (selectedTool === "eraser") {
      const tolerance = 15;
      setElements(
        elements.filter((el) => {
          if (el.type === "pencil" && el.points) {
            return !el.points.some(
              (p) => Math.hypot(p.x - pos.x, p.y - pos.y) < tolerance
            );
          } else if (el.type === "rectangle" && el.x !== undefined) {
            return !(
              pos.x >= el.x &&
              pos.x <= el.x + el.width! &&
              pos.y >= el.y! &&
              pos.y <= el.y! + el.height!
            );
          }
          return true;
        })
      );
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (isPanning) {
      const deltaX = (e.clientX - lastPanX) / zoom;
      const deltaY = (e.clientY - lastPanY) / zoom;
      onPanChange(panX + deltaX, panY + deltaY);
      setLastPanX(e.clientX);
      setLastPanY(e.clientY);
      return;
    }

    if (!isDrawing) return;

    const pos = screenToCanvas(e.clientX, e.clientY);

    if (selectedTool === "pencil" && currentElement?.type === "pencil") {
      setCurrentElement({
        ...currentElement,
        points: [...(currentElement.points || []), { x: pos.x, y: pos.y }],
      });
    } else if (selectedTool === "shape" && currentElement?.type === "rectangle") {
      setCurrentElement({
        ...currentElement,
        width: pos.x - startX,
        height: pos.y - startY,
        x: Math.min(startX, pos.x),
        y: Math.min(startY, pos.y),
      });
    }
  };

  const handleMouseUp = () => {
    if (isPanning) {
      setIsPanning(false);
      return;
    }

    if (isDrawing && currentElement) {
      setElements([...elements, currentElement]);
      setCurrentElement(null);
      setIsDrawing(false);
    }
  };

  const handleWheel = (e: React.WheelEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    const zoomDelta = e.deltaY > 0 ? 0.9 : 1.1;
    const newZoom = Math.max(0.1, Math.min(zoom * zoomDelta, 5));
    onZoomChange(newZoom);
  };

  return (
    <canvas
      ref={canvasRef}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onWheel={handleWheel}
      className="absolute inset-0 bg-white"
      style={{
        cursor: isPanning ? "grabbing" : selectedTool === "hand" ? "grab" : selectedTool === "pencil" || selectedTool === "shape" ? "crosshair" : "default",
      }}
    />
  );
}
