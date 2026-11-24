"use client";

import React, { createContext, useContext, useState, useCallback, useEffect, ReactNode } from "react";
import { FocusZoneSession, FocusZoneContextType, AlgoBotState, WhiteboardLayer } from "./types";
import { saveFocusZoneSession, loadFocusZoneSession } from "./storage";

const FocusZoneContext = createContext<FocusZoneContextType | null>(null);

function createInitialSession(): FocusZoneSession {
  const sessionId = `session-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
  const now = Date.now();

  return {
    id: sessionId,
    timestamp: now,
    lastUpdated: now,
    whiteboard: {
      layers: [
        {
          id: "default-layer",
          name: "Canvas",
          visible: true,
          locked: false,
          elements: [],
          zIndex: 0,
        },
      ],
      zoom: 1,
      panX: 0,
      panY: 0,
    },
    workspace: {
      windows: [],
    },
    algoBot: {
      sessionId,
      currentPhase: "assess",
      masteredConcepts: [],
      currentFocus: "",
      messages: [],
      sessionStartTime: now,
      lastActivityTime: now,
      problemAttempts: new Map(),
    },
  };
}

export function FocusZoneProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<FocusZoneSession | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Load session on mount
  useEffect(() => {
    const saved = loadFocusZoneSession();
    if (saved) {
      setSession(saved);
    } else {
      setSession(createInitialSession());
    }
    setIsLoading(false);
  }, []);

  const updateSession = useCallback((updates: Partial<FocusZoneSession>) => {
    setSession((prev) => {
      if (!prev) return prev;
      const updated = {
        ...prev,
        ...updates,
        lastUpdated: Date.now(),
      };
      return updated;
    });
  }, []);

  const clearSession = useCallback(() => {
    const newSession = createInitialSession();
    setSession(newSession);
  }, []);

  const autoSave = useCallback(() => {
    if (session) {
      saveFocusZoneSession(session);
    }
  }, [session]);

  // Auto-save every 30 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      autoSave();
    }, 30000);

    return () => clearInterval(interval);
  }, [autoSave]);

  if (isLoading || !session) {
    return <div className="flex items-center justify-center h-screen">Loading...</div>;
  }

  const value: FocusZoneContextType = {
    session,
    updateSession,
    clearSession,
    autoSave,
  };

  return <FocusZoneContext.Provider value={value}>{children}</FocusZoneContext.Provider>;
}

export function useFocusZone(): FocusZoneContextType {
  const context = useContext(FocusZoneContext);
  if (!context) {
    throw new Error("useFocusZone must be used within FocusZoneProvider");
  }
  return context;
}
