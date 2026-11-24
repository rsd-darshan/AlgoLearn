"use client";

import { useState, useRef, useEffect } from "react";
import { WebsiteWindow } from "@/lib/focus-zone/types";
import { Button } from "@/components/ui/button";
import { X, Maximize2, Minimize2 } from "lucide-react";
import { Loader2 } from "lucide-react";

interface FloatingWindowProps {
  window: WebsiteWindow;
  onClose: () => void;
  onUpdate: (updates: Partial<WebsiteWindow>) => void;
  onBringToFront: () => void;
  containerRef: React.RefObject<HTMLDivElement | null>;
}

export function FloatingWindow({
  window,
  onClose,
  onUpdate,
  onBringToFront,
  containerRef,
}: FloatingWindowProps) {
  const windowRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [isResizing, setIsResizing] = useState(false);
  const [iframeLoading, setIframeLoading] = useState(true);

  const handleHeaderMouseDown = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest("[data-no-drag]")) return;

    onBringToFront();
    setIsDragging(true);
    setDragOffset({
      x: e.clientX - window.x,
      y: e.clientY - window.y,
    });
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (isDragging) {
      onUpdate({
        x: e.clientX - dragOffset.x,
        y: e.clientY - dragOffset.y,
      });
    }

    if (isResizing && windowRef.current && containerRef.current) {
      const containerRect = containerRef.current.getBoundingClientRect();
      const newWidth = Math.max(300, e.clientX - containerRect.left - window.x);
      const newHeight = Math.max(300, e.clientY - containerRect.top - window.y);
      onUpdate({ width: newWidth, height: newHeight });
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
    setIsResizing(false);
  };

  useEffect(() => {
    if (isDragging || isResizing) {
      document.addEventListener("mousemove", handleMouseMove);
      document.addEventListener("mouseup", handleMouseUp);
      return () => {
        document.removeEventListener("mousemove", handleMouseMove);
        document.removeEventListener("mouseup", handleMouseUp);
      };
    }
  }, [isDragging, isResizing, dragOffset, window.x, window.y]);

  const style: React.CSSProperties = {
    position: "fixed",
    left: `${window.x}px`,
    top: `${window.y}px`,
    width: window.isMaximized ? "100vw" : `${window.width}px`,
    height: window.isMaximized ? "100vh" : `${window.height}px`,
    zIndex: window.zIndex || 500,
  };

  return (
    <div
      ref={windowRef}
      style={style}
      className="flex flex-col bg-white rounded-lg shadow-xl border border-gray-200 overflow-hidden hover:shadow-2xl transition-shadow"
    >
      {/* Header */}
      <div
        onMouseDown={handleHeaderMouseDown}
        className="flex items-center justify-between gap-2 bg-gray-50 px-4 py-2 cursor-move hover:bg-gray-100 select-none border-b border-gray-200"
      >
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-gray-900 truncate">
            {window.title}
          </p>
          <p className="text-xs text-gray-500 truncate">{window.url}</p>
        </div>

        <div className="flex items-center gap-1 flex-shrink-0" data-no-drag="true">
          <Button
            size="sm"
            variant="ghost"
            onClick={() => onUpdate({ isMaximized: !window.isMaximized })}
            className="px-2 h-7"
          >
            {window.isMaximized ? (
              <Minimize2 className="h-3.5 w-3.5" />
            ) : (
              <Maximize2 className="h-3.5 w-3.5" />
            )}
          </Button>
          <Button
            size="sm"
            variant="ghost"
            onClick={onClose}
            className="px-2 h-7 text-red-500 hover:bg-red-50"
          >
            <X className="h-3.5 w-3.5" />
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-hidden relative bg-white">
        {iframeLoading && (
          <div className="absolute inset-0 flex items-center justify-center bg-gray-50 z-50">
            <Loader2 className="h-6 w-6 animate-spin text-gray-400" />
          </div>
        )}
        <iframe
          src={window.url}
          className="w-full h-full border-0"
          sandbox="allow-scripts allow-same-origin allow-popups allow-forms allow-top-navigation-by-user-activation allow-presentation"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          onLoad={() => setIframeLoading(false)}
          onError={() => setIframeLoading(false)}
        />
      </div>

      {/* Resize handle */}
      <div
        onMouseDown={() => {
          onBringToFront();
          setIsResizing(true);
        }}
        className="absolute bottom-0 right-0 w-5 h-5 bg-gradient-to-br from-transparent to-blue-400 cursor-nwse-resize opacity-0 hover:opacity-100 transition-opacity"
      />
    </div>
  );
}
