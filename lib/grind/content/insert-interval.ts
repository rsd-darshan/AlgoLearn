import type { GrindProblemContent } from "../types";

export const insertIntervalGrind: GrindProblemContent = {
  slug: "insert-interval",
  pattern: "Intervals",
  dataStructures: ["Array", "Intervals"],
  depth: "full",
  realWorldAnalogy: "Adding a new meeting to an already-sorted calendar of non-overlapping meetings. If the new meeting overlaps with existing ones, merge them into one bigger meeting block. Process in three phases: keep meetings entirely BEFORE the new one untouched, merge all OVERLAPPING meetings into one, then keep meetings entirely AFTER untouched.",
  analogy: "Given a sorted list of non-overlapping intervals and a new interval, insert it (merging overlaps as needed) and return the updated sorted list.",
  intuition: "Three-phase linear scan: (1) add all intervals ending before new interval starts (no overlap), (2) merge all intervals that overlap with new interval into one, (3) add all remaining intervals (starting after new interval ends).",
  whyTricky: ["Must correctly identify the OVERLAP condition: interval overlaps if its start <= newInterval's end AND its end >= newInterval's start.", "Merging should continue expanding the new interval's bounds as long as overlaps are found, not just check one at a time."],
  hiddenClues: ["Phase 1: while interval.end < newInterval.start, add as-is.", "Phase 2: while interval.start <= newInterval.end, merge (expand newInterval's bounds).", "Phase 3: add all remaining intervals as-is."],
  constraints: ["0 ≤ intervals.length ≤ 10^4", "intervals sorted by start time, non-overlapping"],
  examples: [
    {
      input: "intervals = [[1,3],[6,9]], newInterval = [2,5]",
      output: "[[1,5],[6,9]]",
      explanation: "[2,5] overlaps [1,3], merges to [1,5]. [6,9] remains separate.",
    },
  ],
  edgeCases: ["Empty intervals list → just return [newInterval]", "New interval doesn't overlap anything → simple insertion at correct position"],
  interviewerFocus: ["Explain the three-phase approach.", "What's the exact overlap condition?"],
  whyBruteFirst: "This problem directly requires the three-phase linear scan approach - no simpler brute force worth presenting separately given the sorted input.",
  approaches: [
    {
      level: "optimal",
      title: "Optimal — Three-Phase Linear Scan",
      intuition: "Since intervals are already sorted, scan once: add non-overlapping intervals before, merge all overlapping ones into the new interval, then add non-overlapping intervals after.",
      whyBeginners: "Walk through your sorted calendar. First, copy over any meetings that end before your new meeting even starts (untouched). Then, absorb any meetings that overlap into one bigger combined meeting. Finally, copy over the rest that start after your combined meeting ends.",
      theory: "O(n): single linear pass through intervals.",
      logicSteps: [
        "Phase 1: while i<n and intervals[i][1] < newInterval[0]: add intervals[i], i++",
        "Phase 2: while i<n and intervals[i][0] <= newInterval[1]: merge (expand newInterval bounds), i++",
        "Add the fully-merged newInterval",
        "Phase 3: add all remaining intervals[i..n-1] as-is",
      ],
      code: `int[][] insert(int[][] intervals, int[] newInterval) {
    List<int[]> result = new ArrayList<>();
    int i = 0, n = intervals.length;

    // Phase 1: add intervals ending before newInterval starts
    while (i < n && intervals[i][1] < newInterval[0]) {
        result.add(intervals[i]);
        i++;
    }

    // Phase 2: merge all overlapping intervals into newInterval
    while (i < n && intervals[i][0] <= newInterval[1]) {
        newInterval[0] = Math.min(newInterval[0], intervals[i][0]);
        newInterval[1] = Math.max(newInterval[1], intervals[i][1]);
        i++;
    }
    result.add(newInterval);

    // Phase 3: add remaining intervals
    while (i < n) {
        result.add(intervals[i]);
        i++;
    }

    return result.toArray(new int[result.size()][]);
}`,
      codeAnnotations: [
        {
          line: "while (i < n && intervals[i][1] < newInterval[0])",
          why: "This interval ends before newInterval even starts - no overlap possible, add as-is.",
        },
        {
          line: "while (i < n && intervals[i][0] <= newInterval[1])",
          why: "This interval starts before (or when) newInterval ends - they overlap, merge by expanding bounds.",
        },
        {
          line: "newInterval[0] = Math.min(newInterval[0], intervals[i][0]); newInterval[1] = Math.max(...)",
          why: "Merged interval's bounds are the min of starts and max of ends across all overlapping pieces.",
        },
      ],
      dryRun: [
        {
          label: "intervals = [[1,3],[6,9]], newInterval = [2,5]",
          lines: [
            "Phase1: intervals[0]=[1,3], 3<2? NO, phase1 loop doesn't execute",
            "",
            "Phase2: intervals[0]=[1,3], 1<=5? YES, merge: newInterval=[min(2,1),max(5,3)]=[1,5]. i=1",
            "        intervals[1]=[6,9], 6<=5? NO, stop phase2",
            "Add merged newInterval=[1,5] to result. result=[[1,5]]",
            "",
            "Phase3: add intervals[1]=[6,9]. result=[[1,5],[6,9]]",
            "",
            "Return [[1,5],[6,9]] ✓",
          ],
        },
      ],
      timeComplexity: "O(n)",
      timeWhy: "Single linear pass through all intervals.",
      spaceComplexity: "O(n)",
      spaceWhy: "Result list storage.",
      weaknesses: [],
      mistakes: [
        {
          bug: "Used < instead of <= for the overlap check in Phase 2",
          why: "Intervals that touch exactly at the boundary (e.g., [1,3] and [3,5]) should still be considered overlapping/mergeable in most interval problems.",
        },
        {
          bug: "Forgot to add the merged newInterval to result before Phase 3",
          why: "Would lose the merged interval entirely from the output.",
        },
      ],
      quiz: {
        question: "What's the overlap condition in Phase 2?",
        options: ["intervals[i][0] < newInterval[1]", "intervals[i][0] <= newInterval[1]", "intervals[i][1] < newInterval[0]", "Always overlapping"],
        answer: 1,
      },
      pausePrompt: "Trace intervals=[[1,5]], newInterval=[6,8] - does merging happen?",
    },
  ],
  visualSummary: "Three-phase linear scan (before/merge/after): O(n) time, O(n) space.",
  fixTheCode: {
    brokenCode: `int[][] insert(int[][] intervals, int[] newInterval) {
    List<int[]> result = new ArrayList<>();
    int i = 0, n = intervals.length;

    while (i < n && intervals[i][1] < newInterval[0]) {
        result.add(intervals[i]);
        i++;
    }

    while (i < n && intervals[i][0] < newInterval[1]) {  // BUG: should be <=!
        newInterval[0] = Math.min(newInterval[0], intervals[i][0]);
        newInterval[1] = Math.max(newInterval[1], intervals[i][1]);
        i++;
    }
    result.add(newInterval);

    while (i < n) {
        result.add(intervals[i]);
        i++;
    }

    return result.toArray(new int[result.size()][]);
}`,
    bugs: [
      "Uses < instead of <= in the Phase 2 overlap condition.",
      "Intervals touching exactly at the boundary (e.g., newInterval ends where next interval starts) wouldn't be merged, producing adjacent-but-separate intervals when they should combine.",
    ],
    fixedCode: `int[][] insert(int[][] intervals, int[] newInterval) {
    List<int[]> result = new ArrayList<>();
    int i = 0, n = intervals.length;

    while (i < n && intervals[i][1] < newInterval[0]) {
        result.add(intervals[i]);
        i++;
    }

    while (i < n && intervals[i][0] <= newInterval[1]) {  // FIX: <=
        newInterval[0] = Math.min(newInterval[0], intervals[i][0]);
        newInterval[1] = Math.max(newInterval[1], intervals[i][1]);
        i++;
    }
    result.add(newInterval);

    while (i < n) {
        result.add(intervals[i]);
        i++;
    }

    return result.toArray(new int[result.size()][]);
}`,
    debugSteps: [
      "Broken: intervals=[[1,3]], newInterval=[3,5] fails to merge touching intervals, incorrectly keeps them separate",
      "Fixed: correctly merges boundary-touching intervals",
    ],
  },
  timedMinutes: 20,
  timedPrompt: "Code the three-phase interval insertion in 20 minutes.",
  masteryQuiz: [
    {
      category: "concept",
      question: "Why three phases instead of one general merge loop?",
      options: ["Arbitrary structure", "Since input is pre-sorted, this cleanly separates non-overlapping-before, overlapping-merge, and non-overlapping-after logic", "Performance only", "Required by problem"],
      answer: 1,
    },
  ],
  takeaways: [
    "Three phases: before (no overlap), merge (overlapping), after (no overlap).",
    "Overlap condition: intervals[i][0] <= newInterval[1] (touching counts as overlap).",
    "O(n) time leveraging the pre-sorted input.",
  ],
  relatedPatterns: [
    "Merge Intervals (general version, not pre-sorted single insertion)",
  ],
};
