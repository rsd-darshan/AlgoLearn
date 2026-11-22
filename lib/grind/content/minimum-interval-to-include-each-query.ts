import type { GrindProblemContent } from "../types";

export const minimumIntervalToIncludeEachQueryGrind: GrindProblemContent = {
  slug: "minimum-interval-to-include-each-query",
  pattern: "Heap + Sort",
  dataStructures: ["Min-Heap", "Sorting", "Intervals"],
  depth: "full",
  realWorldAnalogy: "Given a set of event time-ranges (like conference room bookings) and a list of specific moments you care about, find the SMALLEST booking that covers each specific moment - like finding the shortest meeting that was happening at exactly 2:15pm. Process queries in sorted order, adding intervals as they become 'active' (their start has passed), and use a min-heap to always know the smallest active interval by size.",
  analogy: "Given intervals and queries (specific points), for each query find the size of the SMALLEST interval that contains it. Return -1 if no interval contains that query point.",
  intuition: "Sort both intervals (by start) and queries. Process queries in increasing order, adding all intervals that have 'started' (start <= query) to a min-heap ordered by interval SIZE. Before answering each query, pop off any heap-top intervals that have already 'ended' (their end < query) - they're no longer relevant. The heap top is then the smallest currently-valid interval.",
  whyTricky: ["Must process queries in SORTED order (not original order) for the two-pointer/heap approach to work, then map answers back to original query positions.", "Must lazily remove expired intervals from heap top (end < current query) - can't remove from the middle of a heap efficiently, so removal must happen naturally as we check the top."],
  hiddenClues: ["Sort intervals by start time; sort queries but remember their original indices.", "Min-heap ordered by (size, end) - size determines priority.", "For each query (in sorted order): add all intervals with start<=query to heap. Pop expired intervals (end<query) from heap top. Heap top (if any) is the answer."],
  constraints: ["1 ≤ intervals.length, queries.length ≤ 10^5"],
  examples: [
    {
      input: "intervals = [[1,4],[2,4],[3,6],[4,4]], queries = [2,3,4,5]",
      output: "[3,3,1,4]",
      explanation: "For query=2: smallest containing interval is [1,4] or [2,4], size 3. For query=4: [4,4] has size 1 (smallest).",
    },
  ],
  edgeCases: ["Query not covered by any interval → -1", "Multiple intervals of the same size covering a query → any works, size is what matters"],
  interviewerFocus: ["Why sort queries even though we need original-order output?", "Why use a min-heap ordered by size specifically?"],
  whyBruteFirst: "Brute: for each query, check all intervals for containment, track minimum size = O(n×m). Optimal: sort both, sweep with min-heap = O((n+m) log(n+m)).",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — Check All Intervals Per Query",
      intuition: "For each query, scan through all intervals, check if it's contained, track the minimum size found.",
      whyBeginners: "For every moment you care about, check EVERY interval to see if it covers that moment, remembering the smallest one that does.",
      theory: "O(n×m): n queries, each scanning m intervals.",
      logicSteps: ["For each query: for each interval, check start<=query<=end, track min size"],
      code: `int[] minInterval(int[][] intervals, int[] queries) {
    int[] result = new int[queries.length];

    for (int i = 0; i < queries.length; i++) {
        int q = queries[i];
        int minSize = Integer.MAX_VALUE;

        for (int[] interval : intervals) {
            if (interval[0] <= q && q <= interval[1]) {
                minSize = Math.min(minSize, interval[1] - interval[0] + 1);
            }
        }

        result[i] = minSize == Integer.MAX_VALUE ? -1 : minSize;
    }

    return result;
}`,
      codeAnnotations: [],
      dryRun: [],
      timeComplexity: "O(n × m)",
      timeWhy: "Each query scans all intervals.",
      spaceComplexity: "O(1)",
      spaceWhy: "Only tracking min size (excluding output).",
      weaknesses: ["Quadratic time - very slow for large inputs."],
      mistakes: [],
      quiz: {
        question: "Can we avoid rechecking all intervals for every query?",
        options: ["No", "Yes, by sorting and using a min-heap sweep", "Maybe", "Unlikely"],
        answer: 1,
      },
    },
    {
      level: "optimal",
      title: "Optimal — Sort + Min-Heap Sweep",
      intuition: "Sort intervals by start, sort queries (keeping original indices). Sweep through sorted queries: add newly-active intervals to a min-heap (ordered by size), remove expired ones from heap top, then heap top gives the answer.",
      whyBeginners: "Line up your queries from earliest to latest. As you move through them, keep 'checking in' any interval that has started by now (into a special box that always keeps the SMALLEST interval on top). Throw out any that have already ended. Whatever's on top of the box is your answer for this moment.",
      theory: "O((n+m) log(n+m)): sorting dominates, heap operations O(log n) each.",
      logicSteps: [
        "Sort intervals by start time",
        "Create array of (query value, original index) pairs, sort by query value",
        "Min-heap ordered by (size, end)",
        "For each sorted query: add all intervals with start<=query to heap. Pop expired (end<query) from heap top. Record heap top's size (or -1) at ORIGINAL index",
      ],
      code: `int[] minInterval(int[][] intervals, int[] queries) {
    Arrays.sort(intervals, (a, b) -> a[0] - b[0]);

    int m = queries.length;
    Integer[] queryIndices = new Integer[m];
    for (int i = 0; i < m; i++) queryIndices[i] = i;
    Arrays.sort(queryIndices, (a, b) -> queries[a] - queries[b]);

    PriorityQueue<int[]> minHeap = new PriorityQueue<>((a, b) -> a[0] - b[0]);  // {size, end}
    int[] result = new int[m];
    int idx = 0;

    for (int qi : queryIndices) {
        int q = queries[qi];

        // Add all intervals that have started
        while (idx < intervals.length && intervals[idx][0] <= q) {
            int size = intervals[idx][1] - intervals[idx][0] + 1;
            minHeap.offer(new int[]{size, intervals[idx][1]});
            idx++;
        }

        // Remove expired intervals (end < current query)
        while (!minHeap.isEmpty() && minHeap.peek()[1] < q) {
            minHeap.poll();
        }

        result[qi] = minHeap.isEmpty() ? -1 : minHeap.peek()[0];
    }

    return result;
}`,
      codeAnnotations: [
        {
          line: "Arrays.sort(queryIndices, (a, b) -> queries[a] - queries[b])",
          why: "Sort query INDICES (not values directly) so we can map answers back to their ORIGINAL positions in the output array.",
        },
        {
          line: "while (idx < intervals.length && intervals[idx][0] <= q) { ...; idx++; }",
          why: "Add all intervals that have 'started' by this query point (two-pointer style sweep, never revisits).",
        },
        {
          line: "while (!minHeap.isEmpty() && minHeap.peek()[1] < q) minHeap.poll()",
          why: "Lazily remove expired intervals from heap TOP only - this works because we only care about the top (smallest) for the answer.",
        },
      ],
      dryRun: [
        {
          label: "intervals=[[1,4],[2,4],[3,6],[4,4]] (sorted by start), queries=[2,3,4,5]",
          lines: [
            "Sorted queryIndices by value: [0(q=2),1(q=3),2(q=4),3(q=5)] (already in order here)",
            "",
            "q=2 (idx=0): add intervals with start<=2: [1,4](size4),[2,4](size3). idx=2",
            "  heap=[(3,4),(4,4)] (ordered by size, top is size3)",
            "  Remove expired (end<2): none. Top size=3. result[0]=3",
            "",
            "q=3: add intervals with start<=3: [3,6](size4). idx=3",
            "  heap=[(3,4),(4,4),(4,6)]",
            "  Remove expired (end<3): none. Top size=3. result[1]=3",
            "",
            "q=4: add intervals with start<=4: [4,4](size1). idx=4",
            "  heap=[(1,4),(3,4),(4,4),(4,6)]",
            "  Remove expired (end<4): none. Top size=1. result[2]=1",
            "",
            "q=5: no new intervals to add (idx already at end)",
            "  Remove expired (end<5): pop(1,4) end=4<5 removed. pop(3,4) end=4<5 removed. pop(4,4) end=4<5 removed.",
            "  heap=[(4,6)]. Top size=4. result[3]=4",
            "",
            "Result: [3,3,1,4] ✓",
          ],
        },
      ],
      timeComplexity: "O((n+m) log(n+m))",
      timeWhy: "Sorting intervals and queries, plus each interval/query processed once with O(log n) heap operations.",
      spaceComplexity: "O(n+m)",
      spaceWhy: "Heap storage plus index arrays.",
      weaknesses: ["Conceptually intricate: combines sorting, two-pointer sweep, AND heap lazy-deletion simultaneously."],
      mistakes: [
        {
          bug: "Sorted queries directly (losing original indices) instead of sorting index array",
          why: "Would produce answers in sorted-query order, not matching the required ORIGINAL query order for output.",
        },
        {
          bug: "Removed expired intervals from anywhere in the heap instead of just checking/popping the top",
          why: "Heaps only efficiently support top removal - lazy deletion (only checking/removing top when needed) is the correct pattern here.",
        },
      ],
      quiz: {
        question: "Why sort query INDICES rather than query values directly?",
        options: ["Arbitrary", "Need to map computed answers back to their ORIGINAL positions in the output array", "Performance only", "Not actually necessary"],
        answer: 1,
      },
      pausePrompt: "Trace a query value that falls BETWEEN two interval starts with no covering interval - verify -1 is returned.",
    },
  ],
  visualSummary: "Sort intervals+queries, sweep with min-heap (lazy expiration): O((n+m) log(n+m)) time.",
  fixTheCode: {
    brokenCode: `int[] minInterval(int[][] intervals, int[] queries) {
    Arrays.sort(intervals, (a, b) -> a[0] - b[0]);
    Arrays.sort(queries);  // BUG: loses original indices!

    PriorityQueue<int[]> minHeap = new PriorityQueue<>((a, b) -> a[0] - b[0]);
    int[] result = new int[queries.length];
    int idx = 0;

    for (int i = 0; i < queries.length; i++) {
        int q = queries[i];
        while (idx < intervals.length && intervals[idx][0] <= q) {
            int size = intervals[idx][1] - intervals[idx][0] + 1;
            minHeap.offer(new int[]{size, intervals[idx][1]});
            idx++;
        }
        while (!minHeap.isEmpty() && minHeap.peek()[1] < q) {
            minHeap.poll();
        }
        result[i] = minHeap.isEmpty() ? -1 : minHeap.peek()[0];  // Wrong position!
    }

    return result;
}`,
    bugs: [
      "Sorts the queries array directly, destroying the mapping to original query positions.",
      "Result array ends up in SORTED query order, not matching the expected output order (which must correspond to the original input query order).",
    ],
    fixedCode: `int[] minInterval(int[][] intervals, int[] queries) {
    Arrays.sort(intervals, (a, b) -> a[0] - b[0]);

    int m = queries.length;
    Integer[] queryIndices = new Integer[m];  // FIX: track original indices
    for (int i = 0; i < m; i++) queryIndices[i] = i;
    Arrays.sort(queryIndices, (a, b) -> queries[a] - queries[b]);

    PriorityQueue<int[]> minHeap = new PriorityQueue<>((a, b) -> a[0] - b[0]);
    int[] result = new int[m];
    int idx = 0;

    for (int qi : queryIndices) {
        int q = queries[qi];
        while (idx < intervals.length && intervals[idx][0] <= q) {
            int size = intervals[idx][1] - intervals[idx][0] + 1;
            minHeap.offer(new int[]{size, intervals[idx][1]});
            idx++;
        }
        while (!minHeap.isEmpty() && minHeap.peek()[1] < q) {
            minHeap.poll();
        }
        result[qi] = minHeap.isEmpty() ? -1 : minHeap.peek()[0];  // FIX: correct original position
    }

    return result;
}`,
    debugSteps: [
      "Broken: output array values end up in sorted-query order, misaligned with the expected original query order",
      "Fixed: correctly maps each computed answer back to its original query position using tracked indices",
    ],
  },
  timedMinutes: 35,
  timedPrompt: "Code the sort + min-heap sweep solution in 35 minutes. This is a genuinely challenging Hard problem combining multiple techniques!",
  masteryQuiz: [
    {
      category: "concept",
      question: "Why must we sort queries but still output in ORIGINAL order?",
      options: ["No real reason", "Sorting enables the sweep algorithm, but the problem expects answers matching input query order", "Sorting isn't actually needed", "Should output in sorted order"],
      answer: 1,
    },
    {
      category: "technique",
      question: "Why is lazy deletion (checking heap top) sufficient for removing expired intervals?",
      options: ["It's not sufficient", "We only ever need the heap's smallest (top) element for answers; expired middle entries just sit unused until eventually popped", "Requires full heap rebuild", "Random property"],
      answer: 1,
    },
  ],
  takeaways: [
    "Sort intervals by start, sort query INDICES by query value (preserving original positions).",
    "Sweep through sorted queries: add newly-started intervals to min-heap, lazily remove expired ones from top.",
    "Min-heap ordered by size gives the smallest valid interval directly.",
  ],
  relatedPatterns: [
    "Meeting Rooms II (similar heap-based interval sweep)",
    "Merge Intervals (foundational interval sorting technique)",
  ],
};
