import type { GrindProblemContent } from "../types";

export const evaluateReversePolishNotationGrind: GrindProblemContent = {
  slug: "evaluate-reverse-polish-notation",
  pattern: "Stack",
  dataStructures: ["Stack", "Expression Evaluation"],
  depth: "full",
  realWorldAnalogy:
    "In Reverse Polish Notation (RPN), you write numbers first, then operations. Like a calculator: '3 4 +' means 3+4. Use a stack: push numbers. When you see an operator, pop two numbers, compute, push result. At end, stack has final answer.",
  analogy:
    "Evaluate an arithmetic expression written in Reverse Polish Notation (postfix notation).",
  intuition:
    "Stack: push numbers. On operator, pop two numbers, apply operator, push result. Final result in stack.",
  whyTricky: [
    "Order of operands matters: second pop is first operand.",
    "Operators: +, -, *, / with different semantics.",
    "Division: truncate toward zero (not floor division).",
  ],
  hiddenClues: [
    "Numbers go on stack.",
    "Operators: pop b (top), pop a (second), compute a op b, push result.",
    "Division: use /Integer truncation.",
  ],
  constraints: [
    "1 ≤ tokens.length ≤ 10^4",
    "tokens[i] is operator or number string",
    "Assume valid input",
  ],
  examples: [
    {
      input: 'tokens = ["2","1","+","3","*"]',
      output: "9",
      explanation: "2 1 + = 3, then 3 3 * = 9",
    },
    {
      input: 'tokens = ["4","13","5","/","+"]',
      output: "6",
      explanation: "13 5 / = 2 (truncated), then 4 2 + = 6",
    },
  ],
  edgeCases: [
    "Single number → return that number",
    "Division by negative → truncate toward zero",
  ],
  interviewerFocus: [
    "Walk through RPN evaluation.",
    "Why stack?",
    "Order of operands: which is first?",
  ],
  whyBruteFirst:
    "Brute force: recursive parsing = complex. Stack: straightforward postfix evaluation.",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — Recursive Parsing",
      intuition:
        "Parse tokens recursively. Numbers are base cases. Operators trigger recursive evaluation.",
      whyBeginners: "Try to build expression tree recursively.",
      theory: "Complex recursive logic.",
      logicSteps: ["Recursively parse tokens and evaluate"],
      code: `int evalRPN(String[] tokens) {
    // Complex recursive approach (skipping full code)
    // This is why stack is better
    return 0;
}`,
      codeAnnotations: [
        {
          line: "// See why stack is better?",
          why: "Recursion is overkill here.",
        },
      ],
      dryRun: [
        {
          label: "tokens = [\"2\",\"1\",\"+\",\"3\",\"*\"]",
          lines: [
            "Parse from end: '*' needs two operands",
            "Left operand: '3'",
            "Right operand: '+' needs two operands",
            "  Left: '1'",
            "  Right: '2'",
            "  Compute: 1 + 2 = 3",
            "Compute: 3 * 3 = 9",
          ],
        },
      ],
      timeComplexity: "O(n)",
      timeWhy: "Process all tokens once.",
      spaceComplexity: "O(n)",
      spaceWhy: "Recursion depth.",
      weaknesses: ["Complex logic. Stack is simpler."],
      mistakes: [
        {
          bug: "Hard to track operand order in recursion",
          why: "Why stack is better.",
        },
      ],
      quiz: {
        question: "Why is recursion complex here?",
        options: [
          "Operand tracking",
          "Stack is simpler",
          "Both",
          "It's not",
        ],
        answer: 2,
      },
    },
    {
      level: "optimal",
      title: "Optimal — Stack",
      intuition:
        "Push numbers. On operator, pop two, apply, push result. Process left to right.",
      whyBeginners:
        "Walk through tokens. Push numbers. When operator, pop two numbers, compute, push back.",
      theory: "Stack processes postfix notation naturally.",
      logicSteps: [
        "For each token:",
        "  If number: push",
        "  If operator: pop b, pop a, compute a op b, push result",
        "Return top of stack",
      ],
      code: `int evalRPN(String[] tokens) {
    Stack<Integer> stack = new Stack<>();
    Set<String> operators = new HashSet<>(Arrays.asList("+", "-", "*", "/"));

    for (String token : tokens) {
        if (operators.contains(token)) {
            // Pop two operands
            int b = stack.pop();  // Top
            int a = stack.pop();  // Second

            // Compute a op b
            int result = 0;
            switch (token) {
                case "+": result = a + b; break;
                case "-": result = a - b; break;
                case "*": result = a * b; break;
                case "/": result = a / b; break;  // Truncates toward zero
            }

            stack.push(result);
        } else {
            // Push number
            stack.push(Integer.parseInt(token));
        }
    }

    return stack.peek();
}`,
      codeAnnotations: [
        {
          line: "int b = stack.pop(); int a = stack.pop();",
          why: "Order matters: b is top, a is second.",
        },
        {
          line: "case \"/\": result = a / b;",
          why: "Integer division truncates toward zero.",
        },
      ],
      dryRun: [
        {
          label: 'tokens = ["2","1","+","3","*"]',
          lines: [
            '"2": push 2 → stack=[2]',
            '"1": push 1 → stack=[2,1]',
            '"+": pop 1, pop 2, compute 2+1=3, push 3 → stack=[3]',
            '"3": push 3 → stack=[3,3]',
            '"*": pop 3, pop 3, compute 3*3=9, push 9 → stack=[9]',
            "Return 9 ✓",
            "",
            'tokens = ["4","13","5","/","+"]',
            '"4": push 4 → stack=[4]',
            '"13": push 13 → stack=[4,13]',
            '"5": push 5 → stack=[4,13,5]',
            '"/": pop 5, pop 13, compute 13/5=2, push 2 → stack=[4,2]',
            '"+": pop 2, pop 4, compute 4+2=6, push 6 → stack=[6]',
            "Return 6 ✓",
          ],
        },
      ],
      timeComplexity: "O(n)",
      timeWhy: "Process each token once.",
      spaceComplexity: "O(n)",
      spaceWhy: "Stack stores up to n/2 numbers.",
      weaknesses: ["Need to understand RPN concept."],
      mistakes: [
        {
          bug: "Swapped a and b (b = pop, a = pop)",
          why: "Division order matters: 13/5 ≠ 5/13.",
        },
        {
          bug: "Used floor division instead of truncation",
          why: "-13/5 should be -2 (truncate), not -3 (floor).",
        },
      ],
      quiz: {
        question: "When pop two operands, which is first?",
        options: [
          "First pop (top)",
          "Second pop",
          "Doesn't matter",
          "Depends on operator",
        ],
        answer: 1,
      },
      pausePrompt: "Manually trace [\"15\",\"7\",\"1\",\"-\",\"/\"] step by step.",
    },
  ],
  visualSummary:
    "Brute force: complex recursion. Optimal: stack processes postfix naturally.",
  fixTheCode: {
    brokenCode: `int evalRPN(String[] tokens) {
    Stack<Integer> stack = new Stack<>();

    for (String token : tokens) {
        if (token.equals("+") || token.equals("-") || token.equals("*") || token.equals("/")) {
            int a = stack.pop();  // BUG: First pop should be b!
            int b = stack.pop();
            int result = 0;
            switch (token) {
                case "+": result = a + b; break;  // OK (commutative)
                case "-": result = a - b; break;  // BUG: Wrong order!
                case "*": result = a * b; break;  // OK (commutative)
                case "/": result = a / b; break;  // BUG: Wrong order!
            }
            stack.push(result);
        } else {
            stack.push(Integer.parseInt(token));
        }
    }

    return stack.peek();
}`,
    bugs: [
      "Pop order is wrong: a should be second pop, b should be first.",
      "For subtraction: should be a - b (second - first), not first - second.",
      "Division: same issue.",
    ],
    fixedCode: `int evalRPN(String[] tokens) {
    Stack<Integer> stack = new Stack<>();

    for (String token : tokens) {
        if (token.equals("+") || token.equals("-") || token.equals("*") || token.equals("/")) {
            // FIX: Pop order matters
            int b = stack.pop();  // Top (second operand)
            int a = stack.pop();  // Second (first operand)
            int result = 0;
            switch (token) {
                case "+": result = a + b; break;
                case "-": result = a - b; break;  // FIX: a - b (correct order)
                case "*": result = a * b; break;
                case "/": result = a / b; break;  // FIX: a / b (correct order)
            }
            stack.push(result);
        } else {
            stack.push(Integer.parseInt(token));
        }
    }

    return stack.peek();
}`,
    debugSteps: [
      'Test ["4","13","5","/"]: Broken: 5/13 (wrong). Fixed: 13/5 (correct).',
    ],
  },
  timedMinutes: 20,
  timedPrompt: "Code the RPN evaluator in 20 minutes. Watch operand order.",
  masteryQuiz: [
    {
      category: "concept",
      question: "What is RPN?",
      options: [
        "Operators first: + 1 2",
        "Operands first: 1 2 +",
        "Random order",
        "Prefix notation",
      ],
      answer: 1,
    },
    {
      category: "technique",
      question: "When popping two operands, which is second?",
      options: [
        "First pop (top)",
        "Second pop (below top)",
        "Doesn't matter",
        "Largest",
      ],
      answer: 0,
    },
  ],
  takeaways: [
    "RPN: operands first, then operators.",
    "Stack processes postfix naturally.",
    "Pop order: first pop is right operand, second is left.",
    "O(n) time, O(n) space.",
  ],
  relatedPatterns: [
    "Valid Parentheses (stack basics)",
    "Daily Temperatures (stack with monitoring)",
  ],
};
