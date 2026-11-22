import type { GrindProblemContent } from "../types";

export const containerWithMostWaterGrind: GrindProblemContent = {
  slug: "container-with-most-water",
  pattern: "Two Pointers",
  dataStructures: ["Two Pointers", "Greedy"],
  depth: "full",
  realWorldAnalogy:
    "You're building a water tank with two vertical walls. Wall heights are given. Water level is limited by the shorter wall. You want to maximize the water volume = height × width. Start with widest possible container (ends). If left wall is shorter, it's the bottleneck—try a taller wall by moving left inward. If right wall is shorter, move right inward. You shrink width but hope to gain more height.",
  analogy:
    "Given an array where each element is the height of a vertical line, find two lines that form a container holding the most water.",
  intuition:
    "Area = width × min(height[left], height[right]). Start at widest (ends). Move the shorter wall inward, hoping to find a taller wall. Shrinking width requires compensating taller height.",
  whyTricky: [
    "Brute force: check all pairs = O(n²).",
    "Key insight: greedy—if shorter wall is the limit, moving the taller wall inward won't help.",
    "Only moving the shorter wall inward might give us a taller wall to compensate.",
    "Greedy choice is optimal here.",
  ],
  hiddenClues: [
    "Area = (right - left) × min(height[left], height[right]).",
    "Shorter wall is always the limit.",
    "If left wall shorter: left++ (seek taller).",
    "If right wall shorter: right-- (seek taller).",
    "Track max area seen so far.",
  ],
  constraints: [
    "2 ≤ height.length ≤ 10^5",
    "0 ≤ height[i] ≤ 10^4",
  ],
  examples: [
    {
      input: "height = [1,8,6,2,5,4,8,3,7]",
      output: "49",
      explanation: "Lines at index 1 (height 8) and index 8 (height 7). Area = 7 × 7 = 49.",
    },
    {
      input: "height = [1,1]",
      output: "1",
      explanation: "Only two lines. Area = 1 × 1 = 1.",
    },
  ],
  edgeCases: [
    "All heights same → area = (n-1) × height",
    "Very tall first wall → might find area with short second wall",
    "Array of length 2 → only one possible container",
  ],
  interviewerFocus: [
    "Walk me through why the greedy approach works.",
    "Why do we move the shorter wall?",
    "Can we miss the optimal container?",
    "Why is two pointers O(n)?",
  ],
  whyBruteFirst:
    "Brute force: nested loops checking all pairs = O(n²). But greedy two pointers: start at extremes, move inward by shrinking width but seeking greater height = O(n).",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — All Pairs",
      intuition: "Check every pair of lines and calculate area. Track maximum.",
      whyBeginners:
        "Straightforward: try all combinations of two lines and pick the pair with max area.",
      theory:
        "Nested loops: outer picks left line, inner picks right line. Calculate area each time.",
      logicSteps: [
        "For each index i (left line):",
        "  For each index j (j > i, right line):",
        "    Calculate area = (j - i) × min(height[i], height[j])",
        "    Track max area",
      ],
      code: `int maxArea(int[] height) {
    int maxArea = 0;

    // Try all pairs
    for (int i = 0; i < height.length; i++) {
        for (int j = i + 1; j < height.length; j++) {
            int width = j - i;
            int h = Math.min(height[i], height[j]);
            int area = width * h;
            maxArea = Math.max(maxArea, area);
        }
    }

    return maxArea;
}`,
      codeAnnotations: [
        {
          line: "int width = j - i",
          why: "Distance between two lines.",
        },
        {
          line: "int h = Math.min(height[i], height[j])",
          why: "Water level is limited by shorter wall.",
        },
        {
          line: "int area = width * h",
          why: "Area = width × height.",
        },
      ],
      dryRun: [
        {
          label: "height = [1,8,6,2,5,4,8,3,7]",
          lines: [
            "i=0, j=1: area = 1 × min(1,8) = 1 × 1 = 1",
            "i=0, j=2: area = 2 × min(1,6) = 2 × 1 = 2",
            "...",
            "i=1, j=8: area = 7 × min(8,7) = 7 × 7 = 49 ← MAX",
            "i=2, j=8: area = 6 × min(6,7) = 6 × 6 = 36",
            "...",
            "maxArea = 49",
          ],
        },
      ],
      timeComplexity: "O(n²)",
      timeWhy: "Nested loops: n × n pairs checked.",
      spaceComplexity: "O(1)",
      spaceWhy: "Only tracking max and indices.",
      weaknesses: [
        "Slow for large n (10^5 means 10 billion comparisons).",
        "Doesn't leverage any greedy insight.",
      ],
      mistakes: [
        {
          bug: "Forgot Math.min for height",
          why: "Water level is limited by shorter wall, not taller.",
        },
      ],
      quiz: {
        question: "Water level is determined by which wall?",
        options: [
          "Taller wall",
          "Shorter wall (bottleneck)",
          "Average",
          "Sum",
        ],
        answer: 1,
      },
    },
    {
      level: "optimal",
      title: "Optimal — Two Pointers Greedy",
      intuition:
        "Start at extremes (widest). Move inward by shrinking the shorter wall. Greedy: only the shorter wall can increase area, so move it.",
      whyBeginners:
        "Think of it like squeezing: start wide, then squeeze from the side that's limiting us (shorter wall). Hope the new wall is taller.",
      theory:
        "Two pointers: left at start, right at end. Area = (right-left) × min(height[left], height[right]). If left wall shorter, left++. Else right--. One pass.",
      logicSteps: [
        "Step 1: left=0, right=n-1, maxArea=0",
        "Step 2: While left < right:",
        "  Calculate area",
        "  Track max area",
        "  If height[left] < height[right]: left++",
        "  Else: right--",
      ],
      code: `int maxArea(int[] height) {
    int left = 0, right = height.length - 1;
    int maxArea = 0;

    while (left < right) {
        // Calculate area with current width
        int width = right - left;
        int h = Math.min(height[left], height[right]);
        int area = width * h;
        maxArea = Math.max(maxArea, area);

        // Move the shorter wall inward
        // (only it can increase area by finding taller wall)
        if (height[left] < height[right]) {
            left++;
        } else {
            right--;
        }
    }

    return maxArea;
}`,
      codeAnnotations: [
        {
          line: "int left = 0, right = height.length - 1",
          why: "Start at extremes for maximum width.",
        },
        {
          line: "if (height[left] < height[right]) left++",
          why: "Left wall is the limit. Move it to find potentially taller wall.",
        },
        {
          line: "else right--",
          why: "Right wall is the limit (or equal). Move it to find potentially taller wall.",
        },
      ],
      dryRun: [
        {
          label: "height = [1,8,6,2,5,4,8,3,7]",
          lines: [
            "left=0 (1), right=8 (7)",
            "width=8, h=min(1,7)=1, area=8×1=8",
            "height[0]=1 < height[8]=7 → left++",
            "",
            "left=1 (8), right=8 (7)",
            "width=7, h=min(8,7)=7, area=7×7=49 ← MAX",
            "height[1]=8 > height[8]=7 → right--",
            "",
            "left=1 (8), right=7 (3)",
            "width=6, h=min(8,3)=3, area=6×3=18",
            "height[1]=8 > height[7]=3 → right--",
            "",
            "left=1 (8), right=6 (8)",
            "width=5, h=min(8,8)=8, area=5×8=40",
            "height[1]=8 == height[6]=8 → right--",
            "",
            "left=1, right=5, continue...",
            "maxArea = 49",
          ],
        },
      ],
      timeComplexity: "O(n)",
      timeWhy: "Two pointers traverse array once. Each move is O(1).",
      spaceComplexity: "O(1)",
      spaceWhy: "Only a few variables.",
      weaknesses: [
        "Requires understanding of greedy correctness.",
        "Why don't we miss optimal?",
      ],
      mistakes: [
        {
          bug: "Moved pointer in wrong direction",
          why: "If shorter wall is left, must move left, not right.",
        },
        {
          bug: "Didn't track max area",
          why: "Must compare at each step, not just at end.",
        },
      ],
      quiz: {
        question: "Why move the shorter wall, not taller?",
        options: [
          "It's faster",
          "Moving taller wall shrinks width; shorter wall can't grow enough to compensate",
          "Problem says so",
          "Random choice",
        ],
        answer: 1,
      },
      pausePrompt: "Manually trace [2,3,4,5,18,17,6], what's the max area?",
    },
  ],
  visualSummary:
    "Brute force: all pairs O(n²). Optimal: greedy two pointers O(n) by moving shorter wall inward.",
  fixTheCode: {
    brokenCode: `int maxArea(int[] height) {
    int left = 0, right = height.length - 1;
    int maxArea = 0;

    while (left < right) {
        int width = right - left;
        int h = Math.min(height[left], height[right]);
        int area = width * h;
        // BUG: Didn't track max!
        left++;
        right--;
    }

    return maxArea;
}`,
    bugs: [
      "Didn't track maxArea.",
      "Moved both pointers every iteration (not greedy).",
      "Always returns 0 (no max calculation).",
    ],
    fixedCode: `int maxArea(int[] height) {
    int left = 0, right = height.length - 1;
    int maxArea = 0;

    while (left < right) {
        int width = right - left;
        int h = Math.min(height[left], height[right]);
        int area = width * h;
        maxArea = Math.max(maxArea, area);  // FIX: Track max

        // FIX: Move only the shorter wall
        if (height[left] < height[right]) {
            left++;
        } else {
            right--;
        }
    }

    return maxArea;
}`,
    debugSteps: [
      "Broken: always returns 0",
      "Fixed: correctly tracks max area and moves smartly",
    ],
  },
  timedMinutes: 20,
  timedPrompt: "Code the two-pointer solution in 20 minutes. Explain why we move the shorter wall.",
  masteryQuiz: [
    {
      category: "concept",
      question: "Water level is determined by?",
      options: [
        "Taller wall",
        "Shorter wall (the bottleneck)",
        "Average of two",
        "Wider container",
      ],
      answer: 1,
    },
    {
      category: "technique",
      question: "Which wall should we move if left is shorter?",
      options: [
        "Right wall (move the taller one)",
        "Left wall (move the shorter one)",
        "Both pointers",
        "Neither",
      ],
      answer: 1,
    },
    {
      category: "greedy",
      question: "Why is moving the shorter wall optimal?",
      options: [
        "It's faster",
        "Moving taller wall shrinks width; shorter wall can't grow enough",
        "Problem requires it",
        "Random heuristic",
      ],
      answer: 1,
    },
  ],
  takeaways: [
    "Area = width × min(height[left], height[right]).",
    "Start at extremes (widest possible).",
    "Move shorter wall inward (greedy: it's the bottleneck).",
    "Track max area at each step.",
  ],
  relatedPatterns: [
    "Two Sum II (two pointers on sorted data)",
    "Trapping Rain Water (height-based logic)",
  ],
};
