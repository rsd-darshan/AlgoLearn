import type { GrindProblemContent } from "../types";

export const serializeAndDeserializeBinaryTreeGrind: GrindProblemContent = {
  slug: "serialize-and-deserialize-binary-tree",
  pattern: "BFS/DFS",
  dataStructures: ["Binary Tree", "Queue", "String Encoding"],
  depth: "full",
  realWorldAnalogy: "Converting a family tree into a text message that can be sent and later used to perfectly reconstruct the same tree - including WHERE each null (missing person) was, so the shape isn't lost.",
  analogy: "Design an algorithm to serialize (tree→string) and deserialize (string→tree) a binary tree, preserving exact structure.",
  intuition: "Preorder DFS with explicit null markers. When encoding, include 'null' for missing children. When decoding, process values in the same preorder sequence, recreating nulls appropriately.",
  whyTricky: ["Must encode null positions, not just values - otherwise structure is ambiguous.", "Decoding must consume values in the exact same order they were produced (preorder)."],
  hiddenClues: ["Use a delimiter (comma) between values.", "Represent null children explicitly (e.g., 'null' or '#').", "Decode using a queue/index tracking position in the serialized sequence."],
  constraints: ["0 ≤ nodes ≤ 10^4"],
  examples: [
    {
      input: "root = [1,2,3,null,null,4,5]",
      output: '"1,2,null,null,3,4,null,null,5,null,null" (preorder with nulls)',
      explanation: "Encoding preserves exact structure for perfect reconstruction.",
    },
  ],
  edgeCases: ["Empty tree → special marker for null root", "Single node → value with two null children markers"],
  interviewerFocus: ["Why must nulls be explicitly encoded?", "Preorder vs BFS approach - tradeoffs?"],
  whyBruteFirst: "This problem inherently requires the optimal approach - there's no meaningfully 'worse' correct alternative, just different encoding strategies (preorder vs BFS/level-order).",
  approaches: [
    {
      level: "optimal",
      title: "Optimal — Preorder DFS with Null Markers",
      intuition: "Serialize using preorder traversal (root, left, right), writing 'null' explicitly for missing children. Deserialize by reading values in the same order, recursively building the tree.",
      whyBeginners: "Think of it as writing down a recipe: 'first the root, then everything on the left (with explicit gaps), then everything on the right (with explicit gaps)'.",
      theory: "O(n) time and space for both operations.",
      logicSteps: [
        "Serialize: preorder DFS, append node.val or 'null', separated by commas",
        "Deserialize: split string by comma, use an index/queue to track position",
        "Recursively rebuild: read next value, if 'null' return null, else create node and recurse for left/right",
      ],
      code: `// Serialize
String serialize(TreeNode root) {
    StringBuilder sb = new StringBuilder();
    serializeHelper(root, sb);
    return sb.toString();
}

private void serializeHelper(TreeNode node, StringBuilder sb) {
    if (node == null) {
        sb.append("null,");
        return;
    }
    sb.append(node.val).append(",");
    serializeHelper(node.left, sb);
    serializeHelper(node.right, sb);
}

// Deserialize
int index = 0;

TreeNode deserialize(String data) {
    String[] values = data.split(",");
    index = 0;
    return deserializeHelper(values);
}

private TreeNode deserializeHelper(String[] values) {
    String val = values[index++];
    if (val.equals("null")) {
        return null;
    }

    TreeNode node = new TreeNode(Integer.parseInt(val));
    node.left = deserializeHelper(values);
    node.right = deserializeHelper(values);
    return node;
}`,
      codeAnnotations: [
        {
          line: 'sb.append("null,")',
          why: "Explicitly mark missing children - critical for preserving structure.",
        },
        {
          line: "serializeHelper(node.left, sb); serializeHelper(node.right, sb)",
          why: "Preorder: root written first, then entire left subtree, then entire right subtree.",
        },
        {
          line: "String val = values[index++]",
          why: "Consume values in the SAME order they were written (preorder).",
        },
        {
          line: "node.left = deserializeHelper(values); node.right = deserializeHelper(values)",
          why: "Recursively rebuild left first (matches preorder order), then right.",
        },
      ],
      dryRun: [
        {
          label: "root = [1,2,null,null,3]",
          lines: [
            "Serialize: preorder(1) → '1,'",
            "  preorder(2) → '2,'",
            "    preorder(null) → 'null,'",
            "    preorder(null) → 'null,'",
            "  preorder(3) → '3,'",
            "    preorder(null) → 'null,'",
            "    preorder(null) → 'null,'",
            "Result: '1,2,null,null,3,null,null,'",
            "",
            "Deserialize: values=['1','2','null','null','3','null','null']",
            "index=0: val='1', create node(1)",
            "  node.left: index=1, val='2', create node(2)",
            "    node.left: index=2, val='null', return null",
            "    node.right: index=3, val='null', return null",
            "  node.right: index=4, val='3', create node(3)",
            "    node.left: index=5, val='null', return null",
            "    node.right: index=6, val='null', return null",
            "Reconstructed: 1(2(null,null), 3(null,null)) ✓",
          ],
        },
      ],
      timeComplexity: "O(n)",
      timeWhy: "Both serialize and deserialize visit every node (and null marker) exactly once.",
      spaceComplexity: "O(n)",
      spaceWhy: "String storage proportional to number of nodes (including null markers).",
      weaknesses: ["String includes explicit null markers, roughly doubling storage compared to just values."],
      mistakes: [
        {
          bug: "Didn't include null markers in serialization",
          why: "Without them, structure is ambiguous - can't tell where children are missing.",
        },
        {
          bug: "Used a shared index incorrectly (e.g., passed by value instead of reference/instance variable)",
          why: "Index must persist across recursive calls to track position in the sequence correctly.",
        },
      ],
      quiz: {
        question: "Why must null children be explicitly encoded?",
        options: ["Not necessary", "Without them, tree structure is ambiguous during reconstruction", "Saves space", "Convention only"],
        answer: 1,
      },
      pausePrompt: "Trace serializing and deserializing a tree with only right children (skewed).",
    },
  ],
  visualSummary: "Preorder DFS with explicit null markers: O(n) time and space for both serialize and deserialize.",
  fixTheCode: {
    brokenCode: `String serialize(TreeNode root) {
    StringBuilder sb = new StringBuilder();
    serializeHelper(root, sb);
    return sb.toString();
}

private void serializeHelper(TreeNode node, StringBuilder sb) {
    if (node == null) {
        return;  // BUG: doesn't mark null explicitly!
    }
    sb.append(node.val).append(",");
    serializeHelper(node.left, sb);
    serializeHelper(node.right, sb);
}`,
    bugs: [
      "Doesn't write anything for null nodes.",
      "Makes it impossible to distinguish 'no left child' from 'no right child' during deserialization - structure is lost.",
    ],
    fixedCode: `String serialize(TreeNode root) {
    StringBuilder sb = new StringBuilder();
    serializeHelper(root, sb);
    return sb.toString();
}

private void serializeHelper(TreeNode node, StringBuilder sb) {
    if (node == null) {
        sb.append("null,");  // FIX: explicit null marker
        return;
    }
    sb.append(node.val).append(",");
    serializeHelper(node.left, sb);
    serializeHelper(node.right, sb);
}`,
    debugSteps: [
      "Broken: serializing [1,2] and [1,null,2] produces ambiguous or identical strings",
      "Fixed: explicit null markers preserve exact structure for correct reconstruction",
    ],
  },
  timedMinutes: 30,
  timedPrompt: "Code serialize/deserialize with null markers in 30 minutes.",
  masteryQuiz: [
    {
      category: "concept",
      question: "Why use preorder (not inorder) for this problem?",
      options: ["Arbitrary", "Preorder naturally gives root-first order, matching how we reconstruct top-down", "Faster", "Inorder doesn't work at all"],
      answer: 1,
    },
    {
      category: "technique",
      question: "What happens if null markers are omitted?",
      options: ["Nothing, works fine", "Tree structure becomes ambiguous/unrecoverable", "Saves space with no downside", "Only affects large trees"],
      answer: 1,
    },
  ],
  takeaways: [
    "Preorder DFS naturally supports reconstruction (root first, then subtrees).",
    "Explicit null markers are essential - without them, structure is lost.",
    "Deserialize must consume values in the exact same order they were serialized.",
  ],
  relatedPatterns: [
    "Construct Binary Tree from Preorder and Inorder (similar reconstruction logic)",
    "Binary Tree Level Order Traversal (alternative BFS-based serialization)",
  ],
};
