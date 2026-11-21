import type { TraceEvent, TraceValue } from "./types";

export type NarrationCategory =
  | "start"
  | "declare"
  | "assign"
  | "loop"
  | "condition"
  | "call"
  | "return"
  | "print"
  | "block"
  | "other";

export interface StepNarration {
  title: string;
  detail?: string;
  lineText?: string;
  category: NarrationCategory;
}

export function describeStep(
  source: string,
  event: TraceEvent | null,
  prevLocals: Record<string, TraceValue> = {}
): StepNarration {
  if (!event) {
    return {
      title: "Ready to run",
      detail: "Click Run & trace to watch your program execute line by line.",
      category: "start",
    };
  }

  if (event.kind === "stdout") {
    const text = event.text.replace(/\n$/, "");
    return {
      title: "Printing to the console",
      detail: text ? `Output: "${text}"` : "Writing to standard output.",
      category: "print",
    };
  }

  if (event.kind === "exception") {
    return {
      title: "Exception thrown",
      detail: `${event.type}: ${event.message}`,
      category: "other",
    };
  }

  if (event.kind === "call") {
    const line = lineAt(source, event.line);
    if (event.method === "main" || line.includes("main(")) {
      return {
        title: "Entering main",
        detail: "Program execution starts here.",
        lineText: line,
        category: "start",
      };
    }
    return {
      title: `Calling ${event.method}`,
      detail: describeNewBindings(event.args, prevLocals),
      lineText: line,
      category: "call",
    };
  }

  if (event.kind === "return") {
    const val = formatValue(event.value);
    return {
      title: "Returning from method",
      detail: event.value != null ? `Return value: ${val}` : "Control goes back to the caller.",
      lineText: lineAt(source, event.line),
      category: "return",
    };
  }

  // kind === "step"
  const line = lineAt(source, event.line);
  const locals = event.locals;
  const fromLine = describeFromSourceLine(line);
  const fromDiff = describeLocalsDiff(prevLocals, locals);
  const printPreview = describePrintPreview(line, locals);

  if (fromLine.category === "print" && printPreview) {
    return {
      ...fromLine,
      detail: `This prints: "${printPreview}"`,
      lineText: line,
    };
  }

  if (fromDiff && fromLine.category !== "condition") {
    return {
      ...fromLine,
      detail: fromDiff,
      lineText: line,
    };
  }

  return { ...fromLine, lineText: line };
}

function lineAt(source: string, lineNum: number): string {
  const lines = source.split("\n");
  if (lineNum < 1 || lineNum > lines.length) return "";
  return stripComment(lines[lineNum - 1]).trim();
}

function stripComment(line: string): string {
  const idx = line.indexOf("//");
  return idx >= 0 ? line.slice(0, idx) : line;
}

