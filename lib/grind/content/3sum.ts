import type { GrindProblemContent } from "../types";

export const threeSum: GrindProblemContent = {
  slug: "3sum",
  pattern: "Two Pointers + Sort",
  dataStructures: ["Two Pointers", "Sorting", "HashSet"],
  depth: "full",
  realWorldAnalogy:
    "Imagine finding three people in a group who have a combined net worth of exactly $0 (one owes money, one breaks even, one is rich). You sort everyone by net worth. Pick one person as anchor, then use two pointers to find pairs that complement them to zero. Skip duplicates to avoid the same triplet twice.",
  analogy:
    "Given an array of integers, find all unique triplets (three numbers) that sum to zero. Return all triplets without duplicates.",
  intuition:
    "Sort the array. For each number, fix it as 'anchor'. Then use two pointers on the rest to find pairs that sum to negative of the anchor. Skip duplicates.",
  whyTricky: [
    "Multiple valid triplets exist. Easy to miss some or report duplicates.",
    "Brute force: O(n³) checking all triplets.",
    "Key: sort first, then use two pointers = O(n²).",
    "Handling duplicates properly is critical.",
  ],
  hiddenClues: [
    "Sort array first: enables two-pointer technique.",
    "For each element, fix it as anchor number.",
    "Use two pointers on remaining elements to find pairs.",
    "Skip duplicate anchors to avoid duplicate triplets.",
    "Skip duplicate pairs with two pointers.",
  ],
  constraints: [
    "3 ≤ nums.length ≤ 3000",
    "-10^5 ≤ nums[i] ≤ 10^5",
  ],
  examples: [
    {
      input: "nums = [-1,0,1,2,-1,-4]",
      output: "[[-1,-1,2],[-1,0,1]]",
      explanation: "Triplets: (-1,-1,2)=0, (-1,0,1)=0. Other pairs are duplicates or wrong sum.",
    },
    {
      input: "nums = [0,1,1]",
      output: "[]",
      explanation: "No triplet sums to zero.",
    },
    {
      input: "nums = [0,0,0]",
      output: "[[0,0,0]]",
      explanation: "Only one unique triplet: (0,0,0).",
    },
  ],
  edgeCases: [
    "All zeros → one triplet [0,0,0]",
    "No valid triplets → empty list",
    "Array with negatives only → no triplet sums to zero",
    "Duplicates in array → skip to avoid duplicate triplets",
  ],
  interviewerFocus: [
    "How do you avoid duplicate triplets?",
    "Why sort first?",
    "Walk me through the two-pointer logic.",
    "What's the time complexity and why?",
  ],
  whyBruteFirst:
    "Brute force: three nested loops checking all triplets = O(n³). But we can sort and fix one element, then use two pointers on the rest = O(n²) total.",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — Three Nested Loops",
      intuition: "Try all combinations of three numbers and collect those that sum to zero.",
      whyBeginners:
        "Simple idea: if i, j, k are indices, check if nums[i]+nums[j]+nums[k]==0. Collect unique triplets.",
      theory: "Three nested loops. Use Set to track unique triplets (to avoid duplicates).",
      logicSteps: [
        "Use three nested loops: i, j, k",
        "Check if nums[i] + nums[j] + nums[k] == 0",
        "Use Set<List> to store triplets (auto-dedupes)",
        "Convert Set back to List and return",
      ],
      code: `List<List<Integer>> threeSum(int[] nums) {
    Set<List<Integer>> resultSet = new HashSet<>();

    // Three nested loops
    for (int i = 0; i < nums.length - 2; i++) {
        for (int j = i + 1; j < nums.length - 1; j++) {
            for (int k = j + 1; k < nums.length; k++) {
                if (nums[i] + nums[j] + nums[k] == 0) {
                    // Add sorted triplet to avoid duplicates
                    List<Integer> triplet = Arrays.asList(nums[i], nums[j], nums[k]);
                    Collections.sort(triplet);
                    resultSet.add(triplet);
                }
            }
        }
    }

    return new ArrayList<>(resultSet);
}`,
      codeAnnotations: [
        {
          line: "Set<List<Integer>> resultSet = new HashSet<>()",
          why: "Set automatically deduplicates triplets.",
        },
        {
          line: "Collections.sort(triplet)",
          why: "Sort triplet so [-1,0,1] and [0,-1,1] become the same.",
        },
      ],
      dryRun: [
        {
          label: "nums = [-1,0,1,2,-1,-4]",
          lines: [
            "i=0 (-1), j=1 (0), k=2 (1): -1+0+1=0 ✓ → add [-1,0,1]",
            "i=0 (-1), j=1 (0), k=3 (2): -1+0+2=1 ✗",
            "i=0 (-1), j=1 (0), k=4 (-1): -1+0-1=-2 ✗",
            "i=0 (-1), j=5 (-4): (skip due to bounds)",
            "i=1 (0), j=2 (1), k=3 (2): 0+1+2=3 ✗",
            "i=1 (0), j=2 (1), k=4 (-1): 0+1-1=0 ✓ → add [-1,0,1] (duplicate, set ignores)",
            "i=1 (0), j=2 (1), k=5 (-4): 0+1-4=-3 ✗",
            "... continue ...",
            "Result: [[-1,0,1], [-1,-1,2]]",
          ],
        },
      ],
      timeComplexity: "O(n³)",
      timeWhy: "Three nested loops, each runs n times. n × n × n = O(n³).",
      spaceComplexity: "O(n) or O(1)",
      spaceWhy: "Depends on how you count output. Set might store all triplets.",
      weaknesses: [
        "Very slow: O(n³) for n=3000 means 27 billion operations.",
        "Set deduplication works but requires sorting each triplet.",
      ],
      mistakes: [
        {
          bug: "Didn't sort triplets before adding to set",
          why: "[-1,0,1] and [0,-1,1] are different lists, both added (duplicates!).",
        },
      ],
      quiz: {
        question: "Why use a Set?",
        options: [
          "Faster lookup",
          "Auto-deduplicates triplets",
          "Saves memory",
          "Required for sorting",
        ],
        answer: 1,
      },
    },
    {
      level: "optimal",
      title: "Optimal — Sort + Two Pointers",
      intuition:
        "Sort first. For each element, fix it as anchor. Use two pointers to find pairs that sum to negative of anchor. Skip duplicates.",
      whyBeginners:
        "Sort the array. Pick one number as the 'target'. Find two others that add up to make the sum zero. Move pointers smartly to find all pairs.",
      theory:
        "Sort: O(n log n). For each element (n times), use two pointers (O(n)). Total: O(n²).",
      logicSteps: [
        "Step 1: Sort array",
        "Step 2: For each index i (potential anchor):",
        "  Skip if duplicate anchor",
        "  Use two pointers on remaining elements",
        "  Find pairs summing to -nums[i]",
        "  Skip duplicate pairs",
      ],
      code: `List<List<Integer>> threeSum(int[] nums) {
    Arrays.sort(nums);  // Step 1: Sort
    List<List<Integer>> result = new ArrayList<>();

    // Step 2: For each potential anchor
    for (int i = 0; i < nums.length - 2; i++) {
        // Skip duplicate anchors
        if (i > 0 && nums[i] == nums[i - 1]) continue;

        // If smallest three elements sum > 0, no solution
        if (nums[i] + nums[i + 1] + nums[i + 2] > 0) break;

        // If largest sum with this anchor < 0, skip
        if (nums[i] + nums[nums.length - 2] + nums[nums.length - 1] < 0) continue;

        // Two pointers on remaining elements
        int left = i + 1, right = nums.length - 1;
        int target = -nums[i];  // Find pairs summing to this

        while (left < right) {
            int sum = nums[left] + nums[right];

            if (sum == target) {
                result.add(Arrays.asList(nums[i], nums[left], nums[right]));

                // Skip duplicate left values
                while (left < right && nums[left] == nums[left + 1]) left++;
                // Skip duplicate right values
                while (left < right && nums[right] == nums[right - 1]) right--;

                left++;
                right--;
            } else if (sum < target) {
                left++;  // Need larger sum
            } else {
                right--;  // Need smaller sum
            }
        }
    }

    return result;
}`,
      codeAnnotations: [
        {
          line: "Arrays.sort(nums)",
          why: "Enables two-pointer technique and easy duplicate skipping.",
        },
        {
          line: "if (i > 0 && nums[i] == nums[i - 1]) continue",
          why: "Skip duplicate anchors to avoid duplicate triplets.",
        },
        {
          line: "int target = -nums[i]",
          why: "Find two numbers that sum to this target.",
        },
        {
          line: "while (left < right && nums[left] == nums[left + 1]) left++",
          why: "Skip duplicate values to avoid duplicate triplets.",
        },
      ],
      dryRun: [
        {
          label: "nums = [-1,0,1,2,-1,-4]",
          lines: [
            "After sort: [-4, -1, -1, 0, 1, 2]",
            "",
            "i=0, anchor=-4, target=4",
            "  left=1 (-1), right=5 (2): -1+2=1 < 4 → left++",
            "  left=2 (-1), right=5 (2): -1+2=1 < 4 → left++",
            "  left=3 (0), right=5 (2): 0+2=2 < 4 → left++",
            "  left=4 (1), right=5 (2): 1+2=3 < 4 → left++",
            "  left=5 > right, stop. No triplets with anchor -4",
            "",
            "i=1, anchor=-1, target=1",
            "  left=2 (-1), right=5 (2): -1+2=1 == 1 ✓",
            "  Add [-1, -1, 2]",
            "  Skip duplicates, left++, right--",
            "  left=3 (0), right=4 (1): 0+1=1 == 1 ✓",
            "  Add [-1, 0, 1]",
            "  left++ → left=4 < right=4? NO, stop",
            "",
            "i=2, duplicate -1, skip",
            "i=3, anchor=0, target=0",
            "  left=4 (1), right=5 (2): 1+2=3 > 0 → right--",
            "  left=4 > right=4, stop",
            "",
            "Result: [[-1,-1,2], [-1,0,1]]",
          ],
        },
      ],
      timeComplexity: "O(n²)",
      timeWhy: "Sort O(n log n). For each element (n), two pointers (n). Total O(n²) dominates.",
      spaceComplexity: "O(1) or O(n)",
      spaceWhy: "Only pointers if output doesn't count. Otherwise O(n) for result.",
      weaknesses: [
        "Slightly complex with duplicate handling.",
        "But very efficient and interview-standard.",
      ],
      mistakes: [
        {
          bug: "Forgot to skip duplicate anchors",
          why: "Then you'd add the same triplet twice.",
        },
        {
          bug: "Forgot to skip duplicate pairs during two-pointer scan",
          why: "Would add duplicates.",
        },
        {
          bug: "Didn't set target = -nums[i]",
          why: "Would be looking for wrong sum.",
        },
      ],
      quiz: {
        question: "Why set target = -nums[i]?",
        options: [
          "Make loop faster",
          "nums[i] + two_numbers = 0, so two_numbers = -nums[i]",
          "Standard convention",
          "Avoid negatives",
        ],
        answer: 1,
      },
      pausePrompt: "Manually trace [-2,0,1,1,2] looking for triplets summing to zero.",
    },
  ],
  visualSummary:
    "Brute force: three nested loops O(n³) with Set to dedupe. Optimal: sort + two pointers O(n²) with smart duplicate skipping.",
  fixTheCode: {
    brokenCode: `List<List<Integer>> threeSum(int[] nums) {
    Arrays.sort(nums);
    List<List<Integer>> result = new ArrayList<>();

    for (int i = 0; i < nums.length - 2; i++) {
        // BUG: No duplicate check!
        int left = i + 1, right = nums.length - 1;
        int target = -nums[i];

        while (left < right) {
            int sum = nums[left] + nums[right];

            if (sum == target) {
                result.add(Arrays.asList(nums[i], nums[left], nums[right]));
                left++;
                right--;
                // BUG: No duplicate skip!
            } else if (sum < target) {
                left++;
            } else {
                right--;
            }
        }
    }

    return result;
}`,
    bugs: [
      "No duplicate anchor skip: same anchor multiple times.",
      "No duplicate pair skip: same pair multiple times.",
      "Input [-1,-1,0,1,1] would add [-1,0,1] twice (or more).",
    ],
    fixedCode: `List<List<Integer>> threeSum(int[] nums) {
    Arrays.sort(nums);
    List<List<Integer>> result = new ArrayList<>();

    for (int i = 0; i < nums.length - 2; i++) {
        // FIX: Skip duplicate anchors
        if (i > 0 && nums[i] == nums[i - 1]) continue;

        int left = i + 1, right = nums.length - 1;
        int target = -nums[i];

        while (left < right) {
            int sum = nums[left] + nums[right];

            if (sum == target) {
                result.add(Arrays.asList(nums[i], nums[left], nums[right]));

                // FIX: Skip duplicate left and right values
                while (left < right && nums[left] == nums[left + 1]) left++;
                while (left < right && nums[right] == nums[right - 1]) right--;

                left++;
                right--;
            } else if (sum < target) {
                left++;
            } else {
                right--;
            }
        }
    }

    return result;
}`,
    debugSteps: [
      "Test [-1,-1,0,1,1]",
      "Broken: adds [-1,0,1] twice (or more)",
      "Fixed: skips duplicate anchors and pairs, adds once ✓",
    ],
  },
  timedMinutes: 30,
  timedPrompt: "Code the 3Sum solution in 30 minutes. Handle duplicates correctly.",
  masteryQuiz: [
    {
      category: "concept",
      question: "Why sort the array first?",
      options: [
        "Makes it faster",
        "Enables two-pointer technique and duplicate skipping",
        "Required by problem",
        "Easier to read",
      ],
      answer: 1,
    },
    {
      category: "technique",
      question: "What is target = -nums[i]?",
      options: [
        "Sum of remaining two numbers should equal this",
        "Random value",
        "Safety check",
        "Anchor value",
      ],
      answer: 0,
    },
    {
      category: "complexity",
      question: "Time complexity and why?",
      options: [
        "O(n³) three loops",
        "O(n log n) sorting",
        "O(n²): sort O(n log n) + for each (n) two pointers (n)",
        "O(1) constant",
      ],
      answer: 2,
    },
  ],
  takeaways: [
    "Sort first enables two-pointer technique.",
    "Fix one element as anchor, find pairs summing to -anchor.",
    "Skip duplicate anchors and pairs to avoid duplicate triplets.",
    "Two pointers on sorted array after each anchor.",
  ],
  relatedPatterns: [
    "Two Sum II (two pointers on sorted array)",
    "Container With Most Water (two pointers with conditions)",
  ],
};
