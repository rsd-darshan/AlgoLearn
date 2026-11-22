import type { GrindProblemContent } from "../types";

export const meetingRoomsGrind: GrindProblemContent = {
  slug: "meeting-rooms",
  pattern: "Sort",
  dataStructures: ["Array", "Sorting"],
  depth: "full",
  realWorldAnalogy: "Checking if one person can attend ALL their scheduled meetings without any conflicts - simply sort meetings by start time and check if any meeting starts before the previous one ends.",
  analogy: "Given meeting time intervals, determine if a person could attend ALL of them (no two meetings overlap).",
  intuition: "Sort intervals by start time. Check each adjacent pair: if current meeting starts before the previous one ends, there's a conflict - return false.",
  whyTricky: ["Simple problem, but the key insight is that sorting reduces the check to just ADJACENT pairs, not all pairs.", "Overlap condition after sorting: current.start < previous.end (strict less-than for touching-is-okay semantics, matching typical meeting conventions)."],
  hiddenClues: ["Sort by start time.", "For each i>0: if intervals[i][0] < intervals[i-1][1], conflict exists."],
  constraints: ["0 ≤ intervals.length ≤ 10^4"],
  examples: [
    {
      input: "intervals = [[0,30],[5,10],[15,20]]",
      output: "false",
      explanation: "[5,10] starts before [0,30] ends - overlap, can't attend both.",
    },
  ],
  edgeCases: ["Empty or single meeting → always true", "Meetings touching exactly at boundaries (e.g., [1,5],[5,10]) → typically considered non-conflicting"],
  interviewerFocus: ["Why does sorting reduce this to adjacent-pair checking?", "What's the exact boundary condition (touching vs overlapping)?"],
  whyBruteFirst: "Brute: check all O(n²) pairs for overlap. Optimal: sort + adjacent check = O(n log n).",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — Check All Pairs",
      intuition: "For every pair of meetings, check if they overlap.",
      whyBeginners: "Compare every meeting against every other meeting for conflicts.",
      theory: "O(n²): all pairs checked.",
      logicSteps: ["For each pair (i,j): check if they overlap (one starts before the other ends)"],
      code: `boolean canAttendMeetings(int[][] intervals) {
    for (int i = 0; i < intervals.length; i++) {
        for (int j = i + 1; j < intervals.length; j++) {
            if (intervals[i][0] < intervals[j][1] && intervals[j][0] < intervals[i][1]) {
                return false;  // Overlap found
            }
        }
    }
    return true;
}`,
      codeAnnotations: [],
      dryRun: [],
      timeComplexity: "O(n²)",
      timeWhy: "All pairs checked.",
      spaceComplexity: "O(1)",
      spaceWhy: "No extra storage.",
      weaknesses: ["Quadratic time - can be improved with sorting."],
      mistakes: [],
      quiz: {
        question: "Can sorting reduce this to fewer comparisons?",
        options: ["No", "Yes, only adjacent pairs need checking after sorting", "Maybe", "Unlikely"],
        answer: 1,
      },
    },
    {
      level: "optimal",
      title: "Optimal — Sort + Adjacent Check",
      intuition: "Sort by start time. After sorting, only need to check each interval against the PREVIOUS one - if any adjacent pair conflicts, so would the overall answer.",
      whyBeginners: "Line up your meetings in order of when they start. Now just walk down the line checking: does this meeting start before the previous one actually finished? If so, conflict.",
      theory: "O(n log n): sorting dominates.",
      logicSteps: ["Sort by start time", "For each i from 1: if intervals[i][0] < intervals[i-1][1], return false", "If loop completes, return true"],
      code: `boolean canAttendMeetings(int[][] intervals) {
    Arrays.sort(intervals, (a, b) -> a[0] - b[0]);

    for (int i = 1; i < intervals.length; i++) {
        if (intervals[i][0] < intervals[i - 1][1]) {
            return false;  // Overlap with previous meeting
        }
    }

    return true;
}`,
      codeAnnotations: [
        {
          line: "Arrays.sort(intervals, (a, b) -> a[0] - b[0])",
          why: "Sort by start time - enables simple adjacent-pair checking.",
        },
        {
          line: "if (intervals[i][0] < intervals[i - 1][1])",
          why: "Current meeting starts before previous one ends - direct conflict.",
        },
      ],
      dryRun: [
        {
          label: "intervals = [[0,30],[5,10],[15,20]]",
          lines: [
            "After sort: [[0,30],[5,10],[15,20]]",
            "",
            "i=1: [5,10]. start=5 < prev.end=30? YES! Conflict.",
            "",
            "Return false ✓",
          ],
        },
      ],
      timeComplexity: "O(n log n)",
      timeWhy: "Sorting dominates.",
      spaceComplexity: "O(1)",
      spaceWhy: "Only loop variables (excluding sort space).",
      weaknesses: [],
      mistakes: [
        {
          bug: "Forgot to sort before checking adjacent pairs",
          why: "Without sorting, adjacent pairs in original order don't reliably represent all potential conflicts.",
        },
      ],
      quiz: {
        question: "Why does sorting reduce checks to just adjacent pairs?",
        options: ["Arbitrary", "Once sorted by start time, if a conflict exists anywhere, it must appear between some adjacent pair", "Coincidence", "Not actually valid"],
        answer: 1,
      },
    },
  ],
  visualSummary: "Brute: check all pairs O(n²). Optimal: sort + adjacent check O(n log n).",
  fixTheCode: {
    brokenCode: `boolean canAttendMeetings(int[][] intervals) {
    // BUG: forgot to sort!
    for (int i = 1; i < intervals.length; i++) {
        if (intervals[i][0] < intervals[i - 1][1]) {
            return false;
        }
    }
    return true;
}`,
    bugs: [
      "Missing the sort step.",
      "Without sorting, checking only adjacent pairs in ORIGINAL order misses conflicts between non-adjacent (in original order) meetings.",
    ],
    fixedCode: `boolean canAttendMeetings(int[][] intervals) {
    Arrays.sort(intervals, (a, b) -> a[0] - b[0]);  // FIX
    for (int i = 1; i < intervals.length; i++) {
        if (intervals[i][0] < intervals[i - 1][1]) {
            return false;
        }
    }
    return true;
}`,
    debugSteps: [
      "Broken: intervals=[[5,10],[0,30]] misses the conflict since they're not compared correctly without sorting",
      "Fixed: sorting first ensures adjacent checking correctly catches all conflicts",
    ],
  },
  timedMinutes: 10,
  timedPrompt: "Code sort + adjacent check in 10 minutes.",
  masteryQuiz: [
    {
      category: "concept",
      question: "Why sort before checking?",
      options: ["Not necessary", "Ensures conflicts are detectable via simple adjacent-pair comparison", "Style choice", "Random requirement"],
      answer: 1,
    },
  ],
  takeaways: [
    "Sort by start time, then check only adjacent pairs for conflicts.",
    "O(n log n) time - much better than checking all O(n²) pairs.",
  ],
  relatedPatterns: [
    "Meeting Rooms II (extends this to find MINIMUM rooms needed)",
    "Merge Intervals (similar sort-then-scan technique)",
  ],
};
