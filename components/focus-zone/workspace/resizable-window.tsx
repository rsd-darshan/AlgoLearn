"use client";

import { WebsiteWindow } from "@/lib/focus-zone/types";
import { Button } from "@/components/ui/button";
import { X, Maximize2, Minimize2 } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { Loader2 } from "lucide-react";

interface ResizableWindowProps {
  window: WebsiteWindow;
  onClose: () => void;
  onUpdate: (updates: Partial<WebsiteWindow>) => void;
  onBringToFront: () => void;
}

export function ResizableWindow({
  window,
  onClose,
  onUpdate,
  onBringToFront,
}: ResizableWindowProps) {
  const windowRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [isResizing, setIsResizing] = useState(false);
  const [iframeLoading, setIframeLoading] = useState(true);

  const handleMouseDown = (e: React.MouseEvent) => {
    onBringToFront();
    setIsDragging(true);
    setDragOffset({
      x: e.clientX - window.x,
      y: e.clientY - window.y,
    });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) {
      onUpdate({
        x: e.clientX - dragOffset.x,
        y: e.clientY - dragOffset.y,
      });
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleResizeStart = (e: React.MouseEvent) => {
    e.stopPropagation();
    onBringToFront();
    setIsResizing(true);
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (isResizing && windowRef.current) {
        const rect = windowRef.current.parentElement?.getBoundingClientRect();
        if (rect) {
          const newWidth = Math.max(300, e.clientX - rect.left - window.x);
          const newHeight = Math.max(300, e.clientY - rect.top - window.y);
          onUpdate({ width: newWidth, height: newHeight });
        }
      }
    };

    const handleMouseUp = () => {
      setIsResizing(false);
    };

    if (isResizing) {
      document.addEventListener("mousemove", handleMouseMove);
      document.addEventListener("mouseup", handleMouseUp);
    }

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    };
  }, [isResizing, window.x, window.y, onUpdate]);

  const containerStyle: React.CSSProperties = {
    position: "absolute",
    left: `${window.x}px`,
    top: `${window.y}px`,
    width: window.isMaximized ? "100%" : `${window.width}px`,
    height: window.isMaximized ? "100%" : `${window.height}px`,
    zIndex: window.zIndex,
  };

  return (
    <div
      ref={windowRef}
      style={containerStyle}
      className="flex flex-col bg-white rounded-lg shadow-lg border border-border overflow-hidden"
      onMouseMove={isDragging ? handleMouseMove : undefined}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
    >
      {/* Header */}
      <div
        onMouseDown={handleMouseDown}
        className="flex items-center justify-between gap-2 bg-muted px-3 py-2 cursor-move hover:bg-muted/80 select-none"
      >
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium truncate">{window.title}</p>
          <p className="text-xs text-muted-foreground truncate">{window.url}</p>
        </div>

        <div className="flex items-center gap-1 flex-shrink-0">
          <Button
            size="sm"
            variant="ghost"
            onClick={() => onUpdate({ isMaximized: !window.isMaximized })}
            className="px-2 h-6"
          >
            {window.isMaximized ? (
              <Minimize2 className="h-3 w-3" />
            ) : (
              <Maximize2 className="h-3 w-3" />
            )}
          </Button>
          <Button
            size="sm"
            variant="ghost"
            onClick={onClose}
            className="px-2 h-6 text-destructive hover:bg-destructive/10"
          >
            <X className="h-3 w-3" />
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-hidden relative">
        {iframeLoading && (
          <div className="absolute inset-0 flex items-center justify-center bg-muted z-50">
            <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
          </div>
        )}
        <iframe
          src={window.url}
          className="w-full h-full border-0"
          sandbox="allow-scripts allow-same-origin allow-popups allow-forms allow-top-navigation-by-user-activation"
          onLoad={() => setIframeLoading(false)}
        />
      </div>

      {/* Resize handle */}
      <div
        onMouseDown={handleResizeStart}
        className="absolute bottom-0 right-0 w-4 h-4 bg-primary cursor-nwse-resize opacity-0 hover:opacity-100 transition-opacity rounded-tl"
      />
    </div>
  );
}
