import type { GrindProblemContent } from "../types";

export const generateParenthesesGrind: GrindProblemContent = {
  slug: "generate-parentheses",
  pattern: "Backtracking",
  dataStructures: ["Stack", "Recursion", "Backtracking"],
  depth: "full",
  realWorldAnalogy: "Building valid nested bracket structures. At each step, decide: add opening or closing? Only add closing if an opening is waiting. Use backtracking: if you make a mistake, revert and try differently.",
  analogy: "Given n pairs of parentheses, generate all valid combinations.",
  intuition: "Backtracking: at each position, try adding '(' if haven't used all. Try adding ')' if it doesn't exceed '(' count. Recursively generate all valid strings.",
  whyTricky: ["2^n combinations but only n-th Catalan valid. Must prune invalid early.", "Ordering: can only close when opens exist. Track open/close counts."],
  hiddenClues: ["Track: current string, open count, close count.", "Only add '(' if open < n.", "Only add ')' if close < open."],
  constraints: ["1 ≤ n ≤ 8"],
  examples: [
    {
      input: "n = 3",
      output: '["((()))","(()())","(())()","()(())","()()()"]',
      explanation: "5 valid combinations of 3 pairs.",
    },
  ],
  edgeCases: ["n=1 → ['()']"],
  interviewerFocus: ["Why backtracking?", "How do you avoid invalid combinations?", "Complexity analysis?"],
  whyBruteFirst: "Brute force: generate all 2^n strings, validate each = O(2^n * n). Backtracking: prune invalid early.",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — Generate All + Filter",
      intuition: "Generate all 2^n combinations of '(' and ')', filter valid.",
      whyBeginners: "Try all, keep valid ones.",
      theory: "2^n combinations, validate each O(n).",
      logicSteps: ["Generate all 2^n strings", "Filter: check each is valid"],
      code: `List<String> generateParenthesis(int n) {
    List<String> result = new ArrayList<>();
    generateAll("", 0, n * 2, result);
    return result;
}

void generateAll(String cur, int pos, int max, List<String> result) {
    if (pos == max) {
        if (isValid(cur)) result.add(cur);
        return;
    }
    generateAll(cur + "(", pos + 1, max, result);
    generateAll(cur + ")", pos + 1, max, result);
}

boolean isValid(String s) {
    int count = 0;
    for (char c : s.toCharArray()) {
        if (c == '(') count++;
        else count--;
        if (count < 0) return false;
    }
    return count == 0;
}`,
      codeAnnotations: [
        {
          line: "generateAll(cur + \"(\", pos + 1, max, result)",
          why: "Try both characters.",
        },
      ],
      dryRun: [
        {
          label: "n = 2",
          lines: [
            "Generate: ((), ()(), ))(, )()( , etc.",
            "Filter: keep only valid",
            "Result: ['(())', '()()']",
          ],
        },
      ],
      timeComplexity: "O(2^n * n)",
      timeWhy: "2^n strings, validate each O(n).",
      spaceComplexity: "O(2^n)",
      spaceWhy: "Store all strings.",
      weaknesses: ["Generates invalid strings unnecessarily."],
      mistakes: [
        {
          bug: "Validation logic wrong",
          why: "Count management.",
        },
      ],
      quiz: {
        question: "Strings generated?",
        options: [
          "2^n",
          "Catalan(n)",
          "n!",
          "n^2",
        ],
        answer: 0,
      },
    },
    {
      level: "optimal",
      title: "Optimal — Backtracking with Pruning",
      intuition: "Only add '(' if open < n. Only add ')' if close < open. Prunes invalid early.",
      whyBeginners: "Build valid strings step-by-step, rejecting invalid branches immediately.",
      theory: "Catalan number: n-th solution count.",
      logicSteps: [
        "Backtrack: add '(' if open < n",
        "Add ')' if close < open",
        "When open + close == 2n, add to result",
      ],
      code: `List<String> generateParenthesis(int n) {
    List<String> result = new ArrayList<>();
    backtrack("", 0, 0, n, result);
    return result;
}

void backtrack(String cur, int open, int close, int n, List<String> result) {
    if (open + close == 2 * n) {
        result.add(cur);
        return;
    }

    if (open < n) {
        backtrack(cur + "(", open + 1, close, n, result);
    }

    if (close < open) {
        backtrack(cur + ")", open, close + 1, n, result);
    }
}`,
      codeAnnotations: [
        {
          line: "if (open < n) backtrack(cur + \"(\", open + 1, ...)",
          why: "Only add '(' if haven't used all n.",
        },
        {
          line: "if (close < open) backtrack(cur + \")\", ..., close + 1, ...)",
          why: "Only add ')' if an '(' is waiting.",
        },
      ],
      dryRun: [
        {
          label: "n = 2",
          lines: [
            "Start: '', open=0, close=0",
            "Add (: '(', open=1, close=0",
            "  Add (: '((', open=2, close=0",
            "    Add ): '(()', open=2, close=1",
            "      Add ): '(())', done → add to result",
            "  Add ): '()', open=1, close=1",
            "    Add (: '()(', open=2, close=1",
            "      Add ): '()()', done → add to result",
            "Result: ['(())', '()()']",
          ],
        },
      ],
      timeComplexity: "O(Catalan(n))",
      timeWhy: "Generate Catalan(n) valid strings.",
      spaceComplexity: "O(n)",
      spaceWhy: "Recursion depth.",
      weaknesses: ["Backtracking concept takes practice."],
      mistakes: [
        {
          bug: "Forgot to check close < open",
          why: "Would generate invalid strings like '()(('.",
        },
      ],
      quiz: {
        question: "When can we add ')'?",
        options: [
          "Always",
          "If close < n",
          "If close < open",
          "Never",
        ],
        answer: 2,
      },
      pausePrompt: "Trace n=2 to understand when each bracket is added.",
    },
  ],
  visualSummary: "Brute force: generate 2^n, filter. Optimal: backtrack, prune to Catalan(n).",
  fixTheCode: {
    brokenCode: `List<String> generateParenthesis(int n) {
    List<String> result = new ArrayList<>();
    backtrack("", 0, 0, n, result);
    return result;
}

void backtrack(String cur, int open, int close, int n, List<String> result) {
    if (open + close == 2 * n) {
        result.add(cur);
        return;
    }

    if (open < n) {
        backtrack(cur + "(", open + 1, close, n, result);
    }

    // BUG: No check for close < open!
    if (close < n) {
        backtrack(cur + ")", open, close + 1, n, result);
    }
}`,
    bugs: [
      "Uses close < n instead of close < open.",
      "Generates invalid strings like '()((' with unmatched opens.",
    ],
    fixedCode: `List<String> generateParenthesis(int n) {
    List<String> result = new ArrayList<>();
    backtrack("", 0, 0, n, result);
    return result;
}

void backtrack(String cur, int open, int close, int n, List<String> result) {
    if (open + close == 2 * n) {
        result.add(cur);
        return;
    }

    if (open < n) {
        backtrack(cur + "(", open + 1, close, n, result);
    }

    // FIX: Can only close if open > close
    if (close < open) {
        backtrack(cur + ")", open, close + 1, n, result);
    }
}`,
    debugSteps: [
      "Broken: generates invalid combinations",
      "Fixed: only generates valid n-paired parentheses",
    ],
  },
  timedMinutes: 25,
  timedPrompt: "Code the backtracking solution in 25 minutes. Understand the pruning conditions.",
  masteryQuiz: [
    {
      category: "concept",
      question: "How many valid n-pair combinations?",
      options: [
        "2^n",
        "Catalan(n)",
        "n!",
        "n",
      ],
      answer: 1,
    },
    {
      category: "pruning",
      question: "Why check close < open?",
      options: [
        "Always required",
        "Can only close if opening exists",
        "Performance",
        "Convention",
      ],
      answer: 1,
    },
  ],
  takeaways: [
    "Backtracking: build valid solutions incrementally.",
    "Prune: only add ')' if '(' exists (close < open).",
    "Only add '(' if quota remains (open < n).",
    "O(Catalan(n)) solutions generated.",
  ],
  relatedPatterns: [
    "Valid Parentheses (check validity)",
    "N-Queens (backtracking variant)",
  ],
};
