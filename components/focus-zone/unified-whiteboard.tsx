"use client";

import { useEffect, useRef, useState } from "react";
import { useFocusZone } from "@/lib/focus-zone/focus-context";
import { AlgoBotFloatingPanel } from "./algobot/algobot-floating-panel";
import { FloatingWindow } from "./floating-window";
import { ExcalidrawCanvas } from "./excalidraw-canvas";
import { DrawingToolbar } from "./drawing-toolbar";
import { WebsiteWindow, DrawingTool } from "@/lib/focus-zone/types";
import { Globe, Bot } from "lucide-react";

export function UnifiedWhiteboard() {
  const { session, updateSession } = useFocusZone();
  const [showAlgoBot, setShowAlgoBot] = useState(false);
  const [windows, setWindows] = useState<WebsiteWindow[]>(session.workspace.windows);
  const [selectedTool, setSelectedTool] = useState<DrawingTool>("pencil");
  const [strokeColor, setStrokeColor] = useState("#000000");
  const [fillColor, setFillColor] = useState("transparent");
  const [strokeWidth, setStrokeWidth] = useState(2);
  const [zoom, setZoom] = useState(1);
  const [panX, setPanX] = useState(0);
  const [panY, setPanY] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  // Handle Cmd+B keyboard shortcut for AlgoBot
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "b") {
        e.preventDefault();
        setShowAlgoBot((prev) => !prev);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const addWindow = (url: string) => {
    // Start windows at screen center (not document center)
    const centerX = window.innerWidth / 2 - 250; // Half of 500px width
    const centerY = window.innerHeight / 2 - 300; // Half of 600px height

    const newWindow: WebsiteWindow = {
      id: `window-${Date.now()}`,
      url,
      title: new URL(url).hostname,
      x: centerX + windows.length * 20,
      y: centerY + windows.length * 20,
      width: 500,
      height: 600,
      zIndex: 500 + windows.length,
      isMinimized: false,
      isMaximized: false,
      timestamp: Date.now(),
    };

    const updatedWindows = [...windows, newWindow];
    setWindows(updatedWindows);
    updateSession({
      ...session,
      workspace: { windows: updatedWindows },
    });
  };

  const closeWindow = (windowId: string) => {
    const updatedWindows = windows.filter((w) => w.id !== windowId);
    setWindows(updatedWindows);
    updateSession({
      ...session,
      workspace: { windows: updatedWindows },
    });
  };

  const updateWindow = (windowId: string, updates: Partial<WebsiteWindow>) => {
    const updatedWindows = windows.map((w) =>
      w.id === windowId ? { ...w, ...updates } : w
    );
    setWindows(updatedWindows);
    updateSession({
      ...session,
      workspace: { windows: updatedWindows },
    });
  };

  const bringToFront = (windowId: string) => {
    const maxZIndex = Math.max(...windows.map((w) => w.zIndex), 500);
    updateWindow(windowId, { zIndex: maxZIndex + 1 });
  };

  const handleClear = () => {
    const canvas = document.querySelector("canvas") as HTMLCanvasElement;
    if (canvas) {
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }
    }
  };

  const handleExport = () => {
    const canvas = document.querySelector("canvas") as HTMLCanvasElement;
    if (!canvas) return;
    const link = document.createElement("a");
    link.href = canvas.toDataURL("image/png");
    link.download = `whiteboard-${Date.now()}.png`;
    link.click();
  };

  return (
    <div ref={containerRef} className="relative w-full h-screen bg-white overflow-hidden">
      {/* Excalidraw canvas (infinite zoom/pan) */}
      <div className="absolute inset-0 z-0">
        <ExcalidrawCanvas
          selectedTool={selectedTool}
          strokeColor={strokeColor}
          fillColor={fillColor}
          strokeWidth={strokeWidth}
          zoom={zoom}
          panX={panX}
          panY={panY}
          onZoomChange={setZoom}
          onPanChange={(x, y) => {
            setPanX(x);
            setPanY(y);
          }}
        />
      </div>

      {/* Top-left: Website buttons (transparent) */}
      <div className="fixed top-20 left-4 z-40 flex items-center gap-2">
        {/* Generic Website */}
        <button
          onClick={() => {
            const url = prompt("Enter website URL:", "https://");
            if (url) addWindow(url);
          }}
          className="px-3 py-2 hover:bg-gray-100 rounded-lg transition-all text-sm font-medium text-gray-700"
          title="Add custom website"
        >
          Website
        </button>

        {/* YouTube */}
        <button
          onClick={() => addWindow("https://www.youtube.com/embed/D3fbOAjytfU")}
          className="px-3 py-2 hover:bg-gray-100 rounded-lg transition-all text-sm font-medium text-gray-700"
          title="Open YouTube"
        >
          YouTube
        </button>

        {/* NeetCode */}
        <button
          onClick={() => addWindow("https://neetcode.io")}
          className="px-3 py-2 hover:bg-gray-100 rounded-lg transition-all text-sm font-medium text-gray-700"
          title="Open NeetCode"
        >
          NeetCode
        </button>
      </div>

      {/* Top-center: Drawing toolbar */}
      <div className="fixed top-20 left-1/2 transform -translate-x-1/2 z-40 flex items-center gap-3">
        <DrawingToolbar
          selectedTool={selectedTool}
          onToolChange={setSelectedTool}
          strokeColor={strokeColor}
          fillColor={fillColor}
          strokeWidth={strokeWidth}
          onStrokeColorChange={setStrokeColor}
          onFillColorChange={setFillColor}
          onStrokeWidthChange={setStrokeWidth}
        />
      </div>

      {/* Top-right: AlgoBot toggle */}
      <button
        className="fixed top-20 right-4 z-40 p-2 hover:bg-gray-100 rounded-lg transition-all"
        onClick={() => setShowAlgoBot(!showAlgoBot)}
        title="Toggle AlgoBot"
      >
        <Bot className={`h-5 w-5 ${showAlgoBot ? "text-blue-600" : "text-gray-700"}`} />
      </button>

      {/* Zoom controls (bottom left) */}
      <div className="fixed bottom-4 left-4 z-40 bg-white rounded shadow border border-gray-200 px-2 py-1 flex items-center gap-1">
        <button
          onClick={() => setZoom(Math.max(0.1, zoom - 0.1))}
          className="px-1.5 py-0.5 text-xs text-gray-700 hover:bg-gray-50 rounded"
        >
          −
        </button>
        <span className="text-xs text-gray-600 w-10 text-center">{Math.round(zoom * 100)}%</span>
        <button
          onClick={() => setZoom(Math.min(5, zoom + 0.1))}
          className="px-1.5 py-0.5 text-xs text-gray-700 hover:bg-gray-50 rounded"
        >
          +
        </button>
      </div>

      {/* Floating windows - use fixed positioning so they float on canvas */}
      {windows.map((window) => (
        <FloatingWindow
          key={window.id}
          window={window}
          onClose={() => closeWindow(window.id)}
          onUpdate={(updates) => updateWindow(window.id, updates)}
          onBringToFront={() => bringToFront(window.id)}
          containerRef={containerRef}
        />
      ))}

      {/* AlgoBot floating panel */}
      {showAlgoBot && (
        <AlgoBotFloatingPanel onClose={() => setShowAlgoBot(false)} />
      )}

      {/* Keyboard shortcut hint */}
      <div className="fixed bottom-4 right-4 text-xs text-gray-400 pointer-events-none">
        Cmd+B • Shift+Drag to pan
      </div>
    </div>
  );
}
