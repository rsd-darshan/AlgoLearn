import type { GrindProblemContent } from "../types";

export const longestConsecutiveSequenceGrind: GrindProblemContent = {
  slug: "longest-consecutive-sequence",
  pattern: "Hash Set",
  dataStructures: ["HashSet", "Greedy Iteration"],
  depth: "full",
  realWorldAnalogy:
    "Imagine students standing in line with numbers on their shirts. You want to find the longest unbroken sequence (no gaps). You could sort them (O(n log n)), or you could use a quick lookup to skip already-counted sequences (O(n)).",
  analogy:
    "Given an unsorted array of numbers, find the length of the longest consecutive sequence (e.g., [100, 4, 200, 1, 3, 2] → longest is [1,2,3,4] = length 4).",
  intuition:
    "Put all numbers in a HashSet for O(1) lookup. Then, for each number that's the START of a sequence (number-1 not in set), count how far the sequence goes.",
  whyTricky: [
    "Naive: sort first = O(n log n). But we need O(n)!",
    "How to find sequences in unsorted data? Start from sequence beginnings, not random numbers.",
    "Greedy insight: only count from sequence starts (where num-1 doesn't exist).",
  ],
  hiddenClues: [
    "HashSet gives O(1) lookup: 'is this number in the array?'",
    "Only start counting from sequence beginnings (where num-1 is missing).",
    "This avoids recounting: [1,2,3] counted once from 1, not three times.",
  ],
  constraints: [
    "0 ≤ nums.length ≤ 10^5",
    "-10^9 ≤ nums[i] ≤ 10^9",
  ],
  examples: [
    {
      input: "nums = [100,4,200,1,3,2]",
      output: "4",
      explanation: "Longest sequence: [1,2,3,4] has length 4",
    },
    {
      input: "nums = [0,3,7,2,5,8,4,6,0,1]",
      output: "9",
      explanation: "Longest sequence: [0,1,2,3,4,5,6,7,8] has length 9",
    },
  ],
  edgeCases: [
    "Empty array → length 0",
    "Array with duplicates → HashSet handles it (stores unique)",
    "All scattered numbers → each is own sequence of length 1",
    "Negative numbers → sequences can go negative (e.g., [-2,-1,0,1])",
  ],
  interviewerFocus: [
    "Can you explain why we only start counting from sequence beginnings?",
    "What's the HashSet for?",
    "Why is this O(n) and not O(n²)?",
    "Can you walk through the example [100,4,200,1,3,2]?",
  ],
  whyBruteFirst:
    "Brute force: sort the array, then scan for consecutive sequences = O(n log n). But we can do O(n)! The trick: use HashSet for O(1) lookup, and only start counting from sequence starts.",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — Sort Then Scan",
      intuition: "Sort the array, then scan for consecutive sequences.",
      whyBeginners: "After sorting, it's obvious where sequences are.",
      theory: "Sort O(n log n), then scan for sequences O(n). Total = O(n log n).",
      logicSteps: [
        "Step 1: Sort the array",
        "Step 2: Remove duplicates or skip them during scan",
        "Step 3: Scan through sorted array, counting consecutive numbers",
      ],
      code: `int longestConsecutive(int[] nums) {
    if (nums.length == 0) return 0;

    // Step 1: Sort
    Arrays.sort(nums);

    int maxLength = 1;
    int currentLength = 1;

    // Step 2 & 3: Scan for sequences
    for (int i = 1; i < nums.length; i++) {
        // Skip duplicates
        if (nums[i] == nums[i-1]) continue;

        // If consecutive, extend sequence
        if (nums[i] == nums[i-1] + 1) {
            currentLength++;
        } else {
            // Sequence broken, reset
            maxLength = Math.max(maxLength, currentLength);
            currentLength = 1;
        }
    }

    return Math.max(maxLength, currentLength);
}`,
      codeAnnotations: [
        {
          line: "if (nums[i] == nums[i-1]) continue",
          why: "Skip duplicates (they break the consecutive check).",
        },
        {
          line: "if (nums[i] == nums[i-1] + 1)",
          why: "Check if this number is exactly one more than previous.",
        },
        {
          line: "Math.max(maxLength, currentLength)",
          why: "Update max whenever a sequence ends.",
        },
      ],
      dryRun: [
        {
          label: "nums = [100,4,200,1,3,2]",
          lines: [
            "After sort: [1, 2, 3, 4, 100, 200]",
            "i=1: nums[1]=2, nums[0]=1, 2==1+1? yes → currentLength=2",
            "i=2: nums[2]=3, nums[1]=2, 3==2+1? yes → currentLength=3",
            "i=3: nums[3]=4, nums[2]=3, 4==3+1? yes → currentLength=4",
            "i=4: nums[4]=100, nums[3]=4, 100==4+1? no → maxLength=4, reset",
            "i=5: nums[5]=200, nums[4]=100, 200==100+1? no",
            "Return max(4, 1) = 4",
          ],
        },
      ],
      timeComplexity: "O(n log n)",
      timeWhy: "Sorting takes O(n log n). Scanning takes O(n). Total dominated by sorting.",
      spaceComplexity: "O(1)",
      spaceWhy: "Only a few variables (maxLength, currentLength). Some sorts use O(log n) for recursion.",
      weaknesses: [
        "Sorting takes O(n log n). Interview wants O(n)!",
        "We can do better using HashSet.",
      ],
      mistakes: [
        {
          bug: "Forgot to skip duplicates",
          why: "[1,1,2] would think 1==1+1 and count wrong.",
        },
      ],
      quiz: {
        question: "Why is this O(n log n) not O(n)?",
        options: [
          "Scanning takes O(n log n)",
          "Sorting takes O(n log n), which dominates",
          "Duplicates take O(log n)",
          "All of the above",
        ],
        answer: 1,
      },
    },
    {
      level: "optimal",
      title: "Optimal — HashSet + Greedy Start",
      intuition: "Store all numbers in a HashSet. Only start counting from sequence beginnings (where num-1 doesn't exist). This avoids redundant counting.",
      whyBeginners: "Put all numbers in a 'bag' where lookup is instant. Then smartly count: only start counting when you find the START of a sequence.",
      theory: "For each number, if it's NOT the start of a sequence (num-1 exists), skip it. Only count when you find a sequence start.",
      logicSteps: [
        "Step 1: Add all numbers to HashSet",
        "Step 2: For each number in the original array:",
        "  If num-1 is in the set, skip (not a sequence start)",
        "  If num-1 is NOT in the set, start counting forward",
        "Step 3: Count how far we can go (num, num+1, num+2...)",
      ],
      code: `int longestConsecutive(int[] nums) {
    if (nums.length == 0) return 0;

    // Step 1: Add all to HashSet for O(1) lookup
    Set<Integer> numSet = new HashSet<>();
    for (int num : nums) {
        numSet.add(num);
    }

    int maxLength = 0;

    // Step 2: For each number
    for (int num : nums) {
        // Only start counting from sequence beginnings
        if (!numSet.contains(num - 1)) {
            // This is a sequence start!
            int currentNum = num;
            int currentLength = 1;

            // Step 3: Count how far the sequence goes
            while (numSet.contains(currentNum + 1)) {
                currentNum++;
                currentLength++;
            }

            maxLength = Math.max(maxLength, currentLength);
        }
    }

    return maxLength;
}`,
      codeAnnotations: [
        {
          line: "Set<Integer> numSet = new HashSet<>()",
          why: "O(1) lookup: contains() checks if number exists.",
        },
        {
          line: "if (!numSet.contains(num - 1))",
          why: "Only count if this number is the START (num-1 doesn't exist).",
        },
        {
          line: "while (numSet.contains(currentNum + 1))",
          why: "Count forward as long as the next number exists in the set.",
        },
        {
          line: "currentLength++",
          why: "Each number in the sequence increments the length.",
        },
      ],
      dryRun: [
        {
          label: "nums = [100,4,200,1,3,2]",
          lines: [
            "numSet = {100, 4, 200, 1, 3, 2}",
            "",
            "num=100: contains(99)? no → START! count from 100",
            "  contains(101)? no → length=1",
            "  maxLength = 1",
            "",
            "num=4: contains(3)? yes → SKIP (not a start)",
            "",
            "num=200: contains(199)? no → START! count from 200",
            "  contains(201)? no → length=1",
            "  maxLength stays 1",
            "",
            "num=1: contains(0)? no → START! count from 1",
            "  contains(2)? yes → currentNum=2, length=2",
            "  contains(3)? yes → currentNum=3, length=3",
            "  contains(4)? yes → currentNum=4, length=4",
            "  contains(5)? no → STOP",
            "  maxLength = 4",
            "",
            "num=3: contains(2)? yes → SKIP (not a start)",
            "num=2: contains(1)? yes → SKIP (not a start)",
            "",
            "Return 4",
          ],
        },
      ],
      timeComplexity: "O(n)",
      timeWhy: "HashSet creation O(n). Each number processed once (either skipped or counted). Even though we have nested loop, each number is counted AT MOST once across ALL sequences. Total = O(n).",
      spaceComplexity: "O(n)",
      spaceWhy: "HashSet stores all n unique numbers.",
      weaknesses: [
        "Uses O(n) extra space for HashSet.",
        "Could optimize to O(1) space using sorting (but then O(n log n) time).",
      ],
      mistakes: [
        {
          bug: "Started counting from EVERY number",
          why: "For [1,2,3,4] you'd count 4 times! You must skip non-starts.",
        },
        {
          bug: "Forgot to check if (num - 1) exists",
          why: "This optimization prevents redundant counting.",
        },
      ],
      quiz: {
        question: "Why only count from sequence starts (where num-1 doesn't exist)?",
        options: [
          "It's faster to start from small numbers",
          "To avoid counting the same sequence multiple times",
          "Because num-1 is always smaller",
          "For random order",
        ],
        answer: 1,
      },
      pausePrompt: "Before reading: trace [1,2,3,4,100,200] by hand. When do you START counting?",
    },
  ],
  visualSummary: "Sort approach: O(n log n) time. HashSet approach: O(n) time by only counting from sequence starts.",
  fixTheCode: {
    brokenCode: `int longestConsecutive(int[] nums) {
    Set<Integer> numSet = new HashSet<>();
    for (int num : nums) {
        numSet.add(num);
    }

    int maxLength = 0;
    for (int num : nums) {
        // BUG: No check for sequence start!
        int currentNum = num;
        int currentLength = 1;

        while (numSet.contains(currentNum + 1)) {
            currentNum++;
            currentLength++;
        }

        maxLength = Math.max(maxLength, currentLength);
    }

    return maxLength;
}`,
    bugs: [
      "Missing if (!numSet.contains(num - 1)) check.",
      "This counts EVERY sequence multiple times. For [1,2,3] you count it 3 times!",
    ],
    fixedCode: `int longestConsecutive(int[] nums) {
    Set<Integer> numSet = new HashSet<>();
    for (int num : nums) {
        numSet.add(num);
    }

    int maxLength = 0;
    for (int num : nums) {
        // FIX: Only count from sequence starts!
        if (!numSet.contains(num - 1)) {
            int currentNum = num;
            int currentLength = 1;

            while (numSet.contains(currentNum + 1)) {
                currentNum++;
                currentLength++;
            }

            maxLength = Math.max(maxLength, currentLength);
        }
    }

    return maxLength;
}`,
    debugSteps: [
      "Test [1,2,3]: Broken counts 3x (from 1, from 2, from 3)",
      "Test [1,2,3]: Fixed counts 1x (only from 1, skips 2 and 3)",
      "The if-check prevents redundant work — this is why it's O(n)!",
    ],
  },
  timedMinutes: 20,
  timedPrompt: "Code the HashSet solution in 20 minutes. Explain why we only count from sequence starts.",
  masteryQuiz: [
    {
      category: "concept",
      question: "When do we START counting a sequence?",
      options: [
        "From every number",
        "From the first number in the array",
        "Only when num-1 doesn't exist in the set",
        "From the smallest number",
      ],
      answer: 2,
    },
    {
      category: "technique",
      question: "Why use HashSet.contains() instead of array lookup?",
      options: [
        "Array lookup doesn't exist",
        "HashSet.contains() is O(1) average, array would be O(n)",
        "Sets are always faster",
        "To make the code cleaner",
      ],
      answer: 1,
    },
    {
      category: "complexity",
      question: "How is this O(n) despite nested while loop?",
      options: [
        "The while loop is fast",
        "Each number is processed AT MOST once across all sequences",
        "O(n) is amortized average",
        "HashSet makes it O(1)",
      ],
      answer: 1,
    },
  ],
  takeaways: [
    "HashSet enables O(1) 'does this number exist?' checks.",
    "Greedy optimization: only count from sequence starts (num-1 missing).",
    "Avoids redundant work: each sequence counted once, not multiple times.",
    "Total time is O(n) because each number contributes once to the length counting, though loop structure looks nested.",
  ],
  relatedPatterns: [
    "Valid Anagram (HashSet/HashMap usage)",
    "Contains Duplicate (HashSet for existence checking)",
  ],
};
