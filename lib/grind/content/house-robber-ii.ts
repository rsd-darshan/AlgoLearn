import type { GrindProblemContent } from "../types";

export const houseRobberIIGrind: GrindProblemContent = {
  slug: "house-robber-ii",
  pattern: "DP",
  dataStructures: ["Dynamic Programming"],
  depth: "full",
  realWorldAnalogy: "Same street of houses, but now it's a circular neighborhood - the first and last houses are ALSO adjacent (connected). This means you can't rob both the first AND last house. Solve it by considering two scenarios: 'exclude the first house' or 'exclude the last house', then take the better result.",
  analogy: "Houses arranged in a CIRCLE (first and last are adjacent). Find max amount robbable without robbing two adjacent houses.",
  intuition: "Since first and last are now adjacent, you can never rob BOTH. Split into two cases: solve House Robber I on houses[0..n-2] (excluding last) and houses[1..n-1] (excluding first). Take the max.",
  whyTricky: ["The circular constraint means the SAME array can't just use House Robber I directly.", "Must handle edge case of a SINGLE house (no 'circle' issue exists)."],
  hiddenClues: ["Case 1: rob houses[0..n-2] (skip last house entirely).", "Case 2: rob houses[1..n-1] (skip first house entirely).", "Answer = max(case1, case2). Reuses House Robber I logic on subarrays."],
  constraints: ["1 ≤ nums.length ≤ 100"],
  examples: [
    {
      input: "nums = [2,3,2]",
      output: "3",
      explanation: "Can't rob both house 0 and house 2 (circular adjacency). Best: rob just house 1 (value 3).",
    },
  ],
  edgeCases: ["Single house → just rob it (no circular constraint applies)", "Two houses → max of the two"],
  interviewerFocus: ["Why split into two cases?", "How handle the single-house edge case?"],
  whyBruteFirst: "This problem directly builds on House Robber I - the optimal strategy IS to reuse that solution on two subarrays.",
  approaches: [
    {
      level: "optimal",
      title: "Optimal — Two Linear House Robber Calls",
      intuition: "Since houses[0] and houses[n-1] can't BOTH be robbed (circular adjacency), compute House Robber I on [0..n-2] and separately on [1..n-1]. Take the maximum of the two results.",
      whyBeginners: "Think of it as breaking the circle at one of two points: either 'don't consider the last house' or 'don't consider the first house' - solve each as a normal (non-circular) street, then pick the better answer.",
      theory: "O(n): two linear passes, each O(n).",
      logicSteps: [
        "Special case: if only 1 house, return its value directly",
        "Case A: robLinear(houses[0..n-2]) - excludes last house",
        "Case B: robLinear(houses[1..n-1]) - excludes first house",
        "Return max(Case A, Case B)",
      ],
      code: `int rob(int[] nums) {
    int n = nums.length;
    if (n == 1) return nums[0];  // Special case: no circular issue

    // Case A: exclude last house
    int caseA = robLinear(nums, 0, n - 2);
    // Case B: exclude first house
    int caseB = robLinear(nums, 1, n - 1);

    return Math.max(caseA, caseB);
}

private int robLinear(int[] nums, int start, int end) {
    int prev2 = 0, prev1 = 0;

    for (int i = start; i <= end; i++) {
        int current = Math.max(prev1, prev2 + nums[i]);
        prev2 = prev1;
        prev1 = current;
    }

    return prev1;
}`,
      codeAnnotations: [
        {
          line: "if (n == 1) return nums[0]",
          why: "Single house has no circular adjacency issue - just rob it.",
        },
        {
          line: "int caseA = robLinear(nums, 0, n - 2)",
          why: "Solve as a normal street, considering only houses 0 through n-2 (excluding the last).",
        },
        {
          line: "int caseB = robLinear(nums, 1, n - 1)",
          why: "Solve as a normal street, considering only houses 1 through n-1 (excluding the first).",
        },
      ],
      dryRun: [
        {
          label: "nums = [2,3,2]",
          lines: [
            "n=3, not single house",
            "Case A: robLinear(nums, 0, 1) → considers [2,3]",
            "  prev2=0,prev1=0. i=0(2): current=max(0,2)=2,prev1=2. i=1(3): current=max(2,0+3)=3,prev1=3",
            "  Case A = 3",
            "",
            "Case B: robLinear(nums, 1, 2) → considers [3,2]",
            "  prev2=0,prev1=0. i=1(3): current=max(0,3)=3,prev1=3. i=2(2): current=max(3,0+2)=3,prev1=3",
            "  Case B = 3",
            "",
            "Return max(3,3) = 3 ✓",
          ],
        },
      ],
      timeComplexity: "O(n)",
      timeWhy: "Two linear passes over subarrays.",
      spaceComplexity: "O(1)",
      spaceWhy: "Each robLinear call uses only O(1) extra space.",
      weaknesses: [],
      mistakes: [
        {
          bug: "Forgot the single-house special case",
          why: "robLinear(nums, 0, -1) or similar would cause index issues or incorrect results for n=1.",
        },
        {
          bug: "Only considered one case (e.g., only excluding last house)",
          why: "Must check BOTH exclusion scenarios and take the maximum - excluding only one might not be optimal.",
        },
      ],
      quiz: {
        question: "Why must we solve TWO separate cases?",
        options: ["Unnecessary, one case suffices", "First and last house can't both be robbed; must try excluding each separately and compare", "Performance optimization only", "Required by problem statement literally"],
        answer: 1,
      },
      pausePrompt: "Trace nums=[1,2,3,1] as a circular street. What's the max?",
    },
  ],
  visualSummary: "Two House Robber I calls on subarrays (excluding first vs excluding last): O(n) time, O(1) space.",
  fixTheCode: {
    brokenCode: `int rob(int[] nums) {
    int n = nums.length;
    // BUG: missing single-house special case!

    int caseA = robLinear(nums, 0, n - 2);
    int caseB = robLinear(nums, 1, n - 1);

    return Math.max(caseA, caseB);
}`,
    bugs: [
      "For n=1, robLinear(nums, 0, -1) would have start > end, likely returning 0 for BOTH cases, giving wrong answer of 0 instead of nums[0].",
    ],
    fixedCode: `int rob(int[] nums) {
    int n = nums.length;
    if (n == 1) return nums[0];  // FIX: handle single house

    int caseA = robLinear(nums, 0, n - 2);
    int caseB = robLinear(nums, 1, n - 1);

    return Math.max(caseA, caseB);
}`,
    debugSteps: [
      "Broken: nums=[5] returns 0 instead of correct answer 5",
      "Fixed: correctly handles single-house case by returning its value directly",
    ],
  },
  timedMinutes: 20,
  timedPrompt: "Code House Robber II using two linear calls in 20 minutes.",
  masteryQuiz: [
    {
      category: "concept",
      question: "Why can't first and last house both be robbed?",
      options: ["Arbitrary rule", "They're circularly adjacent in this variant", "Random constraint", "They never could be robbed"],
      answer: 1,
    },
    {
      category: "edge-case",
      question: "Why handle n=1 as a special case?",
      options: ["Not necessary", "No circular adjacency issue exists with just one house", "Performance only", "Arbitrary"],
      answer: 1,
    },
  ],
  takeaways: [
    "Circular constraint: first and last house can't both be robbed.",
    "Split into two cases (exclude first, exclude last), solve each as linear House Robber I.",
    "Take the maximum of both cases; handle single-house edge case separately.",
  ],
  relatedPatterns: [
    "House Robber (linear, non-circular base case)",
  ],
};
