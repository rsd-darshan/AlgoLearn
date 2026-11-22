import type { GrindProblemContent } from "../types";

export const invertBinaryTreeGrind: GrindProblemContent = {
  slug: "invert-binary-tree",
  pattern: "DFS/BFS",
  dataStructures: ["Binary Tree", "Recursion"],
  depth: "full",
  realWorldAnalogy: "A family tree where every person's left and right child swap places. Do this for every person in the tree - mirror the whole structure.",
  analogy: "Invert a binary tree: swap left and right children at every node.",
  intuition: "For each node, swap its left and right children. Recursively invert both subtrees.",
  whyTricky: ["Easy to forget: must swap AND recurse into both new positions.", "Order of operations doesn't matter much here (swap then recurse, or recurse then swap)."],
  hiddenClues: ["Swap left/right at current node.", "Recursively invert what is now left (was right) and vice versa."],
  constraints: ["0 ≤ nodes ≤ 100"],
  examples: [
    {
      input: "root = [4,2,7,1,3,6,9]",
      output: "[4,7,2,9,6,3,1]",
      explanation: "Mirror image of original tree.",
    },
  ],
  edgeCases: ["Empty tree", "Single node", "Only left children (skewed)"],
  interviewerFocus: ["Recursive vs iterative (BFS)?", "Base case?"],
  whyBruteFirst: "Not really a brute/optimal split - recursive DFS is natural and optimal.",
  approaches: [
    {
      level: "optimal",
      title: "Optimal — Recursive DFS",
      intuition: "Swap children at current node. Recursively invert left and right subtrees.",
      whyBeginners: "Think of it as: swap now, then let recursion handle the rest of the tree the same way.",
      theory: "O(n) time - visit every node once. O(h) space for recursion stack.",
      logicSteps: [
        "Base case: if node is null, return null",
        "Swap left and right children",
        "Recursively invert left subtree",
        "Recursively invert right subtree",
        "Return node",
      ],
      code: `TreeNode invertTree(TreeNode root) {
    if (root == null) return null;

    // Swap children
    TreeNode temp = root.left;
    root.left = root.right;
    root.right = temp;

    // Recursively invert subtrees
    invertTree(root.left);
    invertTree(root.right);

    return root;
}`,
      codeAnnotations: [
        {
          line: "if (root == null) return null",
          why: "Base case: nothing to invert.",
        },
        {
          line: "TreeNode temp = root.left; root.left = root.right; root.right = temp",
          why: "Standard swap using temp variable.",
        },
        {
          line: "invertTree(root.left); invertTree(root.right)",
          why: "Recurse into (now swapped) children.",
        },
      ],
      dryRun: [
        {
          label: "root = [4,2,7,1,3,6,9]",
          lines: [
            "invertTree(4): swap children (2,7) → (7,2)",
            "  invertTree(7): swap children (6,9) → (9,6)",
            "    invertTree(9): leaf, no children to swap",
            "    invertTree(6): leaf, no children to swap",
            "  invertTree(2): swap children (1,3) → (3,1)",
            "    invertTree(3): leaf",
            "    invertTree(1): leaf",
            "Result: [4,7,2,9,6,3,1] ✓",
          ],
        },
      ],
      timeComplexity: "O(n)",
      timeWhy: "Visit every node exactly once.",
      spaceComplexity: "O(h)",
      spaceWhy: "Recursion stack depth = tree height.",
      weaknesses: ["Recursion stack space for very deep trees."],
      mistakes: [
        {
          bug: "Forgot to recurse after swapping",
          why: "Only swaps top level, doesn't invert subtrees.",
        },
        {
          bug: "Recursed on original left/right before swap",
          why: "Should recurse on the NEW positions after swap.",
        },
      ],
      quiz: {
        question: "What happens if you forget the base case?",
        options: ["Nothing", "Infinite recursion/StackOverflow on null", "Wrong swap", "Slower runtime"],
        answer: 1,
      },
      pausePrompt: "Trace through inverting a 3-level tree by hand.",
    },
  ],
  visualSummary: "Recursive swap at every node: O(n) time, O(h) space.",
  fixTheCode: {
    brokenCode: `TreeNode invertTree(TreeNode root) {
    if (root == null) return null;

    invertTree(root.left);   // BUG: Recursing before swap uses old children
    invertTree(root.right);

    TreeNode temp = root.left;
    root.left = root.right;
    root.right = temp;

    return root;
}`,
    bugs: [
      "Actually this works fine too! Order doesn't strictly matter since we recurse on both sides regardless.",
      "But a REAL bug: what if we forget one of the recursive calls?",
    ],
    fixedCode: `TreeNode invertTree(TreeNode root) {
    if (root == null) return null;

    TreeNode temp = root.left;
    root.left = root.right;
    root.right = temp;

    invertTree(root.left);
    invertTree(root.right);  // FIX: Must invert BOTH subtrees

    return root;
}`,
    debugSteps: [
      "Missing one recursive call leaves half the tree un-inverted",
      "Fixed: both subtrees properly recursed",
    ],
  },
  timedMinutes: 10,
  timedPrompt: "Code the recursive inversion in 10 minutes.",
  masteryQuiz: [
    {
      category: "concept",
      question: "What does inverting a tree mean?",
      options: ["Reverse values", "Swap left/right children at every node", "Sort the tree", "Remove leaves"],
      answer: 1,
    },
    {
      category: "complexity",
      question: "Time complexity?",
      options: ["O(log n)", "O(n)", "O(n²)", "O(h)"],
      answer: 1,
    },
  ],
  takeaways: [
    "Swap children at every node.",
    "Recurse into both new positions.",
    "O(n) time, O(h) space.",
  ],
  relatedPatterns: [
    "Same Tree (tree comparison)",
    "Maximum Depth of Binary Tree (basic DFS)",
  ],
};
