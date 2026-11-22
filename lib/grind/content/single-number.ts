import type { GrindProblemContent } from "../types";

export const singleNumberGrind: GrindProblemContent = {
  slug: "single-number",
  pattern: "XOR",
  dataStructures: ["Bit Manipulation", "XOR"],
  depth: "full",
  realWorldAnalogy: "Finding the one odd sock in a pile where every other sock has an exact matching pair. XOR has a magical property: XOR-ing any number with itself gives 0, and XOR-ing with 0 gives the number back - so if you XOR EVERYTHING together, all the paired numbers cancel out, leaving only the lonely unpaired one.",
  analogy: "Given an array where every element appears TWICE except one, find that single element. Must run in O(n) time, O(1) space.",
  intuition: "XOR all elements together. Since a XOR a = 0 and a XOR 0 = a, all paired numbers cancel out to 0, leaving only the single unpaired number.",
  whyTricky: ["The O(1) space constraint rules out HashSet/HashMap approaches - must use the XOR bit trick instead.", "Requires knowing XOR's special properties: self-canceling and identity with 0."],
  hiddenClues: ["result = 0; for each num: result ^= num.", "Paired numbers XOR to 0 and vanish; the single number survives XORed with 0 (itself)."],
  constraints: ["1 ≤ nums.length ≤ 3×10^4", "Every element appears exactly twice except one"],
  examples: [
    {
      input: "nums = [4,1,2,1,2]",
      output: "4",
      explanation: "1 and 2 each appear twice (cancel out), 4 is alone.",
    },
  ],
  edgeCases: ["Single element array → that element is the answer trivially"],
  interviewerFocus: ["Why does XOR-ing everything work?", "Why can't we use a HashSet given the O(1) space constraint?"],
  whyBruteFirst: "Brute: HashMap counting occurrences = O(n) space. Optimal: XOR all elements = O(1) space.",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — HashMap Counting",
      intuition: "Count occurrences of each number, return the one with count 1.",
      whyBeginners: "Keep a tally of how many times each number appears, find the one that only shows up once.",
      theory: "O(n) time, O(n) space.",
      logicSteps: ["Count each number's occurrences in a HashMap", "Find the number with count == 1"],
      code: `int singleNumber(int[] nums) {
    Map<Integer, Integer> count = new HashMap<>();
    for (int num : nums) {
        count.merge(num, 1, Integer::sum);
    }

    for (Map.Entry<Integer, Integer> entry : count.entrySet()) {
        if (entry.getValue() == 1) return entry.getKey();
    }

    return -1;
}`,
      codeAnnotations: [],
      dryRun: [],
      timeComplexity: "O(n)",
      timeWhy: "Single pass to count, single pass to find.",
      spaceComplexity: "O(n)",
      spaceWhy: "HashMap stores all unique elements.",
      weaknesses: ["Uses O(n) space - doesn't meet the O(1) space requirement."],
      mistakes: [],
      quiz: {
        question: "Can we achieve O(1) space instead?",
        options: ["No", "Yes, using XOR's self-canceling property", "Maybe", "Unlikely"],
        answer: 1,
      },
    },
    {
      level: "optimal",
      title: "Optimal — XOR All Elements",
      intuition: "XOR every element together. Paired numbers cancel to 0 (a^a=0); the lone number survives XORed with 0 (a^0=a).",
      whyBeginners: "XOR-ing a number with itself always gives 0 - like two matching socks canceling out. XOR-ing with 0 gives back the same number. XOR everything together, and only the unpaired number is left standing.",
      theory: "O(n) time, O(1) space.",
      logicSteps: ["result = 0", "For each num: result ^= num", "Return result"],
      code: `int singleNumber(int[] nums) {
    int result = 0;
    for (int num : nums) {
        result ^= num;
    }
    return result;
}`,
      codeAnnotations: [
        {
          line: "result ^= num",
          why: "XOR accumulates: paired numbers cancel to 0, single number survives.",
        },
      ],
      dryRun: [
        {
          label: "nums = [4,1,2,1,2]",
          lines: [
            "result=0",
            "result^=4 → result=4",
            "result^=1 → result=4^1=5",
            "result^=2 → result=5^2=7",
            "result^=1 → result=7^1=6",
            "result^=2 → result=6^2=4",
            "",
            "Return 4 ✓ (1 and 2 canceled out via XOR)",
          ],
        },
      ],
      timeComplexity: "O(n)",
      timeWhy: "Single pass through the array.",
      spaceComplexity: "O(1)",
      spaceWhy: "Only one accumulator variable.",
      weaknesses: [],
      mistakes: [
        {
          bug: "Used addition/subtraction instead of XOR",
          why: "Only XOR has the specific self-canceling property (a^a=0) needed here.",
        },
      ],
      quiz: {
        question: "Why does XOR-ing everything leave only the single number?",
        options: ["Coincidence", "a^a=0 (pairs cancel), a^0=a (identity) - so all pairs vanish, leaving just the unpaired element", "Random property", "Not actually guaranteed"],
        answer: 1,
      },
    },
  ],
  visualSummary: "Brute: HashMap counting O(n) space. Optimal: XOR all elements O(1) space.",
  fixTheCode: {
    brokenCode: `int singleNumber(int[] nums) {
    int result = 0;
    for (int num : nums) {
        result += num;  // BUG: should be XOR, not addition!
    }
    return result;
}`,
    bugs: [
      "Uses addition instead of XOR.",
      "Addition doesn't have the self-canceling property needed - paired numbers would just sum up incorrectly instead of canceling.",
    ],
    fixedCode: `int singleNumber(int[] nums) {
    int result = 0;
    for (int num : nums) {
        result ^= num;  // FIX: XOR
    }
    return result;
}`,
    debugSteps: [
      "Broken: returns sum of all elements instead of the single unpaired one",
      "Fixed: correctly uses XOR to cancel out paired elements",
    ],
  },
  timedMinutes: 10,
  timedPrompt: "Code the XOR solution in 10 minutes.",
  masteryQuiz: [
    {
      category: "concept",
      question: "What is a XOR a?",
      options: ["a", "0", "1", "undefined"],
      answer: 1,
    },
    {
      category: "concept",
      question: "What is a XOR 0?",
      options: ["0", "a", "1", "undefined"],
      answer: 1,
    },
  ],
  takeaways: [
    "XOR all elements: a^a=0 cancels pairs, a^0=a preserves the single number.",
    "O(n) time, O(1) space - elegant bit manipulation trick.",
  ],
  relatedPatterns: [
    "Missing Number (similar XOR technique)",
    "Sum of Two Integers (bit manipulation for arithmetic)",
  ],
};
