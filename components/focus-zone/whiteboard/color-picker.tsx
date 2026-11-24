"use client";

import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

interface ColorPickerProps {
  strokeColor: string;
  fillColor: string;
  onStrokeColorChange: (color: string) => void;
  onFillColorChange: (color: string) => void;
}

const presetColors = [
  "#000000",
  "#FFFFFF",
  "#EF4444",
  "#F97316",
  "#FBBF24",
  "#22C55E",
  "#0EA5E9",
  "#3B82F6",
  "#8B5CF6",
  "#EC4899",
];

export function ColorPicker({
  strokeColor,
  fillColor,
  onStrokeColorChange,
  onFillColorChange,
}: ColorPickerProps) {
  const [showStrokePresets, setShowStrokePresets] = useState(false);
  const [showFillPresets, setShowFillPresets] = useState(false);

  return (
    <div className="flex items-center gap-2">
      {/* Stroke color */}
      <div className="relative">
        <Tooltip>
          <TooltipTrigger
            render={
              <div className="flex items-center">
                <input
                  type="color"
                  value={strokeColor}
                  onChange={(e) => onStrokeColorChange(e.target.value)}
                  className="h-8 w-8 cursor-pointer rounded border border-border"
                />
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => setShowStrokePresets(!showStrokePresets)}
                  className="px-1"
                >
                  <ChevronDown className="h-3 w-3" />
                </Button>
              </div>
            }
          />
          <TooltipContent>Stroke color</TooltipContent>
        </Tooltip>

        {showStrokePresets && (
          <div className="absolute top-full left-0 mt-1 grid grid-cols-5 gap-1 bg-popover p-2 rounded-lg border z-50">
            {presetColors.map((color) => (
              <button
                key={color}
                className="h-6 w-6 rounded border border-border hover:scale-110 transition-transform cursor-pointer"
                style={{ backgroundColor: color }}
                onClick={() => {
                  onStrokeColorChange(color);
                  setShowStrokePresets(false);
                }}
              />
            ))}
          </div>
        )}
      </div>

      {/* Fill color */}
      <div className="relative">
        <Tooltip>
          <TooltipTrigger
            render={
              <div className="flex items-center">
                <input
                  type="color"
                  value={fillColor}
                  onChange={(e) => onFillColorChange(e.target.value)}
                  className="h-8 w-8 cursor-pointer rounded border border-border"
                />
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => setShowFillPresets(!showFillPresets)}
                  className="px-1"
                >
                  <ChevronDown className="h-3 w-3" />
                </Button>
              </div>
            }
          />
          <TooltipContent>Fill color</TooltipContent>
        </Tooltip>

        {showFillPresets && (
          <div className="absolute top-full left-0 mt-1 grid grid-cols-5 gap-1 bg-popover p-2 rounded-lg border z-50">
            {presetColors.map((color) => (
              <button
                key={color}
                className="h-6 w-6 rounded border border-border hover:scale-110 transition-transform cursor-pointer"
                style={{ backgroundColor: color }}
                onClick={() => {
                  onFillColorChange(color);
                  setShowFillPresets(false);
                }}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
