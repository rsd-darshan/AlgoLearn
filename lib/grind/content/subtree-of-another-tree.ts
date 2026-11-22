import type { GrindProblemContent } from "../types";

export const subtreeOfAnotherTreeGrind: GrindProblemContent = {
  slug: "subtree-of-another-tree",
  pattern: "DFS",
  dataStructures: ["Binary Tree", "Recursion"],
  depth: "full",
  realWorldAnalogy: "Looking for a smaller family tree pattern within a larger one - check every possible starting point in the big tree to see if it matches the smaller pattern exactly.",
  analogy: "Check if a tree contains a subtree that exactly matches another given tree.",
  intuition: "For every node in the main tree, check if the subtree rooted there is identical to the target tree (reuse Same Tree logic).",
  whyTricky: ["Must check EVERY node as potential root of matching subtree.", "Combines tree traversal with tree comparison."],
  hiddenClues: ["Reuse isSameTree() as a helper.", "Try matching at current node; if fail, recurse into left and right."],
  constraints: ["1 ≤ nodes in both trees ≤ 2000"],
  examples: [
    {
      input: "root = [3,4,5,1,2], subRoot = [4,1,2]",
      output: "true",
      explanation: "Subtree rooted at node 4 matches subRoot exactly.",
    },
  ],
  edgeCases: ["subRoot larger than root → false", "Empty subRoot → true (empty matches everywhere, though usually root != null)"],
  interviewerFocus: ["Why reuse Same Tree?", "Time complexity analysis?"],
  whyBruteFirst: "Checking every node with full tree comparison IS essentially the optimal approach here (no significantly better algorithm without hashing).",
  approaches: [
    {
      level: "brute",
      title: "Approach — Check Every Node",
      intuition: "For each node in root, check if subtree starting there equals subRoot exactly.",
      whyBeginners: "Try every possible starting point in the big tree; at each, do a full comparison.",
      theory: "O(n*m): n nodes in root, each comparison up to O(m) for subRoot size.",
      logicSteps: [
        "If root is null, return false (subRoot can't be found)",
        "Check if current root matches subRoot (using isSameTree)",
        "If match, return true",
        "Otherwise recurse into root.left and root.right",
      ],
      code: `boolean isSubtree(TreeNode root, TreeNode subRoot) {
    if (root == null) return false;

    if (isSameTree(root, subRoot)) return true;

    return isSubtree(root.left, subRoot) || isSubtree(root.right, subRoot);
}

private boolean isSameTree(TreeNode p, TreeNode q) {
    if (p == null && q == null) return true;
    if (p == null || q == null) return false;
    if (p.val != q.val) return false;
    return isSameTree(p.left, q.left) && isSameTree(p.right, q.right);
}`,
      codeAnnotations: [
        {
          line: "if (isSameTree(root, subRoot)) return true",
          why: "Check if THIS node starts a matching subtree.",
        },
        {
          line: "return isSubtree(root.left, subRoot) || isSubtree(root.right, subRoot)",
          why: "If not matched here, try left subtree OR right subtree.",
        },
      ],
      dryRun: [
        {
          label: "root = [3,4,5,1,2], subRoot = [4,1,2]",
          lines: [
            "isSubtree(3, [4,1,2]): isSameTree(3,4)? val 3≠4, false",
            "  Try left: isSubtree(4, [4,1,2])",
            "    isSameTree(4,4)? val match, check children",
            "      left: isSameTree(1,1) → true",
            "      right: isSameTree(2,2) → true",
            "    isSameTree returns true!",
            "  isSubtree(4,...) returns true",
            "isSubtree(3,...) returns true ✓",
          ],
        },
      ],
      timeComplexity: "O(n*m)",
      timeWhy: "For each of n nodes in root, isSameTree can take up to O(m) time.",
      spaceComplexity: "O(h)",
      spaceWhy: "Recursion stack depth.",
      weaknesses: ["Can be slow for large trees with many partial matches."],
      mistakes: [
        {
          bug: "Used && instead of || for left/right search",
          why: "We only need to find it in EITHER subtree, not both.",
        },
      ],
      quiz: {
        question: "Why || (not &&) for searching left/right?",
        options: ["Style", "Subtree could be in either branch, not necessarily both", "Faster", "Convention"],
        answer: 1,
      },
    },
  ],
  visualSummary: "Check every node as potential match root: O(n*m) time, O(h) space.",
  fixTheCode: {
    brokenCode: `boolean isSubtree(TreeNode root, TreeNode subRoot) {
    if (root == null) return false;

    if (isSameTree(root, subRoot)) return true;

    return isSubtree(root.left, subRoot) && isSubtree(root.right, subRoot);  // BUG: should be ||
}`,
    bugs: [
      "Uses && requiring match in BOTH left and right subtrees.",
      "Should use || since match can be in either subtree.",
    ],
    fixedCode: `boolean isSubtree(TreeNode root, TreeNode subRoot) {
    if (root == null) return false;

    if (isSameTree(root, subRoot)) return true;

    return isSubtree(root.left, subRoot) || isSubtree(root.right, subRoot);  // FIX
}`,
    debugSteps: [
      "Broken: only returns true if subtree exists in BOTH branches (nearly always false)",
      "Fixed: correctly returns true if subtree found in EITHER branch",
    ],
  },
  timedMinutes: 20,
  timedPrompt: "Code subtree check in 20 minutes, reusing Same Tree logic.",
  masteryQuiz: [
    {
      category: "concept",
      question: "This problem reuses which pattern?",
      options: ["Binary search", "Same Tree comparison", "Sliding window", "Two pointers"],
      answer: 1,
    },
    {
      category: "complexity",
      question: "Time complexity?",
      options: ["O(n)", "O(n log n)", "O(n*m)", "O(n²)"],
      answer: 2,
    },
  ],
  takeaways: [
    "Reuse Same Tree as a building block.",
    "Try matching at every node; use || to search both branches.",
    "O(n*m) time in worst case.",
  ],
  relatedPatterns: [
    "Same Tree (core comparison logic)",
  ],
};
