"use client";

import { useEffect, useMemo, useRef } from "react";
import type { TraceValue } from "@/lib/trace/types";
import { buildStepExplanation } from "@/lib/trace/step-explain";
import { cn } from "@/lib/utils";
import { stepHighlight } from "@/lib/trace/highlight-styles";

interface Props {
  locals: Record<string, TraceValue>;
  prevLocals: Record<string, TraceValue>;
  narration?: string;
  sourceLine?: string;
  dense?: boolean;
}

const HIDDEN = new Set(["_sol", "args"]);

const COLLECTION_TYPES = new Set([
  "HashSet", "TreeSet", "LinkedHashSet",
  "ArrayList", "LinkedList", "ArrayDeque",
  "PriorityQueue", "Stack", "Vector",
]);

const MAP_TYPES = new Set([
  "HashMap", "TreeMap", "LinkedHashMap", "Hashtable",
]);

// ─── type helpers ─────────────────────────────────────────────────────────────

function isCollectionKind(v: TraceValue): boolean {
  return v.kind === "array" && COLLECTION_TYPES.has(v.type ?? "");
}

function isMapKind(v: TraceValue): boolean {
  return v.kind === "object" && MAP_TYPES.has(v.type ?? "");
}

type NestedKind = "2d-grid" | "array-of-collections" | null;

function nestedArrayKind(val: TraceValue): NestedKind {
  const els = val.elements ?? [];
  const nonNull = els.filter((e) => e.kind !== "null");
  if (nonNull.length === 0) return null;
  const first = nonNull[0];
  if (first.kind !== "array") return null;
  return COLLECTION_TYPES.has(first.type ?? "") ? "array-of-collections" : "2d-grid";
}

// ─── cell display ─────────────────────────────────────────────────────────────

function cellText(v: TraceValue | undefined): string {
  if (!v || v.kind === "null") return "∅";
  if (v.kind === "primitive" || v.kind === "string") return String(v.value ?? "");
  if (v.refId) return v.refId;
  return v.label ?? "?";
}

// ─── diff helpers ─────────────────────────────────────────────────────────────

function changedArrayIndices(curr: TraceValue, prev: TraceValue | undefined): Set<number> {
  const out = new Set<number>();
  const currEls = curr.elements ?? [];
  const prevEls = prev?.kind === "array" ? (prev.elements ?? []) : [];
  for (let i = 0; i < currEls.length; i++) {
    const ce = currEls[i];
    const pe = prevEls[i];
    if (!pe || ce.value !== pe.value || ce.kind !== pe.kind || ce.refId !== pe.refId) out.add(i);
  }
  return out;
}

function changed2DCells(curr: TraceValue, prev: TraceValue | undefined): Set<string> {
  const out = new Set<string>();
  const currRows = curr.elements ?? [];
  const prevRows = prev?.kind === "array" ? (prev.elements ?? []) : [];
  for (let r = 0; r < currRows.length; r++) {
    const row = currRows[r];
    const prevRow = prevRows[r];
    if (row.kind !== "array") continue;
    const currCells = row.elements ?? [];
    const prevCells = prevRow?.kind === "array" ? (prevRow.elements ?? []) : [];
    for (let c = 0; c < currCells.length; c++) {
      const cc = currCells[c];
      const pc = prevCells[c];
      if (!pc || cc.value !== pc.value || cc.kind !== pc.kind) out.add(`${r},${c}`);
    }
  }
  return out;
}

function anyChanged(curr: TraceValue, prev: TraceValue | undefined): boolean {
  if (!prev) return true;
  if (curr.kind !== prev.kind) return true;
  if (curr.kind === "primitive" || curr.kind === "string")
    return curr.value !== prev.value;
  if (curr.kind === "array") {
    const ce = curr.elements ?? [];
    const pe = prev.elements ?? [];
    if (ce.length !== pe.length) return true;
    for (let i = 0; i < ce.length; i++) {
      if (anyChanged(ce[i], pe[i])) return true;
    }
    return false;
  }
  if (curr.kind === "object") {
    const cf = curr.fields ?? {};
    const pf = prev.fields ?? {};
    const keys = new Set([...Object.keys(cf), ...Object.keys(pf)]);
    for (const k of keys) {
      if (anyChanged(cf[k] ?? { kind: "null" }, pf[k])) return true;
    }
    return false;
  }
  return curr.refId !== prev.refId;
}

