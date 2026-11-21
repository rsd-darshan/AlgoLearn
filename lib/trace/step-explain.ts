import type { TraceValue } from "./types";

export interface StepExplanation {
  /** e.g. "prefix" or "result[1]" */
  lhs: string;
  /** Raw RHS from source, e.g. "prefix * nums[i]" */
  rawRhs: string;
  /** RHS with values substituted, e.g. "6 × 7" */
  expandedRhs: string;
  /** Final value after assignment */
  newValue: string;
  /** Previous value before assignment (undefined if newly declared) */
  oldValue?: string;
  /** True when lhs is an array cell */
  isArrayCell: boolean;
}

// ─── value helpers ────────────────────────────────────────────────────────────

function scalar(v: TraceValue | undefined): string | null {
  if (!v) return null;
  if (v.kind === "null") return "null";
  if (v.kind === "primitive" || v.kind === "string") return String(v.value ?? "?");
  return null;
}

function arrayElement(
  locals: Record<string, TraceValue>,
  arrName: string,
  idx: number
): string | null {
  const el = locals[arrName]?.elements?.[idx];
  return scalar(el);
}

function resolveIndex(
  expr: string,
  locals: Record<string, TraceValue>
): number | null {
  const t = expr.trim();
  if (/^\d+$/.test(t)) return Number(t);
  const v = locals[t];
  if (v?.kind === "primitive" && typeof v.value === "number") return v.value;
  return null;
}

// ─── expression expansion ─────────────────────────────────────────────────────

const JAVA_KW = new Set([
  "true", "false", "null", "new", "length", "return", "if", "else",
  "for", "while", "int", "long", "double", "float", "boolean", "char",
  "String", "void", "class", "public", "private", "static",
]);

/**
 * Given a Java expression string and the locals state *before* the line ran,
 * return a human-readable substituted form, e.g. "prefix * nums[i]" → "6 × 7".
 */
export function expandExpr(
  expr: string,
  before: Record<string, TraceValue>
): string {
  // Replace array accesses first: nums[i] → value
  let out = expr.replace(/([a-zA-Z_]\w*)\[([^\]]+)\]/g, (match, arr, idx) => {
    const i = resolveIndex(idx, before);
    if (i === null) return match;
    // Show: arrName[resolvedIdx](value) but keep it compact: just the value
    const val = arrayElement(before, arr, i);
    return val !== null ? val : `${arr}[${i}]`;
  });

  // Replace simple identifiers that exist in locals
  out = out.replace(/\b([a-zA-Z_]\w*)\b/g, (match) => {
    if (JAVA_KW.has(match)) return match;
    const v = scalar(before[match]);
    return v !== null ? v : match;
  });

  // Prettify operators
  out = out
    .replace(/\s*\*\s*/g, " × ")
    .replace(/\s*\/\s*/g, " ÷ ")
    .replace(/\s*\+\s*/g, " + ")
    .replace(/\s*-\s*/g, " − ")
    .replace(/\s*%\s*/g, " % ")
    .trim();

  return out;
}

// ─── main entry point ─────────────────────────────────────────────────────────

/**
 * Given the current source line + locals before/after the line ran,
 * returns a rich explanation of what changed and how, or null if not applicable.
 */
export function buildStepExplanation(
  sourceLine: string,
  before: Record<string, TraceValue>,
  after: Record<string, TraceValue>
): StepExplanation | null {
  const line = sourceLine.trim().replace(/;$/, "");

  // Match: lhs = rhs   (lhs may be  varName  or  varName[expr])
  const m = line.match(/^([a-zA-Z_]\w*(?:\[[^\]]+\])?)\s*=\s*(.+)$/);
  if (!m) return null;

  const [, lhsRaw, rhsRaw] = m;

  // ── resolve LHS ──────────────────────────────────────────────────────────
  const arrM = lhsRaw.match(/^([a-zA-Z_]\w*)\[([^\]]+)\]$/);
  let lhs: string;
  let newValue: string | null;
  let oldValue: string | undefined;
  let isArrayCell = false;

  if (arrM) {
    isArrayCell = true;
    const [, arrName, idxExpr] = arrM;
    const idx = resolveIndex(idxExpr, before);
    lhs = idx !== null ? `${arrName}[${idx}]` : lhsRaw;
    if (idx !== null) {
      newValue = arrayElement(after, arrName, idx);
      const prev = arrayElement(before, arrName, idx);
      if (prev !== null) oldValue = prev;
    } else {
      newValue = null;
    }
  } else {
    lhs = lhsRaw;
    newValue = scalar(after[lhsRaw]);
    const prev = scalar(before[lhsRaw]);
    if (prev !== null) oldValue = prev;
  }

  if (newValue === null) return null;

  // ── expand RHS ───────────────────────────────────────────────────────────
  const expandedRhs = expandExpr(rhsRaw, before);

  // Only show expanded form if it actually differs from rawRhs
  const showExpanded = expandedRhs !== rhsRaw.trim() && expandedRhs !== newValue;

  return {
    lhs,
    rawRhs: rhsRaw.trim(),
    expandedRhs: showExpanded ? expandedRhs : newValue,
    newValue,
    oldValue,
    isArrayCell,
  };
}
