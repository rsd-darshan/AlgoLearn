"use client";

import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { X, Minimize2, Maximize2 } from "lucide-react";
import { Loader2 } from "lucide-react";
import { useFocusZone } from "@/lib/focus-zone/focus-context";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { phaseConfig } from "@/lib/focus-zone/algobot/learning-state-machine";

interface AlgoBotFloatingPanelProps {
  onClose: () => void;
}

const concepts = [
  "Array",
  "Linked List",
  "Stack",
  "Queue",
  "Hash Map",
  "Binary Tree",
  "Graph",
  "Dynamic Programming",
  "Sorting",
  "Binary Search",
];

export function AlgoBotFloatingPanel({ onClose }: AlgoBotFloatingPanelProps) {
  const { session, updateSession } = useFocusZone();
  const panelRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [isResizing, setIsResizing] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [concept, setConcept] = useState("Array");
  const [problemSlug, setProblemSlug] = useState("two-sum");
  const [panelPos, setPanelPos] = useState({ x: 20, y: 80, width: 400, height: 500 });
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const botState = session.algoBot;
  const currentPhaseConfig = phaseConfig[botState.currentPhase];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [botState.messages]);

  const handleHeaderMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setDragOffset({
      x: e.clientX - panelPos.x,
      y: e.clientY - panelPos.y,
    });
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (isDragging) {
      setPanelPos((prev) => ({
        ...prev,
        x: e.clientX - dragOffset.x,
        y: e.clientY - dragOffset.y,
      }));
    }

    if (isResizing) {
      setPanelPos((prev) => ({
        ...prev,
        width: Math.max(300, e.clientX - prev.x),
        height: Math.max(300, e.clientY - prev.y),
      }));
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
  }, [isDragging, isResizing, dragOffset]);

  const handleSendMessage = async () => {
    if (!inputValue.trim() || isLoading) return;

    const userMessage = inputValue.trim();
    setInputValue("");
    setIsLoading(true);

    try {
      const newMessage = {
        id: `msg-${Date.now()}`,
        role: "user" as const,
        content: userMessage,
        phase: botState.currentPhase,
        timestamp: Date.now(),
      };

      const updatedMessages = [...botState.messages, newMessage];

      const response = await fetch("/api/focus-zone/algobot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: updatedMessages.map((m) => ({
            role: m.role,
            content: m.content,
          })),
          phase: botState.currentPhase,
          concept,
          problemSlug,
          sessionId: botState.sessionId,
          masteredConcepts: botState.masteredConcepts,
        }),
      });

      if (!response.ok) throw new Error("Failed to get response");

      const data = await response.json();

      const botMessage = {
        id: `msg-${Date.now()}-bot`,
        role: "algobot" as const,
        content: data.reply,
        phase: data.recommendedPhase || botState.currentPhase,
        timestamp: Date.now(),
      };

      const newMasteredConcepts = data.conceptMastered
        ? [...new Set([...botState.masteredConcepts, concept])]
        : botState.masteredConcepts;

      updateSession({
        ...session,
        algoBot: {
          ...botState,
          currentPhase: data.recommendedPhase || botState.currentPhase,
          messages: [...updatedMessages, botMessage],
          masteredConcepts: newMasteredConcepts,
          currentFocus: concept,
          lastActivityTime: Date.now(),
        },
      });
    } catch (error) {
      console.error("Failed to send message:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      ref={panelRef}
      style={{
        position: "fixed",
        left: `${panelPos.x}px`,
        top: `${panelPos.y}px`,
        width: `${panelPos.width}px`,
        height: isMinimized ? "auto" : `${panelPos.height}px`,
        zIndex: 1000,
      }}
      className="flex flex-col bg-white rounded-lg shadow-2xl border-2 border-blue-400 overflow-hidden"
    >
      {/* Header */}
      <div
        onMouseDown={handleHeaderMouseDown}
        className="flex items-center justify-between gap-2 bg-gradient-to-r from-blue-500 to-blue-600 px-4 py-2 cursor-move select-none text-white"
      >
        <div className="flex items-center gap-2 flex-1 min-w-0">
          <span className="text-xl">{currentPhaseConfig.emoji}</span>
          <div className="min-w-0">
            <p className="text-sm font-bold truncate">AlgoBot</p>
            <p className="text-xs opacity-90 truncate">{currentPhaseConfig.label}</p>
          </div>
        </div>

        <div className="flex items-center gap-1 flex-shrink-0">
          <Button
            size="sm"
            variant="ghost"
            onClick={() => setIsMinimized(!isMinimized)}
            className="px-2 h-7 text-white hover:bg-blue-700"
          >
            {isMinimized ? (
              <Maximize2 className="h-3.5 w-3.5" />
            ) : (
              <Minimize2 className="h-3.5 w-3.5" />
            )}
          </Button>
          <Button
            size="sm"
            variant="ghost"
            onClick={onClose}
            className="px-2 h-7 text-white hover:bg-red-500"
          >
            <X className="h-3.5 w-3.5" />
          </Button>
        </div>
      </div>

      {/* Content */}
      {!isMinimized && (
        <div className="flex flex-col flex-1 overflow-hidden">
          {/* Settings */}
          <div className="bg-blue-50 px-3 py-2 border-b border-blue-200 space-y-2">
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-xs font-semibold text-gray-600">Concept</label>
                <Select value={concept} onValueChange={setConcept}>
                  <SelectTrigger className="h-7 text-xs">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {concepts.map((c) => (
                      <SelectItem key={c} value={c}>
                        {c}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-600">Problem</label>
                <Input
                  value={problemSlug}
                  onChange={(e) => setProblemSlug(e.target.value)}
                  placeholder="two-sum"
                  className="h-7 text-xs"
                />
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-3 py-2 space-y-2 bg-white">
            {botState.messages.length === 0 ? (
              <div className="flex items-center justify-center h-full text-gray-400">
                <p className="text-xs text-center">
                  Start learning! Select a concept and type your question.
                </p>
              </div>
            ) : (
              botState.messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-xs px-3 py-1.5 rounded-lg text-xs ${
                      msg.role === "user"
                        ? "bg-blue-500 text-white"
                        : "bg-gray-100 text-gray-900"
                    }`}
                  >
                    <p className="whitespace-pre-wrap break-words">{msg.content}</p>
                  </div>
                </div>
              ))
            )}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-gray-100 px-3 py-1.5 rounded-lg">
                  <Loader2 className="h-3 w-3 animate-spin" />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="border-t bg-white px-3 py-2">
            <div className="flex gap-2">
              <Input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    handleSendMessage();
                  }
                }}
                placeholder="Type your question..."
                className="text-xs h-7"
                disabled={isLoading}
              />
              <Button
                onClick={handleSendMessage}
                disabled={!inputValue.trim() || isLoading}
                size="sm"
                className="px-2"
              >
                →
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Resize handle */}
      <div
        onMouseDown={() => setIsResizing(true)}
        className="absolute bottom-0 right-0 w-4 h-4 bg-blue-400 cursor-nwse-resize opacity-50 hover:opacity-100 transition-opacity"
      />
    </div>
  );
}
