import type { GrindProblemContent } from "../types";

export const jumpGameGrind: GrindProblemContent = {
  slug: "jump-game",
  pattern: "Greedy",
  dataStructures: ["Greedy"],
  depth: "full",
  realWorldAnalogy: "Hopping across stepping stones where each stone tells you the MAXIMUM distance you can jump from there. Instead of trying every possible jump combination, just track the FARTHEST point you could possibly reach so far - if that farthest point ever reaches or passes the last stone, you know you can make it.",
  analogy: "Given an array where nums[i] is the max jump length from position i, determine if you can reach the last index starting from index 0.",
  intuition: "Greedy: track the farthest reachable index as you scan left to right. If at any point your current position EXCEEDS the farthest reachable point, you're stuck (return false). If farthest ever reaches/exceeds the last index, return true.",
  whyTricky: ["Don't need to track EVERY possible path - just the single farthest reachable point is enough (greedy insight).", "Must check if current index is even reachable BEFORE using its jump value."],
  hiddenClues: ["farthest = max(farthest, i + nums[i]) at each reachable index i.", "If i > farthest at any point, current position is unreachable - return false."],
  constraints: ["1 ≤ nums.length ≤ 10^4"],
  examples: [
    {
      input: "nums = [2,3,1,1,4]",
      output: "true",
      explanation: "Jump 1 step from index 0 to 1, then 3 steps to reach last index.",
    },
    {
      input: "nums = [3,2,1,0,4]",
      output: "false",
      explanation: "Index 3 has value 0, gets stuck there, can't reach index 4.",
    },
  ],
  edgeCases: ["Single element → trivially true (already at the end)", "First element is 0 with more elements → false unless array has only 1 element"],
  interviewerFocus: ["Why track only the farthest point, not all reachable points?", "Why check i > farthest as the failure condition?"],
  whyBruteFirst: "Brute: recursive/DP exploration of all possible jump sequences = O(2^n) or O(n²) with memoization. Optimal: greedy single pass = O(n).",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — DP (Can Reach Each Index?)",
      intuition: "dp[i] = true if index i is reachable from index 0. For each reachable index, mark all indices within its jump range as reachable too.",
      whyBeginners: "For each position you can reach, check off all the OTHER positions you could jump to from there.",
      theory: "O(n²): for each index, potentially marking up to n other indices.",
      logicSteps: ["dp[0]=true", "For each i, if dp[i], mark dp[i+1..i+nums[i]] as true", "Return dp[n-1]"],
      code: `boolean canJump(int[] nums) {
    int n = nums.length;
    boolean[] dp = new boolean[n];
    dp[0] = true;

    for (int i = 0; i < n; i++) {
        if (!dp[i]) continue;
        for (int j = i + 1; j <= Math.min(i + nums[i], n - 1); j++) {
            dp[j] = true;
        }
    }

    return dp[n - 1];
}`,
      codeAnnotations: [],
      dryRun: [],
      timeComplexity: "O(n²)",
      timeWhy: "For each reachable index, marking up to n subsequent indices.",
      spaceComplexity: "O(n)",
      spaceWhy: "DP boolean array.",
      weaknesses: ["Quadratic time; doesn't need to track every single reachable index."],
      mistakes: [],
      quiz: {
        question: "Do we need to track EVERY reachable index?",
        options: ["Yes", "No, just the farthest reachable point suffices", "Maybe", "Depends"],
        answer: 1,
      },
    },
    {
      level: "optimal",
      title: "Optimal — Greedy Farthest Reach",
      intuition: "Track the single farthest index reachable so far. If current position ever exceeds this farthest point, we're stuck. If farthest reaches the end, success.",
      whyBeginners: "Just keep a running note of 'the furthest I could possibly get to'. As you walk through each position (if it's still reachable), update that note if this position lets you go even further.",
      theory: "O(n): single pass, constant work per element.",
      logicSteps: [
        "farthest = 0",
        "For each index i: if i > farthest, return false (stuck)",
        "Update farthest = max(farthest, i + nums[i])",
        "If farthest >= n-1 at any point, return true",
      ],
      code: `boolean canJump(int[] nums) {
    int farthest = 0;
    int n = nums.length;

    for (int i = 0; i < n; i++) {
        if (i > farthest) return false;  // Can't reach this index

        farthest = Math.max(farthest, i + nums[i]);

        if (farthest >= n - 1) return true;  // Can already reach the end
    }

    return true;
}`,
      codeAnnotations: [
        {
          line: "if (i > farthest) return false",
          why: "If current index is beyond what we could ever reach, we're stuck - impossible to continue.",
        },
        {
          line: "farthest = Math.max(farthest, i + nums[i])",
          why: "Update the farthest point reachable, considering this position's jump range.",
        },
      ],
      dryRun: [
        {
          label: "nums = [3,2,1,0,4]",
          lines: [
            "farthest=0",
            "",
            "i=0: 0<=farthest(0). farthest=max(0,0+3)=3",
            "i=1: 1<=farthest(3). farthest=max(3,1+2)=3",
            "i=2: 2<=farthest(3). farthest=max(3,2+1)=3",
            "i=3: 3<=farthest(3). farthest=max(3,3+0)=3",
            "i=4: 4>farthest(3)! return false ✓",
          ],
        },
      ],
      timeComplexity: "O(n)",
      timeWhy: "Single pass through the array.",
      spaceComplexity: "O(1)",
      spaceWhy: "Only tracking farthest variable.",
      weaknesses: [],
      mistakes: [
        {
          bug: "Checked i >= farthest instead of i > farthest",
          why: "i == farthest is still perfectly reachable (it IS the farthest point) - only i > farthest means stuck.",
        },
      ],
      quiz: {
        question: "Why check i > farthest, not i >= farthest?",
        options: ["Arbitrary", "i == farthest means we JUST barely reached this index - still valid, only strictly greater means stuck", "Bug in most solutions", "Doesn't matter"],
        answer: 1,
      },
    },
  ],
  visualSummary: "Brute: DP marking reachability O(n²). Optimal: greedy farthest-reach tracking O(n).",
  fixTheCode: {
    brokenCode: `boolean canJump(int[] nums) {
    int farthest = 0;
    int n = nums.length;

    for (int i = 0; i < n; i++) {
        if (i >= farthest) return false;  // BUG: should be > not >=!
        farthest = Math.max(farthest, i + nums[i]);
    }

    return true;
}`,
    bugs: [
      "Uses i >= farthest instead of i > farthest.",
      "This incorrectly treats reaching EXACTLY the farthest point as a failure, when it's actually the valid boundary case.",
    ],
    fixedCode: `boolean canJump(int[] nums) {
    int farthest = 0;
    int n = nums.length;

    for (int i = 0; i < n; i++) {
        if (i > farthest) return false;  // FIX: strictly greater
        farthest = Math.max(farthest, i + nums[i]);
        if (farthest >= n - 1) return true;
    }

    return true;
}`,
    debugSteps: [
      "Broken: nums=[1,0,1] incorrectly returns false at i=1 (i==farthest==1), when it should continue",
      "Fixed: correctly allows i==farthest as valid, only failing when strictly exceeded",
    ],
  },
  timedMinutes: 15,
  timedPrompt: "Code the greedy farthest-reach solution in 15 minutes.",
  masteryQuiz: [
    {
      category: "concept",
      question: "Why track only the farthest reachable index, not all reachable indices?",
      options: ["Arbitrary simplification", "Greedy insight: if we can reach the farthest point, we can reach everything before it too", "Loses information", "Not actually sufficient"],
      answer: 1,
    },
  ],
  takeaways: [
    "Greedy: track farthest reachable index, no need for full DP.",
    "Fail condition: current index EXCEEDS farthest (strictly greater).",
    "O(n) time, O(1) space.",
  ],
  relatedPatterns: [
    "Jump Game II (similar greedy, but minimizes jump COUNT)",
    "Gas Station (similar greedy single-pass technique)",
  ],
};
