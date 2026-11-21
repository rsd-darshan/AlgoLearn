"use client";

import type { TraceValue } from "@/lib/trace/types";
import { cn } from "@/lib/utils";

export function LinkedListDiagram({
  value,
  highlightedRefIds = new Set(),
  name,
}: {
  value: TraceValue;
  highlightedRefIds?: Set<string>;
  name?: string;
}) {
  const nodes: TraceValue[] = [];
  let current: TraceValue | undefined = value;
  const seen = new Set<string>();
  let cycleTo: string | null = null;

  while (current && current.kind === "listNode") {
    if (current.refId && seen.has(current.refId)) {
      cycleTo = current.refId;
      break;
    }
    if (current.refId) seen.add(current.refId);
    nodes.push(current);
    current = current.fields?.next;
    if (current?.kind === "ref" && current.refId && seen.has(current.refId)) {
      cycleTo = current.refId;
      break;
    }
  }

  if (nodes.length === 0) {
    return (
      <p className="rounded border border-dashed border-border p-3 text-center text-xs text-muted-foreground">
        empty list
      </p>
    );
  }

  return (
    <figure className="rounded-lg border border-border bg-card/60 p-3 shadow-sm">
      <figcaption className="mb-3 flex items-center justify-between text-xs">
        <div className="flex items-center gap-2 font-mono">
          {name && <span className="text-foreground">{name}</span>}
          <span className="rounded bg-muted px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground">
            {value.type ?? "ListNode"}
          </span>
          <span className="text-muted-foreground">len {nodes.length}</span>
        </div>
        {cycleTo && (
          <span className="rounded bg-amber-500/10 px-1.5 py-0.5 text-[10px] font-medium text-amber-600 dark:text-amber-400">
            cycle → {cycleTo}
          </span>
        )}
      </figcaption>

      <div className="flex items-center gap-1 overflow-x-auto pb-1">
        {name && (
          <div className="mr-1 flex flex-col items-center text-[10px] text-muted-foreground">
            <span className="font-mono">{name}</span>
            <Arrow direction="down" />
          </div>
        )}
        {nodes.map((node, i) => {
          const isHighlighted = node.refId
            ? highlightedRefIds.has(node.refId)
            : false;
          return (
            <div key={node.refId ?? i} className="flex items-center">
              <div
                className={cn(
                  "flex shrink-0 overflow-hidden rounded-md border bg-background font-mono text-sm shadow-sm transition-colors",
                  isHighlighted
                    ? "border-primary ring-2 ring-primary/40"
                    : "border-border"
                )}
              >
                <div className="flex flex-col items-center border-r border-border px-3 py-1.5">
                  <span className="text-[9px] uppercase tracking-wider text-muted-foreground">
                    val
                  </span>
                  <span
                    className={cn(
                      "font-semibold",
                      isHighlighted ? "text-primary" : "text-foreground"
                    )}
                  >
                    {String(node.fields?.val?.value ?? node.label ?? "?")}
                  </span>
                </div>
                <div className="flex flex-col items-center px-3 py-1.5">
                  <span className="text-[9px] uppercase tracking-wider text-muted-foreground">
                    next
                  </span>
                  <span className="text-[10px] text-muted-foreground">
                    {i < nodes.length - 1 ? "•" : cycleTo ? "↩" : "∅"}
                  </span>
                </div>
              </div>
              {i < nodes.length - 1 ? (
                <Arrow />
              ) : (
                <span className="ml-2 rounded border border-dashed border-border px-2 py-1 font-mono text-xs text-muted-foreground">
                  {cycleTo ? `→ ${cycleTo}` : "null"}
                </span>
              )}
            </div>
          );
        })}
      </div>
    </figure>
  );
}

function Arrow({ direction = "right" }: { direction?: "right" | "down" }) {
  if (direction === "down") {
    return (
      <svg
        width="14"
        height="18"
        viewBox="0 0 14 18"
        aria-hidden
        className="text-muted-foreground"
      >
        <line x1="7" y1="0" x2="7" y2="13" stroke="currentColor" strokeWidth="1.5" />
        <polyline
          points="3,11 7,17 11,11"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  return (
    <svg
      width="28"
      height="14"
      viewBox="0 0 28 14"
      aria-hidden
      className="shrink-0 text-muted-foreground"
    >
      <line x1="0" y1="7" x2="22" y2="7" stroke="currentColor" strokeWidth="1.5" />
      <polyline
        points="18,3 26,7 18,11"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
