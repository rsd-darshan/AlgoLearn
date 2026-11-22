import type { GrindProblemContent } from "../types";

export const removeNthNodeFromEndOfListGrind: GrindProblemContent = {
  slug: "remove-nth-node-from-end-of-list",
  pattern: "Linked List",
  dataStructures: ["Linked List", "Two Pointers"],
  depth: "full",
  realWorldAnalogy: "Remove nth node from end. Use two pointers n nodes apart. When first reaches end, second is n nodes from end. Remove by skipping.",
  analogy: "Remove nth node from end of list. List has at least n nodes.",
  intuition: "Two pointers gap of n. First advances first, then both advance until first reaches end.",
  whyTricky: ["Handle edge case: removing head.", "Maintain proper pointer gaps."],
  hiddenClues: ["Dummy node simplifies head removal.", "First pointer advances n steps, then both advance until end."],
  constraints: ["1 ≤ n ≤ list length"],
  examples: [
    {
      input: "head = [1,2,3,4,5], n = 2",
      output: "[1,2,3,5]",
      explanation: "Remove 4 (2nd from end).",
    },
  ],
  edgeCases: ["Remove head", "Single element"],
  interviewerFocus: ["Two pointer technique?", "Handle head removal?"],
  whyBruteFirst: "Brute: two passes (count, remove). Optimal: one pass with pointer gap.",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — Two Passes",
      intuition: "Count length, then remove.",
      whyBeginners: "Simple: know the length, then find node.",
      theory: "Two passes.",
      logicSteps: ["Count length", "Find node to remove", "Remove it"],
      code: `ListNode removeNthFromEnd(ListNode head, int n) {
    int length = 0;
    ListNode curr = head;
    while (curr != null) {
        length++;
        curr = curr.next;
    }

    if (length == n) return head.next;  // Remove head

    curr = head;
    for (int i = 0; i < length - n - 1; i++) {
        curr = curr.next;
    }
    curr.next = curr.next.next;
    return head;
}`,
      codeAnnotations: [],
      dryRun: [],
      timeComplexity: "O(n)",
      timeWhy: "Two passes.",
      spaceComplexity: "O(1)",
      spaceWhy: "Only pointers.",
      weaknesses: ["Two passes."],
      mistakes: [],
      quiz: {
        question: "Can we do one pass?",
        options: ["No", "Yes, two pointer gap", "Maybe", "Unlikely"],
        answer: 1,
      },
    },
    {
      level: "optimal",
      title: "Optimal — Two Pointer One Pass",
      intuition: "First pointer advances n, then both advance until first ends.",
      whyBeginners: "Gap of n: when first ends, second is at removal point.",
      theory: "One pass, two pointers.",
      logicSteps: [
        "Dummy node to handle head removal",
        "First pointer advances n",
        "Both advance until first.next is null",
        "Remove: second.next = second.next.next",
      ],
      code: `ListNode removeNthFromEnd(ListNode head, int n) {
    ListNode dummy = new ListNode(0);
    dummy.next = head;
    ListNode first = dummy, second = dummy;

    // Advance first by n+1
    for (int i = 0; i <= n; i++) {
        first = first.next;
    }

    // Advance both until first reaches end
    while (first != null) {
        first = first.next;
        second = second.next;
    }

    second.next = second.next.next;
    return dummy.next;
}`,
      codeAnnotations: [
        {
          line: "for (int i = 0; i <= n; i++)",
          why: "First advances n+1 to create gap.",
        },
        {
          line: "while (first != null)",
          why: "Both advance until first ends.",
        },
        {
          line: "second.next = second.next.next",
          why: "Remove node.",
        },
      ],
      dryRun: [],
      timeComplexity: "O(n)",
      timeWhy: "Single pass.",
      spaceComplexity: "O(1)",
      spaceWhy: "Only pointers.",
      weaknesses: [],
      mistakes: [
        {
          bug: "Wrong loop bounds",
          why: "Must advance first by n+1, not n.",
        },
      ],
      quiz: {
        question: "First advances by?",
        options: [
          "n",
          "n+1",
          "n-1",
          "length-n",
        ],
        answer: 1,
      },
    },
  ],
  visualSummary: "Brute: two passes. Optimal: one pass with pointer gap.",
  fixTheCode: {
    brokenCode: `ListNode removeNthFromEnd(ListNode head, int n) {
    ListNode dummy = new ListNode(0);
    dummy.next = head;
    ListNode first = dummy, second = dummy;

    for (int i = 0; i < n; i++) {  // BUG: Should be i <= n
        first = first.next;
    }

    while (first != null) {
        first = first.next;
        second = second.next;
    }

    second.next = second.next.next;
    return dummy.next;
}`,
    bugs: [
      "Loop advances by n instead of n+1.",
      "Gap is off by one.",
    ],
    fixedCode: `ListNode removeNthFromEnd(ListNode head, int n) {
    ListNode dummy = new ListNode(0);
    dummy.next = head;
    ListNode first = dummy, second = dummy;

    for (int i = 0; i <= n; i++) {  // FIX: <= n
        first = first.next;
    }

    while (first != null) {
        first = first.next;
        second = second.next;
    }

    second.next = second.next.next;
    return dummy.next;
}`,
    debugSteps: [
      "Broken: off-by-one removes wrong node",
      "Fixed: correct gap removes nth from end",
    ],
  },
  timedMinutes: 20,
  timedPrompt: "Code one-pass removal in 20 minutes.",
  masteryQuiz: [
    {
      category: "technique",
      question: "Gap between pointers?",
      options: [
        "n",
        "n+1",
        "n-1",
        "Variable",
      ],
      answer: 1,
    },
  ],
  takeaways: [
    "Two pointers with n+1 gap.",
    "Dummy node handles head removal.",
    "One pass solution.",
  ],
  relatedPatterns: [
    "Merge Two Sorted Lists (pointer manipulation)",
  ],
};
