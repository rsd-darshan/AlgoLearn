import type { GrindProblemContent } from "../types";

export const kClosestPointsToOriginGrind: GrindProblemContent = {
  slug: "k-closest-points-to-origin",
  pattern: "Heap",
  dataStructures: ["Max-Heap", "PriorityQueue"],
  depth: "full",
  realWorldAnalogy: "Finding the k nearest houses to a school on a map. Instead of sorting ALL houses by distance, maintain a 'shortlist' of size k using a max-heap - whenever a closer house appears, evict the farthest one from the shortlist.",
  analogy: "Given points on a 2D plane, find the k points closest to the origin (0,0).",
  intuition: "Max-heap of size k, ordered by distance. If a new point is closer than the heap's farthest (top), evict the farthest and add the new point.",
  whyTricky: ["Use MAX-heap (not min) since we want to evict the FARTHEST when we find something closer.", "No need to compute actual sqrt distance - squared distance preserves ordering and avoids floating point."],
  hiddenClues: ["Distance² = x² + y² (skip sqrt, it's monotonic so ordering is preserved).", "Max-heap size k: top is the farthest among the k closest found so far."],
  constraints: ["1 ≤ k ≤ points.length ≤ 10^4", "-10^4 ≤ x, y ≤ 10^4"],
  examples: [
    {
      input: "points = [[1,3],[-2,2]], k = 1",
      output: "[[-2,2]]",
      explanation: "Distance of [1,3]=√10, [-2,2]=√8. [-2,2] is closer.",
    },
  ],
  edgeCases: ["k equals points.length → return all points", "Points with same distance"],
  interviewerFocus: ["Why max-heap for k CLOSEST?", "Why skip sqrt calculation?"],
  whyBruteFirst: "Brute: sort all points by distance = O(n log n). Optimal: max-heap of size k = O(n log k), better when k << n.",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — Sort All Points",
      intuition: "Compute distance for every point, sort by distance, take first k.",
      whyBeginners: "Simple: sort everyone by distance, grab the k nearest.",
      theory: "O(n log n).",
      logicSteps: ["Compute distance² for each point", "Sort by distance", "Return first k"],
      code: `int[][] kClosest(int[][] points, int k) {
    Arrays.sort(points, (a, b) ->
        (a[0]*a[0] + a[1]*a[1]) - (b[0]*b[0] + b[1]*b[1])
    );
    return Arrays.copyOfRange(points, 0, k);
}`,
      codeAnnotations: [
        {
          line: "(a[0]*a[0] + a[1]*a[1]) - (b[0]*b[0] + b[1]*b[1])",
          why: "Compare squared distances directly, no need for sqrt.",
        },
      ],
      dryRun: [],
      timeComplexity: "O(n log n)",
      timeWhy: "Full sort of all points.",
      spaceComplexity: "O(log n) to O(n)",
      spaceWhy: "Sorting algorithm overhead.",
      weaknesses: ["Sorts ALL points even if k is much smaller than n."],
      mistakes: [],
      quiz: {
        question: "Can we do better when k << n?",
        options: ["No", "Yes, max-heap of size k gives O(n log k)", "Maybe", "Unlikely"],
        answer: 1,
      },
    },
    {
      level: "optimal",
      title: "Optimal — Max-Heap of Size k",
      intuition: "Maintain a max-heap of size k (ordered by distance). If new point is closer than heap's farthest, evict farthest and add new point.",
      whyBeginners: "Keep a 'closest k' shortlist. The FARTHEST one in that shortlist sits at the top of a max-heap; new closer points bump it out.",
      theory: "O(n log k): n points, each heap operation O(log k).",
      logicSteps: [
        "Max-heap ordered by distance², size limit k",
        "For each point: add to heap",
        "If heap size > k, remove the farthest (max)",
        "Return remaining heap contents",
      ],
      code: `int[][] kClosest(int[][] points, int k) {
    PriorityQueue<int[]> maxHeap = new PriorityQueue<>(
        (a, b) -> (b[0]*b[0] + b[1]*b[1]) - (a[0]*a[0] + a[1]*a[1])
    );

    for (int[] point : points) {
        maxHeap.offer(point);
        if (maxHeap.size() > k) {
            maxHeap.poll();  // Remove farthest
        }
    }

    int[][] result = new int[k][2];
    for (int i = 0; i < k; i++) {
        result[i] = maxHeap.poll();
    }
    return result;
}`,
      codeAnnotations: [
        {
          line: "(b[0]*b[0] + b[1]*b[1]) - (a[0]*a[0] + a[1]*a[1])",
          why: "Reversed comparator (b-a instead of a-b) makes this a MAX-heap by distance.",
        },
        {
          line: "if (maxHeap.size() > k) maxHeap.poll()",
          why: "Evict the farthest point when heap exceeds size k.",
        },
      ],
      dryRun: [
        {
          label: "points=[[1,3],[-2,2],[5,8],[0,1]], k=2",
          lines: [
            "Add [1,3] (dist=10): heap=[[1,3]]",
            "Add [-2,2] (dist=8): heap=[[1,3],[-2,2]], size=2<=2, keep both",
            "Add [5,8] (dist=89): heap size=3>2, poll farthest([5,8],dist=89), heap=[[1,3],[-2,2]]",
            "Add [0,1] (dist=1): heap size=3>2, poll farthest([1,3],dist=10), heap=[[-2,2],[0,1]]",
            "Result: [[-2,2],[0,1]] ✓ (closest 2 points)",
          ],
        },
      ],
      timeComplexity: "O(n log k)",
      timeWhy: "n points, each heap operation bounded by O(log k) since heap size capped at k.",
      spaceComplexity: "O(k)",
      spaceWhy: "Heap stores at most k points.",
      weaknesses: ["More complex comparator logic than simple sort."],
      mistakes: [
        {
          bug: "Used min-heap instead of max-heap",
          why: "Would evict the CLOSEST point instead of farthest, giving wrong results.",
        },
        {
          bug: "Computed actual sqrt distance",
          why: "Unnecessary - squared distance preserves the same ordering and avoids floating point issues.",
        },
      ],
      quiz: {
        question: "Why max-heap (not min) for finding k CLOSEST points?",
        options: ["Arbitrary", "Need to evict the FARTHEST point when a closer one is found", "Max-heap is always better", "Required by problem"],
        answer: 1,
      },
    },
  ],
  visualSummary: "Brute: sort all O(n log n). Optimal: max-heap size k O(n log k), better when k << n.",
  fixTheCode: {
    brokenCode: `int[][] kClosest(int[][] points, int k) {
    PriorityQueue<int[]> heap = new PriorityQueue<>(
        (a, b) -> (a[0]*a[0] + a[1]*a[1]) - (b[0]*b[0] + b[1]*b[1])  // BUG: min-heap order!
    );

    for (int[] point : points) {
        heap.offer(point);
        if (heap.size() > k) {
            heap.poll();  // Removes CLOSEST point, wrong!
        }
    }
    // ...
}`,
    bugs: [
      "Comparator creates min-heap (a-b), causing poll() to remove the CLOSEST point instead of farthest.",
    ],
    fixedCode: `int[][] kClosest(int[][] points, int k) {
    PriorityQueue<int[]> heap = new PriorityQueue<>(
        (a, b) -> (b[0]*b[0] + b[1]*b[1]) - (a[0]*a[0] + a[1]*a[1])  // FIX: max-heap order
    );

    for (int[] point : points) {
        heap.offer(point);
        if (heap.size() > k) {
            heap.poll();  // Now correctly removes farthest
        }
    }
    // ...
}`,
    debugSteps: [
      "Broken: evicts closest points, keeps farthest ones - completely wrong result",
      "Fixed: correctly evicts farthest, keeps the k closest points",
    ],
  },
  timedMinutes: 20,
  timedPrompt: "Code the max-heap size-k solution in 20 minutes.",
  masteryQuiz: [
    {
      category: "concept",
      question: "Why skip computing actual sqrt distance?",
      options: ["Sqrt is required", "Squared distance preserves the same relative ordering, avoiding floating point overhead", "Not related", "Makes code longer"],
      answer: 1,
    },
    {
      category: "complexity",
      question: "When is heap approach better than sorting?",
      options: ["Always", "When k is much smaller than n", "Never", "Only for small n"],
      answer: 1,
    },
  ],
  takeaways: [
    "Max-heap of size k: evict farthest when new closer point found.",
    "Skip sqrt - squared distance preserves ordering.",
    "O(n log k) beats O(n log n) when k << n.",
  ],
  relatedPatterns: [
    "Kth Largest Element in a Stream (similar size-k heap pattern)",
    "Kth Largest Element in an Array (related selection problem)",
  ],
};
