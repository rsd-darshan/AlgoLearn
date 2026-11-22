import type { GrindProblemContent } from "../types";

export const validParenthesesGrind: GrindProblemContent = {
  slug: "valid-parentheses",
  pattern: "Stack",
  dataStructures: ["Stack", "Character Matching"],
  depth: "full",
  realWorldAnalogy:
    "Imagine reading a sentence with nested instructions in brackets. Each opening bracket must have a matching closing bracket later. Use a stack: push opening brackets, pop when you see closing. If closing doesn't match the opening, it's invalid. If stack isn't empty at end, some brackets weren't closed.",
  analogy:
    "Given a string containing parentheses (and other characters), determine if the parentheses are valid. Valid means every opening bracket has a matching closing bracket in correct order.",
  intuition:
    "Stack: push opening brackets. When seeing closing bracket, check if it matches top of stack. If yes, pop. If no, invalid. At end, stack must be empty.",
  whyTricky: [
    "Easy to forget: must match BOTH type (paren/square/curly) AND order.",
    "Brute force: recursion with removal = slow.",
    "Stack naturally handles nesting and matching.",
  ],
  hiddenClues: [
    "Stack stores opening brackets.",
    "When closing bracket seen, pop and check match.",
    "If stack empty when trying to pop, it's invalid.",
    "If stack non-empty at end, some opens weren't closed.",
  ],
  constraints: [
    "1 ≤ s.length ≤ 10^4",
    "s consists of parentheses '()[]{}' only",
  ],
  examples: [
    {
      input: 's = "()"',
      output: "true",
      explanation: "Simple pair.",
    },
    {
      input: 's = "()[]{}"',
      output: "true",
      explanation: "All three types, all matched.",
    },
    {
      input: 's = "([)]"',
      output: "false",
      explanation: "Mismatched: ( expects ), but finds [.",
    },
  ],
  edgeCases: [
    "Empty string → true (no brackets)",
    "Single bracket → false (no match)",
    "Closing bracket first → false (stack empty when pop)",
  ],
  interviewerFocus: [
    "How do you ensure they match?",
    "Why use a stack?",
    "What happens if stack isn't empty at end?",
  ],
  whyBruteFirst:
    "Brute force: recursively remove matching pairs until none left = O(n²) with string rebuilds. Stack: O(n) single pass.",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — Recursive Removal",
      intuition:
        "Find adjacent matching pairs, remove them, repeat until no matches remain or string unchanged (invalid).",
      whyBeginners:
        "Simple idea: find (), [] or {} and remove them. Keep doing it until string is empty (valid) or nothing changes (invalid).",
      theory:
        "O(n²): each iteration removes one pair O(n), string rebuild O(n), repeat O(n) times.",
      logicSteps: [
        "While string not empty:",
        "  Find a matching adjacent pair (remove from string)",
        "  If found, remove it and restart",
        "  If not found but string not empty, return false",
        "Return true if empty",
      ],
      code: `boolean isValid(String s) {
    // Keep removing matching pairs until done
    while (s.contains("()") || s.contains("[]") || s.contains("{}")) {
        s = s.replace("()", "");
        s = s.replace("[]", "");
        s = s.replace("{}", "");
    }

    return s.isEmpty();
}`,
      codeAnnotations: [
        {
          line: "s.contains(\"()\")",
          why: "Check if any matching pair exists.",
        },
        {
          line: "s.replace(\"()\", \"\")",
          why: "Remove the pair.",
        },
      ],
      dryRun: [
        {
          label: 's = "()[]{}"',
          lines: [
            "Iteration 1: find (), [], {}, remove them → s='()[]{}'",
            "Actually, replace all in one iteration: s = '' (all removed)",
            "Return isEmpty() = true ✓",
            "",
            's = "([)]"',
            "Contains ()? NO, Contains []? NO, Contains {}? NO",
            'Loop condition false, exit with s = "([)]"',
            "Return isEmpty() = false ✓",
          ],
        },
      ],
      timeComplexity: "O(n²)",
      timeWhy: "Each iteration O(n) for replacement. Up to n/2 iterations.",
      spaceComplexity: "O(n)",
      spaceWhy: "String rebuilds.",
      weaknesses: [
        "Very slow for large inputs.",
        "String operations are expensive.",
      ],
      mistakes: [
        {
          bug: "Used replace once; need loop until no more pairs",
          why: "Nested brackets need multiple passes.",
        },
      ],
      quiz: {
        question: "Why repeat the loop?",
        options: [
          "Required",
          "Handles nested brackets like '(())'",
          "Performance",
          "Arbitrary",
        ],
        answer: 1,
      },
    },
    {
      level: "optimal",
      title: "Optimal — Stack",
      intuition:
        "Push opening brackets. On closing, check top of stack. If match, pop. If no match or stack empty, invalid.",
      whyBeginners:
        "Use a stack like a 'waiting room' for opening brackets. When closing comes, check if it matches the most recent opening.",
      theory:
        "Stack processes in LIFO order (last opened must close first). Single pass O(n).",
      logicSteps: [
        "For each character:",
        "  If opening bracket: push",
        "  If closing bracket:",
        "    If stack empty: return false (no match)",
        "    Pop and check if matches",
        "    If no match: return false",
        "At end, return true if stack empty",
      ],
      code: `boolean isValid(String s) {
    Stack<Character> stack = new Stack<>();
    Map<Character, Character> matches = new HashMap<>();
    matches.put(')', '(');
    matches.put(']', '[');
    matches.put('}', '{');

    for (char c : s.toCharArray()) {
        if (matches.containsValue(c)) {
            // Opening bracket
            stack.push(c);
        } else {
            // Closing bracket
            if (stack.isEmpty() || stack.pop() != matches.get(c)) {
                return false;
            }
        }
    }

    return stack.isEmpty();
}`,
      codeAnnotations: [
        {
          line: "matches.put(')', '(')",
          why: "Map closing → opening.",
        },
        {
          line: "if (matches.containsValue(c))",
          why: "Is it an opening bracket?",
        },
        {
          line: "if (stack.isEmpty() || stack.pop() != matches.get(c))",
          why: "Check if closing matches top of stack.",
        },
      ],
      dryRun: [
        {
          label: 's = "()[]{}"',
          lines: [
            "c=(: opening, push → stack=[(]",
            "c=): closing, pop ( == )? match ✓ → stack=[]",
            "c=[: opening, push → stack=[[]]",
            "c=]: closing, pop [ == ]? match ✓ → stack=[]",
            "c={: opening, push → stack=[{]",
            "c=}: closing, pop { == }? match ✓ → stack=[]",
            "Return isEmpty() = true ✓",
            "",
            's = "([)]"',
            "c=(: opening, push → stack=[(]",
            "c=[: opening, push → stack=[(, []",
            "c=): closing, pop [ == )? NO ✗",
            "Return false ✓",
          ],
        },
      ],
      timeComplexity: "O(n)",
      timeWhy: "Single pass through string.",
      spaceComplexity: "O(n)",
      spaceWhy: "Stack stores up to n characters.",
      weaknesses: [
        "Need HashMap for matching.",
        "But very efficient.",
      ],
      mistakes: [
        {
          bug: "Checked stack.isEmpty() after pop, not before",
          why: "pop() throws exception if empty.",
        },
        {
          bug: "Used == instead of .equals() or matches.get()",
          why: "Character comparison error.",
        },
      ],
      quiz: {
        question: "On closing bracket, what matters?",
        options: [
          "Stack size",
          "Top of stack matches",
          "Bracket count",
          "Position",
        ],
        answer: 1,
      },
      pausePrompt: "Manually trace '({[]})' and '({[}])'. Which is valid?",
    },
  ],
  visualSummary:
    "Brute force: remove pairs recursively O(n²). Optimal: stack single pass O(n).",
  fixTheCode: {
    brokenCode: `boolean isValid(String s) {
    Stack<Character> stack = new Stack<>();
    Map<Character, Character> matches = new HashMap<>();
    matches.put(')', '(');
    matches.put(']', '[');
    matches.put('}', '{');

    for (char c : s.toCharArray()) {
        if (c == '(' || c == '[' || c == '{') {
            stack.push(c);
        } else {
            // BUG: Doesn't check isEmpty!
            char top = stack.pop();  // Could throw exception!
            if (top != matches.get(c)) {
                return false;
            }
        }
    }

    return true;  // BUG: Should check isEmpty!
}`,
    bugs: [
      "Doesn't check if stack is empty before popping.",
      "Input ')' would throw exception.",
      "Doesn't verify stack is empty at end.",
      "Input '((' would incorrectly return true.",
    ],
    fixedCode: `boolean isValid(String s) {
    Stack<Character> stack = new Stack<>();
    Map<Character, Character> matches = new HashMap<>();
    matches.put(')', '(');
    matches.put(']', '[');
    matches.put('}', '{');

    for (char c : s.toCharArray()) {
        if (c == '(' || c == '[' || c == '{') {
            stack.push(c);
        } else {
            // FIX: Check isEmpty first, then pop and match
            if (stack.isEmpty() || stack.pop() != matches.get(c)) {
                return false;
            }
        }
    }

    // FIX: Verify stack is empty
    return stack.isEmpty();
}`,
    debugSteps: [
      'Input ")" → Broken: throws exception. Fixed: returns false.',
      'Input "((" → Broken: returns true. Fixed: returns false (stack not empty).',
    ],
  },
  timedMinutes: 15,
  timedPrompt: "Code the stack solution in 15 minutes. Handle edge cases carefully.",
  masteryQuiz: [
    {
      category: "concept",
      question: "What does stack LIFO mean here?",
      options: [
        "Last opened bracket must close first",
        "Random order",
        "Smallest first",
        "Largest first",
      ],
      answer: 0,
    },
    {
      category: "technique",
      question: "When is it invalid?",
      options: [
        "Stack not empty at end",
        "Closing without matching opening",
        "Both above",
        "Never",
      ],
      answer: 2,
    },
    {
      category: "edge case",
      question: "Input ')' with empty stack?",
      options: [
        "Push it",
        "Return false (no matching opening)",
        "Return true",
        "Error",
      ],
      answer: 1,
    },
  ],
  takeaways: [
    "Stack matches brackets: LIFO order.",
    "Push opening brackets.",
    "On closing, pop and check match.",
    "O(n) time, O(n) space with single pass.",
  ],
  relatedPatterns: [
    "Min Stack (stack variant with min tracking)",
    "Generate Parentheses (generate valid combinations)",
  ],
};