function describeFromSourceLine(line: string): StepNarration {
  if (!line) {
    return { title: "Executing next line", category: "other" };
  }

  if (/^class\s+\w+/.test(line)) {
    return { title: "Defining the class", category: "block" };
  }
  if (/^(public\s+)?static\s+void\s+main\s*\(/.test(line)) {
    return {
      title: "Starting main method",
      detail: "The JVM begins running your program here.",
      category: "start",
    };
  }
  if (/^for\s*\(/.test(line)) {
    const m = line.match(/for\s*\(\s*(?:final\s+)?(?:\w+\s+)?(\w+)\s*[=:]/);
    return {
      title: m ? `Loop — ${m[1]}` : "Loop",
      detail: "Check the loop condition and update the counter.",
      category: "loop",
    };
  }
  if (/^while\s*\(/.test(line)) {
    return {
      title: "While-loop — checking condition",
      detail: "Stay in the loop only if the condition is true.",
      category: "loop",
    };
  }
  if (/^do\s*\{?/.test(line)) {
    return { title: "Do-while — loop body", category: "loop" };
  }
  if (/^if\s*\(/.test(line)) {
    return {
      title: "If — evaluating condition",
      detail: "Decide which branch to take next.",
      category: "condition",
    };
  }
  if (/^else\s+if\s*\(/.test(line)) {
    return { title: "Else-if — checking next condition", category: "condition" };
  }
  if (/^else\b/.test(line)) {
    return { title: "Else — condition was false", category: "condition" };
  }
  if (/^return\b/.test(line)) {
    const m = line.match(/^return\s+(.+);?\s*$/);
    return {
      title: "Returning from method",
      detail: m ? `Return value: ${m[1].trim().replace(/;$/, "")}` : undefined,
      category: "return",
    };
  }
  if (/System\.out\.print/.test(line)) {
    return {
      title: "Printing to console",
      detail: "Evaluate the expression and write it to stdout.",
      category: "print",
    };
  }
  if (line.endsWith("{")) {
    return { title: "Entering block", category: "block" };
  }
  if (line === "}") {
    return { title: "End of block", category: "block" };
  }

  // ── collection method calls ────────────────────────────────────────────────

  const addM = line.match(/(\w+(?:\[\w+\])?)\s*\.\s*add\s*\((.+)\)\s*;?\s*$/);
  if (addM) {
    return {
      title: `Adding to ${addM[1]}`,
      detail: `Insert ${addM[2].trim().replace(/;$/, "")} into the collection.`,
      category: "assign",
    };
  }

  const putM = line.match(/(\w+(?:\[\w+\])?)\s*\.\s*put\s*\((.+)\)\s*;?\s*$/);
  if (putM) {
    return {
      title: `Putting into ${putM[1]}`,
      detail: `Map.put(${putM[2].trim().replace(/;$/, "")}).`,
      category: "assign",
    };
  }

  const removeM = line.match(/(\w+(?:\[\w+\])?)\s*\.\s*remove\s*\((.+)\)\s*;?\s*$/);
  if (removeM) {
    return {
      title: `Removing from ${removeM[1]}`,
      detail: `Remove ${removeM[2].trim().replace(/;$/, "")}.`,
      category: "assign",
    };
  }

  // ── if-conditions with collection tests ───────────────────────────────────

  if (/\.contains\s*\(/.test(line)) {
    const m = line.match(/(\w+(?:\[\w+\])?)\s*\.\s*contains\s*\((.+?)\)/);
    return {
      title: m
        ? `Check if ${m[1]} contains ${m[2].trim()}`
        : "Checking membership in collection",
      detail: "True if the element is already present.",
      category: "condition",
    };
  }

  if (/\.containsKey\s*\(/.test(line)) {
    const m = line.match(/(\w+)\s*\.\s*containsKey\s*\((.+?)\)/);
    return {
      title: m ? `Check if key ${m[2]?.trim()} is in ${m[1]}` : "Checking map key",
      category: "condition",
    };
  }

  // ── array-index assignment: arr[i] = value ────────────────────────────────

  const arrAssign = line.match(
    /^([a-zA-Z_]\w*)\s*\[([^\]]+)\]\s*=\s*(.+);?\s*$/
  );
  if (arrAssign) {
    const [, arr, idx, rhs] = arrAssign;
    return {
      title: `Set ${arr}[${idx}]`,
      detail: `Assign ${arr}[${idx}] = ${rhs.trim().replace(/;$/, "")}.`,
      category: "assign",
    };
  }

  // ── variable declaration ──────────────────────────────────────────────────

  const decl =
    line.match(
      /^(?:final\s+)?(?:[\w\[\]<>,\s]+)\s+(\w+)\s*(?:\[\s*\])?\s*=\s*(.+);?\s*$/
    ) ??
    line.match(
      /^(?:final\s+)?(?:int|long|double|float|boolean|char|byte|short)\s+(\w+)\s*=\s*(.+);?\s*$/
    );
  if (decl) {
    const [, name, rhs] = decl;
    return {
      title: `Declare ${name}`,
      detail: `Initialize ${name} = ${rhs.trim().replace(/;$/, "")}.`,
      category: "declare",
    };
  }

  const arrDecl = line.match(/^(\w+)\s*=\s*new\s+(\w+)[\[<]/);
  if (arrDecl) {
    return {
      title: `Create ${arrDecl[2]}`,
      detail: `Assign new ${arrDecl[2]} to ${arrDecl[1]}.`,
      category: "declare",
    };
  }

  // ── simple assignment ─────────────────────────────────────────────────────

  const assign = line.match(/^(\w+)\s*([+\-*/%]?=)\s*(.+);?\s*$/);
  if (assign) {
    const [, name, op, rhs] = assign;
    if (op === "=") {
      return {
        title: `Assign ${name}`,
        detail: `Set ${name} = ${rhs.trim().replace(/;$/, "")}.`,
        category: "assign",
      };
    }
    return {
      title: `Update ${name}`,
      detail: `${name} ${op} ${rhs.trim().replace(/;$/, "")}.`,
      category: "assign",
    };
  }

  const inc = line.match(
    /^(\w+)\s*\+\+|^(\w+)\s*--|^\+\+\s*(\w+)|^--\s*(\w+)/
  );
  if (inc) {
    const name = inc[1] ?? inc[2] ?? inc[3] ?? inc[4];
    const isInc = line.includes("++");
    return {
      title: isInc ? `Increment ${name}` : `Decrement ${name}`,
      category: "assign",
    };
  }

  if (line.includes("(") && line.includes(")")) {
    return {
      title: "Method call",
      detail: line.length > 72 ? line.slice(0, 69) + "…" : line,
      category: "call",
    };
  }

  return {
    title: "Executing this line",
    detail: line.length > 80 ? line.slice(0, 77) + "…" : line,
    category: "other",
  };
}

function describePrintPreview(
  line: string,
  locals: Record<string, TraceValue>
): string | undefined {
  const m = line.match(/System\.out\.println\((.*)\)\s*;?$/);
  if (!m) return undefined;
  const expr = m[1]?.trim();
  if (!expr) return undefined;
  return evaluateConcatExpr(expr, locals);
}

function evaluateConcatExpr(
  expr: string,
  locals: Record<string, TraceValue>
): string | undefined {
  const tokens: string[] = [];
  let current = "";
  let inString = false;
  let bracketDepth = 0;

  for (let i = 0; i < expr.length; i++) {
    const ch = expr[i];
    const prev = i > 0 ? expr[i - 1] : "";
    if (ch === '"' && prev !== "\\") inString = !inString;
    if (!inString && ch === "[") bracketDepth++;
    if (!inString && ch === "]") bracketDepth = Math.max(0, bracketDepth - 1);

    if (!inString && bracketDepth === 0 && ch === "+") {
      tokens.push(current.trim());
      current = "";
      continue;
    }
    current += ch;
  }
  if (current.trim()) tokens.push(current.trim());
  if (tokens.length === 0) return undefined;

  const parts: string[] = [];
  for (const token of tokens) {
    const evaluated = evaluateToken(token, locals);
    if (evaluated == null) return undefined;
    parts.push(evaluated);
  }
  return parts.join("");
}

function evaluateToken(
  token: string,
  locals: Record<string, TraceValue>
): string | undefined {
  if (token.startsWith('"') && token.endsWith('"')) {
    return token
      .slice(1, -1)
      .replace(/\\"/g, '"')
      .replace(/\\\\/g, "\\");
  }

  if (/^-?\d+(?:\.\d+)?$/.test(token)) return token;

  const arr = token.match(/^(\w+)\[(.+)\]$/);
  if (arr) {
    const [, arrName, idxExpr] = arr;
    const arrVal = locals[arrName];
    if (!arrVal || arrVal.kind !== "array" || !arrVal.elements) return undefined;
    const idxText = evaluateToken(idxExpr.trim(), locals);
    if (idxText == null) return undefined;
    const idx = Number(idxText);
    if (!Number.isInteger(idx) || idx < 0 || idx >= arrVal.elements.length) {
      return undefined;
    }
    return formatValue(arrVal.elements[idx]);
  }

  const value = locals[token];
  if (!value) return undefined;
  return formatValue(value);
}

function describeLocalsDiff(
  prev: Record<string, TraceValue>,
  curr: Record<string, TraceValue>
): string | undefined {
  const parts: string[] = [];

  for (const [name, val] of Object.entries(curr)) {
    if (name === "args") continue;
    if (!(name in prev)) {
      parts.push(`${name} = ${formatValue(val)} (new)`);
      continue;
    }
    const p = formatValue(prev[name]);
    const c = formatValue(val);
    if (p !== c) {
      parts.push(`${name}: ${p} → ${c}`);
    }
  }

  if (parts.length === 0) return undefined;
  return parts.slice(0, 4).join(" · ");
}

function describeNewBindings(
  args: Record<string, TraceValue>,
  prev: Record<string, TraceValue>
): string | undefined {
  const names = Object.keys(args).filter((k) => k !== "args");
  if (names.length === 0) return undefined;
  return names
    .map((n) => `${n} = ${formatValue(args[n])}`)
    .slice(0, 3)
    .join(" · ");
}

function formatValue(v: TraceValue | null | undefined): string {
  if (v == null) return "null";
  if (v.kind === "primitive" || v.kind === "string") {
    return v.value != null ? String(v.value) : "null";
  }
  if (v.kind === "array") {
    const n = v.elements?.length ?? 0;
    return `array[${n}]`;
  }
  if (v.label) return v.label;
  if (v.refId) return v.refId;
  return v.type ?? v.kind;
}
