"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { useState } from "react";
import { ExternalLink, ArrowLeft, ArrowRight, ChevronDown } from "lucide-react";
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Quiz } from "@/components/lesson/quiz";
import { GrindProgressPanel } from "@/components/grind/grind-progress-panel";
import { TimedPractice } from "@/components/grind/timed-practice";
import { GrindPatternClues } from "@/components/grind/grind-pattern-clues";
import { GrindProblemOverview } from "@/components/grind/grind-problem-overview";
import { GrindPrerequisites } from "@/components/grind/grind-prerequisites";
import { GrindAlgorithmGuide } from "@/components/grind/grind-algorithm-guide";
import { GrindAIGuide } from "@/components/grind/grind-ai-guide";
import { StepsToSolve } from "@/components/grind/grind-steps-to-solve";
import { GrindRelatedLearning } from "@/components/grind/grind-related-learning";
import type { ApproachContent, GrindProblemContent, NeetCodeProblem } from "@/lib/grind/types";
import { neetcode150Problems } from "@/lib/neetcode150/catalog";
import { Loader2 } from "lucide-react";

const GrindVisualLab = dynamic(
  () => import("@/components/grind/grind-visual-lab").then((m) => m.GrindVisualLab),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full min-h-[400px] items-center justify-center rounded-xl border bg-muted/20">
        <Loader2 className="size-5 animate-spin text-muted-foreground" />
      </div>
    ),
  }
);

type SectionId = "overview" | "approaches" | "ai" | "fix" | "mastery" | "related";

const SECTIONS: { id: SectionId; label: string }[] = [
  { id: "overview",   label: "Overview"     },
  { id: "approaches", label: "Approaches"   },
  { id: "ai",         label: "AI Guide"     },
  { id: "fix",        label: "Fix the Code" },
  { id: "mastery",    label: "Mastery"      },
  { id: "related",    label: "Related"      },
];

const DIFF: Record<string, string> = {
  Easy:   "text-emerald-600 dark:text-emerald-400",
  Medium: "text-yellow-600  dark:text-yellow-400",
  Hard:   "text-red-600     dark:text-red-400",
};

// ── Disclosure ────────────────────────────────────────────────────────────────
function Disclosure({ title, defaultOpen = false, children }: {
  title: string; defaultOpen?: boolean; children: React.ReactNode;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-border/50 last:border-0">
      <button
        type="button"
        onClick={() => setOpen(o => !o)}
        className="flex w-full items-center justify-between py-4 text-left text-base font-semibold text-foreground hover:text-primary transition-colors"
      >
        {title}
        <ChevronDown className={cn("size-5 text-muted-foreground transition-transform duration-200", open && "rotate-180")} />
      </button>
      {open && <div className="pb-5 text-base leading-[1.75] text-foreground/80">{children}</div>}
    </div>
  );
}

