import type { GrindProblemContent } from "../types";

export const jumpGameIIGrind: GrindProblemContent = {
  slug: "jump-game-ii",
  pattern: "Greedy",
  dataStructures: ["Greedy", "BFS-like Level Tracking"],
  depth: "full",
  realWorldAnalogy: "Not just checking IF you can reach the end (like Jump Game I), but finding the MINIMUM number of hops needed - like finding the fewest possible stepping-stone jumps across a river, always choosing wisely within your current 'reach zone' before committing to the next jump.",
  analogy: "Given an array where nums[i] is max jump length from i, find the MINIMUM number of jumps to reach the last index.",
  intuition: "Greedy BFS-like approach: track the current jump's boundary (farthest reachable with CURRENT jump count) and the next jump's potential farthest. When you exhaust the current boundary, that's forced - increment jump count and move boundary to the next farthest.",
  whyTricky: ["Conceptually like BFS 'levels' - each level represents one additional jump, and you must find the farthest you COULD reach within each level before advancing.", "Don't jump greedily at every step; instead, track the boundary of what's reachable with current jump count, and only increment when you MUST move to the next level."],
  hiddenClues: ["currentEnd = farthest reachable with the jumps used so far.", "farthest = farthest reachable if we take one more jump from anywhere in current range.", "When i reaches currentEnd, we've explored everything in this jump count - increment jumps, set currentEnd = farthest."],
  constraints: ["1 ≤ nums.length ≤ 10^4", "It's guaranteed you can reach the last index"],
  examples: [
    {
      input: "nums = [2,3,1,1,4]",
      output: "2",
      explanation: "Jump 1 step from index 0 to 1, then 3 steps to reach the last index. 2 jumps total.",
    },
  ],
  edgeCases: ["Single element → 0 jumps needed (already there)", "Can reach end in one jump → 1"],
  interviewerFocus: ["Explain the 'boundary' concept - why not greedily jump the farthest at every single step?", "How does this relate to BFS level-order thinking?"],
  whyBruteFirst: "Brute: BFS/DP exploring all possible jump sequences = O(n²). Optimal: greedy boundary-tracking = O(n).",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — DP (Minimum Jumps to Each Index)",
      intuition: "dp[i] = minimum jumps to reach index i. For each index, check all previous indices that could jump to it, take the minimum+1.",
      whyBeginners: "For each position, figure out the fewest jumps needed by checking every possible PREVIOUS position that could have jumped here.",
      theory: "O(n²): for each index, checking all previous reachable positions.",
      logicSteps: ["dp[0]=0", "For each i: for each j<i where j+nums[j]>=i: dp[i]=min(dp[i],dp[j]+1)"],
      code: `int jump(int[] nums) {
    int n = nums.length;
    int[] dp = new int[n];
    Arrays.fill(dp, Integer.MAX_VALUE);
    dp[0] = 0;

    for (int i = 1; i < n; i++) {
        for (int j = 0; j < i; j++) {
            if (j + nums[j] >= i && dp[j] != Integer.MAX_VALUE) {
                dp[i] = Math.min(dp[i], dp[j] + 1);
            }
        }
    }

    return dp[n - 1];
}`,
      codeAnnotations: [],
      dryRun: [],
      timeComplexity: "O(n²)",
      timeWhy: "Nested loop checking all previous positions for each index.",
      spaceComplexity: "O(n)",
      spaceWhy: "DP array.",
      weaknesses: ["Quadratic time; can be improved with greedy approach."],
      mistakes: [],
      quiz: {
        question: "Can we avoid checking all previous positions for each index?",
        options: ["No", "Yes, using greedy boundary-tracking similar to BFS levels", "Maybe", "Unlikely"],
        answer: 1,
      },
    },
    {
      level: "optimal",
      title: "Optimal — Greedy Boundary Tracking",
      intuition: "Track currentEnd (farthest reachable with jumps used so far) and farthest (best next-jump potential from anywhere within current range). When i reaches currentEnd, we've exhausted this jump count - must jump again.",
      whyBeginners: "Think of it like BFS layers: 'everything reachable in 1 jump' is one layer, 'everything reachable in 2 jumps' is the next layer. Track where the CURRENT layer ends; once you've explored the whole layer, you're forced into the next one.",
      theory: "O(n): single pass, constant work per element.",
      logicSteps: [
        "jumps=0, currentEnd=0, farthest=0",
        "For each i (except last): farthest=max(farthest, i+nums[i])",
        "If i==currentEnd: jumps++, currentEnd=farthest",
      ],
      code: `int jump(int[] nums) {
    int jumps = 0;
    int currentEnd = 0;
    int farthest = 0;

    for (int i = 0; i < nums.length - 1; i++) {
        farthest = Math.max(farthest, i + nums[i]);

        if (i == currentEnd) {
            jumps++;
            currentEnd = farthest;
        }
    }

    return jumps;
}`,
      codeAnnotations: [
        {
          line: "farthest = Math.max(farthest, i + nums[i])",
          why: "Track the best possible reach if we were to jump from ANYWHERE within the current range.",
        },
        {
          line: "if (i == currentEnd) { jumps++; currentEnd = farthest; }",
          why: "We've explored everything reachable with current jump count - must commit to another jump, extending boundary to farthest found.",
        },
      ],
      dryRun: [
        {
          label: "nums = [2,3,1,1,4]",
          lines: [
            "jumps=0, currentEnd=0, farthest=0",
            "",
            "i=0: farthest=max(0,0+2)=2. i==currentEnd(0)? YES → jumps=1, currentEnd=2",
            "",
            "i=1: farthest=max(2,1+3)=4. i==currentEnd(2)? NO",
            "",
            "i=2: farthest=max(4,2+1)=4. i==currentEnd(2)? YES → jumps=2, currentEnd=4",
            "",
            "i=3: farthest=max(4,3+1)=4. i==currentEnd(4)? NO",
            "",
            "Loop ends (i<n-1=4)",
            "",
            "Return jumps=2 ✓",
          ],
        },
      ],
      timeComplexity: "O(n)",
      timeWhy: "Single pass, constant work per element.",
      spaceComplexity: "O(1)",
      spaceWhy: "Only tracking a few variables.",
      weaknesses: ["Conceptually requires understanding the 'boundary/layer' insight, which isn't immediately obvious."],
      mistakes: [
        {
          bug: "Incremented jumps at every step instead of only when i==currentEnd",
          why: "Would massively overcount jumps - only count when FORCED to move to the next reachable layer.",
        },
        {
          bug: "Looped through all n elements instead of n-1",
          why: "Once we're AT the last index, no more jumps needed - looping to n would risk an extra unnecessary increment.",
        },
      ],
      quiz: {
        question: "When do we increment the jump counter?",
        options: ["Every iteration", "Only when i reaches currentEnd (exhausted current jump's range)", "Never", "Only at the start"],
        answer: 1,
      },
      pausePrompt: "Trace nums=[1,2,1,1,1] to see how the boundary/layer concept plays out.",
    },
  ],
  visualSummary: "Brute: DP O(n²). Optimal: greedy boundary tracking (BFS-like layers) O(n).",
  fixTheCode: {
    brokenCode: `int jump(int[] nums) {
    int jumps = 0;
    int currentEnd = 0;
    int farthest = 0;

    for (int i = 0; i < nums.length - 1; i++) {
        farthest = Math.max(farthest, i + nums[i]);
        jumps++;  // BUG: increments every iteration, not just at boundary!
        if (i == currentEnd) {
            currentEnd = farthest;
        }
    }

    return jumps;
}`,
    bugs: [
      "Increments jumps every iteration instead of only when i==currentEnd.",
      "Massively overcounts the actual number of jumps needed.",
    ],
    fixedCode: `int jump(int[] nums) {
    int jumps = 0;
    int currentEnd = 0;
    int farthest = 0;

    for (int i = 0; i < nums.length - 1; i++) {
        farthest = Math.max(farthest, i + nums[i]);
        if (i == currentEnd) {  // FIX: only increment here
            jumps++;
            currentEnd = farthest;
        }
    }

    return jumps;
}`,
    debugSteps: [
      "Broken: nums=[2,3,1,1,4] returns 4 (way too many) instead of correct 2",
      "Fixed: correctly increments only when forced to move to the next reachable layer",
    ],
  },
  timedMinutes: 25,
  timedPrompt: "Code the greedy boundary-tracking solution in 25 minutes.",
  masteryQuiz: [
    {
      category: "concept",
      question: "What does 'currentEnd' represent?",
      options: ["The last index", "Farthest reachable with jumps used SO FAR (current BFS-like layer boundary)", "Current position", "Total jumps needed"],
      answer: 1,
    },
    {
      category: "technique",
      question: "When do we increment jumps?",
      options: ["Every iteration", "Only when i reaches currentEnd (exhausted current layer)", "At the start only", "Randomly"],
      answer: 1,
    },
  ],
  takeaways: [
    "Greedy BFS-like layers: track current jump's boundary and next jump's potential farthest.",
    "Increment jump count ONLY when forced to move to the next layer (i==currentEnd).",
    "O(n) time, O(1) space.",
  ],
  relatedPatterns: [
    "Jump Game (simpler version, just checks reachability not minimum jumps)",
  ],
};
