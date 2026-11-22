import type { GrindProblemContent } from "../types";

export const subsetsIIGrind: GrindProblemContent = {
  slug: "subsets-ii",
  pattern: "Backtracking",
  dataStructures: ["Backtracking", "Sorting"],
  depth: "full",
  realWorldAnalogy: "Choosing toppings from a list that has duplicate options (two identical 'extra cheese' cards). Picking either identical card gives the same topping combo - you must avoid counting that combo twice.",
  analogy: "Given an array that MAY contain duplicates, return all possible unique subsets (no duplicate subsets in output).",
  intuition: "Sort first so duplicates are adjacent. When iterating at the same recursion depth, skip over duplicate values (but allow using duplicates when going DEEPER into recursion).",
  whyTricky: ["Skipping duplicates only applies within the SAME iteration level, not across recursion depth.", "Classic rule: 'if (i > start && nums[i] == nums[i-1]) skip' - the i > start check is crucial."],
  hiddenClues: ["Sort array first so duplicates are adjacent.", "At each level, if current value equals previous AND previous was considered at this same level (not a deeper pick), skip it."],
  constraints: ["1 ≤ nums.length ≤ 10", "May contain duplicates"],
  examples: [
    {
      input: "nums = [1,2,2]",
      output: "[[],[1],[1,2],[1,2,2],[2],[2,2]]",
      explanation: "Only 6 unique subsets, not 8 (which would include duplicate [2] or [1,2] twice).",
    },
  ],
  edgeCases: ["All duplicates → fewer unique subsets", "No duplicates → same as regular Subsets"],
  interviewerFocus: ["Why must array be sorted first?", "Explain the duplicate-skip condition precisely."],
  whyBruteFirst: "Same backtracking as Subsets, but with duplicate-skip logic added - this IS the optimal approach.",
  approaches: [
    {
      level: "optimal",
      title: "Optimal — Backtracking with Duplicate Skip",
      intuition: "Sort first. At each level of the loop, if the current element equals the previous ONE AT THE SAME LEVEL, skip it to avoid generating duplicate subsets.",
      whyBeginners: "Imagine two identical cards in your hand - if you already tried using 'the first copy' at this decision point, trying 'the second copy' at the SAME point gives you an identical result, so skip it.",
      theory: "O(n × 2^n), same as Subsets, but with fewer actual unique outputs.",
      logicSteps: [
        "Sort nums first",
        "Same backtrack structure as Subsets",
        "In the loop, skip if i > start AND nums[i] == nums[i-1]",
      ],
      code: `List<List<Integer>> subsetsWithDup(int[] nums) {
    Arrays.sort(nums);
    List<List<Integer>> result = new ArrayList<>();
    backtrack(nums, 0, new ArrayList<>(), result);
    return result;
}

private void backtrack(int[] nums, int start, List<Integer> current, List<List<Integer>> result) {
    result.add(new ArrayList<>(current));

    for (int i = start; i < nums.length; i++) {
        // Skip duplicates at the SAME level (not across recursion depth)
        if (i > start && nums[i] == nums[i - 1]) continue;

        current.add(nums[i]);
        backtrack(nums, i + 1, current, result);
        current.remove(current.size() - 1);
    }
}`,
      codeAnnotations: [
        {
          line: "Arrays.sort(nums)",
          why: "Duplicates must be adjacent for the skip logic to work correctly.",
        },
        {
          line: "if (i > start && nums[i] == nums[i - 1]) continue",
          why: "i > start ensures we only skip WITHIN the same level (siblings), not the very first choice or deeper recursive picks.",
        },
      ],
      dryRun: [
        {
          label: "nums = [1,2,2]",
          lines: [
            "backtrack(start=0): add [] to result",
            "  i=0 (1): add 1, current=[1]",
            "    backtrack(start=1): add [1]",
            "      i=1 (2): add 2, current=[1,2]",
            "        backtrack(start=2): add [1,2]",
            "          i=2 (2): add 2, current=[1,2,2]",
            "            backtrack(start=3): add [1,2,2]",
            "          remove 2",
            "      remove 2, current=[1]",
            "      i=2 (2): i(2)>start(1) AND nums[2]==nums[1]? YES → SKIP",
            "  remove 1, current=[]",
            "  i=1 (2): add 2, current=[2]",
            "    backtrack(start=2): add [2]",
            "      i=2 (2): add 2, current=[2,2]",
            "        backtrack(start=3): add [2,2]",
            "      remove 2",
            "  remove 2, current=[]",
            "  i=2 (2): i(2)>start(0) AND nums[2]==nums[1]? YES → SKIP",
            "Result: [[],[1],[1,2],[1,2,2],[2],[2,2]] ✓ (6 unique, no duplicates)",
          ],
        },
      ],
      timeComplexity: "O(n × 2^n)",
      timeWhy: "Same upper bound as regular subsets; duplicate-skip reduces actual work but worst case (all unique) remains the same.",
      spaceComplexity: "O(n)",
      spaceWhy: "Recursion depth and current subset size.",
      weaknesses: [],
      mistakes: [
        {
          bug: "Skipped duplicates without checking 'i > start'",
          why: "Would incorrectly skip the FIRST occurrence at a new recursion level too, missing valid subsets.",
        },
        {
          bug: "Forgot to sort the array first",
          why: "Duplicates wouldn't be adjacent, making the skip check ineffective.",
        },
      ],
      quiz: {
        question: "Why check 'i > start' before skipping duplicates?",
        options: ["Arbitrary", "Ensures we only skip SIBLING duplicates at the same level, not the first valid pick", "Not necessary", "Performance only"],
        answer: 1,
      },
      pausePrompt: "Trace nums=[1,1,2] and verify only unique subsets are produced.",
    },
  ],
  visualSummary: "Backtracking with sort + 'i > start' duplicate-skip: O(n × 2^n), produces only unique subsets.",
  fixTheCode: {
    brokenCode: `private void backtrack(int[] nums, int start, List<Integer> current, List<List<Integer>> result) {
    result.add(new ArrayList<>(current));

    for (int i = start; i < nums.length; i++) {
        if (nums[i] == nums[i - 1]) continue;  // BUG: missing i > start check, and i-1 could be out of bounds!

        current.add(nums[i]);
        backtrack(nums, i + 1, current, result);
        current.remove(current.size() - 1);
    }
}`,
    bugs: [
      "Missing 'i > start' check - could incorrectly skip valid first picks at a recursion level.",
      "When i=start=0, accessing nums[i-1] = nums[-1] causes ArrayIndexOutOfBoundsException.",
    ],
    fixedCode: `private void backtrack(int[] nums, int start, List<Integer> current, List<List<Integer>> result) {
    result.add(new ArrayList<>(current));

    for (int i = start; i < nums.length; i++) {
        if (i > start && nums[i] == nums[i - 1]) continue;  // FIX: check i > start first

        current.add(nums[i]);
        backtrack(nums, i + 1, current, result);
        current.remove(current.size() - 1);
    }
}`,
    debugSteps: [
      "Broken: crashes with ArrayIndexOutOfBoundsException when i=0, or incorrectly skips valid subsets",
      "Fixed: safely and correctly skips only sibling duplicates at the same recursion level",
    ],
  },
  timedMinutes: 25,
  timedPrompt: "Code Subsets II with duplicate handling in 25 minutes.",
  masteryQuiz: [
    {
      category: "concept",
      question: "Why must we sort the array first?",
      options: ["Not necessary", "Groups duplicates adjacently, enabling the skip logic", "Makes output sorted", "Required by Java"],
      answer: 1,
    },
    {
      category: "technique",
      question: "The condition 'i > start' ensures?",
      options: ["Nothing important", "We only skip duplicate SIBLINGS at the same level, not valid different-depth picks", "Faster code", "Prevents infinite loop"],
      answer: 1,
    },
  ],
  takeaways: [
    "Sort first to group duplicates adjacently.",
    "Skip condition: i > start AND nums[i] == nums[i-1] (sibling duplicate check).",
    "Same backtracking structure as Subsets, just with duplicate-avoidance added.",
  ],
  relatedPatterns: [
    "Subsets (base pattern without duplicates)",
    "Combination Sum II (same duplicate-skip technique)",
  ],
};
