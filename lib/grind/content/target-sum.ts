import type { GrindProblemContent } from "../types";

export const targetSumGrind: GrindProblemContent = {
  slug: "target-sum",
  pattern: "Subset DP",
  dataStructures: ["Dynamic Programming", "Subset Sum"],
  depth: "full",
  realWorldAnalogy: "Assigning a '+' or '-' sign to each number in a list so they sum to a specific target - like deciding which expenses to add and which to subtract to hit an exact budget target. Count how many different sign-assignment combinations achieve it.",
  analogy: "Given an array of numbers and a target, assign '+' or '-' to each number so the sum equals target. Count the number of ways to do this.",
  intuition: "This is secretly a subset-sum problem! If P = sum of positives, N = sum of negatives (as positive values), then P - N = target and P + N = totalSum. Solving gives P = (target + totalSum) / 2. Count subsets that sum to P.",
  whyTricky: ["The key insight (converting to subset-sum) is NOT obvious at first glance.", "Must handle the case where (target+totalSum) is odd or negative appropriately (no valid solution)."],
  hiddenClues: ["P (positive subset sum) = (totalSum + target) / 2.", "If this isn't a non-negative integer, return 0 (impossible).", "Otherwise, count subsets summing to P using standard 0/1 knapsack counting DP."],
  constraints: ["1 ≤ nums.length ≤ 20", "0 ≤ nums[i] ≤ 1000", "0 ≤ sum(nums) ≤ 1000", "-1000 ≤ target ≤ 1000"],
  examples: [
    {
      input: "nums = [1,1,1,1,1], target = 3",
      output: "5",
      explanation: "5 ways to achieve sum 3 using +/- on these five 1's.",
    },
  ],
  edgeCases: ["target impossible to reach → 0", "All zeros with target 0 → 2^n (each zero can be + or -)"],
  interviewerFocus: ["Explain the mathematical transformation to subset-sum.", "Why divide by 2, and what if it's not evenly divisible?"],
  whyBruteFirst: "Brute: try all 2^n sign combinations recursively = O(2^n). Optimal: transform to subset-sum counting DP = O(n × sum).",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — Try All Sign Combinations",
      intuition: "Recursively try both +num and -num for each number, count how many paths reach exactly target.",
      whyBeginners: "For each number, try adding it AND subtracting it, see how many full combinations hit the target.",
      theory: "O(2^n): each number has 2 choices (+ or -).",
      logicSteps: ["ways(index, currentSum): if index==n, return 1 if currentSum==target else 0", "Return ways(index+1, currentSum+nums[index]) + ways(index+1, currentSum-nums[index])"],
      code: `int findTargetSumWays(int[] nums, int target) {
    return ways(nums, 0, 0, target);
}

private int ways(int[] nums, int index, int currentSum, int target) {
    if (index == nums.length) {
        return currentSum == target ? 1 : 0;
    }

    return ways(nums, index + 1, currentSum + nums[index], target) +
           ways(nums, index + 1, currentSum - nums[index], target);
}`,
      codeAnnotations: [],
      dryRun: [],
      timeComplexity: "O(2^n)",
      timeWhy: "Each number branches into 2 recursive calls.",
      spaceComplexity: "O(n)",
      spaceWhy: "Recursion stack.",
      weaknesses: ["Exponential; doesn't scale well even for n=20 without optimization."],
      mistakes: [],
      quiz: {
        question: "Can this be transformed into a different, more efficient problem?",
        options: ["No", "Yes, into a subset-sum counting problem", "Maybe", "Unlikely"],
        answer: 1,
      },
    },
    {
      level: "optimal",
      title: "Optimal — Transform to Subset-Sum Counting DP",
      intuition: "Split numbers into a 'positive' subset (P) and 'negative' subset (N). P-N=target and P+N=totalSum, solving gives P=(target+totalSum)/2. Count subsets summing to P using 0/1 knapsack counting.",
      whyBeginners: "Instead of thinking '+/-' for each number, think of it as splitting numbers into two piles: the 'added' pile and the 'subtracted' pile. Some algebra shows the 'added' pile must sum to a specific calculable value - then just count how many ways to form THAT pile.",
      theory: "O(n × sum): classic 0/1 knapsack counting DP.",
      logicSteps: [
        "Calculate totalSum of all numbers",
        "P = (target + totalSum) / 2 — must be non-negative integer, else return 0",
        "Count subsets of nums that sum to exactly P (0/1 knapsack counting)",
        "dp[0]=1, for each num: for sum from P down to num: dp[sum]+=dp[sum-num]",
      ],
      code: `int findTargetSumWays(int[] nums, int target) {
    int totalSum = 0;
    for (int num : nums) totalSum += num;

    // P - N = target, P + N = totalSum => P = (target + totalSum) / 2
    if ((target + totalSum) % 2 != 0 || target + totalSum < 0) return 0;

    int P = (target + totalSum) / 2;
    if (P < 0) return 0;

    int[] dp = new int[P + 1];
    dp[0] = 1;

    for (int num : nums) {
        for (int sum = P; sum >= num; sum--) {
            dp[sum] += dp[sum - num];
        }
    }

    return dp[P];
}`,
      codeAnnotations: [
        {
          line: "if ((target + totalSum) % 2 != 0 || target + totalSum < 0) return 0",
          why: "P must be a non-negative INTEGER - if the sum is odd or negative, no valid split exists.",
        },
        {
          line: "for (int sum = P; sum >= num; sum--)",
          why: "High-to-low iteration prevents reusing the same number multiple times (0/1 knapsack, not unbounded).",
        },
      ],
      dryRun: [
        {
          label: "nums = [1,1,1,1,1], target = 3",
          lines: [
            "totalSum=5. P=(3+5)/2=4",
            "",
            "dp=[1,0,0,0,0] (size P+1=5)",
            "",
            "num=1(first): sum=4..1: dp[1]+=dp[0]=1 → dp=[1,1,0,0,0]",
            "num=1(second): dp[4]+=dp[3]=0, dp[3]+=dp[2]=0, dp[2]+=dp[1]=1, dp[1]+=dp[0]=1(→2)",
            "  dp=[1,2,1,0,0]",
            "num=1(third): dp[4]+=dp[3]=0, dp[3]+=dp[2]=1, dp[2]+=dp[1]=2(→3), dp[1]+=dp[0]=1(→3)",
            "  dp=[1,3,3,1,0]",
            "num=1(fourth): dp[4]+=dp[3]=1, dp[3]+=dp[2]=3(→4), dp[2]+=dp[1]=3(→6)... continuing",
            "num=1(fifth): eventually dp[4]=5",
            "",
            "Return dp[4]=5 ✓",
          ],
        },
      ],
      timeComplexity: "O(n × sum)",
      timeWhy: "n numbers, each updating up to P dp entries.",
      spaceComplexity: "O(sum)",
      spaceWhy: "DP array of size P+1.",
      weaknesses: ["Requires recognizing the non-obvious algebraic transformation first."],
      mistakes: [
        {
          bug: "Didn't check if (target+totalSum) is even before dividing",
          why: "P must be an integer; odd sum means no valid subset split exists.",
        },
        {
          bug: "Iterated dp array low-to-high instead of high-to-low",
          why: "Would incorrectly allow reusing the same number multiple times (breaks 0/1 constraint).",
        },
      ],
      quiz: {
        question: "Why must (target + totalSum) be even?",
        options: ["Arbitrary", "P=(target+totalSum)/2 must be a whole number representing a valid subset sum", "Performance requirement", "Not actually required"],
        answer: 1,
      },
      pausePrompt: "Trace nums=[1,0], target=1. What's P, and how many ways?",
    },
  ],
  visualSummary: "Brute: try all sign combos O(2^n). Optimal: transform to subset-sum counting DP O(n × sum).",
  fixTheCode: {
    brokenCode: `int findTargetSumWays(int[] nums, int target) {
    int totalSum = 0;
    for (int num : nums) totalSum += num;

    int P = (target + totalSum) / 2;  // BUG: no validity check!

    int[] dp = new int[P + 1];
    dp[0] = 1;

    for (int num : nums) {
        for (int sum = P; sum >= num; sum--) {
            dp[sum] += dp[sum - num];
        }
    }

    return dp[P];
}`,
    bugs: [
      "Doesn't check if (target+totalSum) is even and non-negative before computing P.",
      "If odd or negative, P becomes invalid (fractional via integer division, or negative causing array size issues), leading to wrong results or crashes.",
    ],
    fixedCode: `int findTargetSumWays(int[] nums, int target) {
    int totalSum = 0;
    for (int num : nums) totalSum += num;

    if ((target + totalSum) % 2 != 0 || target + totalSum < 0) return 0;  // FIX
    int P = (target + totalSum) / 2;
    if (P < 0) return 0;

    int[] dp = new int[P + 1];
    dp[0] = 1;

    for (int num : nums) {
        for (int sum = P; sum >= num; sum--) {
            dp[sum] += dp[sum - num];
        }
    }

    return dp[P];
}`,
    debugSteps: [
      "Broken: for target/totalSum combos that don't divide evenly, crashes or returns garbage",
      "Fixed: correctly returns 0 for impossible target sums before attempting the DP",
    ],
  },
  timedMinutes: 30,
  timedPrompt: "Code the subset-sum transformation and DP in 30 minutes. The algebra insight is the hard part!",
  masteryQuiz: [
    {
      category: "concept",
      question: "What does P represent in the transformation?",
      options: ["Total sum", "Sum of numbers assigned '+' sign", "Target value directly", "Count of numbers"],
      answer: 1,
    },
    {
      category: "technique",
      question: "Why must (target + totalSum) be even?",
      options: ["Arbitrary", "P=(target+totalSum)/2 must be a valid integer subset sum", "Not actually required", "Performance reason"],
      answer: 1,
    },
  ],
  takeaways: [
    "Transform +/- sign assignment into subset-sum: P=(target+totalSum)/2.",
    "Count subsets summing to P using standard 0/1 knapsack counting DP.",
    "Validate P is a non-negative integer before proceeding.",
  ],
  relatedPatterns: [
    "Partition Equal Subset Sum (same 0/1 knapsack counting technique)",
    "Coin Change 2 (similar counting DP, but unbounded not 0/1)",
  ],
};
