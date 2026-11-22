import type { GrindProblemContent } from "../types";

export const slidingWindowMaximumGrind: GrindProblemContent = {
  slug: "sliding-window-maximum",
  pattern: "Deque / Monotonic Queue",
  dataStructures: ["Deque", "Sliding Window", "Monotonic Deque"],
  depth: "full",
  realWorldAnalogy:
    "You're watching a continuous stream of temperature readings in a fixed time window (e.g., last 5 minutes). As each new reading comes in, you want to know the hottest temperature in that window. When the window shifts, the oldest reading leaves. Use a deque to keep track of indices in descending order of values—remember the index of the max, and remove old ones outside the window.",
  analogy:
    "Given an array and a window size k, find the maximum element in each sliding window of size k.",
  intuition:
    "Use a deque storing indices in decreasing order of values. For each new element, remove indices outside window. Remove smaller indices from back (they'll never be max). Add new index. Front always has max for current window.",
  whyTricky: [
    "Brute force: each window calculates max = O(nk).",
    "Deque approach is O(n) because each element added/removed once.",
    "Key insight: use deque to track potential maxima in order.",
  ],
  hiddenClues: [
    "Deque stores INDICES, not values.",
    "Sorted in decreasing order of VALUES at those indices.",
    "Remove indices outside window from front.",
    "Remove smaller values from back before adding new index.",
    "Front index always points to max in current window.",
  ],
  constraints: [
    "1 ≤ nums.length ≤ 10^5",
    "-10^4 ≤ nums[i] ≤ 10^4",
    "1 ≤ k ≤ nums.length",
  ],
  examples: [
    {
      input: "nums = [1,3,-1,-3,5,3,6,7], k = 3",
      output: "[3,3,5,5,6,7]",
      explanation:
        "Windows: [1,3,-1]=3, [3,-1,-3]=3, [-1,-3,5]=5, [-3,5,3]=5, [5,3,6]=6, [3,6,7]=7",
    },
    {
      input: "nums = [1], k = 1",
      output: "[1]",
      explanation: "Only one window.",
    },
  ],
  edgeCases: [
    "k = 1 → entire array",
    "All elements same → same max in each window",
    "Strictly decreasing → max is first element of each window",
  ],
  interviewerFocus: [
    "Why use a deque instead of PriorityQueue?",
    "Explain the decreasing order invariant.",
    "Why store indices, not values?",
    "What's the time complexity?",
  ],
  whyBruteFirst:
    "Brute force: each window finds max = O(n × k). Better: deque maintains potential maxima = O(n).",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — Max Per Window",
      intuition:
        "For each window of size k, find the maximum element. Move window one position at a time.",
      whyBeginners:
        "Straightforward: slide the window, and at each position, scan the window to find max.",
      theory: "n windows × O(k) per window = O(nk).",
      logicSteps: [
        "For each starting position i (0 to n-k):",
        "  Find max in window [i, i+k-1]",
        "  Add to result",
      ],
      code: `int[] maxSlidingWindow(int[] nums, int k) {
    int[] result = new int[nums.length - k + 1];

    for (int i = 0; i <= nums.length - k; i++) {
        int max = Integer.MIN_VALUE;

        // Find max in window [i, i+k-1]
        for (int j = i; j < i + k; j++) {
            max = Math.max(max, nums[j]);
        }

        result[i] = max;
    }

    return result;
}`,
      codeAnnotations: [
        {
          line: "for (int i = 0; i <= nums.length - k; i++)",
          why: "n - k + 1 windows.",
        },
        {
          line: "for (int j = i; j < i + k; j++)",
          why: "Scan window for max.",
        },
      ],
      dryRun: [
        {
          label: "nums = [1,3,-1,-3,5,3,6,7], k = 3",
          lines: [
            "i=0: window [1,3,-1], max=3",
            "i=1: window [3,-1,-3], max=3",
            "i=2: window [-1,-3,5], max=5",
            "i=3: window [-3,5,3], max=5",
            "i=4: window [5,3,6], max=6",
            "i=5: window [3,6,7], max=7",
            "result = [3,3,5,5,6,7] ✓",
          ],
        },
      ],
      timeComplexity: "O(nk)",
      timeWhy: "n windows × O(k) per window.",
      spaceComplexity: "O(1)",
      spaceWhy: "Only a few variables (output doesn't count).",
      weaknesses: [
        "Slow for large k (k close to n means O(n²)).",
        "Doesn't reuse work across windows.",
      ],
      mistakes: [
        {
          bug: "Wrong loop bounds",
          why: "Should go to n - k + 1.",
        },
      ],
      quiz: {
        question: "Number of windows?",
        options: [
          "n",
          "k",
          "n - k",
          "n - k + 1",
        ],
        answer: 3,
      },
    },
    {
      level: "optimal",
      title: "Optimal — Monotonic Deque",
      intuition:
        "Use a deque to store indices. Maintain decreasing order of values. Remove indices outside window. Front always has max.",
      whyBeginners:
        "Think of deque as a 'remember the candidates for max' list. Keep candidates in order (best first). Forget old candidates (outside window) and bad candidates (smaller than new).",
      theory:
        "Deque maintains indices in decreasing order of values. Each index added/removed once = O(n).",
      logicSteps: [
        "Step 1: Create deque, iterate through array",
        "Step 2: Remove indices outside window from front",
        "Step 3: Remove indices from back (smaller values) while new value larger",
        "Step 4: Add new index to back",
        "Step 5: Add front index to result (when window full)",
      ],
      code: `int[] maxSlidingWindow(int[] nums, int k) {
    Deque<Integer> deque = new LinkedList<>();
    int[] result = new int[nums.length - k + 1];

    for (int i = 0; i < nums.length; i++) {
        // Step 2: Remove indices outside window from front
        while (!deque.isEmpty() && deque.peekFirst() < i - k + 1) {
            deque.pollFirst();
        }

        // Step 3: Remove smaller values from back
        while (!deque.isEmpty() && nums[deque.peekLast()] < nums[i]) {
            deque.pollLast();
        }

        // Step 4: Add current index
        deque.addLast(i);

        // Step 5: Add max to result (when window full)
        if (i >= k - 1) {
            result[i - k + 1] = nums[deque.peekFirst()];
        }
    }

    return result;
}`,
      codeAnnotations: [
        {
          line: "while (!deque.isEmpty() && deque.peekFirst() < i - k + 1)",
          why: "Remove indices that are now outside window.",
        },
        {
          line: "while (!deque.isEmpty() && nums[deque.peekLast()] < nums[i])",
          why: "Remove smaller indices from back (they'll never be max before i).",
        },
        {
          line: "deque.addLast(i)",
          why: "Add new index.",
        },
        {
          line: "if (i >= k - 1) result[i - k + 1] = nums[deque.peekFirst()]",
          why: "When window is full, front has max.",
        },
      ],
      dryRun: [
        {
          label: "nums = [1,3,-1,-3,5,3,6,7], k = 3",
          lines: [
            "i=0 (1): deque=[0], window not full",
            "i=1 (3): remove nothing, remove 0 (1<3), deque=[1], window not full",
            "i=2 (-1): keep 1 (3>-1), add 2, deque=[1,2], full! result[0]=nums[1]=3",
            "",
            "i=3 (-3): remove 2 (outside), keep 1, add 3, deque=[1,3], result[1]=nums[1]=3",
            "",
            "i=4 (5): remove nothing, remove 1,3 (smaller), add 4, deque=[4], result[2]=nums[4]=5",
            "",
            "i=5 (3): keep 4, add 5, deque=[4,5], result[3]=nums[4]=5",
            "",
            "i=6 (6): remove 5 (smaller), add 6, deque=[4,6], result[4]=nums[4]=6",
            "",
            "i=7 (7): remove 4,6 (smaller), add 7, deque=[7], result[5]=nums[7]=7",
            "",
            "result = [3,3,5,5,6,7] ✓",
          ],
        },
      ],
      timeComplexity: "O(n)",
      timeWhy: "Each index added to deque once and removed once.",
      spaceComplexity: "O(k)",
      spaceWhy: "Deque stores at most k indices.",
      weaknesses: [
        "Concept is tricky: monotonic deque.",
        "But very efficient.",
      ],
      mistakes: [
        {
          bug: "Removed from front but forgot condition < i - k + 1",
          why: "Would remove indices still in window.",
        },
        {
          bug: "Used >= instead of < when checking front",
          why: "Off-by-one in window boundary.",
        },
        {
          bug: "Added to result before window full",
          why: "First window might not be size k.",
        },
      ],
      quiz: {
        question: "Why remove indices from back?",
        options: [
          "They're old",
          "They're smaller than current; won't be max before current leaves window",
          "Deque requires it",
          "Memory optimization",
        ],
        answer: 1,
      },
      pausePrompt: "Manually trace [1,3,-1], k=3. Build deque step by step.",
    },
  ],
  visualSummary:
    "Brute force: max per window O(nk). Optimal: monotonic deque O(n) tracking candidates.",
  fixTheCode: {
    brokenCode: `int[] maxSlidingWindow(int[] nums, int k) {
    Deque<Integer> deque = new LinkedList<>();
    int[] result = new int[nums.length - k + 1];

    for (int i = 0; i < nums.length; i++) {
        // BUG: No removal of outside indices!

        while (!deque.isEmpty() && nums[deque.peekLast()] < nums[i]) {
            deque.pollLast();
        }

        deque.addLast(i);

        // BUG: Always add, even before window full!
        result[i] = nums[deque.peekFirst()];
    }

    return result;
}`,
    bugs: [
      "Doesn't remove indices outside window from front.",
      "Adds to result before window is full (array out of bounds).",
      "Produces wrong answer or crashes.",
    ],
    fixedCode: `int[] maxSlidingWindow(int[] nums, int k) {
    Deque<Integer> deque = new LinkedList<>();
    int[] result = new int[nums.length - k + 1];

    for (int i = 0; i < nums.length; i++) {
        // FIX: Remove indices outside window from front
        while (!deque.isEmpty() && deque.peekFirst() < i - k + 1) {
            deque.pollFirst();
        }

        while (!deque.isEmpty() && nums[deque.peekLast()] < nums[i]) {
            deque.pollLast();
        }

        deque.addLast(i);

        // FIX: Add to result only when window is full
        if (i >= k - 1) {
            result[i - k + 1] = nums[deque.peekFirst()];
        }
    }

    return result;
}`,
    debugSteps: [
      "Broken: crashes or wrong values",
      "Fixed: correctly maintains monotonic deque and result array",
    ],
  },
  timedMinutes: 35,
  timedPrompt: "Code the monotonic deque solution in 35 minutes. Watch window boundaries.",
  masteryQuiz: [
    {
      category: "concept",
      question: "What does deque store?",
      options: [
        "Window values in order",
        "Indices in decreasing order of values",
        "Sorted array",
        "Max element",
      ],
      answer: 1,
    },
    {
      category: "technique",
      question: "Why remove from back?",
      options: [
        "Deque operation",
        "Smaller values won't be max before leaving window",
        "Always remove back",
        "Memory",
      ],
      answer: 1,
    },
    {
      category: "complexity",
      question: "Why is deque O(n)?",
      options: [
        "Each operation O(1)",
        "Each index added/removed at most once",
        "k is constant",
        "Deque inherently fast",
      ],
      answer: 1,
    },
  ],
  takeaways: [
    "Monotonic deque: indices in decreasing order of values.",
    "Remove front: indices outside window.",
    "Remove back: smaller values (won't be max before leaving).",
    "Front always has max of current window.",
  ],
  relatedPatterns: [
    "Best Time to Buy and Sell Stock (tracking max/min)",
    "Trapping Rain Water (max on both sides)",
  ],
};
