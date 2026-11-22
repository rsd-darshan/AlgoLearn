import type { GrindProblemContent } from "../types";

export const plusOneGrind: GrindProblemContent = {
  slug: "plus-one",
  pattern: "Array",
  dataStructures: ["Array", "Math"],
  depth: "full",
  realWorldAnalogy: "Adding 1 to a number written as separate digits on a row of sticky notes, from right to left - like manual addition, handling the 'carry the 1' case when a 9 rolls over to 0.",
  analogy: "Given digits of a non-negative integer as an array, increment the integer by one and return the new digits.",
  intuition: "Process from the rightmost digit. If it's less than 9, just increment and we're done (no carry). If it's 9, it becomes 0 and we carry to the next digit left. If ALL digits were 9, we need one extra digit at the front (1 followed by all zeros).",
  whyTricky: ["Must handle the cascading carry case (like 999→1000) which requires adding a new digit at the FRONT.", "Easy to forget the special case where carry propagates through the ENTIRE array."],
  hiddenClues: ["Process right to left: if digit<9, increment and return immediately (no more carrying needed).", "If digit==9, set to 0, continue carrying left.", "If loop completes (all were 9s), prepend a 1."],
  constraints: ["1 ≤ digits.length ≤ 100"],
  examples: [
    {
      input: "digits = [1,2,3]",
      output: "[1,2,4]",
      explanation: "123+1=124, no carry needed.",
    },
    {
      input: "digits = [9,9,9]",
      output: "[1,0,0,0]",
      explanation: "999+1=1000, carry cascades through all digits, need new leading digit.",
    },
  ],
  edgeCases: ["Single digit 9 → [1,0]", "All 9's → need extra leading digit"],
  interviewerFocus: ["How handle the all-9s cascading carry case?", "Why process right to left?"],
  whyBruteFirst: "This problem directly requires the right-to-left carry-processing technique - no simpler alternative worth presenting separately.",
  approaches: [
    {
      level: "optimal",
      title: "Optimal — Right-to-Left Carry Processing",
      intuition: "Scan from rightmost digit. If less than 9, increment and return immediately. If 9, set to 0 and continue left (carry). If we exhaust all digits (all were 9), prepend a new leading 1.",
      whyBeginners: "Just like adding 1 by hand: start from the rightmost digit. If it's not 9, just add 1 and you're done. If it IS 9, it becomes 0 and you carry the 1 to the next digit over, repeating as needed.",
      theory: "O(n): single pass, worst case processes all digits (all 9s case).",
      logicSteps: [
        "For i from last index to 0:",
        "  If digits[i]<9: digits[i]++, return digits",
        "  Else: digits[i]=0 (continue carrying)",
        "If loop completes (all were 9s): create new array of size n+1, set first element to 1, rest already 0",
      ],
      code: `int[] plusOne(int[] digits) {
    int n = digits.length;

    for (int i = n - 1; i >= 0; i--) {
        if (digits[i] < 9) {
            digits[i]++;
            return digits;  // No more carrying needed
        }
        digits[i] = 0;  // Carry: this digit becomes 0, continue left
    }

    // All digits were 9 - need new leading digit
    int[] result = new int[n + 1];
    result[0] = 1;
    return result;
}`,
      codeAnnotations: [
        {
          line: "if (digits[i] < 9) { digits[i]++; return digits; }",
          why: "No carry needed - increment this digit and we're completely done.",
        },
        {
          line: "digits[i] = 0",
          why: "This digit was 9, becomes 0 due to carry; continue processing the next digit to the left.",
        },
        {
          line: "int[] result = new int[n + 1]; result[0] = 1;",
          why: "If we exit the loop naturally, ALL digits were 9 (now all 0) - need a new leading 1 (e.g., 999→1000).",
        },
      ],
      dryRun: [
        {
          label: "digits = [9,9,9]",
          lines: [
            "i=2: digits[2]=9, not <9. Set to 0. digits=[9,9,0]",
            "i=1: digits[1]=9, not <9. Set to 0. digits=[9,0,0]",
            "i=0: digits[0]=9, not <9. Set to 0. digits=[0,0,0]",
            "",
            "Loop completes (all were 9s)",
            "Create result=[1,0,0,0] (size 4)",
            "",
            "Return [1,0,0,0] ✓",
          ],
        },
      ],
      timeComplexity: "O(n)",
      timeWhy: "Single pass, worst case (all 9s) processes every digit.",
      spaceComplexity: "O(1) normally, O(n) if all 9s (new array needed)",
      spaceWhy: "Usually modifies in place; only allocates new array in the all-9s edge case.",
      weaknesses: [],
      mistakes: [
        {
          bug: "Forgot to handle the all-9s case (no new array creation)",
          why: "Would produce incorrect result for inputs like [9,9,9] - the carry needs an extra digit that doesn't exist in the original array size.",
        },
        {
          bug: "Didn't return immediately after incrementing a non-9 digit",
          why: "Would continue processing/carrying unnecessarily even when no more carry is needed.",
        },
      ],
      quiz: {
        question: "When do we need a new array of size n+1?",
        options: ["Always", "Only when ALL digits are 9 (cascading carry through everything)", "Never", "When first digit is 9"],
        answer: 1,
      },
    },
  ],
  visualSummary: "Right-to-left carry processing: O(n) time, O(1) space (except all-9s edge case).",
  fixTheCode: {
    brokenCode: `int[] plusOne(int[] digits) {
    int n = digits.length;

    for (int i = n - 1; i >= 0; i--) {
        if (digits[i] < 9) {
            digits[i]++;
            return digits;
        }
        digits[i] = 0;
    }

    return digits;  // BUG: doesn't handle all-9s case!
}`,
    bugs: [
      "Returns the original (now all-zero) digits array without adding the necessary leading 1.",
      "For input [9,9,9], incorrectly returns [0,0,0] instead of the correct [1,0,0,0].",
    ],
    fixedCode: `int[] plusOne(int[] digits) {
    int n = digits.length;

    for (int i = n - 1; i >= 0; i--) {
        if (digits[i] < 9) {
            digits[i]++;
            return digits;
        }
        digits[i] = 0;
    }

    int[] result = new int[n + 1];  // FIX: handle all-9s case
    result[0] = 1;
    return result;
}`,
    debugSteps: [
      "Broken: [9,9,9] returns [0,0,0] instead of correct [1,0,0,0]",
      "Fixed: correctly creates a new larger array when carry cascades through all digits",
    ],
  },
  timedMinutes: 10,
  timedPrompt: "Code Plus One with carry handling in 10 minutes.",
  masteryQuiz: [
    {
      category: "concept",
      question: "When is a new (larger) array needed?",
      options: ["Always", "Only when every digit was 9 (full cascade)", "Never", "When array length is 1"],
      answer: 1,
    },
  ],
  takeaways: [
    "Process right to left, handling carry when digit is 9.",
    "Return immediately once a non-9 digit is incremented (no more carry needed).",
    "All-9s case requires a new array one size larger, with leading 1.",
  ],
  relatedPatterns: [
    "Multiply Strings (similar digit-by-digit arithmetic simulation)",
  ],
};
