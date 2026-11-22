import type { GrindProblemContent } from "../types";

export const twoSumGrind: GrindProblemContent = {
  slug: "two-sum",
  pattern: "Hash Map",
  depth: "full",
  analogy:
    "You have a list of prices on receipts. You need two receipts that add up to exactly $100. Instead of checking every pair, you ask: for this receipt, what partner amount would I need?",
  intuition:
    "Given nums and target, return indices i and j where nums[i] + nums[j] == target. Exactly one solution exists. You may not use the same element twice.",
  whyTricky: [
    "Storing values vs storing indices confuses beginners.",
    "Inserting before checking can make an element pair with itself.",
    "Brute force is easy to code but too slow — interview expects the map.",
  ],
  hiddenClues: [
    "Complement = target - current value.",
    "Need index back — map value → index.",
    "One pass is enough if you check before insert.",
  ],
  approaches: [
    {
      level: "brute",
      title: "Brute Force — every pair",
      intuition: "Try all pairs (i, j) where i < j. Return when sum equals target.",
      whyBeginners: "Direct translation of find two numbers that add to target.",
      theory: "Nested loops over indices.",
      logicSteps: ["for i", "  for j > i", "    if nums[i]+nums[j]==target return [i,j]"],
      code: `int[] twoSumBrute(int[] nums, int target) {
    for (int i = 0; i < nums.length; i++) {
        for (int j = i + 1; j < nums.length; j++) {
            if (nums[i] + nums[j] == target) {
                return new int[]{i, j};
            }
        }
    }
    return new int[]{-1, -1};
}`,
      codeAnnotations: [
        { line: "j = i + 1", why: "Each pair once; never reuse same index." },
      ],
      dryRun: [
        { label: "nums=[2,7,11,15], target=9", lines: ["i=0,j=1: 2+7=9 → return [0,1]"] },
      ],
      timeComplexity: "O(n²)",
      timeWhy: "All pairs checked.",
      spaceComplexity: "O(1)",
      spaceWhy: "Only indices.",
      weaknesses: ["Slow"],
      mistakes: [{ bug: "j starts at 0", why: "Same index used twice." }],
      quiz: {
        question: "Brute force time?",
        options: ["O(n)", "O(n²)", "O(log n)", "O(1)"],
        answer: 1,
      },
    },
    {
      level: "optimal",
      title: "Optimal — one-pass HashMap",
      intuition:
        "While scanning, compute need = target - nums[i]. If need is in map, return. Else store nums[i] → i.",
      whyBeginners:
        "After brute force hurts on large n, you ask how to avoid re-scanning — map gives O(1) lookup.",
      theory: "Map stores value → index for elements already seen.",
      logicSteps: [
        "For each index i and value x = nums[i]",
        "  need = target - x",
        "  if map has need, return [map.get(need), i]",
        "  else map.put(x, i)",
      ],
      code: `int[] twoSum(int[] nums, int target) {
    Map<Integer, Integer> seen = new HashMap<>();
    for (int i = 0; i < nums.length; i++) {
        int need = target - nums[i];
        if (seen.containsKey(need)) {
            return new int[]{seen.get(need), i};
        }
        seen.put(nums[i], i);
    }
    return new int[]{-1, -1};
}`,
      codeAnnotations: [
        { line: "need = target - nums[i]", why: "Partner value that completes the sum." },
        { line: "containsKey before put", why: "Prevents using same index twice on duplicates like [3,3], target 6." },
        { line: "put after check", why: "Current index not in map yet when we look for need." },
      ],
      dryRun: [
        { label: "i=0, x=2, need=7", lines: ["map empty", "put 2→0"] },
        { label: "i=1, x=7, need=2", lines: ["map has 2 at index 0", "return [0,1]"] },
      ],
      timeComplexity: "O(n)",
      timeWhy: "Single pass, O(1) map ops average.",
      spaceComplexity: "O(n)",
      spaceWhy: "Map stores up to n entries.",
      weaknesses: ["Extra memory"],
      mistakes: [
        { bug: "put before containsKey", why: "Element pairs with itself when duplicate values." },
      ],
      quiz: {
        question: "Why check map before inserting current value?",
        options: ["Style", "Avoid pairing index with itself", "Faster sort", "Recursion"],
        answer: 1,
      },
      pausePrompt: "For [3,3] target 6, what happens if you put before check?",
    },
  ],
  visualSummary:
    "Brute pairs O(n²) → HashMap complement O(n). Interview gold: explain complement + check-before-insert.",
  fixTheCode: {
    brokenCode: `int[] twoSum(int[] nums, int target) {
    Map<Integer, Integer> seen = new HashMap<>();
    for (int i = 0; i < nums.length; i++) {
        seen.put(nums[i], i);
        int need = target - nums[i];
        if (seen.containsKey(need)) return new int[]{seen.get(need), i};
    }
    return new int[]{-1, -1};
}`,
    bugs: ["Inserts before check — same index can match itself on some inputs."],
    fixedCode: `int[] twoSum(int[] nums, int target) {
    Map<Integer, Integer> seen = new HashMap<>();
    for (int i = 0; i < nums.length; i++) {
        int need = target - nums[i];
        if (seen.containsKey(need)) return new int[]{seen.get(need), i};
        seen.put(nums[i], i);
    }
    return new int[]{-1, -1};
}`,
    debugSteps: ["Test [3,3] target 6", "Trace order of put vs get", "Fix order"],
  },
  timedMinutes: 20,
  timedPrompt: "Solve Two Sum in 20 minutes. Verbalize complement idea before coding.",
  masteryQuiz: [
    {
      category: "concept",
      question: "Complement of 7 when target is 10?",
      options: ["17", "3", "10", "7"],
      answer: 1,
    },
    {
      category: "dry-run",
      question: "Map after i=0 on [2,7,11,15] target 9?",
      options: ["empty", "2→0", "7→1", "9→0"],
      answer: 1,
    },
    {
      category: "complexity",
      question: "Optimal time?",
      options: ["O(n²)", "O(n)", "O(log n)", "O(n log n)"],
      answer: 1,
    },
  ],
  takeaways: ["Complement lookup pattern", "Check before insert", "Brute → map evolution"],
  relatedPatterns: ["Hash Map", "Contains Duplicate", "Two Sum II"],
};
