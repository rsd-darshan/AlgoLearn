import type { GrindProblemContent } from "../types";

export const permutationsGrind: GrindProblemContent = {
  slug: "permutations",
  pattern: "Backtracking",
  dataStructures: ["Backtracking", "Recursion", "HashSet/Boolean Array"],
  depth: "full",
  realWorldAnalogy: "Arranging people in a line for a photo - every different ORDER counts as a different arrangement, even with the same people. Try each person in each position, track who's already placed, and try all remaining orderings recursively.",
  analogy: "Given an array of unique integers, return all possible permutations (arrangements) of the elements.",
  intuition: "Backtracking: at each position, try every UNUSED element. Track used elements with a boolean array or set. Recurse until the permutation is complete (all elements used).",
  whyTricky: ["Unlike Subsets/Combinations, ORDER matters here - [1,2] and [2,1] are different results.", "Must track which elements are already used in the current permutation being built."],
  hiddenClues: ["Use a boolean[] or Set to mark used elements.", "Base case: current permutation length equals nums.length.", "At each step, try ALL unused elements (not just from a starting index forward)."],
  constraints: ["1 ≤ nums.length ≤ 6", "All integers unique"],
  examples: [
    {
      input: "nums = [1,2,3]",
      output: "[[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]",
      explanation: "All 3!=6 possible orderings.",
    },
  ],
  edgeCases: ["Single element → [[x]]", "Two elements → 2 permutations"],
  interviewerFocus: ["Why n! total permutations?", "How track used elements efficiently?"],
  whyBruteFirst: "Backtracking IS the natural, optimal approach for generating all permutations.",
  approaches: [
    {
      level: "optimal",
      title: "Optimal — Backtracking with Used-Tracking",
      intuition: "At each position in the permutation, try every element NOT yet used. Mark it used, recurse, then unmark (backtrack) to try other options.",
      whyBeginners: "Like filling seats one at a time: for the first seat, try each person; for the second seat, try each REMAINING person; and so on.",
      theory: "O(n! × n): n! permutations, each requiring O(n) to build/copy.",
      logicSteps: [
        "Track used elements with boolean array",
        "Base case: if current permutation size == nums.length, add to result",
        "For each unused element: mark used, add to current, recurse, then unmark and remove (backtrack)",
      ],
      code: `List<List<Integer>> permute(int[] nums) {
    List<List<Integer>> result = new ArrayList<>();
    boolean[] used = new boolean[nums.length];
    backtrack(nums, used, new ArrayList<>(), result);
    return result;
}

private void backtrack(int[] nums, boolean[] used, List<Integer> current, List<List<Integer>> result) {
    if (current.size() == nums.length) {
        result.add(new ArrayList<>(current));
        return;
    }

    for (int i = 0; i < nums.length; i++) {
        if (used[i]) continue;  // Skip already-used elements

        used[i] = true;
        current.add(nums[i]);

        backtrack(nums, used, current, result);

        // Backtrack
        used[i] = false;
        current.remove(current.size() - 1);
    }
}`,
      codeAnnotations: [
        {
          line: "if (used[i]) continue",
          why: "Skip elements already placed in the current permutation being built.",
        },
        {
          line: "used[i] = true; current.add(nums[i])",
          why: "Mark element as used and add to current permutation.",
        },
        {
          line: "used[i] = false; current.remove(current.size() - 1)",
          why: "Backtrack: unmark and remove so OTHER branches can use this element.",
        },
      ],
      dryRun: [
        {
          label: "nums = [1,2,3]",
          lines: [
            "backtrack([], used=[F,F,F])",
            "  i=0: use 1, current=[1], used=[T,F,F]",
            "    i=1: use 2, current=[1,2], used=[T,T,F]",
            "      i=2: use 3, current=[1,2,3], used=[T,T,T]",
            "        size==3: ADD [1,2,3] to result",
            "      unuse 3, current=[1,2]",
            "    unuse 2, current=[1]",
            "    i=2: use 3, current=[1,3], used=[T,F,T]",
            "      i=1: use 2, current=[1,3,2]",
            "        ADD [1,3,2] to result",
            "      unuse 2",
            "    unuse 3, current=[1]",
            "  unuse 1, current=[]",
            "  i=1: use 2... (continues similarly for permutations starting with 2 and 3)",
            "Final result has all 6 permutations ✓",
          ],
        },
      ],
      timeComplexity: "O(n! × n)",
      timeWhy: "n! total permutations, each O(n) to copy into result.",
      spaceComplexity: "O(n)",
      spaceWhy: "Used array and current list bounded by n (excluding output storage).",
      weaknesses: [],
      mistakes: [
        {
          bug: "Forgot to check 'used[i]' before trying element",
          why: "Would reuse the same element multiple times within one permutation, producing invalid results.",
        },
        {
          bug: "Forgot to unmark 'used[i] = false' after backtracking",
          why: "Element would remain unavailable for other branches, producing incomplete/wrong results.",
        },
      ],
      quiz: {
        question: "Why is this O(n!) and not O(2^n) like Subsets?",
        options: ["Random", "Order matters here, so each of n! arrangements counts as distinct, unlike subsets (unordered)", "Coincidence", "Always same complexity"],
        answer: 1,
      },
      pausePrompt: "Trace generating permutations of [1,2] fully by hand.",
    },
  ],
  visualSummary: "Backtracking with used-tracking: O(n! × n) time, generates all n! orderings.",
  fixTheCode: {
    brokenCode: `private void backtrack(int[] nums, boolean[] used, List<Integer> current, List<List<Integer>> result) {
    if (current.size() == nums.length) {
        result.add(new ArrayList<>(current));
        return;
    }

    for (int i = 0; i < nums.length; i++) {
        // BUG: missing used[i] check!
        used[i] = true;
        current.add(nums[i]);
        backtrack(nums, used, current, result);
        used[i] = false;
        current.remove(current.size() - 1);
    }
}`,
    bugs: [
      "Doesn't check if used[i] is already true before using the element.",
      "Would reuse the same element multiple times in one permutation (e.g., [1,1,1] instead of valid permutations).",
    ],
    fixedCode: `private void backtrack(int[] nums, boolean[] used, List<Integer> current, List<List<Integer>> result) {
    if (current.size() == nums.length) {
        result.add(new ArrayList<>(current));
        return;
    }

    for (int i = 0; i < nums.length; i++) {
        if (used[i]) continue;  // FIX: skip used elements

        used[i] = true;
        current.add(nums[i]);
        backtrack(nums, used, current, result);
        used[i] = false;
        current.remove(current.size() - 1);
    }
}`,
    debugSteps: [
      "Broken: produces invalid permutations like [1,1,1] instead of valid arrangements",
      "Fixed: correctly skips already-used elements, producing valid distinct permutations",
    ],
  },
  timedMinutes: 20,
  timedPrompt: "Code permutations backtracking in 20 minutes.",
  masteryQuiz: [
    {
      category: "concept",
      question: "Total permutations for n unique elements?",
      options: ["2^n", "n!", "n²", "n"],
      answer: 1,
    },
    {
      category: "technique",
      question: "Why must we track 'used' elements?",
      options: ["Not necessary", "Prevents reusing the same element twice within one permutation", "Performance only", "Java requirement"],
      answer: 1,
    },
  ],
  takeaways: [
    "Permutations care about ORDER (unlike subsets/combinations).",
    "Track used elements with boolean array to avoid duplicates within a permutation.",
    "n! total permutations, each requiring O(n) to build.",
  ],
  relatedPatterns: [
    "Subsets (similar backtracking, but order doesn't matter)",
    "Letter Combinations of a Phone Number (similar recursive building)",
  ],
};
