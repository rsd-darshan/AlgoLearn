import type { GrindProblemContent } from "../types";

export const combinationSumGrind: GrindProblemContent = {
  slug: "combination-sum",
  pattern: "Backtracking",
  dataStructures: ["Backtracking", "Recursion"],
  depth: "full",
  realWorldAnalogy: "Making exact change using coins of specific denominations, where you can reuse the same coin multiple times. Try each coin, subtract its value, and keep trying (possibly reusing that same coin) until you hit exactly zero or go negative.",
  analogy: "Given candidates (no duplicates) and a target, find all unique combinations that sum to target. Same number can be reused multiple times.",
  intuition: "Backtracking: try each candidate starting from current position (allowing reuse by not advancing the start index). Subtract from remaining target, recurse. Stop when target reaches 0 or goes negative.",
  whyTricky: ["Numbers CAN be reused - don't advance past the current index when recursing (unlike Subsets).", "Must prune when remaining target goes negative to avoid wasted exploration.", "Avoiding duplicate combinations requires only looking FORWARD (i onwards), never backward."],
  hiddenClues: ["Recursive call uses backtrack(i, ...) NOT backtrack(i+1, ...) - allows reusing same candidate.", "Sort candidates first to enable early termination when candidate > remaining target."],
  constraints: ["1 ≤ candidates.length ≤ 30", "All candidates distinct", "1 ≤ target ≤ 500"],
  examples: [
    {
      input: "candidates = [2,3,6,7], target = 7",
      output: "[[2,2,3],[7]]",
      explanation: "2+2+3=7 (reusing 2 twice), and 7 alone.",
    },
  ],
  edgeCases: ["No valid combination exists → []", "Single candidate equals target"],
  interviewerFocus: ["Why don't we advance index when reusing a number?", "How to avoid duplicate combinations?"],
  whyBruteFirst: "Backtracking with pruning IS the natural, optimal approach for this combinatorial search problem.",
  approaches: [
    {
      level: "optimal",
      title: "Optimal — Backtracking with Reuse",
      intuition: "At each step, try each candidate from the current position onward. If chosen, recurse WITHOUT advancing past it (allows reuse). Prune when remaining target goes negative.",
      whyBeginners: "Like picking coins for change: you can use the same coin again, so when you 'try' a coin, you don't cross it off forever - you might pick it again next round.",
      theory: "O(2^target) worst case branching, pruned significantly by sorting and early termination.",
      logicSteps: [
        "Sort candidates (enables early pruning)",
        "Backtrack(startIndex, remainingTarget, currentCombination)",
        "If remainingTarget == 0, add currentCombination to result",
        "For each i from startIndex: if candidates[i] > remainingTarget, break (sorted, so rest are also too big)",
        "Otherwise, add candidates[i], recurse with SAME i (allows reuse), then remove (backtrack)",
      ],
      code: `List<List<Integer>> combinationSum(int[] candidates, int target) {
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
        if (candidates[i] > remaining) break;  // Sorted, so rest are too big too

        current.add(candidates[i]);
        backtrack(candidates, remaining - candidates[i], i, current, result);  // Note: i, not i+1!
        current.remove(current.size() - 1);
    }
}`,
      codeAnnotations: [
        {
          line: "if (candidates[i] > remaining) break",
          why: "Since sorted, if current candidate exceeds remaining target, all later (larger) candidates will too - safe to stop early.",
        },
        {
          line: "backtrack(candidates, remaining - candidates[i], i, ...)",
          why: "Pass 'i' (not i+1) to allow reusing the SAME candidate in future recursive calls.",
        },
      ],
      dryRun: [
        {
          label: "candidates = [2,3,6,7], target = 7",
          lines: [
            "backtrack(start=0, remaining=7, current=[])",
            "  i=0 (2): add 2, current=[2]",
            "    backtrack(start=0, remaining=5, current=[2])",
            "      i=0 (2): add 2, current=[2,2]",
            "        backtrack(start=0, remaining=3, current=[2,2])",
            "          i=0 (2): add 2, current=[2,2,2]",
            "            backtrack(remaining=1): 2>1, break",
            "          remove 2, current=[2,2]",
            "          i=1 (3): add 3, current=[2,2,3]",
            "            backtrack(remaining=0): FOUND! add [2,2,3] to result",
            "          remove 3",
            "      remove 2, current=[2]",
            "      i=1 (3): add 3, current=[2,3]",
            "        backtrack(remaining=2): 3>2? no wait, check i=1(3)>2, break",
            "      remove 3, current=[2]",
            "  remove 2, current=[]",
            "  i=1 (3): explore similarly, no valid combos starting with 3 alone summing to 7 with reuse... (3+3=6, +? nothing left)",
            "  i=3 (7): add 7, current=[7]",
            "    backtrack(remaining=0): FOUND! add [7] to result",
            "Result: [[2,2,3],[7]] ✓",
          ],
        },
      ],
      timeComplexity: "O(2^target) worst case",
      timeWhy: "Branching at each step, pruned by early termination when remaining < 0 or candidate too large.",
      spaceComplexity: "O(target/min(candidates))",
      spaceWhy: "Recursion depth bounded by how many times the smallest candidate can be used.",
      weaknesses: ["Exponential worst case, though pruning helps significantly in practice."],
      mistakes: [
        {
          bug: "Passed i+1 instead of i in recursive call",
          why: "Would prevent reusing the same candidate, missing valid combinations like [2,2,3].",
        },
        {
          bug: "Didn't sort candidates first",
          why: "Without sorting, can't safely 'break' early - would need to check every candidate even if clearly too large.",
        },
      ],
      quiz: {
        question: "Why pass 'i' (not i+1) in the recursive call?",
        options: ["Bug", "Allows reusing the same candidate multiple times", "Performance optimization only", "Required syntax"],
        answer: 1,
      },
      pausePrompt: "Trace candidates=[2,3,5], target=8. What combinations are found?",
    },
  ],
  visualSummary: "Backtracking with reuse (pass same index): O(2^target) worst case, pruned by sorting.",
  fixTheCode: {
    brokenCode: `private void backtrack(int[] candidates, int remaining, int start,
                        List<Integer> current, List<List<Integer>> result) {
    if (remaining == 0) {
        result.add(new ArrayList<>(current));
        return;
    }
    if (remaining < 0) return;

    for (int i = start; i < candidates.length; i++) {
        current.add(candidates[i]);
        backtrack(candidates, remaining - candidates[i], i + 1, current, result);  // BUG: i+1!
        current.remove(current.size() - 1);
    }
}`,
    bugs: [
      "Uses i+1 in recursive call, preventing reuse of the same candidate.",
      "Would miss combinations like [2,2,3] for target=7, since 2 can't be picked twice.",
    ],
    fixedCode: `private void backtrack(int[] candidates, int remaining, int start,
                        List<Integer> current, List<List<Integer>> result) {
    if (remaining == 0) {
        result.add(new ArrayList<>(current));
        return;
    }

    for (int i = start; i < candidates.length; i++) {
        if (candidates[i] > remaining) break;
        current.add(candidates[i]);
        backtrack(candidates, remaining - candidates[i], i, current, result);  // FIX: i (allows reuse)
        current.remove(current.size() - 1);
    }
}`,
    debugSteps: [
      "Broken: [2,3,6,7] target=7 misses [2,2,3], only finds [7]",
      "Fixed: correctly finds both [2,2,3] and [7] by allowing candidate reuse",
    ],
  },
  timedMinutes: 25,
  timedPrompt: "Code combination sum with reuse in 25 minutes.",
  masteryQuiz: [
    {
      category: "concept",
      question: "Why pass 'i' instead of 'i+1' in the recursive call?",
      options: ["Typo prevention", "Allows the same candidate to be reused multiple times", "Faster runtime", "Avoids duplicates"],
      answer: 1,
    },
    {
      category: "optimization",
      question: "Why sort candidates first?",
      options: ["Not necessary", "Enables early break when candidate exceeds remaining target", "Required by problem", "Faster combination generation"],
      answer: 1,
    },
  ],
  takeaways: [
    "Pass the SAME index (not i+1) to allow reusing candidates.",
    "Sort first to enable early termination (break) when candidate too large.",
    "Prune when remaining target goes negative or hits exactly 0.",
  ],
  relatedPatterns: [
    "Subsets (similar backtracking structure, no reuse)",
    "Combination Sum II (handles duplicates, no reuse)",
  ],
};
