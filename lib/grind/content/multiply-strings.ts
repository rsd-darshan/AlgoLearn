import type { GrindProblemContent } from "../types";

export const multiplyStringsGrind: GrindProblemContent = {
  slug: "multiply-strings",
  pattern: "Math",
  dataStructures: ["Array", "Math Simulation"],
  depth: "full",
  realWorldAnalogy: "Multiplying two very large numbers by hand (like on paper), digit by digit, exactly the way you learned in grade school - since the numbers are too big to fit in normal integer types, simulate the multiplication using arrays and manual carry-handling.",
  analogy: "Given two numbers represented as strings, multiply them and return the product, also as a string (without using built-in big-integer libraries).",
  intuition: "Simulate grade-school multiplication: multiply each digit of num1 with each digit of num2, placing results in the correct position of a result array (position i+j and i+j+1), then handle carries at the end.",
  whyTricky: ["Key insight for digit positioning: multiplying digit at position i (from num1) with digit at position j (from num2) contributes to positions i+j and i+j+1 in the result array.", "Must handle carries properly across the ENTIRE result array after all multiplications, not just locally."],
  hiddenClues: ["Result array size = num1.length + num2.length (maximum possible digits).", "For each pair (i,j): product = digit1*digit2 + existing_value_at[i+j+1]. Place product%10 at [i+j+1], carry product/10 added to [i+j].", "Skip leading zeros in the final result."],
  constraints: ["1 ≤ num1.length, num2.length ≤ 200", "Numbers don't contain leading zeros except '0' itself"],
  examples: [
    {
      input: 'num1 = "123", num2 = "456"',
      output: '"56088"',
      explanation: "123 × 456 = 56088, computed via digit-by-digit simulation.",
    },
  ],
  edgeCases: ["Either number is '0' → result is '0'", "Very large numbers exceeding long range → why string simulation is necessary"],
  interviewerFocus: ["Why does digit i × digit j contribute to positions i+j and i+j+1?", "How handle the final carry propagation and leading zeros?"],
  whyBruteFirst: "This problem directly requires digit-by-digit simulation - no simpler brute force exists given the constraint of not using built-in big-integer support.",
  approaches: [
    {
      level: "optimal",
      title: "Optimal — Digit-by-Digit Simulation",
      intuition: "Create a result array of size m+n. For each pair of digits (from num1 and num2), compute their product and add to the appropriate position, handling carries. Positions: digit i (from num1, right-to-left) times digit j (from num2, right-to-left) affects result positions (i+j) and (i+j+1).",
      whyBeginners: "Just like doing long multiplication on paper: multiply each digit pair, write down results in the right place value column, carry over when a column exceeds 9, and read off the final answer.",
      theory: "O(m×n): every pair of digits multiplied once.",
      logicSteps: [
        "Create result array of size num1.length + num2.length, initialized to 0",
        "For each digit i in num1 (right to left), each digit j in num2 (right to left):",
        "  product = digit_i * digit_j + result[i+j+1] (existing value)",
        "  result[i+j+1] = product % 10",
        "  result[i+j] += product / 10 (carry)",
        "Convert result array to string, skipping leading zeros",
      ],
      code: `String multiply(String num1, String num2) {
    int m = num1.length(), n = num2.length();
    int[] result = new int[m + n];

    for (int i = m - 1; i >= 0; i--) {
        for (int j = n - 1; j >= 0; j--) {
            int digit1 = num1.charAt(i) - '0';
            int digit2 = num2.charAt(j) - '0';

            int product = digit1 * digit2 + result[i + j + 1];

            result[i + j + 1] = product % 10;
            result[i + j] += product / 10;
        }
    }

    // Build string, skipping leading zeros
    StringBuilder sb = new StringBuilder();
    for (int num : result) {
        if (!(sb.length() == 0 && num == 0)) {
            sb.append(num);
        }
    }

    return sb.length() == 0 ? "0" : sb.toString();
}`,
      codeAnnotations: [
        {
          line: "int product = digit1 * digit2 + result[i + j + 1]",
          why: "Add to EXISTING value at that position (from previous digit-pair multiplications), not overwrite.",
        },
        {
          line: "result[i + j + 1] = product % 10; result[i + j] += product / 10;",
          why: "Standard digit-place arithmetic: keep the ones digit here, carry the rest to the NEXT (more significant) position.",
        },
        {
          line: "if (!(sb.length() == 0 && num == 0))",
          why: "Skip leading zeros in the final result (but keep internal/trailing zeros).",
        },
      ],
      dryRun: [
        {
          label: 'num1 = "12", num2 = "34"',
          lines: [
            "result=[0,0,0,0] (size 2+2=4)",
            "",
            "i=1('2'),j=1('4'): product=2*4+result[3]=8+0=8. result[3]=8%10=8, result[2]+=8/10=0",
            "  result=[0,0,0,8]",
            "",
            "i=1('2'),j=0('3'): product=2*3+result[2]=6+0=6. result[2]=6%10=6, result[1]+=6/10=0",
            "  result=[0,0,6,8]",
            "",
            "i=0('1'),j=1('4'): product=1*4+result[2]=4+6=10. result[2]=10%10=0, result[1]+=10/10=1",
            "  result=[0,1,0,8]",
            "",
            "i=0('1'),j=0('3'): product=1*3+result[1]=3+1=4. result[1]=4%10=4, result[0]+=4/10=0",
            "  result=[0,4,0,8]",
            "",
            "Build string: skip leading 0, get '408'",
            "",
            "Return '408' ✓ (12×34=408)",
          ],
        },
      ],
      timeComplexity: "O(m × n)",
      timeWhy: "Every pair of digits (one from each number) multiplied exactly once.",
      spaceComplexity: "O(m + n)",
      spaceWhy: "Result array of size m+n.",
      weaknesses: ["Conceptually requires understanding the position-mapping formula (i+j, i+j+1)."],
      mistakes: [
        {
          bug: "Used result[i+j] and result[i+j-1] instead of result[i+j+1] and result[i+j]",
          why: "Off-by-one error in position mapping - digit i (from num1) times digit j (from num2) specifically affects positions i+j and i+j+1.",
        },
        {
          bug: "Overwrote result[i+j+1] instead of adding to existing value",
          why: "Multiple digit-pairs can contribute to the SAME position; must accumulate, not overwrite.",
        },
      ],
      quiz: {
        question: "Why does digit i (num1) times digit j (num2) affect positions i+j and i+j+1?",
        options: ["Arbitrary formula", "Place value arithmetic: multiplying digits at these positions produces a result spanning exactly two adjacent output positions", "Random convention", "Should be i+j only"],
        answer: 1,
      },
      pausePrompt: "Trace multiply('9', '9') by hand - verify you get '81'.",
    },
  ],
  visualSummary: "Digit-by-digit simulation with position mapping (i+j, i+j+1): O(m×n) time.",
  fixTheCode: {
    brokenCode: `String multiply(String num1, String num2) {
    int m = num1.length(), n = num2.length();
    int[] result = new int[m + n];

    for (int i = m - 1; i >= 0; i--) {
        for (int j = n - 1; j >= 0; j--) {
            int digit1 = num1.charAt(i) - '0';
            int digit2 = num2.charAt(j) - '0';

            // BUG: overwrites instead of adding to existing value!
            int product = digit1 * digit2;
            result[i + j + 1] = product % 10;
            result[i + j] += product / 10;
        }
    }

    StringBuilder sb = new StringBuilder();
    for (int num : result) {
        if (!(sb.length() == 0 && num == 0)) sb.append(num);
    }
    return sb.length() == 0 ? "0" : sb.toString();
}`,
    bugs: [
      "Doesn't add existing result[i+j+1] value before computing product.",
      "Loses accumulated contributions from previous digit-pair multiplications that also map to this same position.",
    ],
    fixedCode: `String multiply(String num1, String num2) {
    int m = num1.length(), n = num2.length();
    int[] result = new int[m + n];

    for (int i = m - 1; i >= 0; i--) {
        for (int j = n - 1; j >= 0; j--) {
            int digit1 = num1.charAt(i) - '0';
            int digit2 = num2.charAt(j) - '0';

            // FIX: add to existing value at that position
            int product = digit1 * digit2 + result[i + j + 1];
            result[i + j + 1] = product % 10;
            result[i + j] += product / 10;
        }
    }

    StringBuilder sb = new StringBuilder();
    for (int num : result) {
        if (!(sb.length() == 0 && num == 0)) sb.append(num);
    }
    return sb.length() == 0 ? "0" : sb.toString();
}`,
    debugSteps: [
      "Broken: multiply('123','456') produces incorrect result since multiple contributions to the same position overwrite each other",
      "Fixed: correctly accumulates all contributions to each position before computing final digit and carry",
    ],
  },
  timedMinutes: 30,
  timedPrompt: "Code the digit-by-digit multiplication simulation in 30 minutes.",
  masteryQuiz: [
    {
      category: "concept",
      question: "Result array size for multiplying an m-digit and n-digit number?",
      options: ["max(m,n)", "m+n", "m*n", "m+n-1"],
      answer: 1,
    },
    {
      category: "technique",
      question: "Digit i (num1) times digit j (num2) affects which positions?",
      options: ["i+j only", "i+j and i+j+1", "i*j only", "i-j and i+j"],
      answer: 1,
    },
  ],
  takeaways: [
    "Simulate grade-school multiplication with a result array of size m+n.",
    "Digit i × digit j contributes to positions i+j and i+j+1.",
    "Must ADD to existing position values (multiple contributions accumulate), not overwrite.",
  ],
  relatedPatterns: [
    "Plus One (similar digit-array arithmetic simulation)",
    "Add Two Numbers (similar carry-handling arithmetic)",
  ],
};
