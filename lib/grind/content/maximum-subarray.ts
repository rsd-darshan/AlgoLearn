import type { GrindProblemContent } from "../types";

export const maximumSubarrayGrind: GrindProblemContent = {
  slug: "maximum-subarray",
  pattern: "Kadane",
  dataStructures: ["Greedy", "Dynamic Programming"],
  depth: "full",
  realWorldAnalogy: "Tracking your bank balance day by day - if your running total ever dips below zero, might as well restart fresh from the next transaction, since carrying a negative balance only hurts future totals. Find the best possible balance you achieved over any consecutive stretch.",
  analogy: "Given an array of integers, find the contiguous subarray with the largest sum.",
  intuition: "Kadane's Algorithm: track running sum. If it ever goes negative, reset to 0 (starting fresh) - a negative running sum can only hurt future sums, never help.",
  whyTricky: ["Key insight: a negative running sum should be DISCARDED (reset to 0), not carried forward.", "Must handle all-negative arrays correctly (answer is the least negative single element, not 0)."],
  hiddenClues: ["currentSum = max(num, currentSum + num) - either start fresh or extend.", "Track maxSum separately from currentSum."],
  constraints: ["1 ≤ nums.length ≤ 10^5"],
  examples: [
    {
      input: "nums = [-2,1,-3,4,-1,2,1,-5,4]",
      output: "6",
      explanation: "Subarray [4,-1,2,1] has sum 6, the maximum.",
    },
  ],
  edgeCases: ["All negative → answer is the largest (least negative) single element", "All positive → sum of entire array"],
  interviewerFocus: ["Why reset to 0 when running sum goes negative?", "Kadane's algorithm vs DP relationship?"],
  whyBruteFirst: "Brute: check all O(n²) subarrays, compute each sum = O(n²) or O(n³) naively. Optimal: Kadane's single pass = O(n).",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — Check All Subarrays",
      intuition: "For each starting position, extend the subarray and track running sum, remembering the maximum found.",
      whyBeginners: "Try every possible starting and ending point, calculate the sum, keep track of the best one.",
      theory: "O(n²): n starting points, each extending up to n positions.",
      logicSteps: ["For each start i: running sum = 0", "For each end j>=i: add nums[j], track max sum"],
      code: `int maxSubArray(int[] nums) {
    int maxSum = nums[0];

    for (int i = 0; i < nums.length; i++) {
        int sum = 0;
        for (int j = i; j < nums.length; j++) {
            sum += nums[j];
            maxSum = Math.max(maxSum, sum);
        }
    }

    return maxSum;
}`,
      codeAnnotations: [],
      dryRun: [],
      timeComplexity: "O(n²)",
      timeWhy: "Nested loops over all subarrays.",
      spaceComplexity: "O(1)",
      spaceWhy: "Only tracking sum and max.",
      weaknesses: ["Quadratic time; can be improved to linear."],
      mistakes: [],
      quiz: {
        question: "Can we do this in O(n)?",
        options: ["No", "Yes, using Kadane's algorithm", "Maybe", "Unlikely"],
        answer: 1,
      },
    },
    {
      level: "optimal",
      title: "Optimal — Kadane's Algorithm",
      intuition: "Track running sum. At each element, decide: extend the current subarray, OR start fresh from this element (if the running sum has become a net negative drag).",
      whyBeginners: "If your running total ever becomes negative, it's dragging you down - better to abandon it and start counting fresh from the current number.",
      theory: "O(n): single pass, constant work per element.",
      logicSteps: [
        "currentSum = nums[0], maxSum = nums[0]",
        "For each subsequent number: currentSum = max(num, currentSum + num)",
        "Update maxSum = max(maxSum, currentSum)",
      ],
      code: `int maxSubArray(int[] nums) {
    int currentSum = nums[0];
    int maxSum = nums[0];

    for (int i = 1; i < nums.length; i++) {
        currentSum = Math.max(nums[i], currentSum + nums[i]);
        maxSum = Math.max(maxSum, currentSum);
    }

    return maxSum;
}`,
      codeAnnotations: [
        {
          line: "currentSum = Math.max(nums[i], currentSum + nums[i])",
          why: "Either start fresh at this element, or extend the previous running sum - whichever is larger.",
        },
        {
          line: "maxSum = Math.max(maxSum, currentSum)",
          why: "Track the best sum seen at ANY point, not just the final running sum.",
        },
      ],
      dryRun: [
        {
          label: "nums = [-2,1,-3,4,-1,2,1,-5,4]",
          lines: [
            "currentSum=-2, maxSum=-2",
            "",
            "i=1(1): currentSum=max(1,-2+1=-1)=1, maxSum=max(-2,1)=1",
            "i=2(-3): currentSum=max(-3,1-3=-2)=-2, maxSum=max(1,-2)=1",
            "i=3(4): currentSum=max(4,-2+4=2)=4, maxSum=max(1,4)=4",
            "i=4(-1): currentSum=max(-1,4-1=3)=3, maxSum=max(4,3)=4",
            "i=5(2): currentSum=max(2,3+2=5)=5, maxSum=max(4,5)=5",
            "i=6(1): currentSum=max(1,5+1=6)=6, maxSum=max(5,6)=6",
            "i=7(-5): currentSum=max(-5,6-5=1)=1, maxSum=max(6,1)=6",
            "i=8(4): currentSum=max(4,1+4=5)=5, maxSum=max(6,5)=6",
            "",
            "Return maxSum=6 ✓",
          ],
        },
      ],
      timeComplexity: "O(n)",
      timeWhy: "Single pass through the array.",
      spaceComplexity: "O(1)",
      spaceWhy: "Only two tracking variables.",
      weaknesses: [],
      mistakes: [
        {
          bug: "Reset currentSum to 0 instead of comparing with nums[i]",
          why: "For all-negative arrays, resetting to 0 would incorrectly suggest 0 is achievable, when actually we must pick at least one element.",
        },
      ],
      quiz: {
        question: "Why use max(num, currentSum+num) instead of just resetting to 0 when negative?",
        options: ["No difference", "Must return the actual max subarray sum, which could be negative if all numbers are negative", "Performance reason", "Arbitrary choice"],
        answer: 1,
      },
    },
  ],
  visualSummary: "Brute: check all subarrays O(n²). Optimal: Kadane's algorithm O(n).",
  fixTheCode: {
    brokenCode: `int maxSubArray(int[] nums) {
    int currentSum = 0;  // BUG: should be nums[0]!
    int maxSum = nums[0];

    for (int i = 0; i < nums.length; i++) {
        currentSum = Math.max(0, currentSum + nums[i]);  // BUG: resets to 0, not nums[i]!
        maxSum = Math.max(maxSum, currentSum);
    }

    return maxSum;
}`,
    bugs: [
      "Resets currentSum to 0 (not nums[i]) when it would be negative.",
      "For all-negative arrays, this incorrectly allows currentSum=0, making maxSum default toward 0 instead of the correct (negative) answer.",
    ],
    fixedCode: `int maxSubArray(int[] nums) {
    int currentSum = nums[0];
    int maxSum = nums[0];

    for (int i = 1; i < nums.length; i++) {
        currentSum = Math.max(nums[i], currentSum + nums[i]);  // FIX
        maxSum = Math.max(maxSum, currentSum);
    }

    return maxSum;
}`,
    debugSteps: [
      "Broken: nums=[-3,-1,-2] incorrectly returns 0 instead of correct answer -1",
      "Fixed: correctly returns -1 (the least negative single element)",
    ],
  },
  timedMinutes: 15,
  timedPrompt: "Code Kadane's algorithm in 15 minutes.",
  masteryQuiz: [
    {
      category: "concept",
      question: "Why not just reset currentSum to 0 when negative?",
      options: ["No reason", "Must handle all-negative arrays correctly - the answer must be an actual achievable subarray sum", "Performance", "Style"],
      answer: 1,
    },
  ],
  takeaways: [
    "Kadane's: currentSum = max(num, currentSum + num) at each step.",
    "Track maxSum separately - it captures the best value seen, not just the final running sum.",
    "O(n) time, O(1) space - elegant greedy/DP hybrid.",
  ],
  relatedPatterns: [
    "Maximum Product Subarray (similar but tracks max AND min)",
    "House Robber (similar single-pass DP tracking)",
  ],
};
