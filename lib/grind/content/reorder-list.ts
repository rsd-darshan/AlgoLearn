import type { GrindProblemContent } from "../types";

export const reorderListGrind: GrindProblemContent = {
  slug: "reorder-list",
  pattern: "Linked List",
  dataStructures: ["Linked List", "Two Pointers"],
  depth: "full",
  realWorldAnalogy: "Reorder [1,2,3,4,5] to [1,5,2,4,3]. Split in half: [1,2,3] and [4,5]. Reverse second half: [5,4]. Merge alternating: 1,5,2,4,3.",
  analogy: "Reorder list so elements alternate: first with last, second with second-to-last.",
  intuition: "Split list in half. Reverse second half. Merge alternating.",
  whyTricky: ["Find middle using slow/fast pointers.", "Reverse second half.", "Merge carefully."],
  hiddenClues: ["Slow/fast pointers find middle.", "Reverse from middle to end.", "Merge two halves alternating."],
  constraints: ["1 ≤ n ≤ 5000"],
  examples: [
    {
      input: "head = [1,2,3,4,5]",
      output: "[1,5,2,4,3]",
      explanation: "Reordered alternating.",
    },
  ],
  edgeCases: ["Single node", "Two nodes"],
  interviewerFocus: ["Slow/fast pointers?", "Reverse second half?", "Merge logic?"],
  whyBruteFirst: "Brute: store in array, reorder = O(n) space. Optimal: pointer manipulation = O(1) space.",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — Array Storage",
      intuition: "Store values in array, reorder, rebuild list.",
      whyBeginners: "Simple: array makes reordering easy.",
      theory: "O(n) space.",
      logicSteps: ["Extract to array", "Reorder array", "Rebuild list"],
      code: `void reorderList(ListNode head) {
    List<Integer> values = new ArrayList<>();
    ListNode curr = head;
    while (curr != null) {
        values.add(curr.val);
        curr = curr.next;
    }

    List<Integer> reordered = new ArrayList<>();
    int left = 0, right = values.size() - 1;
    while (left <= right) {
        reordered.add(values.get(left++));
        if (left <= right) reordered.add(values.get(right--));
    }

    curr = head;
    for (int val : reordered) {
        curr.val = val;
        curr = curr.next;
    }
}`,
      codeAnnotations: [],
      dryRun: [],
      timeComplexity: "O(n)",
      timeWhy: "Extract and rebuild.",
      spaceComplexity: "O(n)",
      spaceWhy: "Arrays.",
      weaknesses: ["Extra space."],
      mistakes: [],
      quiz: {
        question: "Can we do O(1) space?",
        options: ["No", "Yes, pointer manipulation", "Maybe", "Unlikely"],
        answer: 1,
      },
    },
    {
      level: "optimal",
      title: "Optimal — Pointer Manipulation",
      intuition: "Split, reverse second half, merge.",
      whyBeginners: "Three steps: find middle (slow/fast), reverse second, merge alternating.",
      theory: "O(n) time, O(1) space.",
      logicSteps: [
        "Find middle: slow/fast pointers",
        "Reverse second half from middle",
        "Merge first and second halves alternating",
      ],
      code: `void reorderList(ListNode head) {
    // Step 1: Find middle
    ListNode slow = head, fast = head;
    while (fast != null && fast.next != null) {
        slow = slow.next;
        fast = fast.next.next;
    }

    // Step 2: Reverse second half
    ListNode second = slow.next;
    slow.next = null;  // Cut the list
    ListNode reversed = reverse(second);

    // Step 3: Merge
    ListNode first = head;
    while (first != null && reversed != null) {
        ListNode nextFirst = first.next;
        ListNode nextReversed = reversed.next;

        first.next = reversed;
        reversed.next = nextFirst;

        first = nextFirst;
        reversed = nextReversed;
    }
}

private ListNode reverse(ListNode head) {
    ListNode prev = null, curr = head;
    while (curr != null) {
        ListNode next = curr.next;
        curr.next = prev;
        prev = curr;
        curr = next;
    }
    return prev;
}`,
      codeAnnotations: [
        {
          line: "while (fast != null && fast.next != null)",
          why: "Slow/fast find middle.",
        },
        {
          line: "reversed = reverse(second)",
          why: "Reverse second half.",
        },
        {
          line: "first.next = reversed; reversed.next = nextFirst",
          why: "Merge alternating.",
        },
      ],
      dryRun: [],
      timeComplexity: "O(n)",
      timeWhy: "Linear operations.",
      spaceComplexity: "O(1)",
      spaceWhy: "Only pointers.",
      weaknesses: [],
      mistakes: [
        {
          bug: "Forgot to cut list after middle",
          why: "Would create cycle.",
        },
      ],
      quiz: {
        question: "Why cut list after middle?",
        options: [
          "Optimization",
          "Prevents cycle when merging",
          "For loop termination",
          "Convention",
        ],
        answer: 1,
      },
    },
  ],
  visualSummary: "Brute: array O(n) space. Optimal: pointer O(1) space.",
  fixTheCode: {
    brokenCode: `void reorderList(ListNode head) {
    ListNode slow = head, fast = head;
    while (fast != null && fast.next != null) {
        slow = slow.next;
        fast = fast.next.next;
    }

    ListNode second = slow.next;
    // BUG: Forgot to cut!

    ListNode reversed = reverse(second);
    // ... merge ...
}`,
    bugs: [
      "Didn't set slow.next = null.",
      "Creates cycle when merging.",
    ],
    fixedCode: `void reorderList(ListNode head) {
    ListNode slow = head, fast = head;
    while (fast != null && fast.next != null) {
        slow = slow.next;
        fast = fast.next.next;
    }

    ListNode second = slow.next;
    slow.next = null;  // FIX: Cut the list

    ListNode reversed = reverse(second);
    // ... merge ...
}`,
    debugSteps: [
      "Broken: creates cycle",
      "Fixed: properly cuts list",
    ],
  },
  timedMinutes: 25,
  timedPrompt: "Code split, reverse, merge in 25 minutes.",
  masteryQuiz: [
    {
      category: "technique",
      question: "Slow/fast pointers find?",
      options: [
        "Start",
        "Middle of list",
        "End",
        "Cycle",
      ],
      answer: 1,
    },
  ],
  takeaways: [
    "Slow/fast find middle.",
    "Reverse second half.",
    "Merge alternating.",
    "Cut to prevent cycle.",
  ],
  relatedPatterns: [
    "Reverse Linked List (reversal logic)",
  ],
};
