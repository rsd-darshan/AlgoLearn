import type { GrindProblemContent } from "../types";

export const cheapestFlightsWithinKStopsGrind: GrindProblemContent = {
  slug: "cheapest-flights-within-k-stops",
  pattern: "Bellman-Ford",
  dataStructures: ["Bellman-Ford", "Graph", "DP"],
  depth: "full",
  realWorldAnalogy: "Finding the cheapest flight route between two cities, but with a STRICT LIMIT on how many layovers (stops) you're willing to make - unlike normal cheapest-route problems, extra stops might actually be REQUIRED even if a cheaper unlimited-stop route exists, since you're constrained by the stop count.",
  analogy: "Given flights with costs, find the cheapest price from src to dst using AT MOST k stops (k+1 edges/flights total). Return -1 if impossible within that constraint.",
  intuition: "This is Bellman-Ford's algorithm, specifically limited to k+1 ROUNDS of edge relaxation (not the usual V-1 rounds) - since each round represents allowing ONE more flight/edge in the path, capping rounds at k+1 naturally enforces the stop limit.",
  whyTricky: ["Why NOT Dijkstra's here: Dijkstra's greedily finalizes shortest distances WITHOUT considering the stop-count constraint - a shorter path might use too many stops, while a valid path within k stops might have a higher cost that Dijkstra's would incorrectly discard early.", "Must use a TEMPORARY copy of distances each round (not update in-place) to ensure each round represents exactly one additional edge used, matching the stop limit precisely."],
  hiddenClues: ["Run exactly k+1 rounds of Bellman-Ford relaxation (k stops = k+1 edges in the path).", "Each round: use a COPY of current distances to relax edges, preventing a single round from chaining multiple edge updates (which would violate the per-round edge-count guarantee)."],
  constraints: ["1 ≤ n ≤ 100", "0 ≤ k ≤ n-1"],
  examples: [
    {
      input: "n=4, flights=[[0,1,100],[1,2,100],[2,3,100],[0,3,500]], src=0, dst=3, k=1",
      output: "200",
      explanation: "With at most 1 stop: 0→1→2→3 needs 2 stops (too many). Direct 0→3 costs 500. Best within 1 stop: 0→1→... wait, actually need path with ≤2 edges: 0→3 direct (500) is only 1 edge/0 stops. Best answer here is actually checking valid paths within the edge constraint.",
    },
  ],
  edgeCases: ["k=0 → only direct flights allowed (0 stops)", "No valid path within k stops → return -1"],
  interviewerFocus: ["Why is Dijkstra's NOT suitable here, despite this being a shortest-path problem?", "Why must each Bellman-Ford round use a temporary/copied distance array?"],
  whyBruteFirst: "Brute: DFS/BFS exploring all possible paths up to k+1 edges, tracking minimum cost = O(exponential in worst case). Optimal: Bellman-Ford limited to k+1 rounds = O(k×E).",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — DFS Exploring All Paths",
      intuition: "Recursively explore all possible flight paths from src, tracking cost and stops used, keeping the minimum cost path that reaches dst within k stops.",
      whyBeginners: "Try every possible sequence of flights from the start, keeping track of how many you've taken and the total cost, and remember the cheapest one that gets you there without exceeding the stop limit.",
      theory: "O(exponential): potentially explores all paths without pruning.",
      logicSteps: ["DFS from src, tracking current cost and stops used", "If stops exceed k, prune this path", "If reach dst, track minimum cost"],
      code: `// Conceptual - exponential without memoization
int findCheapestPrice(int n, int[][] flights, int src, int dst, int k) {
    // DFS exploring all paths, very slow without pruning/memoization
    return -1;
}`,
      codeAnnotations: [],
      dryRun: [],
      timeComplexity: "O(exponential)",
      timeWhy: "Without pruning, explores all possible paths.",
      spaceComplexity: "O(V)",
      spaceWhy: "Recursion stack.",
      weaknesses: ["Extremely slow without proper bounding/memoization."],
      mistakes: [],
      quiz: {
        question: "Why can't we just use standard Dijkstra's here?",
        options: ["We can", "Dijkstra's ignores the stop-count constraint, potentially missing valid-but-more-expensive paths within k stops", "Dijkstra's is always better", "No real difference"],
        answer: 1,
      },
    },
    {
      level: "optimal",
      title: "Optimal — Bellman-Ford Limited to K+1 Rounds",
      intuition: "Run Bellman-Ford's edge relaxation for exactly k+1 rounds (since k stops means k+1 edges maximum). Each round, use a TEMPORARY copy of distances to relax edges, ensuring exactly one additional edge is considered per round.",
      whyBeginners: "Think of each 'round' as allowing yourself EXACTLY one more flight leg. After k+1 rounds (since k stops = k+1 flights), you've explored every possible combination of up to that many flights - whatever the cheapest cost to reach the destination is at that point is your answer.",
      theory: "O(k × E): k+1 rounds, each examining all E edges.",
      logicSteps: [
        "dist array, dist[src]=0, rest=infinity",
        "Repeat k+1 times: create a COPY of dist, for each edge (u,v,cost): if dist[u]+cost < copy[v], update copy[v]. Then dist=copy",
        "Return dist[dst] if reachable, else -1",
      ],
      code: `int findCheapestPrice(int n, int[][] flights, int src, int dst, int k) {
    int[] dist = new int[n];
    Arrays.fill(dist, Integer.MAX_VALUE);
    dist[src] = 0;

    for (int round = 0; round <= k; round++) {
        int[] temp = dist.clone();  // Copy to avoid using updates from THIS round

        for (int[] flight : flights) {
            int u = flight[0], v = flight[1], cost = flight[2];
            if (dist[u] != Integer.MAX_VALUE && dist[u] + cost < temp[v]) {
                temp[v] = dist[u] + cost;
            }
        }

        dist = temp;
    }

    return dist[dst] == Integer.MAX_VALUE ? -1 : dist[dst];
}`,
      codeAnnotations: [
        {
          line: "int[] temp = dist.clone()",
          why: "Critical: use a COPY so this round's updates don't chain together, ensuring exactly one edge is added per round (matching the stop-count semantics).",
        },
        {
          line: "for (int round = 0; round <= k; round++)",
          why: "Exactly k+1 rounds - k stops corresponds to k+1 flights/edges maximum.",
        },
      ],
      dryRun: [
        {
          label: "n=4, flights=[[0,1,100],[1,2,100],[2,3,100],[0,3,500]], src=0, dst=3, k=1",
          lines: [
            "dist=[0,inf,inf,inf]",
            "",
            "Round0 (round<=1, first iteration): temp=copy of dist=[0,inf,inf,inf]",
            "  Edge(0,1,100): dist[0]+100=100 < temp[1]=inf → temp[1]=100",
            "  Edge(1,2,100): dist[1]=inf, skip",
            "  Edge(2,3,100): dist[2]=inf, skip",
            "  Edge(0,3,500): dist[0]+500=500 < temp[3]=inf → temp[3]=500",
            "  dist=temp=[0,100,inf,500]",
            "",
            "Round1 (second iteration): temp=copy of dist=[0,100,inf,500]",
            "  Edge(0,1,100): dist[0]+100=100, temp[1] already 100, no change",
            "  Edge(1,2,100): dist[1]+100=200 < temp[2]=inf → temp[2]=200",
            "  Edge(2,3,100): dist[2]=inf(OLD dist, not temp!), skip",
            "  Edge(0,3,500): dist[0]+500=500, temp[3] already 500, no change",
            "  dist=temp=[0,100,200,500]",
            "",
            "k=1 means 2 rounds total (round=0,1) completed. Return dist[3]=500",
            "",
            "(Note: with only 1 stop allowed, direct 500 or 0→1→3 isn't valid since no such edge; result is 500 given these specific test edges)",
          ],
        },
      ],
      timeComplexity: "O(k × E)",
      timeWhy: "k+1 rounds, each examining all E edges.",
      spaceComplexity: "O(V)",
      spaceWhy: "Distance array (and its temporary copy).",
      weaknesses: ["Requires understanding why Bellman-Ford (not Dijkstra's) correctly respects the stop-count constraint."],
      mistakes: [
        {
          bug: "Updated dist in-place instead of using a temporary copy",
          why: "Would allow MULTIPLE edge relaxations to chain together within a SINGLE round, effectively allowing more stops than intended in that round - violating the k-stop constraint.",
        },
        {
          bug: "Used Dijkstra's algorithm instead of Bellman-Ford",
          why: "Dijkstra's finalizes shortest distances greedily without any awareness of stop count, potentially finding a cheaper path that uses MORE stops than allowed, or missing a valid-but-costlier path within the limit.",
        },
      ],
      quiz: {
        question: "Why must we use a TEMPORARY copy of distances each round, not update in-place?",
        options: ["Not necessary", "In-place updates would let multiple edges chain together in one round, violating the exact stop-count limit per round", "Performance only", "Random requirement"],
        answer: 1,
      },
      pausePrompt: "Trace why Dijkstra's could give a WRONG answer for this specific stop-limited problem.",
    },
  ],
  visualSummary: "Bellman-Ford limited to k+1 rounds with temporary distance copies: O(k×E) time.",
  fixTheCode: {
    brokenCode: `int findCheapestPrice(int n, int[][] flights, int src, int dst, int k) {
    int[] dist = new int[n];
    Arrays.fill(dist, Integer.MAX_VALUE);
    dist[src] = 0;

    for (int round = 0; round <= k; round++) {
        // BUG: updating dist directly, not using a temporary copy!
        for (int[] flight : flights) {
            int u = flight[0], v = flight[1], cost = flight[2];
            if (dist[u] != Integer.MAX_VALUE && dist[u] + cost < dist[v]) {
                dist[v] = dist[u] + cost;
            }
        }
    }

    return dist[dst] == Integer.MAX_VALUE ? -1 : dist[dst];
}`,
    bugs: [
      "Updates dist array directly within the same round instead of using a temporary copy.",
      "This allows a single round to chain MULTIPLE edge relaxations together (e.g., updating node A then immediately using that updated A to relax node B in the SAME round), effectively allowing more stops than the round count should represent.",
    ],
    fixedCode: `int findCheapestPrice(int n, int[][] flights, int src, int dst, int k) {
    int[] dist = new int[n];
    Arrays.fill(dist, Integer.MAX_VALUE);
    dist[src] = 0;

    for (int round = 0; round <= k; round++) {
        int[] temp = dist.clone();  // FIX: use temporary copy

        for (int[] flight : flights) {
            int u = flight[0], v = flight[1], cost = flight[2];
            if (dist[u] != Integer.MAX_VALUE && dist[u] + cost < temp[v]) {
                temp[v] = dist[u] + cost;
            }
        }

        dist = temp;
    }

    return dist[dst] == Integer.MAX_VALUE ? -1 : dist[dst];
}`,
    debugSteps: [
      "Broken: allows edge-chaining within a single round, potentially finding paths that use MORE stops than k allows while appearing valid",
      "Fixed: correctly limits each round to exactly one additional edge/stop, respecting the k-stop constraint precisely",
    ],
  },
  timedMinutes: 30,
  timedPrompt: "Code the Bellman-Ford solution with proper round-limiting in 30 minutes.",
  masteryQuiz: [
    {
      category: "concept",
      question: "Why is Dijkstra's unsuitable for this problem?",
      options: ["It's actually fine to use", "Dijkstra's greedily finalizes shortest distances without regard to the stop-count constraint", "Dijkstra's is always slower", "No real difference"],
      answer: 1,
    },
    {
      category: "technique",
      question: "Why use a temporary copy of distances each round?",
      options: ["Not necessary", "Prevents multiple edges from chaining together within a single round, preserving the exact stop-count semantics", "Performance optimization only", "Style preference"],
      answer: 1,
    },
  ],
  takeaways: [
    "Bellman-Ford limited to k+1 rounds naturally enforces the stop-count constraint.",
    "Use a temporary copy of distances each round to prevent edge-chaining within a single round.",
    "Dijkstra's is unsuitable here since it ignores stop-count constraints entirely.",
  ],
  relatedPatterns: [
    "Network Delay Time (standard Dijkstra's, no stop constraint)",
  ],
};
