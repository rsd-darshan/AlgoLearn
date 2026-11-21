"use client";

import type { TraceValue } from "@/lib/trace/types";
import { cn } from "@/lib/utils";

interface PositionedNode {
  value: TraceValue;
  x: number;
  y: number;
  depth: number;
  parentX?: number;
  parentY?: number;
}

const NODE_R = 18;
const LEVEL_H = 60;

function isTreeNode(v: TraceValue | undefined): v is TraceValue {
  if (!v || v.kind !== "object") return false;
  const f = v.fields;
  return !!f && ("left" in f || "right" in f) && "val" in f;
}

function layout(
  root: TraceValue,
  x: number,
  y: number,
  depth: number,
  spread: number,
  seen: Set<string>,
  parentX?: number,
  parentY?: number
): PositionedNode[] {
  if (!root.refId || seen.has(root.refId)) return [];
  seen.add(root.refId);
  const nodes: PositionedNode[] = [
    { value: root, x, y, depth, parentX, parentY },
  ];
  const left = root.fields?.left;
  const right = root.fields?.right;
  if (isTreeNode(left)) {
    nodes.push(
      ...layout(left, x - spread, y + LEVEL_H, depth + 1, spread / 2, seen, x, y)
    );
  }
  if (isTreeNode(right)) {
    nodes.push(
      ...layout(right, x + spread, y + LEVEL_H, depth + 1, spread / 2, seen, x, y)
    );
  }
  return nodes;
}

function maxDepth(v: TraceValue, seen = new Set<string>()): number {
  if (!isTreeNode(v) || !v.refId || seen.has(v.refId)) return 0;
  seen.add(v.refId);
  const l = isTreeNode(v.fields?.left) ? maxDepth(v.fields!.left, seen) : 0;
  const r = isTreeNode(v.fields?.right) ? maxDepth(v.fields!.right, seen) : 0;
  return 1 + Math.max(l, r);
}

export function TreeDiagram({
  value,
  highlightedRefIds = new Set(),
  name,
}: {
  value: TraceValue;
  highlightedRefIds?: Set<string>;
  name?: string;
}) {
  if (!isTreeNode(value)) return null;
  const depth = maxDepth(value);
  const initialSpread = Math.max(40, 2 ** depth * 18);
  const nodes = layout(value, 0, NODE_R + 4, 0, initialSpread, new Set());

  const xs = nodes.map((n) => n.x);
  const minX = Math.min(...xs) - NODE_R - 8;
  const maxX = Math.max(...xs) + NODE_R + 8;
  const width = maxX - minX;
  const height = depth * LEVEL_H + 2 * NODE_R + 8;

  return (
    <figure className="rounded-lg border border-border bg-card/60 p-3 shadow-sm">
      <figcaption className="mb-2 flex items-center gap-2 text-xs font-mono">
        {name && <span className="text-foreground">{name}</span>}
        <span className="rounded bg-muted px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground">
          {value.type ?? "TreeNode"}
        </span>
        <span className="text-muted-foreground">depth {depth}</span>
      </figcaption>
      <svg
        viewBox={`${minX} 0 ${width} ${height}`}
        className="w-full"
        style={{ maxHeight: 360 }}
      >
        {nodes.map((n, i) =>
          n.parentX !== undefined && n.parentY !== undefined ? (
            <line
              key={`edge-${i}`}
              x1={n.parentX}
              y1={n.parentY}
              x2={n.x}
              y2={n.y}
              className="stroke-border"
              strokeWidth={1.5}
            />
          ) : null
        )}
        {nodes.map((n, i) => {
          const hl = n.value.refId ? highlightedRefIds.has(n.value.refId) : false;
          const val = n.value.fields?.val?.value ?? "?";
          return (
            <g key={`node-${i}`}>
              <circle
                cx={n.x}
                cy={n.y}
                r={NODE_R}
                className={cn(
                  "fill-background stroke-border",
                  hl && "fill-primary/20 stroke-primary"
                )}
                strokeWidth={1.5}
              />
              <text
                x={n.x}
                y={n.y + 4}
                textAnchor="middle"
                className={cn(
                  "fill-foreground font-mono text-xs font-semibold",
                  hl && "fill-primary"
                )}
              >
                {String(val)}
              </text>
            </g>
          );
        })}
      </svg>
    </figure>
  );
}

export function isLikelyTreeNode(v: TraceValue): boolean {
  return isTreeNode(v);
}
