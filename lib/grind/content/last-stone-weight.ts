import type { GrindProblemContent } from "../types";

export const lastStoneWeightGrind: GrindProblemContent = {
  slug: "last-stone-weight",
  pattern: "Max Heap",
  dataStructures: ["Max-Heap", "PriorityQueue"],
  depth: "full",
  realWorldAnalogy: "Two boulders smash together; the heavier one survives with reduced weight (difference), the lighter one is destroyed. Repeat with the two heaviest remaining boulders until at most one remains.",
  analogy: "Repeatedly smash the two heaviest stones together (difference survives) until at most one stone remains. Return its weight (0 if none remain).",
  intuition: "Max-heap gives instant access to the two heaviest stones. Pop both, push back the difference (if nonzero). Repeat.",
  whyTricky: ["Java's PriorityQueue is min-heap by default - need a custom comparator for max-heap behavior.", "Must handle the case where difference is 0 (stones fully cancel)."],
  hiddenClues: ["Max-heap: poll() gives largest each time.", "Pop two, compute |y-x|, push back if nonzero."],
  constraints: ["1 ≤ stones.length ≤ 30", "1 ≤ stones[i] ≤ 1000"],
  examples: [
    {
      input: "stones = [2,7,4,1,8,1]",
      output: "1",
      explanation: "8-7=1, 4-2=2, 1-1=0, 2-1=1. Result: 1.",
    },
  ],
  edgeCases: ["Single stone → return it", "All stones equal → eventually 0"],
  interviewerFocus: ["Why max-heap over sorting repeatedly?", "How create max-heap in Java?"],
  whyBruteFirst: "Brute: sort array each time to find two largest = O(n log n) per operation, O(n² log n) total. Max-heap: O(log n) per operation.",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — Sort Repeatedly",
      intuition: "Sort the array, take the two largest, compute difference, add back, repeat.",
      whyBeginners: "Simple: keep sorting to find the top two each round.",
      theory: "O(n log n) per round, O(n) rounds = O(n² log n) total.",
      logicSteps: ["Sort array descending", "Take first two, compute difference", "Remove both, add difference back if nonzero, repeat"],
      code: `int lastStoneWeight(int[] stones) {
    List<Integer> list = new ArrayList<>();
    for (int s : stones) list.add(s);

    while (list.size() > 1) {
        Collections.sort(list, Collections.reverseOrder());
        int first = list.remove(0);
        int second = list.remove(0);
        int diff = first - second;
        if (diff > 0) list.add(diff);
    }

    return list.isEmpty() ? 0 : list.get(0);
}`,
      codeAnnotations: [],
      dryRun: [],
      timeComplexity: "O(n² log n)",
      timeWhy: "Sort (O(n log n)) repeated up to n times.",
      spaceComplexity: "O(n)",
      spaceWhy: "Store all stones.",
      weaknesses: ["Resorting entire list every round is wasteful."],
      mistakes: [],
      quiz: {
        question: "Can we avoid resorting every round?",
        options: ["No", "Yes, use a max-heap for O(log n) access to top elements", "Maybe", "Unlikely"],
        answer: 1,
      },
    },
    {
      level: "optimal",
      title: "Optimal — Max-Heap",
      intuition: "Max-heap gives instant access to the two heaviest stones without resorting everything.",
      whyBeginners: "A max-heap is like a bag that always hands you the heaviest stone first when you reach in.",
      theory: "O(n log n) total: n insertions/removals, each O(log n).",
      logicSteps: [
        "Build max-heap from all stones (use reverse comparator since Java PQ is min-heap by default)",
        "While heap has more than 1 element:",
        "  Pop two heaviest, compute difference",
        "  If nonzero, push back",
        "Return remaining stone's weight or 0",
      ],
      code: `int lastStoneWeight(int[] stones) {
    PriorityQueue<Integer> maxHeap = new PriorityQueue<>(Collections.reverseOrder());
    for (int s : stones) maxHeap.offer(s);

    while (maxHeap.size() > 1) {
        int first = maxHeap.poll();   // Heaviest
        int second = maxHeap.poll();  // Second heaviest
        int diff = first - second;
        if (diff > 0) {
            maxHeap.offer(diff);
        }
    }

    return maxHeap.isEmpty() ? 0 : maxHeap.poll();
}`,
      codeAnnotations: [
        {
          line: "new PriorityQueue<>(Collections.reverseOrder())",
          why: "Java's PriorityQueue is min-heap by default; reverseOrder() makes it max-heap.",
        },
        {
          line: "if (diff > 0) maxHeap.offer(diff)",
          why: "Only push back if stones don't perfectly cancel (diff=0 means both destroyed).",
        },
      ],
      dryRun: [
        {
          label: "stones = [2,7,4,1,8,1]",
          lines: [
            "maxHeap = [8,7,4,2,1,1]",
            "poll 8, poll 7: diff=1, push 1. heap=[4,2,1,1,1]",
            "poll 4, poll 2: diff=2, push 2. heap=[2,1,1,1]",
            "poll 2, poll 1: diff=1, push 1. heap=[1,1,1]",
            "poll 1, poll 1: diff=0, don't push. heap=[1]",
            "size=1, stop. Return 1 ✓",
          ],
        },
      ],
      timeComplexity: "O(n log n)",
      timeWhy: "n insertions to build heap, up to n pop/push cycles, each O(log n).",
      spaceComplexity: "O(n)",
      spaceWhy: "Heap stores all stones.",
      weaknesses: [],
      mistakes: [
        {
          bug: "Used default PriorityQueue without reverseOrder()",
          why: "Would create min-heap, giving smallest stones instead of largest.",
        },
        {
          bug: "Always pushed difference, even when 0",
          why: "Would add unnecessary 0-weight 'stones' to heap.",
        },
      ],
      quiz: {
        question: "Why Collections.reverseOrder()?",
        options: ["Style", "Java PriorityQueue defaults to min-heap; need to reverse for max-heap behavior", "Required by problem", "Performance"],
        answer: 1,
      },
    },
  ],
  visualSummary: "Brute: sort repeatedly O(n² log n). Optimal: max-heap O(n log n).",
  fixTheCode: {
    brokenCode: `int lastStoneWeight(int[] stones) {
    PriorityQueue<Integer> heap = new PriorityQueue<>();  // BUG: default is min-heap!
    for (int s : stones) heap.offer(s);

    while (heap.size() > 1) {
        int first = heap.poll();
        int second = heap.poll();
        int diff = first - second;
        if (diff > 0) heap.offer(diff);
    }

    return heap.isEmpty() ? 0 : heap.poll();
}`,
    bugs: [
      "Uses default min-heap instead of max-heap.",
      "poll() would return smallest stones first, not the two heaviest.",
    ],
    fixedCode: `int lastStoneWeight(int[] stones) {
    PriorityQueue<Integer> heap = new PriorityQueue<>(Collections.reverseOrder());  // FIX
    for (int s : stones) heap.offer(s);

    while (heap.size() > 1) {
        int first = heap.poll();
        int second = heap.poll();
        int diff = first - second;
        if (diff > 0) heap.offer(diff);
    }

    return heap.isEmpty() ? 0 : heap.poll();
}`,
    debugSteps: [
      "Broken: smashes smallest stones together instead of largest, wrong final answer",
      "Fixed: correctly identifies and smashes the two heaviest stones each round",
    ],
  },
  timedMinutes: 15,
  timedPrompt: "Code the max-heap solution in 15 minutes.",
  masteryQuiz: [
    {
      category: "concept",
      question: "Java's default PriorityQueue is?",
      options: ["Max-heap", "Min-heap", "Neither, unordered", "Depends on JVM"],
      answer: 1,
    },
  ],
  takeaways: [
    "Max-heap gives O(log n) access to the two heaviest elements repeatedly.",
    "Use Collections.reverseOrder() for max-heap behavior in Java.",
    "Only push back nonzero differences.",
  ],
  relatedPatterns: [
    "Kth Largest Element in a Stream (min-heap variant)",
    "K Closest Points to Origin (heap-based selection)",
  ],
};
