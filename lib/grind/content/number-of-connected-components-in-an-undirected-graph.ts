import type { GrindProblemContent } from "../types";

export const numberOfConnectedComponentsGrind: GrindProblemContent = {
  slug: "number-of-connected-components-in-an-undirected-graph",
  pattern: "Union Find / DFS",
  dataStructures: ["Union-Find", "DFS", "Graph"],
  depth: "full",
  realWorldAnalogy: "Counting how many separate friend groups exist in a social network, where some pairs are connected (friends) - two people in the same group might connect through a chain of mutual friends, even without being direct friends themselves.",
  analogy: "Given n nodes and a list of undirected edges, count the number of connected components in the graph.",
  intuition: "Union-Find: start with n separate components (each node its own group). For each edge, union the two endpoints. Count remaining distinct groups at the end (or track a decrementing counter).",
  whyTricky: ["Must correctly count DISTINCT root groups at the end, not just process edges.", "Alternative DFS approach also works: count how many separate DFS traversals are needed to visit all nodes."],
  hiddenClues: ["Start with count=n (each node its own component).", "Each successful union (merging two DIFFERENT components) decrements count by 1.", "Final count = number of connected components."],
  constraints: ["1 ≤ n ≤ 2000"],
  examples: [
    {
      input: "n=5, edges=[[0,1],[1,2],[3,4]]",
      output: "2",
      explanation: "Component 1: {0,1,2}. Component 2: {3,4}. Total 2 components.",
    },
  ],
  edgeCases: ["No edges → n components (all isolated)", "Fully connected → 1 component"],
  interviewerFocus: ["Union-Find vs DFS approach tradeoffs?", "How does the counter decrement correctly track components?"],
  whyBruteFirst: "Brute: DFS/BFS from each unvisited node, counting separate traversals needed = O(V+E), already efficient. Union-Find offers similar efficiency with different bookkeeping.",
  approaches: [
    {
      level: "brute",
      title: "Approach 1 — DFS Counting",
      intuition: "For each unvisited node, DFS to mark its entire connected component. Each NEW DFS start represents one new component found.",
      whyBeginners: "Explore outward from each unvisited person, marking everyone in their friend group. Every time you have to start a NEW exploration (because the current person is unvisited), that's a whole new distinct group.",
      theory: "O(V+E): standard graph traversal.",
      logicSteps: ["Build adjacency list from edges", "For each unvisited node: DFS to mark whole component, increment count"],
      code: `int countComponents(int n, int[][] edges) {
    List<List<Integer>> graph = new ArrayList<>();
    for (int i = 0; i < n; i++) graph.add(new ArrayList<>());
    for (int[] edge : edges) {
        graph.get(edge[0]).add(edge[1]);
        graph.get(edge[1]).add(edge[0]);
    }

    boolean[] visited = new boolean[n];
    int count = 0;

    for (int i = 0; i < n; i++) {
        if (!visited[i]) {
            count++;
            dfs(graph, visited, i);
        }
    }

    return count;
}

private void dfs(List<List<Integer>> graph, boolean[] visited, int node) {
    visited[node] = true;
    for (int neighbor : graph.get(node)) {
        if (!visited[neighbor]) dfs(graph, visited, neighbor);
    }
}`,
      codeAnnotations: [
        {
          line: "if (!visited[i]) { count++; dfs(...); }",
          why: "Unvisited node starts a NEW component - DFS marks everyone reachable from it.",
        },
      ],
      dryRun: [
        {
          label: "n=5, edges=[[0,1],[1,2],[3,4]]",
          lines: [
            "i=0: unvisited, count=1, dfs marks 0,1,2 visited",
            "i=1,2: already visited, skip",
            "i=3: unvisited, count=2, dfs marks 3,4 visited",
            "i=4: already visited, skip",
            "Return count=2 ✓",
          ],
        },
      ],
      timeComplexity: "O(V + E)",
      timeWhy: "Standard graph traversal, each node/edge visited once.",
      spaceComplexity: "O(V + E)",
      spaceWhy: "Adjacency list plus visited array plus recursion stack.",
      weaknesses: ["Requires building full adjacency list upfront."],
      mistakes: [],
      quiz: {
        question: "What triggers a new component count?",
        options: ["Every node visit", "Finding an UNVISITED node during the main loop", "Every edge processed", "Random selection"],
        answer: 1,
      },
    },
    {
      level: "optimal",
      title: "Approach 2 — Union-Find",
      intuition: "Start with n separate components. For each edge, union the two nodes. Each SUCCESSFUL union (merging two different components) decrements a running component counter.",
      whyBeginners: "Start assuming everyone is their own isolated group. As you process each friendship, if it connects two DIFFERENT groups, merge them into one (one less total group).",
      theory: "O(n α(n)) ≈ O(n): near-constant per operation with path compression and union by rank.",
      logicSteps: [
        "Initialize parent array, count = n",
        "For each edge: find roots of both endpoints",
        "If different, union them, decrement count",
      ],
      code: `int countComponents(int n, int[][] edges) {
    int[] parent = new int[n];
    for (int i = 0; i < n; i++) parent[i] = i;

    int count = n;

    for (int[] edge : edges) {
        int rootA = find(parent, edge[0]);
        int rootB = find(parent, edge[1]);

        if (rootA != rootB) {
            parent[rootA] = rootB;
            count--;  // Successfully merged two components
        }
    }

    return count;
}

private int find(int[] parent, int x) {
    if (parent[x] != x) {
        parent[x] = find(parent, parent[x]);
    }
    return parent[x];
}`,
      codeAnnotations: [
        {
          line: "int count = n",
          why: "Start assuming every node is its own separate component.",
        },
        {
          line: "if (rootA != rootB) { parent[rootA] = rootB; count--; }",
          why: "Only decrement when merging TWO DIFFERENT components - if already same root, no actual merge happens.",
        },
      ],
      dryRun: [
        {
          label: "n=5, edges=[[0,1],[1,2],[3,4]]",
          lines: [
            "parent=[0,1,2,3,4], count=5",
            "",
            "Edge[0,1]: find(0)=0, find(1)=1, different → union, count=4. parent=[1,1,2,3,4]",
            "Edge[1,2]: find(1)=1, find(2)=2, different → union, count=3. parent=[1,2,2,3,4]",
            "Edge[3,4]: find(3)=3, find(4)=4, different → union, count=2. parent=[1,2,2,4,4]",
            "",
            "Return count=2 ✓",
          ],
        },
      ],
      timeComplexity: "O(n α(n)) ≈ O(n)",
      timeWhy: "Near-constant time per union/find with path compression.",
      spaceComplexity: "O(n)",
      spaceWhy: "Parent array of size n.",
      weaknesses: [],
      mistakes: [
        {
          bug: "Decremented count even when rootA==rootB (already same component)",
          why: "Would incorrectly undercounts components - only ACTUAL merges should decrement.",
        },
      ],
      quiz: {
        question: "When do we decrement the component count?",
        options: ["Every edge processed", "Only when the edge connects two DIFFERENT components (successful merge)", "Never", "Only for the first edge"],
        answer: 1,
      },
    },
  ],
  visualSummary: "Both DFS and Union-Find achieve O(V+E) ≈ O(n) - either approach works well here.",
  fixTheCode: {
    brokenCode: `int countComponents(int n, int[][] edges) {
    int[] parent = new int[n];
    for (int i = 0; i < n; i++) parent[i] = i;
    int count = n;

    for (int[] edge : edges) {
        int rootA = find(parent, edge[0]);
        int rootB = find(parent, edge[1]);
        parent[rootA] = rootB;
        count--;  // BUG: always decrements, even if already same component!
    }

    return count;
}`,
    bugs: [
      "Decrements count unconditionally for every edge, even if rootA==rootB already.",
      "Would undercount components when edges create redundant connections (cycles).",
    ],
    fixedCode: `int countComponents(int n, int[][] edges) {
    int[] parent = new int[n];
    for (int i = 0; i < n; i++) parent[i] = i;
    int count = n;

    for (int[] edge : edges) {
        int rootA = find(parent, edge[0]);
        int rootB = find(parent, edge[1]);
        if (rootA != rootB) {  // FIX: only decrement on actual merge
            parent[rootA] = rootB;
            count--;
        }
    }

    return count;
}`,
    debugSteps: [
      "Broken: graph with a redundant edge (cycle) undercounts components",
      "Fixed: only decrements when an actual new merge happens",
    ],
  },
  timedMinutes: 20,
  timedPrompt: "Code either DFS or Union-Find approach in 20 minutes.",
  masteryQuiz: [
    {
      category: "concept",
      question: "When does Union-Find's component count decrement?",
      options: ["Every edge", "Only when merging two DIFFERENT components", "Never", "Only at the start"],
      answer: 1,
    },
  ],
  takeaways: [
    "DFS: count new components as unvisited nodes are found.",
    "Union-Find: start with n components, decrement on each successful (different-root) merge.",
    "Both approaches achieve O(V+E) ≈ O(n) time.",
  ],
  relatedPatterns: [
    "Redundant Connection (same Union-Find technique)",
    "Graph Valid Tree (similar connectivity + cycle checking)",
  ],
};
