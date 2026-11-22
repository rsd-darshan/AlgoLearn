import type { GrindProblemContent } from "../types";

export const binaryTreeRightSideViewGrind: GrindProblemContent = {
  slug: "binary-tree-right-side-view",
  pattern: "BFS/DFS",
  dataStructures: ["Binary Tree", "Queue", "BFS"],
  depth: "full",
  realWorldAnalogy: "Standing to the right of a family tree and taking a photo - you only see the rightmost person at each generation level.",
  analogy: "Return the values visible when viewing a binary tree from the right side (rightmost node at each level).",
  intuition: "BFS level by level. At each level, the LAST node processed (rightmost) is what's visible.",
  whyTricky: ["Easy to confuse with just taking right children - must consider entire level, not just right subtree path.", "A left child can be the rightmost visible node if there's no right sibling at that level."],
  hiddenClues: ["Level-order traversal, take last node's value from each level.", "Alternative: DFS right-first, track first node seen at each depth."],
  constraints: ["0 ≤ nodes ≤ 100"],
  examples: [
    {
      input: "root = [1,2,3,null,5,null,4]",
      output: "[1,3,4]",
      explanation: "Level 0: 1. Level 1: rightmost is 3. Level 2: rightmost is 4 (even though 4 is a left child of 3).",
    },
  ],
  edgeCases: ["Empty tree → []", "Only left children path (skewed) → all values visible"],
  interviewerFocus: ["BFS vs DFS approach?", "Why last node in level = rightmost visible?"],
  whyBruteFirst: "BFS level tracking is the natural, optimal approach.",
  approaches: [
    {
      level: "optimal",
      title: "Optimal — BFS, Take Last Node Per Level",
      intuition: "Level-order traversal. For each level, the last node processed is the rightmost visible.",
      whyBeginners: "Walk through each row left to right; whoever you see last in that row is the rightmost.",
      theory: "O(n) time - visit every node once via BFS.",
      logicSteps: [
        "BFS with queue, level by level",
        "For each level, track the LAST node's value",
        "Add that value to result",
      ],
      code: `List<Integer> rightSideView(TreeNode root) {
    List<Integer> result = new ArrayList<>();
    if (root == null) return result;

    Queue<TreeNode> queue = new LinkedList<>();
    queue.offer(root);

    while (!queue.isEmpty()) {
        int levelSize = queue.size();

        for (int i = 0; i < levelSize; i++) {
            TreeNode node = queue.poll();

            // If this is the LAST node in the level, it's visible from right
            if (i == levelSize - 1) {
                result.add(node.val);
            }

            if (node.left != null) queue.offer(node.left);
            if (node.right != null) queue.offer(node.right);
        }
    }

    return result;
}`,
      codeAnnotations: [
        {
          line: "if (i == levelSize - 1)",
          why: "Last node processed in this level = rightmost visible node.",
        },
      ],
      dryRun: [
        {
          label: "root = [1,2,3,null,5,null,4]",
          lines: [
            "Level 0: queue=[1], i=0 is last → result=[1]",
            "  Add children: 2, 3. queue=[2,3]",
            "Level 1: levelSize=2",
            "  i=0: node=2, not last, add child 5. queue=[3,5]",
            "  i=1: node=3, IS last → result=[1,3]",
            "  Add child 4 (3's right child). queue=[5,4]",
            "Level 2: levelSize=2",
            "  i=0: node=5, not last",
            "  i=1: node=4, IS last → result=[1,3,4]",
            "result = [1,3,4] ✓ (4 is visible even though it's 3's child, not directly under 1's right path)",
          ],
        },
      ],
      timeComplexity: "O(n)",
      timeWhy: "BFS visits every node once.",
      spaceComplexity: "O(n)",
      spaceWhy: "Queue can hold up to n/2 nodes at widest level.",
      weaknesses: [],
      mistakes: [
        {
          bug: "Only followed right children, ignoring left subtree paths",
          why: "Misses cases where left subtree's node is the rightmost visible at that level.",
        },
      ],
      quiz: {
        question: "Why can't we just always take root.right?",
        options: ["We can", "A level's rightmost node might come from a left-child path", "Right is always correct", "No reason"],
        answer: 1,
      },
      pausePrompt: "Trace [1,2,3,4] (all left-leaning after 2). What's the right side view?",
    },
  ],
  visualSummary: "BFS level order, capture last node per level: O(n) time, O(n) space.",
  fixTheCode: {
    brokenCode: `List<Integer> rightSideView(TreeNode root) {
    List<Integer> result = new ArrayList<>();
    if (root == null) return result;

    // BUG: Only follows right children, ignores left subtree!
    TreeNode curr = root;
    while (curr != null) {
        result.add(curr.val);
        curr = curr.right;
    }

    return result;
}`,
    bugs: [
      "Only follows the rightmost path (root.right.right...), missing nodes visible from left subtrees.",
      "Fails when right subtree is shorter than left subtree.",
    ],
    fixedCode: `List<Integer> rightSideView(TreeNode root) {
    List<Integer> result = new ArrayList<>();
    if (root == null) return result;

    Queue<TreeNode> queue = new LinkedList<>();
    queue.offer(root);

    while (!queue.isEmpty()) {
        int levelSize = queue.size();
        for (int i = 0; i < levelSize; i++) {
            TreeNode node = queue.poll();
            if (i == levelSize - 1) {
                result.add(node.val);  // FIX: last node per level, considers all paths
            }
            if (node.left != null) queue.offer(node.left);
            if (node.right != null) queue.offer(node.right);
        }
    }

    return result;
}`,
    debugSteps: [
      "Broken: [1,2,3,4] with 4 as left child of 2 - misses seeing 4 if right path is shorter",
      "Fixed: correctly uses BFS to find true rightmost node at each level",
    ],
  },
  timedMinutes: 20,
  timedPrompt: "Code BFS right-side view in 20 minutes.",
  masteryQuiz: [
    {
      category: "concept",
      question: "Why not just follow root.right repeatedly?",
      options: ["Would work fine", "Left subtree might have deeper/rightmost visible nodes", "Slower", "Not related"],
      answer: 1,
    },
  ],
  takeaways: [
    "BFS level by level; last node in each level is rightmost visible.",
    "Don't confuse with simply following right children path.",
    "O(n) time, O(n) space.",
  ],
  relatedPatterns: [
    "Binary Tree Level Order Traversal (same BFS structure)",
  ],
};
