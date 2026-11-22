import type { GrindProblemContent } from "../types";

export const powXNGrind: GrindProblemContent = {
  slug: "powx-n",
  pattern: "Fast Exp",
  dataStructures: ["Recursion", "Fast Exponentiation"],
  depth: "full",
  realWorldAnalogy: "Calculating compound interest over many years - instead of multiplying the rate by itself year after year (slow), use the trick of SQUARING: x^8 = (x^4)^2 = ((x^2)^2)^2, cutting the number of multiplications from 8 down to just 3 by repeatedly squaring and halving the exponent.",
  analogy: "Implement pow(x, n) - calculate x raised to the power n efficiently (n can be negative).",
  intuition: "Fast exponentiation (binary exponentiation): x^n = (x^(n/2))^2 if n is even, or x * (x^(n/2))^2 if n is odd (using integer division). This halves the problem size each recursive step, achieving O(log n) instead of O(n).",
  whyTricky: ["Must handle NEGATIVE exponents (x^-n = 1/x^n).", "Must handle the EVEN/ODD split correctly - odd requires one extra multiplication by x.", "Watch for integer overflow when negating n (Integer.MIN_VALUE has no positive counterpart)."],
  hiddenClues: ["halfPower = pow(x, n/2)", "If n even: result = halfPower * halfPower", "If n odd: result = halfPower * halfPower * x", "For negative n: compute pow(x, -n) then take reciprocal (1/result)."],
  constraints: ["-2^31 ≤ n ≤ 2^31-1", "-100 < x < 100"],
  examples: [
    {
      input: "x = 2.0, n = 10",
      output: "1024.0",
      explanation: "2^10 = 1024.",
    },
    {
      input: "x = 2.0, n = -2",
      output: "0.25",
      explanation: "2^-2 = 1/(2^2) = 1/4 = 0.25.",
    },
  ],
  edgeCases: ["n=0 → always 1 (any number to the power 0)", "n=Integer.MIN_VALUE → can't simply negate, causes overflow"],
  interviewerFocus: ["Why is repeated squaring O(log n) instead of O(n)?", "How handle the Integer.MIN_VALUE edge case for n?"],
  whyBruteFirst: "Brute: multiply x by itself n times in a loop = O(n). Optimal: fast exponentiation via repeated squaring = O(log n).",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — Repeated Multiplication",
      intuition: "Multiply x by itself n times in a simple loop.",
      whyBeginners: "Just multiply x by itself, n times in a row - straightforward but slow for large n.",
      theory: "O(n): n multiplications.",
      logicSteps: ["result=1", "Multiply result by x, n times"],
      code: `double myPow(double x, int n) {
    double result = 1.0;
    long absN = Math.abs((long) n);

    for (long i = 0; i < absN; i++) {
        result *= x;
    }

    return n < 0 ? 1 / result : result;
}`,
      codeAnnotations: [],
      dryRun: [],
      timeComplexity: "O(n)",
      timeWhy: "Linear number of multiplications.",
      spaceComplexity: "O(1)",
      spaceWhy: "Only a few variables.",
      weaknesses: ["Very slow for large n (e.g., n=2^31 would take billions of operations)."],
      mistakes: [],
      quiz: {
        question: "Can we compute this faster than O(n)?",
        options: ["No", "Yes, using fast exponentiation (repeated squaring) O(log n)", "Maybe", "Unlikely"],
        answer: 1,
      },
    },
    {
      level: "optimal",
      title: "Optimal — Fast Exponentiation (Repeated Squaring)",
      intuition: "x^n = (x^(n/2))^2 when n is even, or x * (x^(n/2))^2 when n is odd. This halves the exponent each step, achieving logarithmic time.",
      whyBeginners: "Instead of multiplying x by itself n times one at a time, use a shortcut: compute HALF the power, then just SQUARE that result. This cuts the work roughly in half at each step, snowballing into huge time savings.",
      theory: "O(log n): exponent halves each recursive call.",
      logicSteps: [
        "Handle negative n: compute pow(x, -n) then return 1/result (careful with Integer.MIN_VALUE)",
        "Base case: n==0, return 1",
        "Recursive: halfPower = myPow(x, n/2)",
        "If n even: return halfPower * halfPower",
        "If n odd: return halfPower * halfPower * x",
      ],
      code: `double myPow(double x, int n) {
    long N = n;  // Use long to safely handle Integer.MIN_VALUE negation
    if (N < 0) {
        x = 1 / x;
        N = -N;
    }

    return fastPow(x, N);
}

private double fastPow(double x, long n) {
    if (n == 0) return 1.0;

    double half = fastPow(x, n / 2);

    if (n % 2 == 0) {
        return half * half;
    } else {
        return half * half * x;
    }
}`,
      codeAnnotations: [
        {
          line: "long N = n; if (N < 0) { x = 1 / x; N = -N; }",
          why: "Convert to long FIRST to safely negate (avoids overflow for Integer.MIN_VALUE), then invert x and work with positive exponent.",
        },
        {
          line: "double half = fastPow(x, n / 2)",
          why: "Recursively compute HALF the power - this is the key insight that halves work each step.",
        },
        {
          line: "if (n % 2 == 0) return half * half; else return half * half * x;",
          why: "Even exponent: just square the half-result. Odd exponent: need one extra multiplication by x.",
        },
      ],
      dryRun: [
        {
          label: "x=2.0, n=10",
          lines: [
            "fastPow(2,10): half=fastPow(2,5)",
            "  fastPow(2,5): half=fastPow(2,2)",
            "    fastPow(2,2): half=fastPow(2,1)",
            "      fastPow(2,1): half=fastPow(2,0)=1. n odd: return 1*1*2=2",
            "    n even: return 2*2=4",
            "  n odd: return 4*4*2=32",
            "n even: return 32*32=1024",
            "",
            "Result: 1024.0 ✓",
          ],
        },
      ],
      timeComplexity: "O(log n)",
      timeWhy: "Exponent halves with each recursive call.",
      spaceComplexity: "O(log n)",
      spaceWhy: "Recursion stack depth proportional to log n.",
      weaknesses: ["Recursive approach uses O(log n) stack space; can be converted to iterative for O(1) space."],
      mistakes: [
        {
          bug: "Negated n directly as int before converting to long",
          why: "Integer.MIN_VALUE negated as int overflows (no positive int counterpart exists) - must convert to long FIRST.",
        },
        {
          bug: "Forgot the extra *x multiplication for odd exponents",
          why: "Odd exponents can't be evenly split into two halves - need one extra factor of x.",
        },
      ],
      quiz: {
        question: "Why convert n to long BEFORE negating?",
        options: ["Not necessary", "Integer.MIN_VALUE has no positive int equivalent (would overflow); long can hold it safely", "Performance only", "Style choice"],
        answer: 1,
      },
      pausePrompt: "Trace myPow(2.0, -3) and verify it gives 0.125.",
    },
  ],
  visualSummary: "Brute: repeated multiplication O(n). Optimal: fast exponentiation (repeated squaring) O(log n).",
  fixTheCode: {
    brokenCode: `double myPow(double x, int n) {
    if (n < 0) {
        x = 1 / x;
        n = -n;  // BUG: overflow if n == Integer.MIN_VALUE!
    }
    return fastPow(x, n);
}

private double fastPow(double x, int n) {
    if (n == 0) return 1.0;
    double half = fastPow(x, n / 2);
    return n % 2 == 0 ? half * half : half * half * x;
}`,
    bugs: [
      "Negates n directly as an int before checking for Integer.MIN_VALUE.",
      "Integer.MIN_VALUE (-2147483648) has no positive int equivalent - negating it causes integer overflow, silently producing the wrong (still negative) value.",
    ],
    fixedCode: `double myPow(double x, int n) {
    long N = n;  // FIX: convert to long first
    if (N < 0) {
        x = 1 / x;
        N = -N;
    }
    return fastPow(x, N);
}

private double fastPow(double x, long n) {
    if (n == 0) return 1.0;
    double half = fastPow(x, n / 2);
    return n % 2 == 0 ? half * half : half * half * x;
}`,
    debugSteps: [
      "Broken: myPow(2.0, Integer.MIN_VALUE) causes overflow, producing incorrect results",
      "Fixed: converting to long first safely handles the full range of int values including MIN_VALUE",
    ],
  },
  timedMinutes: 20,
  timedPrompt: "Code fast exponentiation in 20 minutes. Watch the Integer.MIN_VALUE edge case!",
  masteryQuiz: [
    {
      category: "concept",
      question: "Why is repeated squaring O(log n) instead of O(n)?",
      options: ["Random speedup", "Exponent is halved with EACH recursive call, giving logarithmic depth", "Not actually faster", "Only faster for even n"],
      answer: 1,
    },
    {
      category: "edge-case",
      question: "Why convert n to long before negating?",
      options: ["Not necessary", "Integer.MIN_VALUE can't be safely negated as an int (overflow)", "Performance reason", "Style preference"],
      answer: 1,
    },
  ],
  takeaways: [
    "Fast exponentiation: x^n = (x^(n/2))^2, with extra *x for odd n.",
    "Convert n to long before negating to safely handle Integer.MIN_VALUE.",
    "O(log n) time via halving the exponent each step.",
  ],
  relatedPatterns: [
    "Multiply Strings (different math simulation problem)",
  ],
};
