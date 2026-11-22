import type { GrindProblemContent } from "../types";

export const combinationSumIIGrind: GrindProblemContent = {
  slug: "combination-sum-ii",
  pattern: "Backtracking",
  dataStructures: ["Backtracking", "Sorting"],
  depth: "full",
  realWorldAnalogy: "Making change using a fixed set of coins (some duplicate denominations) where EACH physical coin can only be used ONCE. Unlike the reusable version, once you use a specific coin, it's gone - but you still must avoid counting two identical coins as different choices.",
  analogy: "Given candidates (MAY have duplicates) and target, find all unique combinations summing to target. Each number used AT MOST ONCE (by index, not value).",
  intuition: "Combines two techniques: (1) advance index by i+1 (no reuse, unlike Combination Sum I), and (2) skip sibling duplicates at the same level (like Subsets II).",
  whyTricky: ["Two rules combined: no reuse (i+1) AND duplicate-skip (i > start check).", "Easy to confuse with Combination Sum I which allows reuse."],
  hiddenClues: ["Sort first.", "Recursive call uses i+1 (not i) since no reuse allowed.", "Skip if i > start && candidates[i] == candidates[i-1]."],
  constraints: ["1 ≤ candidates.length ≤ 100", "May contain duplicates", "1 ≤ target ≤ 30"],
  examples: [
    {
      input: "candidates = [10,1,2,7,6,1,5], target = 8",
      output: "[[1,1,6],[1,2,5],[1,7],[2,6]]",
      explanation: "Each number (by position) used at most once; duplicates (two 1's) handled to avoid duplicate output combos.",
    },
  ],
  edgeCases: ["No valid combination → []", "All candidates same value"],
  interviewerFocus: ["Difference from Combination Sum I?", "Why both i+1 AND duplicate-skip needed?"],
  whyBruteFirst: "Backtracking with both no-reuse and duplicate-skip IS the natural, optimal approach.",
  approaches: [
    {
      level: "optimal",
      title: "Optimal — Backtracking, No Reuse + Duplicate Skip",
      intuition: "Sort first. Advance past used index (no reuse). Skip sibling duplicates within the same recursion level to avoid duplicate combinations.",
      whyBeginners: "Like Combination Sum I, but each specific coin can only be spent once - AND if you have two identical coins, trying either one first gives the same result, so skip the second.",
      theory: "O(2^n) worst case, pruned by sorting and duplicate-skip.",
      logicSteps: [
        "Sort candidates",
        "Backtrack(start, remaining, current)",
        "If remaining==0, add to result",
        "For i from start: skip if candidates[i]>remaining (break) or duplicate sibling",
        "Add candidates[i], recurse with i+1 (no reuse), remove (backtrack)",
      ],
      code: `List<List<Integer>> combinationSum2(int[] candidates, int target) {
    Arrays.sort(candidates);
    List<List<Integer>> result = new ArrayList<>();
    backtrack(candidates, target, 0, new ArrayList<>(), result);
    return result;
}

private void backtrack(int[] candidates, int remaining, int start,
                        List<Integer> current, List<List<Integer>> result) {
    if (remaining == 0) {
        result.add(new ArrayList<>(current));
        return;
    }

    for (int i = start; i < candidates.length; i++) {
        if (candidates[i] > remaining) break;  // Sorted, so rest too big

        // Skip sibling duplicates at this level
        if (i > start && candidates[i] == candidates[i - 1]) continue;

        current.add(candidates[i]);
        backtrack(candidates, remaining - candidates[i], i + 1, current, result);  // i+1: no reuse
        current.remove(current.size() - 1);
    }
}`,
      codeAnnotations: [
        {
          line: "if (i > start && candidates[i] == candidates[i - 1]) continue",
          why: "Skip duplicate values at the SAME recursion level to avoid duplicate combinations in output.",
        },
        {
          line: "backtrack(candidates, remaining - candidates[i], i + 1, ...)",
          why: "i+1 (not i) ensures each index/coin is used AT MOST ONCE - no reuse.",
        },
      ],
      dryRun: [
        {
          label: "candidates = [1,1,2,5,6,7,10] (sorted), target = 8",
          lines: [
            "backtrack(start=0, remaining=8)",
            "  i=0 (1): add 1, current=[1]",
            "    backtrack(start=1, remaining=7)",
            "      i=1 (1): i>start(1>1)? NO (equal, not skip) - wait i=1, start=1, i>start is FALSE, so don't skip",
            "        add 1, current=[1,1]",
            "        backtrack(start=2, remaining=6)",
            "          i=2 (2): add 2, current=[1,1,2]",
            "            backtrack(remaining=4): explore further, eventually finds [1,1,6] path etc.",
            "      i=2 (2): add 2 (after backtracking from i=1 branch), current=[1,2]",
            "        backtrack(start=3, remaining=5): eventually finds [1,2,5]",
            "  remove 1, current=[]",
            "  i=1 (1): i(1)>start(0) AND candidates[1]==candidates[0]? YES → SKIP (avoid duplicate starting point)",
            "  i=2 (2): add 2, explore combos starting with just 2 → finds [2,6]",
            "  ... continues for 5,6,7,10",
            "Result: [[1,1,6],[1,2,5],[1,7],[2,6]] ✓",
          ],
        },
      ],
      timeComplexity: "O(2^n)",
      timeWhy: "Branching factor 2 (include/exclude) per element, pruned by sorting and duplicate-skip.",
      spaceComplexity: "O(n)",
      spaceWhy: "Recursion depth bounded by candidates.length.",
      weaknesses: [],
      mistakes: [
        {
          bug: "Used 'i' instead of 'i+1' in recursive call (copied from Combination Sum I)",
          why: "Would incorrectly allow reusing the same index/coin multiple times.",
        },
        {
          bug: "Forgot the duplicate-skip logic entirely",
          why: "Would produce duplicate combinations when candidates array has repeated values.",
        },
      ],
      quiz: {
        question: "Key difference from Combination Sum I?",
        options: ["No difference", "No reuse (i+1) AND must skip duplicates (candidates may repeat)", "Uses different data structure", "Target calculation differs"],
        answer: 1,
      },
      pausePrompt: "Trace candidates=[2,5,2,1,2], target=5. What unique combinations exist?",
    },
  ],
  visualSummary: "Backtracking: no-reuse (i+1) + duplicate-skip (i>start check): O(2^n) pruned.",
  fixTheCode: {
    brokenCode: `private void backtrack(int[] candidates, int remaining, int start,
                        List<Integer> current, List<List<Integer>> result) {
    if (remaining == 0) {
        result.add(new ArrayList<>(current));
        return;
    }

    for (int i = start; i < candidates.length; i++) {
        if (candidates[i] > remaining) break;
        // BUG: no duplicate-skip check!

        current.add(candidates[i]);
        backtrack(candidates, remaining - candidates[i], i + 1, current, result);
        current.remove(current.size() - 1);
    }
}`,
    bugs: [
      "Missing duplicate-skip logic entirely.",
      "Would produce duplicate combinations when candidates contains repeated values (e.g., two entries of [1,1,6]).",
    ],
    fixedCode: `private void backtrack(int[] candidates, int remaining, int start,
                        List<Integer> current, List<List<Integer>> result) {
    if (remaining == 0) {
        result.add(new ArrayList<>(current));
        return;
    }

    for (int i = start; i < candidates.length; i++) {
        if (candidates[i] > remaining) break;
        if (i > start && candidates[i] == candidates[i - 1]) continue;  // FIX

        current.add(candidates[i]);
        backtrack(candidates, remaining - candidates[i], i + 1, current, result);
        current.remove(current.size() - 1);
    }
}`,
    debugSteps: [
      "Broken: for candidates with duplicate 1's, produces [1,1,6] combination TWICE",
      "Fixed: duplicate-skip ensures each unique combination appears exactly once",
    ],
  },
  timedMinutes: 25,
  timedPrompt: "Code Combination Sum II with both no-reuse and duplicate-skip in 25 minutes.",
  masteryQuiz: [
    {
      category: "concept",
      question: "Why i+1 (not i) in recursive call, unlike Combination Sum I?",
      options: ["Typo", "Each candidate can only be used ONCE (no reuse) in this variant", "Performance", "Arbitrary"],
      answer: 1,
    },
    {
      category: "technique",
      question: "Purpose of the duplicate-skip check here?",
      options: ["Not needed", "Candidates array may have duplicate VALUES, avoid producing duplicate combination outputs", "Speed optimization", "Prevents infinite recursion"],
      answer: 1,
    },
  ],
  takeaways: [
    "No reuse: advance to i+1 in recursive call.",
    "Duplicate-skip: avoid trying the same VALUE twice at the same level.",
    "Both techniques combined distinguish this from Combination Sum I.",
  ],
  relatedPatterns: [
    "Combination Sum (allows reuse, no duplicate-skip needed)",
    "Subsets II (same duplicate-skip technique)",
  ],
};
