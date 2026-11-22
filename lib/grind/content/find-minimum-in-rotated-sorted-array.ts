import type { GrindProblemContent } from "../types";

export const findMinimumInRotatedSortedArrayGrind: GrindProblemContent = {
  slug: "find-minimum-in-rotated-sorted-array",
  pattern: "Rotated Binary Search",
  dataStructures: ["Binary Search", "Rotated Array"],
  depth: "full",
  realWorldAnalogy: "A sorted array was rotated at some point. Find the rotation point (minimum). Binary search: check middle. Determine which side is sorted. The unsorted side contains the minimum.",
  analogy: "Find minimum in rotated sorted array. Array was sorted, then rotated.",
  intuition: "Check which side is properly sorted (increasing). Minimum is on unsorted side.",
  whyTricky: ["Can't simply check if mid > target.", "Must identify which half is sorted."],
  hiddenClues: ["If left < mid: left half sorted.", "If right < mid: right half sorted."],
  constraints: ["1 ≤ nums.length ≤ 5000", "All unique"],
  examples: [
    {
      input: "nums = [3,4,5,1,2]",
      output: "1",
      explanation: "Minimum is 1. Rotation point between 5 and 1.",
    },
  ],
  edgeCases: ["No rotation: already sorted", "Single element"],
  interviewerFocus: ["How to find rotation point?", "Which side is sorted?"],
  whyBruteFirst: "Brute: linear scan O(n). Binary: O(log n) exploiting sorted properties.",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — Linear Scan",
      intuition: "Find minimum by comparing all elements.",
      whyBeginners: "Simple: scan array, track minimum.",
      theory: "O(n).",
      logicSteps: ["Scan array, track minimum"],
      code: `int findMin(int[] nums) {
    int min = nums[0];
    for (int num : nums) {
        min = Math.min(min, num);
    }
    return min;
}`,
      codeAnnotations: [],
      dryRun: [],
      timeComplexity: "O(n)",
      timeWhy: "Scan all.",
      spaceComplexity: "O(1)",
      spaceWhy: "Only tracking min.",
      weaknesses: ["Ignores sorted property."],
      mistakes: [],
      quiz: {
        question: "Can we use sorted property?",
        options: ["No", "Yes, binary search", "Maybe", "Don't know"],
        answer: 1,
      },
    },
    {
      level: "optimal",
      title: "Optimal — Rotated Binary Search",
      intuition: "Identify which half is sorted. Minimum is on unsorted side.",
      whyBeginners: "In sorted half, minimum isn't there. Go to unsorted half.",
      theory: "O(log n).",
      logicSteps: [
        "If nums[left] < nums[right]: array fully sorted, return nums[left]",
        "Check which half is sorted",
        "Minimum is on unsorted side",
      ],
      code: `int findMin(int[] nums) {
    int left = 0, right = nums.length - 1;

    while (left < right) {
        if (nums[left] < nums[right]) {
            return nums[left];  // Already sorted
        }

        int mid = left + (right - left) / 2;

        if (nums[mid] > nums[right]) {
            // Right side unsorted, minimum there
            left = mid + 1;
        } else {
            // Left side unsorted (or mid is minimum)
            right = mid;
        }
    }

    return nums[left];
}`,
      codeAnnotations: [
        {
          line: "if (nums[left] < nums[right]) return nums[left]",
          why: "Fully sorted, no rotation.",
        },
        {
          line: "if (nums[mid] > nums[right])",
          why: "Right side unsorted, minimum there.",
        },
      ],
      dryRun: [
        {
          label: "nums = [3,4,5,1,2]",
          lines: [
            "left=0, right=4",
            "nums[0]=3 < nums[4]=2? NO",
            "mid = 2, nums[2]=5",
            "5 > 2? YES → left = 3",
            "",
            "left=3, right=4",
            "nums[3]=1 < nums[4]=2? YES → return 1 ✓",
          ],
        },
      ],
      timeComplexity: "O(log n)",
      timeWhy: "Binary search.",
      spaceComplexity: "O(1)",
      spaceWhy: "Only pointers.",
      weaknesses: [],
      mistakes: [
        {
          bug: "Wrong comparison: compare nums[mid] with nums[left] instead of right",
          why: "Right side tells us which half is unsorted.",
        },
      ],
      quiz: {
        question: "If nums[mid] > nums[right]?",
        options: [
          "Left half sorted",
          "Right half unsorted, minimum there",
          "Done",
          "Return mid",
        ],
        answer: 1,
      },
    },
  ],
  visualSummary: "Brute: O(n). Optimal: rotated binary search O(log n).",
  fixTheCode: {
    brokenCode: `int findMin(int[] nums) {
    int left = 0, right = nums.length - 1;
    while (left < right) {
        int mid = left + (right - left) / 2;
        if (nums[mid] > nums[left]) {  // BUG: Compare with left
            left = mid + 1;
        } else {
            right = mid;
        }
    }
    return nums[left];
}`,
    bugs: ["Compares with nums[left] instead of nums[right].", "Wrong logic."],
    fixedCode: `int findMin(int[] nums) {
    int left = 0, right = nums.length - 1;
    while (left < right) {
        if (nums[left] < nums[right]) return nums[left];
        int mid = left + (right - left) / 2;
        if (nums[mid] > nums[right]) {  // FIX: Compare with right
            left = mid + 1;
        } else {
            right = mid;
        }
    }
    return nums[left];
}`,
    debugSteps: [
      "Broken: wrong comparison",
      "Fixed: correct rotated binary search",
    ],
  },
  timedMinutes: 20,
  timedPrompt: "Code rotated binary search in 20 minutes.",
  masteryQuiz: [
    {
      category: "technique",
      question: "If nums[mid] > nums[right]?",
      options: [
        "Left sorted",
        "Right unsorted, minimum there",
        "Done",
        "Mid is minimum",
      ],
      answer: 1,
    },
  ],
  takeaways: [
    "Identify which half is sorted.",
    "Minimum on unsorted side.",
    "Compare nums[mid] with nums[right].",
  ],
  relatedPatterns: [
    "Binary Search (basic)",
    "Search in Rotated Sorted Array (similar concept)",
  ],
};
