import type { GrindProblemContent } from "../types";

export const minStackGrind: GrindProblemContent = {
  slug: "min-stack",
  pattern: "Stack Design",
  dataStructures: ["Stack", "Dual Stack"],
  depth: "full",
  realWorldAnalogy:
    "You're managing a warehouse shelf. You need to track: current top item, and the minimum-priced item seen so far. Use two stacks: one for all items, one for minimums. Every time you push a new item, also push the current minimum to the min stack. When you pop, pop from both. GetMin reads top of min stack.",
  analogy:
    "Design a stack that supports push, pop, top, and getMin in O(1) time.",
  intuition:
    "Two stacks: one for values, one for running minimums. Push: add to both. Pop: remove from both. GetMin: top of min stack.",
  whyTricky: [
    "getMin must be O(1), not O(n) scanning.",
    "Two stacks track values and mins in parallel.",
    "Duplicates complicate: must handle repeated mins.",
  ],
  hiddenClues: [
    "When pushing value v: push v to main stack, and min(v, current_min) to min stack.",
    "When popping: pop from both stacks.",
    "getMin returns top of min stack.",
  ],
  constraints: [
    "Operations: push, pop, top, getMin",
    "All values are 32-bit integers",
  ],
  examples: [
    {
      input: '["MinStack","push","push","push","getMin","pop","top","getMin"]',
      output: "[null,null,null,null,-3,null,0,-2]",
      explanation: "Push -2, 0, -3 (min=-3), pop -3, top is 0, min is -2.",
    },
  ],
  edgeCases: [
    "Push same minimum multiple times → must track duplicates",
    "Push larger value when smaller is min → still need to track",
  ],
  interviewerFocus: [
    "How do you achieve O(1) getMin?",
    "Why two stacks?",
    "What if same min pushed multiple times?",
  ],
  whyBruteFirst:
    "Brute force: getMin scans all = O(n). Optimal: two stacks = O(1).",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — Single Stack + Scan",
      intuition:
        "Store values in one stack. On getMin, iterate through stack to find minimum.",
      whyBeginners: "Simple: just store values. When asked for min, scan them.",
      theory: "Push/pop O(1). getMin O(n).",
      logicSteps: [
        "One stack for values",
        "getMin: iterate through stack, find min",
      ],
      code: `class MinStack {
    private Stack<Integer> stack;

    MinStack() {
        stack = new Stack<>();
    }

    void push(int val) {
        stack.push(val);
    }

    void pop() {
        stack.pop();
    }

    int top() {
        return stack.peek();
    }

    int getMin() {
        int min = Integer.MAX_VALUE;
        for (int val : stack) {
            min = Math.min(min, val);
        }
        return min;
    }
}`,
      codeAnnotations: [
        {
          line: "for (int val : stack) min = Math.min(min, val)",
          why: "Scan entire stack for minimum.",
        },
      ],
      dryRun: [
        {
          label: "push(-2), push(0), push(-3), getMin()",
          lines: [
            "stack = [-2, 0, -3]",
            "getMin: scan → min = -3 ✓",
            "pop → stack = [-2, 0]",
            "getMin: scan → min = -2 ✓",
          ],
        },
      ],
      timeComplexity: "O(1) push/pop, O(n) getMin",
      timeWhy: "getMin scans all elements.",
      spaceComplexity: "O(n)",
      spaceWhy: "Single stack of n elements.",
      weaknesses: ["getMin is slow. Interview wants O(1)."],
      mistakes: [
        {
          bug: "Didn't initialize min to MAX_VALUE",
          why: "Would miss first element.",
        },
      ],
      quiz: {
        question: "getMin complexity?",
        options: [
          "O(1)",
          "O(log n)",
          "O(n)",
          "O(n²)",
        ],
        answer: 2,
      },
    },
    {
      level: "optimal",
      title: "Optimal — Dual Stack",
      intuition:
        "Two stacks in parallel: values and mins. On push: push to values, push min(val, current_min) to mins. On pop: pop from both.",
      whyBeginners:
        "Keep a 'parallel stack' of minimums. Every time you add a value, also record what the minimum is at that point.",
      theory:
        "Two stacks. Push: O(1). Pop: O(1). getMin: O(1) (top of min stack).",
      logicSteps: [
        "Push: add to values stack, add min(val, top of min stack) to min stack",
        "Pop: pop from both stacks",
        "getMin: return top of min stack",
      ],
      code: `class MinStack {
    private Stack<Integer> stack;
    private Stack<Integer> minStack;

    MinStack() {
        stack = new Stack<>();
        minStack = new Stack<>();
    }

    void push(int val) {
        stack.push(val);
        // Push current minimum (or val if first)
        minStack.push(Math.min(val, minStack.isEmpty() ? val : minStack.peek()));
    }

    void pop() {
        stack.pop();
        minStack.pop();
    }

    int top() {
        return stack.peek();
    }

    int getMin() {
        return minStack.peek();
    }
}`,
      codeAnnotations: [
        {
          line: "minStack.push(Math.min(val, minStack.isEmpty() ? val : minStack.peek()))",
          why: "Push minimum: either val or previous min.",
        },
        {
          line: "getMin() { return minStack.peek(); }",
          why: "Top of min stack is current minimum. O(1)!",
        },
      ],
      dryRun: [
        {
          label: "push(-2), push(0), push(-3), getMin(), pop(), top(), getMin()",
          lines: [
            "push(-2): stack=[-2], minStack=[-2]",
            "push(0): stack=[-2,0], minStack=[-2,min(0,-2)=-2]",
            "push(-3): stack=[-2,0,-3], minStack=[-2,-2,min(-3,-2)=-3]",
            "getMin(): return minStack.peek() = -3 ✓",
            "pop(): stack=[-2,0], minStack=[-2,-2]",
            "top(): return -2? NO, top is 0",
            "Actually top(): stack.peek() = 0 ✓",
            "getMin(): return minStack.peek() = -2 ✓",
          ],
        },
      ],
      timeComplexity: "O(1) for all operations",
      timeWhy: "Push/pop/top/getMin all single stack operations.",
      spaceComplexity: "O(n)",
      spaceWhy: "Two stacks of n elements.",
      weaknesses: [
        "Uses more space than brute force (two stacks vs one).",
        "But interview wants O(1) operations.",
      ],
      mistakes: [
        {
          bug: "Didn't handle empty minStack on first push",
          why: "Need to check isEmpty() or ternary operator.",
        },
        {
          bug: "Forgot to pop from minStack",
          why: "Then min stack and value stack get out of sync.",
        },
      ],
      quiz: {
        question: "What to push to minStack?",
        options: [
          "Always the new val",
          "min(val, previous_min)",
          "Always minimum seen globally",
          "Random value",
        ],
        answer: 1,
      },
      pausePrompt: "Manually trace push(5), push(2), push(3), getMin(). What are both stacks?",
    },
  ],
  visualSummary:
    "Brute force: single stack O(n) getMin. Optimal: dual stacks O(1) getMin.",
  fixTheCode: {
    brokenCode: `class MinStack {
    private Stack<Integer> stack;
    private Stack<Integer> minStack;

    MinStack() {
        stack = new Stack<>();
        minStack = new Stack<>();
    }

    void push(int val) {
        stack.push(val);
        minStack.push(val);  // BUG: Push val, not min!
    }

    void pop() {
        stack.pop();
        // BUG: Didn't pop from minStack!
    }

    int getMin() {
        return minStack.peek();
    }
}`,
    bugs: [
      "Pushes val to minStack, not min(val, previous_min).",
      "Doesn't pop from minStack.",
      "After operations, minStack and stack get out of sync.",
    ],
    fixedCode: `class MinStack {
    private Stack<Integer> stack;
    private Stack<Integer> minStack;

    MinStack() {
        stack = new Stack<>();
        minStack = new Stack<>();
    }

    void push(int val) {
        stack.push(val);
        // FIX: Push minimum, not just val
        minStack.push(Math.min(val, minStack.isEmpty() ? val : minStack.peek()));
    }

    void pop() {
        stack.pop();
        // FIX: Also pop from minStack to keep in sync
        minStack.pop();
    }

    int getMin() {
        return minStack.peek();
    }
}`,
    debugSteps: [
      "Broken: push(5), push(2) → minStack=[5,2] (wrong, should be [5,2]... actually this would be [5,2] which happens to be correct for this case)",
      "But push(5), push(3), push(2) → minStack=[5,3,2], should be [5,3,2]... wait",
      "Actually broken: push(-2), push(0), push(-3) → minStack=[-2,0,-3], should be [-2,-2,-3]",
      "Then pop() only removes from stack, not minStack → out of sync",
      "Fixed: maintains both stacks correctly",
    ],
  },
  timedMinutes: 20,
  timedPrompt: "Code the dual stack solution in 20 minutes. Keep stacks in sync.",
  masteryQuiz: [
    {
      category: "concept",
      question: "Why two stacks?",
      options: [
        "Requirement",
        "Values stack vs mins stack track in parallel",
        "Performance",
        "Memory",
      ],
      answer: 1,
    },
    {
      category: "technique",
      question: "What push to minStack?",
      options: [
        "val",
        "min(val, prev_min)",
        "Index",
        "Size",
      ],
      answer: 1,
    },
    {
      category: "sync",
      question: "Must pop from both stacks?",
      options: [
        "No, only main stack",
        "Yes, to keep in sync",
        "Depends",
        "Never",
      ],
      answer: 1,
    },
  ],
  takeaways: [
    "Dual stack: values and minimums in parallel.",
    "Push: add to both. Pop: remove from both.",
    "getMin is O(1) via minStack top.",
    "Stacks must stay synchronized.",
  ],
  relatedPatterns: [
    "Valid Parentheses (basic stack)",
    "Evaluate Reverse Polish Notation (stack operations)",
  ],
};
