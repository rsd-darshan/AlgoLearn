import type { GrindProblemContent } from "../types";

export const largestRectangleInHistogramGrind: GrindProblemContent = {
  slug: "largest-rectangle-in-histogram",
  pattern: "Monotonic Stack",
  dataStructures: ["Stack", "Monotonic Increasing Stack"],
  depth: "full",
  realWorldAnalogy: "Building a histogram from bars of different heights. Find the largest rectangle area possible. Use a stack to track bars in increasing height order. When you hit a shorter bar, pop and calculate areas for taller bars.",
  analogy: "Given histogram heights, find the largest rectangular area under the histogram.",
  intuition: "For each bar, calculate area using it as the shortest bar. Use stack to track bars in increasing order. Pop when shorter bar found, calculate area with popped bar as height.",
  whyTricky: ["Brute: for each bar, expand left/right = O(n²).", "Stack: O(n) by tracking widths efficiently.", "Tricky: understand when to pop and how to calculate area."],
  hiddenClues: ["Stack stores indices in increasing height order.", "When shorter bar found, pop and calculate area.", "Area = height × width (from left boundary to right boundary)."],
  constraints: ["1 ≤ heights.length ≤ 10^5", "0 ≤ heights[i] ≤ 10^4"],
  examples: [
    {
      input: "heights = [2,1,5,6,2,3]",
      output: "10",
      explanation: "Rectangle of area 10 from index 2-3 with height 5: width 2 × height 5.",
    },
  ],
  edgeCases: ["Single bar → area = height", "All same height → area = height × n"],
  interviewerFocus: ["How to calculate area for each bar?", "Why monotonic stack?", "Left/right boundary tracking?"],
  whyBruteFirst: "Brute: for each bar, expand left/right = O(n²). Stack: O(n).",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — Expand Left/Right",
      intuition: "For each bar, expand left/right until shorter bar. Calculate area.",
      whyBeginners: "Simple: for each bar, see how wide a rectangle can be with that height.",
      theory: "O(n²): n bars × O(n) expand.",
      logicSteps: [
        "For each bar i:",
        "  Expand left until height < current",
        "  Expand right until height < current",
        "  Calculate area = height × width",
      ],
      code: `int largestRectangleArea(int[] heights) {
    int maxArea = 0;

    for (int i = 0; i < heights.length; i++) {
        // Expand left
        int left = i;
        while (left > 0 && heights[left - 1] >= heights[i]) {
            left--;
        }

        // Expand right
        int right = i;
        while (right < heights.length - 1 && heights[right + 1] >= heights[i]) {
            right++;
        }

        int area = heights[i] * (right - left + 1);
        maxArea = Math.max(maxArea, area);
    }

    return maxArea;
}`,
      codeAnnotations: [
        {
          line: "int left = i; while (left > 0 && heights[left - 1] >= heights[i])",
          why: "Expand left.",
        },
        {
          line: "int area = heights[i] * (right - left + 1)",
          why: "Area using this bar as height.",
        },
      ],
      dryRun: [
        {
          label: "heights = [2,1,5,6,2,3]",
          lines: [
            "i=0 (h=2): left=0, right=0 (can't expand), area=2×1=2",
            "i=1 (h=1): left=0, right=5 (h=1 expands to all), area=1×6=6",
            "i=2 (h=5): left=2, right=3 (only same heights), area=5×2=10 ← max",
            "i=3 (h=6): left=3, right=3 (can't expand), area=6×1=6",
            "i=4 (h=2): left=0, right=5, area=2×6=12? Wait...",
            "Actually i=4 (h=2): left expands to 0, right=5, area=2×6=12",
          ],
        },
      ],
      timeComplexity: "O(n²)",
      timeWhy: "For each bar, expand left/right O(n).",
      spaceComplexity: "O(1)",
      spaceWhy: "Only variables.",
      weaknesses: ["Slow for large inputs."],
      mistakes: [],
      quiz: {
        question: "For each bar, calculate?",
        options: [
          "Height only",
          "Area with bar as shortest",
          "Width only",
          "Total sum",
        ],
        answer: 1,
      },
    },
    {
      level: "optimal",
      title: "Optimal — Monotonic Stack",
      intuition: "Stack stores indices in increasing height order. Pop when shorter found, calculate area.",
      whyBeginners: "Track bars in a stack. When you find a shorter bar, calculate areas for taller ones.",
      theory: "O(n): each bar pushed/popped once. Stack calculates left/right boundaries implicitly.",
      logicSteps: [
        "For each bar:",
        "  While stack not empty and current < stack.top:",
        "    Pop and calculate area",
        "  Push current",
        "Pop remaining and calculate areas",
      ],
      code: `int largestRectangleArea(int[] heights) {
    Stack<Integer> stack = new Stack<>();
    int maxArea = 0;

    for (int i = 0; i < heights.length; i++) {
        // Pop stack while current < stack.top
        while (!stack.isEmpty() && heights[i] < heights[stack.peek()]) {
            int h_idx = stack.pop();
            int height = heights[h_idx];

            // Width: from left stack.top (or 0) to right i-1
            int width = stack.isEmpty() ? i : i - stack.peek() - 1;
            int area = height * width;
            maxArea = Math.max(maxArea, area);
        }

        stack.push(i);
    }

    // Pop remaining bars
    while (!stack.isEmpty()) {
        int h_idx = stack.pop();
        int height = heights[h_idx];
        int width = stack.isEmpty() ? heights.length : heights.length - stack.peek() - 1;
        int area = height * width;
        maxArea = Math.max(maxArea, area);
    }

    return maxArea;
}`,
      codeAnnotations: [
        {
          line: "while (!stack.isEmpty() && heights[i] < heights[stack.peek()])",
          why: "Pop taller bars.",
        },
        {
          line: "int width = stack.isEmpty() ? i : i - stack.peek() - 1",
          why: "Width from left boundary (stack.top or 0) to right boundary (i-1).",
        },
      ],
      dryRun: [
        {
          label: "heights = [2,1,5,6,2,3]",
          lines: [
            "i=0 (h=2): stack=[0]",
            "i=1 (h=1): 1<2? pop 0, width=1-(-1)=1, area=2×1=2, stack=[1]",
            "i=2 (h=5): stack=[1,2]",
            "i=3 (h=6): stack=[1,2,3]",
            "i=4 (h=2): 2<6? pop 3, width=4-2-1=1, area=6×1=6",
            "         2<5? pop 2, width=4-1-1=2, area=5×2=10 ← max",
            "         2≥1? no more pops, stack=[1,4]",
            "i=5 (h=3): stack=[1,4,5]",
            "End: pop 5, width=6-4-1=1, area=3×1=3",
            "     pop 4, width=6-1-1=4, area=2×4=8",
            "     pop 1, width=6, area=1×6=6",
            "maxArea = 10 ✓",
          ],
        },
      ],
      timeComplexity: "O(n)",
      timeWhy: "Each bar pushed/popped once.",
      spaceComplexity: "O(n)",
      spaceWhy: "Stack stores up to n indices.",
      weaknesses: ["Width calculation tricky."],
      mistakes: [
        {
          bug: "Wrong width calculation",
          why: "Width = right_boundary - left_boundary.",
        },
        {
          bug: "Forgot to pop remaining at end",
          why: "Last bars might not be popped during iteration.",
        },
      ],
      quiz: {
        question: "Width for popped bar?",
        options: [
          "i",
          "i - stack.peek() - 1 (or i if empty)",
          "stack.peek()",
          "heights[i]",
        ],
        answer: 1,
      },
      pausePrompt: "Manually trace [2,1,5,6,2,3] step by step, calculating widths.",
    },
  ],
  visualSummary: "Brute: expand left/right O(n²). Optimal: monotonic stack O(n).",
  fixTheCode: {
    brokenCode: `int largestRectangleArea(int[] heights) {
    Stack<Integer> stack = new Stack<>();
    int maxArea = 0;

    for (int i = 0; i < heights.length; i++) {
        while (!stack.isEmpty() && heights[i] < heights[stack.peek()]) {
            int h_idx = stack.pop();
            int height = heights[h_idx];
            int width = i;  // BUG: Wrong width!
            int area = height * width;
            maxArea = Math.max(maxArea, area);
        }
        stack.push(i);
    }

    // BUG: Forgot to pop remaining!

    return maxArea;
}`,
    bugs: [
      "Width calculation wrong.",
      "Didn't pop remaining bars at end.",
    ],
    fixedCode: `int largestRectangleArea(int[] heights) {
    Stack<Integer> stack = new Stack<>();
    int maxArea = 0;

    for (int i = 0; i < heights.length; i++) {
        while (!stack.isEmpty() && heights[i] < heights[stack.peek()]) {
            int h_idx = stack.pop();
            int height = heights[h_idx];
            // FIX: Width from left boundary to right boundary (i-1)
            int width = stack.isEmpty() ? i : i - stack.peek() - 1;
            int area = height * width;
            maxArea = Math.max(maxArea, area);
        }
        stack.push(i);
    }

    // FIX: Pop remaining bars
    while (!stack.isEmpty()) {
        int h_idx = stack.pop();
        int height = heights[h_idx];
        int width = stack.isEmpty() ? heights.length : heights.length - stack.peek() - 1;
        int area = height * width;
        maxArea = Math.max(maxArea, area);
    }

    return maxArea;
}`,
    debugSteps: [
      "Broken: wrong areas due to width calculation and missing final pops",
      "Fixed: correct calculation of all rectangles",
    ],
  },
  timedMinutes: 35,
  timedPrompt: "Code the monotonic stack solution in 35 minutes. Get width calculation right.",
  masteryQuiz: [
    {
      category: "concept",
      question: "Stack stores?",
      options: [
        "Heights",
        "Indices in increasing height order",
        "Areas",
        "Widths",
      ],
      answer: 1,
    },
    {
      category: "technique",
      question: "Width calculation for popped bar?",
      options: [
        "i",
        "i - left_boundary",
        "i - stack.peek() - 1 (or i if empty)",
        "Right - left",
      ],
      answer: 2,
    },
  ],
  takeaways: [
    "Monotonic stack: indices in increasing height order.",
    "Pop when shorter bar found.",
    "Width = right_boundary - left_boundary.",
    "O(n) time, O(n) space.",
  ],
  relatedPatterns: [
    "Daily Temperatures (monotonic stack pattern)",
    "Maximal Rectangle (2D variant)",
  ],
};
