"use client";

import { useEffect, useState } from "react";
import { GRIND_STORAGE_KEY, countByStatus, parseProgress } from "@/lib/grind/progress";
import { cn } from "@/lib/utils";

export function GrindStats({
  total,
  className,
}: {
  total: number;
  className?: string;
}) {
  const [stats, setStats] = useState({ solved: 0, skipped: 0, failed: 0, retrying: 0 });

  useEffect(() => {
    const map = parseProgress(localStorage.getItem(GRIND_STORAGE_KEY));
    setStats(countByStatus(map));
  }, []);

  const unsolved = total - stats.solved - stats.skipped - stats.failed - stats.retrying;

  return (
    <div
      className={cn(
        "grid grid-cols-2 gap-3 rounded-lg border bg-card p-4 text-sm sm:grid-cols-5",
        className
      )}
    >
      <div>
        <p className="text-xs text-muted-foreground">Solved</p>
        <p className="text-lg font-semibold text-emerald-600">{stats.solved}</p>
      </div>
      <div>
        <p className="text-xs text-muted-foreground">Retrying</p>
        <p className="text-lg font-semibold text-amber-600">{stats.retrying}</p>
      </div>
      <div>
        <p className="text-xs text-muted-foreground">Struggled</p>
        <p className="text-lg font-semibold text-rose-600">{stats.failed}</p>
      </div>
      <div>
        <p className="text-xs text-muted-foreground">Skipped</p>
        <p className="text-lg font-semibold">{stats.skipped}</p>
      </div>
      <div>
        <p className="text-xs text-muted-foreground">Not started</p>
        <p className="text-lg font-semibold text-muted-foreground">{unsolved}</p>
      </div>
    </div>
  );
}
