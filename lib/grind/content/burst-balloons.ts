import type { GrindProblemContent } from "../types";

export const burstBalloonsGrind: GrindProblemContent = {
  slug: "burst-balloons",
  pattern: "Interval DP",
  dataStructures: ["2D Dynamic Programming", "Interval DP"],
  depth: "full",
  realWorldAnalogy: "Popping balloons at a carnival where popping one gives you coins equal to (left neighbor × current × right neighbor) - but 'neighbor' means whichever balloons are CURRENTLY left after previous pops. The genius trick: think BACKWARDS - instead of 'which balloon do I pop first', ask 'which balloon do I pop LAST in this range' (so its neighbors during that final pop are the fixed boundaries).",
  analogy: "Given balloons with values, burst all of them to maximize coins. Bursting balloon i gives nums[left]*nums[i]*nums[right], where left/right are the current neighbors.",
  intuition: "KEY INSIGHT: think about which balloon is burst LAST within a range (i,j), not first. If k is burst last in range (i,j), then boundaries i and j are still intact as its neighbors, and everything between i-k and k-j must be resolved independently first.",
  whyTricky: ["Extremely non-obvious: the natural 'which to pop first' framing leads to a mess since neighbors keep changing.", "The 'pop last' reframing is the critical unlock - once boundaries are fixed by thinking backwards, subproblems become independent.", "Must pad the array with virtual 1's at both ends to handle boundary balloons cleanly."],
  hiddenClues: ["Pad nums with 1 at both ends (virtual boundary balloons).", "dp[i][j] = max coins from bursting all balloons STRICTLY between i and j.", "For each possible LAST balloon k in (i,j): dp[i][j]=max(dp[i][j], dp[i][k]+nums[i]*nums[k]*nums[j]+dp[k][j])."],
  constraints: ["1 ≤ nums.length ≤ 300", "0 ≤ nums[i] ≤ 100"],
  examples: [
    {
      input: "nums = [3,1,5,8]",
      output: "167",
      explanation: "Optimal order: burst 1(→3×1×5=15), burst5(→3×5×8=120), burst3(→1×3×8=24), burst8(→1×8×1=8). Total=15+120+24+8=167.",
    },
  ],
  edgeCases: ["Single balloon → its value alone (with virtual 1's on both sides)", "Two balloons → order matters, try both"],
  interviewerFocus: ["Explain the 'burst last, not first' insight.", "Why pad with virtual 1's at the boundaries?"],
  whyBruteFirst: "Brute: try all n! possible burst orders = O(n!). Optimal: interval DP thinking about 'last burst' = O(n³).",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — Try All Burst Orders",
      intuition: "Recursively try bursting each remaining balloon, tracking current neighbors, exploring all possible orders.",
      whyBeginners: "Try every possible sequence of popping balloons, one at a time, calculating coins based on current neighbors at each pop.",
      theory: "O(n!): all possible orderings of bursting n balloons.",
      logicSteps: ["Recursively pick any remaining balloon to burst next", "Calculate coins using CURRENT neighbors", "Recurse on remaining balloons"],
      code: `int maxCoins(int[] nums) {
    List<Integer> balloons = new ArrayList<>();
    for (int n : nums) balloons.add(n);
    return burstAll(balloons);
}

private int burstAll(List<Integer> balloons) {
    if (balloons.isEmpty()) return 0;

    int maxCoins = 0;
    for (int i = 0; i < balloons.size(); i++) {
        int left = i > 0 ? balloons.get(i - 1) : 1;
        int right = i < balloons.size() - 1 ? balloons.get(i + 1) : 1;
        int coins = left * balloons.get(i) * right;

        List<Integer> remaining = new ArrayList<>(balloons);
        remaining.remove(i);

        maxCoins = Math.max(maxCoins, coins + burstAll(remaining));
    }

    return maxCoins;
}`,
      codeAnnotations: [],
      dryRun: [],
      timeComplexity: "O(n!)",
      timeWhy: "All possible orderings explored.",
      spaceComplexity: "O(n)",
      spaceWhy: "Recursion depth and list copies.",
      weaknesses: ["Factorial time is completely infeasible for n > 10 or so."],
      mistakes: [],
      quiz: {
        question: "Why is 'which to burst FIRST' a hard framing?",
        options: ["It's not hard", "Neighbors keep changing after each burst, making subproblems dependent on order", "Random reason", "No issue exists"],
        answer: 1,
      },
    },
    {
      level: "optimal",
      title: "Optimal — Interval DP (Think 'Burst LAST')",
      intuition: "Instead of choosing which balloon to burst FIRST, think about which balloon is burst LAST in a given range. That balloon's neighbors during ITS burst are the fixed range boundaries - making subproblems on either side independent.",
      whyBeginners: "Imagine looking at a stretch of balloons and asking: 'if I could rewind time, which ONE balloon was the LAST one standing (and then popped) in this stretch?' Whichever it is, its neighbors at that final moment are the original boundary balloons - everything else must have already been cleared out on both sides.",
      theory: "O(n³): O(n²) intervals, each trying O(n) possible 'last burst' choices.",
      logicSteps: [
        "Pad nums with virtual 1's at both ends: [1, nums..., 1]",
        "dp[i][j] = max coins bursting all balloons STRICTLY between indices i and j",
        "For each interval length, for each (i,j), try each k strictly between as the LAST burst:",
        "  dp[i][j] = max(dp[i][j], dp[i][k] + nums[i]*nums[k]*nums[j] + dp[k][j])",
      ],
      code: `int maxCoins(int[] nums) {
    int n = nums.length;
    int[] balloons = new int[n + 2];
    balloons[0] = 1;
    balloons[n + 1] = 1;
    for (int i = 0; i < n; i++) balloons[i + 1] = nums[i];

    int[][] dp = new int[n + 2][n + 2];

    // Length of interval (exclusive boundaries)
    for (int length = 2; length <= n + 1; length++) {
        for (int i = 0; i + length <= n + 1; i++) {
            int j = i + length;

            for (int k = i + 1; k < j; k++) {
                int coins = balloons[i] * balloons[k] * balloons[j] + dp[i][k] + dp[k][j];
                dp[i][j] = Math.max(dp[i][j], coins);
            }
        }
    }

    return dp[0][n + 1];
}`,
      codeAnnotations: [
        {
          line: "balloons[0] = 1; balloons[n + 1] = 1",
          why: "Virtual boundary balloons - simplifies edge cases (bursting the actual first/last real balloon).",
        },
        {
          line: "for (int k = i + 1; k < j; k++)",
          why: "Try every possible balloon k as the LAST one burst within the (i,j) range.",
        },
        {
          line: "int coins = balloons[i] * balloons[k] * balloons[j] + dp[i][k] + dp[k][j]",
          why: "k's burst value uses i,j as ITS neighbors (since everything else in range already cleared), plus independently-solved subproblems on each side.",
        },
      ],
      dryRun: [
        {
          label: "nums = [3,1,5,8], padded to [1,3,1,5,8,1]",
          lines: [
            "Small intervals first (length 2): all dp[i][i+2]=balloons[i]*balloons[i+1]*balloons[i+2]",
            "e.g., dp[0][2]=1*3*1=3 (just balloon '3' alone with padding)",
            "",
            "Larger intervals build using smaller ones...",
            "",
            "Eventually dp[0][5] (full range) considers each k as last burst:",
            "  k=2(value5): dp[0][2]+1*5*1+dp[2][5]",
            "  k=1(value3): similar calculation",
            "  k=3(value8): similar",
            "  Take the max across all k choices",
            "",
            "Final dp[0][5] = 167 ✓",
          ],
        },
      ],
      timeComplexity: "O(n³)",
      timeWhy: "O(n²) intervals (i,j pairs), each trying O(n) possible k values.",
      spaceComplexity: "O(n²)",
      spaceWhy: "2D DP table for all interval combinations.",
      weaknesses: ["The core insight (think 'last burst') is genuinely difficult to derive independently - this is one of the hardest DP problems."],
      mistakes: [
        {
          bug: "Tried to think about 'first burst' instead of 'last burst'",
          why: "First-burst framing makes neighbors change unpredictably; last-burst framing fixes the boundaries, making subproblems clean and independent.",
        },
        {
          bug: "Forgot to pad with virtual 1's at boundaries",
          why: "Without padding, bursting the actual first/last balloon requires special-casing rather than uniform treatment.",
        },
      ],
      quiz: {
        question: "Why think about the LAST balloon burst in a range, not the first?",
        options: ["Arbitrary choice", "Fixes the neighbors during that burst to be the ORIGINAL range boundaries, making left/right subproblems independent", "No real difference", "Performance only"],
        answer: 1,
      },
      pausePrompt: "Try to manually verify why bursting order [1,5,3,8] gives 167 for nums=[3,1,5,8].",
    },
  ],
  visualSummary: "Brute: try all orders O(n!). Optimal: interval DP thinking 'burst last' O(n³).",
  fixTheCode: {
    brokenCode: `int maxCoins(int[] nums) {
    int n = nums.length;
    int[] balloons = new int[n + 2];
    balloons[0] = 1;
    balloons[n + 1] = 1;
    for (int i = 0; i < n; i++) balloons[i + 1] = nums[i];

    int[][] dp = new int[n + 2][n + 2];

    for (int length = 2; length <= n + 1; length++) {
        for (int i = 0; i + length <= n + 1; i++) {
            int j = i + length;

            for (int k = i + 1; k < j; k++) {
                // BUG: uses dp[i][k-1] and dp[k+1][j] instead of dp[i][k] and dp[k][j]!
                int coins = balloons[i] * balloons[k] * balloons[j] + dp[i][k-1] + dp[k+1][j];
                dp[i][j] = Math.max(dp[i][j], coins);
            }
        }
    }

    return dp[0][n + 1];
}`,
    bugs: [
      "Uses dp[i][k-1] and dp[k+1][j] instead of the correct dp[i][k] and dp[k][j].",
      "The DP table represents 'bursting everything STRICTLY between' the two boundary indices - k itself is the shared boundary for both subproblems, not excluded via k-1/k+1.",
    ],
    fixedCode: `int maxCoins(int[] nums) {
    int n = nums.length;
    int[] balloons = new int[n + 2];
    balloons[0] = 1;
    balloons[n + 1] = 1;
    for (int i = 0; i < n; i++) balloons[i + 1] = nums[i];

    int[][] dp = new int[n + 2][n + 2];

    for (int length = 2; length <= n + 1; length++) {
        for (int i = 0; i + length <= n + 1; i++) {
            int j = i + length;

            for (int k = i + 1; k < j; k++) {
                // FIX: use dp[i][k] and dp[k][j] (k is the shared boundary)
                int coins = balloons[i] * balloons[k] * balloons[j] + dp[i][k] + dp[k][j];
                dp[i][j] = Math.max(dp[i][j], coins);
            }
        }
    }

    return dp[0][n + 1];
}`,
    debugSteps: [
      "Broken: incorrect indices break the DP table's meaning, producing wrong (lower) totals",
      "Fixed: correctly treats k as the shared boundary for both left and right subproblems",
    ],
  },
  timedMinutes: 40,
  timedPrompt: "Code Burst Balloons interval DP in 40 minutes. This is one of the hardest DP problems - the insight matters more than the code!",
  masteryQuiz: [
    {
      category: "concept",
      question: "The critical insight for this problem is?",
      options: ["Sort balloons first", "Think about which balloon is burst LAST (not first) in a range", "Use a greedy approach", "Always burst smallest first"],
      answer: 1,
    },
    {
      category: "technique",
      question: "Why pad the array with virtual 1's at both ends?",
      options: ["Not necessary", "Simplifies boundary handling for the actual first/last real balloons", "Required by Java arrays", "Improves performance only"],
      answer: 1,
    },
  ],
  takeaways: [
    "Think 'which balloon is burst LAST', not first - this fixes neighbors to the original boundaries.",
    "Pad array with virtual 1's to simplify boundary cases.",
    "dp[i][j] represents max coins from bursting everything STRICTLY between i and j.",
  ],
  relatedPatterns: [
    "Matrix Chain Multiplication (classic interval DP problem)",
    "Longest Increasing Path in a Matrix (different DP style, but also 'hard' tier)",
  ],
};
