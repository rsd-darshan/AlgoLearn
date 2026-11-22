import type { GrindProblemContent } from "../types";

export const trappingRainWaterGrind: GrindProblemContent = {
  slug: "trapping-rain-water",
  pattern: "Two Pointers / Dynamic Programming",
  dataStructures: ["Two Pointers", "Prefix/Suffix Max"],
  depth: "full",
  realWorldAnalogy:
    "Imagine a hill landscape with valleys and peaks. After rain, water pools in the valleys. To calculate trapped water at each point: it's limited by the shortest wall on either side that would hold it in. Water level = min(max_left_height, max_right_height). Amount trapped = water_level - ground_height.",
  analogy:
    "Given an array of heights (elevation map), calculate how much water is trapped after raining between the boundaries.",
  intuition:
    "For each position, water trapped = min(max_height_to_left, max_height_to_right) - height[i]. Two pointers: start at extremes, shrink from the side with smaller max height.",
  whyTricky: [
    "Brute force: for each position, find max left and max right = O(n²).",
    "Key insight: precompute max heights left and right of each position.",
    "Two pointers approach: track running max from both sides, shrink inward.",
    "Non-intuitive: need to think about what limits the water level.",
  ],
  hiddenClues: [
    "Water at position i = min(left_max, right_max) - height[i].",
    "left_max = max height from 0 to i.",
    "right_max = max height from i to n-1.",
    "Two pointers: shrink from side with smaller max.",
  ],
  constraints: [
    "n ≤ 2 × 10^4",
    "0 ≤ height[i] ≤ 10^5",
  ],
  examples: [
    {
      input: "height = [0,1,0,2,1,0,1,3,2,1,2,1]",
      output: "6",
      explanation:
        "After raining, water fills between peaks. Total = 6 units (visual: bars show peaks and valleys).",
    },
    {
      input: "height = [4,2,0,3,2,5]",
      output: "9",
      explanation: "Water trapped between peaks.",
    },
  ],
  edgeCases: [
    "Monotonic increasing → 0 (no water trapped)",
    "Monotonic decreasing → 0 (water runs off)",
    "Single peak then valley → water fills valley",
  ],
  interviewerFocus: [
    "How do you calculate water at each position?",
    "Why precompute left/right max?",
    "Explain the two-pointer approach.",
    "Can you do this with O(n) time and O(1) space (two pointers)?",
  ],
  whyBruteFirst:
    "Brute force: for each position, scan left to find max, scan right to find max = O(n²). Optimal: precompute arrays O(n) space, or use two pointers O(1) space.",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — For Each Position",
      intuition:
        "For each position, find the max height to its left and right. Water trapped = min(left_max, right_max) - height[i].",
      whyBeginners:
        "Direct translation of the formula: for each bar, look left for tallest bar, look right for tallest bar, calculate trapped water.",
      theory:
        "O(n²): for each of n positions, scan left (n) and right (n) to find max.",
      logicSteps: [
        "For each position i:",
        "  Scan left [0..i] to find max height",
        "  Scan right [i..n-1] to find max height",
        "  Water trapped = min(left_max, right_max) - height[i]",
        "  Add to total",
      ],
      code: `int trap(int[] height) {
    int total = 0;

    // For each position
    for (int i = 0; i < height.length; i++) {
        // Find max to the left
        int left_max = 0;
        for (int j = 0; j <= i; j++) {
            left_max = Math.max(left_max, height[j]);
        }

        // Find max to the right
        int right_max = 0;
        for (int j = i; j < height.length; j++) {
            right_max = Math.max(right_max, height[j]);
        }

        // Water at this position
        int water = Math.min(left_max, right_max) - height[i];
        total += water;
    }

    return total;
}`,
      codeAnnotations: [
        {
          line: "int left_max = 0; for (int j = 0; j <= i; j++)",
          why: "Scan left from start to current position.",
        },
        {
          line: "int right_max = 0; for (int j = i; j < height.length; j++)",
          why: "Scan right from current position to end.",
        },
        {
          line: "int water = Math.min(left_max, right_max) - height[i]",
          why: "Water level minus ground height.",
        },
      ],
      dryRun: [
        {
          label: "height = [0,1,0,2,1,0,1,3,2,1,2,1]",
          lines: [
            "i=0: left_max=0, right_max=3, water=min(0,3)-0=0",
            "i=1: left_max=1, right_max=3, water=min(1,3)-1=0",
            "i=2: left_max=1, right_max=3, water=min(1,3)-0=1",
            "i=3: left_max=2, right_max=3, water=min(2,3)-2=0",
            "i=4: left_max=2, right_max=3, water=min(2,3)-1=1",
            "i=5: left_max=2, right_max=3, water=min(2,3)-0=2",
            "i=6: left_max=2, right_max=3, water=min(2,3)-1=1",
            "i=7: left_max=3, right_max=3, water=min(3,3)-3=0",
            "i=8: left_max=3, right_max=2, water=min(3,2)-2=0",
            "i=9: left_max=3, right_max=2, water=min(3,2)-1=1",
            "i=10: left_max=3, right_max=2, water=min(3,2)-2=0",
            "i=11: left_max=3, right_max=1, water=min(3,1)-1=0",
            "total = 0+0+1+0+1+2+1+0+0+1+0+0 = 6 ✓",
          ],
        },
      ],
      timeComplexity: "O(n²)",
      timeWhy: "For each position (n), scan left and right (n each).",
      spaceComplexity: "O(1)",
      spaceWhy: "Only a few variables.",
      weaknesses: [
        "Very slow for large n.",
        "Recalculates max repeatedly.",
      ],
      mistakes: [
        {
          bug: "Used height[i] instead of min(left_max, right_max)",
          why: "Water level isn't the ground; it's held by walls.",
        },
      ],
      quiz: {
        question: "Water at position i is trapped by?",
        options: [
          "Height at i",
          "Max height to the right",
          "Min of (max left, max right) minus height[i]",
          "Average heights",
        ],
        answer: 2,
      },
    },
    {
      level: "optimal",
      title: "Optimal — Two Pointers with Running Max",
      intuition:
        "Track running max from both sides. Shrink from the side with smaller max. Water trapped = min(left_max, right_max) - height[i].",
      whyBeginners:
        "Don't store two arrays. Just remember the max as you move pointers inward. Move from the side that's 'lower' (smaller max), because it's the bottleneck.",
      theory:
        "Two pointers: left and right move inward. Track left_max and right_max as you go. If left_max < right_max, process left (left side is bottleneck). Else process right.",
      logicSteps: [
        "Step 1: left=0, right=n-1, left_max=0, right_max=0, total=0",
        "Step 2: While left < right:",
        "  If height[left] < height[right]:",
        "    Update left_max = max(left_max, height[left])",
        "    Water at left = left_max - height[left]",
        "    left++",
        "  Else:",
        "    Update right_max = max(right_max, height[right])",
        "    Water at right = right_max - height[right]",
        "    right--",
      ],
      code: `int trap(int[] height) {
    int left = 0, right = height.length - 1;
    int left_max = 0, right_max = 0;
    int total = 0;

    while (left < right) {
        if (height[left] < height[right]) {
            // Left side is lower: it's the bottleneck
            if (height[left] >= left_max) {
                left_max = height[left];  // Update max
            } else {
                total += left_max - height[left];  // Water trapped
            }
            left++;
        } else {
            // Right side is lower (or equal)
            if (height[right] >= right_max) {
                right_max = height[right];  // Update max
            } else {
                total += right_max - height[right];  // Water trapped
            }
            right--;
        }
    }

    return total;
}`,
      codeAnnotations: [
        {
          line: "if (height[left] < height[right])",
          why: "Left side has smaller max: it's the limiting factor. Process left.",
        },
        {
          line: "if (height[left] >= left_max)",
          why: "Current bar is tall: update max. No water trapped here.",
        },
        {
          line: "total += left_max - height[left]",
          why: "Water trapped = max seen so far minus current height.",
        },
      ],
      dryRun: [
        {
          label: "height = [0,1,0,2,1,0,1,3,2,1,2,1]",
          lines: [
            "left=0, right=11, left_max=0, right_max=0",
            "",
            "height[0]=0 < height[11]=1 → left side",
            "  0 >= 0? YES → left_max=0, left++",
            "",
            "left=1, right=11",
            "height[1]=1 < height[11]=1? NO, equal → right side",
            "  1 >= 0? YES → right_max=1, right--",
            "",
            "left=1, right=10",
            "height[1]=1 < height[10]=2 → left side",
            "  1 >= 0? YES → left_max=1, left++",
            "",
            "left=2, right=10",
            "height[2]=0 < height[10]=2 → left side",
            "  0 >= 1? NO → total += 1-0=1, left++",
            "",
            "left=3, right=10",
            "height[3]=2 < height[10]=2? NO → right side",
            "  2 >= 1? YES → right_max=2, right--",
            "",
            "left=3, right=9",
            "height[3]=2 < height[9]=1? NO → right side",
            "  1 >= 2? NO → total += 2-1=1, right--",
            "",
            "... continue ...",
            "total = 6 ✓",
          ],
        },
      ],
      timeComplexity: "O(n)",
      timeWhy: "Two pointers traverse array once. Each operation is O(1).",
      spaceComplexity: "O(1)",
      spaceWhy: "Only a few variables. No extra arrays.",
      weaknesses: [
        "Logic is tricky: need to understand why we compare pointers.",
        "Why process the smaller side?",
      ],
      mistakes: [
        {
          bug: "Didn't track left_max or right_max",
          why: "Need running max from both sides.",
        },
        {
          bug: "Wrong comparison: used height[left] > height[right]",
          why: "Should compare to decide which side is bottleneck.",
        },
      ],
      quiz: {
        question: "Why process the side with smaller height value?",
        options: [
          "It's faster",
          "That side's max is bottleneck; we know water level is bounded",
          "Left is always processed first",
          "Random choice",
        ],
        answer: 1,
      },
      pausePrompt: "Trace [2,0,2] by hand. Where does water trap?",
    },
  ],
  visualSummary:
    "Brute force: for each position, scan both sides O(n²). Optimal: two pointers with running max O(n) time, O(1) space.",
  fixTheCode: {
    brokenCode: `int trap(int[] height) {
    int left = 0, right = height.length - 1;
    int left_max = 0, right_max = 0;
    int total = 0;

    while (left < right) {
        // BUG: Always process left
        if (height[left] >= left_max) {
            left_max = height[left];
        } else {
            total += left_max - height[left];
        }
        left++;
        right--;  // BUG: Both move every iteration
    }

    return total;
}`,
    bugs: [
      "Doesn't use the two-pointer logic correctly.",
      "Moves both pointers every iteration.",
      "Doesn't consider right_max.",
      "Misses water trapped on the right side.",
    ],
    fixedCode: `int trap(int[] height) {
    int left = 0, right = height.length - 1;
    int left_max = 0, right_max = 0;
    int total = 0;

    while (left < right) {
        // FIX: Decide which side is bottleneck
        if (height[left] < height[right]) {
            if (height[left] >= left_max) {
                left_max = height[left];
            } else {
                total += left_max - height[left];
            }
            left++;
        } else {
            if (height[right] >= right_max) {
                right_max = height[right];
            } else {
                total += right_max - height[right];
            }
            right--;
        }
    }

    return total;
}`,
    debugSteps: [
      "Broken: only processes left side, misses water on right",
      "Fixed: handles both sides correctly based on which is bottleneck",
    ],
  },
  timedMinutes: 30,
  timedPrompt: "Code the two-pointer solution in 30 minutes. Explain the bottleneck logic.",
  masteryQuiz: [
    {
      category: "concept",
      question: "Why do we track left_max and right_max?",
      options: [
        "Faster sorting",
        "Running maximum from each side determines water level",
        "Memory optimization",
        "Required by problem",
      ],
      answer: 1,
    },
    {
      category: "technique",
      question: "Why process the side with smaller height?",
      options: [
        "It's always on the left",
        "That side's max is the bottleneck for water",
        "Right side doesn't matter",
        "Arbitrary choice",
      ],
      answer: 1,
    },
    {
      category: "complexity",
      question: "Space complexity of two-pointer approach?",
      options: [
        "O(n) for arrays",
        "O(log n) for recursion",
        "O(1) for only variables",
        "O(n²) for nested",
      ],
      answer: 2,
    },
  ],
  takeaways: [
    "Water at position i = min(left_max, right_max) - height[i].",
    "Two pointers: track running max from both sides.",
    "Move from the side with smaller max (bottleneck side).",
    "O(n) time, O(1) space with two pointers.",
  ],
  relatedPatterns: [
    "Container With Most Water (width × height logic)",
    "Dynamic Programming approaches for this problem",
  ],
};
