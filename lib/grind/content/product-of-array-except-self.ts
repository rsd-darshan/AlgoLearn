import type { GrindProblemContent } from "../types";

export const productOfArrayExceptSelfGrind: GrindProblemContent = {
  slug: "product-of-array-except-self",
  pattern: "Prefix / Suffix Product",
  dataStructures: ["Array Prefix", "Array Suffix"],
  depth: "full",
  realWorldAnalogy:
    "Imagine a factory assembly line where each station has a number of products per hour. You want to know: for each station, how many products would be produced if you removed just that station? You multiply all the OTHERS around it.",
  analogy:
    "For each position in the array, calculate the product of ALL other numbers (not including itself).",
  intuition:
    "For nums=[1,2,3,4], result=[2*3*4, 1*3*4, 1*2*4, 1*2*3] = [24,12,8,6]. For each index, multiply everything to its left and everything to its right.",
  whyTricky: [
    "You could just divide: product of all / each number. But what if there's a zero?",
    "Naive approach: for each element, multiply all others = O(n²). Too slow.",
    "The aha moment: use prefix and suffix products in O(n) time!",
  ],
  hiddenClues: [
    "Prefix: product of all numbers to the left.",
    "Suffix: product of all numbers to the right.",
    "Result[i] = prefix[i-1] * suffix[i+1]",
  ],
  constraints: [
    "2 ≤ nums.length ≤ 10^5",
    "-30 ≤ nums[i] ≤ 30",
    "The product of any prefix or suffix is guaranteed to fit in a 32-bit integer",
  ],
  examples: [
    {
      input: "nums = [1,2,3,4]",
      output: "[24,12,8,6]",
      explanation: "[2*3*4, 1*3*4, 1*2*4, 1*2*3]",
    },
    {
      input: "nums = [-1,1,0,-3,3]",
      output: "[0,0,9,0,0]",
      explanation: "Zero makes most products 0. Only middle value is 9.",
    },
  ],
  edgeCases: [
    "Array with zero → most results will be zero",
    "Array with negative numbers → watch signs",
    "All positive → all results positive",
  ],
  interviewerFocus: [
    "Can you do this without division?",
    "Can you do this in O(n) time and O(1) extra space (output array doesn't count)?",
    "Walk me through the prefix/suffix approach step by step.",
  ],
  whyBruteFirst:
    "Brute force: for each index, loop through all others and multiply = O(n²). Works, but slow. Then you realize: multiply ALL, then divide? But division fails with zeros. Then: prefix × suffix!",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — Two Nested Loops",
      intuition: "For each position, loop through all other positions and multiply them.",
      whyBeginners: "Direct translation of the problem: for each index, multiply everything else.",
      theory: "Two nested loops: outer picks the 'skip' index, inner multiplies all others.",
      logicSteps: [
        "For each index i:",
        "  Set result[i] = 1",
        "  For each index j (where j ≠ i):",
        "    Multiply result[i] by nums[j]",
      ],
      code: `int[] productExceptSelf(int[] nums) {
    int n = nums.length;
    int[] result = new int[n];

    // For each index i
    for (int i = 0; i < n; i++) {
        result[i] = 1;

        // Multiply all elements except nums[i]
        for (int j = 0; j < n; j++) {
            if (i != j) {  // Skip the current index
                result[i] *= nums[j];
            }
        }
    }
    return result;
}`,
      codeAnnotations: [
        {
          line: "if (i != j)",
          why: "Skip the element at index i we're calculating for.",
        },
        {
          line: "result[i] *= nums[j]",
          why: "Multiply by all OTHER elements.",
        },
      ],
      dryRun: [
        {
          label: "nums = [1,2,3,4]",
          lines: [
            "i=0: result[0] = 1 * 2 * 3 * 4 = 24",
            "i=1: result[1] = 1 * 3 * 4 = 12",
            "i=2: result[2] = 1 * 2 * 4 = 8",
            "i=3: result[3] = 1 * 2 * 3 = 6",
            "Return [24, 12, 8, 6]",
          ],
        },
      ],
      timeComplexity: "O(n²)",
      timeWhy: "Outer loop n times, inner loop n-1 times each. Total = n × (n-1) = O(n²).",
      spaceComplexity: "O(1)",
      spaceWhy: "Only use output array (doesn't count). No extra space.",
      weaknesses: ["Very slow for large arrays (n=100,000 means 10 billion operations!)"],
      mistakes: [
        {
          bug: "Forgot if (i != j) check",
          why: "You'd include nums[i] in the product, which is wrong.",
        },
      ],
      quiz: {
        question: "Why is this O(n²)?",
        options: [
          "Only one loop",
          "Two nested loops: for each element, loop through all others",
          "Multiplication is O(n)",
          "Memory allocation is O(n²)",
        ],
        answer: 1,
      },
    },
    {
      level: "optimal",
      title: "Optimal — Prefix & Suffix Products",
      intuition: "For each position, multiply: (product of all left) × (product of all right). Build these in two passes!",
      whyBeginners: "Split the multiplication into two parts: left side and right side. Do one pass for left, one pass for right, then combine!",
      theory: "prefix[i] = product of all elements to the left of i. suffix[i] = product of all elements to the right of i. Result[i] = prefix[i] * suffix[i].",
      logicSteps: [
        "Step 1: Build prefix array (product of all elements to the left)",
        "Step 2: Build suffix array (product of all elements to the right)",
        "Step 3: For each index, result = prefix * suffix",
      ],
      code: `int[] productExceptSelf(int[] nums) {
    int n = nums.length;

    // Step 1: Build prefix array
    int[] prefix = new int[n];
    prefix[0] = 1;  // Nothing to the left of index 0
    for (int i = 1; i < n; i++) {
        prefix[i] = prefix[i-1] * nums[i-1];  // Product up to (but not including) i
    }

    // Step 2: Build suffix array
    int[] suffix = new int[n];
    suffix[n-1] = 1;  // Nothing to the right of last index
    for (int i = n-2; i >= 0; i--) {
        suffix[i] = suffix[i+1] * nums[i+1];  // Product from (but not including) i
    }

    // Step 3: Combine
    int[] result = new int[n];
    for (int i = 0; i < n; i++) {
        result[i] = prefix[i] * suffix[i];
    }
    return result;
}`,
      codeAnnotations: [
        {
          line: "prefix[0] = 1",
          why: "No elements to the left of index 0, so product is 1 (identity).",
        },
        {
          line: "prefix[i] = prefix[i-1] * nums[i-1]",
          why: "Prefix up to i is: (prefix up to i-1) times nums[i-1].",
        },
        {
          line: "suffix[n-1] = 1",
          why: "No elements to the right of last index, so product is 1.",
        },
        {
          line: "suffix[i] = suffix[i+1] * nums[i+1]",
          why: "Suffix from i is: nums[i+1] times (suffix from i+1).",
        },
        {
          line: "result[i] = prefix[i] * suffix[i]",
          why: "Product of all except i = (all left) × (all right).",
        },
      ],
      dryRun: [
        {
          label: "nums = [1,2,3,4]",
          lines: [
            "Step 1: Build prefix",
            "  prefix[0] = 1 (nothing left)",
            "  prefix[1] = 1 * 1 = 1 (just nums[0]=1)",
            "  prefix[2] = 1 * 2 = 2 (nums[0]*nums[1]=1*2)",
            "  prefix[3] = 2 * 3 = 6 (nums[0]*nums[1]*nums[2]=1*2*3)",
            "  prefix = [1, 1, 2, 6]",
            "",
            "Step 2: Build suffix",
            "  suffix[3] = 1 (nothing right)",
            "  suffix[2] = 1 * 4 = 4 (just nums[3]=4)",
            "  suffix[1] = 4 * 3 = 12 (nums[2]*nums[3]=3*4)",
            "  suffix[0] = 12 * 2 = 24 (nums[1]*nums[2]*nums[3]=2*3*4)",
            "  suffix = [24, 12, 4, 1]",
            "",
            "Step 3: Combine",
            "  result[0] = prefix[0] * suffix[0] = 1 * 24 = 24",
            "  result[1] = prefix[1] * suffix[1] = 1 * 12 = 12",
            "  result[2] = prefix[2] * suffix[2] = 2 * 4 = 8",
            "  result[3] = prefix[3] * suffix[3] = 6 * 1 = 6",
            "  result = [24, 12, 8, 6]",
          ],
        },
      ],
      timeComplexity: "O(n)",
      timeWhy: "Three passes through the array: build prefix O(n), build suffix O(n), combine O(n). Total = 3n = O(n).",
      spaceComplexity: "O(n)",
      spaceWhy: "Two extra arrays: prefix and suffix (each size n). Result array doesn't count.",
      weaknesses: [
        "Uses O(n) extra space. Can we do better?",
        "Yes! Use result array to store prefix, then compute suffix on-the-fly.",
      ],
      mistakes: [
        {
          bug: "Started prefix[0] = nums[0]",
          why: "prefix[0] should be 1 (product of nothing). This shifts everything.",
        },
        {
          bug: "Used nums[i] instead of nums[i-1] in prefix loop",
          why: "prefix[i] should be product UP TO i, not including i.",
        },
      ],
      quiz: {
        question: "What should prefix[0] be and why?",
        options: [
          "nums[0] (first element)",
          "1 (identity, nothing to the left)",
          "0 (no elements exist)",
          "Undefined",
        ],
        answer: 1,
      },
      pausePrompt: "Before reading the dry run: manually build prefix and suffix for [2, 3, 4, 5].",
    },
  ],
  visualSummary: "Brute force: O(n²) nested loops. Optimal: O(n) using prefix × suffix product.",
  fixTheCode: {
    brokenCode: `int[] productExceptSelf(int[] nums) {
    int n = nums.length;
    int[] prefix = new int[n];
    prefix[0] = nums[0];  // BUG: should be 1!

    for (int i = 1; i < n; i++) {
        prefix[i] = prefix[i-1] * nums[i-1];
    }

    int[] suffix = new int[n];
    suffix[n-1] = 1;
    for (int i = n-2; i >= 0; i--) {
        suffix[i] = suffix[i+1] * nums[i+1];
    }

    int[] result = new int[n];
    for (int i = 0; i < n; i++) {
        result[i] = prefix[i] * suffix[i];
    }
    return result;
}`,
    bugs: [
      "prefix[0] = nums[0] instead of 1. Prefix should be product of elements to the LEFT, and there's nothing left of index 0!",
      "This shifts all prefix values and breaks the algorithm.",
    ],
    fixedCode: `int[] productExceptSelf(int[] nums) {
    int n = nums.length;
    int[] prefix = new int[n];
    prefix[0] = 1;  // FIX: identity, nothing to the left

    for (int i = 1; i < n; i++) {
        prefix[i] = prefix[i-1] * nums[i-1];
    }

    int[] suffix = new int[n];
    suffix[n-1] = 1;
    for (int i = n-2; i >= 0; i--) {
        suffix[i] = suffix[i+1] * nums[i+1];
    }

    int[] result = new int[n];
    for (int i = 0; i < n; i++) {
        result[i] = prefix[i] * suffix[i];
    }
    return result;
}`,
    debugSteps: [
      "Test [1,2,3,4] → Broken: prefix[0]=1 shifts everything, result is wrong",
      "Test [1,2,3,4] → Fixed: prefix[0]=1 correct, result=[24,12,8,6] ✓",
      "Key insight: prefix[0] must be 1 (identity product)",
    ],
  },
  timedMinutes: 20,
  timedPrompt: "Code the prefix/suffix solution in 20 minutes. Explain how prefix and suffix work together.",
  masteryQuiz: [
    {
      category: "concept",
      question: "What is prefix[i]?",
      options: [
        "Product of all elements",
        "Product of all elements to the LEFT of i (not including i)",
        "Product of all elements to the RIGHT of i",
        "Sum of elements before i",
      ],
      answer: 1,
    },
    {
      category: "technique",
      question: "Why must prefix[0] = 1?",
      options: [
        "No elements exist at position 0",
        "No elements to the LEFT of position 0 (identity product)",
        "We want the product to start from 0",
        "It's arbitrary, any number works",
      ],
      answer: 1,
    },
    {
      category: "complexity",
      question: "Time complexity of optimal solution?",
      options: [
        "O(n²)",
        "O(n) — three passes: prefix, suffix, combine",
        "O(n log n)",
        "O(1)",
      ],
      answer: 1,
    },
  ],
  takeaways: [
    "Prefix/suffix products split work into left and right parts.",
    "result[i] = (all left) × (all right) = prefix[i] × suffix[i]",
    "Initialize prefix[0]=1, suffix[n-1]=1 (identity elements).",
    "Can optimize space by reusing result array for prefix, compute suffix on-the-fly.",
  ],
  relatedPatterns: [
    "Valid Anagram (frequency counting)",
    "Maximum Product Subarray (similar prefix/suffix idea)",
  ],
};
