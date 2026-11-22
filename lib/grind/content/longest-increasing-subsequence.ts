import type { GrindProblemContent } from "../types";

export const longestIncreasingSubsequenceGrind: GrindProblemContent = {
  slug: "longest-increasing-subsequence",
  pattern: "DP + BS",
  dataStructures: ["Dynamic Programming", "Binary Search"],
  depth: "full",
  realWorldAnalogy: "Finding the longest sequence of increasingly tall students you can pick from a line (not necessarily standing next to each other) - just picking any subset that's still in order height-wise, as long as it keeps increasing.",
  analogy: "Given an array of integers, find the length of the longest strictly increasing subsequence (elements don't need to be contiguous).",
  intuition: "Two approaches: (1) DP where dp[i] = longest subsequence ENDING at index i, checking all previous smaller elements = O(n²). (2) Patience sorting with binary search = O(n log n), maintaining a 'tails' array.",
  whyTricky: ["Subsequence ≠ substring - elements don't need to be contiguous.", "O(n log n) approach is non-obvious: maintaining sorted 'tails' array doesn't directly represent an actual valid subsequence, just tracks lengths efficiently."],
  hiddenClues: ["DP: dp[i] = 1 + max(dp[j]) for all j<i where nums[j]<nums[i].", "Binary search: maintain array of smallest possible tail values for each length; binary search to find where to update."],
  constraints: ["1 ≤ nums.length ≤ 2500"],
  examples: [
    {
      input: "nums = [10,9,2,5,3,7,101,18]",
      output: "4",
      explanation: "Longest increasing subsequence: [2,3,7,101] (or [2,3,7,18]), length 4.",
    },
  ],
  edgeCases: ["Strictly decreasing array → length 1", "All same values → length 1 (strictly increasing required)"],
  interviewerFocus: ["Explain the O(n²) DP approach first.", "Can you optimize to O(n log n) with binary search?"],
  whyBruteFirst: "Brute: check all 2^n subsequences = O(2^n). DP: O(n²) with straightforward recurrence. Optimal: O(n log n) with binary search on a 'tails' array.",
  approaches: [
    {
      level: "brute",
      title: "Approach 1 — O(n²) DP",
      intuition: "dp[i] = length of longest increasing subsequence ENDING at index i. For each i, check all previous j where nums[j]<nums[i], take the best dp[j]+1.",
      whyBeginners: "For each number, ask: 'what's the longest increasing sequence I could extend, using some smaller number that came before me?'",
      theory: "O(n²): for each of n positions, check all previous positions.",
      logicSteps: ["dp array, all initialized to 1 (each element alone is a subsequence of length 1)", "For each i: for each j<i where nums[j]<nums[i]: dp[i]=max(dp[i], dp[j]+1)", "Answer: max value in dp array"],
      code: `int lengthOfLIS(int[] nums) {
    int n = nums.length;
    int[] dp = new int[n];
    Arrays.fill(dp, 1);

    int maxLen = 1;
    for (int i = 1; i < n; i++) {
        for (int j = 0; j < i; j++) {
            if (nums[j] < nums[i]) {
                dp[i] = Math.max(dp[i], dp[j] + 1);
            }
        }
        maxLen = Math.max(maxLen, dp[i]);
    }

    return maxLen;
}`,
      codeAnnotations: [
        {
          line: "if (nums[j] < nums[i]) dp[i] = Math.max(dp[i], dp[j] + 1)",
          why: "If nums[j] is smaller, we CAN extend that subsequence by adding nums[i].",
        },
      ],
      dryRun: [
        {
          label: "nums = [10,9,2,5,3,7,101,18]",
          lines: [
            "dp=[1,1,1,1,1,1,1,1] initially",
            "i=3(5): j=2(2)<5, dp[3]=max(1,dp[2]+1)=2",
            "i=4(3): j=2(2)<3, dp[4]=max(1,dp[2]+1)=2",
            "i=5(7): j=2(2)<7,dp[5]=2. j=3(5)<7,dp[5]=max(2,dp[3]+1=3)=3. j=4(3)<7,dp[5]=max(3,dp[4]+1=3)=3",
            "i=6(101): extends from best previous, dp[6]=4 (following 2,5,7 or 2,3,7)",
            "i=7(18): similar, dp[7]=4",
            "Max dp value = 4 ✓",
          ],
        },
      ],
      timeComplexity: "O(n²)",
      timeWhy: "Nested loop checking all pairs.",
      spaceComplexity: "O(n)",
      spaceWhy: "DP array.",
      weaknesses: ["Quadratic time; can be optimized further."],
      mistakes: [
        {
          bug: "Forgot to initialize dp array to all 1's",
          why: "Every single element is trivially an increasing subsequence of length 1 by itself.",
        },
      ],
      quiz: {
        question: "What does dp[i] represent?",
        options: ["LIS using only element i", "Length of longest increasing subsequence ENDING at index i", "Total LIS in the array", "Position of element i"],
        answer: 1,
      },
    },
    {
      level: "optimal",
      title: "Optimal — Binary Search (Patience Sorting)",
      intuition: "Maintain a 'tails' array where tails[k] = smallest possible tail value for an increasing subsequence of length k+1. Binary search to find where each new number fits.",
      whyBeginners: "Think of it like sorting cards into piles (patience/solitaire style): each new card either extends the longest pile or starts/replaces a shorter pile with a smaller 'top card', keeping future options open.",
      theory: "O(n log n): n elements, each requiring O(log n) binary search.",
      logicSteps: [
        "tails = empty list",
        "For each number: binary search for the first tail >= number",
        "If found, replace that position with number (keeps future potential open)",
        "If not found (number is largest so far), append it (extends the LIS length)",
        "Final answer: length of tails array",
      ],
      code: `int lengthOfLIS(int[] nums) {
    List<Integer> tails = new ArrayList<>();

    for (int num : nums) {
        int pos = Collections.binarySearch(tails, num);
        if (pos < 0) {
            pos = -(pos + 1);  // Insertion point
        }

        if (pos == tails.size()) {
            tails.add(num);  // Extends the longest subsequence
        } else {
            tails.set(pos, num);  // Replace with smaller tail value
        }
    }

    return tails.size();
}`,
      codeAnnotations: [
        {
          line: "int pos = Collections.binarySearch(tails, num)",
          why: "Find where this number would fit in the sorted 'tails' array.",
        },
        {
          line: "if (pos == tails.size()) tails.add(num)",
          why: "Number is larger than all current tails - extends the LIS length by 1.",
        },
        {
          line: "else tails.set(pos, num)",
          why: "Replace an existing tail with a smaller value - doesn't change LENGTH, but keeps future extension options more flexible.",
        },
      ],
      dryRun: [
        {
          label: "nums = [10,9,2,5,3,7,101,18]",
          lines: [
            "num=10: tails=[10]",
            "num=9: binary search finds pos=0 (9<10), replace: tails=[9]",
            "num=2: pos=0, replace: tails=[2]",
            "num=5: pos=1 (5>2, at end), append: tails=[2,5]",
            "num=3: pos=1 (3<5), replace: tails=[2,3]",
            "num=7: pos=2 (7>3, at end), append: tails=[2,3,7]",
            "num=101: pos=3, append: tails=[2,3,7,101]",
            "num=18: pos=3 (18<101), replace: tails=[2,3,7,18]",
            "",
            "Final tails.size()=4 ✓ (Note: tails=[2,3,7,18] isn't necessarily THE actual LIS, but its LENGTH is correct)",
          ],
        },
      ],
      timeComplexity: "O(n log n)",
      timeWhy: "n elements, each binary search is O(log n).",
      spaceComplexity: "O(n)",
      spaceWhy: "tails array can grow up to n in the worst case (fully increasing array).",
      weaknesses: ["tails array doesn't represent an actual subsequence - only its LENGTH is meaningful, which can be conceptually confusing."],
      mistakes: [
        {
          bug: "Used wrong binary search variant (e.g., searching for exact match only)",
          why: "Must find the INSERTION POINT (first element >= target), not just check for exact matches.",
        },
        {
          bug: "Confused tails array contents with the actual LIS elements",
          why: "tails tracks minimum possible tail values for each length - it's a bookkeeping structure, not the answer sequence itself.",
        },
      ],
      quiz: {
        question: "What does the 'tails' array actually represent?",
        options: ["The actual longest increasing subsequence", "Smallest possible tail value for an increasing subsequence of each length", "A sorted copy of nums", "Random auxiliary data"],
        answer: 1,
      },
      pausePrompt: "Trace nums=[4,10,4,3,8,9] using the tails-array approach.",
    },
  ],
  visualSummary: "DP approach: O(n²). Optimal: binary search (patience sorting): O(n log n).",
  fixTheCode: {
    brokenCode: `int lengthOfLIS(int[] nums) {
    List<Integer> tails = new ArrayList<>();

    for (int num : nums) {
        int pos = Collections.binarySearch(tails, num);
        // BUG: doesn't handle negative binarySearch result correctly!
        if (pos == tails.size()) {
            tails.add(num);
        } else {
            tails.set(pos, num);
        }
    }

    return tails.size();
}`,
    bugs: [
      "Collections.binarySearch returns a NEGATIVE value (-(insertionPoint)-1) when exact match isn't found.",
      "Directly using this negative value as an index/comparison would be incorrect.",
    ],
    fixedCode: `int lengthOfLIS(int[] nums) {
    List<Integer> tails = new ArrayList<>();

    for (int num : nums) {
        int pos = Collections.binarySearch(tails, num);
        if (pos < 0) {
            pos = -(pos + 1);  // FIX: convert to actual insertion point
        }

        if (pos == tails.size()) {
            tails.add(num);
        } else {
            tails.set(pos, num);
        }
    }

    return tails.size();
}`,
    debugSteps: [
      "Broken: negative position values cause incorrect comparisons and likely IndexOutOfBoundsException",
      "Fixed: correctly converts negative binarySearch result to the proper insertion point",
    ],
  },
  timedMinutes: 30,
  timedPrompt: "Code both the O(n²) DP and O(n log n) binary search approaches in 30 minutes.",
  masteryQuiz: [
    {
      category: "concept",
      question: "What does dp[i] represent in the O(n²) approach?",
      options: ["Total LIS length", "Length of LIS ending exactly at index i", "Position in array", "Value of nums[i]"],
      answer: 1,
    },
    {
      category: "optimization",
      question: "What does the 'tails' array's LENGTH represent (not its contents)?",
      options: ["Nothing useful", "The length of the longest increasing subsequence found so far", "Sum of all elements", "Number of comparisons made"],
      answer: 1,
    },
  ],
  takeaways: [
    "O(n²) DP: dp[i] = longest subsequence ending at i, checking all smaller previous elements.",
    "O(n log n): maintain 'tails' array of smallest possible tail per length, binary search for insertion point.",
    "The tails array's CONTENTS aren't the actual LIS - only its LENGTH matters.",
  ],
  relatedPatterns: [
    "Longest Common Subsequence (related but different DP structure)",
    "Russian Doll Envelopes (2D extension of this problem)",
  ],
};
