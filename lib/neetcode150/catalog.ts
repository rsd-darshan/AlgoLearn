import type { Difficulty, NeetCodeProblem } from "@/lib/grind/types";

export interface NeetCodeCategory {
  id: string;
  title: string;
  problems: NeetCodeProblem[];
}

function p(
  n: number,
  name: string,
  slug: string,
  difficulty: Difficulty,
  pattern: string,
  categoryId: string,
  categoryTitle: string,
  timedMinutes: number
): NeetCodeProblem {
  return {
    n,
    name,
    slug,
    difficulty,
    pattern,
    categoryId,
    categoryTitle,
    leetcodeUrl: `https://leetcode.com/problems/${slug}/`,
    timedMinutes,
  };
}

const easyTime = 20;
const medTime = 30;
const hardTime = 45;

export const neetcodeCategories: NeetCodeCategory[] = [
  {
    id: "arrays-hashing",
    title: "Arrays & Hashing",
    problems: [
      p(1, "Contains Duplicate", "contains-duplicate", "Easy", "Hash Set", "arrays-hashing", "Arrays & Hashing", easyTime),
      p(2, "Valid Anagram", "valid-anagram", "Easy", "Frequency Count", "arrays-hashing", "Arrays & Hashing", easyTime),
      p(3, "Two Sum", "two-sum", "Easy", "Hash Map", "arrays-hashing", "Arrays & Hashing", easyTime),
      p(4, "Group Anagrams", "group-anagrams", "Medium", "Hash Map", "arrays-hashing", "Arrays & Hashing", medTime),
      p(5, "Top K Frequent Elements", "top-k-frequent-elements", "Medium", "Bucket / Heap", "arrays-hashing", "Arrays & Hashing", medTime),
      p(6, "Product of Array Except Self", "product-of-array-except-self", "Medium", "Prefix Product", "arrays-hashing", "Arrays & Hashing", medTime),
      p(7, "Valid Sudoku", "valid-sudoku", "Medium", "Hash Set", "arrays-hashing", "Arrays & Hashing", medTime),
      p(8, "Encode and Decode Strings", "encode-and-decode-strings", "Medium", "String Encoding", "arrays-hashing", "Arrays & Hashing", medTime),
      p(9, "Longest Consecutive Sequence", "longest-consecutive-sequence", "Medium", "Hash Set", "arrays-hashing", "Arrays & Hashing", medTime),
    ],
  },
  {
    id: "two-pointers",
    title: "Two Pointers",
    problems: [
      p(10, "Valid Palindrome", "valid-palindrome", "Easy", "Two Pointers", "two-pointers", "Two Pointers", easyTime),
      p(11, "Two Sum II", "two-sum-ii-input-array-is-sorted", "Medium", "Two Pointers", "two-pointers", "Two Pointers", medTime),
      p(12, "3Sum", "3sum", "Medium", "Two Pointers + Sort", "two-pointers", "Two Pointers", medTime),
      p(13, "Container With Most Water", "container-with-most-water", "Medium", "Two Pointers", "two-pointers", "Two Pointers", medTime),
      p(14, "Trapping Rain Water", "trapping-rain-water", "Hard", "Two Pointers", "two-pointers", "Two Pointers", hardTime),
    ],
  },
  {
    id: "sliding-window",
    title: "Sliding Window",
    problems: [
      p(15, "Best Time to Buy and Sell Stock", "best-time-to-buy-and-sell-stock", "Easy", "Sliding Window", "sliding-window", "Sliding Window", easyTime),
      p(16, "Longest Substring Without Repeating Characters", "longest-substring-without-repeating-characters", "Medium", "Sliding Window", "sliding-window", "Sliding Window", medTime),
      p(17, "Longest Repeating Character Replacement", "longest-repeating-character-replacement", "Medium", "Sliding Window", "sliding-window", "Sliding Window", medTime),
      p(18, "Permutation in String", "permutation-in-string", "Medium", "Fixed Window", "sliding-window", "Sliding Window", medTime),
      p(19, "Minimum Window Substring", "minimum-window-substring", "Hard", "Sliding Window", "sliding-window", "Sliding Window", hardTime),
      p(20, "Sliding Window Maximum", "sliding-window-maximum", "Hard", "Deque", "sliding-window", "Sliding Window", hardTime),
    ],
  },
  {
    id: "stack",
    title: "Stack",
    problems: [
      p(21, "Valid Parentheses", "valid-parentheses", "Easy", "Stack", "stack", "Stack", easyTime),
      p(22, "Min Stack", "min-stack", "Medium", "Stack Design", "stack", "Stack", medTime),
      p(23, "Evaluate Reverse Polish Notation", "evaluate-reverse-polish-notation", "Medium", "Stack", "stack", "Stack", medTime),
      p(24, "Generate Parentheses", "generate-parentheses", "Medium", "Backtracking", "stack", "Stack", medTime),
      p(25, "Daily Temperatures", "daily-temperatures", "Medium", "Monotonic Stack", "stack", "Stack", medTime),
      p(26, "Car Fleet", "car-fleet", "Medium", "Stack + Sort", "stack", "Stack", medTime),
      p(27, "Largest Rectangle in Histogram", "largest-rectangle-in-histogram", "Hard", "Monotonic Stack", "stack", "Stack", hardTime),
    ],
  },
  {
    id: "binary-search",
    title: "Binary Search",
    problems: [
      p(28, "Binary Search", "binary-search", "Easy", "Binary Search", "binary-search", "Binary Search", easyTime),
      p(29, "Search a 2D Matrix", "search-a-2d-matrix", "Medium", "Binary Search", "binary-search", "Binary Search", medTime),
      p(30, "Koko Eating Bananas", "koko-eating-bananas", "Medium", "Binary Search on Answer", "binary-search", "Binary Search", medTime),
      p(31, "Find Minimum in Rotated Sorted Array", "find-minimum-in-rotated-sorted-array", "Medium", "Rotated BS", "binary-search", "Binary Search", medTime),
      p(32, "Search in Rotated Sorted Array", "search-in-rotated-sorted-array", "Medium", "Rotated BS", "binary-search", "Binary Search", medTime),
      p(33, "Time Based Key-Value Store", "time-based-key-value-store", "Medium", "Binary Search", "binary-search", "Binary Search", medTime),
      p(34, "Median of Two Sorted Arrays", "median-of-two-sorted-arrays", "Hard", "Binary Search", "binary-search", "Binary Search", hardTime),
    ],
  },
  {
    id: "linked-list",
    title: "Linked List",
    problems: [
      p(35, "Reverse Linked List", "reverse-linked-list", "Easy", "Linked List", "linked-list", "Linked List", easyTime),
      p(36, "Merge Two Sorted Lists", "merge-two-sorted-lists", "Easy", "Linked List", "linked-list", "Linked List", easyTime),
      p(37, "Reorder List", "reorder-list", "Medium", "Linked List", "linked-list", "Linked List", medTime),
      p(38, "Remove Nth Node From End of List", "remove-nth-node-from-end-of-list", "Medium", "Two Pointers", "linked-list", "Linked List", medTime),
      p(39, "Copy List with Random Pointer", "copy-list-with-random-pointer", "Medium", "Hash Map", "linked-list", "Linked List", medTime),
      p(40, "Add Two Numbers", "add-two-numbers", "Medium", "Linked List", "linked-list", "Linked List", medTime),
      p(41, "Linked List Cycle", "linked-list-cycle", "Easy", "Floyd Cycle", "linked-list", "Linked List", easyTime),
      p(42, "Find the Duplicate Number", "find-the-duplicate-number", "Medium", "Floyd Cycle", "linked-list", "Linked List", medTime),
      p(43, "LRU Cache", "lru-cache", "Medium", "Design", "linked-list", "Linked List", medTime),
      p(44, "Merge k Sorted Lists", "merge-k-sorted-lists", "Hard", "Heap / Divide", "linked-list", "Linked List", hardTime),
      p(45, "Reverse Nodes in k-Group", "reverse-nodes-in-k-group", "Hard", "Linked List", "linked-list", "Linked List", hardTime),
    ],
  },
  {
    id: "trees",
    title: "Trees",
    problems: [
      p(46, "Invert Binary Tree", "invert-binary-tree", "Easy", "DFS/BFS", "trees", "Trees", easyTime),
      p(47, "Maximum Depth of Binary Tree", "maximum-depth-of-binary-tree", "Easy", "DFS", "trees", "Trees", easyTime),
      p(48, "Diameter of Binary Tree", "diameter-of-binary-tree", "Easy", "DFS", "trees", "Trees", easyTime),
      p(49, "Balanced Binary Tree", "balanced-binary-tree", "Easy", "DFS", "trees", "Trees", easyTime),
      p(50, "Same Tree", "same-tree", "Easy", "DFS", "trees", "Trees", easyTime),
      p(51, "Subtree of Another Tree", "subtree-of-another-tree", "Easy", "DFS", "trees", "Trees", easyTime),
      p(52, "Lowest Common Ancestor of BST", "lowest-common-ancestor-of-a-binary-search-tree", "Medium", "BST", "trees", "Trees", medTime),
      p(53, "Binary Tree Level Order Traversal", "binary-tree-level-order-traversal", "Medium", "BFS", "trees", "Trees", medTime),
      p(54, "Binary Tree Right Side View", "binary-tree-right-side-view", "Medium", "BFS/DFS", "trees", "Trees", medTime),
      p(55, "Count Good Nodes in Binary Tree", "count-good-nodes-in-binary-tree", "Medium", "DFS", "trees", "Trees", medTime),
      p(56, "Validate Binary Search Tree", "validate-binary-search-tree", "Medium", "BST", "trees", "Trees", medTime),
      p(57, "Kth Smallest Element in a BST", "kth-smallest-element-in-a-bst", "Medium", "Inorder", "trees", "Trees", medTime),
      p(58, "Construct Binary Tree from Preorder and Inorder", "construct-binary-tree-from-preorder-and-inorder-traversal", "Medium", "Tree Build", "trees", "Trees", medTime),
      p(59, "Binary Tree Maximum Path Sum", "binary-tree-maximum-path-sum", "Hard", "DFS", "trees", "Trees", hardTime),
      p(60, "Serialize and Deserialize Binary Tree", "serialize-and-deserialize-binary-tree", "Hard", "BFS/DFS", "trees", "Trees", hardTime),
    ],
  },
  {
    id: "tries",
    title: "Tries",
    problems: [
      p(61, "Implement Trie", "implement-trie-prefix-tree", "Medium", "Trie", "tries", "Tries", medTime),
      p(62, "Design Add and Search Words", "design-add-and-search-words-data-structure", "Medium", "Trie", "tries", "Tries", medTime),
      p(63, "Word Search II", "word-search-ii", "Hard", "Trie + Backtrack", "tries", "Tries", hardTime),
    ],
  },
  {
    id: "heap",
    title: "Heap / Priority Queue",
    problems: [
      p(64, "Kth Largest Element in a Stream", "kth-largest-element-in-a-stream", "Easy", "Min Heap", "heap", "Heap", easyTime),
      p(65, "Last Stone Weight", "last-stone-weight", "Easy", "Max Heap", "heap", "Heap", easyTime),
      p(66, "K Closest Points to Origin", "k-closest-points-to-origin", "Medium", "Heap", "heap", "Heap", medTime),
      p(67, "Kth Largest Element in an Array", "kth-largest-element-in-an-array", "Medium", "Quickselect / Heap", "heap", "Heap", medTime),
      p(68, "Task Scheduler", "task-scheduler", "Medium", "Heap + Greedy", "heap", "Heap", medTime),
      p(69, "Design Twitter", "design-twitter", "Medium", "Heap + Design", "heap", "Heap", medTime),
      p(70, "Find Median from Data Stream", "find-median-from-data-stream", "Hard", "Two Heaps", "heap", "Heap", hardTime),
    ],
  },
  {
    id: "backtracking",
    title: "Backtracking",
    problems: [
      p(71, "Subsets", "subsets", "Medium", "Backtracking", "backtracking", "Backtracking", medTime),
      p(72, "Combination Sum", "combination-sum", "Medium", "Backtracking", "backtracking", "Backtracking", medTime),
      p(73, "Permutations", "permutations", "Medium", "Backtracking", "backtracking", "Backtracking", medTime),
      p(74, "Subsets II", "subsets-ii", "Medium", "Backtracking", "backtracking", "Backtracking", medTime),
      p(75, "Combination Sum II", "combination-sum-ii", "Medium", "Backtracking", "backtracking", "Backtracking", medTime),
      p(76, "Word Search", "word-search", "Medium", "Backtracking", "backtracking", "Backtracking", medTime),
      p(77, "Palindrome Partitioning", "palindrome-partitioning", "Medium", "Backtracking", "backtracking", "Backtracking", medTime),
      p(78, "Letter Combinations of a Phone Number", "letter-combinations-of-a-phone-number", "Medium", "Backtracking", "backtracking", "Backtracking", medTime),
      p(79, "N-Queens", "n-queens", "Hard", "Backtracking", "backtracking", "Backtracking", hardTime),
    ],
  },
  {
    id: "graphs",
    title: "Graphs",
    problems: [
      p(80, "Number of Islands", "number-of-islands", "Medium", "DFS/BFS", "graphs", "Graphs", medTime),
      p(81, "Clone Graph", "clone-graph", "Medium", "DFS + Hash", "graphs", "Graphs", medTime),
      p(82, "Max Area of Island", "max-area-of-island", "Medium", "DFS", "graphs", "Graphs", medTime),
      p(83, "Pacific Atlantic Water Flow", "pacific-atlantic-water-flow", "Medium", "DFS", "graphs", "Graphs", medTime),
      p(84, "Surrounded Regions", "surrounded-regions", "Medium", "DFS/BFS", "graphs", "Graphs", medTime),
      p(85, "Rotting Oranges", "rotting-oranges", "Medium", "BFS", "graphs", "Graphs", medTime),
      p(86, "Walls and Gates", "walls-and-gates", "Medium", "BFS", "graphs", "Graphs", medTime),
      p(87, "Course Schedule", "course-schedule", "Medium", "Topological Sort", "graphs", "Graphs", medTime),
      p(88, "Course Schedule II", "course-schedule-ii", "Medium", "Topological Sort", "graphs", "Graphs", medTime),
      p(89, "Redundant Connection", "redundant-connection", "Medium", "Union Find", "graphs", "Graphs", medTime),
      p(90, "Number of Connected Components", "number-of-connected-components-in-an-undirected-graph", "Medium", "Union Find / DFS", "graphs", "Graphs", medTime),
      p(91, "Graph Valid Tree", "graph-valid-tree", "Medium", "Union Find / DFS", "graphs", "Graphs", medTime),
      p(92, "Word Ladder", "word-ladder", "Hard", "BFS", "graphs", "Graphs", hardTime),
    ],
  },
  {
    id: "advanced-graphs",
    title: "Advanced Graphs",
    problems: [
      p(93, "Reconstruct Itinerary", "reconstruct-itinerary", "Hard", "Eulerian Path", "advanced-graphs", "Advanced Graphs", hardTime),
      p(94, "Min Cost to Connect All Points", "min-cost-to-connect-all-points", "Medium", "MST", "advanced-graphs", "Advanced Graphs", medTime),
      p(95, "Network Delay Time", "network-delay-time", "Medium", "Dijkstra", "advanced-graphs", "Advanced Graphs", medTime),
      p(96, "Swim in Rising Water", "swim-in-rising-water", "Hard", "Dijkstra / BS", "advanced-graphs", "Advanced Graphs", hardTime),
      p(97, "Alien Dictionary", "alien-dictionary", "Hard", "Topological Sort", "advanced-graphs", "Advanced Graphs", hardTime),
      p(98, "Cheapest Flights Within K Stops", "cheapest-flights-within-k-stops", "Medium", "Bellman-Ford", "advanced-graphs", "Advanced Graphs", medTime),
    ],
  },
  {
    id: "dp-1d",
    title: "1-D Dynamic Programming",
    problems: [
      p(99, "Climbing Stairs", "climbing-stairs", "Easy", "DP", "dp-1d", "1-D DP", easyTime),
      p(100, "Min Cost Climbing Stairs", "min-cost-climbing-stairs", "Easy", "DP", "dp-1d", "1-D DP", easyTime),
      p(101, "House Robber", "house-robber", "Medium", "DP", "dp-1d", "1-D DP", medTime),
      p(102, "House Robber II", "house-robber-ii", "Medium", "DP", "dp-1d", "1-D DP", medTime),
      p(103, "Longest Palindromic Substring", "longest-palindromic-substring", "Medium", "DP / Expand", "dp-1d", "1-D DP", medTime),
      p(104, "Palindromic Substrings", "palindromic-substrings", "Medium", "DP", "dp-1d", "1-D DP", medTime),
      p(105, "Decode Ways", "decode-ways", "Medium", "DP", "dp-1d", "1-D DP", medTime),
      p(106, "Coin Change", "coin-change", "Medium", "DP", "dp-1d", "1-D DP", medTime),
      p(107, "Maximum Product Subarray", "maximum-product-subarray", "Medium", "DP", "dp-1d", "1-D DP", medTime),
      p(108, "Word Break", "word-break", "Medium", "DP", "dp-1d", "1-D DP", medTime),
      p(109, "Longest Increasing Subsequence", "longest-increasing-subsequence", "Medium", "DP + BS", "dp-1d", "1-D DP", medTime),
      p(110, "Partition Equal Subset Sum", "partition-equal-subset-sum", "Medium", "Knapsack DP", "dp-1d", "1-D DP", medTime),
    ],
  },
  {
    id: "dp-2d",
    title: "2-D Dynamic Programming",
    problems: [
      p(111, "Unique Paths", "unique-paths", "Medium", "Grid DP", "dp-2d", "2-D DP", medTime),
      p(112, "Longest Common Subsequence", "longest-common-subsequence", "Medium", "String DP", "dp-2d", "2-D DP", medTime),
      p(113, "Best Time to Buy and Sell Stock with Cooldown", "best-time-to-buy-and-sell-stock-with-cooldown", "Medium", "State DP", "dp-2d", "2-D DP", medTime),
      p(114, "Coin Change 2", "coin-change-2", "Medium", "Unbounded Knapsack", "dp-2d", "2-D DP", medTime),
      p(115, "Target Sum", "target-sum", "Medium", "Subset DP", "dp-2d", "2-D DP", medTime),
      p(116, "Interleaving String", "interleaving-string", "Medium", "String DP", "dp-2d", "2-D DP", medTime),
      p(117, "Longest Increasing Path in a Matrix", "longest-increasing-path-in-a-matrix", "Hard", "DFS + Memo", "dp-2d", "2-D DP", hardTime),
      p(118, "Distinct Subsequences", "distinct-subsequences", "Hard", "String DP", "dp-2d", "2-D DP", hardTime),
      p(119, "Edit Distance", "edit-distance", "Hard", "String DP", "dp-2d", "2-D DP", hardTime),
      p(120, "Burst Balloons", "burst-balloons", "Hard", "Interval DP", "dp-2d", "2-D DP", hardTime),
      p(121, "Regular Expression Matching", "regular-expression-matching", "Hard", "String DP", "dp-2d", "2-D DP", hardTime),
    ],
  },
  {
    id: "greedy",
    title: "Greedy",
    problems: [
      p(122, "Maximum Subarray", "maximum-subarray", "Medium", "Kadane", "greedy", "Greedy", medTime),
      p(123, "Jump Game", "jump-game", "Medium", "Greedy", "greedy", "Greedy", medTime),
      p(124, "Jump Game II", "jump-game-ii", "Medium", "Greedy", "greedy", "Greedy", medTime),
      p(125, "Gas Station", "gas-station", "Medium", "Greedy", "greedy", "Greedy", medTime),
      p(126, "Hand of Straights", "hand-of-straights", "Medium", "Greedy + Hash", "greedy", "Greedy", medTime),
      p(127, "Merge Triplets to Form Target", "merge-triplets-to-form-target-triplet", "Medium", "Greedy", "greedy", "Greedy", medTime),
      p(128, "Partition Labels", "partition-labels", "Medium", "Greedy", "greedy", "Greedy", medTime),
      p(129, "Valid Parenthesis String", "valid-parenthesis-string", "Medium", "Greedy", "greedy", "Greedy", medTime),
    ],
  },
  {
    id: "intervals",
    title: "Intervals",
    problems: [
      p(130, "Insert Interval", "insert-interval", "Medium", "Intervals", "intervals", "Intervals", medTime),
      p(131, "Merge Intervals", "merge-intervals", "Medium", "Intervals", "intervals", "Intervals", medTime),
      p(132, "Non-overlapping Intervals", "non-overlapping-intervals", "Medium", "Greedy", "intervals", "Intervals", medTime),
      p(133, "Meeting Rooms", "meeting-rooms", "Easy", "Sort", "intervals", "Intervals", easyTime),
      p(134, "Meeting Rooms II", "meeting-rooms-ii", "Medium", "Heap", "intervals", "Intervals", medTime),
      p(150, "Minimum Interval to Include Each Query", "minimum-interval-to-include-each-query", "Hard", "Heap + Sort", "intervals", "Intervals", hardTime),
    ],
  },
  {
    id: "math-geometry",
    title: "Math & Geometry",
    problems: [
      p(135, "Rotate Image", "rotate-image", "Medium", "Matrix", "math-geometry", "Math & Geometry", medTime),
      p(136, "Spiral Matrix", "spiral-matrix", "Medium", "Matrix", "math-geometry", "Math & Geometry", medTime),
      p(137, "Set Matrix Zeroes", "set-matrix-zeroes", "Medium", "Matrix", "math-geometry", "Math & Geometry", medTime),
      p(138, "Happy Number", "happy-number", "Easy", "Math", "math-geometry", "Math & Geometry", easyTime),
      p(139, "Plus One", "plus-one", "Easy", "Array", "math-geometry", "Math & Geometry", easyTime),
      p(140, "Pow(x, n)", "powx-n", "Medium", "Fast Exp", "math-geometry", "Math & Geometry", medTime),
      p(141, "Multiply Strings", "multiply-strings", "Medium", "Math", "math-geometry", "Math & Geometry", medTime),
      p(142, "Detect Squares", "detect-squares", "Medium", "Geometry", "math-geometry", "Math & Geometry", medTime),
    ],
  },
  {
    id: "bit-manipulation",
    title: "Bit Manipulation",
    problems: [
      p(143, "Single Number", "single-number", "Easy", "XOR", "bit-manipulation", "Bit Manipulation", easyTime),
      p(144, "Number of 1 Bits", "number-of-1-bits", "Easy", "Bits", "bit-manipulation", "Bit Manipulation", easyTime),
      p(145, "Counting Bits", "counting-bits", "Easy", "DP + Bits", "bit-manipulation", "Bit Manipulation", easyTime),
      p(146, "Reverse Bits", "reverse-bits", "Easy", "Bits", "bit-manipulation", "Bit Manipulation", easyTime),
      p(147, "Missing Number", "missing-number", "Easy", "XOR / Math", "bit-manipulation", "Bit Manipulation", easyTime),
      p(148, "Sum of Two Integers", "sum-of-two-integers", "Medium", "Bits", "bit-manipulation", "Bit Manipulation", medTime),
      p(149, "Reverse Integer", "reverse-integer", "Medium", "Math", "bit-manipulation", "Bit Manipulation", medTime),
    ],
  },
];

export const neetcode150Problems = neetcodeCategories.flatMap((c) => c.problems);

export function getNeetCodeProblem(slug: string) {
  return neetcode150Problems.find((p) => p.slug === slug);
}

export function getAllGrindSlugs() {
  return neetcode150Problems.map((p) => p.slug);
}
