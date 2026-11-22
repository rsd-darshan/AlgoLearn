import type { CurriculumPrereq } from "./types";

const prereq = (
  title: string,
  chapterId: string,
  lessonSlug: string,
  why: string
): CurriculumPrereq => ({ title, chapterId, lessonSlug, why });

// ── Shared building blocks ──────────────────────────────────────────────────
const BIG_O = prereq(
  "Big-O Notation", "01-foundations", "big-o",
  "You must be able to state and justify the time/space complexity of every approach."
);
const RECURSION = prereq(
  "Recursion", "01-foundations", "recursion",
  "Understanding base cases and call stacks is required before any recursive or DFS solution."
);
const ARRAYS = prereq(
  "Arrays in Java", "02-arrays-strings", "arrays-basics",
  "Array traversal patterns, bounds, and copying are foundational to nearly every solution."
);
const TWO_PTR = prereq(
  "Two Pointers", "02-arrays-strings", "two-pointers",
  "The two-pointer pattern directly drives optimal solutions in this category."
);
const SLIDING = prereq(
  "Sliding Window", "02-arrays-strings", "sliding-window",
  "Fixed and variable windows are the core technique for this category."
);
const PREFIX = prereq(
  "Prefix Sums", "02-arrays-strings", "prefix-sums",
  "Range queries and cumulative totals are often the key insight."
);
const SINGLY = prereq(
  "Singly Linked List", "03-linked-lists", "singly-linked",
  "Node traversal and pointer manipulation are required before any list problem."
);
const REVERSE_LIST = prereq(
  "Reversing a List", "03-linked-lists", "reverse-list",
  "Iterative and recursive reversal are core operations tested directly."
);
const CYCLE = prereq(
  "Cycle Detection", "03-linked-lists", "cycle-detection",
  "Floyd's algorithm is the canonical O(1)-space cycle and meeting-point technique."
);
const STACK_ADT = prereq(
  "Stack ADT", "04-stacks-queues", "stack-adt",
  "LIFO semantics and ArrayDeque usage underpin every stack-based solution."
);
const QUEUE_ADT = prereq(
  "Queue ADT", "04-stacks-queues", "queue-adt",
  "FIFO and BFS-level traversal depend on understanding queue operations."
);
const MONO_STACK = prereq(
  "Monotonic Stack", "04-stacks-queues", "monotonic-stack",
  "Maintaining a monotone invariant while scanning is the core pattern here."
);
const HASHMAP = prereq(
  "HashMap Internals", "05-hashing", "hashmap-internals",
  "Amortized O(1) put/get and load-factor tradeoffs explain why hashing dominates."
);
const HASHSET = prereq(
  "HashSet Fundamentals", "05-hashing", "hashset-fundamentals",
  "O(1) membership testing via a set is the key operation for deduplication problems."
);
const SET_VS_MAP = prereq(
  "Set vs Map", "05-hashing", "set-vs-map",
  "Choosing Set for existence vs Map for key-value associations prevents over-engineering."
);
const TWO_SUM_PAT = prereq(
  "Two Sum Pattern", "05-hashing", "two-sum-pattern",
  "Complement lookup and frequency grouping are the recurring hashing interview patterns."
);
const TREE_BASICS = prereq(
  "Tree Basics", "06-trees", "tree-basics",
  "Node structure, height, and traversal vocabulary are required before any tree problem."
);
const TRAVERSALS = prereq(
  "Tree Traversals", "06-trees", "traversals",
  "Preorder, inorder, postorder — recursive and iterative — appear directly in solutions."
);
const BST = prereq(
  "Binary Search Trees", "06-trees", "bst",
  "BST ordering property drives the search, insert, and validation logic."
);
const HEAP_BASICS = prereq(
  "Heap Basics", "07-heaps", "heap-basics",
  "Min-heap and max-heap invariants explain why PriorityQueue gives O(log n) operations."
);
const PRIORITY_Q = prereq(
  "PriorityQueue in Java", "07-heaps", "priority-queue",
  "Java PriorityQueue API, comparators, and top-K patterns are used directly."
);
const GRAPH_REP = prereq(
  "Graph Representations", "08-graphs", "graph-representations",
  "Adjacency list vs matrix choice affects both implementation and complexity."
);
const BFS_DFS = prereq(
  "BFS & DFS", "08-graphs", "bfs-dfs",
  "Traversal, visited tracking, and connected components are the foundational graph techniques."
);
const DIJKSTRA = prereq(
  "Dijkstra's Algorithm", "08-graphs", "dijkstra",
  "Single-source shortest paths with a priority queue is required for weighted graph problems."
);
const UNION_FIND = prereq(
  "Union-Find", "08-graphs", "union-find",
  "Disjoint set union with path compression is the standard tool for connectivity problems."
);
const COMP_SORTS = prereq(
  "Comparison Sorts", "09-sorting-searching", "comparison-sorts",
  "Merge sort, quicksort, and their complexities appear in both theory and implementation."
);
const BIN_SEARCH = prereq(
  "Binary Search", "09-sorting-searching", "binary-search",
  "Boundary templates and 'search on answer' are the core binary search interview patterns."
);
const DP_INTRO = prereq(
  "Introduction to DP", "10-dynamic-programming", "dp-intro",
  "Overlapping subproblems and optimal substructure must be identified before writing any DP solution."
);
const KNAPSACK = prereq(
  "Knapsack", "10-dynamic-programming", "knapsack",
  "0/1 and unbounded knapsack are the parent patterns for most 2-D DP problems."
);
const LIS_LCS = prereq(
  "LIS & LCS", "10-dynamic-programming", "lis-lcs",
  "Longest subsequence DP patterns generalize directly to many sequence problems."
);
const GREEDY_STRAT = prereq(
  "Greedy Strategy", "11-greedy", "greedy-intro",
  "Understanding when local optima lead to global optima is essential before writing greedy solutions."
);
const INTERVALS = prereq(
  "Interval Scheduling", "11-greedy", "intervals",
  "Activity selection and merge-intervals are the canonical greedy interval patterns."
);
const SUBSETS = prereq(
  "Subsets & Combinations", "12-backtracking", "subsets",
  "The choose/unchoose pattern is the template for every backtracking solution."
);
const PERMS = prereq(
  "Permutations", "12-backtracking", "permutations",
  "Swap-based and used-array permutation generation directly applies here."
);
const N_QUEENS = prereq(
  "N-Queens", "12-backtracking", "n-queens",
  "Board-constraint backtracking is the advanced form of the pattern used in harder problems."
);
const BIT_BASICS = prereq(
  "Bit Basics", "13-bit-manipulation", "bit-basics",
  "AND, OR, XOR, and shift operators are the primary operations in every solution here."
);
const BIT_TRICKS = prereq(
  "Common Bit Tricks", "13-bit-manipulation", "bit-tricks",
  "XOR for single-number, power-of-two checks, and popcount appear directly in these problems."
);

