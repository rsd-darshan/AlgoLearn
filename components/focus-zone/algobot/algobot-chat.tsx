"use client";

import { useState, useRef, useEffect } from "react";
import { useFocusZone } from "@/lib/focus-zone/focus-context";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Loader2, Send } from "lucide-react";
import { phaseConfig } from "@/lib/focus-zone/algobot/learning-state-machine";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function AlgoBotChat() {
  const { session, updateSession } = useFocusZone();
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [concept, setConcept] = useState("Array");
  const [problemSlug, setProblemSlug] = useState("two-sum");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const botState = session.algoBot;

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

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [botState.messages]);

  const handleSendMessage = async () => {
    if (!inputValue.trim() || isLoading) return;

    const userMessage = inputValue.trim();
    setInputValue("");
    setIsLoading(true);

    try {
      // Add user message to session
      const newMessage = {
        id: `msg-${Date.now()}`,
        role: "user" as const,
        content: userMessage,
        phase: botState.currentPhase,
        timestamp: Date.now(),
      };

      const updatedMessages = [...botState.messages, newMessage];

      // Call AlgoBot API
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

      if (!response.ok) {
        throw new Error("Failed to get response from AlgoBot");
      }

      const data = await response.json();

      // Add bot response
      const botMessage = {
        id: `msg-${Date.now()}-bot`,
        role: "algobot" as const,
        content: data.reply,
        phase: data.recommendedPhase || botState.currentPhase,
        timestamp: Date.now(),
      };

      // Update session with new phase and messages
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
      // Add error message
      const errorMessage = {
        id: `msg-${Date.now()}-error`,
        role: "algobot" as const,
        content:
          "Sorry, I encountered an error. Please make sure you have HF_TOKEN configured and try again.",
        phase: botState.currentPhase,
        timestamp: Date.now(),
      };

      updateSession({
        ...session,
        algoBot: {
          ...botState,
          messages: [...botState.messages, errorMessage],
        },
      });
    } finally {
      setIsLoading(false);
    }
  };

  const currentPhaseConfig = phaseConfig[botState.currentPhase];

  return (
    <div className="flex flex-col h-full">
      {/* Header with controls */}
      <div className="border-b px-3 py-2 space-y-2">
        <div className="flex items-center gap-2">
          <span className="text-2xl">{currentPhaseConfig.emoji}</span>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold">{currentPhaseConfig.label}</p>
            <p className="text-xs text-muted-foreground">{currentPhaseConfig.description}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="text-xs font-medium text-muted-foreground">Concept</label>
            <Select value={concept} onValueChange={setConcept}>
              <SelectTrigger className="h-8 text-xs">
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
            <label className="text-xs font-medium text-muted-foreground">Problem</label>
            <Input
              value={problemSlug}
              onChange={(e) => setProblemSlug(e.target.value)}
              placeholder="two-sum"
              className="h-8 text-xs"
            />
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-3 py-3 space-y-3">
        {botState.messages.length === 0 ? (
          <div className="flex items-center justify-center h-full text-muted-foreground">
            <div className="text-center">
              <p className="text-sm mb-2">Welcome to AlgoBot! 👋</p>
              <p className="text-xs">Select a concept and send your first message to get started.</p>
            </div>
          </div>
        ) : (
          botState.messages.map((msg) => (
            <div key={msg.id} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
              <div
                className={`max-w-xs px-3 py-2 rounded-lg text-sm ${
                  msg.role === "user"
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground"
                }`}
              >
                <p className="text-xs font-medium mb-1 opacity-75">{msg.phase}</p>
                <p className="whitespace-pre-wrap">{msg.content}</p>
              </div>
            </div>
          ))
        )}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-muted px-3 py-2 rounded-lg">
              <Loader2 className="h-4 w-4 animate-spin" />
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="border-t px-3 py-2">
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
            placeholder="Type your message..."
            className="text-sm"
            disabled={isLoading}
          />
          <Button
            onClick={handleSendMessage}
            disabled={!inputValue.trim() || isLoading}
            size="sm"
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
