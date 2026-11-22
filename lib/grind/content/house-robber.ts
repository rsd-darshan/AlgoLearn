import type { GrindProblemContent } from "../types";

export const houseRobberGrind: GrindProblemContent = {
  slug: "house-robber",
  pattern: "DP",
  dataStructures: ["Dynamic Programming"],
  depth: "full",
  realWorldAnalogy: "A burglar planning houses on a street, but robbing two ADJACENT houses triggers an alarm connecting them. At each house, decide: rob it (and skip the previous one's potential) or skip it (keeping previous options open) - whichever gives more total loot.",
  analogy: "Given amounts of money in houses along a street, find the maximum amount you can rob without robbing two adjacent houses.",
  intuition: "At each house, decide: rob it (add its value to the best result from 2 houses back) OR skip it (keep the best result from 1 house back). Take whichever is larger.",
  whyTricky: ["Not simply 'take every other house' - values vary, so the OPTIMAL pattern isn't always alternating.", "dp[i] represents 'best result considering houses 0..i', not 'whether house i is robbed'."],
  hiddenClues: ["dp[i] = max(dp[i-1], dp[i-2] + nums[i]).", "dp[i-1] means SKIP current house (carry forward best so far).", "dp[i-2]+nums[i] means ROB current house (add to best from 2 back, since adjacent i-1 is now off-limits)."],
  constraints: ["1 ≤ nums.length ≤ 100", "0 ≤ nums[i] ≤ 400"],
  examples: [
    {
      input: "nums = [2,7,9,3,1]",
      output: "12",
      explanation: "Rob houses 0,2,4: 2+9+1=12.",
    },
  ],
  edgeCases: ["Single house → rob it", "Two houses → rob the larger one"],
  interviewerFocus: ["Why isn't the answer just alternating houses?", "Explain the recurrence relation."],
  whyBruteFirst: "Brute: try all valid subsets (no two adjacent) = O(2^n). DP: O(n) with the rob/skip recurrence.",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — Try All Valid Combinations",
      intuition: "Recursively try robbing or skipping each house, tracking total. No caching.",
      whyBeginners: "At each house: 'what if I rob it?' vs 'what if I skip it?' - try both recursively.",
      theory: "O(2^n): each house has 2 choices, without caching leads to exponential exploration.",
      logicSteps: ["robFrom(i): if i>=n, return 0", "Return max(nums[i]+robFrom(i+2), robFrom(i+1))"],
      code: `int rob(int[] nums) {
    return robFrom(nums, 0);
}

private int robFrom(int[] nums, int i) {
    if (i >= nums.length) return 0;
    return Math.max(nums[i] + robFrom(nums, i + 2), robFrom(nums, i + 1));
}`,
      codeAnnotations: [],
      dryRun: [],
      timeComplexity: "O(2^n)",
      timeWhy: "Exponential without memoization.",
      spaceComplexity: "O(n)",
      spaceWhy: "Recursion stack.",
      weaknesses: ["Recalculates overlapping subproblems repeatedly."],
      mistakes: [],
      quiz: {
        question: "Can we avoid recalculating overlapping subproblems?",
        options: ["No", "Yes, using DP", "Maybe", "Unlikely"],
        answer: 1,
      },
    },
    {
      level: "optimal",
      title: "Optimal — Bottom-Up DP (Space Optimized)",
      intuition: "At each house, the best result is either skip it (carry forward previous best) or rob it (add to best from 2 houses back). Only need last two values.",
      whyBeginners: "Imagine walking down the street: at each house, ask 'is it better to rob this house (using loot from 2 houses ago) or skip it (keeping my best score so far)?'",
      theory: "O(n) time, O(1) space.",
      logicSteps: [
        "prev2=0, prev1=0 (best result considering 0 houses)",
        "For each house: current=max(prev1, prev2+nums[i])",
        "Shift: prev2=prev1, prev1=current",
        "Return prev1",
      ],
      code: `int rob(int[] nums) {
    int prev2 = 0, prev1 = 0;

    for (int num : nums) {
        int current = Math.max(prev1, prev2 + num);
        prev2 = prev1;
        prev1 = current;
    }

    return prev1;
}`,
      codeAnnotations: [
        {
          line: "int current = Math.max(prev1, prev2 + num)",
          why: "Choose the better of: skip current house (prev1) OR rob it (prev2 + its value).",
        },
        {
          line: "prev2 = prev1; prev1 = current",
          why: "Shift window forward - only need last two 'best so far' values.",
        },
      ],
      dryRun: [
        {
          label: "nums = [2,7,9,3,1]",
          lines: [
            "prev2=0, prev1=0",
            "num=2: current=max(0, 0+2)=2, prev2=0, prev1=2",
            "num=7: current=max(2, 0+7)=7, prev2=2, prev1=7",
            "num=9: current=max(7, 2+9)=11, prev2=7, prev1=11",
            "num=3: current=max(11, 7+3)=11, prev2=11, prev1=11",
            "num=1: current=max(11, 11+1)=12, prev2=11, prev1=12",
            "Return 12 ✓",
          ],
        },
      ],
      timeComplexity: "O(n)",
      timeWhy: "Single pass through houses.",
      spaceComplexity: "O(1)",
      spaceWhy: "Only track last two 'best' values.",
      weaknesses: [],
      mistakes: [
        {
          bug: "Used dp[i-1]+num instead of dp[i-2]+num for the 'rob' case",
          why: "Robbing current house means the PREVIOUS (adjacent) house couldn't have been robbed - must use value from 2 houses back.",
        },
      ],
      quiz: {
        question: "Why 'rob' case uses prev2 (2 back), not prev1 (1 back)?",
        options: ["Arbitrary", "Robbing current house means adjacent previous house can't be robbed, so we build on the score from 2 houses ago", "Performance", "Convention"],
        answer: 1,
      },
      pausePrompt: "Trace nums=[1,2,3,1] by hand using this DP approach.",
    },
  ],
  visualSummary: "Brute: try all valid combos O(2^n). Optimal: DP O(n) time, O(1) space.",
  fixTheCode: {
    brokenCode: `int rob(int[] nums) {
    int prev2 = 0, prev1 = 0;

    for (int num : nums) {
        int current = Math.max(prev1, prev1 + num);  // BUG: should be prev2 + num!
        prev2 = prev1;
        prev1 = current;
    }

    return prev1;
}`,
    bugs: [
      "Uses prev1+num instead of prev2+num for the 'rob' option.",
      "This would allow robbing two ADJACENT houses, violating the constraint.",
    ],
    fixedCode: `int rob(int[] nums) {
    int prev2 = 0, prev1 = 0;

    for (int num : nums) {
        int current = Math.max(prev1, prev2 + num);  // FIX
        prev2 = prev1;
        prev1 = current;
    }

    return prev1;
}`,
    debugSteps: [
      "Broken: for [2,7,9,3,1], incorrectly allows adjacent robbing, produces wrong (too high) result",
      "Fixed: correctly enforces the non-adjacent constraint",
    ],
  },
  timedMinutes: 15,
  timedPrompt: "Code the space-optimized House Robber DP in 15 minutes.",
  masteryQuiz: [
    {
      category: "concept",
      question: "The 'rob current house' option builds on which previous value?",
      options: ["1 house back (prev1)", "2 houses back (prev2)", "3 houses back", "The very first house"],
      answer: 1,
    },
  ],
  takeaways: [
    "dp[i] = max(dp[i-1] (skip), dp[i-2]+nums[i] (rob)).",
    "Only need last two DP values for O(1) space.",
    "Classic 'adjacent constraint' DP pattern.",
  ],
  relatedPatterns: [
    "House Robber II (circular street variant)",
    "Climbing Stairs (similar last-two-values DP pattern)",
  ],
};