function isScalarChanged(curr: TraceValue, prev: TraceValue | undefined): boolean {
  if (!prev) return true;
  if (curr.kind !== prev.kind) return true;
  if (curr.kind === "primitive" || curr.kind === "string")
    return curr.value !== (prev as typeof curr).value;
  return curr.refId !== prev.refId;
}

// ─── shared card wrapper ──────────────────────────────────────────────────────

function VarCard({
  name,
  badge,
  children,
}: {
  name: string;
  badge?: string;
  children: React.ReactNode;
}) {
  return (
    <div data-var={name} className="rounded-xl border border-border bg-card/50 p-3 shadow-sm">
      <div className="mb-2.5 flex items-center gap-2">
        <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
          {name}
        </span>
        {badge && (
          <span className="rounded bg-muted px-1.5 py-0.5 font-mono text-[10px] font-medium text-muted-foreground/70">
            {badge}
          </span>
        )}
      </div>
      {children}
    </div>
  );
}

// ─── scalar ───────────────────────────────────────────────────────────────────

function ScalarCard({
  name,
  val,
  changed,
}: {
  name: string;
  val: TraceValue;
  changed: boolean;
}) {
  const isNull = val.kind === "null";
  const text = isNull
    ? "null"
    : val.kind === "string"
    ? `"${val.value}"`
    : String(val.value ?? "?");

  const typeLabel = val.type
    ? val.type !== "Integer" && val.type !== "int" && val.type !== "Character"
      ? val.type
      : undefined
    : undefined;

  return (
    <VarCard name={name} badge={typeLabel}>
      <div
        className={cn(
          "inline-flex items-center rounded-lg border px-3 py-1.5 font-mono text-sm font-medium transition-colors",
          changed
            ? stepHighlight.scalar
            : "border-border bg-background/70 text-foreground",
          isNull && "italic text-muted-foreground",
          !changed && val.kind === "string" && "text-emerald-700 dark:text-emerald-400"
        )}
      >
        {text}
      </div>
    </VarCard>
  );
}

// ─── 1D array ─────────────────────────────────────────────────────────────────

const MAX_1D = 48;

function Array1DCard({
  name,
  val,
  prev,
}: {
  name: string;
  val: TraceValue;
  prev?: TraceValue;
}) {
  const els = (val.elements ?? []).slice(0, MAX_1D);
  const clipped = (val.elements?.length ?? 0) > MAX_1D;
  const changed = changedArrayIndices(val, prev);

  return (
    <VarCard name={name} badge={val.type}>
      {els.length === 0 ? (
        <span className="font-mono text-xs text-muted-foreground">empty</span>
      ) : (
        <>
          <div className="flex flex-wrap items-end gap-px overflow-x-auto">
            {els.map((el, i) => {
              const hi = changed.has(i);
              return (
                <div key={i} className="flex flex-col items-center">
                  <div
                    className={cn(
                      "flex h-10 min-w-[2.5rem] items-center justify-center border px-2 font-mono text-sm font-medium transition-colors",
                      "first:rounded-l-lg last:rounded-r-lg",
                      hi
                        ? stepHighlight.cell
                        : "border-border bg-background/70 text-foreground",
                      el.kind === "null" && "text-muted-foreground italic"
                    )}
                  >
                    {cellText(el)}
                  </div>
                  <span
                    className={cn(
                      "mt-1 font-mono text-[10px] tabular-nums",
                      hi ? stepHighlight.cellIndex : "text-muted-foreground"
                    )}
                  >
                    {i}
                  </span>
                </div>
              );
            })}
          </div>
          {clipped && (
            <p className="mt-1 text-[10px] text-muted-foreground">
              +{(val.elements?.length ?? 0) - MAX_1D} more elements
            </p>
          )}
        </>
      )}
    </VarCard>
  );
}

