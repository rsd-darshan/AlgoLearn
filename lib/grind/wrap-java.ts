import { parseMethodParams } from "@/lib/java-parse";

const IMPORTS = `import java.util.*;

`;

const TREE_NODE_STUB = `
class TreeNode {
    int val; TreeNode left, right;
    TreeNode(int v) { val = v; }
    TreeNode(int v, TreeNode l, TreeNode r) { val = v; left = l; right = r; }
}
`;

const LIST_NODE_STUB = `
class ListNode {
    int val; ListNode next;
    ListNode(int v) { val = v; }
    ListNode(int v, ListNode n) { val = v; next = n; }
}
`;

/** Builds a linked list from an int[]. Added to Main when ListNode params are present. */
const LIST_BUILDER = `    static ListNode _buildList(int[] a) {
        ListNode d = new ListNode(0), c = d;
        for (int v : a) { c.next = new ListNode(v); c = c.next; }
        return d.next;
    }`;

/** Builds a binary tree from a level-order int[] (-1 = null). Added to Main when TreeNode params are present. */
const TREE_BUILDER = `    static TreeNode _buildTree(int[] a) {
        if (a.length == 0) return null;
        TreeNode root = new TreeNode(a[0]);
        Queue<TreeNode> q = new LinkedList<>();
        q.add(root);
        int i = 1;
        while (i < a.length && !q.isEmpty()) {
            TreeNode n = q.poll();
            if (i < a.length && a[i] != -1) { n.left = new TreeNode(a[i]); q.add(n.left); }
            i++;
            if (i < a.length && a[i] != -1) { n.right = new TreeNode(a[i]); q.add(n.right); }
            i++;
        }
        return root;
    }`;

function requiredStubs(code: string): string {
  let stubs = "";
  if (/\bTreeNode\b/.test(code)) stubs += TREE_NODE_STUB;
  if (/\bListNode\b/.test(code)) stubs += LIST_NODE_STUB;
  return stubs;
}

/** Wrap a LeetCode-style method body into a runnable Main + Solution for the tracer. */
export function wrapGrindCode(
  code: string,
  opts?: { testInputs?: Record<string, string>; className?: string }
): { source: string; testInputs: Record<string, string>; runnable: boolean } {
  const trimmed = code.trim();
  if (!isRunnableJava(trimmed)) {
    return { source: trimmed, testInputs: {}, runnable: false };
  }

  const className = opts?.className ?? "Solution";
  let body = trimmed;
  if (!/\bclass\s+\w+/.test(body)) {
    body = `class ${className} {\n${indent(body)}\n}`;
  } else {
    body = body.replace(/\bpublic\s+class\s+/g, "class ");
  }

  const sig = body.match(
    /(?:public\s+)?(?:static\s+)?[\w\[\]<>,\s]+\s+(\w+)\s*\(([^)]*)\)/
  );
  const method = sig?.[1] ?? "solve";
  const params = parseMethodParams(body);
  const defaults: Record<string, string> = {};
  for (const p of params) defaults[p.name] = p.placeholder;
  const testInputs = { ...defaults, ...opts?.testInputs };

  const args = params.map((p) => p.name).join(", ");
  const call =
    params.length === 0
      ? `${className}.${method}()`
      : `(new ${className}()).${method}(${args})`;

  const needsListBuilder = params.some((p) => p.type === "ListNode");
  const needsTreeBuilder = params.some((p) => p.type === "TreeNode");
  const builders = [
    needsListBuilder ? LIST_BUILDER : "",
    needsTreeBuilder ? TREE_BUILDER : "",
  ].filter(Boolean).join("\n");

  const stubs = requiredStubs(body);

  const declarations = params
    .map((p) => `${p.type} ${p.name} = ${javaLiteral(testInputs[p.name] ?? p.placeholder, p.type)};`)
    .join("\n        ");

  const main = `${IMPORTS}public class Main {
${builders ? builders + "\n" : ""}    public static void main(String[] args) {
        ${declarations}
        var result = ${call};
        System.out.println(result);
    }
}

${body}${stubs}`;

  return { source: main, testInputs, runnable: true };
}

export function isRunnableJava(code: string): boolean {
  const t = code.trim();
  if (!t || t.startsWith("//") && !t.includes("{")) return false;
  if (!/\{[\s\S]+\}/.test(t)) return false;
  if (/^\/\/[^\n]*(\n\/\/[^\n]*)*$/.test(t.replace(/\s+/g, " ").trim())) return false;
  return /(?:public|private|protected|[\w\[\]<>]+\s+\w+\s*\([^)]*\)\s*\{)/.test(t);
}

function indent(s: string): string {
  return s
    .split("\n")
    .map((l) => (l.trim() ? "    " + l : l))
    .join("\n");
}

