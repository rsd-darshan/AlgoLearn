import type { GrindProblemContent } from "../types";

export const searchInRotatedSortedArrayGrind: GrindProblemContent = {
  slug: "search-in-rotated-sorted-array",
  pattern: "Rotated Binary Search",
  dataStructures: ["Binary Search", "Rotated Array"],
  depth: "full",
  realWorldAnalogy: "Rotated sorted array. Search for target. Identify which half is sorted. If target is in sorted half, search there. Otherwise, search unsorted half.",
  analogy: "Search for target in rotated sorted array. Array was sorted, then rotated.",
  intuition: "Identify sorted half. Check if target is in sorted half. If yes, search there. Else search other half.",
  whyTricky: ["Similar to find minimum but searching for specific target.", "Must track which half is sorted and if target is in it."],
  hiddenClues: ["Left half sorted if nums[left] ≤ nums[mid].", "If target in range [left, mid], search left. Else search right."],
  constraints: ["1 ≤ nums.length ≤ 5000", "All unique"],
  examples: [
    {
      input: "nums = [4,5,6,7,0,1,2], target = 0",
      output: "4",
      explanation: "Target 0 at index 4.",
    },
  ],
  edgeCases: [],
  interviewerFocus: ["Which half is sorted?", "Is target in sorted half?"],
  whyBruteFirst: "Brute: linear O(n). Binary: O(log n).",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — Linear Search",
      intuition: "Scan array for target.",
      whyBeginners: "Simple: find element.",
      theory: "O(n).",
      logicSteps: ["Scan for target"],
      code: `int search(int[] nums, int target) {
    for (int i = 0; i < nums.length; i++) {
        if (nums[i] == target) return i;
    }
    return -1;
}`,
      codeAnnotations: [],
      dryRun: [],
      timeComplexity: "O(n)",
      timeWhy: "Scan all.",
      spaceComplexity: "O(1)",
      spaceWhy: "Only index.",
      weaknesses: ["Ignores sorted property."],
      mistakes: [],
      quiz: {
        question: "Can we optimize?",
        options: ["No", "Yes, binary search O(log n)", "Maybe", "Uncertain"],
        answer: 1,
      },
    },
    {
      level: "optimal",
      title: "Optimal — Rotated Binary Search",
      intuition: "Identify sorted half. Check if target in sorted half. If yes, search there. Else search other half.",
      whyBeginners: "Figure out which half is sorted, then check if target is in that half.",
      theory: "O(log n).",
      logicSteps: [
        "Identify which half is sorted",
        "Check if target is in sorted half's range",
        "If yes, search sorted half; else search other half",
      ],
      code: `int search(int[] nums, int target) {
    int left = 0, right = nums.length - 1;

    while (left <= right) {
        int mid = left + (right - left) / 2;

        if (nums[mid] == target) return mid;

        // Identify sorted half
        if (nums[left] <= nums[mid]) {
            // Left half sorted
            if (target >= nums[left] && target < nums[mid]) {
                // Target in left half
                right = mid - 1;
            } else {
                left = mid + 1;
            }
        } else {
            // Right half sorted
            if (target > nums[mid] && target <= nums[right]) {
                // Target in right half
                left = mid + 1;
            } else {
                right = mid - 1;
            }
        }
    }

    return -1;
}`,
      codeAnnotations: [
        {
          line: "if (nums[left] <= nums[mid])",
          why: "Left half is sorted.",
        },
        {
          line: "if (target >= nums[left] && target < nums[mid])",
          why: "Target in sorted half's range.",
        },
      ],
      dryRun: [],
      timeComplexity: "O(log n)",
      timeWhy: "Binary search.",
      spaceComplexity: "O(1)",
      spaceWhy: "Only pointers.",
      weaknesses: [],
      mistakes: [
        {
          bug: "Wrong range check",
          why: "Check if target is in [left, mid) for left half.",
        },
      ],
      quiz: {
        question: "Left half sorted if?",
        options: [
          "nums[left] < nums[mid]",
          "nums[left] <= nums[mid]",
          "nums[left] > nums[mid]",
          "Always",
        ],
        answer: 1,
      },
    },
  ],
  visualSummary: "Brute: O(n). Optimal: rotated binary search O(log n).",
  fixTheCode: {
    brokenCode: `int search(int[] nums, int target) {
    int left = 0, right = nums.length - 1;
    while (left <= right) {
        int mid = left + (right - left) / 2;
        if (nums[mid] == target) return mid;

        if (nums[left] <= nums[mid]) {
            if (target >= nums[left] && target <= nums[mid]) {  // BUG: <= should be <
                right = mid - 1;
            } else {
                left = mid + 1;
            }
        } else {
            // ... similar logic ...
        }
    }
    return -1;
}`,
    bugs: [
      "Range check wrong: should be target < nums[mid], not target <= nums[mid].",
    ],
    fixedCode: `int search(int[] nums, int target) {
    int left = 0, right = nums.length - 1;
    while (left <= right) {
        int mid = left + (right - left) / 2;
        if (nums[mid] == target) return mid;

        if (nums[left] <= nums[mid]) {
            if (target >= nums[left] && target < nums[mid]) {  // FIX: <
                right = mid - 1;
            } else {
                left = mid + 1;
            }
        } else {
            if (target > nums[mid] && target <= nums[right]) {
                left = mid + 1;
            } else {
                right = mid - 1;
            }
        }
    }
    return -1;
}`,
    debugSteps: [
      "Broken: wrong range boundaries",
      "Fixed: correct range check",
    ],
  },
  timedMinutes: 20,
  timedPrompt: "Code rotated search in 20 minutes.",
  masteryQuiz: [
    {
      category: "technique",
      question: "Target in range [left, mid)?",
      options: [
        "left ≤ t ≤ mid",
        "left ≤ t < mid",
        "left < t ≤ mid",
        "left < t < mid",
      ],
      answer: 1,
    },
  ],
  takeaways: [
    "Identify sorted half.",
    "Check if target in sorted half.",
    "Recurse on appropriate half.",
  ],
  relatedPatterns: [
    "Find Minimum in Rotated Sorted Array (similar concept)",
  ],
};
