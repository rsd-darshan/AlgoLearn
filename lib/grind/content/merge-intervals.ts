import type { GrindProblemContent } from "../types";

export const mergeIntervalsGrind: GrindProblemContent = {
  slug: "merge-intervals",
  pattern: "Intervals",
  dataStructures: ["Array", "Sorting", "Intervals"],
  depth: "full",
  realWorldAnalogy: "Cleaning up a messy, UNSORTED calendar full of overlapping meeting requests into a clean schedule - first sort everyone by start time, then walk through combining any meetings that overlap into single blocks.",
  analogy: "Given an array of intervals (NOT necessarily sorted), merge all overlapping intervals and return the result.",
  intuition: "Sort intervals by start time first (this is the KEY difference from Insert Interval, which assumed pre-sorted input). Then scan left to right: if current interval overlaps with the last merged one, extend it; otherwise, start a new merged interval.",
  whyTricky: ["MUST sort first, since input isn't guaranteed sorted (unlike Insert Interval).", "Overlap check: current interval's start <= last merged interval's end."],
  hiddenClues: ["Sort by start time.", "For each interval: if it overlaps with the last one in result (start <= last.end), merge (extend last.end). Otherwise, add as new entry."],
  constraints: ["1 ≤ intervals.length ≤ 10^4"],
  examples: [
    {
      input: "intervals = [[1,3],[2,6],[8,10],[15,18]]",
      output: "[[1,6],[8,10],[15,18]]",
      explanation: "[1,3] and [2,6] overlap, merge to [1,6]. Others remain separate.",
    },
  ],
  edgeCases: ["Single interval → returned as-is", "All intervals overlap → merge into one giant interval"],
  interviewerFocus: ["Why must we sort first here but not in Insert Interval?", "What's the overlap condition after sorting?"],
  whyBruteFirst: "Brute: for each interval, check against all others for overlap, repeatedly merge = O(n²) or worse. Optimal: sort then single pass = O(n log n).",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — Repeated Pairwise Merging",
      intuition: "Repeatedly scan all pairs of intervals, merging any two that overlap, until no more merges are possible.",
      whyBeginners: "Keep checking every pair of meetings; whenever two overlap, combine them, and keep doing this until nothing more can be combined.",
      theory: "O(n²) or worse: repeated full scans until stable.",
      logicSteps: ["Repeat: for each pair of intervals, if they overlap, merge them", "Continue until no more merges occur in a full pass"],
      code: `// Conceptual - inefficient repeated merging
int[][] merge(int[][] intervals) {
    List<int[]> list = new ArrayList<>(Arrays.asList(intervals));
    boolean merged = true;

    while (merged) {
        merged = false;
        for (int i = 0; i < list.size(); i++) {
            for (int j = i + 1; j < list.size(); j++) {
                if (overlaps(list.get(i), list.get(j))) {
                    // merge and restart scan
                    merged = true;
                    break;
                }
            }
            if (merged) break;
        }
    }

    return list.toArray(new int[list.size()][]);
}`,
      codeAnnotations: [],
      dryRun: [],
      timeComplexity: "O(n²) to O(n³)",
      timeWhy: "Repeated full scans checking all pairs until stable.",
      spaceComplexity: "O(n)",
      spaceWhy: "List storage.",
      weaknesses: ["Very inefficient - doesn't leverage sorting."],
      mistakes: [],
      quiz: {
        question: "Can sorting simplify this significantly?",
        options: ["No", "Yes, sorted intervals only need adjacent comparisons, not all pairs", "Maybe", "Unlikely"],
        answer: 1,
      },
    },
    {
      level: "optimal",
      title: "Optimal — Sort + Single Pass",
      intuition: "Sort intervals by start time. Then only need to compare each interval with the LAST one added to result (adjacent comparisons suffice after sorting) - if they overlap, merge; otherwise, add as new.",
      whyBeginners: "Line everyone up by start time first. Now you only ever need to check: does this next meeting overlap with the LAST one I've already processed? If yes, combine them. If no, it's a fresh, separate block.",
      theory: "O(n log n): sorting dominates, single pass is O(n).",
      logicSteps: [
        "Sort intervals by start time",
        "Add first interval to result",
        "For each subsequent interval: if it overlaps with the LAST in result (start <= last.end), extend last.end. Otherwise, add as new entry",
      ],
      code: `int[][] merge(int[][] intervals) {
    Arrays.sort(intervals, (a, b) -> a[0] - b[0]);

    List<int[]> result = new ArrayList<>();
    result.add(intervals[0]);

    for (int i = 1; i < intervals.length; i++) {
        int[] last = result.get(result.size() - 1);

        if (intervals[i][0] <= last[1]) {
            // Overlaps - merge by extending end
            last[1] = Math.max(last[1], intervals[i][1]);
        } else {
            // No overlap - new interval
            result.add(intervals[i]);
        }
    }

    return result.toArray(new int[result.size()][]);
}`,
      codeAnnotations: [
        {
          line: "Arrays.sort(intervals, (a, b) -> a[0] - b[0])",
          why: "Critical first step: sort by start time so we only need adjacent comparisons.",
        },
        {
          line: "if (intervals[i][0] <= last[1])",
          why: "Overlap check: current interval starts before (or exactly when) the last merged interval ends.",
        },
        {
          line: "last[1] = Math.max(last[1], intervals[i][1])",
          why: "Extend the end of the last merged interval to cover this new overlapping one.",
        },
      ],
      dryRun: [
        {
          label: "intervals = [[1,3],[2,6],[8,10],[15,18]]",
          lines: [
            "After sort (already sorted here): [[1,3],[2,6],[8,10],[15,18]]",
            "",
            "result=[[1,3]]",
            "",
            "i=1: intervals[1]=[2,6]. last=[1,3]. 2<=3? YES, merge: last[1]=max(3,6)=6. result=[[1,6]]",
            "",
            "i=2: intervals[2]=[8,10]. last=[1,6]. 8<=6? NO. Add new. result=[[1,6],[8,10]]",
            "",
            "i=3: intervals[3]=[15,18]. last=[8,10]. 15<=10? NO. Add new. result=[[1,6],[8,10],[15,18]]",
            "",
            "Return [[1,6],[8,10],[15,18]] ✓",
          ],
        },
      ],
      timeComplexity: "O(n log n)",
      timeWhy: "Sorting dominates; single pass afterward is O(n).",
      spaceComplexity: "O(n)",
      spaceWhy: "Result list storage (or O(log n) for sort if not counting output).",
      weaknesses: [],
      mistakes: [
        {
          bug: "Forgot to sort first",
          why: "Without sorting, adjacent comparisons alone wouldn't catch all necessary merges - overlapping intervals could be scattered throughout the unsorted array.",
        },
        {
          bug: "Compared with ORIGINAL last interval instead of the merged/updated one",
          why: "Must reference the CURRENT state of the last result entry, which may have already been extended by previous merges.",
        },
      ],
      quiz: {
        question: "Why is sorting essential here but not needed for Insert Interval?",
        options: ["No real difference", "Insert Interval assumes input is ALREADY sorted; Merge Intervals doesn't guarantee this", "Sorting isn't actually needed here either", "Arbitrary difference"],
        answer: 1,
      },
      pausePrompt: "Trace merge([[1,4],[4,5]]) - do touching intervals merge?",
    },
  ],
  visualSummary: "Brute: repeated pairwise merging O(n²+). Optimal: sort + single pass O(n log n).",
  fixTheCode: {
    brokenCode: `int[][] merge(int[][] intervals) {
    // BUG: forgot to sort!

    List<int[]> result = new ArrayList<>();
    result.add(intervals[0]);

    for (int i = 1; i < intervals.length; i++) {
        int[] last = result.get(result.size() - 1);
        if (intervals[i][0] <= last[1]) {
            last[1] = Math.max(last[1], intervals[i][1]);
        } else {
            result.add(intervals[i]);
        }
    }

    return result.toArray(new int[result.size()][]);
}`,
    bugs: [
      "Missing the sort step at the beginning.",
      "Without sorting, adjacent comparisons miss overlaps between intervals that appear far apart in the original unsorted array.",
    ],
    fixedCode: `int[][] merge(int[][] intervals) {
    Arrays.sort(intervals, (a, b) -> a[0] - b[0]);  // FIX: sort first

    List<int[]> result = new ArrayList<>();
    result.add(intervals[0]);

    for (int i = 1; i < intervals.length; i++) {
        int[] last = result.get(result.size() - 1);
        if (intervals[i][0] <= last[1]) {
            last[1] = Math.max(last[1], intervals[i][1]);
        } else {
            result.add(intervals[i]);
        }
    }

    return result.toArray(new int[result.size()][]);
}`,
    debugSteps: [
      "Broken: intervals=[[8,10],[1,3],[2,6]] misses merging [1,3] and [2,6] since they're not adjacent in original order",
      "Fixed: sorting first ensures all overlapping intervals become adjacent, enabling correct single-pass merging",
    ],
  },
  timedMinutes: 20,
  timedPrompt: "Code sort + single-pass merge in 20 minutes.",
  masteryQuiz: [
    {
      category: "concept",
      question: "Why sort by start time first?",
      options: ["Not necessary", "Ensures overlapping intervals become adjacent, enabling simple single-pass merging", "Arbitrary choice", "Only for output formatting"],
      answer: 1,
    },
  ],
  takeaways: [
    "Sort by start time FIRST (key difference from Insert Interval's pre-sorted assumption).",
    "Single pass: compare each interval with the LAST merged result entry.",
    "O(n log n) time due to sorting.",
  ],
  relatedPatterns: [
    "Insert Interval (similar merging logic, but input pre-sorted)",
    "Non-overlapping Intervals (related interval scheduling problem)",
  ],
};
