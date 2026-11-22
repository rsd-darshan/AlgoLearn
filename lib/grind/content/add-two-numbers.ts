import type { GrindProblemContent } from "../types";

export const addTwoNumbersGrind: GrindProblemContent = {
  slug: "add-two-numbers",
  pattern: "Linked List",
  dataStructures: ["Linked List", "Math"],
  depth: "full",
  realWorldAnalogy: "Adding numbers stored backwards: 342 as 2→4→3. Add digit by digit with carry like manual addition.",
  analogy: "Add two numbers represented as linked lists in reverse order.",
  intuition: "Traverse both lists. Add digits with carry. Create result list.",
  whyTricky: ["Handle carry carefully.", "Lists different lengths.", "Final carry node."],
  hiddenClues: ["Carry propagates: (a+b+carry)%10 is digit, (a+b+carry)/10 is new carry."],
  constraints: ["0 ≤ list length ≤ 100"],
  examples: [
    {
      input: "l1 = [2,4,3], l2 = [5,6,4]",
      output: "[7,0,8]",
      explanation: "342 + 465 = 807. Stored reverse.",
    },
  ],
  edgeCases: ["Different lengths", "Final carry"],
  interviewerFocus: ["Carry handling?", "Edge cases?"],
  whyBruteFirst: "Brute: extract to arrays, add, convert back. Better: add while traversing.",
  approaches: [
    {
      level: "optimal",
      title: "Optimal — Traverse and Add",
      intuition: "Traverse both lists. Add digits with carry. Build result.",
      whyBeginners: "Like manual addition: digit by digit with carry.",
      theory: "O(max(n,m)).",
      logicSteps: [
        "Traverse both lists",
        "Add digits with carry",
        "Create result nodes",
        "Handle final carry",
      ],
      code: `ListNode addTwoNumbers(ListNode l1, ListNode l2) {
    ListNode dummy = new ListNode(0);
    ListNode curr = dummy;
    int carry = 0;

    while (l1 != null || l2 != null || carry > 0) {
        int sum = carry;
        if (l1 != null) {
            sum += l1.val;
            l1 = l1.next;
        }
        if (l2 != null) {
            sum += l2.val;
            l2 = l2.next;
        }

        curr.next = new ListNode(sum % 10);
        carry = sum / 10;
        curr = curr.next;
    }

    return dummy.next;
}`,
      codeAnnotations: [
        {
          line: "int sum = carry",
          why: "Start with carry from previous.",
        },
        {
          line: "sum % 10 is digit, sum / 10 is carry",
          why: "Standard addition with carry.",
        },
      ],
      dryRun: [],
      timeComplexity: "O(max(n,m))",
      timeWhy: "Traverse longer list.",
      spaceComplexity: "O(max(n,m))",
      spaceWhy: "Result list.",
      weaknesses: [],
      mistakes: [
        {
          bug: "Forgot carry > 0 in while condition",
          why: "Final carry creates extra node.",
        },
      ],
      quiz: {
        question: "While condition?",
        options: [
          "l1 != null && l2 != null",
          "l1 != null || l2 != null",
          "l1 != null || l2 != null || carry > 0",
          "carry > 0",
        ],
        answer: 2,
      },
    },
  ],
  visualSummary: "Manual addition with carry propagation.",
  fixTheCode: {
    brokenCode: `ListNode addTwoNumbers(ListNode l1, ListNode l2) {
    ListNode dummy = new ListNode(0);
    ListNode curr = dummy;
    int carry = 0;

    while (l1 != null || l2 != null) {  // BUG: missing carry > 0 check!
        int sum = carry;
        if (l1 != null) { sum += l1.val; l1 = l1.next; }
        if (l2 != null) { sum += l2.val; l2 = l2.next; }

        curr.next = new ListNode(sum % 10);
        carry = sum / 10;
        curr = curr.next;
    }

    return dummy.next;
}`,
    bugs: [
      "Loop condition omits '|| carry > 0'.",
      "If both lists end but a carry remains (e.g., 5+5=10), that final carry digit never gets appended, giving a wrong (missing leading digit) result.",
    ],
    fixedCode: `ListNode addTwoNumbers(ListNode l1, ListNode l2) {
    ListNode dummy = new ListNode(0);
    ListNode curr = dummy;
    int carry = 0;

    while (l1 != null || l2 != null || carry > 0) {  // FIX: include carry check
        int sum = carry;
        if (l1 != null) { sum += l1.val; l1 = l1.next; }
        if (l2 != null) { sum += l2.val; l2 = l2.next; }

        curr.next = new ListNode(sum % 10);
        carry = sum / 10;
        curr = curr.next;
    }

    return dummy.next;
}`,
    debugSteps: [
      "Broken: l1=[5], l2=[5] (5+5=10) returns [0] instead of correct [0,1]",
      "Fixed: correctly appends the final carry as an extra node",
    ],
  },
  timedMinutes: 20,
  timedPrompt: "Code the linked-list addition with carry handling in 20 minutes.",
  masteryQuiz: [
    {
      category: "concept",
      question: "Why is the carry check needed in the while loop?",
      options: ["Not necessary", "A final carry after both lists end still needs its own extra node", "Only matters for equal-length lists", "Performance only"],
      answer: 1,
    },
    {
      category: "technique",
      question: "sum / 10 gives?",
      options: ["The digit to store", "The new carry for the next position", "The final answer", "Always 0"],
      answer: 1,
    },
  ],
  takeaways: [
    "Add digit by digit with carry.",
    "Handle different lengths.",
    "Don't forget final carry.",
  ],
  relatedPatterns: [
    "Reverse Linked List (linked list operations)",
  ],
};
