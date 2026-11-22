import type { GrindProblemContent } from "../types";

export const nonOverlappingIntervalsGrind: GrindProblemContent = {
  slug: "non-overlapping-intervals",
  pattern: "Greedy",
  dataStructures: ["Array", "Sorting", "Greedy"],
  depth: "full",
  realWorldAnalogy: "Scheduling the MAXIMUM number of non-overlapping meetings from a list of requests - the classic 'activity selection' problem. Greedy insight: always keep the meeting that ENDS EARLIEST among overlapping ones, since it leaves the most room for future meetings.",
  analogy: "Given intervals, find the minimum number of intervals to REMOVE so that the rest don't overlap.",
  intuition: "Sort by END time (not start!). Greedily keep intervals that don't overlap with the last KEPT interval. Whenever an overlap is found, remove the one with the LATER end time (since it was sorted by end, this means removing the current one, keeping the previous).",
  whyTricky: ["Must sort by END time, not start time - this is the key greedy insight (different from Merge Intervals which sorts by start).", "Counting REMOVALS, not the intervals kept - easy to get the final count backwards."],
  hiddenClues: ["Sort by end time.", "Track lastEnd = end of last KEPT interval.", "If current interval's start < lastEnd, it overlaps - remove it (increment count), don't update lastEnd.", "Otherwise, keep it, update lastEnd."],
  constraints: ["1 ≤ intervals.length ≤ 10^5"],
  examples: [
    {
      input: "intervals = [[1,2],[2,3],[3,4],[1,3]]",
      output: "1",
      explanation: "Remove [1,3] to leave [1,2],[2,3],[3,4] non-overlapping.",
    },
  ],
  edgeCases: ["No overlaps at all → 0 removals needed", "All intervals identical → n-1 removals needed"],
  interviewerFocus: ["Why sort by END time, not start time?", "Why keep the earlier-ending interval when overlap is found?"],
  whyBruteFirst: "Brute: try all possible subsets of intervals to keep, check validity = O(2^n). Optimal: greedy sort-by-end + single pass = O(n log n).",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — Try All Subsets",
      intuition: "Generate all possible subsets of intervals, check which are non-overlapping, find the one requiring fewest removals (i.e., largest valid subset).",
      whyBeginners: "Try every possible combination of which meetings to keep, see which combination keeps the MOST meetings without any overlaps.",
      theory: "O(2^n): all possible subsets.",
      logicSteps: ["Generate all subsets", "Check if subset is non-overlapping", "Track the LARGEST valid subset size, removals = n - largest"],
      code: `// Conceptual - exponential subset checking
int eraseOverlapIntervals(int[][] intervals) {
    // Try all 2^n subsets, find largest non-overlapping one
    // Completely impractical for large n
    return -1;
}`,
      codeAnnotations: [],
      dryRun: [],
      timeComplexity: "O(2^n)",
      timeWhy: "All possible subsets.",
      spaceComplexity: "O(n)",
      spaceWhy: "Subset storage.",
      weaknesses: ["Exponential - completely impractical."],
      mistakes: [],
      quiz: {
        question: "Is there a greedy strategy that always finds the optimal answer?",
        options: ["No", "Yes, sort by end time and greedily keep earliest-ending non-overlapping intervals", "Maybe", "Unlikely"],
        answer: 1,
      },
    },
    {
      level: "optimal",
      title: "Optimal — Greedy Sort by End Time",
      intuition: "Sort intervals by END time. Greedily keep intervals that don't overlap with the last KEPT interval's end. When overlap found, the current interval must be removed (it has a LATER or equal end time since sorted, so keeping the earlier-ending one leaves more room for future intervals).",
      whyBeginners: "Always prefer to keep whichever meeting FINISHES FIRST when there's a conflict - it clears up the schedule fastest, leaving the most room for other meetings later.",
      theory: "O(n log n): sorting dominates.",
      logicSteps: [
        "Sort intervals by end time",
        "lastEnd = intervals[0][1], count = 0 (removals)",
        "For each subsequent interval: if start < lastEnd, overlap - remove it (count++). Else, keep it, update lastEnd",
      ],
      code: `int eraseOverlapIntervals(int[][] intervals) {
    if (intervals.length == 0) return 0;

    Arrays.sort(intervals, (a, b) -> a[1] - b[1]);  // Sort by END time

    int count = 0;
    int lastEnd = intervals[0][1];

    for (int i = 1; i < intervals.length; i++) {
        if (intervals[i][0] < lastEnd) {
            count++;  // Overlap - remove this interval
        } else {
            lastEnd = intervals[i][1];  // Keep this interval, update boundary
        }
    }

    return count;
}`,
      codeAnnotations: [
        {
          line: "Arrays.sort(intervals, (a, b) -> a[1] - b[1])",
          why: "Sort by END time - critical for the greedy strategy to work correctly.",
        },
        {
          line: "if (intervals[i][0] < lastEnd) count++",
          why: "Overlap detected - since sorted by end, current interval's end is >= lastEnd, so removing IT (keeping the earlier-ending one) is always optimal.",
        },
        {
          line: "else lastEnd = intervals[i][1]",
          why: "No overlap - keep this interval, update our tracking boundary to its end.",
        },
      ],
      dryRun: [
        {
          label: "intervals = [[1,2],[2,3],[3,4],[1,3]]",
          lines: [
            "After sort by end: [[1,2],[2,3],[1,3],[3,4]]",
            "",
            "lastEnd=2 (from [1,2]), count=0",
            "",
            "i=1: [2,3]. start=2 < lastEnd=2? NO. Keep. lastEnd=3",
            "i=2: [1,3]. start=1 < lastEnd=3? YES! Overlap. count=1 (remove this)",
            "i=3: [3,4]. start=3 < lastEnd=3? NO. Keep. lastEnd=4",
            "",
            "Return count=1 ✓",
          ],
        },
      ],
      timeComplexity: "O(n log n)",
      timeWhy: "Sorting dominates; single pass afterward is O(n).",
      spaceComplexity: "O(1)",
      spaceWhy: "Only tracking count and lastEnd (excluding sort space).",
      weaknesses: [],
      mistakes: [
        {
          bug: "Sorted by START time instead of END time",
          why: "The greedy 'keep earliest-ending' strategy specifically requires END-time sorting to work correctly.",
        },
        {
          bug: "Updated lastEnd even when removing an interval",
          why: "When removing (overlap found), lastEnd should stay the SAME (the earlier-ending interval we're keeping), not update to the removed interval's end.",
        },
      ],
      quiz: {
        question: "Why sort by END time instead of start time?",
        options: ["Arbitrary", "Greedy strategy specifically needs to identify which interval ends EARLIEST to maximize future non-overlapping room", "No real difference", "Sorting by start also works identically"],
        answer: 1,
      },
      pausePrompt: "Trace intervals=[[1,100],[11,22],[1,11],[2,12]] and find minimum removals.",
    },
  ],
  visualSummary: "Greedy sort-by-end + single pass: O(n log n) time.",
  fixTheCode: {
    brokenCode: `int eraseOverlapIntervals(int[][] intervals) {
    if (intervals.length == 0) return 0;
    Arrays.sort(intervals, (a, b) -> a[0] - b[0]);  // BUG: sorted by START, not end!

    int count = 0;
    int lastEnd = intervals[0][1];

    for (int i = 1; i < intervals.length; i++) {
        if (intervals[i][0] < lastEnd) {
            count++;
            lastEnd = Math.min(lastEnd, intervals[i][1]);  // Attempted fix, but wrong sort breaks strategy
        } else {
            lastEnd = intervals[i][1];
        }
    }

    return count;
}`,
    bugs: [
      "Sorts by start time instead of end time.",
      "The greedy 'always keep earliest-ending interval' strategy fundamentally requires end-time sorting to correctly identify optimal removals.",
    ],
    fixedCode: `int eraseOverlapIntervals(int[][] intervals) {
    if (intervals.length == 0) return 0;
    Arrays.sort(intervals, (a, b) -> a[1] - b[1]);  // FIX: sort by END time

    int count = 0;
    int lastEnd = intervals[0][1];

    for (int i = 1; i < intervals.length; i++) {
        if (intervals[i][0] < lastEnd) {
            count++;
        } else {
            lastEnd = intervals[i][1];
        }
    }

    return count;
}`,
    debugSteps: [
      "Broken: incorrect sort order leads to suboptimal greedy choices, wrong removal count",
      "Fixed: correct end-time sorting enables the greedy strategy to find the true minimum removals",
    ],
  },
  timedMinutes: 20,
  timedPrompt: "Code the greedy sort-by-end solution in 20 minutes.",
  masteryQuiz: [
    {
      category: "concept",
      question: "Why sort by END time specifically?",
      options: ["Arbitrary", "Greedily keeping the earliest-ending interval maximizes room for future non-overlapping intervals", "Same as sorting by start", "Random choice"],
      answer: 1,
    },
  ],
  takeaways: [
    "Sort by END time (not start) - critical for this greedy strategy.",
    "Keep intervals that don't overlap with the last KEPT interval; remove overlapping ones.",
    "O(n log n) time via sorting.",
  ],
  relatedPatterns: [
    "Merge Intervals (sorts by start, different goal)",
    "Meeting Rooms II (related interval scheduling, uses heap)",
  ],
};
