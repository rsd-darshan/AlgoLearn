"use client";

import { useState } from "react";
import { ChevronDown, ChevronRight, Eye, EyeOff } from "lucide-react";
import { cn } from "@/lib/utils";
import type { AlgorithmStep } from "@/lib/grind/types";

function StepCard({
  step,
  isOpen,
  onToggle,
}: {
  step: AlgorithmStep;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const [showCode, setShowCode] = useState(false);
  const [showHint, setShowHint] = useState(false);

  return (
    <div
      className={cn(
        "rounded-xl border transition-all",
        isOpen
          ? "border-primary/30 bg-primary/5 shadow-sm"
          : "border-border bg-card/50 hover:border-border/80"
      )}
    >
      {/* Step header */}
      <button
        onClick={onToggle}
        className="flex w-full items-start gap-3 p-4 text-left"
      >
        <span
          className={cn(
            "flex size-6 shrink-0 items-center justify-center rounded-full text-xs font-bold",
            isOpen
              ? "bg-primary text-primary-foreground"
              : "bg-muted text-muted-foreground"
          )}
        >
          {step.step}
        </span>
        <div className="min-w-0 flex-1">
          <p className={cn("font-medium text-sm", isOpen ? "text-foreground" : "text-foreground/80")}>
            {step.title}
          </p>
          {!isOpen && (
            <p className="mt-0.5 text-xs text-muted-foreground line-clamp-1">{step.why}</p>
          )}
        </div>
        {isOpen ? (
          <ChevronDown className="mt-0.5 size-4 shrink-0 text-primary" />
        ) : (
          <ChevronRight className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
        )}
      </button>

      {/* Expanded content */}
      {isOpen && (
        <div className="space-y-3 px-4 pb-4">
          {/* Why */}
          <p className="text-sm leading-relaxed text-muted-foreground">{step.why}</p>

          {/* Hint reveal */}
          {step.hint && (
            <div>
              <button
                onClick={() => setShowHint(!showHint)}
                className="flex items-center gap-1.5 text-xs font-medium text-amber-600 hover:text-amber-700 dark:text-amber-400"
              >
                {showHint ? <EyeOff className="size-3.5" /> : <Eye className="size-3.5" />}
                {showHint ? "Hide hint" : "Show hint"}
              </button>
              {showHint && (
                <p className="mt-2 rounded-lg border border-amber-500/25 bg-amber-500/5 px-3 py-2 text-xs text-muted-foreground">
                  {step.hint}
                </p>
              )}
            </div>
          )}

          {/* Code reveal */}
          <div>
            <button
              onClick={() => setShowCode(!showCode)}
              className="flex items-center gap-1.5 text-xs font-medium text-primary hover:text-primary/80"
            >
              {showCode ? <EyeOff className="size-3.5" /> : <Eye className="size-3.5" />}
              {showCode ? "Hide code" : "Reveal code for this step"}
            </button>
            {showCode && (
              <pre className="mt-2 overflow-x-auto rounded-lg border bg-muted/40 p-3 font-mono text-xs leading-relaxed">
                <code>{step.code}</code>
              </pre>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export function GrindAlgorithmGuide({ steps }: { steps: AlgorithmStep[] }) {
  const [openStep, setOpenStep] = useState<number | null>(null);

  return (
    <div className="space-y-2">
      <p className="text-xs text-muted-foreground mb-3">
        Work through each step before revealing the code. Try to write it yourself first.
      </p>
      {steps.map((step) => (
        <StepCard
          key={step.step}
          step={step}
          isOpen={openStep === step.step}
          onToggle={() => setOpenStep(openStep === step.step ? null : step.step)}
        />
      ))}
    </div>
  );
}
