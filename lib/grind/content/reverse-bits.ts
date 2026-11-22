import type { GrindProblemContent } from "../types";

export const reverseBitsGrind: GrindProblemContent = {
  slug: "reverse-bits",
  pattern: "Bits",
  dataStructures: ["Bit Manipulation"],
  depth: "full",
  realWorldAnalogy: "Flipping a row of 32 light switches end-to-end, so the switch that was in position 0 (rightmost) moves to position 31 (leftmost), and vice versa - reversing the ENTIRE bit sequence of a 32-bit number.",
  analogy: "Reverse the bits of a given 32-bit unsigned integer.",
  intuition: "Process each of the 32 bits: extract the LAST bit of the input, place it at the CORRECT position (building from the most significant bit down) in the result, then shift input right and result left.",
  whyTricky: ["Must correctly build result from the opposite end - the FIRST bit extracted (originally the last bit) becomes the LAST bit of the result (most significant position first in the shifting process).", "Java's lack of true unsigned integers requires careful handling, though standard int operations work fine here."],
  hiddenClues: ["For each of 32 iterations: result = (result << 1) | (n & 1); n >>= 1.", "This naturally builds the reversed bit order by shifting result left each time BEFORE adding the new bit."],
  constraints: ["Input is a 32-bit unsigned integer"],
  examples: [
    {
      input: "n = 00000010100101000001111010011100 (binary)",
      output: "00111001011110000010100101000000 (binary)",
      explanation: "Bits reversed end-to-end.",
    },
  ],
  edgeCases: ["n=0 → result is 0", "n=all 1s → result is all 1s (unchanged, since reversal of uniform bits is itself)"],
  interviewerFocus: ["Explain why 'result = (result<<1) | (n&1)' correctly builds the reversed sequence.", "Why exactly 32 iterations?"],
  whyBruteFirst: "This problem directly requires bit-by-bit processing - no simpler alternative given we must reverse at the bit level.",
  approaches: [
    {
      level: "optimal",
      title: "Optimal — Bit-by-Bit Reversal",
      intuition: "For each of the 32 bit positions: extract the last bit of n, shift result left to make room, then OR in the extracted bit. This naturally builds the bits in reversed order.",
      whyBeginners: "Think of building the answer one bit at a time. Each time, make room at the END of your answer-so-far (shift left), then place whatever bit you just took from the FRONT of the remaining input. After 32 rounds, everything is perfectly reversed.",
      theory: "O(32) = O(1): fixed number of iterations.",
      logicSteps: [
        "result=0",
        "For 32 iterations: result = (result << 1) | (n & 1); n >>= 1",
        "Return result",
      ],
      code: `public int reverseBits(int n) {
    int result = 0;

    for (int i = 0; i < 32; i++) {
        result = (result << 1) | (n & 1);
        n >>= 1;
    }

    return result;
}`,
      codeAnnotations: [
        {
          line: "result = (result << 1) | (n & 1)",
          why: "Shift result left (make room at the end), then place the extracted last bit of n there.",
        },
        {
          line: "n >>= 1",
          why: "Move to the next bit of n (drop the one we just processed).",
        },
      ],
      dryRun: [
        {
          label: "n = 3 (binary ...00000011), simplified to 4-bit example: n=0011",
          lines: [
            "result=0000",
            "",
            "i=0: result=(0000<<1)|（0011&1=1)=0001. n=0011>>1=0001",
            "i=1: result=(0001<<1)|(0001&1=1)=0011. n=0001>>1=0000",
            "i=2: result=(0011<<1)|(0000&1=0)=0110. n=0000>>1=0000",
            "i=3: result=(0110<<1)|(0000&1=0)=1100. n=0000",
            "",
            "Result: 1100 (binary), which is the reverse of input 0011 ✓",
          ],
        },
      ],
      timeComplexity: "O(32) = O(1)",
      timeWhy: "Fixed 32 iterations regardless of input.",
      spaceComplexity: "O(1)",
      spaceWhy: "Only a few integer variables.",
      weaknesses: [],
      mistakes: [
        {
          bug: "Shifted result AFTER placing the bit instead of before",
          why: "Order matters: must make room (shift left) FIRST, then place the new bit - otherwise the bit ordering gets scrambled.",
        },
        {
          bug: "Used fewer or more than exactly 32 iterations",
          why: "Must process exactly all 32 bits of a standard integer for correct reversal.",
        },
      ],
      quiz: {
        question: "Why shift result left BEFORE OR-ing in the new bit?",
        options: ["Arbitrary order", "Makes room at the LEAST significant position for the newly extracted bit, building the reversed sequence correctly", "Doesn't matter", "Should be shifted after instead"],
        answer: 1,
      },
      pausePrompt: "Trace reverseBits with a simple 4-bit example like 1000 (should reverse to 0001).",
    },
  ],
  visualSummary: "Bit-by-bit extraction and placement: O(32) = O(1) time.",
  fixTheCode: {
    brokenCode: `public int reverseBits(int n) {
    int result = 0;

    for (int i = 0; i < 32; i++) {
        result = result | (n & 1);  // BUG: missing left shift!
        result <<= 1;  // BUG: shifting AFTER placing, wrong order!
        n >>= 1;
    }

    return result;
}`,
    bugs: [
      "Shifts result AFTER placing the bit instead of before.",
      "This scrambles the bit ordering - the shift should make room BEFORE adding the new bit, not after.",
    ],
    fixedCode: `public int reverseBits(int n) {
    int result = 0;

    for (int i = 0; i < 32; i++) {
        result = (result << 1) | (n & 1);  // FIX: shift first, then OR
        n >>= 1;
    }

    return result;
}`,
    debugSteps: [
      "Broken: produces incorrectly ordered bits due to wrong shift timing",
      "Fixed: correctly shifts to make room before placing each new bit",
    ],
  },
  timedMinutes: 15,
  timedPrompt: "Code bit-by-bit reversal in 15 minutes.",
  masteryQuiz: [
    {
      category: "concept",
      question: "Why exactly 32 iterations?",
      options: ["Arbitrary", "Standard integers have exactly 32 bits to reverse", "Could be any number", "Depends on input value"],
      answer: 1,
    },
  ],
  takeaways: [
    "Extract last bit of n, shift result left, OR in the extracted bit - repeat 32 times.",
    "Order matters: shift result BEFORE placing the new bit.",
    "O(1) time (fixed 32 iterations).",
  ],
  relatedPatterns: [
    "Number of 1 Bits (similar bit-by-bit processing)",
  ],
};
