import type { GrindProblemContent } from "../types";

export const maximumDepthOfBinaryTreeGrind: GrindProblemContent = {
  slug: "maximum-depth-of-binary-tree",
  pattern: "DFS",
  dataStructures: ["Binary Tree", "Recursion"],
  depth: "full",
  realWorldAnalogy: "A family tree: how many generations deep does it go? Count from root to the furthest descendant.",
  analogy: "Find the maximum depth (number of nodes from root to farthest leaf) of a binary tree.",
  intuition: "Depth of a node = 1 + max(depth of left subtree, depth of right subtree). Base case: null has depth 0.",
  whyTricky: ["Simple recursive formula but easy to forget the +1.", "Empty tree has depth 0, not 1."],
  hiddenClues: ["depth(node) = 1 + max(depth(left), depth(right))", "depth(null) = 0"],
  constraints: ["0 ≤ nodes ≤ 10^4"],
  examples: [
    {
      input: "root = [3,9,20,null,null,15,7]",
      output: "3",
      explanation: "Path 3→20→15 (or 3→20→7) has 3 nodes.",
    },
  ],
  edgeCases: ["Empty tree → 0", "Single node → 1", "Skewed tree → n"],
  interviewerFocus: ["Recursive formula?", "Iterative BFS alternative?"],
  whyBruteFirst: "Recursive DFS is the natural and optimal approach here.",
  approaches: [
    {
      level: "optimal",
      title: "Optimal — Recursive DFS",
      intuition: "Depth = 1 + max(left depth, right depth). Null has depth 0.",
      whyBeginners: "Ask each subtree its depth, take the bigger one, add 1 for current node.",
      theory: "O(n) time - visit every node once.",
      logicSteps: [
        "Base case: null returns 0",
        "Recursively get left depth and right depth",
        "Return 1 + max(left, right)",
      ],
      code: `int maxDepth(TreeNode root) {
    if (root == null) return 0;

    int leftDepth = maxDepth(root.left);
    int rightDepth = maxDepth(root.right);

    return 1 + Math.max(leftDepth, rightDepth);
}`,
      codeAnnotations: [
        {
          line: "if (root == null) return 0",
          why: "Empty subtree contributes 0 depth.",
        },
        {
          line: "return 1 + Math.max(leftDepth, rightDepth)",
          why: "Current node adds 1 to the deeper subtree.",
        },
      ],
      dryRun: [
        {
          label: "root = [3,9,20,null,null,15,7]",
          lines: [
            "maxDepth(3): left=maxDepth(9), right=maxDepth(20)",
            "  maxDepth(9): left=0, right=0 → return 1",
            "  maxDepth(20): left=maxDepth(15), right=maxDepth(7)",
            "    maxDepth(15): return 1",
            "    maxDepth(7): return 1",
            "  maxDepth(20) = 1 + max(1,1) = 2",
            "maxDepth(3) = 1 + max(1,2) = 3 ✓",
          ],
        },
      ],
      timeComplexity: "O(n)",
      timeWhy: "Visit every node once.",
      spaceComplexity: "O(h)",
      spaceWhy: "Recursion stack proportional to height.",
      weaknesses: [],
      mistakes: [
        {
          bug: "Forgot the +1 for current node",
          why: "Would undercount depth by 1.",
        },
        {
          bug: "Returned 1 for null instead of 0",
          why: "Would overcount depth.",
        },
      ],
      quiz: {
        question: "Depth of null node?",
        options: ["1", "0", "-1", "undefined"],
        answer: 1,
      },
    },
  ],
  visualSummary: "Recursive DFS: O(n) time, O(h) space.",
  fixTheCode: {
    brokenCode: `int maxDepth(TreeNode root) {
    if (root == null) return 1;  // BUG: should be 0

    int leftDepth = maxDepth(root.left);
    int rightDepth = maxDepth(root.right);

    return Math.max(leftDepth, rightDepth);  // BUG: missing +1
}`,
    bugs: [
      "Null returns 1 instead of 0.",
      "Missing +1 for current node.",
    ],
    fixedCode: `int maxDepth(TreeNode root) {
    if (root == null) return 0;  // FIX

    int leftDepth = maxDepth(root.left);
    int rightDepth = maxDepth(root.right);

    return 1 + Math.max(leftDepth, rightDepth);  // FIX: +1
}`,
    debugSteps: [
      "Broken: single node tree returns 0 instead of 1",
      "Fixed: correctly returns 1 for single node",
    ],
  },
  timedMinutes: 10,
  timedPrompt: "Code max depth recursion in 10 minutes.",
  masteryQuiz: [
    {
      category: "concept",
      question: "Formula for depth?",
      options: ["max(left, right)", "1 + max(left, right)", "left + right", "1 + left + right"],
      answer: 1,
    },
  ],
  takeaways: [
    "depth(node) = 1 + max(depth(left), depth(right))",
    "depth(null) = 0",
    "O(n) time, O(h) space.",
  ],
  relatedPatterns: [
    "Balanced Binary Tree (uses depth)",
    "Diameter of Binary Tree (uses depth)",
  ],
};
