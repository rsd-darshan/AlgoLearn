import type { GrindProblemContent } from "../types";

export const reverseIntegerGrind: GrindProblemContent = {
  slug: "reverse-integer",
  pattern: "Math",
  dataStructures: ["Math", "Overflow Detection"],
  depth: "full",
  realWorldAnalogy: "Reading a number backwards, digit by digit, like reading '123' as '321' - but you must watch out for the number becoming too BIG to fit in a standard 32-bit integer once reversed, and stop/return 0 if that would happen (like a odometer that can't go past its maximum display).",
  analogy: "Given a signed 32-bit integer, reverse its digits. Return 0 if the reversed number overflows the 32-bit signed integer range.",
  intuition: "Extract digits one at a time using %10 and /10 (standard digit extraction). Build the reversed number by repeatedly multiplying by 10 and adding the new digit. CRITICALLY, check for overflow BEFORE it happens (not after), since overflow itself would corrupt the check.",
  whyTricky: ["Overflow must be checked BEFORE multiplying/adding, not after - once overflow happens in a 32-bit int, the value wraps around and can't be reliably detected afterward.", "Must handle negative numbers correctly (sign preservation through the digit-extraction process)."],
  hiddenClues: ["Compare against Integer.MAX_VALUE/10 and Integer.MIN_VALUE/10 BEFORE multiplying, to predict overflow in advance.", "If reversed > MAX/10 (or == MAX/10 and next digit > 7), overflow would occur - return 0 preemptively."],
  constraints: ["-2^31 ≤ x ≤ 2^31 - 1"],
  examples: [
    {
      input: "x = 123",
      output: "321",
      explanation: "Simple digit reversal.",
    },
    {
      input: "x = 1534236469",
      output: "0",
      explanation: "Reversed would be 9646324351, which overflows 32-bit int range - return 0.",
    },
  ],
  edgeCases: ["Negative numbers → sign preserved through reversal", "Numbers ending in 0 → leading zeros naturally dropped in reversed result"],
  interviewerFocus: ["Why must overflow be checked BEFORE the operation, not after?", "How derive the specific overflow-check condition?"],
  whyBruteFirst: "Brute: convert to string, reverse, parse back to long, check bounds = O(log n) but uses string conversion and larger data type. Optimal: pure digit-by-digit math with pre-emptive overflow checking = O(log n) without string/long conversion.",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — String Conversion with Long Check",
      intuition: "Convert the number to a string, reverse it, parse back to a LONG (larger range), then check if it fits in int range.",
      whyBeginners: "Turn the number into text, flip the text, turn it back into a number, and just check if it's still small enough to be a normal 32-bit number.",
      theory: "O(log n): proportional to the number of digits.",
      logicSteps: ["Convert to string (handle negative sign separately)", "Reverse the string", "Parse back to long", "Check if within int range, return 0 if not"],
      code: `int reverse(int x) {
    boolean negative = x < 0;
    String s = Long.toString(Math.abs((long) x));
    String reversed = new StringBuilder(s).reverse().toString();

    long result = Long.parseLong(reversed);
    if (negative) result = -result;

    if (result > Integer.MAX_VALUE || result < Integer.MIN_VALUE) {
        return 0;
    }

    return (int) result;
}`,
      codeAnnotations: [],
      dryRun: [],
      timeComplexity: "O(log n)",
      timeWhy: "Proportional to the number of digits.",
      spaceComplexity: "O(log n)",
      spaceWhy: "String storage for digits.",
      weaknesses: ["Uses string conversion and long arithmetic - some interviewers may want a pure integer-math solution without these 'crutches'."],
      mistakes: [],
      quiz: {
        question: "Can we solve this with pure integer math, no strings or long?",
        options: ["No", "Yes, using digit extraction with pre-emptive overflow checking", "Maybe", "Unlikely"],
        answer: 1,
      },
    },
    {
      level: "optimal",
      title: "Optimal — Digit Extraction with Preemptive Overflow Check",
      intuition: "Extract digits using %10 and /10. Build reversed number via result*10+digit. CRITICALLY check for overflow BEFORE performing the multiply/add, since checking AFTER is unreliable (overflow already corrupted the value).",
      whyBeginners: "Peel off digits from the end of the number one at a time, building up your reversed number step by step. But before adding each new digit, do a quick 'would this push us over the edge?' check - if so, bail out immediately with 0.",
      theory: "O(log n): proportional to the number of digits, pure integer arithmetic.",
      logicSteps: [
        "result = 0",
        "While x != 0:",
        "  digit = x % 10, x /= 10",
        "  Check overflow: if result > MAX/10 OR (result==MAX/10 AND digit>7), return 0 (similar check for MIN)",
        "  result = result * 10 + digit",
        "Return result",
      ],
      code: `int reverse(int x) {
    int result = 0;

    while (x != 0) {
        int digit = x % 10;
        x /= 10;

        // Check overflow BEFORE multiplying/adding
        if (result > Integer.MAX_VALUE / 10 ||
            (result == Integer.MAX_VALUE / 10 && digit > 7)) {
            return 0;
        }
        if (result < Integer.MIN_VALUE / 10 ||
            (result == Integer.MIN_VALUE / 10 && digit < -8)) {
            return 0;
        }

        result = result * 10 + digit;
    }

    return result;
}`,
      codeAnnotations: [
        {
          line: "int digit = x % 10; x /= 10;",
          why: "Standard digit extraction: last digit via modulo, remove it via integer division.",
        },
        {
          line: "if (result > Integer.MAX_VALUE / 10 || (result == Integer.MAX_VALUE / 10 && digit > 7))",
          why: "Predict overflow BEFORE it happens: if result already exceeds MAX/10, multiplying by 10 would overflow. The == case checks the boundary digit precisely (MAX_VALUE ends in 7).",
        },
        {
          line: "result = result * 10 + digit",
          why: "Build the reversed number: shift existing digits left (×10) and add the new digit.",
        },
      ],
      dryRun: [
        {
          label: "x = 123",
          lines: [
            "result=0",
            "",
            "digit=123%10=3, x=123/10=12. Check overflow: 0>214748364? NO. result=0*10+3=3",
            "digit=12%10=2, x=12/10=1. Check: 3>214748364? NO. result=3*10+2=32",
            "digit=1%10=1, x=1/10=0. Check: 32>214748364? NO. result=32*10+1=321",
            "",
            "x=0, loop ends. Return 321 ✓",
          ],
        },
      ],
      timeComplexity: "O(log n)",
      timeWhy: "Number of iterations equals number of digits in x.",
      spaceComplexity: "O(1)",
      spaceWhy: "Only integer variables, no string/array storage.",
      weaknesses: ["The overflow-check condition is intricate and easy to get subtly wrong."],
      mistakes: [
        {
          bug: "Checked for overflow AFTER computing result*10+digit",
          why: "Once overflow occurs in a 32-bit int, the value wraps around unpredictably - checking after is unreliable; must predict BEFORE the operation.",
        },
        {
          bug: "Used a long variable for result to avoid overflow, then cast down without checking properly",
          why: "While this can work if done carefully, it's easy to introduce bugs if the final range check isn't precise; the pure-int preemptive check is the 'gold standard' expected in interviews.",
        },
      ],
      quiz: {
        question: "Why must overflow be checked BEFORE the multiply/add operation?",
        options: ["Style preference", "Once a 32-bit int overflows, the value wraps around unpredictably, making after-the-fact detection unreliable", "Not actually necessary", "Same either way"],
        answer: 1,
      },
      pausePrompt: "Trace reverse(-2147483648) (Integer.MIN_VALUE) - does it correctly return 0?",
    },
  ],
  visualSummary: "Brute: string+long conversion O(log n) with extra space. Optimal: pure digit math with preemptive overflow check O(log n), O(1) space.",
  fixTheCode: {
    brokenCode: `int reverse(int x) {
    int result = 0;

    while (x != 0) {
        int digit = x % 10;
        x /= 10;

        result = result * 10 + digit;  // BUG: no overflow check before this!

        if (result > Integer.MAX_VALUE || result < Integer.MIN_VALUE) {
            return 0;  // Too late - overflow already happened!
        }
    }

    return result;
}`,
    bugs: [
      "Checks for overflow AFTER the multiply/add operation, not before.",
      "Once result*10+digit overflows a 32-bit int, the value has ALREADY wrapped around incorrectly - the subsequent check against MAX/MIN_VALUE can't reliably detect this since result is now a corrupted (wrapped) value, not actually exceeding int bounds anymore.",
    ],
    fixedCode: `int reverse(int x) {
    int result = 0;

    while (x != 0) {
        int digit = x % 10;
        x /= 10;

        // FIX: check overflow BEFORE the operation
        if (result > Integer.MAX_VALUE / 10 ||
            (result == Integer.MAX_VALUE / 10 && digit > 7)) {
            return 0;
        }
        if (result < Integer.MIN_VALUE / 10 ||
            (result == Integer.MIN_VALUE / 10 && digit < -8)) {
            return 0;
        }

        result = result * 10 + digit;
    }

    return result;
}`,
    debugSteps: [
      "Broken: x=1534236469 (reverses to something exceeding int range) silently wraps around to a wrong (incorrect sign or magnitude) value instead of returning 0",
      "Fixed: correctly predicts and prevents overflow BEFORE it corrupts the result",
    ],
  },
  timedMinutes: 20,
  timedPrompt: "Code the preemptive overflow-checking digit reversal in 20 minutes. This completes the ENTIRE curriculum!",
  masteryQuiz: [
    {
      category: "concept",
      question: "Why check overflow BEFORE the multiply/add, not after?",
      options: ["Style choice", "Once overflow occurs in a 32-bit int, the value wraps around unpredictably and can't be reliably detected afterward", "No real difference", "After-check is actually more accurate"],
      answer: 1,
    },
  ],
  takeaways: [
    "Extract digits via %10 and /10; build reversed number via result*10+digit.",
    "MUST check for overflow BEFORE performing the operation that would cause it.",
    "O(log n) time, O(1) space - pure integer arithmetic without string/long conversion.",
  ],
  relatedPatterns: [
    "Plus One (similar digit-by-digit arithmetic)",
    "Palindrome Number (related digit manipulation)",
  ],
};
