"use client";

import { useState } from "react";
import { useFocusZone } from "@/lib/focus-zone/focus-context";
import { DrawingTool, WhiteboardLayer } from "@/lib/focus-zone/types";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  RotateCcw,
  RotateCw,
  Download,
  Layers,
  Plus,
  Trash2,
} from "lucide-react";
import { DrawingCanvas } from "./drawing-canvas";
import { ToolPalette } from "./tool-palette";
import { ColorPicker } from "./color-picker";
import { LayerPanel } from "./layer-panel";
import { exportDrawingAsImage, downloadFile } from "@/lib/focus-zone/storage";

export function WhiteboardContainer() {
  const { session, updateSession } = useFocusZone();
  const [selectedTool, setSelectedTool] = useState<DrawingTool>("pencil");
  const [strokeColor, setStrokeColor] = useState("#000000");
  const [fillColor, setFillColor] = useState("#ffffff");
  const [strokeWidth, setStrokeWidth] = useState(2);
  const [undoStack, setUndoStack] = useState<WhiteboardLayer[][]>([]);
  const [redoStack, setRedoStack] = useState<WhiteboardLayer[][]>([]);
  const [zoom, setZoom] = useState(1);

  const layers = session.whiteboard.layers;
  const currentLayer = layers[layers.length - 1];

  const handleUndo = () => {
    if (undoStack.length > 0) {
      const newRedo = [...redoStack, [...layers]];
      const newUndo = undoStack.slice(0, -1);
      const previousLayers = undoStack[undoStack.length - 1];

      updateSession({
        ...session,
        whiteboard: {
          ...session.whiteboard,
          layers: previousLayers,
        },
      });
      setUndoStack(newUndo);
      setRedoStack(newRedo);
    }
  };

  const handleRedo = () => {
    if (redoStack.length > 0) {
      const newUndo = [...undoStack, [...layers]];
      const newRedo = redoStack.slice(0, -1);
      const nextLayers = redoStack[redoStack.length - 1];

      updateSession({
        ...session,
        whiteboard: {
          ...session.whiteboard,
          layers: nextLayers,
        },
      });
      setUndoStack(newUndo);
      setRedoStack(newRedo);
    }
  };

  const handleExportPNG = () => {
    const canvas = document.querySelector("canvas") as HTMLCanvasElement;
    if (canvas) {
      const dataUrl = exportDrawingAsImage(canvas);
      downloadFile(
        dataUrl,
        `whiteboard-${Date.now()}.png`,
        "image/png"
      );
    }
  };

  const handleAddLayer = () => {
    const newLayer: WhiteboardLayer = {
      id: `layer-${Date.now()}`,
      name: `Layer ${layers.length + 1}`,
      visible: true,
      locked: false,
      elements: [],
      zIndex: layers.length,
    };
    updateSession({
      ...session,
      whiteboard: {
        ...session.whiteboard,
        layers: [...layers, newLayer],
      },
    });
  };

  const handleDeleteLayer = (layerId: string) => {
    if (layers.length > 1) {
      const newLayers = layers.filter((l) => l.id !== layerId);
      updateSession({
        ...session,
        whiteboard: {
          ...session.whiteboard,
          layers: newLayers.map((l, i) => ({ ...l, zIndex: i })),
        },
      });
    }
  };

  const handleZoomIn = () => {
    setZoom(Math.min(zoom + 0.1, 3));
  };

  const handleZoomOut = () => {
    setZoom(Math.max(zoom - 0.1, 0.5));
  };

  const handleResetZoom = () => {
    setZoom(1);
  };

  return (
    <div className="flex h-full flex-col bg-background">
      {/* Header with tools */}
      <div className="flex items-center gap-2 border-b px-3 py-2">
        <ToolPalette
          selectedTool={selectedTool}
          onToolChange={setSelectedTool}
        />

        <div className="w-px h-6 bg-border" />

        <ColorPicker
          strokeColor={strokeColor}
          fillColor={fillColor}
          onStrokeColorChange={setStrokeColor}
          onFillColorChange={setFillColor}
        />

        <div className="w-px h-6 bg-border" />

        <div className="flex items-center gap-1">
          <label className="text-xs font-medium text-muted-foreground">Width:</label>
          <input
            type="range"
            min="1"
            max="20"
            value={strokeWidth}
            onChange={(e) => setStrokeWidth(parseInt(e.target.value))}
            className="w-16 h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer"
          />
          <span className="text-xs text-muted-foreground w-6">{strokeWidth}px</span>
        </div>

        <div className="w-px h-6 bg-border" />

        {/* Undo/Redo */}
        <Button
          size="sm"
          variant="ghost"
          onClick={handleUndo}
          disabled={undoStack.length === 0}
          title="Undo"
        >
          <RotateCcw className="h-4 w-4" />
        </Button>
        <Button
          size="sm"
          variant="ghost"
          onClick={handleRedo}
          disabled={redoStack.length === 0}
          title="Redo"
        >
          <RotateCw className="h-4 w-4" />
        </Button>

        <div className="w-px h-6 bg-border" />

        {/* Zoom controls */}
        <div className="flex items-center gap-1">
          <Button
            size="sm"
            variant="ghost"
            onClick={handleZoomOut}
            title="Zoom out"
          >
            −
          </Button>
          <span className="text-xs text-muted-foreground w-10 text-center">{Math.round(zoom * 100)}%</span>
          <Button
            size="sm"
            variant="ghost"
            onClick={handleZoomIn}
            title="Zoom in"
          >
            +
          </Button>
          <Button
            size="sm"
            variant="ghost"
            onClick={handleResetZoom}
            title="Reset zoom"
          >
            ↺
          </Button>
        </div>

        <div className="w-px h-6 bg-border" />

        {/* Export and layers */}
        <Button
          size="sm"
          variant="ghost"
          onClick={handleExportPNG}
          title="Export as PNG"
        >
          <Download className="h-4 w-4" />
        </Button>

        <div className="ml-auto flex items-center gap-1">
          <Button
            size="sm"
            variant="ghost"
            onClick={handleAddLayer}
            title="Add layer"
          >
            <Plus className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Main canvas area */}
      <div className="flex-1 overflow-hidden">
        <Tabs defaultValue="canvas" className="h-full flex flex-col">
          <TabsList className="mx-3 mt-2 w-auto">
            <TabsTrigger value="canvas">Canvas</TabsTrigger>
            <TabsTrigger value="layers" className="flex items-center gap-2">
              <Layers className="h-4 w-4" />
              Layers
            </TabsTrigger>
          </TabsList>

          <TabsContent value="canvas" className="flex-1 overflow-hidden">
            <DrawingCanvas
              selectedTool={selectedTool}
              strokeColor={strokeColor}
              fillColor={fillColor}
              strokeWidth={strokeWidth}
              zoom={zoom}
            />
          </TabsContent>

          <TabsContent value="layers" className="flex-1 overflow-y-auto border-t">
            <LayerPanel
              layers={layers}
              onDeleteLayer={handleDeleteLayer}
              onReorderLayers={(newLayers) =>
                updateSession({
                  ...session,
                  whiteboard: {
                    ...session.whiteboard,
                    layers: newLayers,
                  },
                })
              }
            />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