// ── Category → prerequisites ────────────────────────────────────────────────
export const CATEGORY_PREREQS: Record<string, CurriculumPrereq[]> = {
  "arrays-hashing": [BIG_O, ARRAYS, HASHSET, HASHMAP, SET_VS_MAP],
  "two-pointers": [BIG_O, ARRAYS, TWO_PTR],
  "sliding-window": [BIG_O, ARRAYS, TWO_PTR, SLIDING],
  "stack": [BIG_O, ARRAYS, STACK_ADT, MONO_STACK],
  "binary-search": [BIG_O, ARRAYS, BIN_SEARCH],
  "linked-list": [BIG_O, SINGLY, REVERSE_LIST, CYCLE],
  "trees": [BIG_O, RECURSION, TREE_BASICS, TRAVERSALS, BST],
  "tries": [BIG_O, RECURSION, TREE_BASICS, TRAVERSALS],
  "heap": [BIG_O, HEAP_BASICS, PRIORITY_Q],
  "backtracking": [BIG_O, RECURSION, SUBSETS, PERMS],
  "graphs": [BIG_O, RECURSION, GRAPH_REP, BFS_DFS, UNION_FIND],
  "advanced-graphs": [BIG_O, GRAPH_REP, BFS_DFS, DIJKSTRA, UNION_FIND],
  "dp-1d": [BIG_O, RECURSION, DP_INTRO],
  "dp-2d": [BIG_O, RECURSION, DP_INTRO, KNAPSACK, LIS_LCS],
  "greedy": [BIG_O, ARRAYS, GREEDY_STRAT, COMP_SORTS],
  "intervals": [BIG_O, ARRAYS, COMP_SORTS, INTERVALS],
  "math-geometry": [BIG_O, ARRAYS, BIT_BASICS],
  "bit-manipulation": [BIG_O, BIT_BASICS, BIT_TRICKS],
};

// ── Pattern → extra prerequisites (merged on top of category ones) ──────────
export const PATTERN_PREREQS: Record<string, CurriculumPrereq[]> = {
  "Hash Set": [HASHSET, SET_VS_MAP],
  "Hash Map": [HASHMAP, TWO_SUM_PAT],
  "Two Pointers": [TWO_PTR],
  "Sliding Window": [SLIDING],
  "Prefix Sum": [PREFIX],
  "Binary Search": [BIN_SEARCH],
  "Stack": [STACK_ADT],
  "Monotonic Stack": [MONO_STACK],
  "Linked List": [SINGLY],
  "Fast & Slow Pointers": [CYCLE],
  "Tree BFS": [TREE_BASICS, TRAVERSALS, QUEUE_ADT],
  "Tree DFS": [TREE_BASICS, TRAVERSALS, RECURSION],
  "BST": [BST, TREE_BASICS],
  "Trie": [TREE_BASICS, TRAVERSALS],
  "Heap / Priority Queue": [HEAP_BASICS, PRIORITY_Q],
  "Top K Elements": [HEAP_BASICS, PRIORITY_Q, COMP_SORTS],
  "Graph": [GRAPH_REP, BFS_DFS],
  "Union Find": [UNION_FIND],
  "Shortest Path": [DIJKSTRA, BFS_DFS],
  "Backtracking": [RECURSION, SUBSETS],
  "Dynamic Programming": [DP_INTRO, RECURSION],
  "1D DP": [DP_INTRO, RECURSION],
  "2D DP": [DP_INTRO, KNAPSACK],
  "Greedy": [GREEDY_STRAT],
  "Intervals": [INTERVALS, COMP_SORTS],
  "Bit Manipulation": [BIT_BASICS, BIT_TRICKS],
  "Math": [BIG_O],
};

/**
 * Returns deduplicated prerequisites for a given category + pattern.
 * Category prereqs come first, then any pattern-specific extras not already included.
 */
export function getPrereqs(categoryId: string, pattern: string): CurriculumPrereq[] {
  const base = CATEGORY_PREREQS[categoryId] ?? [BIG_O, ARRAYS];
  const extra = PATTERN_PREREQS[pattern] ?? [];
  const seen = new Set(base.map((p) => p.lessonSlug));
  const merged = [...base];
  for (const p of extra) {
    if (!seen.has(p.lessonSlug)) {
      seen.add(p.lessonSlug);
      merged.push(p);
    }
  }
  return merged.slice(0, 5); // cap at 5 to keep the section scannable
}
