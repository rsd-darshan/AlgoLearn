import type { GrindProblemContent } from "../types";

export const letterCombinationsOfAPhoneNumberGrind: GrindProblemContent = {
  slug: "letter-combinations-of-a-phone-number",
  pattern: "Backtracking",
  dataStructures: ["Backtracking", "HashMap"],
  depth: "full",
  realWorldAnalogy: "An old phone keypad where each number key maps to several letters (2→abc, 3→def). Typing a phone number like '23' could mean any combination of one letter from each key: 'ad', 'ae', 'af', 'bd', etc.",
  analogy: "Given a string of digits (2-9), return all possible letter combinations the digits could represent (based on phone keypad mapping).",
  intuition: "Backtracking: for each digit position, try every possible letter mapped to that digit. Build combinations character by character.",
  whyTricky: ["Must handle the digit-to-letters mapping correctly (2→abc, 7→pqrs has 4 letters, etc.).", "Base case is reaching the END of the digit string, not a fixed depth."],
  hiddenClues: ["HashMap or array maps each digit to its letter string.", "At each recursion level, iterate through ALL letters for the CURRENT digit."],
  constraints: ["0 ≤ digits.length ≤ 4", "digits[i] in '2'-'9'"],
  examples: [
    {
      input: 'digits = "23"',
      output: '["ad","ae","af","bd","be","bf","cd","ce","cf"]',
      explanation: "2→{a,b,c}, 3→{d,e,f}. All 3×3=9 combinations.",
    },
  ],
  edgeCases: ["Empty string → return [] (no combinations)", "Single digit → just its letters"],
  interviewerFocus: ["How structure the digit-to-letter mapping?", "Why backtracking rather than iterative approach?"],
  whyBruteFirst: "Backtracking IS the natural, optimal approach for this combinatorial generation problem.",
  approaches: [
    {
      level: "optimal",
      title: "Optimal — Backtracking with Digit Mapping",
      intuition: "Recursively build combinations: at each digit position, try each of its mapped letters, append to current combination, recurse to next digit.",
      whyBeginners: "Think of it as: for the first digit, try each letter; for EACH of those choices, then try each letter of the second digit; and so on.",
      theory: "O(4^n) worst case (digit 7 and 9 have 4 letters each), where n = digits.length.",
      logicSteps: [
        "Map each digit to its letters (HashMap or array)",
        "Backtrack(index, currentCombination)",
        "If index == digits.length, add currentCombination to result",
        "For each letter mapped to digits[index]: append, recurse to index+1, remove (backtrack)",
      ],
      code: `List<String> letterCombinations(String digits) {
    List<String> result = new ArrayList<>();
    if (digits.isEmpty()) return result;

    Map<Character, String> mapping = Map.of(
        '2', "abc", '3', "def", '4', "ghi", '5', "jkl",
        '6', "mno", '7', "pqrs", '8', "tuv", '9', "wxyz"
    );

    backtrack(digits, 0, new StringBuilder(), mapping, result);
    return result;
}

private void backtrack(String digits, int index, StringBuilder current,
                        Map<Character, String> mapping, List<String> result) {
    if (index == digits.length()) {
        result.add(current.toString());
        return;
    }

    String letters = mapping.get(digits.charAt(index));
    for (char letter : letters.toCharArray()) {
        current.append(letter);
        backtrack(digits, index + 1, current, mapping, result);
        current.deleteCharAt(current.length() - 1);  // Backtrack
    }
}`,
      codeAnnotations: [
        {
          line: "if (digits.isEmpty()) return result",
          why: "Edge case: no digits means no combinations (return empty list, not [\"\"]",
        },
        {
          line: "String letters = mapping.get(digits.charAt(index))",
          why: "Get all letters mapped to the CURRENT digit we're processing.",
        },
        {
          line: "current.deleteCharAt(current.length() - 1)",
          why: "Backtrack: remove last appended letter to try the next option.",
        },
      ],
      dryRun: [
        {
          label: 'digits = "23"',
          lines: [
            "backtrack(index=0, current='')",
            "  digit[0]='2' → letters='abc'",
            "  letter='a': current='a'",
            "    backtrack(index=1, current='a')",
            "      digit[1]='3' → letters='def'",
            "      letter='d': current='ad'",
            "        backtrack(index=2): index==length! ADD 'ad'",
            "      remove 'd', current='a'",
            "      letter='e': current='ae' → ADD 'ae'",
            "      letter='f': current='af' → ADD 'af'",
            "  remove 'a', current=''",
            "  letter='b': current='b' → generates 'bd','be','bf'",
            "  letter='c': current='c' → generates 'cd','ce','cf'",
            "Result: ['ad','ae','af','bd','be','bf','cd','ce','cf'] ✓",
          ],
        },
      ],
      timeComplexity: "O(4^n)",
      timeWhy: "Worst case, digits 7 and 9 each map to 4 letters; n digits gives up to 4^n combinations.",
      spaceComplexity: "O(n)",
      spaceWhy: "Recursion depth and current StringBuilder size bounded by digits.length.",
      weaknesses: [],
      mistakes: [
        {
          bug: "Didn't handle empty digits string as special case",
          why: "Would incorrectly return [\"\"] (one empty string) instead of [] (empty list).",
        },
        {
          bug: "Forgot to remove last character (backtrack) after recursive call",
          why: "StringBuilder would incorrectly accumulate letters across different branches.",
        },
      ],
      quiz: {
        question: "Why is worst case O(4^n) specifically?",
        options: ["Random constant", "Digits 7 and 9 map to 4 letters each, the maximum branching factor", "Always exactly 4^n", "Depends on input order"],
        answer: 1,
      },
      pausePrompt: "Trace digits='79' by hand. How many combinations result?",
    },
  ],
  visualSummary: "Backtracking with digit-to-letter mapping: O(4^n) worst case.",
  fixTheCode: {
    brokenCode: `List<String> letterCombinations(String digits) {
    List<String> result = new ArrayList<>();
    // BUG: missing empty check!

    Map<Character, String> mapping = Map.of(
        '2', "abc", '3', "def", '4', "ghi", '5', "jkl",
        '6', "mno", '7', "pqrs", '8', "tuv", '9', "wxyz"
    );

    backtrack(digits, 0, new StringBuilder(), mapping, result);
    return result;
}`,
    bugs: [
      "Missing the empty-string check at the start.",
      "For digits='', backtrack would immediately hit index==length (0==0), incorrectly adding an empty string \"\" to result instead of returning empty list [].",
    ],
    fixedCode: `List<String> letterCombinations(String digits) {
    List<String> result = new ArrayList<>();
    if (digits.isEmpty()) return result;  // FIX: handle empty case

    Map<Character, String> mapping = Map.of(
        '2', "abc", '3', "def", '4', "ghi", '5', "jkl",
        '6', "mno", '7', "pqrs", '8', "tuv", '9', "wxyz"
    );

    backtrack(digits, 0, new StringBuilder(), mapping, result);
    return result;
}`,
    debugSteps: [
      "Broken: for empty input, returns [\"\"] instead of []",
      "Fixed: correctly returns empty list for empty digit string",
    ],
  },
  timedMinutes: 20,
  timedPrompt: "Code letter combinations backtracking in 20 minutes.",
  masteryQuiz: [
    {
      category: "concept",
      question: "What should letterCombinations('') return?",
      options: ['[""]', "[] (empty list)", "null", "Error"],
      answer: 1,
    },
    {
      category: "complexity",
      question: "Why O(4^n) worst case?",
      options: ["Arbitrary", "Digits 7,9 map to 4 letters, the max branching factor per digit", "Always this complexity", "Depends on mapping order"],
      answer: 1,
    },
  ],
  takeaways: [
    "Backtracking builds combinations character by character using digit-to-letter mapping.",
    "Handle empty input as special case (return empty list, not list with empty string).",
    "O(4^n) worst case due to digits mapping to up to 4 letters.",
  ],
  relatedPatterns: [
    "Permutations (similar recursive building pattern)",
    "Generate Parentheses (similar character-by-character backtracking)",
  ],
};
