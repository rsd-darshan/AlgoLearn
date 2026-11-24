"use client";

import { DrawingTool } from "@/lib/focus-zone/types";
import { Pencil, Square, Type, Eraser, Hand } from "lucide-react";

interface DrawingToolbarProps {
  selectedTool: DrawingTool;
  onToolChange: (tool: DrawingTool) => void;
  strokeColor: string;
  fillColor: string;
  strokeWidth: number;
  onStrokeColorChange: (color: string) => void;
  onFillColorChange: (color: string) => void;
  onStrokeWidthChange: (width: number) => void;
  onClear?: () => void;
  onExport?: () => void;
}

const tools = [
  { tool: "hand", icon: Hand },
  { tool: "pencil", icon: Pencil },
  { tool: "shape", icon: Square },
  { tool: "text", icon: Type },
  { tool: "eraser", icon: Eraser },
];

export function DrawingToolbar({
  selectedTool,
  onToolChange,
  strokeColor,
  fillColor,
  strokeWidth,
  onStrokeColorChange,
  onFillColorChange,
  onStrokeWidthChange,
}: DrawingToolbarProps) {
  return (
    <div className="flex items-center gap-3">
      {/* Tools */}
      <div className="flex gap-1">
        {tools.map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.tool}
              onClick={() => onToolChange(t.tool as DrawingTool)}
              className={`p-2 rounded-lg transition-all ${
                selectedTool === t.tool
                  ? "bg-blue-100 text-blue-600"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
              title={t.tool}
            >
              <Icon className="h-4 w-4" />
            </button>
          );
        })}
      </div>

      {/* Divider */}
      <div className="w-px h-4 bg-gray-300 mx-1" />

      {/* Stroke Color */}
      <input
        type="color"
        value={strokeColor}
        onChange={(e) => onStrokeColorChange(e.target.value)}
        className="w-5 h-5 rounded cursor-pointer border border-gray-300"
        title="Stroke color"
      />

      {/* Fill Color */}
      <input
        type="color"
        value={fillColor}
        onChange={(e) => onFillColorChange(e.target.value)}
        className="w-5 h-5 rounded cursor-pointer border border-gray-300"
        title="Fill color"
      />
    </div>
  );
}
