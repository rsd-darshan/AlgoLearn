"use client";

import { WhiteboardLayer } from "@/lib/focus-zone/types";
import { Button } from "@/components/ui/button";
import { Eye, EyeOff, Lock, LockOpen, Trash2 } from "lucide-react";

interface LayerPanelProps {
  layers: WhiteboardLayer[];
  onDeleteLayer: (layerId: string) => void;
  onReorderLayers: (layers: WhiteboardLayer[]) => void;
}

export function LayerPanel({ layers, onDeleteLayer, onReorderLayers }: LayerPanelProps) {
  const toggleVisibility = (layerId: string) => {
    const newLayers = layers.map((l) =>
      l.id === layerId ? { ...l, visible: !l.visible } : l
    );
    onReorderLayers(newLayers);
  };

  const toggleLock = (layerId: string) => {
    const newLayers = layers.map((l) =>
      l.id === layerId ? { ...l, locked: !l.locked } : l
    );
    onReorderLayers(newLayers);
  };

  const moveLayerUp = (layerId: string) => {
    const index = layers.findIndex((l) => l.id === layerId);
    if (index < layers.length - 1) {
      const newLayers = [...layers];
      [newLayers[index], newLayers[index + 1]] = [newLayers[index + 1], newLayers[index]];
      onReorderLayers(newLayers);
    }
  };

  const moveLayerDown = (layerId: string) => {
    const index = layers.findIndex((l) => l.id === layerId);
    if (index > 0) {
      const newLayers = [...layers];
      [newLayers[index], newLayers[index - 1]] = [newLayers[index - 1], newLayers[index]];
      onReorderLayers(newLayers);
    }
  };

  return (
    <div className="space-y-1 p-3">
      {layers.map((layer) => (
        <div
          key={layer.id}
          className="flex items-center gap-2 p-2 rounded-lg border bg-card hover:bg-accent/50 transition-colors"
        >
          <Button
            size="sm"
            variant="ghost"
            onClick={() => toggleVisibility(layer.id)}
            className="px-1"
          >
            {layer.visible ? (
              <Eye className="h-4 w-4" />
            ) : (
              <EyeOff className="h-4 w-4 opacity-50" />
            )}
          </Button>

          <Button
            size="sm"
            variant="ghost"
            onClick={() => toggleLock(layer.id)}
            className="px-1"
          >
            {layer.locked ? (
              <Lock className="h-4 w-4" />
            ) : (
              <LockOpen className="h-4 w-4 opacity-50" />
            )}
          </Button>

          <span className="text-sm font-medium flex-1">{layer.name}</span>

          <div className="flex gap-1">
            <Button
              size="sm"
              variant="ghost"
              onClick={() => moveLayerUp(layer.id)}
              className="px-1 text-xs"
            >
              ↑
            </Button>
            <Button
              size="sm"
              variant="ghost"
              onClick={() => moveLayerDown(layer.id)}
              className="px-1 text-xs"
            >
              ↓
            </Button>
            <Button
              size="sm"
              variant="ghost"
              onClick={() => onDeleteLayer(layer.id)}
              className="px-1 text-destructive hover:bg-destructive/10"
              disabled={layers.length === 1}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      ))}
    </div>
  );
}
