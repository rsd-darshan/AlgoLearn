"use client";

import type { TraceValue } from "@/lib/trace/types";
import { cn } from "@/lib/utils";

function kindColor(kind: TraceValue["kind"]): string {
  switch (kind) {
    case "primitive":
      return "text-sky-600 dark:text-sky-400";
    case "string":
      return "text-emerald-600 dark:text-emerald-400";
    case "array":
      return "text-amber-600 dark:text-amber-400";
    case "listNode":
      return "text-fuchsia-600 dark:text-fuchsia-400";
    case "object":
      return "text-violet-600 dark:text-violet-400";
    case "null":
      return "text-rose-500";
    default:
      return "text-foreground";
  }
}

function summarize(v: TraceValue): { text: string; isRef: boolean } {
  if (v.kind === "null") return { text: "null", isRef: false };
  if (v.kind === "primitive") {
    return { text: String(v.value ?? "?"), isRef: false };
  }
  if (v.kind === "string") {
    return { text: `"${v.value ?? ""}"`, isRef: false };
  }
  if (v.kind === "array") {
    const preview = (v.elements ?? [])
      .slice(0, 6)
      .map((e) => summarize(e).text)
      .join(", ");
    const more =
      (v.elements?.length ?? 0) > 6
        ? `, …+${(v.elements?.length ?? 0) - 6}`
        : "";
    return { text: `[${preview}${more}]`, isRef: true };
  }
  if (v.kind === "listNode") {
    const val = v.fields?.val?.value;
    return { text: `${v.refId} {val=${val}}`, isRef: true };
  }
  if (v.kind === "object" && v.refId) {
    return { text: `${v.type ?? "obj"}@${v.refId}`, isRef: true };
  }
  return { text: v.label ?? "?", isRef: false };
}

function typeLabel(v: TraceValue): string {
  if (v.kind === "null") return "null";
  if (v.kind === "primitive") return v.type ?? "primitive";
  if (v.kind === "string") return "String";
  if (v.kind === "array") return v.type ?? "array";
  if (v.kind === "listNode") return v.type ?? "ListNode";
  if (v.kind === "object") return v.type ?? "Object";
  return "?";
}

export function VarsPanel({ locals }: { locals: Record<string, TraceValue> }) {
  const entries = Object.entries(locals);

  if (entries.length === 0) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-1 p-6 text-center text-muted-foreground">
        <p className="text-sm">No locals in scope yet.</p>
        <p className="text-xs">Step into the program to populate variables.</p>
      </div>
    );
  }

  return (
    <ul className="divide-y divide-border/60 text-sm">
      {entries.map(([name, val]) => {
        const { text, isRef } = summarize(val);
        const type = typeLabel(val);
        return (
          <li
            key={name}
            className="flex items-start gap-3 px-3 py-2 transition-colors hover:bg-muted/30"
          >
            <div className="flex min-w-0 flex-1 flex-col gap-0.5">
              <div className="flex items-center gap-2">
                <span className="font-mono text-sm font-medium text-foreground">
                  {name}
                </span>
                <span className="rounded bg-muted px-1.5 py-0.5 font-mono text-[10px] font-medium text-muted-foreground">
                  {type}
                </span>
              </div>
              <span
                className={cn(
                  "break-all font-mono text-xs",
                  kindColor(val.kind),
                  isRef && "underline-offset-2"
                )}
                title={text}
              >
                {text}
              </span>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
