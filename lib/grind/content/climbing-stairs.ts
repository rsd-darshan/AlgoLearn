import type { GrindProblemContent } from "../types";

export const climbingStairsGrind: GrindProblemContent = {
  slug: "climbing-stairs",
  pattern: "DP",
  dataStructures: ["Dynamic Programming", "Fibonacci Pattern"],
  depth: "full",
  realWorldAnalogy: "Climbing a staircase where each step you can take 1 or 2 stairs at a time. The number of ways to reach step n equals the ways to reach step n-1 (then take 1 stair) plus ways to reach step n-2 (then take 2 stairs) - this is exactly the Fibonacci sequence!",
  analogy: "Given n steps, count the distinct ways to climb to the top, taking either 1 or 2 steps at a time.",
  intuition: "ways(n) = ways(n-1) + ways(n-2). To reach step n, your LAST move was either a 1-step from n-1, or a 2-step from n-2.",
  whyTricky: ["Not obvious at first that this maps directly to Fibonacci.", "Naive recursion without memoization recalculates the same subproblems exponentially many times."],
  hiddenClues: ["Base cases: ways(1)=1, ways(2)=2.", "ways(n) = ways(n-1) + ways(n-2) for n>2.", "Can optimize space: only need the last two values, not a full array."],
  constraints: ["1 ≤ n ≤ 45"],
  examples: [
    {
      input: "n = 3",
      output: "3",
      explanation: "Ways: (1,1,1), (1,2), (2,1).",
    },
  ],
  edgeCases: ["n=1 → 1 way", "n=2 → 2 ways"],
  interviewerFocus: ["Why does this map to Fibonacci?", "How optimize space from O(n) to O(1)?"],
  whyBruteFirst: "Brute: naive recursion recalculates overlapping subproblems = O(2^n). DP: bottom-up or memoized = O(n) time.",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — Naive Recursion",
      intuition: "Recursively compute ways(n) = ways(n-1) + ways(n-2), without caching results.",
      whyBeginners: "Direct translation of the recurrence relation into recursive code.",
      theory: "O(2^n): exponential because the same subproblems are recalculated many times.",
      logicSteps: ["Base case: n<=2, return n", "Otherwise: return climbStairs(n-1) + climbStairs(n-2)"],
      code: `int climbStairs(int n) {
    if (n <= 2) return n;
    return climbStairs(n - 1) + climbStairs(n - 2);
}`,
      codeAnnotations: [
        {
          line: "return climbStairs(n - 1) + climbStairs(n - 2)",
          why: "Direct recurrence, but recalculates same values repeatedly (e.g., climbStairs(3) computed multiple times for larger n).",
        },
      ],
      dryRun: [
        {
          label: "n = 4",
          lines: [
            "climbStairs(4) = climbStairs(3) + climbStairs(2)",
            "  climbStairs(3) = climbStairs(2) + climbStairs(1) = 2+1 = 3",
            "  climbStairs(2) = 2 (base case, computed AGAIN, wastefully)",
            "climbStairs(4) = 3 + 2 = 5 ✓ (but climbStairs(2) was computed twice)",
          ],
        },
      ],
      timeComplexity: "O(2^n)",
      timeWhy: "Each call branches into 2 more calls, forming an exponential tree with massive redundant recomputation.",
      spaceComplexity: "O(n)",
      spaceWhy: "Recursion stack depth.",
      weaknesses: ["Extremely slow for even moderately large n (n=45 would take far too long)."],
      mistakes: [],
      quiz: {
        question: "Why is naive recursion so slow?",
        options: ["It's not slow", "Recalculates the same subproblems exponentially many times", "Java overhead", "Random"],
        answer: 1,
      },
    },
    {
      level: "optimal",
      title: "Optimal — Bottom-Up DP (Space Optimized)",
      intuition: "Build up from the base cases iteratively, only keeping track of the last two values (like computing Fibonacci iteratively).",
      whyBeginners: "Instead of climbing the recursion tree repeatedly, just calculate the answer for step 1, then step 2, then step 3, etc., building on what you already know.",
      theory: "O(n) time, O(1) space.",
      logicSteps: [
        "If n<=2, return n directly",
        "prev2=1 (ways to reach step 1), prev1=2 (ways to reach step 2)",
        "For each step from 3 to n: current = prev1+prev2, shift prev2=prev1, prev1=current",
        "Return prev1",
      ],
      code: `int climbStairs(int n) {
    if (n <= 2) return n;

    int prev2 = 1;  // ways(1)
    int prev1 = 2;  // ways(2)

    for (int i = 3; i <= n; i++) {
        int current = prev1 + prev2;
        prev2 = prev1;
        prev1 = current;
    }

    return prev1;
}`,
      codeAnnotations: [
        {
          line: "int prev2 = 1; int prev1 = 2",
          why: "Initialize with base cases ways(1) and ways(2).",
        },
        {
          line: "int current = prev1 + prev2",
          why: "Fibonacci-style recurrence: current step = sum of previous two.",
        },
        {
          line: "prev2 = prev1; prev1 = current",
          why: "Shift the window forward - only need the last two values, not a full array.",
        },
      ],
      dryRun: [
        {
          label: "n = 5",
          lines: [
            "prev2=1, prev1=2",
            "i=3: current=2+1=3, prev2=2, prev1=3",
            "i=4: current=3+2=5, prev2=3, prev1=5",
            "i=5: current=5+3=8, prev2=5, prev1=8",
            "Return prev1=8 ✓ (matches Fibonacci: 1,2,3,5,8)",
          ],
        },
      ],
      timeComplexity: "O(n)",
      timeWhy: "Single loop from 3 to n.",
      spaceComplexity: "O(1)",
      spaceWhy: "Only track two previous values, not a full DP array.",
      weaknesses: [],
      mistakes: [
        {
          bug: "Used a full DP array when only last two values are needed",
          why: "Wastes O(n) space when O(1) is achievable - not wrong, just suboptimal.",
        },
        {
          bug: "Wrong base case initialization (e.g., prev1=1, prev2=1)",
          why: "Must match ways(1)=1 and ways(2)=2 specifically for this problem.",
        },
      ],
      quiz: {
        question: "Why only need to track the last TWO values?",
        options: ["Arbitrary optimization", "Recurrence ways(n)=ways(n-1)+ways(n-2) only depends on the immediately preceding two values", "Saves no real space", "Required by problem"],
        answer: 1,
      },
      pausePrompt: "Manually compute climbStairs(6) using the iterative approach.",
    },
  ],
  visualSummary: "Brute: naive recursion O(2^n). Optimal: iterative DP O(n) time, O(1) space.",
  fixTheCode: {
    brokenCode: `int climbStairs(int n) {
    if (n <= 2) return n;

    int prev2 = 1, prev1 = 1;  // BUG: prev1 should be 2, not 1!

    for (int i = 3; i <= n; i++) {
        int current = prev1 + prev2;
        prev2 = prev1;
        prev1 = current;
    }

    return prev1;
}`,
    bugs: [
      "Initializes prev1 = 1 instead of 2.",
      "ways(2) should be 2 (two ways: 1+1 or 2), not 1.",
    ],
    fixedCode: `int climbStairs(int n) {
    if (n <= 2) return n;

    int prev2 = 1, prev1 = 2;  // FIX: correct base cases

    for (int i = 3; i <= n; i++) {
        int current = prev1 + prev2;
        prev2 = prev1;
        prev1 = current;
    }

    return prev1;
}`,
    debugSteps: [
      "Broken: for n=3, computes 1+1=2 instead of correct 2+1=3",
      "Fixed: correctly initializes base cases, produces accurate Fibonacci-like sequence",
    ],
  },
  timedMinutes: 10,
  timedPrompt: "Code the space-optimized iterative DP in 10 minutes.",
  masteryQuiz: [
    {
      category: "concept",
      question: "This problem is equivalent to which classic sequence?",
      options: ["Prime numbers", "Fibonacci sequence", "Factorial", "Perfect squares"],
      answer: 1,
    },
    {
      category: "optimization",
      question: "Why can we use O(1) space instead of O(n) array?",
      options: ["Not possible", "Recurrence only depends on the last two values", "Java optimizes automatically", "Doesn't matter"],
      answer: 1,
    },
  ],
  takeaways: [
    "ways(n) = ways(n-1) + ways(n-2) - exactly the Fibonacci recurrence.",
    "Bottom-up iteration avoids recalculating overlapping subproblems.",
    "Only need to track the last two values for O(1) space.",
  ],
  relatedPatterns: [
    "Min Cost Climbing Stairs (similar recurrence with costs)",
    "House Robber (similar 'last two states' DP pattern)",
  ],
};
