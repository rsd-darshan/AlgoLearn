import type { GrindProblemContent } from "../types";

export const twoSumIIGrind: GrindProblemContent = {
  slug: "two-sum-ii-input-array-is-sorted",
  pattern: "Two Pointers",
  dataStructures: ["Two Pointers", "Sorted Array"],
  depth: "full",
  realWorldAnalogy:
    "You're looking for two items in a sorted price list that add up to exactly $100. Start at the cheapest (left) and most expensive (right). If total is too high, expensive item is too much—move right pointer left. If total is too low, cheapest isn't enough—move left pointer right. When they match, you found it!",
  analogy:
    "Given a sorted array and a target sum, find two numbers that add up to the target. Return the indices (1-indexed).",
  intuition:
    "Array is sorted. Start with left pointer at beginning (smallest) and right pointer at end (largest). If sum too small, left++. If sum too large, right--. When sum equals target, return indices.",
  whyTricky: [
    "Can't use HashMap like unsorted version—the point is to use sorted property.",
    "Two pointers only work because array is sorted.",
    "Indices are 1-indexed, not 0-indexed (unusual for coding interviews).",
  ],
  hiddenClues: [
    "Since sorted: left=smallest, right=largest.",
    "If numbers[left] + numbers[right] < target: left++.",
    "If numbers[left] + numbers[right] > target: right--.",
    "When sum == target, return [left+1, right+1] (1-indexed).",
  ],
  constraints: [
    "2 ≤ numbers.length ≤ 3 × 10^4",
    "-10^9 ≤ numbers[i] ≤ 10^9",
    "numbers is sorted in non-decreasing order",
    "-10^9 ≤ target ≤ 10^9",
    "Exactly one solution exists",
  ],
  examples: [
    {
      input: "numbers = [2,7,11,15], target = 9",
      output: "[1,2]",
      explanation: "numbers[0] + numbers[1] = 2 + 7 = 9. Return [1, 2] (1-indexed).",
    },
    {
      input: "numbers = [2,3,4], target = 6",
      output: "[1,3]",
      explanation: "numbers[0] + numbers[2] = 2 + 4 = 6. Return [1, 3] (1-indexed).",
    },
  ],
  edgeCases: [
    "Array with exactly 2 elements → only one possible pair",
    "Negative numbers → still works, sum can be negative",
    "Target is negative → possible if both numbers are negative",
    "Large numbers → don't overflow (use long if needed)",
  ],
  interviewerFocus: [
    "Why does two pointers work here but not for unsorted arrays?",
    "Walk through the logic: when do you move left vs right?",
    "Why is the array sorted?",
    "What's the time and space complexity?",
  ],
  whyBruteFirst:
    "Brute force: nested loop checking all pairs = O(n²). But since the array is sorted, we can use two pointers converging inward = O(n) in one pass with O(1) space.",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — Nested Loop",
      intuition:
        "Check every pair (i, j) where i < j. If sum equals target, return [i, j].",
      whyBeginners: "Straightforward: try all combinations until you find the pair.",
      theory: "Two nested loops: outer picks first number, inner picks second. Check sum.",
      logicSteps: [
        "For each index i (0 to length-2):",
        "  For each index j (i+1 to length-1):",
        "    If numbers[i] + numbers[j] == target:",
        "      Return [i+1, j+1] (1-indexed)",
      ],
      code: `int[] twoSum(int[] numbers, int target) {
    // Try all pairs
    for (int i = 0; i < numbers.length - 1; i++) {
        for (int j = i + 1; j < numbers.length; j++) {
            if (numbers[i] + numbers[j] == target) {
                return new int[] { i + 1, j + 1 };  // 1-indexed
            }
        }
    }
    return new int[] {};  // No solution (guaranteed one exists)
}`,
      codeAnnotations: [
        {
          line: "return new int[] { i + 1, j + 1 }",
          why: "Convert to 1-indexed. Problem specifies 1-indexed output.",
        },
      ],
      dryRun: [
        {
          label: "numbers = [2,7,11,15], target = 9",
          lines: [
            "i=0: numbers[0]=2",
            "  j=1: 2+7=9? YES → return [0+1, 1+1] = [1, 2] ✓",
            "",
            "numbers = [2,3,4], target = 6",
            "i=0: numbers[0]=2",
            "  j=1: 2+3=5? NO",
            "  j=2: 2+4=6? YES → return [0+1, 2+1] = [1, 3] ✓",
          ],
        },
      ],
      timeComplexity: "O(n²)",
      timeWhy: "Nested loops: outer n times, inner n-1 times. Total = n(n-1)/2 = O(n²).",
      spaceComplexity: "O(1)",
      spaceWhy: "Only indices. Output array doesn't count.",
      weaknesses: [
        "Very slow for large arrays (n=30,000 means 900M operations).",
        "We're not using the fact that array is sorted!",
      ],
      mistakes: [
        {
          bug: "Forgot to convert to 1-indexed",
          why: "Returned [i, j] instead of [i+1, j+1].",
        },
      ],
      quiz: {
        question: "Why is this O(n²)?",
        options: [
          "Nested loops: n × n",
          "Sum operation is O(n)",
          "Checking all pairs",
          "Memory allocation",
        ],
        answer: 0,
      },
    },
    {
      level: "optimal",
      title: "Optimal — Two Pointers",
      intuition:
        "Use sorted property: left at start (smallest), right at end (largest). If sum too small, left++. If sum too large, right--. When equal, found it.",
      whyBeginners:
        "Think of two people walking toward each other on a line. Left person on the left (smallest prices), right person on the right (largest prices). They move toward each other until they meet.",
      theory:
        "Sorted array allows two-pointer convergence. Start at extremes. Move inward based on sum comparison.",
      logicSteps: [
        "Step 1: left = 0, right = length - 1",
        "Step 2: While left < right:",
        "  sum = numbers[left] + numbers[right]",
        "  If sum == target: return [left+1, right+1]",
        "  If sum < target: left++  (need larger sum)",
        "  If sum > target: right-- (need smaller sum)",
      ],
      code: `int[] twoSum(int[] numbers, int target) {
    int left = 0, right = numbers.length - 1;

    while (left < right) {
        int sum = numbers[left] + numbers[right];

        if (sum == target) {
            return new int[] { left + 1, right + 1 };  // 1-indexed
        } else if (sum < target) {
            left++;  // Need larger sum
        } else {
            right--;  // Need smaller sum
        }
    }

    return new int[] {};  // No solution (guaranteed one exists)
}`,
      codeAnnotations: [
        {
          line: "int left = 0, right = numbers.length - 1",
          why: "Start at opposite ends: smallest and largest.",
        },
        {
          line: "if (sum == target)",
          why: "Found the pair. Return 1-indexed indices.",
        },
        {
          line: "else if (sum < target) left++",
          why: "Sum too small. Need larger number. Only left can increase (stays sorted).",
        },
        {
          line: "else right--",
          why: "Sum too large. Need smaller number. Only right can decrease.",
        },
      ],
      dryRun: [
        {
          label: "numbers = [2,7,11,15], target = 9",
          lines: [
            "left=0 (2), right=3 (15)",
            "sum = 2+15 = 17 > 9 → right--",
            "",
            "left=0 (2), right=2 (11)",
            "sum = 2+11 = 13 > 9 → right--",
            "",
            "left=0 (2), right=1 (7)",
            "sum = 2+7 = 9 == 9 ✓",
            "return [0+1, 1+1] = [1, 2] ✓",
            "",
            "numbers = [2,3,4], target = 6",
            "left=0 (2), right=2 (4)",
            "sum = 2+4 = 6 == 6 ✓",
            "return [0+1, 2+1] = [1, 3] ✓",
          ],
        },
      ],
      timeComplexity: "O(n)",
      timeWhy: "Each pointer moves at most n times. Combined they traverse array once.",
      spaceComplexity: "O(1)",
      spaceWhy: "Only two pointers. Output doesn't count.",
      weaknesses: [
        "Only works because array is sorted.",
        "Requires understanding of two-pointer logic.",
      ],
      mistakes: [
        {
          bug: "Moved pointer in wrong direction",
          why: "If sum too small, can't move right—only left can increase.",
        },
        {
          bug: "Forgot 1-indexed conversion",
          why: "Returned [left, right] instead of [left+1, right+1].",
        },
      ],
      quiz: {
        question: "If sum is too small, which pointer should move?",
        options: [
          "left (increase)",
          "right (decrease)",
          "Both",
          "Neither",
        ],
        answer: 0,
      },
      pausePrompt: "Before reading: manually trace [1,3,4,5,7], target=11. Which pairs work?",
    },
  ],
  visualSummary:
    "Brute force: try all pairs O(n²). Optimal: two pointers converging O(n), leveraging sorted array.",
  fixTheCode: {
    brokenCode: `int[] twoSum(int[] numbers, int target) {
    int left = 0, right = numbers.length - 1;

    while (left < right) {
        int sum = numbers[left] + numbers[right];

        if (sum == target) {
            return new int[] { left, right };  // BUG: Not 1-indexed!
        } else if (sum < target) {
            right--;  // BUG: Wrong direction!
        } else {
            left++;  // BUG: Wrong direction!
        }
    }

    return new int[] {};
}`,
    bugs: [
      "Returned [left, right] instead of [left+1, right+1] (not 1-indexed).",
      "Moved pointers in wrong directions.",
      "If sum too small, we need larger sum, so left++ (not right--).",
      "If sum too large, we need smaller sum, so right-- (not left++).",
    ],
    fixedCode: `int[] twoSum(int[] numbers, int target) {
    int left = 0, right = numbers.length - 1;

    while (left < right) {
        int sum = numbers[left] + numbers[right];

        if (sum == target) {
            return new int[] { left + 1, right + 1 };  // FIX: 1-indexed
        } else if (sum < target) {
            left++;  // FIX: Need larger sum, move left right
        } else {
            right--;  // FIX: Need smaller sum, move right left
        }
    }

    return new int[] {};
}`,
    debugSteps: [
      "Test [2,7,11,15], target=9",
      "Broken: returns 0-indexed [0,1] instead of 1-indexed [1,2]",
      "Broken: wrong pointer movement causes infinite loop or wrong answer",
      "Fixed: returns [1,2] ✓, moves pointers correctly",
    ],
  },
  timedMinutes: 15,
  timedPrompt: "Code the two-pointer solution in 15 minutes. Watch pointer directions carefully.",
  masteryQuiz: [
    {
      category: "concept",
      question: "Why does two pointers work on SORTED arrays?",
      options: [
        "It's faster",
        "Sorted property: moving left increases, moving right decreases",
        "Prevents infinite loops",
        "Makes comparison easier",
      ],
      answer: 1,
    },
    {
      category: "technique",
      question: "If sum is too small, which direction?",
      options: [
        "Move left right (increase sum)",
        "Move right left (decrease sum)",
        "Move both inward",
        "Stay still",
      ],
      answer: 0,
    },
    {
      category: "implementation",
      question: "Why do we return [left+1, right+1]?",
      options: [
        "Problem specifies 1-indexed output",
        "Makes it easier to read",
        "Avoids off-by-one errors",
        "Standard in all problems",
      ],
      answer: 0,
    },
  ],
  takeaways: [
    "Two pointers on sorted array: start at extremes, move inward.",
    "If sum too small, move left pointer right (increase).",
    "If sum too large, move right pointer left (decrease).",
    "Returns 1-indexed indices (watch this detail!).",
  ],
  relatedPatterns: [
    "Valid Palindrome (two pointers from ends)",
    "3Sum (sorting + two pointers)",
  ],
};
