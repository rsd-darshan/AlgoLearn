import type { GrindProblemContent } from "../types";

export const kthSmallestElementInABSTGrind: GrindProblemContent = {
  slug: "kth-smallest-element-in-a-bst",
  pattern: "Inorder",
  dataStructures: ["Binary Search Tree", "Inorder Traversal"],
  depth: "full",
  realWorldAnalogy: "A filing cabinet organized so reading left-to-right gives sorted order. To find the kth smallest document, just read in that sorted order and stop at position k.",
  analogy: "Find the kth smallest value in a Binary Search Tree.",
  intuition: "In-order traversal of a BST visits nodes in sorted order. Count nodes visited; stop at the kth one.",
  whyTricky: ["Must know in-order gives sorted order for BSTs specifically.", "Can optimize with early termination instead of collecting all values."],
  hiddenClues: ["In-order: left, node, right - visits in ascending order for BST.", "Track count during traversal, return early when count==k."],
  constraints: ["1 ≤ k ≤ nodes ≤ 10^4"],
  examples: [
    {
      input: "root = [3,1,4,null,2], k = 1",
      output: "1",
      explanation: "In-order: 1,2,3,4. 1st smallest is 1.",
    },
  ],
  edgeCases: ["k equals total nodes → largest value", "k=1 → smallest value"],
  interviewerFocus: ["Why in-order gives sorted order?", "How to optimize with early termination?"],
  whyBruteFirst: "Brute: collect all values via in-order, return kth. Optimal: early termination during traversal, avoiding full collection.",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — Collect All, Then Index",
      intuition: "In-order traversal, collect all values into a list, return the (k-1)th index.",
      whyBeginners: "Simple: get the sorted list, then just look up the kth position.",
      theory: "O(n) time, O(n) space to store all values.",
      logicSteps: ["In-order traversal, collect into list", "Return list.get(k-1)"],
      code: `int kthSmallest(TreeNode root, int k) {
    List<Integer> values = new ArrayList<>();
    inorder(root, values);
    return values.get(k - 1);
}

private void inorder(TreeNode node, List<Integer> values) {
    if (node == null) return;
    inorder(node.left, values);
    values.add(node.val);
    inorder(node.right, values);
}`,
      codeAnnotations: [],
      dryRun: [],
      timeComplexity: "O(n)",
      timeWhy: "Visit every node regardless of k.",
      spaceComplexity: "O(n)",
      spaceWhy: "Store all values even if k is small.",
      weaknesses: ["Wasteful if k is small and tree is large - visits nodes unnecessarily."],
      mistakes: [],
      quiz: {
        question: "Can we stop early if k is small?",
        options: ["No", "Yes, with early termination during traversal", "Maybe", "Unlikely"],
        answer: 1,
      },
    },
    {
      level: "optimal",
      title: "Optimal — In-order with Early Termination",
      intuition: "Traverse in-order, but stop as soon as we've visited k nodes - no need to continue.",
      whyBeginners: "Count as you go; the moment you hit the kth item, you're done, no need to keep exploring.",
      theory: "O(h + k) time in best case - can be much better than O(n) if k is small.",
      logicSteps: [
        "In-order traversal using iterative approach with explicit stack",
        "Count nodes visited",
        "Return as soon as count reaches k",
      ],
      code: `int kthSmallest(TreeNode root, int k) {
    Stack<TreeNode> stack = new Stack<>();
    TreeNode curr = root;

    while (curr != null || !stack.isEmpty()) {
        // Go as far left as possible
        while (curr != null) {
            stack.push(curr);
            curr = curr.left;
        }

        curr = stack.pop();
        k--;
        if (k == 0) return curr.val;  // Found kth smallest

        curr = curr.right;
    }

    return -1;  // Shouldn't reach here if k is valid
}`,
      codeAnnotations: [
        {
          line: "while (curr != null) { stack.push(curr); curr = curr.left; }",
          why: "Go as far left as possible (smallest values first).",
        },
        {
          line: "k--; if (k == 0) return curr.val",
          why: "Count down; stop immediately when we've found the kth element.",
        },
      ],
      dryRun: [
        {
          label: "root = [3,1,4,null,2], k = 3",
          lines: [
            "Push 3, push 1. curr=null (1 has no left)",
            "Pop 1, k=2 (not 0 yet). curr=1.right=2",
            "Push 2. curr=2.left=null",
            "Pop 2, k=1 (not 0 yet). curr=2.right=null",
            "Stack has [3]. Pop 3, k=0! Return 3 ✓",
          ],
        },
      ],
      timeComplexity: "O(h + k)",
      timeWhy: "In best case, stop early after finding kth element without visiting entire tree.",
      spaceComplexity: "O(h)",
      spaceWhy: "Stack holds path down to current position, at most tree height.",
      weaknesses: ["Iterative in-order with explicit stack is less intuitive than recursive."],
      mistakes: [
        {
          bug: "Used recursive approach without early termination",
          why: "Loses the efficiency benefit; visits all nodes regardless of k.",
        },
      ],
      quiz: {
        question: "Why iterative with stack instead of recursive?",
        options: ["Style", "Enables early termination without extra flags/global state", "Required", "Faster always"],
        answer: 1,
      },
    },
  ],
  visualSummary: "Brute: full in-order O(n) space. Optimal: iterative in-order with early stop O(h) space.",
  fixTheCode: {
    brokenCode: `int kthSmallest(TreeNode root, int k) {
    Stack<TreeNode> stack = new Stack<>();
    TreeNode curr = root;

    while (curr != null || !stack.isEmpty()) {
        while (curr != null) {
            stack.push(curr);
            curr = curr.left;
        }

        curr = stack.pop();
        if (k == 1) return curr.val;  // BUG: never decrements k!
        curr = curr.right;
    }

    return -1;
}`,
    bugs: [
      "Never decrements k, so it only works correctly when k starts at 1.",
    ],
    fixedCode: `int kthSmallest(TreeNode root, int k) {
    Stack<TreeNode> stack = new Stack<>();
    TreeNode curr = root;

    while (curr != null || !stack.isEmpty()) {
        while (curr != null) {
            stack.push(curr);
            curr = curr.left;
        }

        curr = stack.pop();
        k--;  // FIX: decrement each time we visit a node
        if (k == 0) return curr.val;
        curr = curr.right;
    }

    return -1;
}`,
    debugSteps: [
      "Broken: k=3 would incorrectly return the FIRST node instead of the third",
      "Fixed: correctly counts down and returns at the right position",
    ],
  },
  timedMinutes: 20,
  timedPrompt: "Code in-order with early termination in 20 minutes.",
  masteryQuiz: [
    {
      category: "concept",
      question: "In-order traversal of BST visits nodes in?",
      options: ["Random order", "Ascending sorted order", "Descending order", "Level order"],
      answer: 1,
    },
    {
      category: "optimization",
      question: "Why is iterative approach better here?",
      options: ["Always faster", "Enables early termination when kth found", "Uses less memory always", "Simpler code"],
      answer: 1,
    },
  ],
  takeaways: [
    "In-order traversal of BST gives sorted order.",
    "Iterative approach with stack enables early termination.",
    "O(h+k) time in best case vs O(n) always.",
  ],
  relatedPatterns: [
    "Validate Binary Search Tree (BST property)",
  ],
};
