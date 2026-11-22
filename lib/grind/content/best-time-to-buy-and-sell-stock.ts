import type { GrindProblemContent } from "../types";

export const bestTimeToBuyAndSellStockGrind: GrindProblemContent = {
  slug: "best-time-to-buy-and-sell-stock",
  pattern: "Sliding Window / One Pass",
  dataStructures: ["Tracking Min", "Single Pass"],
  depth: "full",
  realWorldAnalogy:
    "You're watching stock prices day by day. You want to buy low and sell high (later than buy day). You keep track of the lowest price you've seen so far. For each new price, calculate profit if you sold today at this price. Track the max profit.",
  analogy:
    "Given an array of stock prices (each index is a day), find the maximum profit by buying on one day and selling on a later day. You can only buy once and sell once.",
  intuition:
    "Track the minimum price seen so far (best buying day). For each price, calculate profit if we sold today. Update max profit. One pass, no need for windows or sorting.",
  whyTricky: [
    "Must buy BEFORE selling (can't sell on same day or earlier day).",
    "Brute force: all pairs = O(n²). But we can track min so far = O(n).",
    "Easy to forget: you track minimum as you go, not look backward.",
  ],
  hiddenClues: [
    "Profit = price[today] - price[best_buy_day].",
    "Track running minimum price seen so far.",
    "For each price, calculate profit if sold today.",
    "Update max profit as you go.",
  ],
  constraints: [
    "1 ≤ prices.length ≤ 10^5",
    "0 ≤ prices[i] ≤ 10^4",
  ],
  examples: [
    {
      input: "prices = [7,1,5,3,6,4]",
      output: "5",
      explanation: "Buy at 1, sell at 6. Profit = 6 - 1 = 5.",
    },
    {
      input: "prices = [7,6,4,3,1]",
      output: "0",
      explanation: "Prices only decrease. Best strategy: don't trade. Profit = 0.",
    },
  ],
  edgeCases: [
    "Prices always increasing → buy first, sell last",
    "Prices always decreasing → don't trade, profit = 0",
    "Single element → can't trade, profit = 0",
    "Two elements → profit = prices[1] - prices[0]",
  ],
  interviewerFocus: [
    "Why is this not a 'window' problem despite the category?",
    "Walk through the algorithm: what are you tracking?",
    "Why is this O(n) and not O(n²)?",
    "What if you could buy and sell multiple times?",
  ],
  whyBruteFirst:
    "Brute force: all pairs (buy, sell) = O(n²). But we can track the minimum price seen so far, making it O(n) in one pass.",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — All Pairs",
      intuition:
        "Try all combinations of buy day (i) and sell day (j where j > i). Calculate profit. Track max.",
      whyBeginners:
        "Simple: for each potential buy day, try all later sell days and see which gives max profit.",
      theory: "Nested loops: buy day i, sell day j (where j > i). O(n²).",
      logicSteps: [
        "For each buy day i:",
        "  For each sell day j (where j > i):",
        "    Profit = prices[j] - prices[i]",
        "    Update max profit",
      ],
      code: `int maxProfit(int[] prices) {
    int maxProfit = 0;

    // Try all pairs
    for (int i = 0; i < prices.length - 1; i++) {
        for (int j = i + 1; j < prices.length; j++) {
            int profit = prices[j] - prices[i];
            maxProfit = Math.max(maxProfit, profit);
        }
    }

    return maxProfit;
}`,
      codeAnnotations: [
        {
          line: "int profit = prices[j] - prices[i]",
          why: "Profit = sell price minus buy price.",
        },
        {
          line: "Math.max(maxProfit, profit)",
          why: "Track the best profit seen.",
        },
      ],
      dryRun: [
        {
          label: "prices = [7,1,5,3,6,4]",
          lines: [
            "i=0 (buy 7): j=1 (5-7=-2), j=2 (5-7=-2), j=3 (3-7=-4), j=4 (6-7=-1), j=5 (4-7=-3)",
            "i=1 (buy 1): j=2 (5-1=4), j=3 (3-1=2), j=4 (6-1=5) ← max, j=5 (4-1=3)",
            "i=2 (buy 5): j=3 (3-5=-2), j=4 (6-5=1), j=5 (4-5=-1)",
            "i=3 (buy 3): j=4 (6-3=3), j=5 (4-3=1)",
            "i=4 (buy 6): j=5 (4-6=-2)",
            "maxProfit = 5 ✓",
          ],
        },
      ],
      timeComplexity: "O(n²)",
      timeWhy: "Nested loops: buy (n) × sell (n).",
      spaceComplexity: "O(1)",
      spaceWhy: "Only variables.",
      weaknesses: [
        "Slow for large n (10^5 means 10 billion operations).",
        "Doesn't track minimum efficiently.",
      ],
      mistakes: [
        {
          bug: "Didn't check j > i",
          why: "Can't sell before buying.",
        },
      ],
      quiz: {
        question: "Why must j > i?",
        options: [
          "Sell day must be after buy day",
          "Array indexing rule",
          "Optimization",
          "Arbitrary",
        ],
        answer: 0,
      },
    },
    {
      level: "optimal",
      title: "Optimal — Track Minimum Price",
      intuition:
        "One pass: track the minimum price seen so far (best buying day). For each price, calculate profit if sold today. Update max profit.",
      whyBeginners:
        "As you walk through prices day by day, remember the cheapest price you've seen so far. At each day, calculate profit if you sold today at that price.",
      theory:
        "Single pass: maintain running minimum price. At each position, calculate profit = price[now] - min_price_so_far.",
      logicSteps: [
        "Step 1: min_price = prices[0], max_profit = 0",
        "Step 2: For each price starting from index 1:",
        "  Profit = price - min_price",
        "  Update max_profit",
        "  Update min_price if current price is lower",
      ],
      code: `int maxProfit(int[] prices) {
    int min_price = prices[0];  // Best buying price seen so far
    int max_profit = 0;

    // One pass through prices
    for (int i = 1; i < prices.length; i++) {
        // Profit if we sell today
        int profit = prices[i] - min_price;
        max_profit = Math.max(max_profit, profit);

        // Update minimum price seen
        min_price = Math.min(min_price, prices[i]);
    }

    return max_profit;
}`,
      codeAnnotations: [
        {
          line: "int min_price = prices[0]",
          why: "Start with first price as the cheapest.",
        },
        {
          line: "int profit = prices[i] - min_price",
          why: "Profit if we sell at current price.",
        },
        {
          line: "min_price = Math.min(min_price, prices[i])",
          why: "Track the lowest price seen so far.",
        },
      ],
      dryRun: [
        {
          label: "prices = [7,1,5,3,6,4]",
          lines: [
            "i=0: min_price=7, max_profit=0",
            "",
            "i=1: price=1",
            "  profit = 1-7 = -6",
            "  max_profit = max(0, -6) = 0",
            "  min_price = min(7, 1) = 1",
            "",
            "i=2: price=5",
            "  profit = 5-1 = 4",
            "  max_profit = max(0, 4) = 4",
            "  min_price = min(1, 5) = 1",
            "",
            "i=3: price=3",
            "  profit = 3-1 = 2",
            "  max_profit = max(4, 2) = 4",
            "  min_price = min(1, 3) = 1",
            "",
            "i=4: price=6",
            "  profit = 6-1 = 5",
            "  max_profit = max(4, 5) = 5",
            "  min_price = min(1, 6) = 1",
            "",
            "i=5: price=4",
            "  profit = 4-1 = 3",
            "  max_profit = max(5, 3) = 5",
            "  min_price = min(1, 4) = 1",
            "",
            "Return 5 ✓",
          ],
        },
      ],
      timeComplexity: "O(n)",
      timeWhy: "Single pass through array.",
      spaceComplexity: "O(1)",
      spaceWhy: "Only two variables.",
      weaknesses: [
        "Requires understanding the insight: track min price.",
        "But very efficient.",
      ],
      mistakes: [
        {
          bug: "Updated min_price before calculating profit",
          why: "Must calculate profit with current min, then update min.",
        },
        {
          bug: "Didn't initialize max_profit to 0",
          why: "If all prices decrease, max profit is 0 (don't trade).",
        },
      ],
      quiz: {
        question: "Why track min_price as we go?",
        options: [
          "Sorting requirement",
          "For each price, min_price represents the best day to buy before it",
          "Memory optimization",
          "Arbitrary tracking",
        ],
        answer: 1,
      },
      pausePrompt: "Manually trace [3,2,6,5,0,3], what's max profit?",
    },
  ],
  visualSummary:
    "Brute force: all pairs O(n²). Optimal: track min price O(n) single pass.",
  fixTheCode: {
    brokenCode: `int maxProfit(int[] prices) {
    int min_price = prices[0];
    int max_profit = 0;

    for (int i = 1; i < prices.length; i++) {
        min_price = Math.min(min_price, prices[i]);  // BUG: Moved before profit!
        int profit = prices[i] - min_price;
        max_profit = Math.max(max_profit, profit);
    }

    return max_profit;
}`,
    bugs: [
      "Updated min_price before calculating profit.",
      "This causes profit to always be 0 or wrong (comparing same price with itself).",
      "Input [7,1,5] would calculate: profit at 1 = (1-7=-6), then min=1; profit at 5 = (5-1=4), but at 1 it was 0.",
    ],
    fixedCode: `int maxProfit(int[] prices) {
    int min_price = prices[0];
    int max_profit = 0;

    for (int i = 1; i < prices.length; i++) {
        // FIX: Calculate profit BEFORE updating min_price
        int profit = prices[i] - min_price;
        max_profit = Math.max(max_profit, profit);

        // Then update min_price
        min_price = Math.min(min_price, prices[i]);
    }

    return max_profit;
}`,
    debugSteps: [
      "Broken: calculates profit with wrong min_price",
      "Fixed: calculates profit, then updates min for next iteration",
    ],
  },
  timedMinutes: 15,
  timedPrompt: "Code the single-pass solution in 15 minutes. Track min price correctly.",
  masteryQuiz: [
    {
      category: "concept",
      question: "What does min_price represent?",
      options: [
        "The current price",
        "The best day to buy before current day",
        "The lowest price overall",
        "The average price",
      ],
      answer: 1,
    },
    {
      category: "technique",
      question: "Why calculate profit BEFORE updating min_price?",
      options: [
        "Order doesn't matter",
        "Must use min_price from previous iterations",
        "Faster computation",
        "Standard convention",
      ],
      answer: 1,
    },
    {
      category: "edge case",
      question: "If prices only decrease, what's max profit?",
      options: [
        "Negative number",
        "0 (don't trade)",
        "Smallest number",
        "Error",
      ],
      answer: 1,
    },
  ],
  takeaways: [
    "Track minimum price seen so far (best buying day).",
    "For each day, calculate profit if sold today.",
    "Update max profit and min price in correct order.",
    "O(n) time, O(1) space with single pass.",
  ],
  relatedPatterns: [
    "Longest Substring Without Repeating Characters (sliding window)",
    "Maximum Product Subarray (tracking min/max)",
  ],
};
