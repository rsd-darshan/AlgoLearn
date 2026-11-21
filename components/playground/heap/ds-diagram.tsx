"use client";

import type { TraceValue } from "@/lib/trace/types";
import { ArrayDiagram } from "./array-diagram";
import { LinkedListDiagram } from "./linked-list-diagram";
import { TreeDiagram, isLikelyTreeNode } from "./tree-diagram";
import { Network } from "lucide-react";

function namesForRef(
  refId: string,
  locals: Record<string, TraceValue>
): string[] {
  const names: string[] = [];
  for (const [name, val] of Object.entries(locals)) {
    if (val.refId === refId) names.push(name);
  }
  return names;
}

function isListNodeRoot(node: TraceValue, all: TraceValue[]): boolean {
  for (const other of all) {
    if (other === node || other.kind !== "listNode") continue;
    let cur: TraceValue | undefined = other.fields?.next;
    const seen = new Set<string>();
    while (cur?.kind === "listNode") {
      if (cur.refId === node.refId) return false;
      if (cur.refId && seen.has(cur.refId)) break;
      if (cur.refId) seen.add(cur.refId);
      cur = cur.fields?.next;
    }
  }
  return true;
}

function isTreeRoot(node: TraceValue, all: TraceValue[]): boolean {
  for (const other of all) {
    if (other === node || !isLikelyTreeNode(other)) continue;
    if (other.fields?.left?.refId === node.refId) return false;
    if (other.fields?.right?.refId === node.refId) return false;
  }
  return true;
}

export function DSDiagram({
  heap,
  locals,
}: {
  heap: Record<string, TraceValue>;
  locals?: Record<string, TraceValue>;
}) {
  const values = Object.values(heap);
  const localsMap = locals ?? {};

  const arrays = values.filter((v) => v.kind === "array");
  const lists = values.filter((v) => v.kind === "listNode");
  const trees = values.filter(isLikelyTreeNode);

  const listRoots = lists.filter((n) => isListNodeRoot(n, lists));
  const treeRoots = trees.filter((n) => isTreeRoot(n, trees));

  if (arrays.length === 0 && listRoots.length === 0 && treeRoots.length === 0) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-2 p-6 text-center text-muted-foreground">
        <Network className="size-8 opacity-40" aria-hidden />
        <p className="text-sm">No reference values on the heap yet.</p>
        <p className="text-xs">
          Arrays, linked lists, and trees will appear here as your code runs.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4 p-3">
      {arrays.length > 0 && (
        <Section label="Arrays" count={arrays.length}>
          {arrays.map((arr) => {
            const names = arr.refId ? namesForRef(arr.refId, localsMap) : [];
            return (
              <ArrayDiagram
                key={arr.refId ?? arr.label}
                value={arr}
                name={names.join(", ") || undefined}
              />
            );
          })}
        </Section>
      )}

      {listRoots.length > 0 && (
        <Section label="Linked lists" count={listRoots.length}>
          {listRoots.map((list) => {
            const names = list.refId ? namesForRef(list.refId, localsMap) : [];
            return (
              <LinkedListDiagram
                key={list.refId ?? list.label}
                value={list}
                name={names.join(", ") || undefined}
              />
            );
          })}
        </Section>
      )}

      {treeRoots.length > 0 && (
        <Section label="Trees" count={treeRoots.length}>
          {treeRoots.map((tree) => {
            const names = tree.refId ? namesForRef(tree.refId, localsMap) : [];
            return (
              <TreeDiagram
                key={tree.refId ?? tree.label}
                value={tree}
                name={names.join(", ") || undefined}
              />
            );
          })}
        </Section>
      )}
    </div>
  );
}

function Section({
  label,
  count,
  children,
}: {
  label: string;
  count: number;
  children: React.ReactNode;
}) {
  return (
    <section className="space-y-2">
      <h3 className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
        {label}
        <span className="rounded-full bg-muted px-1.5 text-[10px] font-medium text-foreground">
          {count}
        </span>
      </h3>
      <div className="space-y-2">{children}</div>
    </section>
  );
}