// ─── 2D grid ──────────────────────────────────────────────────────────────────

const MAX_GRID_ROWS = 20;
const MAX_GRID_COLS = 20;

function Array2DCard({
  name,
  val,
  prev,
}: {
  name: string;
  val: TraceValue;
  prev?: TraceValue;
}) {
  const allRows = val.elements ?? [];
  const rows = allRows.slice(0, MAX_GRID_ROWS);
  const cols =
    rows.find((r) => r.kind === "array")?.elements?.length ?? 0;
  const displayCols = Math.min(cols, MAX_GRID_COLS);
  const changedCells = changed2DCells(val, prev);

  return (
    <VarCard name={name} badge={`${allRows.length}×${cols}`}>
      {rows.length === 0 ? (
        <span className="font-mono text-xs text-muted-foreground">empty</span>
      ) : (
        <div className="overflow-x-auto">
          <div className="inline-flex flex-col gap-px">
            {/* Column index header */}
            <div className="flex gap-px pl-5">
              {Array.from({ length: displayCols }, (_, c) => (
                <div
                  key={c}
                  className="flex h-4 w-8 shrink-0 items-center justify-center font-mono text-[9px] text-muted-foreground/60"
                >
                  {c}
                </div>
              ))}
            </div>
            {rows.map((row, r) => {
              const cells =
                row.kind === "array"
                  ? (row.elements ?? []).slice(0, displayCols)
                  : [];
              return (
                <div key={r} className="flex items-center gap-px">
                  {/* Row index */}
                  <div className="flex h-8 w-4 shrink-0 items-center justify-end pr-1 font-mono text-[9px] text-muted-foreground/60">
                    {r}
                  </div>
                  {cells.map((cell, c) => {
                    const hi = changedCells.has(`${r},${c}`);
                    return (
                      <div
                        key={c}
                        className={cn(
                          "flex h-8 w-8 shrink-0 items-center justify-center border font-mono text-xs font-medium transition-colors",
                          r === 0 && c === 0 && "rounded-tl",
                          r === 0 && c === displayCols - 1 && "rounded-tr",
                          r === rows.length - 1 && c === 0 && "rounded-bl",
                          r === rows.length - 1 && c === displayCols - 1 && "rounded-br",
                          hi
                            ? stepHighlight.cell
                            : "border-border bg-background/70 text-foreground",
                          cell.kind === "null" && "text-muted-foreground"
                        )}
                      >
                        {cellText(cell)}
                      </div>
                    );
                  })}
                  {cols > MAX_GRID_COLS && (
                    <span className="ml-1 font-mono text-[10px] text-muted-foreground">
                      …
                    </span>
                  )}
                </div>
              );
            })}
            {allRows.length > MAX_GRID_ROWS && (
              <p className="mt-0.5 pl-5 text-[10px] text-muted-foreground">
                +{allRows.length - MAX_GRID_ROWS} more rows
              </p>
            )}
          </div>
        </div>
      )}
    </VarCard>
  );
}

// ─── inline collection (standalone HashSet / ArrayList) ───────────────────────

