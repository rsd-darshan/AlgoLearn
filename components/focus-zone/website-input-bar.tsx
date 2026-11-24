"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Plus } from "lucide-react";

interface WebsiteInputBarProps {
  onAddWindow: (url: string) => void;
}

const PRESETS = [
  { url: "https://neetcode.io", label: "NeetCode" },
  { url: "https://youtube.com", label: "YouTube" },
  { url: "https://chatgpt.com", label: "ChatGPT" },
  { url: "https://leetcode.com", label: "LeetCode" },
  { url: "https://developer.mozilla.org", label: "MDN Docs" },
];

export function WebsiteInputBar({ onAddWindow }: WebsiteInputBarProps) {
  const [url, setUrl] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const handleAddCustom = () => {
    if (url.trim()) {
      let fullUrl = url.trim();
      if (!fullUrl.startsWith("http")) {
        fullUrl = "https://" + fullUrl;
      }
      onAddWindow(fullUrl);
      setUrl("");
      setIsOpen(false);
    }
  };

  return (
    <div className="flex items-center gap-1">
      <Popover open={isOpen} onOpenChange={setIsOpen}>
        <PopoverTrigger asChild>
          <button className="flex items-center gap-1 px-2 py-1 text-xs text-gray-700 hover:bg-gray-50 rounded border border-gray-300 transition-colors">
            <Plus className="h-3 w-3" />
            Open
          </button>
        </PopoverTrigger>
        <PopoverContent side="bottom" align="end" className="w-72">
          <div className="space-y-3">
            <div>
              <p className="text-xs font-semibold text-gray-600 mb-2">Quick Links</p>
              <div className="grid grid-cols-2 gap-1">
                {PRESETS.map(({ url: presetUrl, label }) => (
                  <button
                    key={presetUrl}
                    onClick={() => {
                      onAddWindow(presetUrl);
                      setIsOpen(false);
                    }}
                    className="px-2 py-1 text-xs text-gray-700 hover:bg-gray-50 rounded border border-gray-300"
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t pt-2">
              <p className="text-xs font-semibold text-gray-600 mb-1">Custom URL</p>
              <div className="flex gap-1">
                <Input
                  placeholder="example.com"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") handleAddCustom();
                  }}
                  className="text-xs h-7"
                />
                <button
                  onClick={handleAddCustom}
                  className="px-2 py-1 text-xs text-white bg-blue-600 hover:bg-blue-700 rounded"
                >
                  Go
                </button>
              </div>
            </div>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
}
