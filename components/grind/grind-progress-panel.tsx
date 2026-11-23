"use client";

import { useCallback, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  GRIND_STORAGE_KEY,
  defaultEntry,
  parseProgress,
} from "@/lib/grind/progress";
import type { GrindProgressEntry, GrindStatus } from "@/lib/grind/types";

export function GrindProgressPanel({
  slug,
  className,
}: {
  slug: string;
  className?: string;
}) {
  const [entry, setEntry] = useState<GrindProgressEntry>(defaultEntry());
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const map = parseProgress(localStorage.getItem(GRIND_STORAGE_KEY));
    setEntry(map[slug] ?? defaultEntry());
  }, [slug]);

  const save = useCallback(
    (patch: Partial<GrindProgressEntry> & { status: GrindStatus }) => {
      const map = parseProgress(localStorage.getItem(GRIND_STORAGE_KEY));
      const prev = map[slug] ?? defaultEntry();
      const next: GrindProgressEntry = {
        ...prev,
        ...patch,
        attempts: prev.attempts + 1,
        lastAttemptAt: new Date().toISOString(),
      };
      map[slug] = next;
      localStorage.setItem(GRIND_STORAGE_KEY, JSON.stringify(map));
      setEntry(next);
    },
    [slug]
  );

  if (!mounted) {
    return (
      <div className={cn("rounded-lg border bg-card p-4 text-sm text-muted-foreground", className)}>
        Loading progress…
      </div>
    );
  }

  const statusLabel: Record<GrindStatus, string> = {
    unsolved: "Not started",
    solved: "Solved",
    skipped: "Skipped",
    failed: "Needs review",
    retrying: "Retrying",
  };

  return (
    <div className={cn("rounded-lg border bg-card p-4", className)}>
      <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        Your progress
      </p>
      <p className="mt-1 text-sm font-medium">
        Status: <span className="text-primary">{statusLabel[entry.status]}</span>
      </p>
      <p className="text-xs text-muted-foreground">Attempts: {entry.attempts}</p>
      {entry.bestTimeSec != null && (
        <p className="text-xs text-muted-foreground">
          Best time: {Math.floor(entry.bestTimeSec / 60)}m {entry.bestTimeSec % 60}s
        </p>
      )}
      <div className="mt-3 flex flex-wrap gap-2">
        <Button size="sm" onClick={() => save({ status: "solved" })}>
          Mark solved
        </Button>
        <Button size="sm" variant="outline" onClick={() => save({ status: "retrying" })}>
          Retry later
        </Button>
        <Button size="sm" variant="outline" onClick={() => save({ status: "skipped" })}>
          Skip
        </Button>
        <Button size="sm" variant="ghost" onClick={() => save({ status: "failed" })}>
          Struggled
        </Button>
      </div>
    </div>
  );
}
