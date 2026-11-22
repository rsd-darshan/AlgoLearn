import type { GrindProblemContent } from "../types";

export const sumOfTwoIntegersGrind: GrindProblemContent = {
  slug: "sum-of-two-integers",
  pattern: "Bits",
  dataStructures: ["Bit Manipulation"],
  depth: "full",
  realWorldAnalogy: "Adding two numbers WITHOUT using the '+' operator - simulating how a computer's ALU actually adds in hardware: XOR gives the 'sum without carrying', AND (shifted left) gives 'what carries over', and you repeat combining these until there's no more carry left, exactly like manual binary addition.",
  analogy: "Calculate the sum of two integers a and b WITHOUT using the '+' or '-' operators.",
  intuition: "XOR simulates addition WITHOUT carry (1+1=0 in XOR, matching binary addition dropping the carry). AND followed by left-shift calculates the CARRY that needs to be added. Repeat: new a = XOR result, new b = carry, until carry becomes 0.",
  whyTricky: ["Requires understanding that XOR alone handles addition for bits that DON'T need carrying, while AND+shift specifically calculates what needs to carry over.", "Must loop until carry becomes 0 (repeatedly re-adding the carry might itself produce a new carry)."],
  hiddenClues: ["sum_without_carry = a ^ b.", "carry = (a & b) << 1.", "Repeat with a=sum_without_carry, b=carry until b (carry) becomes 0."],
  constraints: ["-1000 ≤ a, b ≤ 1000"],
  examples: [
    {
      input: "a = 1, b = 2",
      output: "3",
      explanation: "1(01) XOR 2(10) = 3(11), no carry needed in this case, done in one step.",
    },
  ],
  edgeCases: ["Negative numbers → two's complement representation handles this naturally in Java", "a or b is 0 → result is just the other number"],
  interviewerFocus: ["Explain why XOR gives 'sum without carry'.", "Why does AND followed by left-shift give the carry?"],
  whyBruteFirst: "This problem directly requires bit manipulation since '+' is forbidden - no simpler brute force alternative exists.",
  approaches: [
    {
      level: "optimal",
      title: "Optimal — XOR + Carry Simulation",
      intuition: "XOR computes each bit's sum ignoring carry (since 1+1 wraps to 0 in binary without carry). AND followed by left-shift computes what SHOULD carry to the next position. Repeatedly combine these until no carry remains.",
      whyBeginners: "This mimics exactly how you'd add two binary numbers by hand: XOR each column for the 'digit' result (ignoring carries for now), AND each column to find where a carry is generated, shift that carry over, and repeat the whole process with the new numbers until there's nothing left to carry.",
      theory: "O(1) in practice - bounded by the number of bits (32 for a standard int), so effectively constant time.",
      logicSteps: [
        "While b (carry) != 0:",
        "  sumWithoutCarry = a ^ b",
        "  carry = (a & b) << 1",
        "  a = sumWithoutCarry, b = carry",
        "Return a",
      ],
      code: `int getSum(int a, int b) {
    while (b != 0) {
        int sumWithoutCarry = a ^ b;
        int carry = (a & b) << 1;

        a = sumWithoutCarry;
        b = carry;
    }

    return a;
}`,
      codeAnnotations: [
        {
          line: "int sumWithoutCarry = a ^ b",
          why: "XOR gives the bitwise sum ignoring carry (matches binary addition dropping the carry bit).",
        },
        {
          line: "int carry = (a & b) << 1",
          why: "AND identifies positions where BOTH bits are 1 (carry needed); shift left moves that carry to the correct next position.",
        },
        {
          line: "a = sumWithoutCarry; b = carry;",
          why: "Repeat the process: treat the sum-so-far and the carry as two new numbers to combine, until carry becomes 0.",
        },
      ],
      dryRun: [
        {
          label: "a = 3 (011), b = 5 (101)",
          lines: [
            "iteration1: sumWithoutCarry=3^5=011^101=110(6). carry=(3&5)<<1=(001)<<1=010(2)",
            "  a=6, b=2",
            "",
            "iteration2: sumWithoutCarry=6^2=110^010=100(4). carry=(6&2)<<1=(010)<<1=100(4)",
            "  a=4, b=4",
            "",
            "iteration3: sumWithoutCarry=4^4=000(0). carry=(4&4)<<1=(100)<<1=1000(8)",
            "  a=0, b=8",
            "",
            "iteration4: sumWithoutCarry=0^8=1000(8). carry=(0&8)<<1=0",
            "  a=8, b=0",
            "",
            "b=0, loop ends. Return a=8 ✓ (3+5=8)",
          ],
        },
      ],
      timeComplexity: "O(1)",
      timeWhy: "Bounded by the number of bits in an integer (at most 32 iterations, typically fewer).",
      spaceComplexity: "O(1)",
      spaceWhy: "Only a few integer variables.",
      weaknesses: ["Conceptually requires understanding binary addition mechanics deeply."],
      mistakes: [
        {
          bug: "Forgot to shift the carry left before using it",
          why: "Carry from position i must move to position i+1 - without shifting, it would incorrectly be applied to the same position.",
        },
        {
          bug: "Used OR instead of AND for carry calculation",
          why: "Carry is only generated when BOTH bits are 1 (needs AND); OR would incorrectly trigger carry when only one bit is 1.",
        },
      ],
      quiz: {
        question: "Why does XOR give 'sum without carry'?",
        options: ["Random property", "1+1=10 in binary (carries), but 1 XOR 1=0, exactly matching the result if we ignore/drop the carry", "Not actually related to addition", "Coincidence"],
        answer: 1,
      },
      pausePrompt: "Trace getSum(-1, 1) - verify it correctly handles negative numbers via two's complement.",
    },
  ],
  visualSummary: "XOR (sum without carry) + AND-shift (carry) repeated until no carry remains: O(1) time.",
  fixTheCode: {
    brokenCode: `int getSum(int a, int b) {
    while (b != 0) {
        int sumWithoutCarry = a ^ b;
        int carry = a & b;  // BUG: missing left shift!

        a = sumWithoutCarry;
        b = carry;
    }

    return a;
}`,
    bugs: [
      "Doesn't shift the carry left by 1.",
      "Carry needs to move to the NEXT higher bit position - without shifting, it's incorrectly applied to the same position, causing wrong results or infinite loops.",
    ],
    fixedCode: `int getSum(int a, int b) {
    while (b != 0) {
        int sumWithoutCarry = a ^ b;
        int carry = (a & b) << 1;  // FIX: shift left

        a = sumWithoutCarry;
        b = carry;
    }

    return a;
}`,
    debugSteps: [
      "Broken: produces incorrect sums or potentially infinite loops due to misplaced carry",
      "Fixed: correctly shifts carry to the proper bit position, converging to the right answer",
    ],
  },
  timedMinutes: 20,
  timedPrompt: "Code the XOR+carry bit manipulation addition in 20 minutes.",
  masteryQuiz: [
    {
      category: "concept",
      question: "What does XOR compute in this algorithm?",
      options: ["The carry", "Sum of bits ignoring carry", "Product of bits", "Difference"],
      answer: 1,
    },
    {
      category: "technique",
      question: "Why shift the AND result left by 1?",
      options: ["Not necessary", "Carry must move to the next higher bit position", "Random requirement", "For sign handling"],
      answer: 1,
    },
  ],
  takeaways: [
    "XOR gives sum without carry; AND+left-shift gives the carry itself.",
    "Repeat combining these until carry becomes 0.",
    "Simulates exactly how binary addition works at the hardware level.",
  ],
  relatedPatterns: [
    "Single Number (different XOR application)",
  ],
};
