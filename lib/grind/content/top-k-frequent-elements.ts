import type { GrindProblemContent } from "../types";

export const topKFrequentElementsGrind: GrindProblemContent = {
  slug: "top-k-frequent-elements",
  pattern: "Heap / Bucket Sort",
  dataStructures: ["HashMap", "Min-Heap", "PriorityQueue"],
  depth: "full",
  realWorldAnalogy:
    "You're organizing a concert. You have a list of songs people requested. Song A was requested 5 times. Song B was 3 times. Song C was 2 times. You want to play the 2 most popular songs (A and B). How do you identify them quickly?",
  analogy:
    "Given an array of numbers and a value k, find the k most frequently occurring numbers. Return them in any order.",
  intuition:
    "Count how many times each number appears, then return the k numbers that appear most often.",
  whyTricky: [
    "How do you COUNT frequencies efficiently? HashMap!",
    "How do you find the TOP K without sorting everything? Heap or bucket sort.",
    "Heap approach: O(n log k). Bucket sort approach: O(n). Which is better?",
  ],
  hiddenClues: [
    "Frequency count is step 1. Use HashMap.",
    "Once you have frequencies, find top k. A min-heap of size k works perfectly.",
    "Alternative: bucket sort by frequency (1, 2, 3... occurrences).",
  ],
  constraints: [
    "1 ≤ nums.length ≤ 10^5",
    "-10^4 ≤ nums[i] ≤ 10^4",
    "1 ≤ k ≤ unique numbers",
  ],
  examples: [
    {
      input: "nums = [1,1,1,2,2,3], k = 2",
      output: "[1,2]",
      explanation: "1 appears 3 times, 2 appears 2 times. These are the 2 most frequent.",
    },
    {
      input: "nums = [1], k = 1",
      output: "[1]",
      explanation: "Only one number, it's the most frequent.",
    },
  ],
  edgeCases: [
    "k equals the number of unique elements → return all unique numbers",
    "All numbers have same frequency → any k numbers work",
    "Single element array → return that element",
  ],
  interviewerFocus: [
    "Can you explain why a min-heap of size k works here?",
    "What's the time complexity and why?",
    "How would you approach this differently with bucket sort?",
    "Is there a way to do this without a heap?",
  ],
  whyBruteFirst:
    "The brute force is: count frequencies, sort by frequency (O(n log n)), return top k. It works! Then we optimize: 'do we really need to sort ALL frequencies? We only need top k!' That's when a heap shines.",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — Sort by Frequency",
      intuition: "Count frequency of each number, sort by frequency (descending), return the first k.",
      whyBeginners: "Simple: count, sort, pick top k. Conceptually clear.",
      theory: "HashMap to count, Collections.sort to sort by frequency.",
      logicSteps: [
        "Step 1: Count frequency of each number using HashMap",
        "Step 2: Convert HashMap to a list of (number, frequency) pairs",
        "Step 3: Sort by frequency in descending order",
        "Step 4: Return the first k numbers",
      ],
      code: `int[] topKFrequent(int[] nums, int k) {
    // Step 1: Count frequencies
    Map<Integer, Integer> count = new HashMap<>();
    for (int num : nums) {
        count.put(num, count.getOrDefault(num, 0) + 1);
    }

    // Step 2: Convert to list of pairs and sort by frequency
    List<Integer> unique = new ArrayList<>(count.keySet());
    Collections.sort(unique, (a, b) -> count.get(b) - count.get(a));

    // Step 3: Return top k
    int[] result = new int[k];
    for (int i = 0; i < k; i++) {
        result[i] = unique.get(i);
    }
    return result;
}`,
      codeAnnotations: [
        {
          line: "count.getOrDefault(num, 0) + 1",
          why: "If num not in map, default to 0, then add 1. Clever one-liner!",
        },
        {
          line: "count.get(b) - count.get(a)",
          why: "Comparator: if freq(b) > freq(a), b comes first (descending order).",
        },
        {
          line: "for (int i = 0; i < k; i++)",
          why: "First k elements are the k most frequent.",
        },
      ],
      dryRun: [
        {
          label: "nums = [1,1,1,2,2,3], k = 2",
          lines: [
            "count = {1:3, 2:2, 3:1}",
            "unique = [1, 2, 3]",
            "After sort by frequency: [1, 2, 3] (1 has freq 3, 2 has freq 2, 3 has freq 1)",
            "Return first 2: [1, 2]",
          ],
        },
      ],
      timeComplexity: "O(n log n)",
      timeWhy: "Counting is O(n). Sorting is O(n log n) where n = number of unique elements. Sorting dominates.",
      spaceComplexity: "O(n)",
      spaceWhy: "HashMap stores all unique numbers and their frequencies.",
      weaknesses: [
        "We sort ALL unique numbers, but we only need top k.",
        "Wasteful for small k and large number of unique elements.",
      ],
      mistakes: [
        {
          bug: "Used ascending sort instead of descending",
          why: "You'd return the k LEAST frequent instead of most frequent.",
        },
      ],
      quiz: {
        question: "Why is this O(n log n) and not faster?",
        options: [
          "Counting takes O(n log n)",
          "Sorting all unique elements takes O(n log n)",
          "HashMap insertion is O(log n)",
          "Finding k takes O(log n)",
        ],
        answer: 1,
      },
    },
    {
      level: "optimal",
      title: "Optimal — Min-Heap of Size K",
      intuition: "Maintain a min-heap of size k containing the most frequent elements. As you iterate through frequencies, keep only the top k.",
      whyBeginners: "Instead of sorting all, use a min-heap. Only keep k largest. When k+1 elements try to enter, the smallest one gets evicted.",
      theory: "Priority Queue (min-heap): always pops the smallest element. Keep size k.",
      logicSteps: [
        "Step 1: Count frequency of each number",
        "Step 2: Create a min-heap (by frequency)",
        "Step 3: Add each (frequency, number) to heap",
        "Step 4: If heap size > k, remove the min-frequency element",
        "Step 5: Return remaining k elements",
      ],
      code: `int[] topKFrequent(int[] nums, int k) {
    // Step 1: Count frequencies
    Map<Integer, Integer> count = new HashMap<>();
    for (int num : nums) {
        count.put(num, count.getOrDefault(num, 0) + 1);
    }

    // Step 2: Min-heap ordered by frequency (smallest first)
    PriorityQueue<Integer> heap = new PriorityQueue<>(
        (a, b) -> count.get(a) - count.get(b)
    );

    // Step 3 & 4: Add elements, keep only top k
    for (int num : count.keySet()) {
        heap.offer(num);
        if (heap.size() > k) {
            heap.poll();  // Remove element with smallest frequency
        }
    }

    // Step 5: Build result
    int[] result = new int[k];
    int i = k - 1;
    while (!heap.isEmpty()) {
        result[i--] = heap.poll();
    }
    return result;
}`,
      codeAnnotations: [
        {
          line: "count.get(a) - count.get(b)",
          why: "Min-heap: if freq(a) < freq(b), a has higher priority (comes out first).",
        },
        {
          line: "heap.offer(num)",
          why: "Add to heap. Heap automatically maintains min-heap property.",
        },
        {
          line: "if (heap.size() > k) heap.poll()",
          why: "If heap exceeds k, remove the element with minimum frequency.",
        },
        {
          line: "while (!heap.isEmpty())",
          why: "Remaining k elements are the k most frequent.",
        },
      ],
      dryRun: [
        {
          label: "nums = [1,1,1,2,2,3], k = 2",
          lines: [
            "count = {1:3, 2:2, 3:1}",
            "heap = [] (initially empty)",
            "",
            "Process 1: freq=3, heap=[1]",
            "Process 2: freq=2, heap=[2,1] (min-heap, 2 is min)",
            "Process 3: freq=1, heap=[3,1,2], size>k so poll → heap=[1,2]",
            "",
            "Poll all: [2, 1] → reversed → [1, 2]",
          ],
        },
      ],
      timeComplexity: "O(n log k)",
      timeWhy: "Counting is O(n). For each unique element (max n), add to heap O(log k). Total = O(n log k). Much better than O(n log n) when k << n.",
      spaceComplexity: "O(n)",
      spaceWhy: "HashMap stores all frequencies. Heap stores k elements.",
      weaknesses: [
        "More complex than sorting approach.",
        "Only better when k is significantly smaller than n.",
      ],
      mistakes: [
        {
          bug: "Used max-heap instead of min-heap",
          why: "Max-heap would evict the largest, keeping the smallest k frequencies.",
        },
        {
          bug: "Forgot to maintain size k",
          why: "Your heap would grow to include all elements, defeating the purpose.",
        },
      ],
      quiz: {
        question: "Why maintain a min-heap of size k?",
        options: [
          "Min-heap is always faster",
          "Min-heap keeps track of top k by removing smallest",
          "Heap size k means O(log k) operations",
          "Both B and C",
        ],
        answer: 3,
      },
      pausePrompt: "Before coding: if k=2, freq values are [3,2,1], how does a min-heap of size 2 maintain the top 2?",
    },
  ],
  visualSummary: "Brute force: Sort all (O(n log n)). Optimal: Min-heap size k (O(n log k)). Savings multiply when k is small.",
  fixTheCode: {
    brokenCode: `int[] topKFrequent(int[] nums, int k) {
    Map<Integer, Integer> count = new HashMap<>();
    for (int num : nums) {
        count.put(num, count.getOrDefault(num, 0) + 1);
    }

    // BUG: Using max-heap instead of min-heap!
    PriorityQueue<Integer> heap = new PriorityQueue<>(
        (a, b) -> count.get(b) - count.get(a)  // Reversed!
    );

    for (int num : count.keySet()) {
        heap.offer(num);
        if (heap.size() > k) {
            heap.poll();
        }
    }

    int[] result = new int[k];
    int i = 0;
    while (!heap.isEmpty()) {
        result[i++] = heap.poll();
    }
    return result;
}`,
    bugs: [
      "Used max-heap (count.get(b) - count.get(a)) instead of min-heap.",
      "Max-heap removes the LARGEST frequency, keeping the smallest k.",
    ],
    fixedCode: `int[] topKFrequent(int[] nums, int k) {
    Map<Integer, Integer> count = new HashMap<>();
    for (int num : nums) {
        count.put(num, count.getOrDefault(num, 0) + 1);
    }

    // FIX: Use min-heap (count.get(a) - count.get(b))
    PriorityQueue<Integer> heap = new PriorityQueue<>(
        (a, b) -> count.get(a) - count.get(b)  // Correct!
    );

    for (int num : count.keySet()) {
        heap.offer(num);
        if (heap.size() > k) {
            heap.poll();  // Remove the minimum frequency element
        }
    }

    int[] result = new int[k];
    int i = k - 1;
    while (!heap.isEmpty()) {
        result[i--] = heap.poll();
    }
    return result;
}`,
    debugSteps: [
      "Test: [1,1,1,2,2,3], k=2 → With max-heap: you'd get [3,2] or [2,3] (wrong!)",
      "Test: [1,1,1,2,2,3], k=2 → With min-heap: you get [1,2] (correct!)",
      "The order of subtraction in the comparator determines max vs min-heap",
    ],
  },
  timedMinutes: 25,
  timedPrompt: "Code the min-heap solution in 25 minutes. Explain why min-heap size k is optimal.",
  masteryQuiz: [
    {
      category: "concept",
      question: "Why use a min-heap of size k instead of max-heap of all elements?",
      options: [
        "Min-heap is always faster",
        "Min-heap keeps only top k, evicting smallest frequencies",
        "Max-heap would require sorting",
        "Min-heap uses less memory",
      ],
      answer: 1,
    },
    {
      category: "technique",
      question: "What does heap.poll() do when heap size > k?",
      options: [
        "Removes a random element",
        "Removes the smallest frequency element",
        "Removes the largest frequency element",
        "Removes the most recent element",
      ],
      answer: 1,
    },
    {
      category: "complexity",
      question: "When is min-heap better than sorting?",
      options: [
        "Always",
        "When k is much smaller than number of unique elements",
        "When k equals n",
        "Never, sorting is always better",
      ],
      answer: 1,
    },
  ],
  takeaways: [
    "Min-heap of size k is powerful for 'top k' problems.",
    "Always maintain heap size ≤ k by polling when it exceeds k.",
    "Comparator determines min vs max-heap: (a,b) → (freq(a) - freq(b)) is min-heap.",
    "Time complexity O(n log k) is much better than O(n log n) when k << n.",
  ],
  relatedPatterns: [
    "Valid Anagram (frequency counting)",
    "Kth Largest Element (also uses heaps)",
    "Least Frequent K Elements (similar, but find k smallest frequencies)",
  ],
};
