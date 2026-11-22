import type { GrindProblemContent } from "../types";

export const coinChange2Grind: GrindProblemContent = {
  slug: "coin-change-2",
  pattern: "Unbounded Knapsack",
  dataStructures: ["Dynamic Programming", "Unbounded Knapsack"],
  depth: "full",
  realWorldAnalogy: "Unlike the first Coin Change (minimize coins used), here you count HOW MANY DIFFERENT WAYS you can make change using unlimited coins of each type. Order doesn't matter - using a nickel then a dime is the SAME combination as dime then nickel.",
  analogy: "Given coins and an amount, count the number of DIFFERENT combinations that make up that amount (unlimited coin supply, order doesn't matter).",
  intuition: "Process coins ONE AT A TIME (outer loop), updating ways for each amount (inner loop) - this ordering ensures combinations are counted, not permutations (avoiding counting [1,2] and [2,1] as different).",
  whyTricky: ["Critical detail: coin loop must be OUTER, amount loop INNER - reversing this counts permutations instead of combinations, giving wrong (usually much larger) answers.", "Different from Coin Change 1: here we SUM possibilities, not take MIN."],
  hiddenClues: ["dp[amount] += dp[amount-coin] for each coin, processed one coin fully before moving to next.", "dp[0]=1 (one way to make amount 0: use no coins)."],
  constraints: ["1 ≤ coins.length ≤ 300", "0 ≤ amount ≤ 5000"],
  examples: [
    {
      input: "amount = 5, coins = [1,2,5]",
      output: "4",
      explanation: "4 ways: 5=5, 5=2+2+1, 5=2+1+1+1, 5=1+1+1+1+1.",
    },
  ],
  edgeCases: ["amount=0 → 1 way (use no coins)", "No combination possible → 0"],
  interviewerFocus: ["Why must coin loop be OUTER, not amount loop?", "Difference from Coin Change 1 (min coins vs count combinations)?"],
  whyBruteFirst: "Brute: recursive exploration of all coin usage combinations = O(exponential). DP: O(amount × coins) with correct loop ordering.",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — Naive Recursion",
      intuition: "Recursively try using each coin (or not), tracking remaining amount and current coin index to avoid counting permutations.",
      whyBeginners: "For each coin (in a fixed order), decide how many times to use it, then move to the next coin type.",
      theory: "Exponential without memoization.",
      logicSteps: ["ways(index, remaining): if remaining==0, return 1", "If index==coins.length or remaining<0, return 0", "Return ways(index, remaining-coins[index]) [use this coin again] + ways(index+1, remaining) [move to next coin]"],
      code: `int change(int amount, int[] coins) {
    return countWays(coins, 0, amount);
}

private int countWays(int[] coins, int index, int remaining) {
    if (remaining == 0) return 1;
    if (index == coins.length || remaining < 0) return 0;

    return countWays(coins, index, remaining - coins[index]) +
           countWays(coins, index + 1, remaining);
}`,
      codeAnnotations: [],
      dryRun: [],
      timeComplexity: "Exponential",
      timeWhy: "Without memoization, explores many redundant states.",
      spaceComplexity: "O(amount)",
      spaceWhy: "Recursion stack.",
      weaknesses: ["Slow without caching, though the index+remaining state space is actually reasonably cacheable."],
      mistakes: [],
      quiz: {
        question: "Why pass 'index' explicitly instead of trying all coins each time?",
        options: ["Arbitrary", "Ensures each COMBINATION counted once, not counting different orderings as separate", "Performance only", "Not necessary"],
        answer: 1,
      },
    },
    {
      level: "optimal",
      title: "Optimal — Bottom-Up DP (Coin-Outer, Amount-Inner)",
      intuition: "Process each coin type completely (updating all amounts it affects) BEFORE moving to the next coin. This ordering guarantees combinations, not permutations.",
      whyBeginners: "Think of it like sorting your coins into piles by type, then deciding for each pile how many of that coin to use - processing all decisions for coin type A fully before ever considering coin type B, so you never accidentally count 'A then B' separately from 'B then A'.",
      theory: "O(amount × coins.length): for each coin, update all amounts.",
      logicSteps: [
        "dp[0]=1, rest 0",
        "For EACH coin (outer loop):",
        "  For each amount from coin to target (inner loop):",
        "    dp[amount] += dp[amount - coin]",
        "Return dp[amount]",
      ],
      code: `int change(int amount, int[] coins) {
    int[] dp = new int[amount + 1];
    dp[0] = 1;

    for (int coin : coins) {           // OUTER: process each coin type
        for (int a = coin; a <= amount; a++) {  // INNER: update amounts
            dp[a] += dp[a - coin];
        }
    }

    return dp[amount];
}`,
      codeAnnotations: [
        {
          line: "for (int coin : coins) { ... }",
          why: "Process each coin type FULLY before moving to the next - this ordering ensures combinations, not permutations.",
        },
        {
          line: "for (int a = coin; a <= amount; a++) dp[a] += dp[a - coin]",
          why: "For this specific coin, add ways using it to every amount it can contribute to.",
        },
      ],
      dryRun: [
        {
          label: "amount=5, coins=[1,2,5]",
          lines: [
            "dp=[1,0,0,0,0,0] initially",
            "",
            "coin=1: a=1..5, each dp[a]+=dp[a-1]",
            "  dp[1]+=dp[0]=1 → dp=[1,1,0,0,0,0]",
            "  dp[2]+=dp[1]=1 → dp=[1,1,1,0,0,0]",
            "  dp[3]+=dp[2]=1 → dp=[1,1,1,1,0,0]",
            "  dp[4]+=dp[3]=1 → dp=[1,1,1,1,1,0]",
            "  dp[5]+=dp[4]=1 → dp=[1,1,1,1,1,1]",
            "",
            "coin=2: a=2..5, each dp[a]+=dp[a-2]",
            "  dp[2]+=dp[0]=1 → dp[2]=2",
            "  dp[3]+=dp[1]=1 → dp[3]=2",
            "  dp[4]+=dp[2]=2 → dp[4]=3",
            "  dp[5]+=dp[3]=2 → dp[5]=3",
            "  dp=[1,1,2,2,3,3]",
            "",
            "coin=5: a=5, dp[5]+=dp[0]=1 → dp[5]=4",
            "",
            "Return dp[5]=4 ✓",
          ],
        },
      ],
      timeComplexity: "O(amount × coins.length)",
      timeWhy: "For each coin, iterate through relevant amounts.",
      spaceComplexity: "O(amount)",
      spaceWhy: "Single 1D DP array.",
      weaknesses: [],
      mistakes: [
        {
          bug: "Swapped loop order (amount outer, coin inner)",
          why: "This would count PERMUTATIONS (treating [1,2] and [2,1] as different), producing an inflated wrong answer.",
        },
      ],
      quiz: {
        question: "What happens if we swap the loop order (amount outer, coin inner)?",
        options: ["No difference", "Counts permutations instead of combinations, giving a WRONG (larger) answer", "Faster but same answer", "Compile error"],
        answer: 1,
      },
      pausePrompt: "Try swapping the loops mentally for amount=3, coins=[1,2] - see how it overcounts.",
    },
  ],
  visualSummary: "Brute: exponential recursion. Optimal: coin-outer, amount-inner DP O(amount × coins).",
  fixTheCode: {
    brokenCode: `int change(int amount, int[] coins) {
    int[] dp = new int[amount + 1];
    dp[0] = 1;

    // BUG: loop order swapped!
    for (int a = 1; a <= amount; a++) {
        for (int coin : coins) {
            if (coin <= a) {
                dp[a] += dp[a - coin];
            }
        }
    }

    return dp[amount];
}`,
    bugs: [
      "Amount loop is OUTER, coin loop is INNER - this counts permutations, not combinations.",
      "For amount=5, coins=[1,2], would count both '1 then 2 then 2' AND '2 then 1 then 2' as separate ways, when they're the same combination.",
    ],
    fixedCode: `int change(int amount, int[] coins) {
    int[] dp = new int[amount + 1];
    dp[0] = 1;

    // FIX: coin loop OUTER, amount loop INNER
    for (int coin : coins) {
        for (int a = coin; a <= amount; a++) {
            dp[a] += dp[a - coin];
        }
    }

    return dp[amount];
}`,
    debugSteps: [
      "Broken: overcounts by treating different orderings of the same coins as distinct combinations",
      "Fixed: correctly counts only unique combinations, regardless of coin usage order",
    ],
  },
  timedMinutes: 25,
  timedPrompt: "Code Coin Change 2 with correct loop ordering in 25 minutes. This is a subtle but critical detail!",
  masteryQuiz: [
    {
      category: "concept",
      question: "This problem counts?",
      options: ["Minimum coins needed", "Number of distinct COMBINATIONS to make the amount", "Number of PERMUTATIONS", "Maximum coins usable"],
      answer: 1,
    },
    {
      category: "technique",
      question: "Correct loop order?",
      options: ["Amount outer, coin inner", "Coin outer, amount inner", "Doesn't matter", "Both loops merged"],
      answer: 1,
    },
  ],
  takeaways: [
    "Coin-outer, amount-inner loop order ensures COMBINATIONS are counted, not permutations.",
    "dp[amount] += dp[amount-coin] for each coin, processed one at a time completely.",
    "Contrast with Coin Change 1: here we SUM ways, there we take MIN coins.",
  ],
  relatedPatterns: [
    "Coin Change (minimize coins, contrast with counting combinations here)",
    "Partition Equal Subset Sum (similar 0/1 knapsack counting variant)",
  ],
};