function CollectionCard({
  name,
  val,
  prev,
}: {
  name: string;
  val: TraceValue;
  prev?: TraceValue;
}) {
  const els = val.elements ?? [];
  const prevVals = new Set(
    (prev?.kind === "array" ? prev.elements ?? [] : []).map(
      (e) => `${e.kind}:${e.value ?? e.refId}`
    )
  );

  return (
    <VarCard name={name} badge={`${val.type ?? "Set"} · ${els.length}`}>
      {els.length === 0 ? (
        <span className="font-mono text-xs text-muted-foreground">∅ empty</span>
      ) : (
        <div className="flex flex-wrap gap-1">
          {els.map((el, i) => {
            const key = `${el.kind}:${el.value ?? el.refId}`;
            const isNew = !prevVals.has(key);
            return (
              <span
                key={i}
                className={cn(
                  "inline-flex items-center rounded border px-2 py-0.5 font-mono text-xs font-medium transition-colors",
                  isNew
                    ? stepHighlight.cell
                    : "border-border bg-background/70 text-foreground"
                )}
              >
                {cellText(el)}
              </span>
            );
          })}
        </div>
      )}
    </VarCard>
  );
}

// ─── array of collections (HashSet[], ArrayList[]) ───────────────────────────

const MAX_AOC_ROWS = 16;

function ArrayOfCollectionsCard({
  name,
  val,
  prev,
}: {
  name: string;
  val: TraceValue;
  prev?: TraceValue;
}) {
  const els = val.elements ?? [];
  const prevEls = prev?.kind === "array" ? (prev.elements ?? []) : [];
  const collType =
    els.find((e) => e.kind === "array")?.type ??
    val.type?.replace("[]", "") ??
    "Col";
  const shown = els.slice(0, MAX_AOC_ROWS);

  return (
    <VarCard name={name} badge={`${collType}[${els.length}]`}>
      <div className="space-y-1">
        {shown.map((el, i) => {
          const prevEl = prevEls[i];
          const prevValues = new Set(
            (prevEl?.kind === "array" ? prevEl.elements ?? [] : []).map(
              (e) => `${e.kind}:${e.value ?? e.refId}`
            )
          );

          if (el.kind === "null") {
            return (
              <div key={i} className="flex items-center gap-2">
                <span className="w-6 shrink-0 text-right font-mono text-[10px] text-muted-foreground/50">
                  {i}
                </span>
                <span className="font-mono text-[11px] italic text-muted-foreground">
                  null
                </span>
              </div>
            );
          }

          const chips = el.kind === "array" ? (el.elements ?? []) : [];

          return (
            <div key={i} className="flex items-start gap-2">
              <span className="mt-0.5 w-6 shrink-0 text-right font-mono text-[10px] text-muted-foreground/50">
                {i}
              </span>
              <div className="flex min-h-[1.25rem] flex-wrap gap-1">
                {chips.length === 0 ? (
                  <span className="font-mono text-[10px] text-muted-foreground">∅</span>
                ) : (
                  chips.map((chip, j) => {
                    const key = `${chip.kind}:${chip.value ?? chip.refId}`;
                    const isNew = !prevValues.has(key);
                    return (
                      <span
                        key={j}
                        className={cn(
                          "inline-flex items-center rounded border px-1.5 py-px font-mono text-[11px] transition-colors",
                          isNew
                            ? "border-blue-400/60 bg-blue-500/15 text-blue-800 dark:text-blue-200"
                            : "border-border bg-muted/50 text-foreground"
                        )}
                      >
                        {cellText(chip)}
                      </span>
                    );
                  })
                )}
              </div>
            </div>
          );
        })}
        {els.length > MAX_AOC_ROWS && (
          <p className="pl-8 text-[10px] text-muted-foreground">
            +{els.length - MAX_AOC_ROWS} more
          </p>
        )}
      </div>
    </VarCard>
  );
}

// ─── map (HashMap / TreeMap) ──────────────────────────────────────────────────

