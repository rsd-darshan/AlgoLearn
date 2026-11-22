import type { GrindProblemContent } from "../types";

export const diameterOfBinaryTreeGrind: GrindProblemContent = {
  slug: "diameter-of-binary-tree",
  pattern: "DFS",
  dataStructures: ["Binary Tree", "Recursion"],
  depth: "full",
  realWorldAnalogy: "The longest path between any two leaves in a family tree, which might not pass through the root. Like measuring the widest point of a river, not just at the start.",
  analogy: "Find the length (number of edges) of the longest path between any two nodes in a tree.",
  intuition: "At each node, the longest path THROUGH it = left depth + right depth. Track the max across all nodes while computing depths.",
  whyTricky: ["Diameter might not pass through root!", "Must check every node as potential 'peak' of the path.", "Combine depth calculation with diameter tracking in one pass."],
  hiddenClues: ["diameter at node = leftDepth + rightDepth (edges, not nodes).", "Use a global/instance variable to track max diameter while computing depths."],
  constraints: ["1 ≤ nodes ≤ 10^4"],
  examples: [
    {
      input: "root = [1,2,3,4,5]",
      output: "3",
      explanation: "Longest path: 4→2→1→3 or 5→2→1→3, length 3 edges.",
    },
  ],
  edgeCases: ["Single node → 0", "Two nodes → 1"],
  interviewerFocus: ["Why track diameter separately from depth?", "Why might diameter not pass through root?"],
  whyBruteFirst: "Brute: for every node, compute depth of left and right separately = O(n²). Optimal: combine in single DFS pass = O(n).",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — Recompute Depth at Each Node",
      intuition: "For every node, calculate left depth and right depth separately (each a full recursive call).",
      whyBeginners: "Simple but redundant: recalculates depth from scratch at every node.",
      theory: "O(n²): for each of n nodes, depth calculation is O(n).",
      logicSteps: [
        "For each node, compute depth(left) + depth(right)",
        "Track maximum across all nodes",
        "Recursively check all nodes",
      ],
      code: `int diameterOfBinaryTree(TreeNode root) {
    if (root == null) return 0;

    int throughRoot = depth(root.left) + depth(root.right);
    int leftDiameter = diameterOfBinaryTree(root.left);
    int rightDiameter = diameterOfBinaryTree(root.right);

    return Math.max(throughRoot, Math.max(leftDiameter, rightDiameter));
}

private int depth(TreeNode node) {
    if (node == null) return 0;
    return 1 + Math.max(depth(node.left), depth(node.right));
}`,
      codeAnnotations: [
        {
          line: "int throughRoot = depth(root.left) + depth(root.right)",
          why: "Longest path through current node.",
        },
      ],
      dryRun: [],
      timeComplexity: "O(n²)",
      timeWhy: "depth() is O(n), called at every node.",
      spaceComplexity: "O(h)",
      spaceWhy: "Recursion stack.",
      weaknesses: ["Redundant depth recalculation."],
      mistakes: [],
      quiz: {
        question: "Why is this O(n²)?",
        options: ["Two recursive calls", "depth() recomputed at every node", "Both", "Neither"],
        answer: 1,
      },
    },
    {
      level: "optimal",
      title: "Optimal — Single Pass DFS",
      intuition: "Compute depth and update global diameter in the SAME recursive call. No redundant work.",
      whyBeginners: "While calculating depth (which we need anyway), also check: does this node give a longer path than what we've seen?",
      theory: "O(n): single traversal, depth computed once per node.",
      logicSteps: [
        "Recursive function returns depth AND updates max diameter as side effect",
        "At each node: leftDepth + rightDepth is candidate diameter",
        "Update global max, return 1 + max(leftDepth, rightDepth) as depth",
      ],
      code: `int maxDiameter = 0;

int diameterOfBinaryTree(TreeNode root) {
    depth(root);
    return maxDiameter;
}

private int depth(TreeNode node) {
    if (node == null) return 0;

    int leftDepth = depth(node.left);
    int rightDepth = depth(node.right);

    // Update diameter using this node as the "peak"
    maxDiameter = Math.max(maxDiameter, leftDepth + rightDepth);

    return 1 + Math.max(leftDepth, rightDepth);
}`,
      codeAnnotations: [
        {
          line: "maxDiameter = Math.max(maxDiameter, leftDepth + rightDepth)",
          why: "Check if path through THIS node is the longest so far.",
        },
        {
          line: "return 1 + Math.max(leftDepth, rightDepth)",
          why: "Still need to return depth for parent's calculation.",
        },
      ],
      dryRun: [
        {
          label: "root = [1,2,3,4,5]",
          lines: [
            "depth(4): leaf, leftDepth=0, rightDepth=0, maxDiameter=max(0,0)=0, return 1",
            "depth(5): leaf, same, return 1",
            "depth(2): leftDepth=1(from 4), rightDepth=1(from 5)",
            "  maxDiameter = max(0, 1+1) = 2",
            "  return 1 + max(1,1) = 2",
            "depth(3): leaf, return 1",
            "depth(1): leftDepth=2(from 2), rightDepth=1(from 3)",
            "  maxDiameter = max(2, 2+1) = 3",
            "  return 1 + max(2,1) = 3",
            "Final maxDiameter = 3 ✓",
          ],
        },
      ],
      timeComplexity: "O(n)",
      timeWhy: "Single pass, each node visited once.",
      spaceComplexity: "O(h)",
      spaceWhy: "Recursion stack.",
      weaknesses: ["Uses instance/global variable, less pure functional style."],
      mistakes: [
        {
          bug: "Updated maxDiameter with depth instead of leftDepth+rightDepth",
          why: "Diameter is the SUM of both subtree depths, not just one.",
        },
        {
          bug: "Returned leftDepth+rightDepth instead of 1+max(left,right)",
          why: "Parent needs DEPTH (for its own diameter calc), not diameter.",
        },
      ],
      quiz: {
        question: "Diameter at a node =?",
        options: ["max(left,right)", "left + right (both depths)", "1 + left + right", "left * right"],
        answer: 1,
      },
      pausePrompt: "Trace a tree where diameter does NOT pass through root.",
    },
  ],
  visualSummary: "Brute: recompute depth O(n²). Optimal: single-pass combining depth+diameter O(n).",
  fixTheCode: {
    brokenCode: `int maxDiameter = 0;

int diameterOfBinaryTree(TreeNode root) {
    depth(root);
    return maxDiameter;
}

private int depth(TreeNode node) {
    if (node == null) return 0;
    int leftDepth = depth(node.left);
    int rightDepth = depth(node.right);
    int currentDepth = 1 + Math.max(leftDepth, rightDepth);
    maxDiameter = Math.max(maxDiameter, currentDepth);  // BUG: wrong formula!
    return currentDepth;
}`,
    bugs: [
      "Updates maxDiameter with currentDepth instead of leftDepth+rightDepth.",
      "Diameter is edges in path THROUGH node = sum of both subtree depths, not just node's own depth.",
    ],
    fixedCode: `int maxDiameter = 0;

int diameterOfBinaryTree(TreeNode root) {
    depth(root);
    return maxDiameter;
}

private int depth(TreeNode node) {
    if (node == null) return 0;
    int leftDepth = depth(node.left);
    int rightDepth = depth(node.right);
    maxDiameter = Math.max(maxDiameter, leftDepth + rightDepth);  // FIX
    return 1 + Math.max(leftDepth, rightDepth);
}`,
    debugSteps: [
      "Broken: for balanced tree, undercounts diameter significantly",
      "Fixed: correctly sums both subtree depths for diameter",
    ],
  },
  timedMinutes: 20,
  timedPrompt: "Code single-pass diameter calculation in 20 minutes.",
  masteryQuiz: [
    {
      category: "concept",
      question: "Diameter might not pass through root because?",
      options: ["Never true", "Longest path could be entirely within one subtree", "Root is always excluded", "Always passes through root"],
      answer: 1,
    },
    {
      category: "technique",
      question: "Why combine depth and diameter in one function?",
      options: ["Style", "Avoids O(n²) redundant depth recalculation", "Required", "Uses less memory"],
      answer: 1,
    },
  ],
  takeaways: [
    "Diameter at node = leftDepth + rightDepth (not max, but SUM).",
    "Track max diameter while computing depth in single pass.",
    "O(n) time by avoiding redundant depth calculations.",
  ],
  relatedPatterns: [
    "Maximum Depth of Binary Tree (depth calculation)",
    "Binary Tree Maximum Path Sum (similar 'path through node' pattern)",
  ],
};
