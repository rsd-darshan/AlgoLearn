import type { GrindProblemContent } from "../types";

export const medianOfTwoSortedArraysGrind: GrindProblemContent = {
  slug: "median-of-two-sorted-arrays",
  pattern: "Binary Search",
  dataStructures: ["Binary Search", "Merge"],
  depth: "full",
  realWorldAnalogy: "Two sorted lists. Find the median (middle value) if merged. Don't actually merge; binary search to find partition point where left side and right side are balanced.",
  analogy: "Find median of two sorted arrays.",
  intuition: "Binary search on partition point in one array. Ensure left partition has same size as right partition. Check if partition is valid (left elements < right elements).",
  whyTricky: [
    "Brute: merge both O(m+n). Optimal: binary search O(log(min(m,n))).",
    "Partition logic tricky: must balance sizes and values.",
  ],
  hiddenClues: [
    "Partition array1 at some point. Calculate partition2 to balance sizes.",
    "Ensure all left elements < all right elements.",
  ],
  constraints: ["0 ≤ nums1.length, nums2.length ≤ 1000"],
  examples: [
    {
      input: "nums1 = [1,3], nums2 = [2]",
      output: "2.0",
      explanation: "Merged = [1,2,3]. Median = 2.",
    },
  ],
  edgeCases: ["Empty array", "Single element"],
  interviewerFocus: [
    "Why binary search works?",
    "Partition logic?",
    "Edge cases with empty arrays?",
  ],
  whyBruteFirst: "Brute: merge O(m+n). Optimal: binary search O(log(min(m,n))).",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — Merge Both Arrays",
      intuition: "Merge two arrays, find median of merged array.",
      whyBeginners: "Simple: combine and sort.",
      theory: "O(m+n).",
      logicSteps: [
        "Merge arrays into single sorted array",
        "Find median of merged array",
      ],
      code: `double findMedianSortedArrays(int[] nums1, int[] nums2) {
    List<Integer> merged = new ArrayList<>();
    for (int num : nums1) merged.add(num);
    for (int num : nums2) merged.add(num);
    Collections.sort(merged);

    int n = merged.size();
    if (n % 2 == 1) {
        return merged.get(n / 2);
    } else {
        return (merged.get(n / 2 - 1) + merged.get(n / 2)) / 2.0;
    }
}`,
      codeAnnotations: [],
      dryRun: [],
      timeComplexity: "O((m+n) log(m+n))",
      timeWhy: "Merge and sort.",
      spaceComplexity: "O(m+n)",
      spaceWhy: "Merged array.",
      weaknesses: ["Uses extra space and sorting."],
      mistakes: [],
      quiz: {
        question: "Can we do better?",
        options: ["No", "Yes, binary search O(log(min(m,n)))", "Maybe", "Uncertain"],
        answer: 1,
      },
    },
    {
      level: "optimal",
      title: "Optimal — Binary Search Partition",
      intuition: "Binary search on partition point in shorter array. Balance left/right sizes. Ensure left max < right min.",
      whyBeginners: "Don't merge; find the \"split point\" where left half and right half are balanced.",
      theory: "O(log(min(m,n))).",
      logicSteps: [
        "Binary search on shorter array",
        "Calculate partition in longer array to balance sizes",
        "Check if partition valid (left < right)",
        "Adjust search based on validity",
      ],
      code: `double findMedianSortedArrays(int[] nums1, int[] nums2) {
    if (nums1.length > nums2.length) {
        return findMedianSortedArrays(nums2, nums1);  // Shorter first
    }

    int m = nums1.length, n = nums2.length;
    int left = 0, right = m;

    while (left <= right) {
        int cut1 = (left + right) / 2;
        int cut2 = (m + n + 1) / 2 - cut1;  // Balance sizes

        int left1 = cut1 == 0 ? Integer.MIN_VALUE : nums1[cut1 - 1];
        int right1 = cut1 == m ? Integer.MAX_VALUE : nums1[cut1];
        int left2 = cut2 == 0 ? Integer.MIN_VALUE : nums2[cut2 - 1];
        int right2 = cut2 == n ? Integer.MAX_VALUE : nums2[cut2];

        if (left1 <= right2 && left2 <= right1) {
            // Valid partition
            if ((m + n) % 2 == 0) {
                return (Math.max(left1, left2) + Math.min(right1, right2)) / 2.0;
            } else {
                return Math.max(left1, left2);
            }
        } else if (left1 > right2) {
            right = cut1 - 1;
        } else {
            left = cut1 + 1;
        }
    }

    return -1;
}`,
      codeAnnotations: [
        {
          line: "int cut2 = (m + n + 1) / 2 - cut1",
          why: "Balance left and right partitions.",
        },
        {
          line: "if (left1 <= right2 && left2 <= right1)",
          why: "Valid partition: all left < all right.",
        },
      ],
      dryRun: [],
      timeComplexity: "O(log(min(m,n)))",
      timeWhy: "Binary search on shorter array.",
      spaceComplexity: "O(1)",
      spaceWhy: "Only pointers.",
      weaknesses: ["Partition logic complex."],
      mistakes: [
        {
          bug: "Wrong partition calculation",
          why: "Must balance total left and right sizes.",
        },
      ],
      quiz: {
        question: "For valid partition?",
        options: [
          "left1 < right1",
          "left1 <= right2 && left2 <= right1",
          "Both same size",
          "Sorted within partitions",
        ],
        answer: 1,
      },
    },
  ],
  visualSummary: "Brute: merge O((m+n)log(m+n)). Optimal: binary search O(log(min(m,n))).",
  fixTheCode: {
    brokenCode: `double findMedianSortedArrays(int[] nums1, int[] nums2) {
    // ...setup...
    while (left <= right) {
        int cut1 = (left + right) / 2;
        int cut2 = (m + n) / 2 - cut1;  // BUG: Missing +1

        // ... partition check ...
        if (left1 <= right2 && left2 <= right1) {
            if ((m + n) % 2 == 0) {
                return (Math.max(left1, left2) + Math.min(right1, right2)) / 2.0;
            } else {
                return Math.max(left1, left2);
            }
        }
    }
}`,
    bugs: [
      "Partition calculation wrong: missing +1.",
      "Doesn't correctly balance left/right sizes.",
    ],
    fixedCode: `double findMedianSortedArrays(int[] nums1, int[] nums2) {
    // ...setup...
    while (left <= right) {
        int cut1 = (left + right) / 2;
        int cut2 = (m + n + 1) / 2 - cut1;  // FIX: +1 for odd total

        // ... partition check ...
        if (left1 <= right2 && left2 <= right1) {
            if ((m + n) % 2 == 0) {
                return (Math.max(left1, left2) + Math.min(right1, right2)) / 2.0;
            } else {
                return Math.max(left1, left2);
            }
        }
    }
}`,
    debugSteps: [
      "Broken: wrong partition sizes",
      "Fixed: correctly balances partitions",
    ],
  },
  timedMinutes: 35,
  timedPrompt: "Code partition binary search in 35 minutes.",
  masteryQuiz: [
    {
      category: "technique",
      question: "cut2 calculation (balance m+n elements)?",
      options: [
        "(m+n)/2 - cut1",
        "(m+n+1)/2 - cut1",
        "(m+n-1)/2 - cut1",
        "m - cut1",
      ],
      answer: 1,
    },
  ],
  takeaways: [
    "Binary search on shorter array's partition point.",
    "Balance left/right partition sizes.",
    "Ensure left max ≤ right min.",
  ],
  relatedPatterns: [
    "Binary Search (advanced variant)",
  ],
};