function MapCard({
  name,
  val,
  prev,
}: {
  name: string;
  val: TraceValue;
  prev?: TraceValue;
}) {
  const fields = val.fields ?? {};
  const entries = Object.entries(fields);
  const prevFields = prev?.kind === "object" ? (prev.fields ?? {}) : {};

  return (
    <VarCard name={name} badge={`${val.type} · ${entries.length}`}>
      {entries.length === 0 ? (
        <span className="font-mono text-xs text-muted-foreground">∅ empty</span>
      ) : (
        <div className="space-y-0.5">
          {entries.slice(0, 20).map(([k, v]) => {
            const prevV = prevFields[k];
            const changed = !prevV || cellText(v) !== cellText(prevV);
            return (
              <div key={k} className="flex items-center gap-2 font-mono text-xs">
                <span className="shrink-0 text-muted-foreground">{k}</span>
                <span className="text-muted-foreground/40">→</span>
                <span
                  className={cn(
                    "rounded px-1.5 py-px transition-colors",
                    changed
                      ? "bg-blue-500/15 text-blue-800 dark:text-blue-200"
                      : "bg-muted/50 text-foreground"
                  )}
                >
                  {cellText(v)}
                </span>
              </div>
            );
          })}
          {entries.length > 20 && (
            <p className="text-[10px] text-muted-foreground">+{entries.length - 20} more</p>
          )}
        </div>
      )}
    </VarCard>
  );
}

// ─── step explanation strip ───────────────────────────────────────────────────

function StepExplanationStrip({
  sourceLine,
  before,
  after,
  narration,
}: {
  sourceLine?: string;
  before: Record<string, TraceValue>;
  after: Record<string, TraceValue>;
  narration?: string;
}) {
  const explanation = useMemo(
    () => (sourceLine ? buildStepExplanation(sourceLine, before, after) : null),
    [sourceLine, before, after]
  );

  const cleanLine = sourceLine?.trim().replace(/;$/, "");

  return (
    <div className="shrink-0 border-t bg-muted/20 px-4 py-3 space-y-2">
      {cleanLine && (
        <code className="block rounded bg-muted/60 px-3 py-1.5 font-mono text-[12px] text-foreground/80 overflow-x-auto">
          {cleanLine}
        </code>
      )}

      {explanation ? (
        <div className="space-y-1">
          <div className="flex flex-wrap items-baseline gap-x-2 font-mono text-sm">
            <span className="font-semibold text-foreground">{explanation.lhs}</span>
            <span className="text-muted-foreground">=</span>
            <span className="text-muted-foreground">{explanation.rawRhs}</span>
          </div>

          {explanation.expandedRhs !== explanation.rawRhs &&
            explanation.expandedRhs !== explanation.newValue && (
              <div className="flex flex-wrap items-baseline gap-x-2 pl-4 font-mono text-sm">
                <span className="select-none text-muted-foreground/50">=</span>
                <span className="text-sky-600 dark:text-sky-400">
                  {explanation.expandedRhs}
                </span>
              </div>
            )}

          <div className="flex flex-wrap items-baseline gap-x-2 pl-4 font-mono text-sm">
            <span className="select-none text-muted-foreground/50">=</span>
            <span className="font-bold text-primary">{explanation.newValue}</span>
            {explanation.oldValue !== undefined &&
              explanation.oldValue !== explanation.newValue && (
                <span className="text-[11px] text-muted-foreground">
                  (was {explanation.oldValue})
                </span>
              )}
          </div>
        </div>
      ) : (
        narration && (
          <p className="text-sm text-foreground/80 leading-snug">{narration}</p>
        )
      )}
    </div>
  );
}

// ─── main panel ───────────────────────────────────────────────────────────────

