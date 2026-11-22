import type { GrindProblemContent } from "../types";

export const networkDelayTimeGrind: GrindProblemContent = {
  slug: "network-delay-time",
  pattern: "Dijkstra",
  dataStructures: ["Min-Heap", "Graph", "Dijkstra's Algorithm"],
  depth: "full",
  realWorldAnalogy: "A signal broadcast from one server to all others in a network, where each connection has a delay (travel time). Find how long until the LAST server receives the signal - like finding the shortest delivery time to the farthest customer from a single warehouse, where routes have different travel times.",
  analogy: "Given a network of n nodes and travel times between them, find the minimum time for a signal to reach ALL nodes starting from a given source. Return -1 if impossible.",
  intuition: "Classic single-source shortest path problem - Dijkstra's algorithm. Use a min-heap to always process the CLOSEST unvisited node next, guaranteeing shortest distances are finalized in order.",
  whyTricky: ["Must use a min-heap (priority queue) to always expand the currently-closest node, not just any node (unlike simple BFS which only works for unweighted graphs).", "Answer is the MAXIMUM of all shortest distances (time for signal to reach the FARTHEST node), or -1 if any node is unreachable."],
  hiddenClues: ["Min-heap of (distance, node) pairs, always process smallest distance first.", "Track visited/finalized nodes to avoid reprocessing.", "If fewer than n nodes get finalized distances, some are unreachable - return -1."],
  constraints: ["1 ≤ n ≤ 100", "1 ≤ times.length ≤ 6000"],
  examples: [
    {
      input: "times = [[2,1,1],[2,3,1],[3,4,1]], n = 4, k = 2",
      output: "2",
      explanation: "Signal from node 2 reaches all nodes; farthest (node 4) takes 2 time units.",
    },
  ],
  edgeCases: ["Single node network → 0 (already there)", "Disconnected node → -1 (unreachable)"],
  interviewerFocus: ["Why use a min-heap instead of simple BFS?", "Why is the answer the MAXIMUM shortest distance, not sum?"],
  whyBruteFirst: "Brute: Bellman-Ford relaxes all edges repeatedly = O(V×E). Optimal: Dijkstra's with min-heap = O(E log V) for non-negative weights.",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — Bellman-Ford (Relax All Edges Repeatedly)",
      intuition: "Repeatedly relax ALL edges up to V-1 times, updating shortest distances until they stabilize.",
      whyBeginners: "Keep trying to improve every possible route, over and over, until nothing gets better anymore.",
      theory: "O(V×E): V-1 rounds, each checking all E edges.",
      logicSteps: ["dist[source]=0, rest=infinity", "Repeat V-1 times: for each edge (u,v,w), if dist[u]+w<dist[v], update dist[v]", "Return max(dist) if all reachable, else -1"],
      code: `int networkDelayTime(int[][] times, int n, int k) {
    int[] dist = new int[n + 1];
    Arrays.fill(dist, Integer.MAX_VALUE);
    dist[k] = 0;

    for (int i = 0; i < n - 1; i++) {
        for (int[] time : times) {
            int u = time[0], v = time[1], w = time[2];
            if (dist[u] != Integer.MAX_VALUE && dist[u] + w < dist[v]) {
                dist[v] = dist[u] + w;
            }
        }
    }

    int maxDist = 0;
    for (int i = 1; i <= n; i++) {
        if (dist[i] == Integer.MAX_VALUE) return -1;
        maxDist = Math.max(maxDist, dist[i]);
    }

    return maxDist;
}`,
      codeAnnotations: [],
      dryRun: [],
      timeComplexity: "O(V × E)",
      timeWhy: "V-1 rounds, each examining all E edges.",
      spaceComplexity: "O(V)",
      spaceWhy: "Distance array.",
      weaknesses: ["Slower than Dijkstra's for graphs with non-negative weights (which is guaranteed here)."],
      mistakes: [],
      quiz: {
        question: "Can we do better since all weights are non-negative?",
        options: ["No", "Yes, using Dijkstra's algorithm with a min-heap", "Maybe", "Unlikely"],
        answer: 1,
      },
    },
    {
      level: "optimal",
      title: "Optimal — Dijkstra's Algorithm with Min-Heap",
      intuition: "Use a min-heap to always process the CLOSEST unvisited node next. Once a node is popped from the heap, its shortest distance is FINALIZED (guaranteed correct since all edge weights are non-negative).",
      whyBeginners: "Always investigate whichever reachable location is currently CLOSEST first. Once you've settled on the shortest way to reach somewhere, that distance is locked in forever - closer places are always processed before farther ones.",
      theory: "O(E log V): each edge processed once, heap operations O(log V).",
      logicSteps: [
        "Build adjacency list from times",
        "Min-heap starts with (0, source)",
        "While heap not empty: pop (dist, node). If already visited, skip. Mark visited, update maxDist",
        "For each neighbor: if not visited, push (dist+weight, neighbor)",
        "Return maxDist if all n nodes visited, else -1",
      ],
      code: `int networkDelayTime(int[][] times, int n, int k) {
    Map<Integer, List<int[]>> graph = new HashMap<>();
    for (int[] time : times) {
        graph.computeIfAbsent(time[0], x -> new ArrayList<>()).add(new int[]{time[1], time[2]});
    }

    PriorityQueue<int[]> minHeap = new PriorityQueue<>((a, b) -> a[0] - b[0]);
    minHeap.offer(new int[]{0, k});

    Set<Integer> visited = new HashSet<>();
    int maxDist = 0;

    while (!minHeap.isEmpty()) {
        int[] curr = minHeap.poll();
        int dist = curr[0], node = curr[1];

        if (visited.contains(node)) continue;
        visited.add(node);
        maxDist = Math.max(maxDist, dist);

        for (int[] neighbor : graph.getOrDefault(node, new ArrayList<>())) {
            int nextNode = neighbor[0], weight = neighbor[1];
            if (!visited.contains(nextNode)) {
                minHeap.offer(new int[]{dist + weight, nextNode});
            }
        }
    }

    return visited.size() == n ? maxDist : -1;
}`,
      codeAnnotations: [
        {
          line: "if (visited.contains(node)) continue",
          why: "Skip stale heap entries - this node's shortest distance was already finalized via an earlier, shorter path.",
        },
        {
          line: "maxDist = Math.max(maxDist, dist)",
          why: "Track the largest finalized distance - represents time for the signal to reach the FARTHEST node.",
        },
        {
          line: "return visited.size() == n ? maxDist : -1",
          why: "If not all nodes were reachable (visited count < n), some node never got a signal - return -1.",
        },
      ],
      dryRun: [
        {
          label: "times = [[2,1,1],[2,3,1],[3,4,1]], n=4, k=2",
          lines: [
            "graph: 2→[(1,1),(3,1)], 3→[(4,1)]",
            "",
            "heap=[(0,2)]",
            "",
            "Pop(0,2): visited={2}, maxDist=0. Push (1,1),(1,3). heap=[(1,1),(1,3)]",
            "",
            "Pop(1,1): visited={2,1}, maxDist=1. No neighbors for 1.",
            "",
            "Pop(1,3): visited={2,1,3}, maxDist=1. Push (2,4). heap=[(2,4)]",
            "",
            "Pop(2,4): visited={2,1,3,4}, maxDist=2.",
            "",
            "visited.size()=4==n. Return maxDist=2 ✓",
          ],
        },
      ],
      timeComplexity: "O(E log V)",
      timeWhy: "Each edge processed once, heap operations O(log V) each.",
      spaceComplexity: "O(V + E)",
      spaceWhy: "Graph adjacency list, heap, visited set.",
      weaknesses: ["Only works correctly for non-negative edge weights (Bellman-Ford needed for negative weights)."],
      mistakes: [
        {
          bug: "Forgot to check 'if (visited.contains(node)) continue'",
          why: "Would reprocess nodes multiple times via stale heap entries, potentially with incorrect (larger) distances overwriting correct ones.",
        },
        {
          bug: "Returned maxDist without checking visited.size()==n",
          why: "Must verify ALL nodes were reachable - otherwise some nodes never got the signal, requiring -1.",
        },
      ],
      quiz: {
        question: "Why does popping from the min-heap guarantee the shortest distance is finalized?",
        options: ["Coincidence", "Since all weights are non-negative, no future path could ever be shorter than the currently smallest heap entry", "Not actually guaranteed", "Only works for undirected graphs"],
        answer: 1,
      },
      pausePrompt: "Trace a graph with a disconnected node - verify -1 is correctly returned.",
    },
  ],
  visualSummary: "Brute: Bellman-Ford O(V×E). Optimal: Dijkstra's with min-heap O(E log V).",
  fixTheCode: {
    brokenCode: `int networkDelayTime(int[][] times, int n, int k) {
    Map<Integer, List<int[]>> graph = new HashMap<>();
    for (int[] time : times) {
        graph.computeIfAbsent(time[0], x -> new ArrayList<>()).add(new int[]{time[1], time[2]});
    }

    PriorityQueue<int[]> minHeap = new PriorityQueue<>((a, b) -> a[0] - b[0]);
    minHeap.offer(new int[]{0, k});
    Set<Integer> visited = new HashSet<>();
    int maxDist = 0;

    while (!minHeap.isEmpty()) {
        int[] curr = minHeap.poll();
        int dist = curr[0], node = curr[1];

        // BUG: missing visited check!
        visited.add(node);
        maxDist = Math.max(maxDist, dist);

        for (int[] neighbor : graph.getOrDefault(node, new ArrayList<>())) {
            minHeap.offer(new int[]{dist + neighbor[1], neighbor[0]});
        }
    }

    return visited.size() == n ? maxDist : -1;
}`,
    bugs: [
      "Doesn't check if node is already visited before processing.",
      "Reprocesses nodes multiple times via stale heap entries, potentially setting maxDist using a LARGER (incorrect, non-shortest) distance encountered later.",
    ],
    fixedCode: `int networkDelayTime(int[][] times, int n, int k) {
    Map<Integer, List<int[]>> graph = new HashMap<>();
    for (int[] time : times) {
        graph.computeIfAbsent(time[0], x -> new ArrayList<>()).add(new int[]{time[1], time[2]});
    }

    PriorityQueue<int[]> minHeap = new PriorityQueue<>((a, b) -> a[0] - b[0]);
    minHeap.offer(new int[]{0, k});
    Set<Integer> visited = new HashSet<>();
    int maxDist = 0;

    while (!minHeap.isEmpty()) {
        int[] curr = minHeap.poll();
        int dist = curr[0], node = curr[1];

        if (visited.contains(node)) continue;  // FIX
        visited.add(node);
        maxDist = Math.max(maxDist, dist);

        for (int[] neighbor : graph.getOrDefault(node, new ArrayList<>())) {
            if (!visited.contains(neighbor[0])) {
                minHeap.offer(new int[]{dist + neighbor[1], neighbor[0]});
            }
        }
    }

    return visited.size() == n ? maxDist : -1;
}`,
    debugSteps: [
      "Broken: reprocessing nodes can inflate maxDist incorrectly with non-shortest distances",
      "Fixed: correctly skips already-finalized nodes, ensuring maxDist reflects true shortest distances",
    ],
  },
  timedMinutes: 30,
  timedPrompt: "Code Dijkstra's algorithm with a min-heap in 30 minutes.",
  masteryQuiz: [
    {
      category: "concept",
      question: "Why does Dijkstra's require non-negative edge weights?",
      options: ["Arbitrary restriction", "Negative weights could make a 'finalized' shortest path incorrect if a later negative edge reduces it further", "Not actually required", "Only affects performance"],
      answer: 1,
    },
    {
      category: "technique",
      question: "The final answer is which value?",
      options: ["Sum of all distances", "Maximum of all shortest distances (farthest node)", "Minimum distance", "Count of nodes"],
      answer: 1,
    },
  ],
  takeaways: [
    "Dijkstra's algorithm: min-heap always processes the currently-closest node next.",
    "Once popped from heap, a node's distance is finalized (guaranteed shortest, given non-negative weights).",
    "Answer = maximum shortest distance (signal reaching the farthest node); -1 if any node unreachable.",
  ],
  relatedPatterns: [
    "Swim in Rising Water (similar Dijkstra's-style algorithm)",
    "Cheapest Flights Within K Stops (related shortest-path with constraints)",
  ],
};
