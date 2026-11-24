"use client";

import { DrawingTool } from "@/lib/focus-zone/types";
import { Button } from "@/components/ui/button";
import {
  Pencil,
  Type,
  Square,
  StickyNote,
  GitBranch,
  Boxes,
  Eraser,
} from "lucide-react";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

interface ToolPaletteProps {
  selectedTool: DrawingTool;
  onToolChange: (tool: DrawingTool) => void;
}

const tools: Array<{
  tool: DrawingTool;
  icon: React.ReactNode;
  label: string;
  shortcut: string;
}> = [
  { tool: "pencil", icon: <Pencil className="h-4 w-4" />, label: "Pencil", shortcut: "P" },
  { tool: "text", icon: <Type className="h-4 w-4" />, label: "Text", shortcut: "T" },
  { tool: "shape", icon: <Square className="h-4 w-4" />, label: "Shape", shortcut: "S" },
  { tool: "sticky-note", icon: <StickyNote className="h-4 w-4" />, label: "Sticky Note", shortcut: "N" },
  { tool: "mind-map", icon: <GitBranch className="h-4 w-4" />, label: "Mind Map", shortcut: "M" },
  { tool: "flowchart", icon: <Boxes className="h-4 w-4" />, label: "Flowchart", shortcut: "F" },
  { tool: "eraser", icon: <Eraser className="h-4 w-4" />, label: "Eraser", shortcut: "E" },
];

export function ToolPalette({ selectedTool, onToolChange }: ToolPaletteProps) {
  return (
    <div className="flex items-center gap-1">
      {tools.map(({ tool, icon, label, shortcut }) => (
        <Tooltip key={tool}>
          <TooltipTrigger
            render={
              <Button
                size="sm"
                variant={selectedTool === tool ? "default" : "ghost"}
                onClick={() => onToolChange(tool)}
                className="gap-1"
              >
                {icon}
              </Button>
            }
          />
          <TooltipContent side="bottom" sideOffset={4}>
            {label} <kbd className="ml-2 text-xs opacity-70">{shortcut}</kbd>
          </TooltipContent>
        </Tooltip>
      ))}
    </div>
  );
}
