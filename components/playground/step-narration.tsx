"use client";

import {
  ArrowRight,
  Box,
  GitBranch,
  MessageSquare,
  Play,
  RefreshCw,
  Repeat,
  Terminal,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { NarrationCategory, StepNarration } from "@/lib/trace/narrate";

const categoryStyles: Record<
  NarrationCategory,
  { icon: typeof Play; ring: string; bg: string }
> = {
  start: {
    icon: Play,
    ring: "ring-sky-500/30",
    bg: "bg-sky-500/10 text-sky-700 dark:text-sky-300",
  },
  declare: {
    icon: Box,
    ring: "ring-violet-500/30",
    bg: "bg-violet-500/10 text-violet-700 dark:text-violet-300",
  },
  assign: {
    icon: ArrowRight,
    ring: "ring-amber-500/30",
    bg: "bg-amber-500/10 text-amber-800 dark:text-amber-300",
  },
  loop: {
    icon: Repeat,
    ring: "ring-emerald-500/30",
    bg: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
  },
  condition: {
    icon: GitBranch,
    ring: "ring-orange-500/30",
    bg: "bg-orange-500/10 text-orange-800 dark:text-orange-300",
  },
  call: {
    icon: MessageSquare,
    ring: "ring-cyan-500/30",
    bg: "bg-cyan-500/10 text-cyan-800 dark:text-cyan-300",
  },
  return: {
    icon: RefreshCw,
    ring: "ring-rose-500/30",
    bg: "bg-rose-500/10 text-rose-700 dark:text-rose-300",
  },
  print: {
    icon: Terminal,
    ring: "ring-lime-500/30",
    bg: "bg-lime-500/10 text-lime-800 dark:text-lime-300",
  },
  block: {
    icon: Box,
    ring: "ring-muted-foreground/20",
    bg: "bg-muted text-muted-foreground",
  },
  other: {
    icon: Play,
    ring: "ring-primary/20",
    bg: "bg-primary/10 text-primary",
  },
};

export function StepNarrationPanel({
  narration,
  step,
  totalSteps,
  line,
  compact = false,
}: {
  narration: StepNarration;
  step: number;
  totalSteps: number;
  line: number | null;
  compact?: boolean;
}) {
  const style = categoryStyles[narration.category];
  const Icon = style.icon;

  return (
    <div
      className={cn(
        "border-b bg-gradient-to-r from-card via-card to-muted/20",
        compact ? "px-3 py-2" : "px-4 py-3"
      )}
      aria-live="polite"
      aria-atomic="true"
    >
      <div className="flex gap-3">
        <div
          className={cn(
            "flex size-9 shrink-0 items-center justify-center rounded-lg ring-1 ring-inset",
            style.bg,
            style.ring
          )}
        >
          <Icon className="size-4" aria-hidden />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
              What&apos;s happening
            </span>
            {totalSteps > 0 && (
              <span className="rounded-full bg-muted px-2 py-0.5 font-mono text-[10px] text-muted-foreground">
                Step {step + 1} / {totalSteps}
              </span>
            )}
            {line != null && line > 0 && (
              <span className="rounded-full bg-primary/10 px-2 py-0.5 font-mono text-[10px] text-primary">
                Line {line}
              </span>
            )}
          </div>
          <p
            className={cn(
              "mt-1 font-semibold leading-snug text-foreground",
              compact ? "text-sm" : "text-base"
            )}
          >
            {narration.title}
          </p>
          {narration.detail && (
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
              {narration.detail}
            </p>
          )}
          {narration.lineText && !compact && (
            <pre className="mt-2 overflow-x-auto rounded-md border bg-muted/40 px-2.5 py-1.5 font-mono text-xs text-foreground/90">
              {narration.lineText}
            </pre>
          )}
        </div>
      </div>
    </div>
  );
}
