import { FocusZoneSession, AlgoBotState } from "./types";

const STORAGE_KEY = "focus-zone-session";
const MAX_STORAGE_SIZE = 5 * 1024 * 1024; // 5MB

export function saveFocusZoneSession(session: FocusZoneSession): boolean {
  try {
    if (typeof window === "undefined") return false;

    const json = JSON.stringify(session);
    if (json.length > MAX_STORAGE_SIZE) {
      console.warn(
        `Session size (${Math.round(json.length / 1024)}KB) exceeds limit. Archiving old sessions.`
      );
      // Could implement archiving logic here
      return false;
    }

    localStorage.setItem(STORAGE_KEY, json);
    return true;
  } catch (error) {
    console.error("Failed to save focus zone session:", error);
    return false;
  }
}

export function loadFocusZoneSession(): FocusZoneSession | null {
  try {
    if (typeof window === "undefined") return null;

    const json = localStorage.getItem(STORAGE_KEY);
    if (!json) return null;

    const session = JSON.parse(json) as FocusZoneSession;
    return session;
  } catch (error) {
    console.error("Failed to load focus zone session:", error);
    return null;
  }
}

export function clearFocusZoneSession(): boolean {
  try {
    if (typeof window === "undefined") return false;
    localStorage.removeItem(STORAGE_KEY);
    return true;
  } catch (error) {
    console.error("Failed to clear focus zone session:", error);
    return false;
  }
}

export function exportDrawingAsImage(canvas: HTMLCanvasElement): string {
  try {
    return canvas.toDataURL("image/png");
  } catch (error) {
    console.error("Failed to export drawing as image:", error);
    return "";
  }
}

export function exportSessionJSON(session: FocusZoneSession): string {
  try {
    return JSON.stringify(session, null, 2);
  } catch (error) {
    console.error("Failed to export session JSON:", error);
    return "";
  }
}

export function downloadFile(content: string, filename: string, type: string = "text/plain"): void {
  try {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  } catch (error) {
    console.error("Failed to download file:", error);
  }
}

// Session history for AlgoBot
const SESSION_HISTORY_KEY = "algobot-session-history";

export interface SessionHistoryEntry {
  sessionId: string;
  problemSlug: string;
  approachName: string;
  timestamp: number;
  masteredConcepts: string[];
  duration: number; // in seconds
}

export function saveSessionToHistory(session: AlgoBotState): boolean {
  try {
    if (typeof window === "undefined") return false;

    const history = loadSessionHistory();
    const entry: SessionHistoryEntry = {
      sessionId: session.sessionId,
      problemSlug: session.problemSlug || "",
      approachName: session.approachName || "",
      timestamp: session.sessionStartTime,
      masteredConcepts: session.masteredConcepts,
      duration: Math.floor((Date.now() - session.sessionStartTime) / 1000),
    };

    history.push(entry);
    localStorage.setItem(SESSION_HISTORY_KEY, JSON.stringify(history));
    return true;
  } catch (error) {
    console.error("Failed to save session to history:", error);
    return false;
  }
}

export function loadSessionHistory(): SessionHistoryEntry[] {
  try {
    if (typeof window === "undefined") return [];

    const json = localStorage.getItem(SESSION_HISTORY_KEY);
    if (!json) return [];

    return JSON.parse(json) as SessionHistoryEntry[];
  } catch (error) {
    console.error("Failed to load session history:", error);
    return [];
  }
}

export function getSessionStats(): {
  totalSessions: number;
  totalConceptsMastered: number;
  avgSessionDuration: number;
  currentStreak: number;
} {
  const history = loadSessionHistory();
  if (history.length === 0) {
    return {
      totalSessions: 0,
      totalConceptsMastered: 0,
      avgSessionDuration: 0,
      currentStreak: 0,
    };
  }

  const uniqueConcepts = new Set<string>();
  history.forEach((entry) => {
    entry.masteredConcepts.forEach((c) => uniqueConcepts.add(c));
  });

  const avgDuration = history.reduce((sum, entry) => sum + entry.duration, 0) / history.length;

  // Calculate streak (consecutive days with sessions)
  const sortedByDate = [...history].sort((a, b) => b.timestamp - a.timestamp);
  let streak = 0;
  let currentDate = new Date();
  currentDate.setHours(0, 0, 0, 0);

  for (const entry of sortedByDate) {
    const entryDate = new Date(entry.timestamp);
    entryDate.setHours(0, 0, 0, 0);

    const daysDiff = Math.floor((currentDate.getTime() - entryDate.getTime()) / (1000 * 60 * 60 * 24));

    if (daysDiff === streak) {
      streak++;
      currentDate = new Date(entryDate);
      currentDate.setDate(currentDate.getDate() - 1);
    } else {
      break;
    }
  }

  return {
    totalSessions: history.length,
    totalConceptsMastered: uniqueConcepts.size,
    avgSessionDuration: Math.round(avgDuration),
    currentStreak: streak,
  };
}
