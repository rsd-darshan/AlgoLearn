import type { GrindProblemContent } from "../types";

export const binaryTreeLevelOrderTraversalGrind: GrindProblemContent = {
  slug: "binary-tree-level-order-traversal",
  pattern: "BFS",
  dataStructures: ["Binary Tree", "Queue", "BFS"],
  depth: "full",
  realWorldAnalogy: "Reading a family tree generation by generation: all grandparents first, then all parents, then all children. Use a queue to process one generation at a time.",
  analogy: "Return the level-by-level values of a binary tree (BFS traversal), grouped by level.",
  intuition: "Use a queue. Process one full level at a time by tracking queue size at start of each level.",
  whyTricky: ["Must separate levels - can't just do a simple BFS without tracking level boundaries.", "Track queue size BEFORE processing each level to know how many nodes belong to that level."],
  hiddenClues: ["levelSize = queue.size() captured BEFORE the for loop.", "Process exactly levelSize nodes, adding their children to queue for NEXT level."],
  constraints: ["0 ≤ nodes ≤ 2000"],
  examples: [
    {
      input: "root = [3,9,20,null,null,15,7]",
      output: "[[3],[9,20],[15,7]]",
      explanation: "Level 0: [3]. Level 1: [9,20]. Level 2: [15,7].",
    },
  ],
  edgeCases: ["Empty tree → []", "Single node → [[val]]"],
  interviewerFocus: ["Why capture queue size before the loop?", "BFS vs DFS for this problem?"],
  whyBruteFirst: "BFS with queue is the natural, optimal approach for level-order traversal.",
  approaches: [
    {
      level: "optimal",
      title: "Optimal — BFS with Level Tracking",
      intuition: "Queue holds current level's nodes. Capture size, process exactly that many, collecting children for next level.",
      whyBeginners: "Think of it like a checkout line: process everyone currently in line (this level), while new people (children) join the line for later processing.",
      theory: "O(n) time - visit every node once. O(n) space for queue (worst case, last level of complete tree).",
      logicSteps: [
        "If root null, return empty list",
        "Queue starts with root",
        "While queue not empty:",
        "  Capture levelSize = queue.size()",
        "  Process exactly levelSize nodes, add their children to queue",
        "  Add this level's values to result",
      ],
      code: `List<List<Integer>> levelOrder(TreeNode root) {
    List<List<Integer>> result = new ArrayList<>();
    if (root == null) return result;

    Queue<TreeNode> queue = new LinkedList<>();
    queue.offer(root);

    while (!queue.isEmpty()) {
        int levelSize = queue.size();  // Capture BEFORE processing
        List<Integer> currentLevel = new ArrayList<>();

        for (int i = 0; i < levelSize; i++) {
            TreeNode node = queue.poll();
            currentLevel.add(node.val);

            if (node.left != null) queue.offer(node.left);
            if (node.right != null) queue.offer(node.right);
        }

        result.add(currentLevel);
    }

    return result;
}`,
      codeAnnotations: [
        {
          line: "int levelSize = queue.size()",
          why: "Critical: capture count BEFORE adding children, so we know exactly how many belong to THIS level.",
        },
        {
          line: "for (int i = 0; i < levelSize; i++)",
          why: "Process exactly this many nodes - the current level, not the newly added children.",
        },
      ],
      dryRun: [
        {
          label: "root = [3,9,20,null,null,15,7]",
          lines: [
            "queue=[3]",
            "Level 0: levelSize=1, process 3, add 9,20 to queue. currentLevel=[3]",
            "queue=[9,20]",
            "Level 1: levelSize=2, process 9 (no children), process 20 (add 15,7). currentLevel=[9,20]",
            "queue=[15,7]",
            "Level 2: levelSize=2, process 15, process 7 (no children). currentLevel=[15,7]",
            "queue=[]",
            "result = [[3],[9,20],[15,7]] ✓",
          ],
        },
      ],
      timeComplexity: "O(n)",
      timeWhy: "Every node enqueued and dequeued exactly once.",
      spaceComplexity: "O(n)",
      spaceWhy: "Queue can hold up to n/2 nodes (last level of complete tree) plus result storage.",
      weaknesses: [],
      mistakes: [
        {
          bug: "Captured queue.size() inside the for loop condition",
          why: "Size changes as we add children, causing incorrect level boundaries.",
        },
        {
          bug: "Forgot to check null before adding children",
          why: "Would add null nodes to queue, causing NullPointerException later.",
        },
      ],
      quiz: {
        question: "Why capture levelSize BEFORE the for loop?",
        options: ["Style", "Queue size changes as children are added; need fixed count", "Performance", "Not necessary"],
        answer: 1,
      },
      pausePrompt: "Trace a tree with 4 levels, tracking the queue state after each level.",
    },
  ],
  visualSummary: "BFS with queue, level size captured before processing: O(n) time, O(n) space.",
  fixTheCode: {
    brokenCode: `List<List<Integer>> levelOrder(TreeNode root) {
    List<List<Integer>> result = new ArrayList<>();
    if (root == null) return result;

    Queue<TreeNode> queue = new LinkedList<>();
    queue.offer(root);

    while (!queue.isEmpty()) {
        List<Integer> currentLevel = new ArrayList<>();

        for (int i = 0; i < queue.size(); i++) {  // BUG: size() changes during loop!
            TreeNode node = queue.poll();
            currentLevel.add(node.val);
            if (node.left != null) queue.offer(node.left);
            if (node.right != null) queue.offer(node.right);
        }

        result.add(currentLevel);
    }

    return result;
}`,
    bugs: [
      "queue.size() is re-evaluated every iteration since it's in the loop condition.",
      "As children are added, size() grows, causing the loop to process more than one level's worth of nodes.",
    ],
    fixedCode: `List<List<Integer>> levelOrder(TreeNode root) {
    List<List<Integer>> result = new ArrayList<>();
    if (root == null) return result;

    Queue<TreeNode> queue = new LinkedList<>();
    queue.offer(root);

    while (!queue.isEmpty()) {
        int levelSize = queue.size();  // FIX: capture once, before loop
        List<Integer> currentLevel = new ArrayList<>();

        for (int i = 0; i < levelSize; i++) {
            TreeNode node = queue.poll();
            currentLevel.add(node.val);
            if (node.left != null) queue.offer(node.left);
            if (node.right != null) queue.offer(node.right);
        }

        result.add(currentLevel);
    }

    return result;
}`,
    debugSteps: [
      "Broken: mixes multiple levels into one 'level' since size grows during loop",
      "Fixed: captures fixed size before loop, correctly separates levels",
    ],
  },
  timedMinutes: 15,
  timedPrompt: "Code level order BFS in 15 minutes. Watch the levelSize capture timing.",
  masteryQuiz: [
    {
      category: "concept",
      question: "What data structure enables level-order traversal?",
      options: ["Stack", "Queue", "Array", "HashMap"],
      answer: 1,
    },
    {
      category: "technique",
      question: "Why capture levelSize before the inner loop?",
      options: ["Not necessary", "Queue size changes as children added during processing", "Faster code", "Style"],
      answer: 1,
    },
  ],
  takeaways: [
    "BFS with queue naturally processes level by level.",
    "Capture queue.size() BEFORE the inner loop to fix level boundaries.",
    "O(n) time, O(n) space.",
  ],
  relatedPatterns: [
    "Binary Tree Right Side View (similar BFS structure)",
    "Number of Islands (BFS pattern reuse)",
  ],
};
