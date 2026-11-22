import type { GrindProblemContent } from "../types";

export const binaryTreeMaximumPathSumGrind: GrindProblemContent = {
  slug: "binary-tree-maximum-path-sum",
  pattern: "DFS",
  dataStructures: ["Binary Tree", "Recursion"],
  depth: "full",
  realWorldAnalogy: "Finding the most profitable route through a network of roads with tolls (some negative, meaning you get PAID to use them). The route can start and end anywhere, and might not pass through the 'main hub' (root).",
  analogy: "Find the maximum sum path in a binary tree, where the path can start and end at any nodes (doesn't need to pass through root, doesn't need to end at leaves).",
  intuition: "For each node, calculate the max path sum THROUGH it (left branch + node + right branch), tracking global max. But when returning UP to parent, can only contribute ONE branch (can't fork).",
  whyTricky: ["Path through a node uses BOTH branches, but the value returned to parent can only use ONE (a path can't branch twice).", "Must handle negative values - a branch might contribute 0 (better to exclude it) if it's negative.", "Global max tracked separately from the recursive return value."],
  hiddenClues: ["Return value = node.val + max(0, leftGain, rightGain) [choose better ONE branch, or none if both negative].", "Global max candidate = node.val + leftGain + rightGain [uses BOTH branches for this node as the peak]."],
  constraints: ["1 ≤ nodes ≤ 3×10^4", "-1000 ≤ Node.val ≤ 1000"],
  examples: [
    {
      input: "root = [1,2,3]",
      output: "6",
      explanation: "Path 2→1→3 = 2+1+3 = 6.",
    },
    {
      input: "root = [-10,9,20,null,null,15,7]",
      output: "42",
      explanation: "Path 15→20→7 = 15+20+7 = 42, ignoring the negative root entirely.",
    },
  ],
  edgeCases: ["All negative values → answer is the single largest (least negative) node", "Single node → that node's value"],
  interviewerFocus: ["Why can return value only use one branch?", "How handle negative contributions?"],
  whyBruteFirst: "This problem requires the optimal single-pass DFS approach; there isn't a meaningfully simpler brute force beyond checking all paths (exponential).",
  approaches: [
    {
      level: "optimal",
      title: "Optimal — DFS with Two Values (Gain vs Global Max)",
      intuition: "Each node computes: (1) the 'gain' it can contribute UP to its parent (using only ITS BEST single branch), and (2) updates a GLOBAL max using itself as the peak of a path (using BOTH branches).",
      whyBeginners: "Think of it as: 'What's the best I can offer my parent?' (one direction only) vs 'What's the best path THROUGH me?' (both directions, but this doesn't go further up).",
      theory: "O(n) time - single DFS pass, each node visited once.",
      logicSteps: [
        "Recursive function returns max gain achievable extending upward through this node (single branch)",
        "At each node: leftGain = max(0, recurse(left)), rightGain = max(0, recurse(right))",
        "Update global max: node.val + leftGain + rightGain",
        "Return node.val + max(leftGain, rightGain) to parent",
      ],
      code: `int maxSum = Integer.MIN_VALUE;

int maxPathSum(TreeNode root) {
    maxGain(root);
    return maxSum;
}

private int maxGain(TreeNode node) {
    if (node == null) return 0;

    // Recursively get max gain from each subtree, ignore negative contributions (use 0 instead)
    int leftGain = Math.max(maxGain(node.left), 0);
    int rightGain = Math.max(maxGain(node.right), 0);

    // Price of a path THROUGH this node as the "peak" (using both branches)
    int priceThroughNode = node.val + leftGain + rightGain;
    maxSum = Math.max(maxSum, priceThroughNode);

    // Return the max gain if we extend a path UP through this node (only ONE branch allowed)
    return node.val + Math.max(leftGain, rightGain);
}`,
      codeAnnotations: [
        {
          line: "int leftGain = Math.max(maxGain(node.left), 0)",
          why: "If left branch is negative, better to not include it (contribute 0).",
        },
        {
          line: "int priceThroughNode = node.val + leftGain + rightGain",
          why: "This is a candidate for the GLOBAL max - path peaks here, using both branches.",
        },
        {
          line: "return node.val + Math.max(leftGain, rightGain)",
          why: "What we return to PARENT can only use ONE branch, since a path can't fork.",
        },
      ],
      dryRun: [
        {
          label: "root = [-10,9,20,null,null,15,7]",
          lines: [
            "maxGain(9): leaf, leftGain=0, rightGain=0",
            "  priceThroughNode = 9+0+0 = 9, maxSum=max(-inf,9)=9",
            "  return 9 + max(0,0) = 9",
            "",
            "maxGain(15): leaf, priceThroughNode=15, maxSum=max(9,15)=15, return 15",
            "maxGain(7): leaf, priceThroughNode=7, maxSum=max(15,7)=15, return 7",
            "",
            "maxGain(20): leftGain=max(15,0)=15, rightGain=max(7,0)=7",
            "  priceThroughNode = 20+15+7 = 42, maxSum=max(15,42)=42",
            "  return 20 + max(15,7) = 35",
            "",
            "maxGain(-10): leftGain=max(9,0)=9, rightGain=max(35,0)=35",
            "  priceThroughNode = -10+9+35 = 34, maxSum=max(42,34)=42 (unchanged)",
            "  return -10 + max(9,35) = 25",
            "",
            "Final maxSum = 42 ✓",
          ],
        },
      ],
      timeComplexity: "O(n)",
      timeWhy: "Each node visited exactly once.",
      spaceComplexity: "O(h)",
      spaceWhy: "Recursion stack depth = tree height.",
      weaknesses: ["Conceptually tricky - two different values (gain vs path-through) easily confused."],
      mistakes: [
        {
          bug: "Returned leftGain + rightGain + node.val to parent (both branches)",
          why: "A path can't fork - parent can only extend through ONE branch of this node.",
        },
        {
          bug: "Didn't clamp negative gains to 0",
          why: "Including a negative branch always makes the sum worse; better to exclude it.",
        },
        {
          bug: "Updated maxSum with the return value instead of node.val+leftGain+rightGain",
          why: "The TRUE best path through this node as peak uses BOTH branches, which is different from what's returned.",
        },
      ],
      quiz: {
        question: "Why can only ONE branch be returned to the parent?",
        options: ["Arbitrary rule", "A path is a single line, can't branch in two directions from a middle node", "Performance", "Java limitation"],
        answer: 1,
      },
      pausePrompt: "Trace through root=[2,-1] and figure out both the gain and the global max.",
    },
  ],
  visualSummary: "Single DFS pass tracking two things: return value (one branch) vs global max (both branches): O(n) time, O(h) space.",
  fixTheCode: {
    brokenCode: `int maxSum = Integer.MIN_VALUE;

private int maxGain(TreeNode node) {
    if (node == null) return 0;

    int leftGain = maxGain(node.left);   // BUG: doesn't clamp to 0!
    int rightGain = maxGain(node.right); // BUG: doesn't clamp to 0!

    int priceThroughNode = node.val + leftGain + rightGain;
    maxSum = Math.max(maxSum, priceThroughNode);

    return node.val + leftGain + rightGain;  // BUG: returns BOTH branches!
}`,
    bugs: [
      "Doesn't clamp negative gains to 0, so negative branches incorrectly reduce the sum instead of being excluded.",
      "Returns node.val + leftGain + rightGain (both branches) to parent - but a path extending upward can only use ONE branch.",
    ],
    fixedCode: `int maxSum = Integer.MIN_VALUE;

private int maxGain(TreeNode node) {
    if (node == null) return 0;

    int leftGain = Math.max(maxGain(node.left), 0);   // FIX: clamp to 0
    int rightGain = Math.max(maxGain(node.right), 0); // FIX: clamp to 0

    int priceThroughNode = node.val + leftGain + rightGain;
    maxSum = Math.max(maxSum, priceThroughNode);

    return node.val + Math.max(leftGain, rightGain);  // FIX: only ONE branch
}`,
    debugSteps: [
      "Broken: negative branches corrupt the returned gain, and forking paths give impossible 'paths'",
      "Fixed: correctly clamps negatives and returns single-branch gain to parent",
    ],
  },
  timedMinutes: 35,
  timedPrompt: "Code the two-value DFS (gain vs global max) in 35 minutes. This is a genuinely hard problem.",
  masteryQuiz: [
    {
      category: "concept",
      question: "Why track TWO different values (return value vs global max)?",
      options: ["Unnecessary complexity", "Return value (one branch, for parent) differs from best path AT this node (both branches)", "Style", "Java requirement"],
      answer: 1,
    },
    {
      category: "technique",
      question: "Why clamp negative gains to 0?",
      options: ["Arbitrary", "Including a negative contribution always makes the path worse", "Required by problem", "Convention"],
      answer: 1,
    },
  ],
  takeaways: [
    "Two concepts: 'gain returned to parent' (one branch) vs 'best path through this node' (both branches, global max candidate).",
    "Clamp negative branch contributions to 0 (exclude them).",
    "O(n) time with single DFS pass tracking global max as side effect.",
  ],
  relatedPatterns: [
    "Diameter of Binary Tree (similar 'combine both branches for peak' pattern)",
  ],
};
