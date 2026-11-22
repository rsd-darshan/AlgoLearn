import type { GrindProblemContent } from "../types";

export const linkedListCycleGrind: GrindProblemContent = {
  slug: "linked-list-cycle",
  pattern: "Floyd Cycle Detection",
  dataStructures: ["Linked List", "Two Pointers"],
  depth: "full",
  realWorldAnalogy: "Two runners on a track: one fast, one slow. If track loops, fast catches slow. If no loop, fast reaches end first.",
  analogy: "Detect if linked list has a cycle.",
  intuition: "Slow/fast pointers. If they meet, cycle exists. If fast reaches null, no cycle.",
  whyTricky: ["Must handle null checks for fast.next.next."],
  hiddenClues: ["Fast moves 2x speed. If cycle, they'll meet."],
  constraints: ["0 ≤ n ≤ 10^4"],
  examples: [
    {
      input: "head with cycle",
      output: "true",
      explanation: "Cycle detected.",
    },
  ],
  edgeCases: ["No cycle", "Single node self-loop"],
  interviewerFocus: ["Why Floyd's algorithm works?", "Space complexity advantage?"],
  whyBruteFirst: "Brute: HashSet tracks visited = O(n) space. Floyd: O(1) space.",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — HashSet",
      intuition: "Track visited nodes. If revisit, cycle exists.",
      whyBeginners: "Simple: remember nodes seen.",
      theory: "O(n) space.",
      logicSteps: ["Traverse, add to set", "If node already in set, cycle"],
      code: `boolean hasCycle(ListNode head) {
    Set<ListNode> visited = new HashSet<>();
    ListNode curr = head;
    while (curr != null) {
        if (visited.contains(curr)) return true;
        visited.add(curr);
        curr = curr.next;
    }
    return false;
}`,
      codeAnnotations: [],
      dryRun: [],
      timeComplexity: "O(n)",
      timeWhy: "Visit each node once.",
      spaceComplexity: "O(n)",
      spaceWhy: "HashSet.",
      weaknesses: ["Uses extra space."],
      mistakes: [],
      quiz: {
        question: "Can we use O(1) space?",
        options: ["No", "Yes, Floyd's algorithm", "Maybe", "Unlikely"],
        answer: 1,
      },
    },
    {
      level: "optimal",
      title: "Optimal — Floyd's Cycle Detection",
      intuition: "Slow/fast pointers. If cycle, they meet.",
      whyBeginners: "Fast catches slow if looping (like track race).",
      theory: "O(n) time, O(1) space.",
      logicSteps: [
        "Slow moves 1, fast moves 2",
        "If they meet, cycle exists",
        "If fast reaches null, no cycle",
      ],
      code: `boolean hasCycle(ListNode head) {
    ListNode slow = head, fast = head;

    while (fast != null && fast.next != null) {
        slow = slow.next;
        fast = fast.next.next;

        if (slow == fast) return true;
    }

    return false;
}`,
      codeAnnotations: [
        {
          line: "fast != null && fast.next != null",
          why: "Prevent null pointer exception.",
        },
        {
          line: "if (slow == fast) return true",
          why: "Pointers meet means cycle.",
        },
      ],
      dryRun: [],
      timeComplexity: "O(n)",
      timeWhy: "Linear traversal.",
      spaceComplexity: "O(1)",
      spaceWhy: "Only two pointers.",
      weaknesses: [],
      mistakes: [
        {
          bug: "Didn't check fast.next != null",
          why: "NullPointerException on fast.next.next.",
        },
      ],
      quiz: {
        question: "Why does fast catch slow in cycle?",
        options: [
          "Random",
          "Fast moves 2x, gains 1 on slow each iteration in cycle",
          "Speed advantage",
          "Coincidence",
        ],
        answer: 1,
      },
    },
  ],
  visualSummary: "Brute: HashSet O(n) space. Optimal: Floyd's O(1) space.",
  fixTheCode: {
    brokenCode: `boolean hasCycle(ListNode head) {
    ListNode slow = head, fast = head;
    while (fast != null) {  // BUG: Missing fast.next check
        slow = slow.next;
        fast = fast.next.next;  // NullPointerException risk!
        if (slow == fast) return true;
    }
    return false;
}`,
    bugs: ["Missing fast.next != null check.", "Would throw NPE."],
    fixedCode: `boolean hasCycle(ListNode head) {
    ListNode slow = head, fast = head;
    while (fast != null && fast.next != null) {  // FIX: Check both
        slow = slow.next;
        fast = fast.next.next;
        if (slow == fast) return true;
    }
    return false;
}`,
    debugSteps: ["Broken: NPE on odd-length lists", "Fixed: safe traversal"],
  },
  timedMinutes: 15,
  timedPrompt: "Code Floyd's algorithm in 15 minutes.",
  masteryQuiz: [
    {
      category: "concept",
      question: "Why Floyd's works?",
      options: ["Magic", "Fast gains on slow by 1 each step in cycle", "Random chance", "Always true"],
      answer: 1,
    },
  ],
  takeaways: [
    "Slow/fast pointers detect cycles.",
    "O(1) space vs O(n) HashSet.",
    "Fast catches slow if cycle exists.",
  ],
  relatedPatterns: [
    "Find the Duplicate Number (same technique)",
  ],
};
