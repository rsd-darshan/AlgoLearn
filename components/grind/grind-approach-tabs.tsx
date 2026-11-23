"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { CollapsibleSection } from "@/components/grind/collapsible-section";
import { Quiz } from "@/components/lesson/quiz";
import { GrindAlgorithmGuide } from "@/components/grind/grind-algorithm-guide";
import type { ApproachContent, DryRunStep } from "@/lib/grind/types";
import { Loader2 } from "lucide-react";

const GrindVisualLab = dynamic(
  () => import("@/components/grind/grind-visual-lab").then((m) => m.GrindVisualLab),
  { loading: () => <div className="h-[520px] animate-pulse rounded-xl bg-muted" /> }
);

const LEVEL_COLORS: Record<string, { tab: string; badge: string }> = {
  brute: {
    tab: "data-[state=active]:bg-muted data-[state=active]:text-foreground",
    badge: "bg-muted text-muted-foreground",
  },
  better: {
    tab: "data-[state=active]:bg-sky-500/10 data-[state=active]:text-sky-700 dark:data-[state=active]:text-sky-300",
    badge: "bg-sky-500/10 text-sky-700 dark:text-sky-300",
  },
  optimal: {
    tab: "data-[state=active]:bg-primary/10 data-[state=active]:text-primary",
    badge: "bg-primary/15 text-primary",
  },
};

const LEVEL_LABELS: Record<string, string> = {
  brute: "Brute Force",
  better: "Better",
  optimal: "Optimal",
};

function ApproachPanel({
  approach,
  optimalDryRun,
  traceFallback,
}: {
  approach: ApproachContent;
  optimalDryRun?: DryRunStep[];
  traceFallback?: string;
}) {
  const colors = LEVEL_COLORS[approach.level];

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(420px,48%)] lg:items-start">
      {/* ── Left: reading content ── */}
      <div className="min-w-0 space-y-4">
        {/* Intuition */}
        <div>
          <span
            className={cn(
              "mb-2 inline-block rounded-md px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider",
              colors.badge
            )}
          >
            {approach.level}
          </span>
          <h3 className="text-xl font-semibold tracking-tight">{approach.title}</h3>
          {approach.pausePrompt && (
            <div className="mt-3 rounded-lg border border-amber-500/25 bg-amber-500/5 px-4 py-3 text-sm">
              <span className="font-semibold text-foreground">Pause — </span>
              {approach.pausePrompt}
            </div>
          )}
          <p className="mt-3 leading-7 text-muted-foreground">{approach.intuition}</p>
        </div>

        {/* Algorithm — guided or simple */}
        <CollapsibleSection title="Algorithm" defaultOpen>
          {approach.algorithmSteps && approach.algorithmSteps.length > 0 ? (
            <GrindAlgorithmGuide steps={approach.algorithmSteps} />
          ) : (
            <ol className="list-decimal space-y-2 pl-5 text-sm text-muted-foreground">
              {approach.logicSteps.map((step, i) => (
                <li key={i}>{step}</li>
              ))}
            </ol>
          )}
        </CollapsibleSection>

        {/* Logic & theory */}
        <CollapsibleSection title="Logic & theory">
          <p className="text-sm leading-7 text-muted-foreground">{approach.theory}</p>
        </CollapsibleSection>

        {/* Java solution */}
        <CollapsibleSection title="Java solution">
          <pre className="overflow-x-auto rounded-lg border bg-muted/40 p-3 font-mono text-xs leading-relaxed">
            <code>{approach.code}</code>
          </pre>
          <ul className="mt-2 space-y-1.5 text-xs text-muted-foreground">
            {approach.codeAnnotations.map((a) => (
              <li key={a.line}>
                <span className="font-medium text-foreground">{a.line}</span> — {a.why}
              </li>
            ))}
          </ul>
        </CollapsibleSection>

        {/* Complexity & pitfalls */}
        <CollapsibleSection title="Complexity & pitfalls">
          <div className="grid grid-cols-2 gap-2 text-sm">
            <div className="rounded-md border px-3 py-2">
              <p className="text-[10px] font-semibold uppercase text-muted-foreground">Time</p>
              <p className="font-mono font-semibold text-emerald-600 dark:text-emerald-400">
                {approach.timeComplexity}
              </p>
              {approach.timeWhy && (
                <p className="mt-1 text-[11px] text-muted-foreground">{approach.timeWhy}</p>
              )}
            </div>
            <div className="rounded-md border px-3 py-2">
              <p className="text-[10px] font-semibold uppercase text-muted-foreground">Space</p>
              <p className="font-mono font-semibold text-sky-600 dark:text-sky-400">
                {approach.spaceComplexity}
              </p>
              {approach.spaceWhy && (
                <p className="mt-1 text-[11px] text-muted-foreground">{approach.spaceWhy}</p>
              )}
            </div>
          </div>
          <ul className="mt-3 list-disc space-y-1 pl-4 text-xs text-muted-foreground">
            {approach.weaknesses.map((w) => (
              <li key={w}>{w}</li>
            ))}
            {approach.mistakes.map((m) => (
              <li key={m.bug}>
                <span className="text-foreground">{m.bug}</span> — {m.why}
              </li>
            ))}
          </ul>
        </CollapsibleSection>

        {/* When to use this pattern */}
        {approach.whenToUse && (
          <CollapsibleSection title="Pattern recognition">
            <p className="text-sm leading-relaxed text-muted-foreground">{approach.whenToUse}</p>
          </CollapsibleSection>
        )}

        {/* Approach quiz */}
        <Quiz
          question={approach.quiz.question}
          options={approach.quiz.options}
          answer={approach.quiz.answer}
          hint={approach.quiz.hint}
        />
      </div>

      {/* ── Right: sticky visualization ── */}
      <aside className="min-w-0 lg:sticky lg:top-14 lg:max-h-[calc(100vh-3.5rem)] lg:overflow-y-auto">
        <GrindVisualLab
          approach={approach}
          fallbackCode={approach.code}
          traceFallback={traceFallback}
          dryRun={optimalDryRun}
        />
      </aside>
    </div>
  );
}

