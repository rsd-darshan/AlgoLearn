import type { GrindProblemContent } from "../types";

export const kthLargestElementInAStreamGrind: GrindProblemContent = {
  slug: "kth-largest-element-in-a-stream",
  pattern: "Min Heap",
  dataStructures: ["Min-Heap", "PriorityQueue"],
  depth: "full",
  realWorldAnalogy: "A leaderboard that only keeps the top k scores. When a new score comes in, if it's better than the WORST score currently kept, kick out the worst and add the new one. The worst of the top-k is always sitting at the front (min-heap).",
  analogy: "Design a class that finds the kth largest element in a stream of numbers, supporting continuous add() operations.",
  intuition: "Maintain a min-heap of size k. The heap's smallest element (top) is the kth largest overall. New elements: add, then evict the smallest if heap exceeds size k.",
  whyTricky: ["Counter-intuitive: use MIN-heap (not max) to track the kth LARGEST.", "Must maintain exactly size k, evicting smallest when exceeding."],
  hiddenClues: ["Min-heap of size k: top is always the kth largest among elements seen.", "Add: push new value, if size > k, pop smallest."],
  constraints: ["1 ≤ k ≤ 10^4", "Stream can have up to 10^4 calls to add()"],
  examples: [
    {
      input: "k=3, nums=[4,5,8,2], add(3)→4, add(5)→5, add(10)→5, add(9)→8, add(4)→8",
      output: "Sequence of kth largest after each add",
      explanation: "Heap maintains top 3 elements; top of min-heap is always 3rd largest.",
    },
  ],
  edgeCases: ["Fewer than k elements added so far", "Duplicate values"],
  interviewerFocus: ["Why min-heap for kth LARGEST?", "Why size exactly k?"],
  whyBruteFirst: "Brute: store all elements, sort on each query = O(n log n) per call. Optimal: min-heap of size k, O(log k) per add.",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — Sort on Every Query",
      intuition: "Store all elements in a list. On each add, insert and sort, return kth from the end.",
      whyBeginners: "Simple: keep everything, sort whenever you need the answer.",
      theory: "O(n log n) per add call.",
      logicSteps: ["Store all elements", "On add: insert, sort, return element at position (size-k)"],
      code: `class KthLargest {
    List<Integer> nums = new ArrayList<>();
    int k;

    KthLargest(int k, int[] nums) {
        this.k = k;
        for (int n : nums) this.nums.add(n);
    }

    int add(int val) {
        nums.add(val);
        Collections.sort(nums);
        return nums.get(nums.size() - k);
    }
}`,
      codeAnnotations: [],
      dryRun: [],
      timeComplexity: "O(n log n) per add",
      timeWhy: "Sort entire list on every call.",
      spaceComplexity: "O(n)",
      spaceWhy: "Store all elements ever seen.",
      weaknesses: ["Very slow for many add() calls - resorts everything each time."],
      mistakes: [],
      quiz: {
        question: "Can we avoid resorting everything?",
        options: ["No", "Yes, maintain a size-k min-heap", "Maybe", "Unlikely"],
        answer: 1,
      },
    },
    {
      level: "optimal",
      title: "Optimal — Size-k Min-Heap",
      intuition: "Keep only the top k elements in a min-heap. The heap's minimum (top) is the kth largest overall.",
      whyBeginners: "Think of a VIP list of size k. The 'least VIP' person in that list (smallest) is exactly the kth best overall - anyone worse doesn't matter.",
      theory: "O(log k) per add operation.",
      logicSteps: [
        "Initialize min-heap, add all initial nums, trim to size k",
        "add(val): push val, if size > k, pop smallest",
        "Return heap top (smallest in the top-k = kth largest overall)",
      ],
      code: `class KthLargest {
    PriorityQueue<Integer> minHeap;
    int k;

    KthLargest(int k, int[] nums) {
        this.k = k;
        minHeap = new PriorityQueue<>();
        for (int n : nums) {
            add(n);
        }
    }

    int add(int val) {
        minHeap.offer(val);
        if (minHeap.size() > k) {
            minHeap.poll();  // Remove smallest, keep only top k
        }
        return minHeap.peek();  // Smallest in top-k = kth largest overall
    }
}`,
      codeAnnotations: [
        {
          line: "minHeap.offer(val)",
          why: "Add the new value to the heap.",
        },
        {
          line: "if (minHeap.size() > k) minHeap.poll()",
          why: "Evict the smallest when we exceed k elements, keeping only the top k.",
        },
        {
          line: "return minHeap.peek()",
          why: "The smallest among the top-k IS the kth largest overall.",
        },
      ],
      dryRun: [
        {
          label: "k=3, nums=[4,5,8,2], add(3)",
          lines: [
            "Initial adds: 4→heap[4], 5→heap[4,5], 8→heap[4,5,8], 2→push 2, size=4>3, pop 4→heap[5,8]... wait recompute",
            "add(4): heap=[4], size=1<=3, peek=4",
            "add(5): heap=[4,5], size=2<=3, peek=4",
            "add(8): heap=[4,5,8], size=3<=3, peek=4",
            "add(2): heap=[2,4,5,8], size=4>3, poll smallest(2), heap=[4,5,8], peek=4",
            "",
            "add(3): heap=[3,4,5,8], size=4>3, poll smallest(3), heap=[4,5,8], peek=4",
            "Return 4 ✓ (3rd largest among {2,3,4,5,8} is 4)",
          ],
        },
      ],
      timeComplexity: "O(log k)",
      timeWhy: "Heap operations (offer/poll) are O(log k) since heap size is bounded by k.",
      spaceComplexity: "O(k)",
      spaceWhy: "Heap stores at most k elements.",
      weaknesses: [],
      mistakes: [
        {
          bug: "Used max-heap instead of min-heap",
          why: "Max-heap top would be the LARGEST, not the kth largest.",
        },
        {
          bug: "Forgot to trim heap size after adding",
          why: "Heap would grow unbounded, losing the O(log k) efficiency.",
        },
      ],
      quiz: {
        question: "Why min-heap, not max-heap?",
        options: ["Arbitrary", "Min-heap's top (smallest of top-k) equals the kth largest overall", "Max-heap doesn't work", "Performance"],
        answer: 1,
      },
    },
  ],
  visualSummary: "Brute: sort every call O(n log n). Optimal: size-k min-heap O(log k) per add.",
  fixTheCode: {
    brokenCode: `int add(int val) {
    minHeap.offer(val);
    // BUG: Missing size check! Heap grows unbounded.
    return minHeap.peek();
}`,
    bugs: [
      "Never trims heap back to size k.",
      "peek() would return the overall minimum ever added, not the kth largest.",
    ],
    fixedCode: `int add(int val) {
    minHeap.offer(val);
    if (minHeap.size() > k) {  // FIX: trim to size k
        minHeap.poll();
    }
    return minHeap.peek();
}`,
    debugSteps: [
      "Broken: heap grows indefinitely, peek() returns wrong (too small) value",
      "Fixed: heap stays at size k, peek() correctly returns kth largest",
    ],
  },
  timedMinutes: 15,
  timedPrompt: "Code the size-k min-heap solution in 15 minutes.",
  masteryQuiz: [
    {
      category: "concept",
      question: "Why does min-heap top equal kth largest?",
      options: ["Coincidence", "It's the smallest among the top-k largest values, i.e., exactly the kth largest", "Max heap would be same", "Arbitrary choice"],
      answer: 1,
    },
  ],
  takeaways: [
    "Min-heap of size k tracks the top-k largest elements.",
    "Heap's minimum (top) IS the kth largest overall.",
    "Trim heap to size k after every insertion.",
  ],
  relatedPatterns: [
    "Kth Largest Element in an Array (related, but batch not streaming)",
    "K Closest Points to Origin (similar size-k heap technique)",
  ],
};
