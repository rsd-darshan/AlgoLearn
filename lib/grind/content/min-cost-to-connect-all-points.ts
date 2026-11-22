import type { GrindProblemContent } from "../types";

export const minCostToConnectAllPointsGrind: GrindProblemContent = {
  slug: "min-cost-to-connect-all-points",
  pattern: "MST",
  dataStructures: ["Minimum Spanning Tree", "Priority Queue", "Union-Find"],
  depth: "full",
  realWorldAnalogy: "Laying the cheapest possible network of cables to connect a set of cities, where the cost between any two cities is their Manhattan distance. This is the classic Minimum Spanning Tree (MST) problem: connect ALL points with the LEAST total edge cost, using exactly n-1 connections.",
  analogy: "Given points on a 2D plane, find the minimum total cost to connect all points, where cost between two points is their Manhattan distance |x1-x2|+|y1-y2|.",
  intuition: "Classic Minimum Spanning Tree problem. Two standard algorithms: Prim's (grow tree from one point, always add cheapest edge to an unconnected point) or Kruskal's (sort all edges, use Union-Find to add cheapest edges that don't create cycles).",
  whyTricky: ["Must generate ALL pairwise edges first (O(n²) edges for n points) since there's no inherent grid/graph structure - it's a complete graph.", "Choosing between Prim's (better for dense graphs) and Kruskal's (better for sparse) matters for optimal complexity."],
  hiddenClues: ["Prim's: maintain a 'visited' set, always pick the minimum-cost edge connecting to an unvisited point (use a min-heap).", "Kruskal's: sort all O(n²) edges by cost, use Union-Find to greedily add edges that connect different components."],
  constraints: ["1 ≤ points.length ≤ 1000"],
  examples: [
    {
      input: "points = [[0,0],[2,2],[3,10],[5,2],[7,0]]",
      output: "20",
      explanation: "Minimum total Manhattan distance to connect all 5 points using 4 edges (n-1).",
    },
  ],
  edgeCases: ["Single point → 0 cost (nothing to connect)", "Two points → their direct distance"],
  interviewerFocus: ["Why is this an MST problem, not shortest-path?", "Prim's vs Kruskal's tradeoffs here?"],
  whyBruteFirst: "Brute: try all possible spanning trees = O(n^(n-2)) by Cayley's formula, completely impractical. Optimal: Prim's or Kruskal's MST algorithms = O(n² log n) or O(n² α(n)).",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — Try All Possible Spanning Trees",
      intuition: "Generate all possible ways to connect n points with n-1 edges forming a tree, calculate total cost for each, find minimum.",
      whyBeginners: "Try every possible way of laying cables to fully connect everyone, see which total cost is cheapest.",
      theory: "O(n^(n-2)) by Cayley's formula - the number of labeled trees on n nodes.",
      logicSteps: ["Generate all possible spanning tree structures", "Calculate total cost for each", "Return minimum"],
      code: `// Conceptual - astronomically large search space
int minCostConnectPoints(int[][] points) {
    // Trying all n^(n-2) possible spanning trees is completely infeasible
    // even for moderate n (e.g., n=10 gives 10^8 trees)
    return -1;
}`,
      codeAnnotations: [],
      dryRun: [],
      timeComplexity: "O(n^(n-2))",
      timeWhy: "Cayley's formula: number of labeled trees on n nodes.",
      spaceComplexity: "O(n)",
      spaceWhy: "Store current tree structure attempt.",
      weaknesses: ["Completely impractical - explodes even for small n."],
      mistakes: [],
      quiz: {
        question: "Is there an efficient greedy algorithm for MST?",
        options: ["No", "Yes, Prim's or Kruskal's algorithm", "Maybe", "Unlikely"],
        answer: 1,
      },
    },
    {
      level: "optimal",
      title: "Optimal — Prim's Algorithm (Min-Heap)",
      intuition: "Start from any point. Maintain a min-heap of (cost, point) pairs representing the cheapest way to connect an unvisited point to the growing tree. Always add the cheapest available connection.",
      whyBeginners: "Start with one city connected. At each step, look at ALL the cheapest possible NEW connections from your currently-connected group to any outside city, and add the very cheapest one. Repeat until everyone's connected.",
      theory: "O(n² log n): n points, min-heap operations.",
      logicSteps: [
        "Start with point 0 in the tree, min-heap with all its edges",
        "While tree doesn't include all points:",
        "  Pop cheapest edge from heap; if destination already in tree, skip",
        "  Otherwise, add to tree, add its edges to heap",
      ],
      code: `int minCostConnectPoints(int[][] points) {
    int n = points.length;
    boolean[] inTree = new boolean[n];
    PriorityQueue<int[]> minHeap = new PriorityQueue<>((a, b) -> a[0] - b[0]);
    minHeap.offer(new int[]{0, 0});  // {cost, pointIndex}

    int totalCost = 0;
    int edgesUsed = 0;

    while (edgesUsed < n) {
        int[] curr = minHeap.poll();
        int cost = curr[0], point = curr[1];

        if (inTree[point]) continue;  // Already connected, skip

        inTree[point] = true;
        totalCost += cost;
        edgesUsed++;

        for (int next = 0; next < n; next++) {
            if (!inTree[next]) {
                int dist = Math.abs(points[point][0] - points[next][0]) +
                           Math.abs(points[point][1] - points[next][1]);
                minHeap.offer(new int[]{dist, next});
            }
        }
    }

    return totalCost;
}`,
      codeAnnotations: [
        {
          line: "if (inTree[point]) continue",
          why: "This point is already connected via a cheaper path - skip this now-redundant heap entry.",
        },
        {
          line: "for (int next = 0; next < n; next++) { if (!inTree[next]) { ... minHeap.offer(...) } }",
          why: "After adding a new point to the tree, add potential edges to ALL still-unconnected points.",
        },
      ],
      dryRun: [
        {
          label: "points = [[0,0],[2,2],[3,10]]",
          lines: [
            "Start: minHeap=[(0,0)], inTree=[F,F,F]",
            "",
            "Pop(0,0): point0 not in tree. Add it. totalCost=0, edgesUsed=1",
            "  Add edges: dist(0,1)=4, dist(0,2)=13. minHeap=[(4,1),(13,2)]",
            "",
            "Pop(4,1): point1 not in tree. Add it. totalCost=4, edgesUsed=2",
            "  Add edge: dist(1,2)=9. minHeap=[(9,2),(13,2)]",
            "",
            "Pop(9,2): point2 not in tree. Add it. totalCost=13, edgesUsed=3",
            "",
            "edgesUsed==n(3), return totalCost=13",
          ],
        },
      ],
      timeComplexity: "O(n² log n)",
      timeWhy: "n iterations, each potentially adding O(n) edges to heap, each heap operation O(log n).",
      spaceComplexity: "O(n²)",
      spaceWhy: "Heap can hold up to O(n²) edges in worst case.",
      weaknesses: ["O(n²) edges generated makes this less efficient for VERY sparse use cases, though it's optimal for this complete-graph scenario."],
      mistakes: [
        {
          bug: "Forgot to check 'if (inTree[point]) continue'",
          why: "Would process the same point multiple times (once per stale heap entry), potentially adding incorrect costs.",
        },
        {
          bug: "Used Euclidean distance instead of Manhattan distance",
          why: "Problem specifically defines cost as Manhattan distance |x1-x2|+|y1-y2|, not straight-line distance.",
        },
      ],
      quiz: {
        question: "Why check 'if (inTree[point]) continue' after popping from heap?",
        options: ["Not necessary", "Heap may contain STALE entries for already-connected points via a more expensive path; skip these", "Performance only", "Required syntax"],
        answer: 1,
      },
      pausePrompt: "Trace Prim's algorithm on 4 points forming a square - verify it finds the minimum spanning tree.",
    },
  ],
  visualSummary: "Brute: all spanning trees O(n^(n-2)). Optimal: Prim's algorithm with min-heap O(n² log n).",
  fixTheCode: {
    brokenCode: `int minCostConnectPoints(int[][] points) {
    int n = points.length;
    boolean[] inTree = new boolean[n];
    PriorityQueue<int[]> minHeap = new PriorityQueue<>((a, b) -> a[0] - b[0]);
    minHeap.offer(new int[]{0, 0});

    int totalCost = 0;
    int edgesUsed = 0;

    while (edgesUsed < n) {
        int[] curr = minHeap.poll();
        int cost = curr[0], point = curr[1];

        // BUG: missing the inTree check!
        inTree[point] = true;
        totalCost += cost;
        edgesUsed++;

        for (int next = 0; next < n; next++) {
            if (!inTree[next]) {
                int dist = Math.abs(points[point][0] - points[next][0]) +
                           Math.abs(points[point][1] - points[next][1]);
                minHeap.offer(new int[]{dist, next});
            }
        }
    }

    return totalCost;
}`,
    bugs: [
      "Doesn't check if (inTree[point]) continue before processing.",
      "Stale heap entries (for points already connected via a cheaper path) get reprocessed, incorrectly adding extra cost and incrementing edgesUsed prematurely.",
    ],
    fixedCode: `int minCostConnectPoints(int[][] points) {
    int n = points.length;
    boolean[] inTree = new boolean[n];
    PriorityQueue<int[]> minHeap = new PriorityQueue<>((a, b) -> a[0] - b[0]);
    minHeap.offer(new int[]{0, 0});

    int totalCost = 0;
    int edgesUsed = 0;

    while (edgesUsed < n) {
        int[] curr = minHeap.poll();
        int cost = curr[0], point = curr[1];

        if (inTree[point]) continue;  // FIX: skip stale entries

        inTree[point] = true;
        totalCost += cost;
        edgesUsed++;

        for (int next = 0; next < n; next++) {
            if (!inTree[next]) {
                int dist = Math.abs(points[point][0] - points[next][0]) +
                           Math.abs(points[point][1] - points[next][1]);
                minHeap.offer(new int[]{dist, next});
            }
        }
    }

    return totalCost;
}`,
    debugSteps: [
      "Broken: produces incorrect (usually inflated) total cost due to reprocessing stale heap entries",
      "Fixed: correctly skips already-connected points, giving accurate minimum spanning tree cost",
    ],
  },
  timedMinutes: 30,
  timedPrompt: "Code Prim's algorithm for MST in 30 minutes.",
  masteryQuiz: [
    {
      category: "concept",
      question: "This problem asks for a?",
      options: ["Shortest path between two points", "Minimum Spanning Tree connecting ALL points", "Maximum flow", "Topological order"],
      answer: 1,
    },
    {
      category: "technique",
      question: "Why check inTree[point] after popping from heap?",
      options: ["Not necessary", "Heap may have stale/duplicate entries for already-connected points via cheaper paths", "Performance only", "Random check"],
      answer: 1,
    },
  ],
  takeaways: [
    "Minimum Spanning Tree: connect all points with minimum total edge cost, using exactly n-1 edges.",
    "Prim's algorithm: grow tree from one point, always add the cheapest connection to an unvisited point.",
    "Skip stale heap entries for already-connected points.",
  ],
  relatedPatterns: [
    "Reconstruct Itinerary (different graph algorithm, but also 'advanced graphs' tier)",
    "Redundant Connection (related Union-Find graph technique, usable for Kruskal's MST too)",
  ],
};
