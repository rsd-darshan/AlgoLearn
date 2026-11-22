import type { GrindProblemContent } from "../types";

export const binarySearchGrind: GrindProblemContent = {
  slug: "binary-search",
  pattern: "Binary Search",
  dataStructures: ["Binary Search", "Sorted Array"],
  depth: "full",
  realWorldAnalogy: "Looking up a word in a dictionary. Don't start at page 1—open to middle. Word comes before or after? Discard half the pages. Repeat. Dividing search space by 2 each time.",
  analogy: "Given a sorted array and target, return the index of target. Return -1 if not found.",
  intuition: "Divide and conquer: check middle. If equal, found. If smaller, search left. If larger, search right. Each step eliminates half the search space.",
  whyTricky: [
    "Easy to get boundaries wrong (off-by-one errors).",
    "Must handle array size, left < right logic carefully.",
    "Template matters: inclusive vs exclusive boundaries.",
  ],
  hiddenClues: [
    "Left starts at 0, right at length-1 (or length, depends on template).",
    "Mid = left + (right - left) / 2 (avoids overflow).",
    "Adjust left/right based on comparison with target.",
  ],
  constraints: [
    "1 ≤ nums.length ≤ 10^4",
    "-10^9 ≤ nums[i] ≤ 10^9",
    "Array is sorted",
    "All elements unique",
  ],
  examples: [
    {
      input: "nums = [-1,0,3,5,9,12], target = 9",
      output: "4",
      explanation: "Index 4.",
    },
    {
      input: "nums = [-1,0,3,5,9,12], target = 13",
      output: "-1",
      explanation: "Not found.",
    },
  ],
  edgeCases: [
    "Single element → 1 comparison",
    "Target at boundaries → watch left/right updates",
  ],
  interviewerFocus: [
    "Explain the search space halving.",
    "Time complexity and why?",
    "Handle edge cases?",
  ],
  whyBruteFirst: "Brute force: linear scan O(n). Binary search: O(log n).",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — Linear Scan",
      intuition: "Iterate through array, compare each element.",
      whyBeginners: "Simple: look at every element.",
      theory: "O(n).",
      logicSteps: ["For each element: if matches target, return index", "If not found, return -1"],
      code: `int search(int[] nums, int target) {
    for (int i = 0; i < nums.length; i++) {
        if (nums[i] == target) return i;
    }
    return -1;
}`,
      codeAnnotations: [
        {
          line: "if (nums[i] == target) return i",
          why: "Found it.",
        },
      ],
      dryRun: [
        {
          label: "nums = [-1,0,3,5,9,12], target = 9",
          lines: [
            "i=0: -1 == 9? NO",
            "i=1: 0 == 9? NO",
            "i=2: 3 == 9? NO",
            "i=3: 5 == 9? NO",
            "i=4: 9 == 9? YES → return 4 ✓",
          ],
        },
      ],
      timeComplexity: "O(n)",
      timeWhy: "Scan all n elements.",
      spaceComplexity: "O(1)",
      spaceWhy: "Only a counter.",
      weaknesses: ["Ignores that array is sorted!"],
      mistakes: [],
      quiz: {
        question: "Why ignore sorted property?",
        options: [
          "Easier to code",
          "Sorted isn't useful",
          "Binary search is better O(log n)",
          "No reason",
        ],
        answer: 2,
      },
    },
    {
      level: "optimal",
      title: "Optimal — Binary Search",
      intuition: "Divide space by 2 each step. Check middle. Adjust left/right based on comparison.",
      whyBeginners: "Repeatedly halve the search space. Middle comparison tells which half to keep.",
      theory: "O(log n): divide by 2 each step.",
      logicSteps: [
        "Left = 0, right = n-1",
        "While left <= right:",
        "  Mid = left + (right - left) / 2",
        "  If nums[mid] == target: return mid",
        "  If nums[mid] < target: left = mid + 1",
        "  If nums[mid] > target: right = mid - 1",
        "Return -1",
      ],
      code: `int search(int[] nums, int target) {
    int left = 0, right = nums.length - 1;

    while (left <= right) {
        int mid = left + (right - left) / 2;

        if (nums[mid] == target) {
            return mid;
        } else if (nums[mid] < target) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }

    return -1;
}`,
      codeAnnotations: [
        {
          line: "int mid = left + (right - left) / 2",
          why: "Avoid overflow. Same as (left + right) / 2 for small numbers.",
        },
        {
          line: "if (nums[mid] == target)",
          why: "Found.",
        },
        {
          line: "else if (nums[mid] < target) left = mid + 1",
          why: "Target is to the right.",
        },
        {
          line: "else right = mid - 1",
          why: "Target is to the left.",
        },
      ],
      dryRun: [
        {
          label: "nums = [-1,0,3,5,9,12], target = 9",
          lines: [
            "left=0, right=5",
            "mid = 0 + (5-0)/2 = 2, nums[2]=3",
            "3 < 9? left = 3",
            "",
            "left=3, right=5",
            "mid = 3 + (5-3)/2 = 4, nums[4]=9",
            "9 == 9? return 4 ✓",
          ],
        },
      ],
      timeComplexity: "O(log n)",
      timeWhy: "Search space halved each step. log₂(n) steps.",
      spaceComplexity: "O(1)",
      spaceWhy: "Only pointers.",
      weaknesses: ["Requires sorted array."],
      mistakes: [
        {
          bug: "Used left < right instead of left <= right",
          why: "Missed checking single remaining element.",
        },
        {
          bug: "Set left = mid or right = mid",
          why: "Infinite loop. Use mid ± 1.",
        },
      ],
      quiz: {
        question: "Time complexity and why?",
        options: [
          "O(n) linear",
          "O(log n) divide by 2",
          "O(√n) square root",
          "O(1) constant",
        ],
        answer: 1,
      },
      pausePrompt: "Manually trace [-1,0,3,5,9,12] finding target = 3.",
    },
  ],
  visualSummary: "Brute: linear scan O(n). Optimal: binary search O(log n).",
  fixTheCode: {
    brokenCode: `int search(int[] nums, int target) {
    int left = 0, right = nums.length - 1;

    while (left < right) {  // BUG: Should be <=
        int mid = left + (right - left) / 2;

        if (nums[mid] == target) {
            return mid;
        } else if (nums[mid] < target) {
            left = mid;  // BUG: Should be mid + 1
        } else {
            right = mid;  // BUG: Should be mid - 1
        }
    }

    return -1;
}`,
    bugs: [
      "left < right misses final element check.",
      "left = mid causes infinite loop.",
      "right = mid causes infinite loop.",
    ],
    fixedCode: `int search(int[] nums, int target) {
    int left = 0, right = nums.length - 1;

    while (left <= right) {  // FIX: <=
        int mid = left + (right - left) / 2;

        if (nums[mid] == target) {
            return mid;
        } else if (nums[mid] < target) {
            left = mid + 1;  // FIX: mid + 1
        } else {
            right = mid - 1;  // FIX: mid - 1
        }
    }

    return -1;
}`,
    debugSteps: [
      "Broken: infinite loop or missed elements",
      "Fixed: correctly narrows search space",
    ],
  },
  timedMinutes: 15,
  timedPrompt: "Code binary search in 15 minutes. Watch boundary conditions.",
  masteryQuiz: [
    {
      category: "concept",
      question: "Why binary search works?",
      options: [
        "Array is sorted",
        "Comparison tells which half to discard",
        "Both",
        "Hashing",
      ],
      answer: 2,
    },
    {
      category: "implementation",
      question: "Condition: left ? right",
      options: [
        "left < right",
        "left <= right",
        "left <= right - 1",
        "left < right - 1",
      ],
      answer: 1,
    },
    {
      category: "boundary",
      question: "After comparing mid, update?",
      options: [
        "left = mid, right = mid",
        "left = mid+1, right = mid+1",
        "left = mid+1, right = mid-1",
        "left = mid-1, right = mid+1",
      ],
      answer: 2,
    },
  ],
  takeaways: [
    "Divide search space by 2 each iteration.",
    "Check middle element against target.",
    "Adjust left/right based on comparison.",
    "O(log n) time, O(1) space.",
  ],
  relatedPatterns: [
    "Search in Rotated Sorted Array (binary search variant)",
    "Koko Eating Bananas (binary search on answer)",
  ],
};
