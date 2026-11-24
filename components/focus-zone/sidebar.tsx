"use client";

import { useState, useRef, useEffect } from "react";
import { Menu, Download, Trash2, Globe, Bot, Pencil, Square, Hand, Eraser } from "lucide-react";
import { DrawingTool } from "@/lib/focus-zone/types";

interface SidebarProps {
  onAddWebsite: () => void;
  onToggleAlgoBot: () => void;
  onClear: () => void;
  onExport: () => void;
  onSelectTool: (tool: DrawingTool) => void;
  algoBot: boolean;
  selectedTool: DrawingTool;
}

export function Sidebar({
  onAddWebsite,
  onToggleAlgoBot,
  onClear,
  onExport,
  onSelectTool,
  algoBot,
  selectedTool,
}: SidebarProps) {
  const [showMenu, setShowMenu] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setShowMenu(false);
      }
    };

    if (showMenu) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showMenu]);

  const menuItems = [
    // Drawing tools
    { label: "Pencil", icon: Pencil, onClick: () => { onSelectTool("pencil"); setShowMenu(false); }, active: selectedTool === "pencil" },
    { label: "Rectangle", icon: Square, onClick: () => { onSelectTool("shape"); setShowMenu(false); }, active: selectedTool === "shape" },
    { label: "Hand", icon: Hand, onClick: () => { onSelectTool("hand"); setShowMenu(false); }, active: selectedTool === "hand" },
    { label: "Eraser", icon: Eraser, onClick: () => { onSelectTool("eraser"); setShowMenu(false); }, active: selectedTool === "eraser" },
    { separator: true },
    // Website & AI
    { label: "Add Website", icon: Globe, onClick: () => { onAddWebsite(); setShowMenu(false); } },
    { label: algoBot ? "AlgoBot (Active)" : "AlgoBot", icon: Bot, onClick: () => { onToggleAlgoBot(); setShowMenu(false); }, active: algoBot },
    { separator: true },
    // File operations
    { label: "Export image...", icon: Download, onClick: () => { onExport(); setShowMenu(false); } },
    { label: "Clear Canvas", icon: Trash2, onClick: () => { onClear(); setShowMenu(false); } },
  ];

  return (
    <div ref={menuRef} className="fixed top-3 left-3 z-50">
      {/* Menu Button */}
      <button
        onClick={() => setShowMenu(!showMenu)}
        className="p-2 hover:bg-gray-100 rounded transition-colors cursor-pointer"
        title="Menu"
      >
        <Menu className="h-5 w-5 text-gray-700" strokeWidth={3} />
      </button>

      {/* Dropdown Menu */}
      {showMenu && (
        <div className="absolute top-full left-0 mt-2 bg-white rounded-lg shadow-lg border border-gray-200 min-w-56 py-1 z-50">
          {menuItems.map((item, index) => {
            if ("separator" in item && item.separator) {
              return <div key={index} className="border-t border-gray-200 my-1" />;
            }
            const Icon = item.icon!;
            return (
              <button
                key={index}
                onClick={item.onClick}
                className={`w-full px-4 py-2 text-sm text-left flex items-center gap-3 hover:bg-gray-100 transition-colors ${
                  item.active ? "bg-blue-50 text-blue-700" : "text-gray-700"
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
