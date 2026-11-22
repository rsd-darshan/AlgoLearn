import type { GrindProblemContent } from "../types";

export const reverseNodesInKGroupGrind: GrindProblemContent = {
  slug: "reverse-nodes-in-k-group",
  pattern: "Linked List",
  dataStructures: ["Linked List", "Recursion/Iteration"],
  depth: "full",
  realWorldAnalogy: "Reverse groups of k train cars at a time. If fewer than k cars remain, leave them as-is. Reverse each full group.",
  analogy: "Reverse nodes in groups of k. If remaining nodes < k, leave as-is.",
  intuition: "Check if k nodes exist. If yes, reverse them. Recursively handle rest. Connect groups.",
  whyTricky: ["Must check if k nodes exist before reversing.", "Connect reversed group to next (recursively processed) group."],
  hiddenClues: ["Count k nodes ahead.", "Reverse using standard technique.", "Recursively process remaining, connect."],
  constraints: ["1 ≤ k ≤ list length ≤ 5000"],
  examples: [
    {
      input: "head = [1,2,3,4,5], k = 2",
      output: "[2,1,4,3,5]",
      explanation: "Reverse pairs. Last single node (5) unchanged.",
    },
  ],
  edgeCases: ["k=1 (no change)", "k equals list length", "Remaining < k"],
  interviewerFocus: ["Recursive vs iterative approach?", "How check if k nodes exist?"],
  whyBruteFirst: "Brute: use array to store values, reverse in groups, rebuild = O(n) space. Optimal: in-place pointer manipulation O(1) space.",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — Array Storage",
      intuition: "Extract values, reverse in groups within array, rebuild list.",
      whyBeginners: "Simple: manipulate array, easier to reason about groups.",
      theory: "O(n) space.",
      logicSteps: ["Extract values to array", "Reverse each group of k", "Rebuild list"],
      code: `ListNode reverseKGroup(ListNode head, int k) {
    List<Integer> values = new ArrayList<>();
    ListNode curr = head;
    while (curr != null) {
        values.add(curr.val);
        curr = curr.next;
    }

    for (int i = 0; i + k <= values.size(); i += k) {
        Collections.reverse(values.subList(i, i + k));
    }

    curr = head;
    for (int val : values) {
        curr.val = val;
        curr = curr.next;
    }
    return head;
}`,
      codeAnnotations: [],
      dryRun: [],
      timeComplexity: "O(n)",
      timeWhy: "Extract, reverse groups, rebuild.",
      spaceComplexity: "O(n)",
      spaceWhy: "Array storage.",
      weaknesses: ["Uses extra space."],
      mistakes: [],
      quiz: {
        question: "Can we do O(1) space?",
        options: ["No", "Yes, pointer manipulation", "Maybe", "Unlikely"],
        answer: 1,
      },
    },
    {
      level: "optimal",
      title: "Optimal — In-Place Reversal",
      intuition: "Check k nodes exist. Reverse them in-place. Recursively process rest. Connect.",
      whyBeginners: "Standard reversal, but only for groups of k. Connect group tail to next group's (reversed) head.",
      theory: "O(n) time, O(1) space (excluding recursion stack) or O(n/k) with recursion.",
      logicSteps: [
        "Check if k nodes exist from current position",
        "If not, return head as-is",
        "Reverse k nodes",
        "Recursively process rest, connect",
      ],
      code: `ListNode reverseKGroup(ListNode head, int k) {
    // Check if k nodes exist
    ListNode node = head;
    for (int i = 0; i < k; i++) {
        if (node == null) return head;  // Fewer than k, don't reverse
        node = node.next;
    }

    // Reverse k nodes
    ListNode prev = reverseKGroup(node, k);  // Recursively process rest first
    ListNode curr = head;
    for (int i = 0; i < k; i++) {
        ListNode next = curr.next;
        curr.next = prev;
        prev = curr;
        curr = next;
    }

    return prev;
}`,
      codeAnnotations: [
        {
          line: "for (int i = 0; i < k; i++) { if (node == null) return head; node = node.next; }",
          why: "Check k nodes exist before reversing.",
        },
        {
          line: "ListNode prev = reverseKGroup(node, k)",
          why: "Recursively process rest of list first, get its new head.",
        },
        {
          line: "for (int i = 0; i < k; i++) { ... }",
          why: "Standard reversal for k nodes, connecting to processed rest.",
        },
      ],
      dryRun: [
        {
          label: "head = [1,2,3,4,5], k=2",
          lines: [
            "Check k=2 nodes exist from 1: yes (1,2)",
            "Recursively call reverseKGroup(3, 2)",
            "  Check k=2 from 3: yes (3,4)",
            "  Recursively call reverseKGroup(5, 2)",
            "    Check k=2 from 5: only 1 node, return 5 as-is",
            "  Reverse 3,4: connect to 5. Result: 4->3->5",
            "Reverse 1,2: connect to (4->3->5). Result: 2->1->4->3->5 ✓",
          ],
        },
      ],
      timeComplexity: "O(n)",
      timeWhy: "Each node processed once.",
      spaceComplexity: "O(n/k) recursion stack",
      spaceWhy: "Recursive calls for each group.",
      weaknesses: ["Recursion stack space; can be converted to iterative for O(1) space."],
      mistakes: [
        {
          bug: "Didn't check if k nodes exist first",
          why: "Would reverse incomplete group incorrectly.",
        },
        {
          bug: "Wrong order: reversed before checking rest",
          why: "Must know what to connect reversed group to.",
        },
      ],
      quiz: {
        question: "Why check k nodes exist first?",
        options: ["Optimization", "Incomplete groups should NOT be reversed", "Style", "Required by recursion"],
        answer: 1,
      },
      pausePrompt: "Trace [1,2,3,4,5] with k=3. What's the result?",
    },
  ],
  visualSummary: "Brute: array O(n) space. Optimal: recursive in-place O(n/k) stack space.",
  fixTheCode: {
    brokenCode: `ListNode reverseKGroup(ListNode head, int k) {
    ListNode node = head;
    for (int i = 0; i < k; i++) {
        if (node == null) return head;
        node = node.next;
    }

    ListNode curr = head;
    ListNode prev = null;  // BUG: Should be recursive call result!
    for (int i = 0; i < k; i++) {
        ListNode next = curr.next;
        curr.next = prev;
        prev = curr;
        curr = next;
    }

    head.next = reverseKGroup(node, k);  // BUG: Should connect during reversal
    return prev;
}`,
    bugs: [
      "Sets prev = null instead of recursive result.",
      "Connects rest AFTER reversal instead of using it as initial prev.",
    ],
    fixedCode: `ListNode reverseKGroup(ListNode head, int k) {
    ListNode node = head;
    for (int i = 0; i < k; i++) {
        if (node == null) return head;
        node = node.next;
    }

    ListNode prev = reverseKGroup(node, k);  // FIX: Get rest's new head first
    ListNode curr = head;
    for (int i = 0; i < k; i++) {
        ListNode next = curr.next;
        curr.next = prev;
        prev = curr;
        curr = next;
    }

    return prev;
}`,
    debugSteps: [
      "Broken: disconnects groups, wrong final structure",
      "Fixed: correctly connects each reversed group to the next",
    ],
  },
  timedMinutes: 30,
  timedPrompt: "Code k-group reversal in 30 minutes.",
  masteryQuiz: [
    {
      category: "technique",
      question: "Why recursive call before reversing?",
      options: ["Style", "Need rest's new head to connect current group's reversal", "Required", "Faster"],
      answer: 1,
    },
  ],
  takeaways: [
    "Check k nodes exist before reversing.",
    "Recursively process rest first, get new head.",
    "Reverse current group, connect to processed rest.",
  ],
  relatedPatterns: [
    "Reverse Linked List (base reversal technique)",
  ],
};
