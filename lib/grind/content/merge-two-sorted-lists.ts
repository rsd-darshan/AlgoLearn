import type { GrindProblemContent } from "../types";

export const mergeTwoSortedListsGrind: GrindProblemContent = {
  slug: "merge-two-sorted-lists",
  pattern: "Linked List",
  dataStructures: ["Linked List", "Two Pointers"],
  depth: "full",
  realWorldAnalogy: "Merging two sorted queues of people. Compare front of each queue. Take the smaller one. Move that queue forward. Continue until one queue empty, then append the rest.",
  analogy: "Merge two sorted linked lists into one sorted list.",
  intuition: "Two pointers at heads of both lists. Compare. Append smaller to result. Move that pointer. Continue.",
  whyTricky: ["Handle empty lists.", "Append remaining nodes correctly."],
  hiddenClues: ["Create dummy node to simplify code.", "Compare l1.val and l2.val. Append smaller."],
  constraints: ["0 ≤ n, m ≤ 50"],
  examples: [
    {
      input: "list1 = [1,2,4], list2 = [1,3,4]",
      output: "[1,1,2,3,4,4]",
      explanation: "Merged in sorted order.",
    },
  ],
  edgeCases: ["One empty", "Both empty", "One much longer"],
  interviewerFocus: ["Two pointer merge?", "Dummy node benefit?"],
  whyBruteFirst: "Brute: merge values into array, sort, rebuild = O(n log n). Optimal: merge sorted lists = O(n+m).",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — Merge Values & Sort",
      intuition: "Extract all values, sort, rebuild list.",
      whyBeginners: "Simple: combine and sort.",
      theory: "O((n+m)log(n+m)).",
      logicSteps: ["Extract values", "Sort", "Rebuild list"],
      code: `ListNode mergeTwoLists(ListNode list1, ListNode list2) {
    List<Integer> values = new ArrayList<>();
    ListNode curr = list1;
    while (curr != null) {
        values.add(curr.val);
        curr = curr.next;
    }
    curr = list2;
    while (curr != null) {
        values.add(curr.val);
        curr = curr.next;
    }
    Collections.sort(values);
    if (values.isEmpty()) return null;
    ListNode head = new ListNode(values.get(0));
    curr = head;
    for (int i = 1; i < values.size(); i++) {
        curr.next = new ListNode(values.get(i));
        curr = curr.next;
    }
    return head;
}`,
      codeAnnotations: [],
      dryRun: [],
      timeComplexity: "O((n+m)log(n+m))",
      timeWhy: "Sorting dominates.",
      spaceComplexity: "O(n+m)",
      spaceWhy: "Values array.",
      weaknesses: ["Inefficient for sorted inputs."],
      mistakes: [],
      quiz: {
        question: "Can we do O(n+m) without sorting?",
        options: ["No", "Yes, merge sorted lists", "Maybe", "Unlikely"],
        answer: 1,
      },
    },
    {
      level: "optimal",
      title: "Optimal — Two Pointer Merge",
      intuition: "Compare heads. Append smaller. Move that pointer. Append remaining.",
      whyBeginners: "Both already sorted. Compare and pick smaller each time.",
      theory: "O(n+m) time, O(1) space.",
      logicSteps: [
        "Dummy node, two pointers at heads",
        "While both not null: compare, append smaller, move pointer",
        "Append remaining non-null list",
        "Return dummy.next",
      ],
      code: `ListNode mergeTwoLists(ListNode list1, ListNode list2) {
    ListNode dummy = new ListNode(0);
    ListNode curr = dummy;

    while (list1 != null && list2 != null) {
        if (list1.val <= list2.val) {
            curr.next = list1;
            list1 = list1.next;
        } else {
            curr.next = list2;
            list2 = list2.next;
        }
        curr = curr.next;
    }

    if (list1 != null) {
        curr.next = list1;
    } else {
        curr.next = list2;
    }

    return dummy.next;
}`,
      codeAnnotations: [
        {
          line: "ListNode dummy = new ListNode(0)",
          why: "Simplifies code: no need for head=null case.",
        },
        {
          line: "if (list1.val <= list2.val)",
          why: "Compare and append smaller.",
        },
        {
          line: "curr.next = list1 (or list2)",
          why: "Append remaining nodes directly.",
        },
      ],
      dryRun: [
        {
          label: "list1 = [1,2,4], list2 = [1,3,4]",
          lines: [
            "Compare 1 and 1: append 1 from list1, curr→1, list1→2",
            "Compare 2 and 1: append 1 from list2, curr→1, list2→3",
            "Compare 2 and 3: append 2 from list1, curr→2, list1→4",
            "Compare 4 and 3: append 3 from list2, curr→3, list2→4",
            "Compare 4 and 4: append 4 from list1, curr→4, list1→null",
            "list1 null, append rest of list2: 4",
            "Result: 1→1→2→3→4→4 ✓",
          ],
        },
      ],
      timeComplexity: "O(n+m)",
      timeWhy: "Traverse each node once.",
      spaceComplexity: "O(1)",
      spaceWhy: "Only pointers.",
      weaknesses: [],
      mistakes: [
        {
          bug: "Forgot to append remaining nodes",
          why: "Would cut off end of longer list.",
        },
      ],
      quiz: {
        question: "Append remaining list?",
        options: [
          "Optional",
          "Critical: one list always has remaining",
          "Only if longer",
          "No need",
        ],
        answer: 1,
      },
    },
  ],
  visualSummary: "Brute: sort O((n+m)log(n+m)). Optimal: merge O(n+m).",
  fixTheCode: {
    brokenCode: `ListNode mergeTwoLists(ListNode list1, ListNode list2) {
    ListNode dummy = new ListNode(0);
    ListNode curr = dummy;

    while (list1 != null && list2 != null) {
        if (list1.val <= list2.val) {
            curr.next = list1;
            list1 = list1.next;
        } else {
            curr.next = list2;
            list2 = list2.next;
        }
        curr = curr.next;
    }

    // BUG: Forgot to append remaining!

    return dummy.next;
}`,
    bugs: [
      "Doesn't append remaining nodes from whichever list has them.",
    ],
    fixedCode: `ListNode mergeTwoLists(ListNode list1, ListNode list2) {
    ListNode dummy = new ListNode(0);
    ListNode curr = dummy;

    while (list1 != null && list2 != null) {
        if (list1.val <= list2.val) {
            curr.next = list1;
            list1 = list1.next;
        } else {
            curr.next = list2;
            list2 = list2.next;
        }
        curr = curr.next;
    }

    // FIX: Append remaining nodes
    if (list1 != null) {
        curr.next = list1;
    } else {
        curr.next = list2;
    }

    return dummy.next;
}`,
    debugSteps: [
      "Broken: cuts off remaining nodes",
      "Fixed: appends remaining correctly",
    ],
  },
  timedMinutes: 15,
  timedPrompt: "Code merge in 15 minutes.",
  masteryQuiz: [
    {
      category: "technique",
      question: "Why dummy node?",
      options: [
        "Simplifies no-head case",
        "Avoids null checks for first node",
        "Both",
        "No reason",
      ],
      answer: 2,
    },
  ],
  takeaways: [
    "Two pointers merge sorted lists.",
    "Dummy node simplifies.",
    "Append remaining nodes.",
    "O(n+m) time, O(1) space.",
  ],
  relatedPatterns: [
    "Reverse Linked List (pointer manipulation)",
  ],
};
