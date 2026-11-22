import type { GrindProblemContent } from "../types";

export const missingNumberGrind: GrindProblemContent = {
  slug: "missing-number",
  pattern: "XOR / Math",
  dataStructures: ["Bit Manipulation", "Math"],
  depth: "full",
  realWorldAnalogy: "You have n raffle tickets numbered 0 to n, but one is missing. If you XOR ALL the ticket numbers that SHOULD exist (0 to n) with ALL the tickets you ACTUALLY have, every present number cancels out (XOR pairs), leaving only the missing number.",
  analogy: "Given an array containing n distinct numbers from the range [0, n], find the ONE number missing from the range.",
  intuition: "XOR trick: XOR all numbers from 0 to n together with all numbers in the array. Numbers that appear in BOTH (present numbers) cancel out (a^a=0); only the missing number (which appears in the expected range but NOT in the array) survives.",
  whyTricky: ["Must XOR both the INDICES/expected range (0 to n) AND the actual array values together to make the cancellation work correctly.", "Alternative: use the sum formula (expected sum - actual sum), though XOR avoids potential overflow issues with large sums."],
  hiddenClues: ["result = n (start with n, since array indices only go 0 to n-1 but range is 0 to n).", "For each index i: result ^= i ^ nums[i]. This XORs both the expected index and the actual value."],
  constraints: ["n == nums.length", "0 ≤ nums[i] ≤ n", "All numbers in nums are unique"],
  examples: [
    {
      input: "nums = [3,0,1]",
      output: "2",
      explanation: "n=3, range is [0,3]. Array has 3,0,1 - missing 2.",
    },
  ],
  edgeCases: ["Missing number is 0 → still correctly detected", "Missing number is n (the largest) → still correctly detected"],
  interviewerFocus: ["Why XOR both indices and values together?", "XOR approach vs sum-formula approach tradeoffs?"],
  whyBruteFirst: "Brute: sort array, find gap = O(n log n). Or use HashSet = O(n) space. Optimal: XOR trick = O(n) time, O(1) space.",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — Sort and Find Gap",
      intuition: "Sort the array. Scan through, checking if index matches value; the first mismatch reveals the missing number.",
      whyBeginners: "Line up all the numbers you have in order. Walk through checking 'should this position have THIS value?' - the first place it doesn't match reveals what's missing.",
      theory: "O(n log n): dominated by sorting.",
      logicSteps: ["Sort array", "For each index i: if nums[i] != i, return i", "If no mismatch found, return n (missing number is the largest)"],
      code: `int missingNumber(int[] nums) {
    Arrays.sort(nums);

    for (int i = 0; i < nums.length; i++) {
        if (nums[i] != i) {
            return i;
        }
    }

    return nums.length;  // Missing number is n itself
}`,
      codeAnnotations: [],
      dryRun: [],
      timeComplexity: "O(n log n)",
      timeWhy: "Sorting dominates.",
      spaceComplexity: "O(log n) to O(n)",
      spaceWhy: "Sorting overhead.",
      weaknesses: ["Sorting is unnecessary overhead for this problem - can be solved in O(n) instead."],
      mistakes: [],
      quiz: {
        question: "Can we avoid sorting entirely?",
        options: ["No", "Yes, using XOR or sum-formula tricks", "Maybe", "Unlikely"],
        answer: 1,
      },
    },
    {
      level: "optimal",
      title: "Optimal — XOR Trick",
      intuition: "XOR all expected indices (0 to n) with all actual array values. Numbers present in both cancel out; only the missing number survives.",
      whyBeginners: "XOR every number from 0 to n with every number actually IN the array. All the numbers that show up in both places cancel each other out perfectly, leaving just the one number that's missing from the array.",
      theory: "O(n) time, O(1) space.",
      logicSteps: ["result = n (accounts for the extra index in range [0,n] vs array indices [0,n-1])", "For each index i from 0 to n-1: result ^= i ^ nums[i]", "Return result"],
      code: `int missingNumber(int[] nums) {
    int n = nums.length;
    int result = n;  // Start with n (range extends one beyond array indices)

    for (int i = 0; i < n; i++) {
        result ^= i ^ nums[i];
    }

    return result;
}`,
      codeAnnotations: [
        {
          line: "int result = n",
          why: "Range is [0,n], but array indices only go [0,n-1] - start by including n itself.",
        },
        {
          line: "result ^= i ^ nums[i]",
          why: "XOR both the expected index AND the actual value at that position - present numbers cancel, missing number survives.",
        },
      ],
      dryRun: [
        {
          label: "nums = [3,0,1], n=3",
          lines: [
            "result=3 (starting value)",
            "",
            "i=0: result ^= 0 ^ nums[0]=3 → result=3^0^3=0",
            "i=1: result ^= 1 ^ nums[1]=0 → result=0^1^0=1",
            "i=2: result ^= 2 ^ nums[2]=1 → result=1^2^1=2",
            "",
            "Return 2 ✓ (2 is indeed missing from [3,0,1] within range [0,3])",
          ],
        },
      ],
      timeComplexity: "O(n)",
      timeWhy: "Single pass through the array.",
      spaceComplexity: "O(1)",
      spaceWhy: "Only one accumulator variable.",
      weaknesses: ["Sum-formula alternative (expected - actual) might be considered simpler by some, though XOR avoids overflow concerns."],
      mistakes: [
        {
          bug: "Started result at 0 instead of n",
          why: "Range [0,n] has one more number than array indices [0,n-1] - must account for n separately.",
        },
        {
          bug: "Only XORed indices OR values, not both",
          why: "Need to XOR BOTH the expected range AND the actual values for correct cancellation.",
        },
      ],
      quiz: {
        question: "Why start result at n instead of 0?",
        options: ["Arbitrary", "Range [0,n] has n+1 numbers, but array only has n indices [0,n-1] - n itself needs separate inclusion", "Not necessary", "Convention"],
        answer: 1,
      },
    },
  ],
  visualSummary: "Brute: sort and find gap O(n log n). Optimal: XOR trick O(n) time, O(1) space.",
  fixTheCode: {
    brokenCode: `int missingNumber(int[] nums) {
    int n = nums.length;
    int result = 0;  // BUG: should start at n, not 0!

    for (int i = 0; i < n; i++) {
        result ^= i ^ nums[i];
    }

    return result;
}`,
    bugs: [
      "Starts result at 0 instead of n.",
      "Misses accounting for the value n itself, which is part of the range [0,n] but has no corresponding array index.",
    ],
    fixedCode: `int missingNumber(int[] nums) {
    int n = nums.length;
    int result = n;  // FIX: start at n

    for (int i = 0; i < n; i++) {
        result ^= i ^ nums[i];
    }

    return result;
}`,
    debugSteps: [
      "Broken: nums=[0,1] (missing 2) incorrectly computes wrong result since n=2 isn't included in XOR",
      "Fixed: correctly starts with n included, producing accurate missing number",
    ],
  },
  timedMinutes: 15,
  timedPrompt: "Code the XOR trick for Missing Number in 15 minutes.",
  masteryQuiz: [
    {
      category: "concept",
      question: "Why start the XOR accumulator at n?",
      options: ["Arbitrary", "Range [0,n] includes n itself, which has no corresponding array index to pair with", "Not necessary", "Random convention"],
      answer: 1,
    },
  ],
  takeaways: [
    "XOR all expected indices (0 to n) with actual array values - present numbers cancel out.",
    "Start accumulator at n (accounts for the range extending one beyond array indices).",
    "O(n) time, O(1) space.",
  ],
  relatedPatterns: [
    "Single Number (same core XOR cancellation technique)",
  ],
};
