import type { GrindProblemContent } from "../types";

export const numberOf1BitsGrind: GrindProblemContent = {
  slug: "number-of-1-bits",
  pattern: "Bits",
  dataStructures: ["Bit Manipulation"],
  depth: "full",
  realWorldAnalogy: "Counting how many light switches are turned ON in a row of binary switches representing a number - check each bit position, or use the clever trick n & (n-1) which flips off the RIGHTMOST 'on' switch each time, letting you count in fewer steps.",
  analogy: "Write a function that returns the number of '1' bits in the binary representation of an unsigned integer (Hamming weight).",
  intuition: "Two approaches: (1) check each of 32 bits individually using shifts/masks. (2) Brian Kernighan's trick: n & (n-1) removes the LOWEST set bit each time, so counting iterations until n becomes 0 gives the count of 1-bits directly (faster when few bits are set).",
  whyTricky: ["Brian Kernighan's trick (n & (n-1)) is a clever optimization that isn't obvious - understanding WHY it clears the lowest set bit requires bit-level reasoning.", "Must handle unsigned integers correctly in Java (which only has signed types) - loop bounds matter."],
  hiddenClues: ["n & (n-1) clears the lowest set bit (turns the rightmost 1 into 0).", "Count iterations until n becomes 0 - that count equals the number of 1-bits."],
  constraints: ["Input is a 32-bit unsigned integer"],
  examples: [
    {
      input: "n = 11 (binary 1011)",
      output: "3",
      explanation: "Three 1-bits in binary representation 1011.",
    },
  ],
  edgeCases: ["n=0 → 0 bits set", "n=all 1s (0xFFFFFFFF) → 32 bits set"],
  interviewerFocus: ["Explain Brian Kernighan's trick - why does n & (n-1) clear the lowest set bit?", "Why is this trick faster for sparse bit patterns?"],
  whyBruteFirst: "Brute: check each of 32 bit positions individually = O(32) always. Optimal: Brian Kernighan's trick = O(number of set bits), faster when bits are sparse.",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — Check Each Bit Position",
      intuition: "For each of the 32 bit positions, check if that bit is set using a mask, count how many are set.",
      whyBeginners: "Go through all 32 possible switch positions one by one, checking if each is ON.",
      theory: "O(32) = O(1) constant, but always does all 32 checks regardless of actual bit count.",
      logicSteps: ["For i from 0 to 31: check if bit i is set (n & (1<<i)), increment count if so"],
      code: `int hammingWeight(int n) {
    int count = 0;
    for (int i = 0; i < 32; i++) {
        if ((n & (1 << i)) != 0) {
            count++;
        }
    }
    return count;
}`,
      codeAnnotations: [
        {
          line: "if ((n & (1 << i)) != 0)",
          why: "Check if bit at position i is set using a shifted mask.",
        },
      ],
      dryRun: [
        {
          label: "n = 11 (binary ...01011)",
          lines: [
            "i=0: 11 & 1 = 1, count=1",
            "i=1: 11 & 2 = 2, count=2",
            "i=2: 11 & 4 = 0, count stays 2",
            "i=3: 11 & 8 = 8, count=3",
            "i=4..31: all 0",
            "Return count=3 ✓",
          ],
        },
      ],
      timeComplexity: "O(32) = O(1)",
      timeWhy: "Always checks all 32 bit positions.",
      spaceComplexity: "O(1)",
      spaceWhy: "Only a counter.",
      weaknesses: ["Always does 32 iterations, even if the number has very few set bits."],
      mistakes: [],
      quiz: {
        question: "Can we do fewer iterations for numbers with few set bits?",
        options: ["No", "Yes, using Brian Kernighan's trick (n & (n-1))", "Maybe", "Unlikely"],
        answer: 1,
      },
    },
    {
      level: "optimal",
      title: "Optimal — Brian Kernighan's Algorithm",
      intuition: "n & (n-1) clears the LOWEST set bit of n. Repeatedly apply this until n becomes 0, counting iterations - this count equals the number of 1-bits, done in exactly as many steps as there are set bits.",
      whyBeginners: "There's a neat trick: subtracting 1 from a number flips all the trailing zeros to ones and the lowest 1 to a zero. ANDing with the original number then clears exactly that lowest 1-bit. Repeat until nothing's left - count how many times you did this.",
      theory: "O(number of set bits) - faster than O(32) when bits are sparse.",
      logicSteps: ["count=0", "While n != 0: n = n & (n-1) (clears lowest set bit), count++", "Return count"],
      code: `int hammingWeight(int n) {
    int count = 0;
    while (n != 0) {
        n = n & (n - 1);  // Clear the lowest set bit
        count++;
    }
    return count;
}`,
      codeAnnotations: [
        {
          line: "n = n & (n - 1)",
          why: "Subtracting 1 flips trailing zeros to ones and the lowest 1 to 0; ANDing with original clears exactly that lowest set bit.",
        },
      ],
      dryRun: [
        {
          label: "n = 11 (binary 1011)",
          lines: [
            "n=1011, n-1=1010. n&(n-1)=1011&1010=1010. count=1",
            "n=1010, n-1=1001. n&(n-1)=1010&1001=1000. count=2",
            "n=1000, n-1=0111. n&(n-1)=1000&0111=0000. count=3",
            "n=0, loop ends",
            "Return count=3 ✓ (only 3 iterations, matching the 3 set bits)",
          ],
        },
      ],
      timeComplexity: "O(k) where k = number of set bits",
      timeWhy: "Each iteration removes exactly one set bit; loop runs exactly k times.",
      spaceComplexity: "O(1)",
      spaceWhy: "Only a counter and the number itself.",
      weaknesses: ["Slightly less intuitive than the straightforward bit-checking approach."],
      mistakes: [
        {
          bug: "Used n = n & (n+1) instead of n & (n-1)",
          why: "n-1 specifically flips the trailing zeros and lowest 1-bit in the way needed for this trick to work.",
        },
      ],
      quiz: {
        question: "Why does n & (n-1) clear the lowest set bit?",
        options: ["Random property", "n-1 flips all trailing zeros to 1 and the lowest 1 to 0; ANDing with n then zeros out exactly that lowest 1-bit", "Coincidence", "Not actually true"],
        answer: 1,
      },
    },
  ],
  visualSummary: "Brute: check all 32 bits O(32). Optimal: Brian Kernighan's O(k) where k=set bits.",
  fixTheCode: {
    brokenCode: `int hammingWeight(int n) {
    int count = 0;
    while (n != 0) {
        n = n & (n + 1);  // BUG: should be n-1, not n+1!
        count++;
    }
    return count;
}`,
    bugs: [
      "Uses n+1 instead of n-1.",
      "This doesn't correctly clear the lowest set bit - produces incorrect counts and potentially infinite loops for certain bit patterns.",
    ],
    fixedCode: `int hammingWeight(int n) {
    int count = 0;
    while (n != 0) {
        n = n & (n - 1);  // FIX: n-1
        count++;
    }
    return count;
}`,
    debugSteps: [
      "Broken: produces incorrect bit counts due to wrong arithmetic operation",
      "Fixed: correctly clears the lowest set bit each iteration",
    ],
  },
  timedMinutes: 10,
  timedPrompt: "Code Brian Kernighan's algorithm in 10 minutes.",
  masteryQuiz: [
    {
      category: "concept",
      question: "What does n & (n-1) do?",
      options: ["Sets all bits", "Clears the lowest set bit", "Doubles n", "Clears all bits"],
      answer: 1,
    },
  ],
  takeaways: [
    "Brian Kernighan's trick: n & (n-1) clears the lowest set bit.",
    "Loop runs exactly as many times as there are set bits - efficient for sparse bit patterns.",
  ],
  relatedPatterns: [
    "Counting Bits (uses similar bit manipulation, DP-based)",
    "Single Number (different bit trick, XOR-based)",
  ],
};