// ── Problem identity ──────────────────────────────────────────────────────────
function ProblemIdentity({ meta, content }: { meta: NeetCodeProblem; content: GrindProblemContent }) {
  return (
    <div className="mb-8">
      {/* breadcrumb */}
      <div className="mb-3 flex items-center gap-2 text-sm text-muted-foreground">
        <Link href="/grind" className="hover:text-foreground transition-colors">Grind 150</Link>
        <span>/</span>
        <span>{meta.categoryTitle}</span>
      </div>

      {/* title */}
      <h1 className="text-2xl font-semibold text-foreground leading-snug sm:text-3xl">
        {meta.n}. {meta.name}
      </h1>

      {/* badges */}
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <span className={cn("text-base font-semibold", DIFF[meta.difficulty])}>{meta.difficulty}</span>
        <span className="rounded-md border border-border bg-muted/50 px-2.5 py-1 text-sm font-medium text-foreground/80">
          {content.pattern}
        </span>
        {content.dataStructures && content.dataStructures.length > 0 && (
          <span className="rounded-md border border-primary/30 bg-primary/5 px-2.5 py-1 text-sm font-medium text-primary/80">
            {content.dataStructures.join(" • ")}
          </span>
        )}
        <a
          href={meta.leetcodeUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          LeetCode <ExternalLink className="size-3.5" />
        </a>
      </div>
    </div>
  );
}

// ── Overview ──────────────────────────────────────────────────────────────────
function OverviewSection({ meta, content }: { meta: NeetCodeProblem; content: GrindProblemContent }) {
  return (
    <div className="space-y-10">
      <div>
        <ProblemIdentity meta={meta} content={content} />
        <GrindProgressPanel slug={meta.slug} />
      </div>
      <GrindProblemOverview content={content} analogy={content.analogy} intuition={content.intuition} />
      <GrindPatternClues pattern={content.pattern} clues={content.hiddenClues} />
      <GrindPrerequisites prerequisites={content.prerequisites ?? []} />
    </div>
  );
}

// ── Approach panel ────────────────────────────────────────────────────────────
function ApproachPanel({ approach }: { approach: ApproachContent }) {
  return (
    <div className="divide-y divide-border/50">
      {/* Header */}
      <div className="pb-6">
        <h3 className="text-xl font-semibold text-foreground">{approach.title}</h3>

        {approach.pausePrompt && (
          <div className="mt-4 rounded-lg border-l-4 border-yellow-400 bg-yellow-50/50 dark:bg-yellow-500/5 px-4 py-3">
            <p className="text-base leading-[1.75] text-foreground/80">
              <span className="font-semibold text-foreground">Pause — </span>
              {approach.pausePrompt}
            </p>
          </div>
        )}

        <p className="mt-4 text-base leading-[1.75] text-foreground/75">{approach.intuition}</p>
        {approach.whyBeginners && (
          <p className="mt-2 text-base leading-[1.75] text-muted-foreground">{approach.whyBeginners}</p>
        )}

        {/* Complexity */}
        <div className="mt-5 flex gap-8">
          <div>
            <span className="text-sm font-medium text-muted-foreground">Time complexity</span>
            <p className="mt-0.5 font-mono text-xl font-semibold text-emerald-600 dark:text-emerald-400">{approach.timeComplexity}</p>
            {approach.timeWhy && <p className="mt-1 text-sm text-muted-foreground leading-5 max-w-[220px]">{approach.timeWhy}</p>}
          </div>
          <div>
            <span className="text-sm font-medium text-muted-foreground">Space complexity</span>
            <p className="mt-0.5 font-mono text-xl font-semibold text-blue-600 dark:text-blue-400">{approach.spaceComplexity}</p>
            {approach.spaceWhy && <p className="mt-1 text-sm text-muted-foreground leading-5 max-w-[220px]">{approach.spaceWhy}</p>}
          </div>
        </div>
      </div>

      {/* Steps to do — optimal only, always visible */}
      {approach.level === "optimal" && approach.stepsToSolve && (
        <div className="rounded-xl border border-border/60 px-5 py-5">
          <StepsToSolve steps={approach.stepsToSolve} />
        </div>
      )}

      <Disclosure title="Algorithm" defaultOpen>
        {(approach.algorithmSteps?.length ?? 0) > 0 ? (
          <GrindAlgorithmGuide steps={approach.algorithmSteps!} />
        ) : (
          <ol className="list-decimal space-y-2.5 pl-5">
            {approach.logicSteps.map((s, i) => <li key={i}>{s}</li>)}
          </ol>
        )}
      </Disclosure>

      <Disclosure title="Intuition & theory">
        <p>{approach.theory}</p>
      </Disclosure>

      <Disclosure title="Java solution" defaultOpen>
        <pre className="overflow-x-auto rounded-lg border border-border/60 bg-muted/40 p-4 font-mono text-sm leading-[1.65]">
          <code>{approach.code}</code>
        </pre>
        {approach.codeAnnotations?.length > 0 && (
          <ul className="mt-4 space-y-2">
            {approach.codeAnnotations.map(a => (
              <li key={a.line} className="text-sm text-muted-foreground">
                <span className="font-mono font-semibold text-foreground/80">{a.line}</span> — {a.why}
              </li>
            ))}
          </ul>
        )}
      </Disclosure>

      <Disclosure title="Common mistakes">
        <ul className="list-disc space-y-2 pl-5">
          {approach.weaknesses.map(w => <li key={w}>{w}</li>)}
          {approach.mistakes.map(m => (
            <li key={m.bug}><span className="font-semibold text-foreground/90">{m.bug}</span> — {m.why}</li>
          ))}
        </ul>
      </Disclosure>

      {approach.whenToUse && (
        <Disclosure title="Pattern recognition">
          <p>{approach.whenToUse}</p>
        </Disclosure>
      )}

      <div className="pt-5">
        <p className="mb-3 text-sm font-semibold text-muted-foreground">Quick check</p>
        <Quiz question={approach.quiz.question} options={approach.quiz.options} answer={approach.quiz.answer} hint={approach.quiz.hint} />
      </div>
    </div>
  );
}

// ── Approaches section ────────────────────────────────────────────────────────
function ApproachesSection({ approaches, activeApproach, onApproachChange }: {
  approaches: ApproachContent[];
  activeApproach: string;
  onApproachChange: (l: string) => void;
}) {
  const current = approaches.find(a => a.level === activeApproach) ?? approaches[0];
  return (
    <div>
      <div role="tablist" className="mb-7 flex gap-1.5 rounded-lg border border-border bg-muted/30 p-1.5">
        {approaches.map(a => {
          const active = a.level === activeApproach;
          return (
            <button
              key={a.level}
              role="tab"
              aria-selected={active}
              onClick={() => onApproachChange(a.level)}
              className={cn(
                "flex-1 rounded-md px-4 py-2 text-base font-medium transition-all",
                active ? "bg-background text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
              )}
            >
              {{ brute: "Brute Force", better: "Better", optimal: "Optimal" }[a.level]}
            </button>
          );
        })}
      </div>
      {current && <ApproachPanel approach={current} />}
    </div>
  );
}

// ── Fix the Code ──────────────────────────────────────────────────────────────
function FixSection({ content }: { content: GrindProblemContent }) {
  return (
    <div className="divide-y divide-border/50">
      <div className="pb-6">
        <h2 className="text-xl font-semibold">Fix the Code</h2>
        <p className="mt-2 text-base leading-[1.75] text-foreground/75">
          The editor has{" "}
          <span className="font-semibold text-foreground">
            {content.fixTheCode.bugs.length === 1 ? "1 intentional bug" : `${content.fixTheCode.bugs.length} bugs`}
          </span>. Run it, spot the wrong output, fix it.
        </p>
      </div>
      <Disclosure title="Debug hints">
        <ol className="list-decimal space-y-2 pl-5">
          {content.fixTheCode.debugSteps.map(s => <li key={s}>{s}</li>)}
        </ol>
      </Disclosure>
      <Disclosure title="Reveal bugs">
        <ul className="list-disc space-y-2 pl-5">
          {content.fixTheCode.bugs.map(b => <li key={b}>{b}</li>)}
        </ul>
      </Disclosure>
      <Disclosure title="Reveal fixed solution">
        <pre className="overflow-x-auto rounded-lg border border-border/60 bg-muted/40 p-4 font-mono text-sm leading-[1.65]">
          <code>{content.fixTheCode.fixedCode}</code>
        </pre>
      </Disclosure>
    </div>
  );
}

// ── Mastery ───────────────────────────────────────────────────────────────────
function MasterySection({ content, meta }: { content: GrindProblemContent; meta: NeetCodeProblem }) {
  return (
    <div className="space-y-10">
      <div>
        <h2 className="text-xl font-semibold">Mastery Check</h2>
        <p className="mt-1.5 text-base text-muted-foreground">Can you answer all four without hints?</p>
      </div>
      <div className="space-y-3">
        {content.masteryQuiz.map((q, i) => (
          <Quiz key={q.question} question={`${i + 1}. ${q.question}`} options={q.options} answer={q.answer} hint={q.hint} />
        ))}
      </div>
      <div className="border-t pt-8">
        <h2 className="text-xl font-semibold">Interview Practice</h2>
        <p className="mt-1.5 mb-6 text-base text-muted-foreground">
          {content.timedMinutes} min — explain brute → optimal out loud, then code on LeetCode.
        </p>
        <TimedPractice slug={meta.slug} minutes={content.timedMinutes} prompt={content.timedPrompt} />
      </div>
      <div>
        <p className="mb-3 text-base font-semibold text-foreground">Takeaways</p>
        <ul className="list-disc space-y-2 pl-5 text-base leading-[1.75] text-foreground/75">
          {content.takeaways.map(t => <li key={t}>{t}</li>)}
        </ul>
      </div>
    </div>
  );
}

// ── Right panel ───────────────────────────────────────────────────────────────
function RightViz({ content, activeSection, activeApproach }: {
  content: GrindProblemContent; activeSection: SectionId; activeApproach: string;
}) {
  const optimal = content.approaches.find(a => a.level === "optimal");
  const current = content.approaches.find(a => a.level === activeApproach) ?? optimal;
  if (activeSection === "fix")
    return <GrindVisualLab fallbackCode={content.fixTheCode.brokenCode} dryRun={optimal?.dryRun} editable />;
  return (
    <GrindVisualLab
      key={activeApproach}
      approach={current}
      fallbackCode={current?.code ?? optimal?.code ?? ""}
      traceFallback={optimal?.code}
      dryRun={optimal?.dryRun}
    />
  );
}

// ── Root ──────────────────────────────────────────────────────────────────────
export function GrindProblemView({ meta, content }: { meta: NeetCodeProblem; content: GrindProblemContent }) {
  const [activeSection, setActiveSection] = useState<SectionId>("overview");
  const [activeApproach, setActiveApproach] = useState<"brute" | "better" | "optimal">(
    (content.approaches[0]?.level ?? "brute") as "brute" | "better" | "optimal"
  );

  const idx  = neetcode150Problems.findIndex(p => p.slug === meta.slug);
  const prev = idx > 0 ? neetcode150Problems[idx - 1] : undefined;
  const next = idx < neetcode150Problems.length - 1 ? neetcode150Problems[idx + 1] : undefined;
  const currentApproach = content.approaches.find(a => a.level === activeApproach) ?? content.approaches[0];

  return (
    <div className="flex h-screen flex-col overflow-hidden">
      {/* tab bar */}
      <div className="sticky top-0 z-20 border-b bg-background/95 backdrop-blur-sm px-4 sm:px-8">
        <div className="mx-auto max-w-screen-2xl">
          <div role="tablist" className="flex overflow-x-auto scrollbar-none">
            {SECTIONS.map(s => (
              <button
                key={s.id}
                role="tab"
                aria-selected={activeSection === s.id}
                onClick={() => setActiveSection(s.id)}
                className={cn(
                  "shrink-0 border-b-2 px-5 py-4 text-base font-medium transition-colors",
                  activeSection === s.id
                    ? "border-primary text-foreground"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                )}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* resizable two-column */}
      <ResizablePanelGroup
        orientation="horizontal"
        className="flex-1"
      >
        {/* left panel */}
        <ResizablePanel defaultSize={54} minSize={30} className="min-w-0">
          <div className="h-[calc(100vh-3.25rem)] overflow-y-auto px-6 py-8 sm:px-10">
            {activeSection === "overview"   && <OverviewSection meta={meta} content={content} />}
            {activeSection === "approaches" && (
              <ApproachesSection
                approaches={content.approaches}
                activeApproach={activeApproach}
                onApproachChange={l => setActiveApproach(l as "brute" | "better" | "optimal")}
              />
            )}
            {activeSection === "ai" && (
              <GrindAIGuide slug={meta.slug} problemName={meta.name} approachName={currentApproach?.title ?? content.pattern} />
            )}
            {activeSection === "fix"     && <FixSection content={content} />}
            {activeSection === "mastery" && <MasterySection content={content} meta={meta} />}
            {activeSection === "related" && <GrindRelatedLearning content={content} currentSlug={meta.slug} />}

            <nav className="mt-14 flex justify-between gap-4 border-t pt-7">
              {prev ? (
                <Link href={`/grind/${prev.slug}`} className={cn(buttonVariants({ variant: "outline" }), "gap-2 text-base h-10 px-5")}>
                  <ArrowLeft className="size-4" />{prev.name}
                </Link>
              ) : <span />}
              {next && (
                <Link href={`/grind/${next.slug}`} className={cn(buttonVariants({ variant: "outline" }), "ml-auto gap-2 text-base h-10 px-5")}>
                  {next.name}<ArrowRight className="size-4" />
                </Link>
              )}
            </nav>
          </div>
        </ResizablePanel>

        {/* drag handle */}
        <ResizableHandle
          withHandle
          className="hidden lg:flex w-2 bg-border/30 hover:bg-primary/15 transition-colors data-[resize-handle-state=drag]:bg-primary/25"
        />

        {/* right panel */}
        <ResizablePanel defaultSize={46} minSize={25} className="hidden lg:block">
          <div className="h-[calc(100vh-3.25rem)] overflow-y-auto p-4">
            <RightViz content={content} activeSection={activeSection} activeApproach={activeApproach} />
          </div>
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  );
}
