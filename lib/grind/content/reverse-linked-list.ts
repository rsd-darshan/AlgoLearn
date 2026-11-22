import type { GrindProblemContent } from "../types";

export const reverseLinkedListGrind: GrindProblemContent = {
  slug: "reverse-linked-list",
  pattern: "Linked List",
  dataStructures: ["Linked List", "Pointer Manipulation"],
  depth: "full",
  realWorldAnalogy: "A train of cars: head→car1→car2→car3. Reverse the direction: car3→car2→car1→head. Use three pointers: previous, current, next. Rotate connections as you traverse.",
  analogy: "Reverse a singly linked list. Return new head.",
  intuition: "Traverse forward. At each node, reverse the pointer to point backward. Track three pointers: prev, curr, next.",
  whyTricky: [
    "Pointer manipulation: easy to break links.",
    "Must track prev, curr, next to avoid losing reference.",
    "Update head at end.",
  ],
  hiddenClues: [
    "prev = null, curr = head",
    "At each step: next = curr.next (save), curr.next = prev (reverse), prev = curr, curr = next",
  ],
  constraints: ["0 ≤ n ≤ 5000"],
  examples: [
    {
      input: "head = [1,2,3,4,5]",
      output: "[5,4,3,2,1]",
      explanation: "Reversed list.",
    },
  ],
  edgeCases: ["Empty list", "Single node", "Two nodes"],
  interviewerFocus: [
    "Walk through pointer updates.",
    "Why three pointers?",
    "Handle edge cases?",
  ],
  whyBruteFirst: "Brute: reverse values instead of pointers = O(n) space. Optimal: pointer reversal = O(1) space.",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — Reverse Values",
      intuition: "Collect all values, create new list in reverse order.",
      whyBeginners: "Simple: extract values, rebuild.",
      theory: "O(n) space.",
      logicSteps: ["Collect all values", "Create new list in reverse"],
      code: `ListNode reverseList(ListNode head) {
    List<Integer> values = new ArrayList<>();
    ListNode curr = head;
    while (curr != null) {
        values.add(curr.val);
        curr = curr.next;
    }

    if (values.isEmpty()) return null;
    ListNode newHead = new ListNode(values.get(values.size() - 1));
    ListNode newCurr = newHead;
    for (int i = values.size() - 2; i >= 0; i--) {
        newCurr.next = new ListNode(values.get(i));
        newCurr = newCurr.next;
    }
    return newHead;
}`,
      codeAnnotations: [],
      dryRun: [],
      timeComplexity: "O(n)",
      timeWhy: "Traverse and rebuild.",
      spaceComplexity: "O(n)",
      spaceWhy: "Values list and new list.",
      weaknesses: ["Uses extra space."],
      mistakes: [],
      quiz: {
        question: "Can we do O(1) space?",
        options: ["No", "Yes, reverse pointers", "Maybe", "Depends"],
        answer: 1,
      },
    },
    {
      level: "optimal",
      title: "Optimal — Pointer Reversal",
      intuition: "Traverse forward. At each node, reverse the next pointer. Use three pointers to track flow.",
      whyBeginners: "Think: prev→curr→next. At each step, make curr point to prev instead of next.",
      theory: "O(n) time, O(1) space.",
      logicSteps: [
        "prev=null, curr=head",
        "While curr != null:",
        "  next = curr.next (save next)",
        "  curr.next = prev (reverse pointer)",
        "  prev = curr (move prev forward)",
        "  curr = next (move curr forward)",
        "Return prev (new head)",
      ],
      code: `ListNode reverseList(ListNode head) {
    ListNode prev = null;
    ListNode curr = head;

    while (curr != null) {
        ListNode next = curr.next;  // Save next
        curr.next = prev;           // Reverse pointer
        prev = curr;                // Move prev forward
        curr = next;                // Move curr forward
    }

    return prev;  // New head
}`,
      codeAnnotations: [
        {
          line: "ListNode next = curr.next",
          why: "Save reference before changing curr.next.",
        },
        {
          line: "curr.next = prev",
          why: "Reverse the pointer.",
        },
        {
          line: "return prev",
          why: "New head is at the end of original list.",
        },
      ],
      dryRun: [
        {
          label: "head = [1,2,3]",
          lines: [
            "Initial: null ← 1 → 2 → 3 → null",
            "",
            "Iteration 1: curr=1",
            "  next=2, curr.next=null, prev=1, curr=2",
            "  State: null ← 1   2 → 3 → null",
            "",
            "Iteration 2: curr=2",
            "  next=3, curr.next=1, prev=2, curr=3",
            "  State: null ← 1 ← 2   3 → null",
            "",
            "Iteration 3: curr=3",
            "  next=null, curr.next=2, prev=3, curr=null",
            "  State: null ← 1 ← 2 ← 3",
            "",
            "Return prev=3 (new head)",
            "Result: 3 → 2 → 1 → null ✓",
          ],
        },
      ],
      timeComplexity: "O(n)",
      timeWhy: "Traverse each node once.",
      spaceComplexity: "O(1)",
      spaceWhy: "Only three pointers.",
      weaknesses: [],
      mistakes: [
        {
          bug: "Didn't save next before reversing",
          why: "Would lose reference to rest of list.",
        },
        {
          bug: "Wrong pointer update order",
          why: "Must save next first, then update curr.next.",
        },
      ],
      quiz: {
        question: "Why save next first?",
        options: [
          "Optimization",
          "curr.next will change, lose reference to rest",
          "Performance",
          "Convention",
        ],
        answer: 1,
      },
      pausePrompt: "Manually trace [1,2,3,4] reversing step by step.",
    },
  ],
  visualSummary: "Brute: reverse values O(n) space. Optimal: reverse pointers O(1) space.",
  fixTheCode: {
    brokenCode: `ListNode reverseList(ListNode head) {
    ListNode prev = null;
    ListNode curr = head;

    while (curr != null) {
        curr.next = prev;           // BUG: Reversed too early!
        ListNode next = curr.next;  // BUG: next is now null or prev
        prev = curr;
        curr = next;
    }

    return prev;
}`,
    bugs: [
      "Reversed pointer before saving next.",
      "next = curr.next after reversal gives wrong value.",
    ],
    fixedCode: `ListNode reverseList(ListNode head) {
    ListNode prev = null;
    ListNode curr = head;

    while (curr != null) {
        ListNode next = curr.next;  // FIX: Save first
        curr.next = prev;           // Then reverse
        prev = curr;
        curr = next;
    }

    return prev;
}`,
    debugSteps: [
      "Broken: loses reference to next node, breaks list",
      "Fixed: saves next before reversing",
    ],
  },
  timedMinutes: 15,
  timedPrompt: "Code pointer reversal in 15 minutes.",
  masteryQuiz: [
    {
      category: "technique",
      question: "Save next before reversing?",
      options: [
        "No, optional",
        "Yes, critical to keep reference",
        "Only for large lists",
        "Depends on implementation",
      ],
      answer: 1,
    },
  ],
  takeaways: [
    "Three pointers: prev, curr, next.",
    "Save next before changing curr.next.",
    "Reverse pointer at each step.",
    "O(n) time, O(1) space.",
  ],
  relatedPatterns: [
    "Merge Two Sorted Lists (linked list manipulation)",
  ],
};
