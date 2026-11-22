import type { GrindProblemContent } from "../types";

export const mergeKSortedListsGrind: GrindProblemContent = {
  slug: "merge-k-sorted-lists",
  pattern: "Heap / Divide and Conquer",
  dataStructures: ["Min-Heap", "Linked List", "Divide and Conquer"],
  depth: "full",
  realWorldAnalogy: "Merging k sorted queues. Use a min-heap: always take smallest from all queue fronts. Or divide and conquer: merge pairs, then merge results.",
  analogy: "Merge k sorted linked lists into one sorted list.",
  intuition: "Min-heap holds one node from each list. Extract min, add its next to heap. Repeat.",
  whyTricky: ["Naive: merge one at a time = O(kn). Heap: O(n log k).", "Divide and conquer also works: O(n log k)."],
  hiddenClues: ["Min-heap always has smallest available from each list.", "Extract min, push its next."],
  constraints: ["0 ≤ k ≤ 10^4", "0 ≤ total nodes ≤ 10^4"],
  examples: [
    {
      input: "lists = [[1,4,5],[1,3,4],[2,6]]",
      output: "[1,1,2,3,4,4,5,6]",
      explanation: "All merged sorted.",
    },
  ],
  edgeCases: ["Empty lists array", "Some lists empty"],
  interviewerFocus: ["Why min-heap?", "Alternative: divide and conquer?"],
  whyBruteFirst: "Brute: merge lists one by one = O(kn) total. Heap: O(n log k).",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — Sequential Merge",
      intuition: "Merge first two, then merge result with third, etc.",
      whyBeginners: "Simple: repeatedly merge two at a time.",
      theory: "O(kn) total.",
      logicSteps: ["Merge lists[0] and lists[1]", "Merge result with lists[2]", "Continue..."],
      code: `ListNode mergeKLists(ListNode[] lists) {
    if (lists.length == 0) return null;
    ListNode result = lists[0];
    for (int i = 1; i < lists.length; i++) {
        result = mergeTwo(result, lists[i]);
    }
    return result;
}

private ListNode mergeTwo(ListNode l1, ListNode l2) {
    ListNode dummy = new ListNode(0);
    ListNode curr = dummy;
    while (l1 != null && l2 != null) {
        if (l1.val <= l2.val) {
            curr.next = l1; l1 = l1.next;
        } else {
            curr.next = l2; l2 = l2.next;
        }
        curr = curr.next;
    }
    curr.next = l1 != null ? l1 : l2;
    return dummy.next;
}`,
      codeAnnotations: [],
      dryRun: [],
      timeComplexity: "O(kn)",
      timeWhy: "k merges, each up to O(n) total nodes processed.",
      spaceComplexity: "O(1)",
      spaceWhy: "Only pointers (excluding result).",
      weaknesses: ["Inefficient: each merge processes growing result."],
      mistakes: [],
      quiz: {
        question: "Total time for k sequential merges?",
        options: ["O(n)", "O(kn)", "O(n log k)", "O(k)"],
        answer: 1,
      },
    },
    {
      level: "optimal",
      title: "Optimal — Min-Heap",
      intuition: "Heap holds one node from each list. Extract min, push its next.",
      whyBeginners: "Heap always gives you the smallest available option instantly.",
      theory: "O(n log k): n total nodes, each heap operation O(log k).",
      logicSteps: [
        "Add head of each list to min-heap",
        "Extract min, add to result",
        "Push extracted node's next to heap",
        "Repeat until heap empty",
      ],
      code: `ListNode mergeKLists(ListNode[] lists) {
    PriorityQueue<ListNode> heap = new PriorityQueue<>((a, b) -> a.val - b.val);

    for (ListNode list : lists) {
        if (list != null) heap.offer(list);
    }

    ListNode dummy = new ListNode(0);
    ListNode curr = dummy;

    while (!heap.isEmpty()) {
        ListNode node = heap.poll();
        curr.next = node;
        curr = curr.next;

        if (node.next != null) {
            heap.offer(node.next);
        }
    }

    return dummy.next;
}`,
      codeAnnotations: [
        {
          line: "PriorityQueue<ListNode> heap = new PriorityQueue<>((a, b) -> a.val - b.val)",
          why: "Min-heap ordered by node value.",
        },
        {
          line: "if (node.next != null) heap.offer(node.next)",
          why: "Push next node from same list.",
        },
      ],
      dryRun: [
        {
          label: "lists = [[1,4],[1,3]]",
          lines: [
            "heap = [1(list1), 1(list2)]",
            "poll 1(list1), push 4(list1). result=[1]",
            "poll 1(list2), push 3(list2). result=[1,1]",
            "poll 3(list2), no next. result=[1,1,3]",
            "poll 4(list1), no next. result=[1,1,3,4]",
          ],
        },
      ],
      timeComplexity: "O(n log k)",
      timeWhy: "n total nodes, heap operations O(log k) each.",
      spaceComplexity: "O(k)",
      spaceWhy: "Heap holds at most k nodes.",
      weaknesses: ["Requires understanding heap operations."],
      mistakes: [
        {
          bug: "Forgot to check null before adding to heap",
          why: "Empty lists shouldn't be added.",
        },
      ],
      quiz: {
        question: "Why O(log k) per operation?",
        options: ["Random", "Heap size is k", "Array size", "List length"],
        answer: 1,
      },
    },
  ],
  visualSummary: "Brute: sequential O(kn). Optimal: min-heap O(n log k).",
  fixTheCode: {
    brokenCode: `ListNode mergeKLists(ListNode[] lists) {
    PriorityQueue<ListNode> heap = new PriorityQueue<>((a, b) -> a.val - b.val);
    for (ListNode list : lists) {
        heap.offer(list);  // BUG: Might add null!
    }
    // ...
}`,
    bugs: ["Adds null lists to heap, causes NullPointerException."],
    fixedCode: `ListNode mergeKLists(ListNode[] lists) {
    PriorityQueue<ListNode> heap = new PriorityQueue<>((a, b) -> a.val - b.val);
    for (ListNode list : lists) {
        if (list != null) heap.offer(list);  // FIX: Check null
    }
    // ...
}`,
    debugSteps: ["Broken: NPE on null list", "Fixed: skips null lists"],
  },
  timedMinutes: 30,
  timedPrompt: "Code min-heap merge in 30 minutes.",
  masteryQuiz: [
    {
      category: "complexity",
      question: "Why min-heap better than sequential?",
      options: ["Style", "O(n log k) vs O(kn)", "Memory", "Simpler code"],
      answer: 1,
    },
  ],
  takeaways: [
    "Min-heap efficiently finds smallest across k lists.",
    "O(n log k) beats sequential O(kn).",
    "Push next node after extracting min.",
  ],
  relatedPatterns: [
    "Merge Two Sorted Lists (base case)",
    "Find Median from Data Stream (heap usage)",
  ],
};
