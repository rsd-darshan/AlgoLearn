import type { GrindProblemContent } from "../types";

export const meetingRoomsIIGrind: GrindProblemContent = {
  slug: "meeting-rooms-ii",
  pattern: "Heap",
  dataStructures: ["Min-Heap", "Sorting", "Intervals"],
  depth: "full",
  realWorldAnalogy: "Finding the MINIMUM number of conference rooms needed to host all meetings without conflicts. Track room availability using a min-heap of 'end times' - when a new meeting starts, check if the EARLIEST-ending room has freed up; if so, reuse it, otherwise need a new room.",
  analogy: "Given meeting time intervals, find the minimum number of conference rooms required to hold all meetings.",
  intuition: "Sort meetings by start time. Use a min-heap tracking end times of ROOMS CURRENTLY IN USE. For each meeting, if the earliest-ending room (heap top) has already ended by this meeting's start, reuse that room (pop, push new end time). Otherwise, allocate a new room (just push). Heap size at the end = min rooms needed.",
  whyTricky: ["Must sort by START time (to process meetings in chronological order), while the HEAP tracks end times (to know which room frees up first).", "Heap size represents rooms CURRENTLY occupied, which naturally gives the maximum concurrent rooms needed."],
  hiddenClues: ["Min-heap of end times, representing currently occupied rooms.", "If heap top (earliest end time) <= current meeting's start, that room is free - reuse it (pop old, push new end).", "Otherwise, need an additional room - just push new end time without popping."],
  constraints: ["1 ≤ intervals.length ≤ 10^4"],
  examples: [
    {
      input: "intervals = [[0,30],[5,10],[15,20]]",
      output: "2",
      explanation: "Need 2 rooms: [0,30] occupies one room the whole time; [5,10] and [15,20] can share the second room.",
    },
  ],
  edgeCases: ["No overlapping meetings at all → 1 room suffices", "All meetings overlap simultaneously → n rooms needed"],
  interviewerFocus: ["Why use a min-heap of end times specifically?", "How does heap size represent the answer?"],
  whyBruteFirst: "Brute: for each meeting, check all others for overlaps, track max concurrent = O(n²). Optimal: sort + min-heap = O(n log n).",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — Check All Pairs for Max Concurrent",
      intuition: "For each point in time (or each meeting start), count how many meetings are active simultaneously; track the maximum.",
      whyBeginners: "For every meeting's start time, count how many OTHER meetings are still ongoing at that exact moment - the biggest such count is your answer.",
      theory: "O(n²): for each meeting, check against all others.",
      logicSteps: ["For each meeting's start time, count overlapping meetings (including itself)", "Track the maximum count found"],
      code: `int minMeetingRooms(int[][] intervals) {
    int maxRooms = 0;

    for (int[] interval : intervals) {
        int count = 0;
        for (int[] other : intervals) {
            if (other[0] < interval[1] && interval[0] < other[1]) {
                count++;
            }
        }
        maxRooms = Math.max(maxRooms, count);
    }

    return maxRooms;
}`,
      codeAnnotations: [],
      dryRun: [],
      timeComplexity: "O(n²)",
      timeWhy: "For each meeting, check against all others.",
      spaceComplexity: "O(1)",
      spaceWhy: "Only tracking counts.",
      weaknesses: ["Quadratic time - can be significantly improved."],
      mistakes: [],
      quiz: {
        question: "Can we track room usage more efficiently?",
        options: ["No", "Yes, using a min-heap of end times combined with sorted start times", "Maybe", "Unlikely"],
        answer: 1,
      },
    },
    {
      level: "optimal",
      title: "Optimal — Sort + Min-Heap of End Times",
      intuition: "Sort meetings by start time. Use a min-heap to track end times of rooms currently in use. For each meeting, check if the earliest-ending room (heap top) is free by now - reuse if so, otherwise allocate a new room.",
      whyBeginners: "Process meetings in the order they start. Keep a 'sorted list of when each currently-used room frees up'. If the SOONEST-freeing room is already free by the time a new meeting starts, reuse that exact room. Otherwise, you need a brand new room.",
      theory: "O(n log n): sorting plus heap operations.",
      logicSteps: [
        "Sort intervals by start time",
        "Min-heap tracks end times of occupied rooms",
        "For each meeting: if heap top <= current start, pop (room freed), push new end time (reuse room)",
        "Otherwise, push new end time without popping (new room needed)",
        "Return heap size at the end (max concurrent rooms used)",
      ],
      code: `int minMeetingRooms(int[][] intervals) {
    if (intervals.length == 0) return 0;

    Arrays.sort(intervals, (a, b) -> a[0] - b[0]);

    PriorityQueue<Integer> minHeap = new PriorityQueue<>();  // Tracks end times
    minHeap.offer(intervals[0][1]);

    for (int i = 1; i < intervals.length; i++) {
        if (minHeap.peek() <= intervals[i][0]) {
            minHeap.poll();  // Room freed up, reuse it
        }
        minHeap.offer(intervals[i][1]);  // Occupy room (new or reused) until this meeting's end
    }

    return minHeap.size();
}`,
      codeAnnotations: [
        {
          line: "Arrays.sort(intervals, (a, b) -> a[0] - b[0])",
          why: "Process meetings in chronological start order.",
        },
        {
          line: "if (minHeap.peek() <= intervals[i][0]) minHeap.poll()",
          why: "Earliest-ending room has already finished by this meeting's start - free to reuse, remove its old end time.",
        },
        {
          line: "minHeap.offer(intervals[i][1])",
          why: "Occupy a room (either freshly reused or brand new) with this meeting's end time.",
        },
      ],
      dryRun: [
        {
          label: "intervals = [[0,30],[5,10],[15,20]]",
          lines: [
            "Sorted by start (already sorted): [[0,30],[5,10],[15,20]]",
            "",
            "heap=[30] (from [0,30])",
            "",
            "i=1: [5,10]. heap top=30. 30<=5? NO. New room needed. heap=[10,30]",
            "",
            "i=2: [15,20]. heap top=10. 10<=15? YES! Reuse: poll 10. heap=[30]. Push 20. heap=[20,30]",
            "",
            "Final heap.size()=2 ✓",
          ],
        },
      ],
      timeComplexity: "O(n log n)",
      timeWhy: "Sorting O(n log n) plus n heap operations each O(log n).",
      spaceComplexity: "O(n)",
      spaceWhy: "Heap can hold up to n end times in worst case.",
      weaknesses: [],
      mistakes: [
        {
          bug: "Used < instead of <= when checking if room is free",
          why: "A meeting ending exactly when another starts should allow room reuse (back-to-back scheduling is valid, not a conflict).",
        },
        {
          bug: "Always pushed without checking/popping first",
          why: "Would never reuse rooms, always allocating new ones - massively overcounts needed rooms.",
        },
      ],
      quiz: {
        question: "Why does final heap size represent the answer?",
        options: ["Coincidence", "Heap contains end times of all CURRENTLY occupied rooms at the point of maximum concurrent usage", "Random correlation", "It's actually the wrong approach"],
        answer: 1,
      },
      pausePrompt: "Trace intervals=[[7,10],[2,4]] - how many rooms needed?",
    },
  ],
  visualSummary: "Brute: check all pairs O(n²). Optimal: sort + min-heap O(n log n).",
  fixTheCode: {
    brokenCode: `int minMeetingRooms(int[][] intervals) {
    if (intervals.length == 0) return 0;
    Arrays.sort(intervals, (a, b) -> a[0] - b[0]);

    PriorityQueue<Integer> minHeap = new PriorityQueue<>();
    minHeap.offer(intervals[0][1]);

    for (int i = 1; i < intervals.length; i++) {
        if (minHeap.peek() < intervals[i][0]) {  // BUG: should be <=!
            minHeap.poll();
        }
        minHeap.offer(intervals[i][1]);
    }

    return minHeap.size();
}`,
    bugs: [
      "Uses < instead of <= when checking room availability.",
      "A meeting ending EXACTLY when another starts (back-to-back) should allow reuse, but this treats it as still occupied, potentially overcounting rooms needed.",
    ],
    fixedCode: `int minMeetingRooms(int[][] intervals) {
    if (intervals.length == 0) return 0;
    Arrays.sort(intervals, (a, b) -> a[0] - b[0]);

    PriorityQueue<Integer> minHeap = new PriorityQueue<>();
    minHeap.offer(intervals[0][1]);

    for (int i = 1; i < intervals.length; i++) {
        if (minHeap.peek() <= intervals[i][0]) {  // FIX: <=
            minHeap.poll();
        }
        minHeap.offer(intervals[i][1]);
    }

    return minHeap.size();
}`,
    debugSteps: [
      "Broken: intervals=[[1,5],[5,10]] incorrectly requires 2 rooms instead of correctly reusing for back-to-back meetings",
      "Fixed: correctly allows room reuse when one meeting ends exactly as another begins",
    ],
  },
  timedMinutes: 25,
  timedPrompt: "Code the min-heap solution for Meeting Rooms II in 25 minutes.",
  masteryQuiz: [
    {
      category: "concept",
      question: "What does the min-heap track?",
      options: ["Start times", "End times of currently occupied rooms", "Meeting durations", "Room numbers"],
      answer: 1,
    },
    {
      category: "technique",
      question: "Why sort by start time but heap by end time?",
      options: ["Arbitrary", "Process meetings chronologically (start order) while tracking which room frees up SOONEST (end time) for reuse decisions", "Doesn't matter", "Should sort by end time too"],
      answer: 1,
    },
  ],
  takeaways: [
    "Sort by start time; min-heap tracks end times of occupied rooms.",
    "Reuse a room if its end time <= current meeting's start (back-to-back is fine).",
    "Final heap size = minimum rooms needed (max concurrent usage).",
  ],
  relatedPatterns: [
    "Meeting Rooms (simpler version, just checks feasibility with 1 room)",
    "Non-overlapping Intervals (related interval scheduling, different goal)",
  ],
};