function javaLiteral(raw: string, type: string): string {
  const v = raw.trim();
  const t = type.replace(/\s+/g, "");

  // ── Custom DSA node types ────────────────────────────────────────────────
  if (t === "ListNode") {
    const ints = v.startsWith("[") ? v.slice(1, -1) : "1,2,3,4,5";
    return `_buildList(new int[]{${ints}})`;
  }
  if (t === "TreeNode") {
    const ints = v.startsWith("[") ? v.slice(1, -1) : "4,2,7,1,3,6,9";
    return `_buildTree(new int[]{${ints}})`;
  }

  // ── Map / Set defaults ───────────────────────────────────────────────────
  if (t.startsWith("Map<")) return "new HashMap<>()";
  if (t.startsWith("Set<")) return "new HashSet<>()";

  // ── List types ───────────────────────────────────────────────────────────
  if (t === "List<List<Integer>>" || t === "List<List<Long>>") {
    try {
      const outer = JSON.parse(v) as number[][];
      const inner = outer
        .map((row) => `new ArrayList<>(Arrays.asList(${row.join(",")}))`)
        .join(",");
      return `new ArrayList<>(Arrays.asList(${inner}))`;
    } catch {
      return "new ArrayList<>()";
    }
  }
  if (t === "List<Integer>" || t === "List<Long>") {
    if (v.startsWith("[")) return `new ArrayList<>(Arrays.asList(${v.slice(1, -1)}))`;
    return "new ArrayList<>()";
  }
  if (t === "List<String>") {
    if (v.startsWith("[")) return `new ArrayList<>(Arrays.asList(${v.slice(1, -1)}))`;
    return `new ArrayList<>(Arrays.asList("a","b","c"))`;
  }
  if (t.startsWith("List<")) return "new ArrayList<>()";

  // ── 2-D arrays ───────────────────────────────────────────────────────────
  if (t === "char[][]") {
    try {
      const rows = JSON.parse(v) as string[][];
      return (
        "{" +
        rows.map((row) => "{" + row.map((c) => `'${c}'`).join(",") + "}").join(",") +
        "}"
      );
    } catch {
      return "null";
    }
  }
  if (t === "int[][]" || t === "long[][]") {
    try {
      const matrix = JSON.parse(v) as number[][];
      return "{" + matrix.map((row) => "{" + row.join(",") + "}").join(",") + "}";
    } catch {
      return "{{1,2},{3,4}}";
    }
  }
  if (t === "boolean[][]") {
    try {
      const matrix = JSON.parse(v) as boolean[][];
      return "{" + matrix.map((row) => "{" + row.join(",") + "}").join(",") + "}";
    } catch {
      return "{{true,false},{false,true}}";
    }
  }

  // ── 1-D arrays ───────────────────────────────────────────────────────────
  if (t === "char[]") {
    try {
      const arr = JSON.parse(v) as string[];
      return "{" + arr.map((c) => `'${c.charAt(0)}'`).join(",") + "}";
    } catch {
      return "{'a','b','c'}";
    }
  }
  if (t.endsWith("[]")) {
    if (v.startsWith("[")) return "{" + v.slice(1, -1) + "}";
    if (v.startsWith("{")) return v;
  }

  // ── Primitives & String ──────────────────────────────────────────────────
  if (t === "String") return v.startsWith('"') ? v : `"${v.replace(/"/g, "")}"`;
  if (t === "char") return v.startsWith("'") ? v : `'${v.charAt(0) || "a"}'`;
  if (t === "boolean") return v === "true" || v === "false" ? v : "true";
  if (t === "int" || t === "long") return /^-?\d+$/.test(v) ? v : "0";
  if (t === "double" || t === "float") return /^-?\d*\.?\d+$/.test(v) ? v : "0.0";

  return v || "null";
}

/** Parse sample inputs from dry-run labels like "Input: [1,2,3,1]" or "nums = ..." */
export function sampleInputsFromDryRun(
  dry: { label: string; lines: string[] }[],
  paramNames: string[]
): Record<string, string> {
  const out: Record<string, string> = {};
  for (const step of dry) {
    const label = step.label;
    const arr = label.match(/\[([\d,\s-]+)\]/);
    if (arr && paramNames[0]) out[paramNames[0]] = `[${arr[1].replace(/\s+/g, "")}]`;
    const target = label.match(/target\s*=\s*(\d+)/i);
    if (target) out.target = target[1];
    for (const line of step.lines) {
      const m = line.match(/^(\w+)\s*=\s*(.+)$/);
      if (m) out[m[1]] = m[2].trim();
    }
  }
  return out;
}

export function buildCodeSteps(
  fullCode: string,
  logicSteps: string[]
): { label: string; code: string; why: string }[] {
  const lines = fullCode
    .split("\n")
    .filter((l) => l.trim() && !l.trim().startsWith("// Brute"));
  if (lines.length === 0) return [];
  const n = Math.max(logicSteps.length, 1);
  const per = Math.max(1, Math.ceil(lines.length / n));
  return logicSteps.map((why, i) => ({
    label: `Step ${i + 1}`,
    why,
    code: lines.slice(0, Math.min(lines.length, (i + 1) * per)).join("\n"),
  }));
}
