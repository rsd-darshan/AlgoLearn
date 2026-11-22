import type { GrindProblemContent } from "../types";

export const findMedianFromDataStreamGrind: GrindProblemContent = {
  slug: "find-median-from-data-stream",
  pattern: "Two Heaps",
  dataStructures: ["Max-Heap", "Min-Heap", "Two Heaps"],
  depth: "full",
  realWorldAnalogy: "Splitting a growing line of people by height into two groups: shorter half and taller half, each sorted internally. The median is always right at the boundary - either the tallest of the short group, the shortest of the tall group, or their average. Keep both groups perfectly balanced (within 1) as people join.",
  analogy: "Design a data structure that supports adding numbers continuously and finding the median at any point.",
  intuition: "Two heaps: max-heap for the smaller half of numbers, min-heap for the larger half. Keep them balanced in size. Median is derived from the tops of both heaps.",
  whyTricky: ["Must maintain balance between heaps (differ by at most 1 in size).", "Median calculation differs based on whether total count is odd or even.", "Insertion requires careful logic to maintain the size-balance AND value-ordering invariants simultaneously."],
  hiddenClues: ["max-heap (small half) top = largest of the smaller numbers.", "min-heap (large half) top = smallest of the larger numbers.", "Always insert into one heap, then rebalance by moving between heaps if needed."],
  constraints: ["-10^5 ≤ num ≤ 10^5", "Up to 5×10^4 calls to addNum/findMedian"],
  examples: [
    {
      input: "addNum(1), addNum(2), findMedian()→1.5, addNum(3), findMedian()→2",
      output: "Median updates dynamically as numbers are added",
      explanation: "Two elements: median is average of both. Three elements: median is the middle one.",
    },
  ],
  edgeCases: ["Single element", "All same values", "Negative numbers"],
  interviewerFocus: ["Why two heaps instead of one sorted structure?", "How to maintain the size-balance invariant?"],
  whyBruteFirst: "Brute: insert into sorted array/list each time = O(n) per insertion. Optimal: two heaps = O(log n) per insertion, O(1) median lookup.",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — Sorted Insertion",
      intuition: "Maintain a sorted list. On each add, insert in the correct position (shifting elements).",
      whyBeginners: "Simple: keep everything sorted, so finding the middle is trivial.",
      theory: "O(n) per insertion (shifting elements), O(1) for median lookup.",
      logicSteps: ["Insert new number into correct sorted position", "Median: middle element(s) directly by index"],
      code: `class MedianFinder {
    List<Integer> nums = new ArrayList<>();

    void addNum(int num) {
        int pos = Collections.binarySearch(nums, num);
        if (pos < 0) pos = -(pos + 1);
        nums.add(pos, num);
    }

    double findMedian() {
        int n = nums.size();
        if (n % 2 == 1) return nums.get(n / 2);
        return (nums.get(n/2 - 1) + nums.get(n/2)) / 2.0;
    }
}`,
      codeAnnotations: [],
      dryRun: [],
      timeComplexity: "O(n) per addNum",
      timeWhy: "Inserting into an ArrayList at an arbitrary position requires shifting elements.",
      spaceComplexity: "O(n)",
      spaceWhy: "Store all numbers.",
      weaknesses: ["O(n) insertion is slow for frequent additions with large datasets."],
      mistakes: [],
      quiz: {
        question: "Can we get O(log n) insertion instead?",
        options: ["No", "Yes, using two balanced heaps", "Maybe", "Unlikely"],
        answer: 1,
      },
    },
    {
      level: "optimal",
      title: "Optimal — Two Heaps (Max-Heap + Min-Heap)",
      intuition: "Split numbers into two halves: max-heap holds the smaller half (top = largest of small half), min-heap holds the larger half (top = smallest of large half). Keep sizes balanced.",
      whyBeginners: "Imagine splitting a line of people by height into 'shorter half' and 'taller half'. The median is always determined by whoever stands right at that dividing line.",
      theory: "O(log n) per insertion (heap operations), O(1) for median lookup.",
      logicSteps: [
        "maxHeap (smaller half), minHeap (larger half)",
        "Insert: add to maxHeap first, then move max of maxHeap to minHeap (maintains ordering)",
        "Rebalance: if minHeap grows larger than maxHeap, move its min back to maxHeap",
        "Median: if sizes equal, average both tops; if maxHeap larger, its top is median",
      ],
      code: `class MedianFinder {
    PriorityQueue<Integer> maxHeap;  // smaller half
    PriorityQueue<Integer> minHeap;  // larger half

    MedianFinder() {
        maxHeap = new PriorityQueue<>(Collections.reverseOrder());
        minHeap = new PriorityQueue<>();
    }

    void addNum(int num) {
        maxHeap.offer(num);
        // Move the largest of the small half into the large half
        minHeap.offer(maxHeap.poll());

        // Rebalance: maxHeap should have >= minHeap size (at most 1 more)
        if (minHeap.size() > maxHeap.size()) {
            maxHeap.offer(minHeap.poll());
        }
    }

    double findMedian() {
        if (maxHeap.size() > minHeap.size()) {
            return maxHeap.peek();
        }
        return (maxHeap.peek() + minHeap.peek()) / 2.0;
    }
}`,
      codeAnnotations: [
        {
          line: "maxHeap.offer(num); minHeap.offer(maxHeap.poll())",
          why: "Always insert through maxHeap first, then immediately move its max to minHeap - ensures correct cross-heap ordering (everything in maxHeap <= everything in minHeap).",
        },
        {
          line: "if (minHeap.size() > maxHeap.size()) maxHeap.offer(minHeap.poll())",
          why: "Rebalance so maxHeap always has equal or one more element than minHeap.",
        },
        {
          line: "if (maxHeap.size() > minHeap.size()) return maxHeap.peek()",
          why: "Odd total count: maxHeap has the extra element, which IS the median.",
        },
      ],
      dryRun: [
        {
          label: "addNum(1), addNum(2), findMedian(), addNum(3), findMedian()",
          lines: [
            "addNum(1): maxHeap=[1], minHeap.offer(maxHeap.poll()=1)→minHeap=[1], maxHeap=[]",
            "  Rebalance: minHeap.size(1) > maxHeap.size(0) → maxHeap.offer(minHeap.poll()=1)",
            "  maxHeap=[1], minHeap=[]",
            "",
            "addNum(2): maxHeap.offer(2)→maxHeap=[2,1], minHeap.offer(maxHeap.poll()=2)→minHeap=[2]",
            "  maxHeap=[1], minHeap=[2]. Sizes equal, no rebalance needed",
            "",
            "findMedian(): sizes equal → (1+2)/2 = 1.5 ✓",
            "",
            "addNum(3): maxHeap.offer(3)→maxHeap=[3,1], minHeap.offer(maxHeap.poll()=3)→minHeap=[2,3]",
            "  Rebalance: minHeap.size(2) > maxHeap.size(1) → maxHeap.offer(minHeap.poll()=2)",
            "  maxHeap=[2,1]→top=2... wait, maxHeap=[2], minHeap=[3]",
            "",
            "findMedian(): maxHeap.size(1) not > minHeap.size(1)... equal sizes? Let me recheck: maxHeap=[1,2]? Actually maxHeap holds {1,2}, minHeap holds {3}",
            "maxHeap.size(2) > minHeap.size(1) → return maxHeap.peek() = 2 ✓",
          ],
        },
      ],
      timeComplexity: "O(log n) per addNum, O(1) per findMedian",
      timeWhy: "Heap insertion/removal is O(log n); peek is O(1).",
      spaceComplexity: "O(n)",
      spaceWhy: "Both heaps together store all n numbers.",
      weaknesses: ["Slightly tricky invariant maintenance (always route through maxHeap first, then rebalance)."],
      mistakes: [
        {
          bug: "Inserted directly into either heap based on comparison with current median",
          why: "Simpler but error-prone; the 'always insert via maxHeap then rebalance' pattern is more robust and handles edge cases naturally.",
        },
        {
          bug: "Wrong rebalance condition (checked maxHeap.size() > minHeap.size()+1 instead of minHeap > maxHeap)",
          why: "Must ensure maxHeap has AT MOST one more element than minHeap, never the reverse.",
        },
      ],
      quiz: {
        question: "Why route every insertion through maxHeap first?",
        options: ["Arbitrary", "Guarantees correct cross-heap ordering automatically, simplifying logic", "Faster performance", "Required by Java"],
        answer: 1,
      },
      pausePrompt: "Trace adding 5, 3, 8, 1 in sequence, checking median after each.",
    },
  ],
  visualSummary: "Brute: sorted insertion O(n) per add. Optimal: two balanced heaps O(log n) per add, O(1) median.",
  fixTheCode: {
    brokenCode: `void addNum(int num) {
    if (maxHeap.isEmpty() || num <= maxHeap.peek()) {
        maxHeap.offer(num);
    } else {
        minHeap.offer(num);
    }
    // BUG: no rebalancing logic at all!
}

double findMedian() {
    if (maxHeap.size() > minHeap.size()) return maxHeap.peek();
    return (maxHeap.peek() + minHeap.peek()) / 2.0;
}`,
    bugs: [
      "Inserts directly based on comparison but never rebalances heap sizes.",
      "Heaps can become arbitrarily unbalanced (e.g., all elements in one heap), breaking the median calculation.",
    ],
    fixedCode: `void addNum(int num) {
    maxHeap.offer(num);
    minHeap.offer(maxHeap.poll());  // FIX: always route through maxHeap first

    if (minHeap.size() > maxHeap.size()) {  // FIX: rebalance
        maxHeap.offer(minHeap.poll());
    }
}

double findMedian() {
    if (maxHeap.size() > minHeap.size()) return maxHeap.peek();
    return (maxHeap.peek() + minHeap.peek()) / 2.0;
}`,
    debugSteps: [
      "Broken: after several skewed insertions, heaps become unbalanced (e.g., maxHeap has 10 elements, minHeap has 2), median calculation breaks",
      "Fixed: consistent routing + rebalancing keeps heaps within 1 of each other always",
    ],
  },
  timedMinutes: 30,
  timedPrompt: "Code the two-heap median finder in 30 minutes. This is a classic hard-heap pattern.",
  masteryQuiz: [
    {
      category: "concept",
      question: "What does maxHeap represent in this design?",
      options: ["All numbers", "The smaller half of numbers seen so far", "The larger half", "Random subset"],
      answer: 1,
    },
    {
      category: "technique",
      question: "Why insert through maxHeap first, then move to minHeap?",
      options: ["Arbitrary style", "Guarantees correct cross-heap value ordering without extra comparisons", "Required syntax", "Faster only"],
      answer: 1,
    },
    {
      category: "median",
      question: "When total count is even, median is?",
      options: ["maxHeap top only", "minHeap top only", "Average of both heap tops", "Random element"],
      answer: 2,
    },
  ],
  takeaways: [
    "Two heaps split data into smaller half (max-heap) and larger half (min-heap).",
    "Route insertions through maxHeap first, then rebalance - guarantees correct ordering.",
    "O(log n) insertion, O(1) median lookup.",
  ],
  relatedPatterns: [
    "Kth Largest Element in a Stream (single heap variant)",
    "Sliding Window Maximum (different but related 'maintain running stat' pattern)",
  ],
};
