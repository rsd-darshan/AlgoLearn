import type { GrindProblemContent } from "../types";

export const kthLargestElementInAnArrayGrind: GrindProblemContent = {
  slug: "kth-largest-element-in-an-array",
  pattern: "Quickselect / Heap",
  dataStructures: ["Min-Heap", "Quickselect", "Partition"],
  depth: "full",
  realWorldAnalogy: "Finding the kth tallest person in a group without fully lining everyone up by height - using a smart partitioning trick (like a quick elimination tournament) to zero in on the answer faster than full sorting.",
  analogy: "Find the kth largest element in an unsorted array (not the kth distinct value).",
  intuition: "Two approaches: (1) min-heap of size k, top is kth largest; (2) Quickselect - partition like quicksort, but only recurse into the side containing the kth position.",
  whyTricky: ["Full sort is O(n log n) - overkill when we only need ONE specific position.", "Quickselect average O(n) but requires understanding partition logic and index tracking."],
  hiddenClues: ["Min-heap of size k: same technique as Kth Largest in a Stream.", "Quickselect: pick pivot, partition, recurse only into the half containing target index."],
  constraints: ["1 ≤ k ≤ nums.length ≤ 10^5"],
  examples: [
    {
      input: "nums = [3,2,1,5,6,4], k = 2",
      output: "5",
      explanation: "Sorted descending: [6,5,4,3,2,1]. 2nd largest is 5.",
    },
  ],
  edgeCases: ["k = 1 → maximum element", "k = length → minimum element"],
  interviewerFocus: ["Heap vs Quickselect tradeoffs?", "Why Quickselect average O(n)?"],
  whyBruteFirst: "Brute: full sort = O(n log n). Better: min-heap O(n log k). Best average case: Quickselect O(n).",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — Sort",
      intuition: "Sort the array, return element at the kth position from the end.",
      whyBeginners: "Simplest: just sort and index directly.",
      theory: "O(n log n).",
      logicSteps: ["Sort array", "Return nums[n-k]"],
      code: `int findKthLargest(int[] nums, int k) {
    Arrays.sort(nums);
    return nums[nums.length - k];
}`,
      codeAnnotations: [],
      dryRun: [],
      timeComplexity: "O(n log n)",
      timeWhy: "Full sort.",
      spaceComplexity: "O(log n) to O(n)",
      spaceWhy: "Sorting overhead.",
      weaknesses: ["Sorts everything when we only need one position."],
      mistakes: [],
      quiz: {
        question: "Do we need to fully sort?",
        options: ["Yes always", "No, can use heap or Quickselect for better complexity", "Sorting is fastest", "No alternative exists"],
        answer: 1,
      },
    },
    {
      level: "optimal",
      title: "Optimal — Quickselect (Average O(n))",
      intuition: "Like quicksort's partition, but only recurse into the side containing the target kth-largest position. Discard the other half entirely.",
      whyBeginners: "Instead of fully sorting (like organizing an entire bookshelf), just find the specific book's correct shelf position by repeatedly narrowing down which section it's in.",
      theory: "Average O(n), worst case O(n²) (rare with random pivot selection).",
      logicSteps: [
        "Convert 'kth largest' to 'kth smallest from the end' index: target = n - k",
        "Partition array around a pivot (elements < pivot go left, >= go right)",
        "If pivot's final position == target, found it",
        "If position > target, recurse left half only",
        "If position < target, recurse right half only",
      ],
      code: `int findKthLargest(int[] nums, int k) {
    int target = nums.length - k;  // Index if sorted ascending
    return quickSelect(nums, 0, nums.length - 1, target);
}

private int quickSelect(int[] nums, int left, int right, int target) {
    int pivot = nums[right];
    int p = left;

    for (int i = left; i < right; i++) {
        if (nums[i] <= pivot) {
            swap(nums, i, p);
            p++;
        }
    }
    swap(nums, p, right);

    if (p == target) return nums[p];
    else if (p < target) return quickSelect(nums, p + 1, right, target);
    else return quickSelect(nums, left, p - 1, target);
}

private void swap(int[] nums, int i, int j) {
    int temp = nums[i];
    nums[i] = nums[j];
    nums[j] = temp;
}`,
      codeAnnotations: [
        {
          line: "int target = nums.length - k",
          why: "Convert 'kth largest' to the equivalent index in ascending sorted order.",
        },
        {
          line: "if (nums[i] <= pivot) { swap(nums, i, p); p++; }",
          why: "Standard Lomuto partition: elements <= pivot move to the left side.",
        },
        {
          line: "if (p == target) return nums[p]",
          why: "Pivot landed exactly at target position - found the answer!",
        },
        {
          line: "else if (p < target) return quickSelect(nums, p+1, right, target)",
          why: "Target is in the right portion; discard left entirely, only recurse right.",
        },
      ],
      dryRun: [
        {
          label: "nums = [3,2,1,5,6,4], k = 2, target = 6-2 = 4",
          lines: [
            "quickSelect(0,5,4): pivot=nums[5]=4",
            "  Partition: elements <=4 move left: [3,2,1,4,6,5] roughly (exact swaps vary)",
            "  Say p ends up = 3 (pivot 4 at index 3)",
            "  p(3) < target(4) → recurse right: quickSelect(4,5,4)",
            "    pivot=nums[5]=5",
            "    Partition [6,5] with pivot 5: p=4 after swap",
            "    p(4) == target(4) → return nums[4] = 5 ✓",
          ],
        },
      ],
      timeComplexity: "O(n) average, O(n²) worst case",
      timeWhy: "Each partition step eliminates half on average; worst case (bad pivot choices) degrades to n+n-1+...+1.",
      spaceComplexity: "O(log n) average (recursion), O(1) if done iteratively",
      spaceWhy: "Recursion depth for partitioning.",
      weaknesses: ["Worst case O(n²) with adversarial input/bad pivot choice (mitigated with random pivot)."],
      mistakes: [
        {
          bug: "Miscalculated target index (used k instead of n-k)",
          why: "Kth LARGEST in ascending order is at index (length-k), not k-1 or k.",
        },
        {
          bug: "Recursed into wrong half after partition",
          why: "Must compare p to target correctly to decide left vs right.",
        },
      ],
      quiz: {
        question: "Why is Quickselect average O(n) not O(n log n)?",
        options: ["Magic", "Each step eliminates HALF the array, geometric series sums to O(n) not O(n log n)", "It's actually O(n log n)", "Random luck"],
        answer: 1,
      },
      pausePrompt: "Trace Quickselect on [7,6,5,4,3,2,1] for k=3 by hand.",
    },
  ],
  visualSummary: "Brute: full sort O(n log n). Optimal: Quickselect average O(n) (or min-heap O(n log k)).",
  fixTheCode: {
    brokenCode: `int findKthLargest(int[] nums, int k) {
    int target = k - 1;  // BUG: wrong index calculation!
    return quickSelect(nums, 0, nums.length - 1, target);
}`,
    bugs: [
      "target = k-1 assumes kth largest is at index k-1 in ASCENDING order, but that's actually the kth SMALLEST.",
      "For kth largest in ascending sorted array, correct index is (length - k).",
    ],
    fixedCode: `int findKthLargest(int[] nums, int k) {
    int target = nums.length - k;  // FIX: correct index for kth largest
    return quickSelect(nums, 0, nums.length - 1, target);
}`,
    debugSteps: [
      "Broken: [3,2,1,5,6,4], k=2 with wrong target returns kth SMALLEST instead",
      "Fixed: correctly computes target index for kth LARGEST",
    ],
  },
  timedMinutes: 25,
  timedPrompt: "Code Quickselect in 25 minutes. Get the target index calculation right.",
  masteryQuiz: [
    {
      category: "concept",
      question: "Target index for kth largest in ascending-sorted array?",
      options: ["k-1", "k", "length-k", "length-k-1"],
      answer: 2,
    },
    {
      category: "complexity",
      question: "Why average O(n) for Quickselect?",
      options: ["Random luck", "Each partition eliminates half, geometric series sums to O(n)", "Always O(n log n)", "Depends on language"],
      answer: 1,
    },
  ],
  takeaways: [
    "Quickselect: partition like quicksort, but only recurse into ONE side.",
    "Target index for kth largest = length - k (in ascending order).",
    "Average O(n), worst case O(n²) without randomization.",
  ],
  relatedPatterns: [
    "Kth Largest Element in a Stream (heap-based variant)",
    "K Closest Points to Origin (similar selection problem)",
  ],
};
