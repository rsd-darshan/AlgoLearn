import type { GrindProblemContent } from "../types";

export const copyListWithRandomPointerGrind: GrindProblemContent = {
  slug: "copy-list-with-random-pointer",
  pattern: "Linked List",
  dataStructures: ["Linked List", "HashMap"],
  depth: "full",
  realWorldAnalogy: "Clone a network where each person has a best friend pointer. Create new people, map old→new, then copy pointers.",
  analogy: "Deep copy a linked list where each node has a random pointer to any other node.",
  intuition: "HashMap maps old nodes to new nodes. Copy structure, then copy random pointers using map.",
  whyTricky: ["Random pointers point anywhere.", "Must create full copy before setting random pointers.", "Need mapping old→new."],
  hiddenClues: ["Pass 1: create all nodes, map old→new.", "Pass 2: copy next/random pointers using map."],
  constraints: ["0 ≤ n ≤ 100"],
  examples: [
    {
      input: "head with random pointers",
      output: "deep copy with same random pointers",
      explanation: "All pointers copied correctly.",
    },
  ],
  edgeCases: ["Empty list", "Single node with self-random", "Null random pointers"],
  interviewerFocus: ["HashMap strategy?", "Two-pass approach?"],
  whyBruteFirst: "Brute: recursive with memoization. Better: iterative two-pass with HashMap.",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — Recursive with Memoization",
      intuition: "Recursively clone, memoize to avoid revisiting.",
      whyBeginners: "Simple recursion with cache.",
      theory: "O(n) with memoization.",
      logicSteps: ["Recursively copy nodes", "Memoize to avoid cycles"],
      code: `Node copyRandomList(Node head) {
    Map<Node, Node> map = new HashMap<>();
    return copyHelper(head, map);
}

private Node copyHelper(Node node, Map<Node, Node> map) {
    if (node == null) return null;
    if (map.containsKey(node)) return map.get(node);

    Node copy = new Node(node.val);
    map.put(node, copy);

    copy.next = copyHelper(node.next, map);
    copy.random = copyHelper(node.random, map);

    return copy;
}`,
      codeAnnotations: [],
      dryRun: [],
      timeComplexity: "O(n)",
      timeWhy: "Visit each node once.",
      spaceComplexity: "O(n)",
      spaceWhy: "Map and recursion.",
      weaknesses: ["Recursion stack."],
      mistakes: [],
      quiz: {
        question: "Why memoize?",
        options: [
          "Speed",
          "Avoid infinite recursion on cycles",
          "Memory",
          "Convention",
        ],
        answer: 1,
      },
    },
    {
      level: "optimal",
      title: "Optimal — Iterative Two-Pass",
      intuition: "Pass 1: create all nodes and map. Pass 2: set pointers.",
      whyBeginners: "Clearer: first build structure, then set pointers.",
      theory: "O(n) time, O(n) space, no recursion stack.",
      logicSteps: [
        "Pass 1: create nodes, map old→new",
        "Pass 2: set next and random pointers",
      ],
      code: `Node copyRandomList(Node head) {
    if (head == null) return null;

    Map<Node, Node> map = new HashMap<>();

    // Pass 1: Create all nodes
    Node curr = head;
    while (curr != null) {
        map.put(curr, new Node(curr.val));
        curr = curr.next;
    }

    // Pass 2: Set pointers
    curr = head;
    while (curr != null) {
        Node copy = map.get(curr);
        copy.next = curr.next == null ? null : map.get(curr.next);
        copy.random = curr.random == null ? null : map.get(curr.random);
        curr = curr.next;
    }

    return map.get(head);
}`,
      codeAnnotations: [
        {
          line: "map.put(curr, new Node(curr.val))",
          why: "Create copy, map old→new.",
        },
        {
          line: "copy.next = ... map.get(curr.next)",
          why: "Use map to find copied pointer.",
        },
      ],
      dryRun: [],
      timeComplexity: "O(n)",
      timeWhy: "Two passes.",
      spaceComplexity: "O(n)",
      spaceWhy: "Map.",
      weaknesses: [],
      mistakes: [
        {
          bug: "Set pointers before creating all nodes",
          why: "Random might point to node not yet created.",
        },
      ],
      quiz: {
        question: "Why two passes?",
        options: [
          "Optimization",
          "Random might point to not-yet-created node",
          "Cleaner code",
          "Convention",
        ],
        answer: 1,
      },
    },
  ],
  visualSummary: "Brute: recursive memoization. Optimal: iterative two-pass.",
  fixTheCode: {
    brokenCode: `Node copyRandomList(Node head) {
    Map<Node, Node> map = new HashMap<>();
    Node curr = head;

    while (curr != null) {
        Node copy = new Node(curr.val);
        copy.next = curr.next == null ? null : map.get(curr.next);  // BUG: curr.next not yet in map!
        copy.random = curr.random == null ? null : map.get(curr.random);
        map.put(curr, copy);
        curr = curr.next;
    }

    return map.get(head);
}`,
    bugs: [
      "Sets pointers before creating all nodes.",
      "curr.next might not be in map yet.",
    ],
    fixedCode: `Node copyRandomList(Node head) {
    if (head == null) return null;
    Map<Node, Node> map = new HashMap<>();

    Node curr = head;
    while (curr != null) {
        map.put(curr, new Node(curr.val));  // FIX: Create first
        curr = curr.next;
    }

    curr = head;
    while (curr != null) {
        Node copy = map.get(curr);
        copy.next = curr.next == null ? null : map.get(curr.next);  // Now safe
        copy.random = curr.random == null ? null : map.get(curr.random);
        curr = curr.next;
    }

    return map.get(head);
}`,
    debugSteps: [
      "Broken: NullPointerException on random pointer",
      "Fixed: two-pass ensures all nodes exist before setting pointers",
    ],
  },
  timedMinutes: 20,
  timedPrompt: "Code two-pass clone in 20 minutes.",
  masteryQuiz: [
    {
      category: "technique",
      question: "Order of operations?",
      options: [
        "Create and copy pointers in one pass",
        "Create all nodes first, then copy pointers",
        "Recursive cloning",
        "Stack-based approach",
      ],
      answer: 1,
    },
  ],
  takeaways: [
    "HashMap maps old→new nodes.",
    "Two passes: create, then connect.",
    "Handle null pointers carefully.",
  ],
  relatedPatterns: [
    "Merge Two Sorted Lists (pointer manipulation)",
  ],
};
