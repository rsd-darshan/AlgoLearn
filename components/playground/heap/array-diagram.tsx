"use client";

import type { TraceValue } from "@/lib/trace/types";
import { cn } from "@/lib/utils";
import { stepHighlight } from "@/lib/trace/highlight-styles";

function cellLabel(v: TraceValue | undefined): string {
  if (!v) return "?";
  if (v.kind === "null") return "null";
  if (v.kind === "primitive" || v.kind === "string") {
    return String(v.value ?? "");
  }
  if (v.refId) return v.refId;
  return v.label ?? "?";
}

export function ArrayDiagram({
  value,
  highlightIndices,
  name,
}: {
  value: TraceValue;
  highlightIndices?: Record<number, "primary" | "secondary">;
  name?: string;
}) {
  const elements = value.elements ?? [];
  const type = value.type ?? "array";

  return (
    <figure className="rounded-lg border border-border bg-card/60 p-3 shadow-sm">
      <figcaption className="mb-2 flex items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-2 font-mono">
          {name && <span className="text-foreground">{name}</span>}
          <span className="rounded bg-muted px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground">
            {type}
          </span>
          <span className="text-muted-foreground">len {elements.length}</span>
        </div>
        {value.refId && (
          <span className="font-mono text-[10px] text-muted-foreground">
            {value.refId}
          </span>
        )}
      </figcaption>

      {elements.length === 0 ? (
        <div className="rounded border border-dashed border-border px-3 py-2 text-center text-xs text-muted-foreground">
          empty array
        </div>
      ) : (
        <div className="flex flex-wrap items-end gap-px overflow-x-auto">
          {elements.map((el, i) => {
            const hl = highlightIndices?.[i];
            return (
              <div key={i} className="flex flex-col items-center">
                <div
                  className={cn(
                    "flex h-10 min-w-10 items-center justify-center border bg-background px-2 font-mono text-sm transition-colors",
                    "first:rounded-l-md last:rounded-r-md",
                    hl === "primary" && stepHighlight.cell,
                    hl === "secondary" &&
                      "border-amber-500 bg-amber-500/10 text-amber-600 dark:text-amber-400",
                    !hl && el.refId && "ring-1 ring-primary/40"
                  )}
                >
                  {cellLabel(el)}
                </div>
                <span
                  className={cn(
                    "mt-1 font-mono text-[10px] text-muted-foreground",
                    hl === "primary" && stepHighlight.cellIndex,
                    hl === "secondary" &&
                      "font-semibold text-amber-600 dark:text-amber-400"
                  )}
                >
                  {i}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </figure>
  );
}
