"use client";

import dynamic from "next/dynamic";
import { useCallback, useMemo, useState } from "react";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  isRunnableJava,
  sampleInputsFromDryRun,
  wrapGrindCode,
} from "@/lib/grind/wrap-java";
import { parseMethodParams } from "@/lib/java-parse";
import type { ApproachContent } from "@/lib/grind/types";

const PlaygroundEmbed = dynamic(
  () => import("@/components/playground/playground-embed").then((m) => m.PlaygroundEmbed),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[480px] items-center justify-center text-sm text-muted-foreground">
        <Loader2 className="size-4 animate-spin" aria-hidden />
      </div>
    ),
  }
);

export type VisualMode = "dry-run" | "beginner" | "debug";

export function GrindVisualLab({
  approach,
  fallbackCode,
  dryRun,
  className,
  traceFallback,
  editable = false,
}: {
  approach?: ApproachContent;
  fallbackCode: string;
  dryRun?: { label: string; lines: string[] }[];
  brokenCode?: string;
  className?: string;
  defaultMode?: VisualMode;
  traceFallback?: string;
  showBuilder?: boolean;
  editable?: boolean;
}) {
  const rawCode = approach?.code ?? fallbackCode;

  const traceSource = useMemo(() => {
    if (isRunnableJava(rawCode)) return rawCode;
    if (traceFallback && isRunnableJava(traceFallback)) return traceFallback;
    return rawCode;
  }, [rawCode, traceFallback]);

  const sampleInputs = useMemo(() => {
    const params = parseMethodParams(traceSource);
    return dryRun
      ? sampleInputsFromDryRun(dryRun, params.map((p) => p.name))
      : {};
  }, [traceSource, dryRun]);

  const wrapped = useMemo(
    () => wrapGrindCode(traceSource, { testInputs: sampleInputs }),
    [traceSource, sampleInputs]
  );

  const wrapForExecution = useCallback(
    (code: string) => wrapGrindCode(code, { testInputs: sampleInputs }).source,
    [sampleInputs]
  );

  if (!wrapped.runnable) {
    return (
      <div className={cn("overflow-hidden rounded-xl border bg-card shadow-sm", className)}>
        <div className="border-b bg-muted/20 px-3 py-2 text-xs text-muted-foreground">
          Visualizer unavailable for this approach — view the optimal approach to trace it.
        </div>
        <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-foreground/80">
          <code>{rawCode}</code>
        </pre>
      </div>
    );
  }

  return (
    <div className={cn("overflow-hidden rounded-xl border bg-card shadow-sm", className)}>
      <PlaygroundEmbed
        key={wrapped.source.length}
        initialSource={traceSource}
        height={editable ? 640 : 580}
        dense
        defaultTestInputs={wrapped.testInputs}
        autoRun={!editable}
        readOnly={!editable}
        defaultTab="visual"
        wrapForExecution={wrapForExecution}
      />
    </div>
  );
}
