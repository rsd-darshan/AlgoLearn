import type { GrindProblemContent } from "../types";

export const bestTimeToBuyAndSellStockWithCooldownGrind: GrindProblemContent = {
  slug: "best-time-to-buy-and-sell-stock-with-cooldown",
  pattern: "State DP",
  dataStructures: ["Dynamic Programming", "State Machine"],
  depth: "full",
  realWorldAnalogy: "Day trading stocks, but after SELLING you must wait one full day before buying again (cooldown). At each day, you're in one of three states: holding a stock, just sold (cooldown day), or free to buy - track the best profit achievable in EACH state.",
  analogy: "Given stock prices per day, maximize profit with unlimited transactions, but after selling you must wait 1 day (cooldown) before buying again.",
  intuition: "Track three states per day: held (currently holding stock), sold (just sold today, in cooldown), rest (not holding, free to buy). Each day, calculate best value for each state based on yesterday's states.",
  whyTricky: ["Three distinct states, each with its own transition rules.", "Cooldown means: after selling, you can't immediately buy - must pass through 'rest' state first."],
  hiddenClues: ["held[i] = max(held[i-1], rest[i-1]-price[i]) — keep holding, or buy today from rest state.", "sold[i] = held[i-1]+price[i] — sell today (must have been holding).", "rest[i] = max(rest[i-1], sold[i-1]) — stay resting, or transition from cooldown after selling."],
  constraints: ["1 ≤ prices.length ≤ 5000"],
  examples: [
    {
      input: "prices = [1,2,3,0,2]",
      output: "3",
      explanation: "Buy day0, sell day1 (profit1), cooldown day2, buy day2... actually: buy(1)-sell(2)=1 profit, cooldown, buy(0)-sell(2)=2 profit. Total=3.",
    },
  ],
  edgeCases: ["Single day → 0 (can't complete a transaction)", "Strictly decreasing prices → 0 (never profitable to trade)"],
  interviewerFocus: ["Explain the three states and their transitions.", "Why must 'sold' transition through 'rest' before buying again?"],
  whyBruteFirst: "This problem requires the state-machine DP approach directly - there's no simpler naive alternative worth presenting first given the cooldown complexity.",
  approaches: [
    {
      level: "optimal",
      title: "Optimal — Three-State DP",
      intuition: "Track three running states: held (max profit while holding stock), sold (max profit having just sold today), rest (max profit while free/resting). Update all three each day based on the previous day's values.",
      whyBeginners: "Imagine three parallel 'best score trackers': one for 'if I'm currently holding a stock', one for 'if I just sold today', one for 'if I'm just chilling, ready to buy'. Each day, update all three based on yesterday's best possible values.",
      theory: "O(n) time - single pass through prices, tracking 3 state variables.",
      logicSteps: [
        "Initialize: held=-prices[0] (bought on day 0), sold=0, rest=0",
        "For each subsequent day:",
        "  newHeld = max(held, rest - price) — keep holding, or buy from rest",
        "  newSold = held + price — sell today's stock",
        "  newRest = max(rest, sold) — stay resting, or cooldown just ended",
        "Answer: max(sold, rest) at the end (can't end while still holding, that's suboptimal)",
      ],
      code: `int maxProfit(int[] prices) {
    int n = prices.length;
    if (n <= 1) return 0;

    int held = -prices[0];  // Bought on day 0
    int sold = 0;           // Haven't sold yet
    int rest = 0;           // Haven't done anything yet

    for (int i = 1; i < n; i++) {
        int prevHeld = held, prevSold = sold, prevRest = rest;

        held = Math.max(prevHeld, prevRest - prices[i]);
        sold = prevHeld + prices[i];
        rest = Math.max(prevRest, prevSold);
    }

    return Math.max(sold, rest);
}`,
      codeAnnotations: [
        {
          line: "held = Math.max(prevHeld, prevRest - prices[i])",
          why: "Either keep holding from yesterday, or buy TODAY (only allowed from rest state, not right after selling).",
        },
        {
          line: "sold = prevHeld + prices[i]",
          why: "Sell today's stock - must have been holding yesterday.",
        },
        {
          line: "rest = Math.max(prevRest, prevSold)",
          why: "Either continue resting, or transition out of cooldown (yesterday we sold, today cooldown ends).",
        },
        {
          line: "return Math.max(sold, rest)",
          why: "Best final answer can't involve still holding stock (holding = unrealized profit, suboptimal to end there).",
        },
      ],
      dryRun: [
        {
          label: "prices = [1,2,3,0,2]",
          lines: [
            "Day0: held=-1, sold=0, rest=0",
            "",
            "Day1(price=2): held=max(-1,0-2=-2)=-1, sold=-1+2=1, rest=max(0,0)=0",
            "",
            "Day2(price=3): held=max(-1,0-3=-3)=-1, sold=-1+3=2, rest=max(0,1)=1",
            "",
            "Day3(price=0): held=max(-1,1-0=1)=1, sold=-1+0=-1, rest=max(1,2)=2",
            "",
            "Day4(price=2): held=max(1,2-2=0)=1, sold=1+2=3, rest=max(2,-1)=2",
            "",
            "Final: max(sold=3, rest=2)=3 ✓",
          ],
        },
      ],
      timeComplexity: "O(n)",
      timeWhy: "Single pass, constant work per day.",
      spaceComplexity: "O(1)",
      spaceWhy: "Only three state variables tracked.",
      weaknesses: ["Conceptually tricky - three interacting states require careful tracking of 'previous day' values before overwriting."],
      mistakes: [
        {
          bug: "Used already-updated 'held' or 'sold' value instead of PREVIOUS day's value",
          why: "All three new values must be computed from the SAME previous day's snapshot, not partially-updated current values.",
        },
        {
          bug: "Allowed buying directly from 'sold' state instead of requiring 'rest' first",
          why: "This IS the cooldown constraint - buying must come from 'rest', not immediately after selling.",
        },
      ],
      quiz: {
        question: "Why can you only buy from the 'rest' state, not 'sold'?",
        options: ["Arbitrary", "The cooldown constraint requires a full day of 'rest' after selling before buying again", "Performance optimization", "Random rule"],
        answer: 1,
      },
      pausePrompt: "Trace prices=[1,2,4] (no cooldown needed since only one transaction fits). What's the max profit?",
    },
  ],
  visualSummary: "Three-state DP (held/sold/rest) tracking cooldown constraint: O(n) time, O(1) space.",
  fixTheCode: {
    brokenCode: `int maxProfit(int[] prices) {
    int n = prices.length;
    if (n <= 1) return 0;

    int held = -prices[0], sold = 0, rest = 0;

    for (int i = 1; i < n; i++) {
        // BUG: uses already-updated 'held' instead of previous day's value!
        held = Math.max(held, rest - prices[i]);
        sold = held + prices[i];  // This 'held' is TODAY's updated value, not yesterday's!
        rest = Math.max(rest, sold);
    }

    return Math.max(sold, rest);
}`,
    bugs: [
      "Updates held, sold, rest sequentially using ALREADY-MODIFIED values instead of the previous day's snapshot.",
      "sold uses the just-updated 'held' (today's), not yesterday's 'held', causing incorrect state transitions.",
    ],
    fixedCode: `int maxProfit(int[] prices) {
    int n = prices.length;
    if (n <= 1) return 0;

    int held = -prices[0], sold = 0, rest = 0;

    for (int i = 1; i < n; i++) {
        int prevHeld = held, prevSold = sold, prevRest = rest;  // FIX: snapshot first

        held = Math.max(prevHeld, prevRest - prices[i]);
        sold = prevHeld + prices[i];
        rest = Math.max(prevRest, prevSold);
    }

    return Math.max(sold, rest);
}`,
    debugSteps: [
      "Broken: state transitions get corrupted mid-update, producing incorrect final profit",
      "Fixed: snapshots all three previous values BEFORE any updates, ensuring consistent transitions",
    ],
  },
  timedMinutes: 30,
  timedPrompt: "Code the three-state DP in 30 minutes. Watch out for using stale vs fresh values!",
  masteryQuiz: [
    {
      category: "concept",
      question: "What do the three states represent?",
      options: ["Buy/sell/hold prices", "Held (holding stock), Sold (just sold), Rest (free to buy)", "Three different days", "Random categories"],
      answer: 1,
    },
    {
      category: "technique",
      question: "Why snapshot previous values before updating?",
      options: ["Not necessary", "All three new states must derive from the SAME previous day's values, not partially-updated ones", "Performance only", "Style preference"],
      answer: 1,
    },
  ],
  takeaways: [
    "Three states: held, sold, rest - each with specific transition rules.",
    "Cooldown enforced by requiring 'rest' (not 'sold') before buying again.",
    "Must use previous day's snapshot values for ALL state updates, not partially-updated ones.",
  ],
  relatedPatterns: [
    "Best Time to Buy and Sell Stock (simpler, single-transaction version)",
    "House Robber (similar 'skip a step' constraint pattern)",
  ],
};
