import type { GrindProblemContent } from "../types";

export const sameTreeGrind: GrindProblemContent = {
  slug: "same-tree",
  pattern: "DFS",
  dataStructures: ["Binary Tree", "Recursion"],
  depth: "full",
  realWorldAnalogy: "Comparing two family trees to see if they're identical - same people in same positions. Check root values match, then recursively check both left sides match and both right sides match.",
  analogy: "Check if two binary trees are structurally identical with the same node values.",
  intuition: "Both null → same. One null, one not → different. Values differ → different. Otherwise, recursively check left and right subtrees.",
  whyTricky: ["Must check both null case first before accessing .val.", "Structure AND values both matter."],
  hiddenClues: ["Base cases: both null (true), one null (false).", "Check val match, then recurse left && recurse right."],
  constraints: ["0 ≤ nodes ≤ 100"],
  examples: [
    {
      input: "p = [1,2,3], q = [1,2,3]",
      output: "true",
      explanation: "Identical structure and values.",
    },
    {
      input: "p = [1,2], q = [1,null,2]",
      output: "false",
      explanation: "Same values but different structure (left vs right child).",
    },
  ],
  edgeCases: ["Both empty → true", "Different sizes → false"],
  interviewerFocus: ["Base cases?", "What makes trees 'same'?"],
  whyBruteFirst: "Recursive DFS comparison is the natural, optimal approach.",
  approaches: [
    {
      level: "optimal",
      title: "Optimal — Recursive Comparison",
      intuition: "Check null cases first. Then compare values. Then recursively compare left and right subtrees.",
      whyBeginners: "Like comparing two boxes: if both empty, same. If one empty, different. Otherwise check what's inside matches, then check both compartments.",
      theory: "O(n) time - visit min(size of p, size of q) nodes before short-circuiting on mismatch, O(n) worst case.",
      logicSteps: [
        "If both null, return true",
        "If one null (other not), return false",
        "If values differ, return false",
        "Return isSameTree(left) && isSameTree(right)",
      ],
      code: `boolean isSameTree(TreeNode p, TreeNode q) {
    if (p == null && q == null) return true;
    if (p == null || q == null) return false;
    if (p.val != q.val) return false;

    return isSameTree(p.left, q.left) && isSameTree(p.right, q.right);
}`,
      codeAnnotations: [
        {
          line: "if (p == null && q == null) return true",
          why: "Both empty subtrees are trivially the same.",
        },
        {
          line: "if (p == null || q == null) return false",
          why: "One empty, one not - different structure.",
        },
        {
          line: "if (p.val != q.val) return false",
          why: "Values must match at this position.",
        },
        {
          line: "return isSameTree(p.left, q.left) && isSameTree(p.right, q.right)",
          why: "Both subtrees must also match; && short-circuits on first false.",
        },
      ],
      dryRun: [
        {
          label: "p = [1,2], q = [1,null,2]",
          lines: [
            "isSameTree(1, 1): both not null, values match (1==1)",
            "  Check left: isSameTree(2, null)",
            "    p=2 not null, q=null → return false",
            "  Since left check is false, && short-circuits",
            "isSameTree returns false ✓",
          ],
        },
      ],
      timeComplexity: "O(n)",
      timeWhy: "Visit each node once in worst case (identical trees).",
      spaceComplexity: "O(h)",
      spaceWhy: "Recursion stack depth = height of tree.",
      weaknesses: [],
      mistakes: [
        {
          bug: "Checked p.val != q.val before checking null",
          why: "NullPointerException if p or q is null.",
        },
        {
          bug: "Used || instead of && for combining left/right checks",
          why: "|| would return true if EITHER matches, but we need BOTH.",
        },
      ],
      quiz: {
        question: "Why check null cases first?",
        options: ["Style", "Avoid NullPointerException on .val access", "Performance", "Required by Java"],
        answer: 1,
      },
    },
  ],
  visualSummary: "Recursive DFS comparison: O(n) time, O(h) space.",
  fixTheCode: {
    brokenCode: `boolean isSameTree(TreeNode p, TreeNode q) {
    if (p.val != q.val) return false;  // BUG: NPE if either is null!
    if (p == null && q == null) return true;
    if (p == null || q == null) return false;

    return isSameTree(p.left, q.left) && isSameTree(p.right, q.right);
}`,
    bugs: [
      "Checks p.val before checking if p or q is null.",
      "Throws NullPointerException on any null node.",
    ],
    fixedCode: `boolean isSameTree(TreeNode p, TreeNode q) {
    if (p == null && q == null) return true;  // FIX: null checks first
    if (p == null || q == null) return false;
    if (p.val != q.val) return false;

    return isSameTree(p.left, q.left) && isSameTree(p.right, q.right);
}`,
    debugSteps: [
      "Broken: crashes with NPE on any tree containing null nodes",
      "Fixed: safely checks nulls before accessing values",
    ],
  },
  timedMinutes: 10,
  timedPrompt: "Code same tree comparison in 10 minutes.",
  masteryQuiz: [
    {
      category: "concept",
      question: "Order of checks matters because?",
      options: ["Style preference", "Must avoid null pointer exceptions", "Faster runtime", "Convention"],
      answer: 1,
    },
    {
      category: "logic",
      question: "Why && not || for combining left/right?",
      options: ["Arbitrary choice", "Both subtrees must match, not just one", "Performance", "Syntax requirement"],
      answer: 1,
    },
  ],
  takeaways: [
    "Check null cases before accessing node values.",
    "Both structure and values must match.",
    "Use && to require both subtrees match.",
  ],
  relatedPatterns: [
    "Subtree of Another Tree (uses same-tree as helper)",
    "Invert Binary Tree (similar recursive structure)",
  ],
};
