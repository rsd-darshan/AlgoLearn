"use client";

import { useState } from "react";
import { useFocusZone } from "@/lib/focus-zone/focus-context";
import { WebsiteWindow } from "@/lib/focus-zone/types";
import { Button } from "@/components/ui/button";
import { Plus, X } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Input } from "@/components/ui/input";
import { ResizableWindow } from "./resizable-window";

const WORKSPACE_PRESETS = [
  { url: "https://neetcode.io", label: "NeetCode", favicon: "🔗" },
  { url: "https://youtube.com", label: "YouTube", favicon: "🎥" },
  { url: "https://chatgpt.com", label: "ChatGPT", favicon: "🤖" },
  { url: "https://leetcode.com", label: "LeetCode", favicon: "💻" },
  { url: "https://developer.mozilla.org", label: "MDN Docs", favicon: "📚" },
];

export function WorkspaceContainer() {
  const { session, updateSession } = useFocusZone();
  const [customUrl, setCustomUrl] = useState("");
  const windows = session.workspace.windows;

  const addWindow = (url: string) => {
    const newWindow: WebsiteWindow = {
      id: `window-${Date.now()}`,
      url,
      title: new URL(url).hostname,
      x: windows.length * 20,
      y: windows.length * 20,
      width: 400,
      height: 500,
      zIndex: windows.length,
      isMinimized: false,
      isMaximized: false,
      timestamp: Date.now(),
    };

    updateSession({
      ...session,
      workspace: {
        windows: [...windows, newWindow],
      },
    });
    setCustomUrl("");
  };

  const closeWindow = (windowId: string) => {
    updateSession({
      ...session,
      workspace: {
        windows: windows.filter((w) => w.id !== windowId),
      },
    });
  };

  const updateWindow = (windowId: string, updates: Partial<WebsiteWindow>) => {
    updateSession({
      ...session,
      workspace: {
        windows: windows.map((w) =>
          w.id === windowId ? { ...w, ...updates } : w
        ),
      },
    });
  };

  const bringToFront = (windowId: string) => {
    const maxZIndex = Math.max(...windows.map((w) => w.zIndex), 0);
    updateWindow(windowId, { zIndex: maxZIndex + 1 });
  };

  return (
    <div className="flex h-full flex-col bg-muted/30">
      {/* Header */}
      <div className="border-b px-3 py-2">
        <div className="flex items-center justify-between gap-2 mb-2">
          <h3 className="text-sm font-semibold">Website Workspace</h3>
          <Popover>
            <PopoverTrigger asChild>
              <Button size="sm" variant="default" className="gap-1">
                <Plus className="h-3 w-3" />
                Add
              </Button>
            </PopoverTrigger>
            <PopoverContent side="bottom" align="end" className="w-56">
              <div className="space-y-2">
                <p className="text-xs font-medium text-muted-foreground">Quick links</p>
                <div className="grid grid-cols-2 gap-1">
                  {WORKSPACE_PRESETS.map(({ url, label, favicon }) => (
                    <Button
                      key={url}
                      size="sm"
                      variant="outline"
                      onClick={() => addWindow(url)}
                      className="justify-start text-xs"
                    >
                      <span className="mr-1">{favicon}</span>
                      {label}
                    </Button>
                  ))}
                </div>

                <div className="border-t pt-2">
                  <p className="text-xs font-medium text-muted-foreground mb-1">Custom URL</p>
                  <div className="flex gap-1">
                    <Input
                      placeholder="https://example.com"
                      value={customUrl}
                      onChange={(e) => setCustomUrl(e.target.value)}
                      className="h-8 text-xs"
                    />
                    <Button
                      size="sm"
                      onClick={() => {
                        if (customUrl.trim()) addWindow(customUrl);
                      }}
                      className="px-2"
                    >
                      Go
                    </Button>
                  </div>
                </div>
              </div>
            </PopoverContent>
          </Popover>
        </div>
        <p className="text-xs text-muted-foreground">
          {windows.length} window{windows.length !== 1 ? "s" : ""}
        </p>
      </div>

      {/* Windows */}
      <div className="flex-1 overflow-hidden bg-background relative">
        <div className="relative w-full h-full">
          {windows.length === 0 ? (
            <div className="flex items-center justify-center h-full text-muted-foreground">
              <div className="text-center">
                <p className="text-sm mb-2">No windows open</p>
                <p className="text-xs">Click "Add" to open a website</p>
              </div>
            </div>
          ) : (
            windows.map((window) => (
              <ResizableWindow
                key={window.id}
                window={window}
                onClose={() => closeWindow(window.id)}
                onUpdate={(updates) => updateWindow(window.id, updates)}
                onBringToFront={() => bringToFront(window.id)}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
}
