import type { GrindProblemContent } from "../types";

export const dailyTemperaturesGrind: GrindProblemContent = {
  slug: "daily-temperatures",
  pattern: "Monotonic Stack",
  dataStructures: ["Stack", "Monotonic Decreasing Stack"],
  depth: "full",
  realWorldAnalogy: "Tracking temps day by day. For each day, find next warmer day. Use stack storing day indices in decreasing temp order. When warmer comes, pop colder days (found their answer).",
  analogy: "For each day, return days until next warmer temperature.",
  intuition: "Monotonic stack of indices in decreasing temp order. Pop when warmer found. Push current.",
  whyTricky: ["Brute: scan forward O(n²). Stack: O(n) single pass."],
  hiddenClues: ["Stack stores indices in decreasing temp order.", "When warmer found, pop and record distance."],
  constraints: ["1 ≤ temperatures.length ≤ 10^5", "30 ≤ temperatures[i] ≤ 100"],
  examples: [
    {
      input: "temperatures = [73,74,75,71,69,72,76,73]",
      output: "[1,1,4,2,1,1,0,0]",
      explanation: "Day 0: next warm day 1 (dist=1). Day 2: next warm day 6 (dist=4).",
    },
  ],
  edgeCases: ["Last has no warmer → 0", "Strictly increasing → each finds next"],
  interviewerFocus: ["Why monotonic stack?", "How track distance?", "Why pop while?"],
  whyBruteFirst: "Brute: O(n²) forward scan. Stack: O(n).",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — Linear Scan",
      intuition: "For each day, scan right until warmer.",
      whyBeginners: "Simple: look ahead.",
      theory: "O(n²).",
      logicSteps: ["For each day i: scan j=i+1 until temps[j] > temps[i]"],
      code: `int[] dailyTemperatures(int[] temperatures) {
    int[] result = new int[temperatures.length];
    for (int i = 0; i < temperatures.length; i++) {
        for (int j = i + 1; j < temperatures.length; j++) {
            if (temperatures[j] > temperatures[i]) {
                result[i] = j - i;
                break;
            }
        }
    }
    return result;
}`,
      codeAnnotations: [
        {
          line: "if (temperatures[j] > temperatures[i])",
          why: "Find first warmer.",
        },
      ],
      dryRun: [
        {
          label: "temperatures = [73,74,75]",
          lines: [
            "i=0: j=1 (74>73) → result[0]=1",
            "i=1: j=2 (75>74) → result[1]=1",
            "i=2: no warmer → result[2]=0",
          ],
        },
      ],
      timeComplexity: "O(n²)",
      timeWhy: "Nested loops.",
      spaceComplexity: "O(1)",
      spaceWhy: "Only result.",
      weaknesses: ["Slow."],
      mistakes: [],
      quiz: {
        question: "No warmer day?",
        options: ["Return 0", "Return -1", "Error", "Return n"],
        answer: 0,
      },
    },
    {
      level: "optimal",
      title: "Optimal — Monotonic Stack",
      intuition: "Stack: indices in decreasing temps. Pop when warmer found.",
      whyBeginners: "Track waiting colder days. When warmer comes, satisfy them.",
      theory: "O(n): each index pushed/popped once.",
      logicSteps: ["For each day:", "  Pop stack while current > stack top temp", "  Record distance", "  Push current"],
      code: `int[] dailyTemperatures(int[] temperatures) {
    int[] result = new int[temperatures.length];
    Stack<Integer> stack = new Stack<>();

    for (int i = 0; i < temperatures.length; i++) {
        while (!stack.isEmpty() && temperatures[i] > temperatures[stack.peek()]) {
            int idx = stack.pop();
            result[idx] = i - idx;
        }
        stack.push(i);
    }

    return result;
}`,
      codeAnnotations: [
        {
          line: "while (!stack.isEmpty() && temperatures[i] > temperatures[stack.peek()])",
          why: "Pop all colder days.",
        },
        {
          line: "result[idx] = i - idx",
          why: "Distance to warmer day.",
        },
      ],
      dryRun: [
        {
          label: "temperatures = [73,74,75,71]",
          lines: [
            "i=0 (73): stack=[0]",
            "i=1 (74): pop 0, result[0]=1, stack=[1]",
            "i=2 (75): pop 1, result[1]=1, stack=[2]",
            "i=3 (71): no pop, stack=[2,3]",
          ],
        },
      ],
      timeComplexity: "O(n)",
      timeWhy: "Each index pushed/popped once.",
      spaceComplexity: "O(n)",
      spaceWhy: "Stack.",
      weaknesses: [],
      mistakes: [
        {
          bug: "Single pop instead of while",
          why: "Miss multiple pops.",
        },
      ],
      quiz: {
        question: "Why pop while?",
        options: [
          "Style",
          "Warmer satisfies all colder",
          "Optimization",
          "Required",
        ],
        answer: 1,
      },
      pausePrompt: "Trace [73,74,75,71,69,72,76] manually.",
    },
  ],
  visualSummary: "Brute: O(n²). Optimal: monotonic stack O(n).",
  fixTheCode: {
    brokenCode: `int[] dailyTemperatures(int[] temperatures) {
    int[] result = new int[temperatures.length];
    Stack<Integer> stack = new Stack<>();
    for (int i = 0; i < temperatures.length; i++) {
        if (!stack.isEmpty() && temperatures[i] > temperatures[stack.peek()]) {
            result[stack.pop()] = i - stack.peek();  // BUG: Wrong index!
        }
        stack.push(i);
    }
    return result;
}`,
    bugs: ["Only one pop. Uses stack.peek() after pop (wrong index)."],
    fixedCode: `int[] dailyTemperatures(int[] temperatures) {
    int[] result = new int[temperatures.length];
    Stack<Integer> stack = new Stack<>();
    for (int i = 0; i < temperatures.length; i++) {
        while (!stack.isEmpty() && temperatures[i] > temperatures[stack.peek()]) {
            int idx = stack.pop();
            result[idx] = i - idx;  // FIX: Correct calculation
        }
        stack.push(i);
    }
    return result;
}`,
    debugSteps: [
      "Broken: wrong calculations",
      "Fixed: correct distance",
    ],
  },
  timedMinutes: 20,
  timedPrompt: "Code monotonic stack in 20 minutes.",
  masteryQuiz: [
    {
      category: "concept",
      question: "Stack stores?",
      options: [
        "Temps",
        "Indices in decreasing temp order",
        "Dists",
        "Days",
      ],
      answer: 1,
    },
  ],
  takeaways: [
    "Monotonic stack: indices decreasing by temp.",
    "Warmer pops all colder waiting.",
    "O(n) time.",
  ],
  relatedPatterns: [
    "Largest Rectangle in Histogram (monotonic stack)",
  ],
};
