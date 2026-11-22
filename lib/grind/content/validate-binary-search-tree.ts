import type { GrindProblemContent } from "../types";

export const validateBinarySearchTreeGrind: GrindProblemContent = {
  slug: "validate-binary-search-tree",
  pattern: "BST",
  dataStructures: ["Binary Search Tree", "Recursion"],
  depth: "full",
  realWorldAnalogy: "Checking a filing system where every folder must have all documents smaller than it to the left and larger to the right - not just immediate neighbors, but the ENTIRE left/right subtree must respect this within a valid range.",
  analogy: "Determine if a binary tree is a valid Binary Search Tree (BST).",
  intuition: "Each node must fall within a valid (min, max) range determined by its ancestors, not just compared to its immediate parent.",
  whyTricky: ["Common mistake: only comparing node to immediate children, missing the full-subtree constraint.", "Must track valid range that narrows as you go deeper (left tightens max, right tightens min)."],
  hiddenClues: ["Pass down (min, max) bounds.", "Left child: new max = current node's value.", "Right child: new min = current node's value."],
  constraints: ["1 ≤ nodes ≤ 10^4"],
  examples: [
    {
      input: "root = [5,1,4,null,null,3,6]",
      output: "false",
      explanation: "Node 4 is in right subtree of 5 but has a left child 3, which is fine locally, BUT 4's right child would need to be > 4 and < ancestor bounds. Actually here: 4 < 5, so 4 shouldn't be in right subtree at all!",
    },
    {
      input: "root = [2,1,3]",
      output: "true",
      explanation: "Valid BST.",
    },
  ],
  edgeCases: ["Single node → true", "Duplicate values → typically false (strict BST)"],
  interviewerFocus: ["Why not just check node vs immediate children?", "How do bounds propagate?"],
  whyBruteFirst: "Brute: in-order traversal, check if resulting array is sorted = O(n) space. Optimal: range-checking DFS = O(1) extra space (excluding recursion stack).",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — In-order Traversal Check",
      intuition: "In-order traversal of a valid BST produces a sorted sequence. Collect values, check if sorted.",
      whyBeginners: "BST property means in-order gives sorted output - so just check if that's true.",
      theory: "O(n) time, O(n) space for storing values.",
      logicSteps: ["In-order traversal, collect values", "Check if resulting list is strictly increasing"],
      code: `boolean isValidBST(TreeNode root) {
    List<Integer> values = new ArrayList<>();
    inorder(root, values);

    for (int i = 1; i < values.size(); i++) {
        if (values.get(i) <= values.get(i - 1)) return false;
    }
    return true;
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
      timeWhy: "Traverse once, check once.",
      spaceComplexity: "O(n)",
      spaceWhy: "Store all values.",
      weaknesses: ["Uses extra space to store entire traversal."],
      mistakes: [],
      quiz: {
        question: "In-order traversal of valid BST is?",
        options: ["Random", "Strictly increasing/sorted", "Decreasing", "Unpredictable"],
        answer: 1,
      },
    },
    {
      level: "optimal",
      title: "Optimal — Range Validation DFS",
      intuition: "Each node must be within (min, max) bounds inherited from ancestors. Left subtree tightens max; right subtree tightens min.",
      whyBeginners: "Every node has an allowed range based on its position in the tree. Going left narrows the upper bound; going right narrows the lower bound.",
      theory: "O(n) time, O(1) extra space (excluding recursion stack) - no need to store all values.",
      logicSteps: [
        "Start with range (-infinity, +infinity)",
        "If node.val not in (min, max), return false",
        "Recurse left with (min, node.val)",
        "Recurse right with (node.val, max)",
      ],
      code: `boolean isValidBST(TreeNode root) {
    return validate(root, null, null);
}

private boolean validate(TreeNode node, Integer min, Integer max) {
    if (node == null) return true;

    if ((min != null && node.val <= min) || (max != null && node.val >= max)) {
        return false;
    }

    return validate(node.left, min, node.val) && validate(node.right, node.val, max);
}`,
      codeAnnotations: [
        {
          line: "if ((min != null && node.val <= min) || (max != null && node.val >= max))",
          why: "Node must be strictly greater than min and strictly less than max.",
        },
        {
          line: "validate(node.left, min, node.val)",
          why: "Left subtree: same min, but max becomes current node's value.",
        },
        {
          line: "validate(node.right, node.val, max)",
          why: "Right subtree: min becomes current node's value, same max.",
        },
      ],
      dryRun: [
        {
          label: "root = [5,1,4,null,null,3,6]",
          lines: [
            "validate(5, null, null): 5 in (-inf,+inf) OK",
            "  validate(1, null, 5): 1 in (-inf,5) OK (leaf)",
            "  validate(4, 5, null): 4 <= 5 → violates min bound! return false",
            "Result: false ✓ (4 must be > 5 to be in right subtree, but it's not)",
          ],
        },
      ],
      timeComplexity: "O(n)",
      timeWhy: "Visit each node once.",
      spaceComplexity: "O(h)",
      spaceWhy: "Recursion stack only, no extra array storage.",
      weaknesses: [],
      mistakes: [
        {
          bug: "Only compared node to immediate parent, not full ancestor range",
          why: "Misses violations from grandparent or higher ancestors.",
        },
        {
          bug: "Used <= / >= instead of strict < / > in bounds check (for valid case)",
          why: "BST typically requires strict inequality (no duplicates).",
        },
      ],
      quiz: {
        question: "Why can't we just compare node to its immediate parent?",
        options: ["We can", "Violations can come from grandparent-level constraints", "Not needed", "Parent check is sufficient"],
        answer: 1,
      },
      pausePrompt: "Trace why [5,4,6,null,null,3,7] is invalid despite each parent-child pair looking fine.",
    },
  ],
  visualSummary: "Brute: in-order + sorted check O(n) space. Optimal: range validation O(h) space.",
  fixTheCode: {
    brokenCode: `boolean isValidBST(TreeNode root) {
    return validate(root);
}

private boolean validate(TreeNode node) {
    if (node == null) return true;
    // BUG: only checks immediate children, not full range!
    if (node.left != null && node.left.val >= node.val) return false;
    if (node.right != null && node.right.val <= node.val) return false;
    return validate(node.left) && validate(node.right);
}`,
    bugs: [
      "Only compares node to immediate children, missing ancestor-level constraints.",
      "Tree like [5,1,4,null,null,3,6] would incorrectly pass since 4>1 and 6>4 pairwise, but 4 should never be in 5's right subtree.",
    ],
    fixedCode: `boolean isValidBST(TreeNode root) {
    return validate(root, null, null);
}

private boolean validate(TreeNode node, Integer min, Integer max) {
    if (node == null) return true;
    if ((min != null && node.val <= min) || (max != null && node.val >= max)) {
        return false;
    }
    // FIX: propagate correct bounds
    return validate(node.left, min, node.val) && validate(node.right, node.val, max);
}`,
    debugSteps: [
      "Broken: [5,1,4,null,null,3,6] incorrectly validates as true",
      "Fixed: correctly identifies 4 violates the min=5 bound inherited from root",
    ],
  },
  timedMinutes: 20,
  timedPrompt: "Code range-validation BST check in 20 minutes.",
  masteryQuiz: [
    {
      category: "concept",
      question: "Why isn't parent-child comparison enough?",
      options: ["It is enough", "Constraints can come from any ancestor, not just parent", "Not related", "Only matters for large trees"],
      answer: 1,
    },
    {
      category: "technique",
      question: "Going left, what bound tightens?",
      options: ["min", "max", "both", "neither"],
      answer: 1,
    },
  ],
  takeaways: [
    "Each node must respect a (min, max) range from ALL ancestors, not just parent.",
    "Left subtree: max tightens to current value.",
    "Right subtree: min tightens to current value.",
    "O(n) time, O(h) space.",
  ],
  relatedPatterns: [
    "Kth Smallest Element in a BST (in-order traversal)",
    "Lowest Common Ancestor of BST (BST property)",
  ],
};
