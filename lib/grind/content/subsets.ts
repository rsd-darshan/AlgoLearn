import type { GrindProblemContent } from "../types";

export const subsetsGrind: GrindProblemContent = {
  slug: "subsets",
  pattern: "Backtracking",
  dataStructures: ["Backtracking", "Recursion"],
  depth: "full",
  realWorldAnalogy: "Deciding which toppings to put on a pizza from a list of options - for each topping, you either include it or not. Every combination of yes/no decisions gives you a different subset.",
  analogy: "Given an array of unique integers, return all possible subsets (the power set).",
  intuition: "For each element, make a binary choice: include it or don't. Backtracking explores both choices, building subsets incrementally.",
  whyTricky: ["Must include the empty set and the full set too.", "Order of exploration determines whether you generate subsets by 'include/exclude' or by 'choose starting point' - both work but look different."],
  hiddenClues: ["At each index, either add to current subset and recurse, or skip and recurse.", "Add current subset to result at EVERY recursive call (not just at the end)."],
  constraints: ["1 ≤ nums.length ≤ 10", "All elements unique"],
  examples: [
    {
      input: "nums = [1,2,3]",
      output: "[[],[1],[2],[1,2],[3],[1,3],[2,3],[1,2,3]]",
      explanation: "All 2³=8 possible subsets.",
    },
  ],
  edgeCases: ["Empty array → [[]] (just the empty subset)", "Single element → [[],[x]]"],
  interviewerFocus: ["Why 2^n total subsets?", "Include/exclude vs choose-start-index approaches?"],
  whyBruteFirst: "Backtracking IS the natural, optimal approach for generating all subsets - there's no simpler alternative given we must produce 2^n outputs.",
  approaches: [
    {
      level: "optimal",
      title: "Optimal — Backtracking (Include/Exclude)",
      intuition: "For each index, recursively explore two branches: include nums[index] in the current subset, or don't. Add subset to result at every step.",
      whyBeginners: "Think of a decision tree: at each item, you branch into two paths - 'take it' or 'leave it'. Every leaf of this tree is a different subset.",
      theory: "O(2^n) subsets generated, each taking O(n) to copy = O(n × 2^n) total.",
      logicSteps: [
        "Start with empty current subset",
        "At each index: add subset to result",
        "  Include nums[index]: add to current, recurse to index+1, then remove (backtrack)",
        "  Exclude nums[index]: just recurse to index+1",
      ],
      code: `List<List<Integer>> subsets(int[] nums) {
    List<List<Integer>> result = new ArrayList<>();
    backtrack(nums, 0, new ArrayList<>(), result);
    return result;
}

private void backtrack(int[] nums, int index, List<Integer> current, List<List<Integer>> result) {
    // Add the current subset (whatever it is so far) to result
    result.add(new ArrayList<>(current));

    for (int i = index; i < nums.length; i++) {
        // Include nums[i]
        current.add(nums[i]);
        backtrack(nums, i + 1, current, result);
        // Exclude nums[i] (backtrack)
        current.remove(current.size() - 1);
    }
}`,
      codeAnnotations: [
        {
          line: "result.add(new ArrayList<>(current))",
          why: "Every partial subset (including empty at start) is a valid answer - add at EVERY step, not just at the end.",
        },
        {
          line: "current.add(nums[i]); backtrack(...); current.remove(current.size() - 1)",
          why: "Classic backtrack pattern: try adding, recurse, then undo (remove) to explore other branches.",
        },
      ],
      dryRun: [
        {
          label: "nums = [1,2,3]",
          lines: [
            "backtrack(0, []): add [] to result",
            "  i=0: add 1, current=[1]",
            "    backtrack(1, [1]): add [1] to result",
            "      i=1: add 2, current=[1,2]",
            "        backtrack(2, [1,2]): add [1,2] to result",
            "          i=2: add 3, current=[1,2,3]",
            "            backtrack(3, [1,2,3]): add [1,2,3] to result",
            "          remove 3, current=[1,2]",
            "      remove 2, current=[1]",
            "      i=2: add 3, current=[1,3]",
            "        backtrack(3, [1,3]): add [1,3] to result",
            "      remove 3, current=[1]",
            "  remove 1, current=[]",
            "  i=1: add 2, current=[2] ... (continues similarly)",
            "Result includes all 8 subsets ✓",
          ],
        },
      ],
      timeComplexity: "O(n × 2^n)",
      timeWhy: "2^n total subsets, each requiring O(n) to copy into result.",
      spaceComplexity: "O(n)",
      spaceWhy: "Recursion depth and current subset size bounded by n (excluding output storage).",
      weaknesses: [],
      mistakes: [
        {
          bug: "Only added to result at the end (when i reaches nums.length)",
          why: "Misses all the intermediate/smaller subsets - only captures the full-length combinations.",
        },
        {
          bug: "Forgot to backtrack (remove) after recursing",
          why: "Current list would keep growing incorrectly across different branches.",
        },
      ],
      quiz: {
        question: "Why add to result at EVERY recursive call, not just at leaves?",
        options: ["Optimization", "Every partial subset (including empty) is itself a valid answer to include", "Convention only", "Required by Java"],
        answer: 1,
      },
      pausePrompt: "Trace generating subsets of [1,2] by hand, listing each addition to result.",
    },
  ],
  visualSummary: "Backtracking include/exclude: O(n × 2^n) time, generates all 2^n subsets.",
  fixTheCode: {
    brokenCode: `private void backtrack(int[] nums, int index, List<Integer> current, List<List<Integer>> result) {
    if (index == nums.length) {
        result.add(new ArrayList<>(current));  // BUG: only adds at the very end!
        return;
    }

    current.add(nums[index]);
    backtrack(nums, index + 1, current, result);
    current.remove(current.size() - 1);

    backtrack(nums, index + 1, current, result);
}`,
    bugs: [
      "Only adds to result when index reaches nums.length (base case).",
      "Misses ALL intermediate subsets - only captures combinations that explore every index.",
    ],
    fixedCode: `private void backtrack(int[] nums, int index, List<Integer> current, List<List<Integer>> result) {
    result.add(new ArrayList<>(current));  // FIX: add at every step

    for (int i = index; i < nums.length; i++) {
        current.add(nums[i]);
        backtrack(nums, i + 1, current, result);
        current.remove(current.size() - 1);
    }
}`,
    debugSteps: [
      "Broken: for [1,2,3], might only produce combinations of length matching full traversal, missing subsets like [1] or [2]",
      "Fixed: correctly adds every partial subset, producing all 8 subsets",
    ],
  },
  timedMinutes: 20,
  timedPrompt: "Code the backtracking subsets solution in 20 minutes.",
  masteryQuiz: [
    {
      category: "concept",
      question: "Total number of subsets for n elements?",
      options: ["n", "n!", "2^n", "n²"],
      answer: 2,
    },
    {
      category: "technique",
      question: "When should you add current subset to result?",
      options: ["Only at the end", "At every recursive call", "Only for even-length subsets", "Never explicitly"],
      answer: 1,
    },
  ],
  takeaways: [
    "Backtracking explores include/exclude choices for each element.",
    "Add current subset to result at EVERY step (not just at leaves).",
    "Classic pattern: add, recurse, remove (backtrack).",
  ],
  relatedPatterns: [
    "Subsets II (handles duplicates)",
    "Combination Sum (similar backtracking structure)",
  ],
};