export function GrindApproachTabs({
  approaches,
  optimalDryRun,
}: {
  approaches: ApproachContent[];
  optimalDryRun?: DryRunStep[];
}) {
  const [active, setActive] = useState<ApproachLevel>(approaches[0]?.level ?? "brute");
  const optimal = approaches.find((a) => a.level === "optimal");
  const current = approaches.find((a) => a.level === active) ?? approaches[0];

  return (
    <section className="border-b border-border/60 py-8" id="approaches">
      <h2 className="mb-5 text-lg font-semibold">Approaches</h2>

      {/* Tab bar */}
      <div
        role="tablist"
        className="mb-6 flex gap-1 rounded-xl border border-border bg-muted/30 p-1"
      >
        {approaches.map((a) => {
          const isActive = a.level === active;
          const colors = LEVEL_COLORS[a.level];
          return (
            <button
              key={a.level}
              role="tab"
              aria-selected={isActive}
              data-state={isActive ? "active" : "inactive"}
              onClick={() => setActive(a.level)}
              className={cn(
                "flex-1 rounded-lg px-3 py-2 text-sm font-medium transition-all",
                "text-muted-foreground hover:text-foreground",
                colors.tab,
                isActive && "shadow-sm"
              )}
            >
              {LEVEL_LABELS[a.level]}
            </button>
          );
        })}
      </div>

      {/* Active approach panel */}
      <ApproachPanel
        approach={current}
        optimalDryRun={optimalDryRun}
        traceFallback={optimal?.code}
      />
    </section>
  );
}

// Re-export type for use in view
type ApproachLevel = "brute" | "better" | "optimal";