export function VisualVarsPanel({
  locals,
  prevLocals,
  narration,
  sourceLine,
  dense,
}: Props) {
  const entries = Object.entries(locals).filter(([n]) => !HIDDEN.has(n));
  const scrollRef = useRef<HTMLDivElement>(null);

  // Find the first variable that changed this step
  const changedName = useMemo(() => {
    for (const [name, val] of entries) {
      if (anyChanged(val, prevLocals[name])) return name;
    }
    return null;
  }, [locals]); // eslint-disable-line react-hooks/exhaustive-deps

  // Scroll the changed variable card into view
  useEffect(() => {
    if (!changedName || !scrollRef.current) return;
    const el = scrollRef.current.querySelector<HTMLElement>(
      `[data-var="${changedName}"]`
    );
    if (!el) return;
    const container = scrollRef.current;
    const containerRect = container.getBoundingClientRect();
    const elRect = el.getBoundingClientRect();
    const relativeTop = elRect.top - containerRect.top + container.scrollTop;
    const desired = relativeTop - container.clientHeight / 2 + elRect.height / 2;
    container.scrollTo({ top: Math.max(0, desired), behavior: "smooth" });
  }, [changedName, locals]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="flex h-full min-h-0 flex-col">
      {/* scrollable variables area */}
      <div ref={scrollRef} className="min-h-0 flex-1 overflow-y-auto">
        {entries.length === 0 ? (
          <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
            Step into the program to see variables.
          </div>
        ) : (
          <div className="space-y-3 p-3">
            {entries.map(([name, val]) => {
              const prev = prevLocals[name];

              // null / scalar
              if (
                val.kind === "null" ||
                val.kind === "primitive" ||
                val.kind === "string"
              ) {
                return (
                  <ScalarCard
                    key={name}
                    name={name}
                    val={val}
                    changed={isScalarChanged(val, prev)}
                  />
                );
              }

              // Map (HashMap etc.)
              if (isMapKind(val)) {
                return <MapCard key={name} name={name} val={val} prev={prev} />;
              }

              // Arrays
              if (val.kind === "array") {
                // Standalone collection
                if (isCollectionKind(val)) {
                  return (
                    <CollectionCard key={name} name={name} val={val} prev={prev} />
                  );
                }

                const nested = nestedArrayKind(val);

                if (nested === "2d-grid") {
                  return (
                    <Array2DCard key={name} name={name} val={val} prev={prev} />
                  );
                }

                if (nested === "array-of-collections") {
                  return (
                    <ArrayOfCollectionsCard
                      key={name}
                      name={name}
                      val={val}
                      prev={prev}
                    />
                  );
                }

                return (
                  <Array1DCard key={name} name={name} val={val} prev={prev} />
                );
              }

              // listNode — show a minimal inline preview
              if (val.kind === "listNode") {
                const changed = isScalarChanged(val, prev);
                return (
                  <VarCard key={name} name={name} badge="ListNode">
                    <div
                      className={cn(
                        "inline-flex items-center rounded-lg border px-3 py-1.5 font-mono text-sm transition-colors",
                        changed
                          ? stepHighlight.scalar
                          : "border-border bg-background/70 text-muted-foreground"
                      )}
                    >
                      {val.refId ?? "listNode"}
                    </div>
                  </VarCard>
                );
              }

              // Generic object
              if (val.kind === "object") {
                const fields = Object.entries(val.fields ?? {});
                if (fields.length > 0) {
                  return (
                    <VarCard key={name} name={name} badge={val.type}>
                      <div className="flex flex-wrap gap-1">
                        {fields.slice(0, 8).map(([k, fv]) => (
                          <span
                            key={k}
                            className="flex items-center gap-1 rounded border border-border bg-muted/40 px-2 py-0.5 font-mono text-xs"
                          >
                            <span className="text-muted-foreground">{k}:</span>
                            <span>{cellText(fv)}</span>
                          </span>
                        ))}
                      </div>
                    </VarCard>
                  );
                }
                return (
                  <VarCard key={name} name={name} badge={val.type}>
                    <div className="inline-flex rounded-lg border border-border bg-background/70 px-3 py-1.5 font-mono text-sm text-muted-foreground">
                      {val.type ?? "object"} ({val.refId})
                    </div>
                  </VarCard>
                );
              }

              return null;
            })}
          </div>
        )}
      </div>

      {/* explanation strip pinned at bottom */}
      {!dense && (
        <StepExplanationStrip
          sourceLine={sourceLine}
          before={prevLocals}
          after={locals}
          narration={narration}
        />
      )}
    </div>
  );
}
