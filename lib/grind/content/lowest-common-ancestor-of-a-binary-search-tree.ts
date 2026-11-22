import type { GrindProblemContent } from "../types";

export const lowestCommonAncestorOfABinarySearchTreeGrind: GrindProblemContent = {
  slug: "lowest-common-ancestor-of-a-binary-search-tree",
  pattern: "BST",
  dataStructures: ["Binary Search Tree", "Recursion"],
  depth: "full",
  realWorldAnalogy: "Finding the closest common boss of two employees in an org chart, using the fact that the chart is organized by employee ID (BST property) to navigate directly instead of searching everywhere.",
  analogy: "Find the lowest common ancestor (LCA) of two nodes in a Binary Search Tree.",
  intuition: "Use BST property: if both p and q are smaller than root, LCA is in left subtree. If both larger, LCA is in right subtree. Otherwise, root IS the LCA (split point).",
  whyTricky: ["Don't need general tree LCA algorithm - BST property gives a much simpler O(h) solution.", "The 'split point' where paths diverge is the answer."],
  hiddenClues: ["Compare p.val and q.val to root.val.", "Both smaller → go left. Both larger → go right. Otherwise, root is LCA."],
  constraints: ["2 ≤ nodes ≤ 10^5", "All values unique", "p and q both exist in tree"],
  examples: [
    {
      input: "root = [6,2,8,0,4,7,9,null,null,3,5], p = 2, q = 8",
      output: "6",
      explanation: "2 and 8 split at root 6, so 6 is LCA.",
    },
    {
      input: "root = [6,2,8,0,4,7,9,null,null,3,5], p = 2, q = 4",
      output: "2",
      explanation: "4 is in subtree of 2, so 2 is LCA.",
    },
  ],
  edgeCases: ["One node is ancestor of the other", "p or q equals root"],
  interviewerFocus: ["How does BST property simplify this vs general tree?", "Iterative vs recursive?"],
  whyBruteFirst: "General tree LCA would require O(n) searching both paths. BST property allows O(h) direct navigation.",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — General Tree LCA (Ignoring BST Property)",
      intuition: "Find path from root to p, find path from root to q, compare paths to find last common node.",
      whyBeginners: "Works for ANY tree, not using the sorted BST property.",
      theory: "O(n) to find each path, O(n) to compare.",
      logicSteps: ["Find path root→p", "Find path root→q", "Compare paths, find last common node"],
      code: `TreeNode lowestCommonAncestor(TreeNode root, TreeNode p, TreeNode q) {
    List<TreeNode> pathP = new ArrayList<>();
    List<TreeNode> pathQ = new ArrayList<>();
    findPath(root, p, pathP, new ArrayList<>());
    findPath(root, q, pathQ, new ArrayList<>());

    TreeNode lca = null;
    for (int i = 0; i < Math.min(pathP.size(), pathQ.size()); i++) {
        if (pathP.get(i) == pathQ.get(i)) lca = pathP.get(i);
        else break;
    }
    return lca;
}

private boolean findPath(TreeNode node, TreeNode target, List<TreeNode> path, List<TreeNode> current) {
    if (node == null) return false;
    current.add(node);
    if (node == target) {
        path.addAll(current);
        return true;
    }
    if (findPath(node.left, target, path, current) || findPath(node.right, target, path, current)) {
        return true;
    }
    current.remove(current.size() - 1);
    return false;
}`,
      codeAnnotations: [],
      dryRun: [],
      timeComplexity: "O(n)",
      timeWhy: "Finding each path is O(n) in worst case.",
      spaceComplexity: "O(n)",
      spaceWhy: "Store paths.",
      weaknesses: ["Doesn't leverage BST's sorted property for a faster solution."],
      mistakes: [],
      quiz: {
        question: "Can we do better using BST property?",
        options: ["No", "Yes, O(h) using value comparisons", "Maybe", "Unlikely"],
        answer: 1,
      },
    },
    {
      level: "optimal",
      title: "Optimal — BST Property Navigation",
      intuition: "Compare p.val, q.val with root.val. If both smaller, go left. Both larger, go right. Otherwise, root is the split point = LCA.",
      whyBeginners: "In a BST, smaller values are always left, larger always right. Use this to directly navigate toward the LCA without searching.",
      theory: "O(h): follow a single path down the tree using comparisons.",
      logicSteps: [
        "If both p.val and q.val < root.val, recurse left",
        "If both p.val and q.val > root.val, recurse right",
        "Otherwise (split point), return root",
      ],
      code: `TreeNode lowestCommonAncestor(TreeNode root, TreeNode p, TreeNode q) {
    if (p.val < root.val && q.val < root.val) {
        return lowestCommonAncestor(root.left, p, q);
    } else if (p.val > root.val && q.val > root.val) {
        return lowestCommonAncestor(root.right, p, q);
    } else {
        return root;  // Split point found
    }
}`,
      codeAnnotations: [
        {
          line: "if (p.val < root.val && q.val < root.val)",
          why: "Both values smaller means LCA must be in left subtree.",
        },
        {
          line: "else if (p.val > root.val && q.val > root.val)",
          why: "Both values larger means LCA must be in right subtree.",
        },
        {
          line: "else return root",
          why: "Paths diverge here (or root equals p or q) - this is the LCA.",
        },
      ],
      dryRun: [
        {
          label: "root=6, p=2, q=8",
          lines: [
            "lowestCommonAncestor(6, 2, 8): 2<6 and 8<6? NO (8 not < 6)",
            "2>6? NO. So neither condition true → return root=6 ✓",
            "",
            "root=6, p=2, q=4",
            "lowestCommonAncestor(6, 2, 4): 2<6 and 4<6? YES → recurse left",
            "lowestCommonAncestor(2, 2, 4): 2<2? NO. 2>2? NO → return root=2 ✓",
          ],
        },
      ],
      timeComplexity: "O(h)",
      timeWhy: "Follow single path down tree, h = height.",
      spaceComplexity: "O(h)",
      spaceWhy: "Recursion stack (or O(1) if done iteratively).",
      weaknesses: [],
      mistakes: [
        {
          bug: "Didn't leverage BST property, used general tree algorithm",
          why: "Misses the O(h) optimization opportunity.",
        },
      ],
      quiz: {
        question: "Why is this O(h) not O(n)?",
        options: ["Random", "Follows single path down tree using value comparisons", "Uses hashing", "Binary search on array"],
        answer: 1,
      },
      pausePrompt: "Trace finding LCA of 7 and 9 in the example tree.",
    },
  ],
  visualSummary: "Brute: general tree LCA O(n). Optimal: BST property navigation O(h).",
  fixTheCode: {
    brokenCode: `TreeNode lowestCommonAncestor(TreeNode root, TreeNode p, TreeNode q) {
    if (p.val < root.val || q.val < root.val) {  // BUG: should be &&
        return lowestCommonAncestor(root.left, p, q);
    } else if (p.val > root.val || q.val > root.val) {  // BUG: should be &&
        return lowestCommonAncestor(root.right, p, q);
    } else {
        return root;
    }
}`,
    bugs: [
      "Uses || instead of &&, incorrectly recursing when only ONE value is smaller/larger.",
    ],
    fixedCode: `TreeNode lowestCommonAncestor(TreeNode root, TreeNode p, TreeNode q) {
    if (p.val < root.val && q.val < root.val) {  // FIX: &&
        return lowestCommonAncestor(root.left, p, q);
    } else if (p.val > root.val && q.val > root.val) {  // FIX: &&
        return lowestCommonAncestor(root.right, p, q);
    } else {
        return root;
    }
}`,
    debugSteps: [
      "Broken: with || logic, incorrectly recurses even when values are on different sides",
      "Fixed: requires BOTH values on same side before recursing",
    ],
  },
  timedMinutes: 15,
  timedPrompt: "Code BST LCA in 15 minutes using value comparisons.",
  masteryQuiz: [
    {
      category: "concept",
      question: "Why && not || for the comparisons?",
      options: ["Style", "Need BOTH values on same side to safely recurse", "Faster", "Convention"],
      answer: 1,
    },
    {
      category: "complexity",
      question: "Time complexity using BST property?",
      options: ["O(n)", "O(h)", "O(log n) always", "O(n²)"],
      answer: 1,
    },
  ],
  takeaways: [
    "BST property enables O(h) LCA instead of O(n).",
    "Both values on same side → recurse that way.",
    "Split point (or match) → that's the LCA.",
  ],
  relatedPatterns: [
    "Validate Binary Search Tree (BST property usage)",
  ],
};
