"use client";

import {
  ArrowLeft,
  BookOpen,
  Code2,
  GitBranch,
  Play,
  RefreshCw,
  Terminal,
  Zap,
  ChevronRight,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { NarrationCategory, StepNarration } from "@/lib/trace/narrate";

// ─── category metadata ────────────────────────────────────────────────────────

interface CategoryMeta {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  iconColor: string;
  badgeClass: string;
}

const CATEGORY: Record<NarrationCategory, CategoryMeta> = {
  start: {
    icon: Play,
    label: "Start",
    iconColor: "text-emerald-600 dark:text-emerald-400",
    badgeClass:
      "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/20",
  },
  declare: {
    icon: Code2,
    label: "Declare",
    iconColor: "text-violet-600 dark:text-violet-400",
    badgeClass:
      "bg-violet-500/10 text-violet-700 dark:text-violet-300 border-violet-500/20",
  },
  assign: {
    icon: Zap,
    label: "Assign",
    iconColor: "text-blue-600 dark:text-blue-400",
    badgeClass:
      "bg-blue-500/10 text-blue-700 dark:text-blue-300 border-blue-500/20",
  },
  loop: {
    icon: RefreshCw,
    label: "Loop",
    iconColor: "text-amber-600 dark:text-amber-400",
    badgeClass:
      "bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/20",
  },
  condition: {
    icon: GitBranch,
    label: "Branch",
    iconColor: "text-orange-600 dark:text-orange-400",
    badgeClass:
      "bg-orange-500/10 text-orange-700 dark:text-orange-300 border-orange-500/20",
  },
  call: {
    icon: ChevronRight,
    label: "Call",
    iconColor: "text-sky-600 dark:text-sky-400",
    badgeClass:
      "bg-sky-500/10 text-sky-700 dark:text-sky-300 border-sky-500/20",
  },
  return: {
    icon: ArrowLeft,
    label: "Return",
    iconColor: "text-rose-600 dark:text-rose-400",
    badgeClass:
      "bg-rose-500/10 text-rose-700 dark:text-rose-300 border-rose-500/20",
  },
  print: {
    icon: Terminal,
    label: "Output",
    iconColor: "text-teal-600 dark:text-teal-400",
    badgeClass:
      "bg-teal-500/10 text-teal-700 dark:text-teal-300 border-teal-500/20",
  },
  block: {
    icon: BookOpen,
    label: "Block",
    iconColor: "text-muted-foreground",
    badgeClass: "bg-muted text-muted-foreground border-border",
  },
  other: {
    icon: Code2,
    label: "Step",
    iconColor: "text-muted-foreground",
    badgeClass: "bg-muted text-muted-foreground border-border",
  },
};

// ─── component ────────────────────────────────────────────────────────────────

export function WalkthroughTab({
  narration,
  step,
  totalSteps,
}: {
  narration: StepNarration;
  step: number;
  totalSteps: number;
}) {
  const meta = CATEGORY[narration.category];
  const Icon = meta.icon;

  return (
    <div className="space-y-4 py-1">
      {/* progress + category badge */}
      <div className="flex items-center justify-between gap-3">
        <span className="text-xs font-medium tabular-nums text-muted-foreground">
          {totalSteps > 0 ? `Step ${step + 1} / ${totalSteps}` : "—"}
        </span>
        <span
          className={cn(
            "flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-semibold",
            meta.badgeClass
          )}
        >
          <Icon className={cn("size-3", meta.iconColor)} aria-hidden />
          {meta.label}
        </span>
      </div>

      {/* title */}
      <div>
        <h3 className="text-lg font-semibold leading-snug tracking-tight">
          {narration.title}
        </h3>
        {narration.detail && (
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            {narration.detail}
          </p>
        )}
      </div>

      {/* source line */}
      {narration.lineText && (
        <div className="rounded-lg border bg-muted/40 p-3">
          <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
            Source
          </p>
          <pre className="overflow-x-auto font-mono text-xs leading-relaxed text-foreground/90">
            {narration.lineText}
          </pre>
        </div>
      )}

      {/* progress bar */}
      {totalSteps > 0 && (
        <div className="h-1 w-full overflow-hidden rounded-full bg-muted">
          <div
            className="h-full rounded-full bg-primary/60 transition-all duration-200"
            style={{ width: `${((step + 1) / totalSteps) * 100}%` }}
          />
        </div>
      )}
    </div>
  );
}
