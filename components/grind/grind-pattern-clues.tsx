"use client";

import { Lightbulb, Target } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const PATTERN_HINTS: Record<string, string> = {
  "Hash Set": "Repeated values → need O(1) membership → HashSet",
  "Hash Map": "Pair / complement lookup while scanning → HashMap",
  "Two Pointers": "Sorted or opposite ends → two indices moving inward",
  "Sliding Window": "Contiguous subarray/substring → expand/shrink window",
  "Binary Search": "Sorted + eliminate half → mid pointer",
  Stack: "LIFO / nested / next greater → stack",
  Queue: "FIFO / BFS layers → queue",
  DFS: "Explore depth-first → recursion or stack",
  BFS: "Shortest layer / level order → queue",
  Heap: "Top-K / running min-max → priority queue",
  "Dynamic Programming": "Overlapping subproblems → memo or tabulation",
  Greedy: "Local best choice → sort + pick",
  Backtracking: "Try / undo / prune → recursion tree",
};

export function GrindPatternClues({
  pattern,
  clues,
  className,
}: {
  pattern: string;
  clues: string[];
  className?: string;
}) {
  const hint = PATTERN_HINTS[pattern] ?? `Pattern: ${pattern}`;

  return (
    <div className={cn("rounded-xl border border-amber-500/25 bg-amber-500/5 p-4", className)}>
      <div className="flex items-center gap-2">
        <Target className="size-4 text-amber-600" aria-hidden />
        <h3 className="text-sm font-semibold text-foreground">Pattern clues</h3>
        <Badge variant="secondary" className="ml-auto text-xs">
          {pattern}
        </Badge>
      </div>
      <p className="mt-2 flex items-start gap-2 text-sm font-medium text-amber-800 dark:text-amber-200">
        <Lightbulb className="mt-0.5 size-4 shrink-0" aria-hidden />
        {hint}
      </p>
      <ul className="mt-3 space-y-1.5 text-sm text-muted-foreground">
        {clues.map((c) => (
          <li key={c} className="flex gap-2">
            <span className="text-primary">→</span>
            {c}
          </li>
        ))}
      </ul>
    </div>
  );
}

