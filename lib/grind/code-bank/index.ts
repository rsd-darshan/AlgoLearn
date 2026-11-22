import type { CodeBankEntry } from "./types";
import { arraysHashingBank } from "./arrays-hashing";
import { twoPointersBank } from "./two-pointers";
import { slidingStackBinaryBank } from "./sliding-stack-binary";
import { linkedListBank } from "./linked-list";
import { treesBank } from "./trees";
import { triesHeapBank } from "./tries-heap";
import { backtrackingBank } from "./backtracking";
import { graphsBank } from "./graphs";
import { advancedGraphsBank } from "./advanced-graphs";
import { dp1dBank } from "./dp-1d";
import { dp2dBank } from "./dp-2d";
import { greedyIntervalsBank } from "./greedy-intervals";
import { mathBitsBank } from "./math-bits";

const bank: Record<string, CodeBankEntry> = {
  ...arraysHashingBank,
  ...twoPointersBank,
  ...slidingStackBinaryBank,
  ...linkedListBank,
  ...treesBank,
  ...triesHeapBank,
  ...backtrackingBank,
  ...graphsBank,
  ...advancedGraphsBank,
  ...dp1dBank,
  ...dp2dBank,
  ...greedyIntervalsBank,
  ...mathBitsBank,
};

const fallback: CodeBankEntry = {
  optimal: `// See LeetCode editorial for full solution
public int solve() {
    return 0;
}`,
  bruteTime: "O(n²)",
  bruteSpace: "O(1)",
  optimalTime: "O(n)",
  optimalSpace: "O(n)",
};

export function getOptimalCode(slug: string): CodeBankEntry {
  return bank[slug] ?? fallback;
}

export function getBankSize() {
  return Object.keys(bank).length;
}
