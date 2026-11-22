import type { GrindProblemContent } from "../types";

export const minCostClimbingStairsGrind: GrindProblemContent = {
  slug: "min-cost-climbing-stairs",
  pattern: "DP",
  dataStructures: ["Dynamic Programming"],
  depth: "full",
  realWorldAnalogy: "Each stair step has an entry fee (cost). You can start from step 0 or 1, and move 1 or 2 steps at a time. Find the cheapest way to reach past the top - at each step, you'd naturally arrive via whichever cheaper path (1-step or 2-step jump) got you there.",
  analogy: "Given cost array where cost[i] is the cost of step i, find the minimum cost to reach the top (past the last step), starting from step 0 or step 1.",
  intuition: "minCost(i) = cost[i] + min(minCost(i-1), minCost(i-2)). To arrive AT step i, you paid cost[i], plus whichever cheaper path got you there.",
  whyTricky: ["'Top' is PAST the last index - you can step off the array from either the last or second-to-last step, so answer is min(dp[n-1], dp[n-2]) or equivalently we simplify by considering a virtual 'step n'.", "Can start from either step 0 OR step 1 (both have cost 0 to 'begin')."],
  hiddenClues: ["dp[i] = cost[i] + min(dp[i-1], dp[i-2])", "dp[0]=cost[0], dp[1]=cost[1] as base cases", "Final answer: min(dp[n-1], dp[n-2]) since you can step off the top from either."],
  constraints: ["2 ≤ cost.length ≤ 1000", "0 ≤ cost[i] ≤ 999"],
  examples: [
    {
      input: "cost = [10,15,20]",
      output: "15",
      explanation: "Start at index 1 (cost 15), step 2 to reach top (skip index 2 entirely). Total: 15.",
    },
  ],
  edgeCases: ["Two steps only → min of the two costs", "All same cost"],
  interviewerFocus: ["Why can you start from step 0 OR step 1?", "What does 'reaching the top' mean exactly?"],
  whyBruteFirst: "Brute: try all path combinations recursively without caching = O(2^n). DP: O(n) with memoization or bottom-up.",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — Naive Recursion",
      intuition: "Recursively try both options (1-step or 2-step) from each position, without caching results.",
      whyBeginners: "Direct translation: at each step, try moving 1 or 2 steps ahead, tracking cumulative cost.",
      theory: "O(2^n): exponential due to overlapping subproblems recalculated repeatedly.",
      logicSteps: ["minCostFrom(i): if i>=n, return 0 (reached top)", "Return cost[i] + min(minCostFrom(i+1), minCostFrom(i+2))"],
      code: `int minCostClimbingStairs(int[] cost) {
    return Math.min(minCostFrom(cost, 0), minCostFrom(cost, 1));
}

private int minCostFrom(int[] cost, int i) {
    if (i >= cost.length) return 0;
    return cost[i] + Math.min(minCostFrom(cost, i + 1), minCostFrom(cost, i + 2));
}`,
      codeAnnotations: [],
      dryRun: [],
      timeComplexity: "O(2^n)",
      timeWhy: "Exponential branching without memoization.",
      spaceComplexity: "O(n)",
      spaceWhy: "Recursion stack.",
      weaknesses: ["Recalculates same subproblems many times."],
      mistakes: [],
      quiz: {
        question: "Can we cache overlapping subproblems?",
        options: ["No", "Yes, using DP (memoization or bottom-up)", "Maybe", "Unlikely"],
        answer: 1,
      },
    },
    {
      level: "optimal",
      title: "Optimal — Bottom-Up DP (Space Optimized)",
      intuition: "Build minimum cost to REACH each step iteratively. dp[i] = cost[i] + min(dp[i-1], dp[i-2]). Only need last two values.",
      whyBeginners: "For each stair, calculate the cheapest way to arrive there, using what you already calculated for the two previous stairs.",
      theory: "O(n) time, O(1) space.",
      logicSteps: [
        "prev2=cost[0], prev1=cost[1] (cost to REACH each of first two steps)",
        "For i from 2 to n-1: current=cost[i]+min(prev1,prev2), shift",
        "Answer: min(prev1, prev2) - representing stepping off from either of the last two positions",
      ],
      code: `int minCostClimbingStairs(int[] cost) {
    int n = cost.length;
    int prev2 = cost[0];
    int prev1 = cost[1];

    for (int i = 2; i < n; i++) {
        int current = cost[i] + Math.min(prev1, prev2);
        prev2 = prev1;
        prev1 = current;
    }

    return Math.min(prev1, prev2);
}`,
      codeAnnotations: [
        {
          line: "int prev2 = cost[0]; int prev1 = cost[1]",
          why: "Cost to REACH step 0 is cost[0]; cost to reach step 1 is cost[1].",
        },
        {
          line: "int current = cost[i] + Math.min(prev1, prev2)",
          why: "Cost to reach step i = its own cost, plus cheaper of the two ways to arrive there.",
        },
        {
          line: "return Math.min(prev1, prev2)",
          why: "Top can be reached by stepping off from EITHER the last or second-to-last step.",
        },
      ],
      dryRun: [
        {
          label: "cost = [10,15,20]",
          lines: [
            "prev2=10 (cost[0]), prev1=15 (cost[1])",
            "i=2: current=20+min(15,10)=20+10=30, prev2=15, prev1=30",
            "Return min(30,15)=15 ✓",
            "(Meaning: best path is starting at index1(cost15), then stepping 2 to skip past index2 entirely)",
          ],
        },
      ],
      timeComplexity: "O(n)",
      timeWhy: "Single pass through cost array.",
      spaceComplexity: "O(1)",
      spaceWhy: "Only track last two values.",
      weaknesses: [],
      mistakes: [
        {
          bug: "Returned prev1 only instead of min(prev1, prev2)",
          why: "Top can be reached from EITHER of the last two steps - must consider both.",
        },
        {
          bug: "Initialized prev2 and prev1 incorrectly (e.g., both 0)",
          why: "Base costs to reach step 0 and step 1 are cost[0] and cost[1] respectively, not 0.",
        },
      ],
      quiz: {
        question: "Why does the final answer use min(prev1, prev2), not just prev1?",
        options: ["Arbitrary", "'Top' can be reached by stepping off from either the last or second-to-last stair", "Convention", "Bug in most solutions"],
        answer: 1,
      },
    },
  ],
  visualSummary: "Brute: naive recursion O(2^n). Optimal: bottom-up DP O(n) time, O(1) space.",
  fixTheCode: {
    brokenCode: `int minCostClimbingStairs(int[] cost) {
    int n = cost.length;
    int prev2 = cost[0];
    int prev1 = cost[1];

    for (int i = 2; i < n; i++) {
        int current = cost[i] + Math.min(prev1, prev2);
        prev2 = prev1;
        prev1 = current;
    }

    return prev1;  // BUG: should be min(prev1, prev2)!
}`,
    bugs: [
      "Returns only prev1, ignoring that you could also step off from the second-to-last position.",
    ],
    fixedCode: `int minCostClimbingStairs(int[] cost) {
    int n = cost.length;
    int prev2 = cost[0];
    int prev1 = cost[1];

    for (int i = 2; i < n; i++) {
        int current = cost[i] + Math.min(prev1, prev2);
        prev2 = prev1;
        prev1 = current;
    }

    return Math.min(prev1, prev2);  // FIX
}`,
    debugSteps: [
      "Broken: for cost=[10,15,20], returns 30 instead of correct 15",
      "Fixed: correctly considers stepping off from either of the last two positions",
    ],
  },
  timedMinutes: 15,
  timedPrompt: "Code the space-optimized DP in 15 minutes.",
  masteryQuiz: [
    {
      category: "concept",
      question: "Why is the final answer min(prev1, prev2)?",
      options: ["Arbitrary", "Can step off the top from either of the last two stairs", "Only one way possible", "Convention"],
      answer: 1,
    },
  ],
  takeaways: [
    "dp[i] = cost[i] + min(dp[i-1], dp[i-2]).",
    "Final answer: min of last two dp values (can step off from either).",
    "O(n) time, O(1) space with iterative bottom-up approach.",
  ],
  relatedPatterns: [
    "Climbing Stairs (same recurrence structure, without costs)",
    "House Robber (similar last-two-states DP pattern)",
  ],
};
