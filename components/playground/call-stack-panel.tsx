"use client";

import { Layers } from "lucide-react";
import { cn } from "@/lib/utils";

export function CallStackPanel({ stack }: { stack: string[] }) {
  if (stack.length === 0) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-2 p-6 text-center text-muted-foreground">
        <Layers className="size-7 opacity-40" aria-hidden />
        <p className="text-sm">Call stack is empty.</p>
      </div>
    );
  }

  return (
    <ol className="p-3" aria-label="Call stack frames">
      {stack
        .slice()
        .reverse()
        .map((frame, i) => {
          const isTop = i === 0;
          const depth = stack.length - 1 - i;
          return (
            <li key={`${frame}-${depth}`} className="relative pl-6">
              <span
                className={cn(
                  "absolute left-2 top-0 h-full w-px",
                  i < stack.length - 1 ? "bg-border" : "bg-transparent"
                )}
                aria-hidden
              />
              <span
                className={cn(
                  "absolute left-[5px] top-3 size-2 rounded-full ring-2 ring-background",
                  isTop ? "bg-primary" : "bg-muted-foreground/40"
                )}
                aria-hidden
              />
              <div
                className={cn(
                  "my-1 flex items-center justify-between rounded-md border px-3 py-1.5 font-mono text-sm transition-colors",
                  isTop
                    ? "border-primary/40 bg-primary/10 text-primary"
                    : "border-border bg-card text-muted-foreground"
                )}
              >
                <span className="truncate">{frame}</span>
                <span className="ml-2 shrink-0 rounded bg-muted/60 px-1.5 py-0.5 text-[10px] text-muted-foreground">
                  #{depth}
                </span>
              </div>
            </li>
          );
        })}
    </ol>
  );
}
