import type { GrindProblemContent } from "../types";

export const countGoodNodesInBinaryTreeGrind: GrindProblemContent = {
  slug: "count-good-nodes-in-binary-tree",
  pattern: "DFS",
  dataStructures: ["Binary Tree", "Recursion"],
  depth: "full",
  realWorldAnalogy: "A 'good' employee is one whose salary is at least as high as everyone above them in the org chart. Track the highest salary seen on the path from root as you go down.",
  analogy: "Count nodes where the node's value is >= all values on the path from root to that node.",
  intuition: "DFS, tracking the maximum value seen so far on the current path. A node is 'good' if its value >= that max.",
  whyTricky: ["Must track max along the PATH (not globally), which changes per branch.", "Root is always good (no ancestors to compare against)."],
  hiddenClues: ["Pass maxSoFar as parameter to recursive calls.", "If node.val >= maxSoFar, count it and update maxSoFar for children."],
  constraints: ["1 ≤ nodes ≤ 10^5"],
  examples: [
    {
      input: "root = [3,1,4,3,null,1,5]",
      output: "4",
      explanation: "Good nodes: 3(root), 4, 5, 3(right child of root, since 3>=3). Total 4.",
    },
  ],
  edgeCases: ["Single node → 1 (root always good)", "Strictly decreasing → 1 (only root)"],
  interviewerFocus: ["How pass max down the recursion?", "Why is root always good?"],
  whyBruteFirst: "DFS with path max tracking is the natural, optimal approach.",
  approaches: [
    {
      level: "optimal",
      title: "Optimal — DFS with Path Maximum",
      intuition: "Pass the maximum value seen so far down the recursion. Compare current node to that max.",
      whyBeginners: "Carry a 'best so far' value as you walk down the tree; if you beat or match it, you're good, and you become the new best for your children.",
      theory: "O(n) time - visit every node once.",
      logicSteps: [
        "DFS with parameter maxSoFar (initially root's value or -infinity)",
        "If node.val >= maxSoFar, increment count",
        "Recurse into children with updated max = max(maxSoFar, node.val)",
      ],
      code: `int goodNodes(TreeNode root) {
    return countGood(root, root.val);
}

private int countGood(TreeNode node, int maxSoFar) {
    if (node == null) return 0;

    int count = 0;
    if (node.val >= maxSoFar) {
        count = 1;
        maxSoFar = node.val;
    }

    count += countGood(node.left, maxSoFar);
    count += countGood(node.right, maxSoFar);

    return count;
}`,
      codeAnnotations: [
        {
          line: "return countGood(root, root.val)",
          why: "Initialize maxSoFar with root's own value (root is always good).",
        },
        {
          line: "if (node.val >= maxSoFar) { count = 1; maxSoFar = node.val; }",
          why: "Node is good; update max for its subtree.",
        },
      ],
      dryRun: [
        {
          label: "root = [3,1,4,3,null,1,5]",
          lines: [
            "countGood(3, maxSoFar=3): 3>=3, count=1, maxSoFar=3",
            "  countGood(1, 3): 1>=3? NO, count=0",
            "    countGood(3, 3): 3>=3, count=1 (leaf)",
            "  countGood(4, 3): 4>=3, count=1, maxSoFar=4",
            "    countGood(1, 4): 1>=4? NO, count=0",
            "    countGood(5, 4): 5>=4, count=1 (leaf)",
            "Total: 1(root) + 0+1(left subtree) + 1+0+1(right subtree) = 4 ✓",
          ],
        },
      ],
      timeComplexity: "O(n)",
      timeWhy: "Visit each node once.",
      spaceComplexity: "O(h)",
      spaceWhy: "Recursion stack.",
      weaknesses: [],
      mistakes: [
        {
          bug: "Used > instead of >= for comparison",
          why: "Problem specifies 'greater than or equal to' - equal values count as good too.",
        },
        {
          bug: "Didn't update maxSoFar when node is good",
          why: "Children need the correct running max, which includes current node if it's the new max.",
        },
      ],
      quiz: {
        question: "Why >= instead of >?",
        options: ["Arbitrary", "Problem defines good as val >= all ancestors, equal counts", "Faster", "Convention"],
        answer: 1,
      },
    },
  ],
  visualSummary: "DFS carrying path maximum: O(n) time, O(h) space.",
  fixTheCode: {
    brokenCode: `private int countGood(TreeNode node, int maxSoFar) {
    if (node == null) return 0;

    int count = 0;
    if (node.val > maxSoFar) {  // BUG: should be >=
        count = 1;
    }
    // BUG: maxSoFar not updated even when node.val > maxSoFar in some paths

    count += countGood(node.left, Math.max(maxSoFar, node.val));
    count += countGood(node.right, Math.max(maxSoFar, node.val));

    return count;
}`,
    bugs: [
      "Uses > instead of >=, missing nodes equal to the max.",
    ],
    fixedCode: `private int countGood(TreeNode node, int maxSoFar) {
    if (node == null) return 0;

    int count = 0;
    if (node.val >= maxSoFar) {  // FIX: >=
        count = 1;
    }

    int newMax = Math.max(maxSoFar, node.val);
    count += countGood(node.left, newMax);
    count += countGood(node.right, newMax);

    return count;
}`,
    debugSteps: [
      "Broken: tree with duplicate max values undercounts good nodes",
      "Fixed: correctly counts nodes equal to running max",
    ],
  },
  timedMinutes: 15,
  timedPrompt: "Code good nodes counting in 15 minutes.",
  masteryQuiz: [
    {
      category: "concept",
      question: "A node is good if?",
      options: ["It's a leaf", "Its value >= all ancestor values", "It's the root", "It has two children"],
      answer: 1,
    },
  ],
  takeaways: [
    "Pass running max down the recursion as a parameter.",
    "Use >= for comparison (equal values count as good).",
    "O(n) time, O(h) space.",
  ],
  relatedPatterns: [
    "Maximum Depth of Binary Tree (similar DFS structure)",
  ],
};
