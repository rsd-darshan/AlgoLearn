import type { GrindProblemContent } from "../types";

export const constructBinaryTreeFromPreorderAndInorderTraversalGrind: GrindProblemContent = {
  slug: "construct-binary-tree-from-preorder-and-inorder-traversal",
  pattern: "Tree Build",
  dataStructures: ["Binary Tree", "HashMap", "Recursion"],
  depth: "full",
  realWorldAnalogy: "Given a construction order list (preorder: root first) and a floor plan (inorder: left-to-right layout), rebuild the exact building structure. Preorder tells you WHO is the root; inorder tells you WHERE the split between left/right happens.",
  analogy: "Given preorder and inorder traversal arrays of a binary tree, reconstruct the original tree.",
  intuition: "Preorder's first element is always the root. Find that value in inorder - everything left of it is the left subtree, everything right is the right subtree. Recurse.",
  whyTricky: ["Must carefully partition both arrays as you recurse.", "Naive search in inorder for root position is O(n), making total O(n²) unless you use a HashMap."],
  hiddenClues: ["preorder[0] is always the current subtree's root.", "Find root's index in inorder to split into left/right parts.", "HashMap for O(1) index lookup avoids repeated scanning."],
  constraints: ["1 ≤ nodes ≤ 3000", "All values unique"],
  examples: [
    {
      input: "preorder = [3,9,20,15,7], inorder = [9,3,15,20,7]",
      output: "[3,9,20,null,null,15,7]",
      explanation: "Root=3 (first in preorder). In inorder, 9 is left of 3, [15,20,7] is right.",
    },
  ],
  edgeCases: ["Single node", "Left-skewed or right-skewed tree"],
  interviewerFocus: ["Why HashMap for inorder indices?", "How do preorder segments align with inorder splits?"],
  whyBruteFirst: "Brute: linear search for root in inorder each time = O(n²). Optimal: HashMap for O(1) lookup = O(n).",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — Linear Search for Root",
      intuition: "For each recursive call, search inorder array linearly to find root's position.",
      whyBeginners: "Simple: just scan to find where the root value is in inorder each time.",
      theory: "O(n²): n recursive calls, each doing O(n) search.",
      logicSteps: ["Take preorder[0] as root", "Linearly search inorder for root's index", "Recursively build left and right subtrees using array slices"],
      code: `int preorderIndex = 0;

TreeNode buildTree(int[] preorder, int[] inorder) {
    preorderIndex = 0;
    return build(preorder, inorder, 0, inorder.length - 1);
}

private TreeNode build(int[] preorder, int[] inorder, int left, int right) {
    if (left > right) return null;

    int rootVal = preorder[preorderIndex++];
    TreeNode root = new TreeNode(rootVal);

    // Linear search for root in inorder
    int mid = left;
    for (int i = left; i <= right; i++) {
        if (inorder[i] == rootVal) {
            mid = i;
            break;
        }
    }

    root.left = build(preorder, inorder, left, mid - 1);
    root.right = build(preorder, inorder, mid + 1, right);

    return root;
}`,
      codeAnnotations: [
        {
          line: "int rootVal = preorder[preorderIndex++]",
          why: "Preorder gives root first, always in sequence.",
        },
        {
          line: "for (int i = left; i <= right; i++) if (inorder[i] == rootVal)",
          why: "Linear search to find split point - inefficient.",
        },
      ],
      dryRun: [],
      timeComplexity: "O(n²)",
      timeWhy: "n recursive calls, each with O(n) linear search.",
      spaceComplexity: "O(n)",
      spaceWhy: "Recursion stack, no extra map.",
      weaknesses: ["Redundant searching - can be eliminated with a HashMap."],
      mistakes: [],
      quiz: {
        question: "Can we avoid the O(n) search per call?",
        options: ["No", "Yes, precompute HashMap of value→index", "Maybe", "Unlikely"],
        answer: 1,
      },
    },
    {
      level: "optimal",
      title: "Optimal — HashMap for O(1) Index Lookup",
      intuition: "Precompute a HashMap mapping inorder values to their indices. Look up root position in O(1) instead of scanning.",
      whyBeginners: "Instead of searching every time, make a lookup table once at the start.",
      theory: "O(n): each node processed once, O(1) lookup per node.",
      logicSteps: [
        "Build HashMap: inorder value → index",
        "Track preorder index (global/instance variable)",
        "Root = preorder[preorderIndex++]",
        "Look up root's inorder index via HashMap",
        "Recursively build left (before that index) then right (after)",
      ],
      code: `int preorderIndex = 0;
Map<Integer, Integer> inorderIndexMap = new HashMap<>();

TreeNode buildTree(int[] preorder, int[] inorder) {
    preorderIndex = 0;
    for (int i = 0; i < inorder.length; i++) {
        inorderIndexMap.put(inorder[i], i);
    }
    return build(preorder, 0, inorder.length - 1);
}

private TreeNode build(int[] preorder, int left, int right) {
    if (left > right) return null;

    int rootVal = preorder[preorderIndex++];
    TreeNode root = new TreeNode(rootVal);

    int mid = inorderIndexMap.get(rootVal);  // O(1) lookup!

    // IMPORTANT: build left BEFORE right (preorder index depends on order)
    root.left = build(preorder, left, mid - 1);
    root.right = build(preorder, mid + 1, right);

    return root;
}`,
      codeAnnotations: [
        {
          line: "inorderIndexMap.put(inorder[i], i)",
          why: "Precompute value→index for O(1) lookups.",
        },
        {
          line: "int mid = inorderIndexMap.get(rootVal)",
          why: "Instant lookup instead of linear search.",
        },
        {
          line: "root.left = build(...) BEFORE root.right = build(...)",
          why: "Preorder consumes values left-subtree-first; order of calls matters!",
        },
      ],
      dryRun: [
        {
          label: "preorder=[3,9,20,15,7], inorder=[9,3,15,20,7]",
          lines: [
            "map: {9:0, 3:1, 15:2, 20:3, 7:4}",
            "build(0,4): rootVal=preorder[0]=3, preorderIndex→1",
            "  mid=map.get(3)=1",
            "  root.left = build(0,0): rootVal=preorder[1]=9, preorderIndex→2",
            "    mid=map.get(9)=0, build(0,-1)=null, build(1,0)=null → leaf 9",
            "  root.right = build(2,4): rootVal=preorder[2]=20, preorderIndex→3",
            "    mid=map.get(20)=3",
            "    left=build(2,2): rootVal=preorder[3]=15 → leaf 15",
            "    right=build(4,4): rootVal=preorder[4]=7 → leaf 7",
            "Tree: 3(9, 20(15,7)) ✓",
          ],
        },
      ],
      timeComplexity: "O(n)",
      timeWhy: "HashMap build O(n), then O(1) lookup per node during O(n) tree construction.",
      spaceComplexity: "O(n)",
      spaceWhy: "HashMap storage plus recursion stack.",
      weaknesses: ["Uses global/instance state (preorderIndex) which can be less clean, but is standard for this problem."],
      mistakes: [
        {
          bug: "Built right subtree before left",
          why: "Preorder index advances in a specific order (root, then entire left subtree, then entire right subtree) - building right first would consume wrong preorder values.",
        },
        {
          bug: "Forgot to increment preorderIndex",
          why: "Would reuse the same root value repeatedly.",
        },
      ],
      quiz: {
        question: "Why must we build left subtree before right?",
        options: ["Style choice", "Preorder index advances in root-left-right order; consuming out of order breaks alignment", "Faster", "Doesn't matter"],
        answer: 1,
      },
      pausePrompt: "Trace through preorder=[1,2,3], inorder=[2,1,3] step by step.",
    },
  ],
  visualSummary: "Brute: linear search O(n²). Optimal: HashMap lookup O(n).",
  fixTheCode: {
    brokenCode: `private TreeNode build(int[] preorder, int left, int right) {
    if (left > right) return null;

    int rootVal = preorder[preorderIndex++];
    TreeNode root = new TreeNode(rootVal);
    int mid = inorderIndexMap.get(rootVal);

    // BUG: right built before left!
    root.right = build(preorder, mid + 1, right);
    root.left = build(preorder, left, mid - 1);

    return root;
}`,
    bugs: [
      "Builds right subtree before left subtree.",
      "Preorder index increments in root→left→right order; building right first consumes preorder values meant for the left subtree.",
    ],
    fixedCode: `private TreeNode build(int[] preorder, int left, int right) {
    if (left > right) return null;

    int rootVal = preorder[preorderIndex++];
    TreeNode root = new TreeNode(rootVal);
    int mid = inorderIndexMap.get(rootVal);

    // FIX: left before right, matching preorder's root-left-right structure
    root.left = build(preorder, left, mid - 1);
    root.right = build(preorder, mid + 1, right);

    return root;
}`,
    debugSteps: [
      "Broken: tree structure is scrambled, wrong values assigned to wrong positions",
      "Fixed: correctly matches preorder's traversal order",
    ],
  },
  timedMinutes: 30,
  timedPrompt: "Code tree construction with HashMap optimization in 30 minutes.",
  masteryQuiz: [
    {
      category: "concept",
      question: "Preorder's first element represents?",
      options: ["Leftmost leaf", "Current subtree's root", "Rightmost leaf", "Random node"],
      answer: 1,
    },
    {
      category: "technique",
      question: "Why must left be built before right?",
      options: ["Style", "Preorder index order requires it", "Faster", "No real reason"],
      answer: 1,
    },
  ],
  takeaways: [
    "Preorder[0] is always the current root.",
    "Inorder position of root splits left/right subtrees.",
    "HashMap enables O(1) lookup instead of O(n) search.",
    "Build left subtree BEFORE right (preorder index order matters).",
  ],
  relatedPatterns: [
    "Validate Binary Search Tree (tree structure understanding)",
    "Serialize and Deserialize Binary Tree (tree reconstruction)",
  ],
};
