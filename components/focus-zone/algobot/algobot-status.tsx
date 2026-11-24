"use client";

import { useFocusZone } from "@/lib/focus-zone/focus-context";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { getSessionStats } from "@/lib/focus-zone/storage";
import { Button } from "@/components/ui/button";
import { Download, RotateCcw } from "lucide-react";
import { exportSessionJSON, downloadFile } from "@/lib/focus-zone/storage";

export function AlgoBotStatus() {
  const { session, clearSession } = useFocusZone();
  const botState = session.algoBot;
  const stats = getSessionStats();

  const sessionDuration = Math.floor((Date.now() - botState.sessionStartTime) / 1000);
  const minutes = Math.floor(sessionDuration / 60);
  const seconds = sessionDuration % 60;

  const handleExportSession = () => {
    const json = exportSessionJSON(session);
    downloadFile(
      json,
      `algobot-session-${botState.sessionId}.json`,
      "application/json"
    );
  };

  const handleClearSession = () => {
    if (window.confirm("Are you sure? This will clear all progress in this session.")) {
      clearSession();
    }
  };

  return (
    <div className="space-y-4 p-3">
      {/* Current Session */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm">Current Session</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Duration</span>
            <span className="font-medium">
              {minutes}m {seconds}s
            </span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Messages</span>
            <span className="font-medium">{botState.messages.length}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Current Phase</span>
            <Badge variant="outline">{botState.currentPhase}</Badge>
          </div>
        </CardContent>
      </Card>

      {/* Mastered Concepts */}
      {botState.masteredConcepts.length > 0 && (
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Mastered Concepts</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {botState.masteredConcepts.map((concept) => (
                <Badge key={concept} variant="default">
                  {concept}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Overall Stats */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm">Lifetime Stats</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Total Sessions</span>
            <span className="font-medium">{stats.totalSessions}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Concepts Mastered</span>
            <span className="font-medium">{stats.totalConceptsMastered}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Avg Session Duration</span>
            <span className="font-medium">{stats.avgSessionDuration}s</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Current Streak</span>
            <span className="font-medium">{stats.currentStreak} days</span>
          </div>
        </CardContent>
      </Card>

      {/* Actions */}
      <div className="flex flex-col gap-2">
        <Button
          onClick={handleExportSession}
          variant="outline"
          size="sm"
          className="w-full justify-center gap-2"
        >
          <Download className="h-4 w-4" />
          Export Session
        </Button>
        <Button
          onClick={handleClearSession}
          variant="destructive"
          size="sm"
          className="w-full justify-center gap-2"
        >
          <RotateCcw className="h-4 w-4" />
          Clear Session
        </Button>
      </div>
    </div>
  );
}
