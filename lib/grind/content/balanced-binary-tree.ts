import type { GrindProblemContent } from "../types";

export const balancedBinaryTreeGrind: GrindProblemContent = {
  slug: "balanced-binary-tree",
  pattern: "DFS",
  dataStructures: ["Binary Tree", "Recursion"],
  depth: "full",
  realWorldAnalogy: "A balanced tree is like a well-organized bookshelf where no side is much taller than the other, at every level. Check every node: are its two sides within 1 height of each other?",
  analogy: "Check if a binary tree is height-balanced: every node's left/right subtree heights differ by at most 1.",
  intuition: "Compute height while checking balance at every node. If any subtree is unbalanced, propagate failure up immediately (don't waste time).",
  whyTricky: ["Naive approach recalculates height repeatedly = O(n²).", "Must check balance at EVERY node, not just root.", "Efficient solution combines height calculation with balance check."],
  hiddenClues: ["Return -1 as sentinel value to signal 'unbalanced' and short-circuit.", "|leftHeight - rightHeight| <= 1 at every node."],
  constraints: ["0 ≤ nodes ≤ 5000"],
  examples: [
    {
      input: "root = [3,9,20,null,null,15,7]",
      output: "true",
      explanation: "Every subtree balanced.",
    },
    {
      input: "root = [1,2,2,3,3,null,null,4,4]",
      output: "false",
      explanation: "Left subtree too deep compared to right.",
    },
  ],
  edgeCases: ["Empty tree → true", "Single node → true"],
  interviewerFocus: ["How avoid O(n²)?", "Early termination strategy?"],
  whyBruteFirst: "Brute: for each node, compute height of both subtrees separately = O(n²). Optimal: combine height+balance check, short-circuit on imbalance = O(n).",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — Recompute Height at Each Node",
      intuition: "For each node, calculate height of left and right, check difference. Recurse into children.",
      whyBeginners: "Direct translation: at every node, measure both sides and compare.",
      theory: "O(n²): height() is O(n), called at every node.",
      logicSteps: ["For each node: compute height(left), height(right)", "Check |diff| <= 1", "Recurse into left and right"],
      code: `boolean isBalanced(TreeNode root) {
    if (root == null) return true;

    int leftHeight = height(root.left);
    int rightHeight = height(root.right);

    if (Math.abs(leftHeight - rightHeight) > 1) return false;

    return isBalanced(root.left) && isBalanced(root.right);
}

private int height(TreeNode node) {
    if (node == null) return 0;
    return 1 + Math.max(height(node.left), height(node.right));
}`,
      codeAnnotations: [],
      dryRun: [],
      timeComplexity: "O(n²)",
      timeWhy: "height() called at every node, each O(n) in worst case.",
      spaceComplexity: "O(h)",
      spaceWhy: "Recursion stack.",
      weaknesses: ["Very slow for skewed trees."],
      mistakes: [],
      quiz: {
        question: "Why O(n²) worst case?",
        options: ["Two recursive calls", "height() recomputed at every node", "Both correct", "Neither"],
        answer: 2,
      },
    },
    {
      level: "optimal",
      title: "Optimal — Single Pass with Early Termination",
      intuition: "Compute height and check balance in ONE pass. Use -1 as sentinel to signal imbalance and stop early.",
      whyBeginners: "While measuring height (which we need anyway), also check if it's unbalanced. If so, immediately bail out with a signal.",
      theory: "O(n): each node visited once, early termination on imbalance.",
      logicSteps: [
        "Recursive function returns height, or -1 if unbalanced",
        "If left or right returns -1, propagate -1 immediately",
        "If |leftHeight - rightHeight| > 1, return -1",
        "Otherwise return 1 + max(leftHeight, rightHeight)",
      ],
      code: `boolean isBalanced(TreeNode root) {
    return checkHeight(root) != -1;
}

private int checkHeight(TreeNode node) {
    if (node == null) return 0;

    int leftHeight = checkHeight(node.left);
    if (leftHeight == -1) return -1;  // Already unbalanced, short-circuit

    int rightHeight = checkHeight(node.right);
    if (rightHeight == -1) return -1;  // Already unbalanced, short-circuit

    if (Math.abs(leftHeight - rightHeight) > 1) return -1;

    return 1 + Math.max(leftHeight, rightHeight);
}`,
      codeAnnotations: [
        {
          line: "if (leftHeight == -1) return -1",
          why: "Short-circuit: don't bother checking right if left already failed.",
        },
        {
          line: "if (Math.abs(leftHeight - rightHeight) > 1) return -1",
          why: "-1 signals 'unbalanced' up the call stack.",
        },
      ],
      dryRun: [
        {
          label: "root = [1,2,2,3,3,null,null,4,4]",
          lines: [
            "checkHeight(4): leaf, return 1 (two of these)",
            "checkHeight(3) [left branch]: leftHeight=1, rightHeight=1, diff=0, return 2",
            "checkHeight(3) [right branch, no children]: return 1",
            "checkHeight(2) [left]: leftHeight=2, rightHeight=1, diff=1, OK, return 3",
            "checkHeight(2) [right, no children]: return 1",
            "checkHeight(1): leftHeight=3, rightHeight=1, diff=2 > 1 → return -1",
            "isBalanced: checkHeight(1) == -1 → return false ✓",
          ],
        },
      ],
      timeComplexity: "O(n)",
      timeWhy: "Each node visited once; early termination saves work but worst case still O(n).",
      spaceComplexity: "O(h)",
      spaceWhy: "Recursion stack.",
      weaknesses: [],
      mistakes: [
        {
          bug: "Didn't check for -1 before using height value",
          why: "Would incorrectly calculate height using a 'poisoned' -1 value.",
        },
      ],
      quiz: {
        question: "Why use -1 as sentinel?",
        options: ["Arbitrary", "Height is always >= 0, so -1 unambiguously signals failure", "Convention", "Required by Java"],
        answer: 1,
      },
    },
  ],
  visualSummary: "Brute: recompute height O(n²). Optimal: single-pass with -1 sentinel O(n).",
  fixTheCode: {
    brokenCode: `private int checkHeight(TreeNode node) {
    if (node == null) return 0;

    int leftHeight = checkHeight(node.left);
    int rightHeight = checkHeight(node.right);  // BUG: doesn't check leftHeight first!

    if (Math.abs(leftHeight - rightHeight) > 1) return -1;

    return 1 + Math.max(leftHeight, rightHeight);
}`,
    bugs: [
      "Doesn't short-circuit on left failure before computing right.",
      "Still O(n) but does unnecessary work; more importantly if leftHeight is -1, the comparison and max() below are computed with garbage value.",
    ],
    fixedCode: `private int checkHeight(TreeNode node) {
    if (node == null) return 0;

    int leftHeight = checkHeight(node.left);
    if (leftHeight == -1) return -1;  // FIX: check immediately

    int rightHeight = checkHeight(node.right);
    if (rightHeight == -1) return -1;  // FIX: check immediately

    if (Math.abs(leftHeight - rightHeight) > 1) return -1;

    return 1 + Math.max(leftHeight, rightHeight);
}`,
    debugSteps: [
      "Broken: uses -1 in arithmetic, produces wrong height/balance results",
      "Fixed: propagates -1 signal cleanly without corrupting calculations",
    ],
  },
  timedMinutes: 20,
  timedPrompt: "Code the single-pass balanced check in 20 minutes.",
  masteryQuiz: [
    {
      category: "concept",
      question: "Balanced means?",
      options: ["All leaves same depth", "Every node's subtrees differ in height by at most 1", "Perfect binary tree", "Sorted tree"],
      answer: 1,
    },
    {
      category: "optimization",
      question: "Why does -1 sentinel help?",
      options: ["Style", "Allows early termination, avoiding wasted work", "Required by algorithm", "Makes code shorter"],
      answer: 1,
    },
  ],
  takeaways: [
    "Combine height calculation with balance check in one pass.",
    "Use -1 as sentinel to signal imbalance up the recursion.",
    "Short-circuit as soon as imbalance detected.",
  ],
  relatedPatterns: [
    "Maximum Depth of Binary Tree (height calculation)",
    "Diameter of Binary Tree (similar single-pass technique)",
  ],
};
