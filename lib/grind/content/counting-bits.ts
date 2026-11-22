import type { GrindProblemContent } from "../types";

export const countingBitsGrind: GrindProblemContent = {
  slug: "counting-bits",
  pattern: "DP + Bits",
  dataStructures: ["Dynamic Programming", "Bit Manipulation"],
  depth: "full",
  realWorldAnalogy: "Instead of counting 1-bits for EVERY number from 0 to n independently (recalculating from scratch each time), notice that each number's bit count relates directly to a SMALLER number you've already computed - like building a multiplication table by reusing previous rows instead of recalculating everything.",
  analogy: "Given n, return an array where ans[i] is the number of 1-bits in the binary representation of i, for all i from 0 to n.",
  intuition: "DP relationship: dp[i] = dp[i >> 1] + (i & 1). Right-shifting i by 1 removes the last bit; we've already computed that count. Add back 1 if the removed bit was a 1 (i&1 checks the last bit).",
  whyTricky: ["The DP relationship isn't obvious at first - requires recognizing that i>>1 is a smaller, already-computed subproblem.", "Alternative relationship also works: dp[i] = dp[i & (i-1)] + 1 (using Brian Kernighan's trick)."],
  hiddenClues: ["dp[0]=0 (base case).", "dp[i] = dp[i>>1] + (i&1): reuse the count for i with its last bit removed, add 1 if that removed bit was set."],
  constraints: ["0 ≤ n ≤ 10^5"],
  examples: [
    {
      input: "n = 5",
      output: "[0,1,1,2,1,2]",
      explanation: "0=0000(0 bits), 1=0001(1), 2=0010(1), 3=0011(2), 4=0100(1), 5=0101(2).",
    },
  ],
  edgeCases: ["n=0 → just [0]"],
  interviewerFocus: ["Explain the DP recurrence dp[i]=dp[i>>1]+(i&1).", "Why is this more efficient than computing each number's bits independently?"],
  whyBruteFirst: "Brute: for each number, count bits independently (Brian Kernighan's or bit-checking) = O(n log n) or O(32n). Optimal: DP reusing previous results = O(n).",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — Count Bits Independently",
      intuition: "For each number from 0 to n, independently count its 1-bits using Brian Kernighan's algorithm or bit-checking.",
      whyBeginners: "For every number, just count its bits from scratch, like solving the 'Number of 1 Bits' problem repeatedly.",
      theory: "O(n log n): n numbers, each taking O(log n) to count bits.",
      logicSteps: ["For each i from 0 to n: independently count 1-bits using n&(n-1) trick"],
      code: `int[] countBits(int n) {
    int[] result = new int[n + 1];

    for (int i = 0; i <= n; i++) {
        int count = 0;
        int num = i;
        while (num != 0) {
            num = num & (num - 1);
            count++;
        }
        result[i] = count;
    }

    return result;
}`,
      codeAnnotations: [],
      dryRun: [],
      timeComplexity: "O(n log n)",
      timeWhy: "n numbers, each requiring O(log n) bit-counting operations.",
      spaceComplexity: "O(n)",
      spaceWhy: "Result array.",
      weaknesses: ["Doesn't reuse previously computed results - redundant work."],
      mistakes: [],
      quiz: {
        question: "Can we reuse previously computed bit counts?",
        options: ["No", "Yes, dp[i] relates directly to dp[i>>1]", "Maybe", "Unlikely"],
        answer: 1,
      },
    },
    {
      level: "optimal",
      title: "Optimal — DP Using Previous Results",
      intuition: "dp[i] = dp[i >> 1] + (i & 1). Right-shifting removes the last bit (a smaller, already-solved subproblem); add 1 back if that removed bit was a 1.",
      whyBeginners: "Notice that shifting a number right by 1 (dividing by 2, dropping the last bit) gives you a SMALLER number whose bit count you've ALREADY calculated. Just add 1 if the bit you dropped happened to be a 1.",
      theory: "O(n): each dp[i] computed in O(1) using previous results.",
      logicSteps: ["dp[0]=0", "For i from 1 to n: dp[i] = dp[i>>1] + (i&1)"],
      code: `int[] countBits(int n) {
    int[] dp = new int[n + 1];

    for (int i = 1; i <= n; i++) {
        dp[i] = dp[i >> 1] + (i & 1);
    }

    return dp;
}`,
      codeAnnotations: [
        {
          line: "dp[i] = dp[i >> 1] + (i & 1)",
          why: "i>>1 removes the last bit (smaller subproblem, already computed). i&1 checks if that removed bit was 1, adding it back if so.",
        },
      ],
      dryRun: [
        {
          label: "n = 5",
          lines: [
            "dp[0]=0",
            "dp[1]=dp[0]+((1&1)=1)=0+1=1  (1 in binary: 1)",
            "dp[2]=dp[1]+((2&1)=0)=1+0=1  (2 in binary: 10, dp[1] is dp[10>>1]=dp[1]=1)",
            "dp[3]=dp[1]+((3&1)=1)=1+1=2  (3 in binary: 11)",
            "dp[4]=dp[2]+((4&1)=0)=1+0=1  (4 in binary: 100)",
            "dp[5]=dp[2]+((5&1)=1)=1+1=2  (5 in binary: 101)",
            "",
            "Result: [0,1,1,2,1,2] ✓",
          ],
        },
      ],
      timeComplexity: "O(n)",
      timeWhy: "Each dp[i] computed in O(1) using already-solved smaller subproblem.",
      spaceComplexity: "O(n)",
      spaceWhy: "DP array (also serves as output).",
      weaknesses: [],
      mistakes: [
        {
          bug: "Used dp[i-1] instead of dp[i>>1]",
          why: "The relevant smaller subproblem is i with its LAST BIT removed (i>>1), not simply i-1.",
        },
        {
          bug: "Used i%2 instead of i&1 (functionally same, but less idiomatic for bit problems)",
          why: "Both work correctly, but i&1 is the more direct 'last bit check' in bit manipulation context.",
        },
      ],
      quiz: {
        question: "Why does i>>1 represent an already-solved subproblem?",
        options: ["Coincidence", "Right-shifting removes the last bit, giving a SMALLER number whose bit count was already computed in an earlier iteration", "Random relationship", "It's not actually smaller"],
        answer: 1,
      },
    },
  ],
  visualSummary: "Brute: independent counting O(n log n). Optimal: DP reusing i>>1 O(n).",
  fixTheCode: {
    brokenCode: `int[] countBits(int n) {
    int[] dp = new int[n + 1];

    for (int i = 1; i <= n; i++) {
        dp[i] = dp[i - 1] + (i & 1);  // BUG: should be dp[i>>1], not dp[i-1]!
    }

    return dp;
}`,
    bugs: [
      "Uses dp[i-1] instead of dp[i>>1].",
      "This incorrect relationship doesn't correspond to any valid bit-counting recurrence, producing wrong results.",
    ],
    fixedCode: `int[] countBits(int n) {
    int[] dp = new int[n + 1];

    for (int i = 1; i <= n; i++) {
        dp[i] = dp[i >> 1] + (i & 1);  // FIX: i>>1
    }

    return dp;
}`,
    debugSteps: [
      "Broken: for n=5, produces incorrect sequence not matching actual bit counts",
      "Fixed: correctly uses the i>>1 relationship, producing accurate results",
    ],
  },
  timedMinutes: 15,
  timedPrompt: "Code the DP bit-counting solution in 15 minutes.",
  masteryQuiz: [
    {
      category: "concept",
      question: "What does i>>1 represent in this DP relationship?",
      options: ["i divided by 1", "i with its last bit removed (a smaller subproblem)", "i doubled", "Random shift"],
      answer: 1,
    },
  ],
  takeaways: [
    "dp[i] = dp[i>>1] + (i&1): reuse smaller subproblem's bit count.",
    "O(n) time by avoiding redundant independent bit-counting.",
  ],
  relatedPatterns: [
    "Number of 1 Bits (base bit-counting technique, non-DP)",
  ],
};
