import type { GrindProblemContent } from "../types";

export const partitionEqualSubsetSumGrind: GrindProblemContent = {
  slug: "partition-equal-subset-sum",
  pattern: "Knapsack DP",
  dataStructures: ["Dynamic Programming", "0/1 Knapsack"],
  depth: "full",
  realWorldAnalogy: "Splitting a pile of weighted items between two people so both get EXACTLY the same total weight. This is equivalent to asking: 'can I pick a subset that sums to exactly HALF the total weight?' (the rest automatically goes to the other person).",
  analogy: "Given an array of positive integers, determine if it can be partitioned into two subsets with equal sum.",
  intuition: "If total sum is odd, impossible (can't split evenly). Otherwise, this becomes: 'can we find a subset that sums to exactly total/2?' - classic 0/1 knapsack (each number used at most once).",
  whyTricky: ["First insight: reduces to a subset-sum problem for HALF the total.", "Each number can only be used ONCE (0/1 knapsack, not unbounded like Coin Change)."],
  hiddenClues: ["If total is odd, return false immediately.", "dp[sum] = true if some subset achieves exactly that sum.", "Process each number, updating dp from HIGH to LOW to avoid reusing the same number twice."],
  constraints: ["1 ≤ nums.length ≤ 200", "1 ≤ nums[i] ≤ 100"],
  examples: [
    {
      input: "nums = [1,5,11,5]",
      output: "true",
      explanation: "Can partition into [1,5,5] and [11], both summing to 11.",
    },
    {
      input: "nums = [1,2,3,5]",
      output: "false",
      explanation: "Total sum=11 is odd, can't split evenly.",
    },
  ],
  edgeCases: ["Odd total sum → always false", "Single element → false (unless it's 0, but constraints say positive)"],
  interviewerFocus: ["Why check odd/even sum first?", "Why iterate the DP array backwards (high to low)?"],
  whyBruteFirst: "Brute: try all 2^n subsets, check if any sums to target = O(2^n). DP: O(n × sum) bottom-up 0/1 knapsack.",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — Try All Subsets",
      intuition: "Generate all possible subsets, check if any sums to exactly half the total.",
      whyBeginners: "Try every possible combination of 'include/exclude' for each number, see if any combination hits the target sum.",
      theory: "O(2^n): exponential subset generation.",
      logicSteps: ["Calculate target = total/2 (if total is odd, return false)", "Recursively try include/exclude each number, check if any path reaches target"],
      code: `boolean canPartition(int[] nums) {
    int total = Arrays.stream(nums).sum();
    if (total % 2 != 0) return false;

    return canReachSum(nums, 0, total / 2);
}

private boolean canReachSum(int[] nums, int index, int remaining) {
    if (remaining == 0) return true;
    if (remaining < 0 || index == nums.length) return false;

    // Try including or excluding current number
    return canReachSum(nums, index + 1, remaining - nums[index]) ||
           canReachSum(nums, index + 1, remaining);
}`,
      codeAnnotations: [],
      dryRun: [],
      timeComplexity: "O(2^n)",
      timeWhy: "Each number has 2 choices (include/exclude), without caching.",
      spaceComplexity: "O(n)",
      spaceWhy: "Recursion stack.",
      weaknesses: ["Exponential, recalculates overlapping subproblems."],
      mistakes: [],
      quiz: {
        question: "Can we cache overlapping (index, remaining) states?",
        options: ["No", "Yes, using DP (memoization or bottom-up)", "Maybe", "Unlikely"],
        answer: 1,
      },
    },
    {
      level: "optimal",
      title: "Optimal — Bottom-Up 0/1 Knapsack DP",
      intuition: "dp[sum] = true if some subset of numbers processed SO FAR can achieve exactly that sum. Process each number once, updating from HIGH sum to LOW to avoid reusing it multiple times.",
      whyBeginners: "Think of a checklist of possible sums from 0 to target. For each number you consider, mark NEW sums as achievable by adding this number to previously achievable sums - but go backwards to avoid 'reusing' the same number twice in one combination.",
      theory: "O(n × sum): n numbers, each updating up to 'sum' dp entries.",
      logicSteps: [
        "Calculate target = total/2 (if total odd, return false)",
        "dp[0] = true (sum of 0 is always achievable with empty subset)",
        "For each number: for sum from target DOWN to number: dp[sum] |= dp[sum-number]",
        "Return dp[target]",
      ],
      code: `boolean canPartition(int[] nums) {
    int total = Arrays.stream(nums).sum();
    if (total % 2 != 0) return false;

    int target = total / 2;
    boolean[] dp = new boolean[target + 1];
    dp[0] = true;

    for (int num : nums) {
        // Iterate HIGH to LOW to avoid using same number twice
        for (int sum = target; sum >= num; sum--) {
            dp[sum] = dp[sum] || dp[sum - num];
        }
    }

    return dp[target];
}`,
      codeAnnotations: [
        {
          line: "for (int sum = target; sum >= num; sum--)",
          why: "Iterate BACKWARDS (high to low) - ensures each number is only used ONCE per combination, since we haven't yet 'contaminated' lower sums with this number's usage.",
        },
        {
          line: "dp[sum] = dp[sum] || dp[sum - num]",
          why: "Either sum was already achievable WITHOUT this number, OR it becomes achievable by adding this number to a previously achievable smaller sum.",
        },
      ],
      dryRun: [
        {
          label: "nums = [1,5,11,5], target = 11",
          lines: [
            "dp[0..11] = [T,F,F,F,F,F,F,F,F,F,F,F]",
            "",
            "num=1: sum=11..1: dp[1]=dp[1]||dp[0]=true. Others unchanged (dp[0] only true so far)",
            "dp=[T,T,F,F,F,F,F,F,F,F,F,F]",
            "",
            "num=5: sum=11..5: dp[6]=dp[6]||dp[1]=true. dp[5]=dp[5]||dp[0]=true",
            "dp=[T,T,F,F,F,T,T,F,F,F,F,F]",
            "",
            "num=11: sum=11: dp[11]=dp[11]||dp[0]=true",
            "dp=[T,T,F,F,F,T,T,F,F,F,F,T]",
            "",
            "num=5 (second): sum=11..5: dp[11]=dp[11]||dp[6]=true (already true). dp[10]=dp[10]||dp[5]=true",
            "dp[11] remains true",
            "",
            "Return dp[11]=true ✓",
          ],
        },
      ],
      timeComplexity: "O(n × sum)",
      timeWhy: "n numbers, each iterating up to 'sum' (target) positions.",
      spaceComplexity: "O(sum)",
      spaceWhy: "DP boolean array of size target+1.",
      weaknesses: [],
      mistakes: [
        {
          bug: "Iterated sum from LOW to HIGH instead of HIGH to LOW",
          why: "Would incorrectly allow using the SAME number multiple times in one combination (turns 0/1 knapsack into unbounded knapsack).",
        },
        {
          bug: "Forgot to check if total is odd first",
          why: "An odd total can NEVER be split into two equal integer sums.",
        },
      ],
      quiz: {
        question: "Why iterate the DP array from HIGH to LOW (not low to high)?",
        options: ["Arbitrary", "Prevents reusing the same number multiple times within one combination (maintains 0/1 constraint)", "Faster computation", "Random convention"],
        answer: 1,
      },
      pausePrompt: "Trace canPartition([1,2,3,5]) - verify it correctly returns false.",
    },
  ],
  visualSummary: "Brute: try all subsets O(2^n). Optimal: 0/1 knapsack DP O(n × sum), iterating high-to-low.",
  fixTheCode: {
    brokenCode: `boolean canPartition(int[] nums) {
    int total = Arrays.stream(nums).sum();
    if (total % 2 != 0) return false;

    int target = total / 2;
    boolean[] dp = new boolean[target + 1];
    dp[0] = true;

    for (int num : nums) {
        // BUG: iterating LOW to HIGH allows reusing the same number!
        for (int sum = num; sum <= target; sum++) {
            dp[sum] = dp[sum] || dp[sum - num];
        }
    }

    return dp[target];
}`,
    bugs: [
      "Iterates from low to high, which allows the CURRENT number to be used multiple times within the same pass (since dp[sum-num] might have JUST been updated using this same number).",
      "This turns the problem into unbounded knapsack instead of the required 0/1 knapsack.",
    ],
    fixedCode: `boolean canPartition(int[] nums) {
    int total = Arrays.stream(nums).sum();
    if (total % 2 != 0) return false;

    int target = total / 2;
    boolean[] dp = new boolean[target + 1];
    dp[0] = true;

    for (int num : nums) {
        // FIX: iterate HIGH to LOW to prevent reuse
        for (int sum = target; sum >= num; sum--) {
            dp[sum] = dp[sum] || dp[sum - num];
        }
    }

    return dp[target];
}`,
    debugSteps: [
      "Broken: for nums=[3], target=... wait single 3 can't reach anything meaningful, but for cases with reusable-seeming numbers, produces incorrect true results",
      "Fixed: correctly restricts each number to being used at most once per combination",
    ],
  },
  timedMinutes: 30,
  timedPrompt: "Code the 0/1 knapsack DP in 30 minutes. Watch the iteration direction carefully!",
  masteryQuiz: [
    {
      category: "concept",
      question: "First check before attempting the DP?",
      options: ["Array length", "If total sum is odd, return false immediately (can't split evenly)", "If array is sorted", "If array contains zero"],
      answer: 1,
    },
    {
      category: "technique",
      question: "Why iterate DP array from high to low, not low to high?",
      options: ["Style preference", "Prevents reusing the same number multiple times (maintains 0/1 constraint)", "Faster in Java specifically", "No real reason"],
      answer: 1,
    },
  ],
  takeaways: [
    "Reduces to: can a subset sum to exactly total/2?",
    "0/1 knapsack: each number used at most once.",
    "Iterate DP array from HIGH to LOW to prevent reusing numbers within one pass.",
  ],
  relatedPatterns: [
    "Coin Change (unbounded knapsack, contrast with this 0/1 version)",
    "Target Sum (similar subset-sum DP variant)",
  ],
};
