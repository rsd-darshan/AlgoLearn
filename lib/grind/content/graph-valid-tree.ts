import type { GrindProblemContent } from "../types";

export const graphValidTreeGrind: GrindProblemContent = {
  slug: "graph-valid-tree",
  pattern: "Union Find / DFS",
  dataStructures: ["Union-Find", "DFS", "Graph"],
  depth: "full",
  realWorldAnalogy: "Checking if a set of family connections forms a proper family tree - no loops (nobody is their own ancestor through a cycle) and everybody is connected (no isolated separate families). A valid tree with n nodes has EXACTLY n-1 edges, and must be fully connected.",
  analogy: "Given n nodes and edges, determine if they form a valid tree (connected, no cycles).",
  intuition: "A valid tree with n nodes MUST have exactly n-1 edges (quick pre-check). Then verify no cycles exist AND everything is connected - Union-Find naturally checks both simultaneously.",
  whyTricky: ["Quick edge-count check (n-1 edges) is necessary but NOT sufficient - could have n-1 edges but still be disconnected with a cycle elsewhere.", "Must verify BOTH: no cycles (via Union-Find same-root check) AND full connectivity (single remaining component)."],
  hiddenClues: ["If edges.length != n-1, immediately return false (too many implies cycle, too few implies disconnected).", "Union-Find: if any edge connects an already-same-root pair, that's a cycle → false.", "After processing all edges, verify exactly 1 component remains (full connectivity)."],
  constraints: ["1 ≤ n ≤ 2000"],
  examples: [
    {
      input: "n=5, edges=[[0,1],[0,2],[0,3],[1,4]]",
      output: "true",
      explanation: "4 edges for 5 nodes (n-1), fully connected, no cycles - valid tree.",
    },
    {
      input: "n=5, edges=[[0,1],[1,2],[2,3],[1,3],[1,4]]",
      output: "false",
      explanation: "5 edges for 5 nodes (not n-1) - has a cycle.",
    },
  ],
  edgeCases: ["Single node, no edges → true (trivially valid tree)", "n nodes with exactly n-1 edges but disconnected somehow → still need Union-Find check"],
  interviewerFocus: ["Why check edge count FIRST as a quick filter?", "Why isn't the edge-count check alone sufficient?"],
  whyBruteFirst: "This problem directly requires Union-Find (or DFS with cycle+connectivity checks) - no simpler brute-force alternative worth presenting separately.",
  approaches: [
    {
      level: "optimal",
      title: "Optimal — Union-Find (Cycle + Connectivity Check)",
      intuition: "First, quick check: valid tree needs EXACTLY n-1 edges. Then use Union-Find: if any edge connects two ALREADY-connected nodes, that's a cycle (invalid). Finally, verify all nodes ended up in ONE component.",
      whyBeginners: "A tree is like a family chart with no loops and everyone included. First check the edge COUNT makes sense (n-1). Then, as you connect people, make sure you never try to connect two people who are already related (that would mean a loop, i.e. a cycle).",
      theory: "O(n α(n)) ≈ O(n): near-constant per operation.",
      logicSteps: [
        "If edges.length != n-1, return false immediately",
        "Union-Find: for each edge, if already same root, return false (cycle)",
        "Otherwise union",
        "If all edges processed without cycle AND exactly n-1 edges existed, it's guaranteed connected (proven graph theory fact) - return true",
      ],
      code: `boolean validTree(int n, int[][] edges) {
    if (edges.length != n - 1) return false;  // Quick check

    int[] parent = new int[n];
    for (int i = 0; i < n; i++) parent[i] = i;

    for (int[] edge : edges) {
        int rootA = find(parent, edge[0]);
        int rootB = find(parent, edge[1]);

        if (rootA == rootB) return false;  // Cycle detected

        parent[rootA] = rootB;
    }

    return true;  // n-1 edges, no cycles => must be fully connected tree
}

private int find(int[] parent, int x) {
    if (parent[x] != x) {
        parent[x] = find(parent, parent[x]);
    }
    return parent[x];
}`,
      codeAnnotations: [
        {
          line: "if (edges.length != n - 1) return false",
          why: "Mathematical fact: any valid tree with n nodes has EXACTLY n-1 edges - quick early filter.",
        },
        {
          line: "if (rootA == rootB) return false",
          why: "Already connected - adding this edge would create a cycle, immediately disqualifying it as a tree.",
        },
        {
          line: "return true",
          why: "Given exactly n-1 edges AND no cycles were found, connectivity is mathematically guaranteed (a graph theory property).",
        },
      ],
      dryRun: [
        {
          label: "n=5, edges=[[0,1],[0,2],[0,3],[1,4]]",
          lines: [
            "edges.length=4, n-1=4, matches! Continue",
            "",
            "parent=[0,1,2,3,4]",
            "",
            "Edge[0,1]: find(0)=0,find(1)=1,diff→union. parent=[1,1,2,3,4]",
            "Edge[0,2]: find(0)=1,find(2)=2,diff→union. parent=[1,1,1,3,4] (root of 0 now 1, union with 2)",
            "Edge[0,3]: find(0)=1,find(3)=3,diff→union. parent=[1,1,1,1,4]",
            "Edge[1,4]: find(1)=1,find(4)=4,diff→union. parent=[1,1,1,1,1]",
            "",
            "No cycles found, all edges processed. Return true ✓",
          ],
        },
      ],
      timeComplexity: "O(n α(n)) ≈ O(n)",
      timeWhy: "Near-constant time per union/find operation.",
      spaceComplexity: "O(n)",
      spaceWhy: "Parent array.",
      weaknesses: ["Relies on the graph theory guarantee (n-1 edges + no cycle = connected) rather than explicitly verifying connectivity - conceptually requires trusting this property."],
      mistakes: [
        {
          bug: "Forgot the initial edges.length != n-1 check",
          why: "Without it, could incorrectly validate graphs with wrong edge counts (e.g., a forest with multiple disconnected trees, each individually cycle-free).",
        },
        {
          bug: "Didn't return false immediately upon detecting a cycle, continued processing",
          why: "Could waste computation, though the final answer would still eventually be false - still, early exit is best practice.",
        },
      ],
      quiz: {
        question: "Why is n-1 edges + no cycles enough to guarantee connectivity?",
        options: ["It's not enough, need extra check", "Graph theory: with exactly n-1 edges and no cycles, the graph MUST be a single connected tree (otherwise you'd need fewer edges for a forest, or more edges if connected with a cycle)", "Coincidence", "Only true for small n"],
        answer: 1,
      },
      pausePrompt: "Trace n=4, edges=[[0,1],[2,3]] - only 2 edges for 4 nodes, why is this false?",
    },
  ],
  visualSummary: "Union-Find with edge-count pre-check: O(n) time, verifies both no-cycle and connectivity.",
  fixTheCode: {
    brokenCode: `boolean validTree(int n, int[][] edges) {
    // BUG: missing edge count check!

    int[] parent = new int[n];
    for (int i = 0; i < n; i++) parent[i] = i;

    for (int[] edge : edges) {
        int rootA = find(parent, edge[0]);
        int rootB = find(parent, edge[1]);
        if (rootA == rootB) return false;
        parent[rootA] = rootB;
    }

    return true;
}`,
    bugs: [
      "Missing the edges.length != n-1 check.",
      "Would incorrectly validate a disconnected forest (multiple separate trees, each individually cycle-free) as 'true', when it's actually NOT a single valid tree.",
    ],
    fixedCode: `boolean validTree(int n, int[][] edges) {
    if (edges.length != n - 1) return false;  // FIX: essential pre-check

    int[] parent = new int[n];
    for (int i = 0; i < n; i++) parent[i] = i;

    for (int[] edge : edges) {
        int rootA = find(parent, edge[0]);
        int rootB = find(parent, edge[1]);
        if (rootA == rootB) return false;
        parent[rootA] = rootB;
    }

    return true;
}`,
    debugSteps: [
      "Broken: n=4, edges=[[0,1],[2,3]] incorrectly returns true (it's actually 2 disconnected trees, not 1 valid tree)",
      "Fixed: correctly returns false since edges.length(2) != n-1(3)",
    ],
  },
  timedMinutes: 20,
  timedPrompt: "Code Graph Valid Tree with Union-Find in 20 minutes.",
  masteryQuiz: [
    {
      category: "concept",
      question: "How many edges must a valid tree with n nodes have?",
      options: ["n", "n-1", "n+1", "Varies"],
      answer: 1,
    },
    {
      category: "technique",
      question: "Why is the edge-count check necessary in addition to cycle detection?",
      options: ["Not necessary", "Without it, a disconnected forest of cycle-free trees could be incorrectly validated", "Just an optimization", "Redundant with Union-Find"],
      answer: 1,
    },
  ],
  takeaways: [
    "Valid tree requires EXACTLY n-1 edges (necessary but not sufficient alone).",
    "Union-Find detects cycles (same-root check) while processing edges.",
    "n-1 edges + no cycles mathematically guarantees full connectivity.",
  ],
  relatedPatterns: [
    "Number of Connected Components (same Union-Find technique)",
    "Redundant Connection (same cycle-detection technique)",
  ],
};
