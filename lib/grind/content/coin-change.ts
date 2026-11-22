import type { GrindProblemContent } from "../types";

export const coinChangeGrind: GrindProblemContent = {
  slug: "coin-change",
  pattern: "DP",
  dataStructures: ["Dynamic Programming", "Unbounded Knapsack"],
  depth: "full",
  realWorldAnalogy: "Making exact change for a purchase using the FEWEST coins possible, where you have unlimited coins of each denomination. For each amount, try using each coin type and see which gives the minimum total coins needed.",
  analogy: "Given coin denominations and a target amount, find the minimum number of coins needed to make that amount (or -1 if impossible).",
  intuition: "dp[amount] = 1 + min(dp[amount-coin]) for every coin that fits. Build up from amount 0 to the target, using previously computed smaller amounts.",
  whyTricky: ["Unbounded knapsack: each coin can be used MULTIPLE times (unlike 0/1 knapsack).", "Must initialize dp array with a 'impossible' sentinel value (like amount+1 or infinity) to detect unreachable amounts."],
  hiddenClues: ["dp[0]=0 (0 coins needed for amount 0).", "For each amount from 1 to target: try every coin, dp[amount]=min(dp[amount], 1+dp[amount-coin]) if amount>=coin."],
  constraints: ["1 ≤ coins.length ≤ 12", "1 ≤ coins[i] ≤ 2^31-1", "0 ≤ amount ≤ 10^4"],
  examples: [
    {
      input: "coins = [1,2,5], amount = 11",
      output: "3",
      explanation: "11 = 5+5+1, using 3 coins.",
    },
    {
      input: "coins = [2], amount = 3",
      output: "-1",
      explanation: "Can't make 3 using only 2's.",
    },
  ],
  edgeCases: ["amount=0 → 0 coins needed", "No combination possible → -1"],
  interviewerFocus: ["Why initialize dp with 'impossible' sentinel?", "Why is this 'unbounded' knapsack?"],
  whyBruteFirst: "Brute: recursive exploration trying all coin combinations without caching = O(coins^amount). DP: O(amount × coins) bottom-up.",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — Naive Recursion",
      intuition: "Recursively try using each coin, subtract its value, recurse on the remainder, without caching.",
      whyBeginners: "For each amount, try every coin: 'what if I use THIS coin next?' and recursively solve the smaller remaining amount.",
      theory: "O(coins^amount): exponential branching without memoization.",
      logicSteps: ["minCoins(amount): if amount==0, return 0. If amount<0, return infinity (invalid)", "Try each coin: 1+minCoins(amount-coin), take the minimum across all coins"],
      code: `int coinChange(int[] coins, int amount) {
    int result = minCoins(coins, amount);
    return result == Integer.MAX_VALUE ? -1 : result;
}

private int minCoins(int[] coins, int amount) {
    if (amount == 0) return 0;
    if (amount < 0) return Integer.MAX_VALUE;

    int min = Integer.MAX_VALUE;
    for (int coin : coins) {
        int result = minCoins(coins, amount - coin);
        if (result != Integer.MAX_VALUE) {
            min = Math.min(min, result + 1);
        }
    }
    return min;
}`,
      codeAnnotations: [],
      dryRun: [],
      timeComplexity: "O(coins^amount)",
      timeWhy: "Exponential branching, each amount tried with every coin recursively.",
      spaceComplexity: "O(amount)",
      spaceWhy: "Recursion stack depth.",
      weaknesses: ["Extremely slow, recalculates same subproblems repeatedly."],
      mistakes: [],
      quiz: {
        question: "Can we cache overlapping subproblems (same remaining amount)?",
        options: ["No", "Yes, using DP (bottom-up or memoized)", "Maybe", "Unlikely"],
        answer: 1,
      },
    },
    {
      level: "optimal",
      title: "Optimal — Bottom-Up DP",
      intuition: "Build dp[amount] for every amount from 0 to target. For each amount, try every coin: dp[amount] = min(dp[amount], 1 + dp[amount-coin]).",
      whyBeginners: "Calculate the minimum coins needed for EVERY smaller amount first, then use those to build up to the target amount.",
      theory: "O(amount × coins): for each amount, try each coin.",
      logicSteps: [
        "dp array size amount+1, initialize all to amount+1 (sentinel 'impossible' value)",
        "dp[0] = 0",
        "For each amount from 1 to target: for each coin, if coin<=amount, dp[amount]=min(dp[amount], 1+dp[amount-coin])",
        "Return dp[amount] if valid (<=amount), else -1",
      ],
      code: `int coinChange(int[] coins, int amount) {
    int[] dp = new int[amount + 1];
    Arrays.fill(dp, amount + 1);  // Sentinel: impossible value
    dp[0] = 0;

    for (int a = 1; a <= amount; a++) {
        for (int coin : coins) {
            if (coin <= a) {
                dp[a] = Math.min(dp[a], 1 + dp[a - coin]);
            }
        }
    }

    return dp[amount] > amount ? -1 : dp[amount];
}`,
      codeAnnotations: [
        {
          line: "Arrays.fill(dp, amount + 1)",
          why: "Sentinel value larger than any possible valid answer, representing 'not yet reachable'.",
        },
        {
          line: "if (coin <= a) dp[a] = Math.min(dp[a], 1 + dp[a - coin])",
          why: "Only use coin if it fits within current amount; take the best (minimum) option across all coins.",
        },
        {
          line: "return dp[amount] > amount ? -1 : dp[amount]",
          why: "If dp[amount] still equals the sentinel (or higher), it was never reachable - return -1.",
        },
      ],
      dryRun: [
        {
          label: "coins = [1,2,5], amount = 11",
          lines: [
            "dp[0]=0, rest initialized to 12 (sentinel)",
            "a=1: coin=1: dp[1]=min(12,1+dp[0])=1",
            "a=2: coin=1: dp[2]=min(12,1+dp[1])=2. coin=2: dp[2]=min(2,1+dp[0])=1",
            "a=3: coin=1: dp[3]=1+dp[2]=2. coin=2: dp[3]=min(2,1+dp[1])=2",
            "a=5: eventually dp[5]=1 (using the 5-coin directly)",
            "a=11: after full computation, dp[11]=3 (5+5+1)",
            "Return 3 ✓",
          ],
        },
      ],
      timeComplexity: "O(amount × coins.length)",
      timeWhy: "For each amount (up to 'amount'), try each coin.",
      spaceComplexity: "O(amount)",
      spaceWhy: "DP array of size amount+1.",
      weaknesses: [],
      mistakes: [
        {
          bug: "Initialized dp with 0 instead of a large sentinel value",
          why: "Would make every dp[a] appear 'reachable' with 0 coins, breaking the min() comparisons.",
        },
        {
          bug: "Didn't check 'coin <= a' before using it",
          why: "Would cause negative array index (dp[a-coin] with a-coin<0).",
        },
      ],
      quiz: {
        question: "Why use 'amount+1' as the sentinel value instead of Integer.MAX_VALUE?",
        options: ["Arbitrary", "Avoids potential overflow issues when adding 1 to MAX_VALUE, while still being larger than any valid answer", "Required by Java", "Faster computation"],
        answer: 1,
      },
      pausePrompt: "Trace coinChange([1,2,5], 6) using the bottom-up DP table.",
    },
  ],
  visualSummary: "Brute: naive recursion O(coins^amount). Optimal: bottom-up DP O(amount × coins).",
  fixTheCode: {
    brokenCode: `int coinChange(int[] coins, int amount) {
    int[] dp = new int[amount + 1];
    Arrays.fill(dp, amount + 1);
    dp[0] = 0;

    for (int a = 1; a <= amount; a++) {
        for (int coin : coins) {
            // BUG: missing coin <= a check!
            dp[a] = Math.min(dp[a], 1 + dp[a - coin]);
        }
    }

    return dp[amount] > amount ? -1 : dp[amount];
}`,
    bugs: [
      "Doesn't check if coin <= a before accessing dp[a - coin].",
      "Would cause ArrayIndexOutOfBoundsException when coin > a (negative index).",
    ],
    fixedCode: `int coinChange(int[] coins, int amount) {
    int[] dp = new int[amount + 1];
    Arrays.fill(dp, amount + 1);
    dp[0] = 0;

    for (int a = 1; a <= amount; a++) {
        for (int coin : coins) {
            if (coin <= a) {  // FIX: bounds check
                dp[a] = Math.min(dp[a], 1 + dp[a - coin]);
            }
        }
    }

    return dp[amount] > amount ? -1 : dp[amount];
}`,
    debugSteps: [
      "Broken: crashes with ArrayIndexOutOfBoundsException when a coin's value exceeds the current amount",
      "Fixed: safely skips coins that don't fit the current amount",
    ],
  },
  timedMinutes: 25,
  timedPrompt: "Code Coin Change bottom-up DP in 25 minutes.",
  masteryQuiz: [
    {
      category: "concept",
      question: "Why is this called 'unbounded' knapsack?",
      options: ["Random naming", "Each coin denomination can be used unlimited/multiple times", "No size limit", "Not actually unbounded"],
      answer: 1,
    },
    {
      category: "technique",
      question: "Why initialize dp array with 'amount+1' instead of 0?",
      options: ["Arbitrary", "Acts as 'impossible' sentinel, since a valid answer can never exceed amount (using all 1-value coins)", "Faster", "Required syntax"],
      answer: 1,
    },
  ],
  takeaways: [
    "dp[amount] = min over all coins of (1 + dp[amount-coin]).",
    "Use a sentinel value (amount+1) to represent 'not yet reachable'.",
    "Unbounded knapsack: coins can be reused multiple times.",
  ],
  relatedPatterns: [
    "Coin Change 2 (counts combinations instead of minimizing coins)",
    "Word Break (similar 'can I reach this point' DP structure)",
  ],
};
