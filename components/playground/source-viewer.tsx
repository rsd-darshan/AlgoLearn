"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { stepHighlight } from "@/lib/trace/highlight-styles";

export function SourceViewer({
  source,
  highlightLine,
}: {
  source: string;
  highlightLine: number | null;
}) {
  const lines = source.split("\n");
  const containerRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const active = activeRef.current;
    if (!container || !active) return;

    const containerRect = container.getBoundingClientRect();
    const activeRect = active.getBoundingClientRect();

    // Position of the active line relative to the scroll container's content
    const relativeTop =
      activeRect.top - containerRect.top + container.scrollTop;
    const desired =
      relativeTop - container.clientHeight / 2 + activeRect.height / 2;

    const diff = Math.abs(desired - container.scrollTop);

    container.scrollTo({
      top: Math.max(0, desired),
      behavior: diff < 500 ? "smooth" : "instant",
    });
  }, [highlightLine]);

  return (
    <div ref={containerRef} className="h-full overflow-auto bg-background">
      <pre className="min-w-max font-mono text-xs leading-6">
        <code>
          {lines.map((line, i) => {
            const n = i + 1;
            const active = highlightLine === n;
            return (
              <div
                key={n}
                ref={active ? activeRef : undefined}
                aria-current={active ? "step" : undefined}
                className={cn(
                  "group flex gap-3 border-l-2 border-transparent transition-colors duration-100",
                  active ? stepHighlight.line : "hover:bg-muted/30"
                )}
              >
                {/* ▶ marker */}
                <span
                  className={cn(
                    "w-4 shrink-0 select-none text-center",
                    active ? stepHighlight.lineMarker : "text-transparent"
                  )}
                  aria-hidden
                >
                  ▶
                </span>

                {/* line number */}
                <span
                  className={cn(
                    "w-8 shrink-0 select-none pr-2 text-right tabular-nums transition-colors duration-100",
                    active
                      ? stepHighlight.lineNum
                      : "text-muted-foreground/50 group-hover:text-muted-foreground"
                  )}
                >
                  {n}
                </span>

                {/* source text */}
                <span
                  className={cn(
                    "flex-1 whitespace-pre pr-4",
                    active ? "text-foreground font-medium" : "text-foreground/80"
                  )}
                >
                  {line || " "}
                </span>
              </div>
            );
          })}
        </code>
      </pre>
    </div>
  );
}
