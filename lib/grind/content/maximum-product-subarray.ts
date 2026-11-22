import type { GrindProblemContent } from "../types";

export const maximumProductSubarrayGrind: GrindProblemContent = {
  slug: "maximum-product-subarray",
  pattern: "DP",
  dataStructures: ["Dynamic Programming"],
  depth: "full",
  realWorldAnalogy: "Multiplying a sequence of numbers where some are negative - a single negative number flips a positive product to negative, but TWO negatives flip it back to positive! You must track BOTH the best (max) and worst (min) product ending at each position, since a very negative number could become the best if multiplied by another negative.",
  analogy: "Given an array of integers, find the contiguous subarray with the largest product.",
  intuition: "Unlike sum (where only max matters), for PRODUCTS you must track both max AND min ending at each position - a large negative times a new negative becomes a large positive.",
  whyTricky: ["A negative number can flip min to become the new max (and vice versa) - must swap/consider both when current number is negative.", "Zero resets everything - product including a zero is always zero, breaking the chain."],
  hiddenClues: ["Track maxSoFar and minSoFar ending at current position.", "If current number is negative, swap max and min BEFORE computing new values (since multiplying by negative flips order).", "newMax = max(num, maxSoFar*num, minSoFar*num); newMin = min(num, maxSoFar*num, minSoFar*num)."],
  constraints: ["1 ≤ nums.length ≤ 2×10^4", "-10 ≤ nums[i] ≤ 10"],
  examples: [
    {
      input: "nums = [2,3,-2,4]",
      output: "6",
      explanation: "Subarray [2,3] has product 6, the maximum.",
    },
    {
      input: "nums = [-2,3,-4]",
      output: "24",
      explanation: "Subarray [-2,3,-4]: (-2)*3*(-4) = 24. Two negatives cancel out!",
    },
  ],
  edgeCases: ["Array with a zero → resets the running product", "All negative numbers with even count → entire array might be the max"],
  interviewerFocus: ["Why track both max AND min, unlike Maximum Subarray Sum?", "Why swap max/min when current number is negative?"],
  whyBruteFirst: "Brute: check all O(n²) subarrays, compute product for each = O(n²) or O(n³) naively. Optimal: track running max/min in O(n).",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — Check All Subarrays",
      intuition: "For each starting position, extend the subarray and compute the running product, tracking the maximum found.",
      whyBeginners: "Try every possible subarray, calculate its product, remember the best one.",
      theory: "O(n²): n starting points, each extending up to n positions.",
      logicSteps: ["For each start i: running product = 1", "For each end j>=i: multiply by nums[j], track max product"],
      code: `int maxProduct(int[] nums) {
    int maxProduct = nums[0];

    for (int i = 0; i < nums.length; i++) {
        int product = 1;
        for (int j = i; j < nums.length; j++) {
            product *= nums[j];
            maxProduct = Math.max(maxProduct, product);
        }
    }

    return maxProduct;
}`,
      codeAnnotations: [],
      dryRun: [],
      timeComplexity: "O(n²)",
      timeWhy: "Nested loops over all subarrays.",
      spaceComplexity: "O(1)",
      spaceWhy: "Only tracking product and max.",
      weaknesses: ["Quadratic time; can be improved to linear."],
      mistakes: [],
      quiz: {
        question: "Can we do this in O(n)?",
        options: ["No", "Yes, tracking running max and min", "Maybe", "Unlikely"],
        answer: 1,
      },
    },
    {
      level: "optimal",
      title: "Optimal — Track Running Max AND Min",
      intuition: "At each position, track BOTH the max and min product ending there. If current number is negative, swap max/min first (since multiplying by negative flips their relative order).",
      whyBeginners: "Keep two running totals: the best (biggest) product so far, and the worst (smallest, possibly very negative) product so far. A new negative number could turn that 'worst' into the new 'best'!",
      theory: "O(n): single pass, tracking two running values.",
      logicSteps: [
        "maxSoFar = minSoFar = result = nums[0]",
        "For each subsequent number:",
        "  If number is negative, swap maxSoFar and minSoFar",
        "  maxSoFar = max(number, maxSoFar * number)",
        "  minSoFar = min(number, minSoFar * number)",
        "  Update result = max(result, maxSoFar)",
      ],
      code: `int maxProduct(int[] nums) {
    int maxSoFar = nums[0];
    int minSoFar = nums[0];
    int result = nums[0];

    for (int i = 1; i < nums.length; i++) {
        int num = nums[i];

        if (num < 0) {
            // Swap: negative flips max and min relative order
            int temp = maxSoFar;
            maxSoFar = minSoFar;
            minSoFar = temp;
        }

        maxSoFar = Math.max(num, maxSoFar * num);
        minSoFar = Math.min(num, minSoFar * num);

        result = Math.max(result, maxSoFar);
    }

    return result;
}`,
      codeAnnotations: [
        {
          line: "if (num < 0) { swap maxSoFar and minSoFar }",
          why: "Multiplying by a negative number flips which was bigger - the previous min could become the new max.",
        },
        {
          line: "maxSoFar = Math.max(num, maxSoFar * num)",
          why: "Either start fresh with just this number, or extend the previous max product.",
        },
        {
          line: "minSoFar = Math.min(num, minSoFar * num)",
          why: "Track the most negative product too - it might become useful if we hit another negative number later.",
        },
      ],
      dryRun: [
        {
          label: "nums = [-2,3,-4]",
          lines: [
            "maxSoFar=-2, minSoFar=-2, result=-2",
            "",
            "i=1, num=3: not negative, no swap",
            "  maxSoFar=max(3,-2*3=-6)=3",
            "  minSoFar=min(3,-2*3=-6)=-6",
            "  result=max(-2,3)=3",
            "",
            "i=2, num=-4: negative! swap: maxSoFar=-6, minSoFar=3",
            "  maxSoFar=max(-4,-6*-4=24)=24",
            "  minSoFar=min(-4,3*-4=-12)=-12",
            "  result=max(3,24)=24",
            "",
            "Return 24 ✓",
          ],
        },
      ],
      timeComplexity: "O(n)",
      timeWhy: "Single pass through the array.",
      spaceComplexity: "O(1)",
      spaceWhy: "Only a few tracking variables.",
      weaknesses: [],
      mistakes: [
        {
          bug: "Forgot to swap maxSoFar and minSoFar when number is negative",
          why: "Without swapping, a large negative min wouldn't correctly become the new max when multiplied by another negative.",
        },
        {
          bug: "Only tracked max, not min",
          why: "Would miss cases where two negatives multiply to become the largest product (like [-2,3,-4]).",
        },
      ],
      quiz: {
        question: "Why swap max and min when the current number is negative?",
        options: ["Arbitrary", "Multiplying by a negative flips their relative order - the smallest (most negative) becomes largest when multiplied again", "Not necessary", "Performance trick only"],
        answer: 1,
      },
      pausePrompt: "Trace maxProduct([2,3,-2,4]) - why doesn't the whole array give the max?",
    },
  ],
  visualSummary: "Brute: check all subarrays O(n²). Optimal: track running max AND min O(n).",
  fixTheCode: {
    brokenCode: `int maxProduct(int[] nums) {
    int maxSoFar = nums[0];
    int result = nums[0];
    // BUG: no minSoFar tracking at all!

    for (int i = 1; i < nums.length; i++) {
        int num = nums[i];
        maxSoFar = Math.max(num, maxSoFar * num);
        result = Math.max(result, maxSoFar);
    }

    return result;
}`,
    bugs: [
      "Doesn't track minSoFar at all.",
      "Misses cases where a very negative product, multiplied by another negative, becomes the maximum (like [-2,3,-4] → 24).",
    ],
    fixedCode: `int maxProduct(int[] nums) {
    int maxSoFar = nums[0];
    int minSoFar = nums[0];  // FIX: track minimum too
    int result = nums[0];

    for (int i = 1; i < nums.length; i++) {
        int num = nums[i];

        if (num < 0) {
            int temp = maxSoFar;
            maxSoFar = minSoFar;
            minSoFar = temp;
        }

        maxSoFar = Math.max(num, maxSoFar * num);
        minSoFar = Math.min(num, minSoFar * num);
        result = Math.max(result, maxSoFar);
    }

    return result;
}`,
    debugSteps: [
      "Broken: for [-2,3,-4], misses the 24 result entirely (only tracks max, gives wrong answer like 3)",
      "Fixed: correctly tracks min too, catching the double-negative-becomes-positive case",
    ],
  },
  timedMinutes: 25,
  timedPrompt: "Code the max/min tracking DP in 25 minutes. This is trickier than it looks!",
  masteryQuiz: [
    {
      category: "concept",
      question: "Why track BOTH max and min, unlike Maximum Subarray SUM?",
      options: ["Unnecessary complexity", "A negative number can turn the smallest (most negative) product into the largest when multiplied again", "Style choice", "For symmetry only"],
      answer: 1,
    },
    {
      category: "technique",
      question: "Why swap max/min before updating when current number is negative?",
      options: ["Not necessary", "Multiplying by negative flips their relative ordering", "Random step", "Performance optimization"],
      answer: 1,
    },
  ],
  takeaways: [
    "Unlike sum, PRODUCT requires tracking both max AND min ending at each position.",
    "Swap max/min before updating when the current number is negative.",
    "Zero resets both running values (product becomes 0, breaking any chain).",
  ],
  relatedPatterns: [
    "House Robber (similar single-pass DP tracking pattern)",
    "Best Time to Buy and Sell Stock (tracking running min/max, different context)",
  ],
};
