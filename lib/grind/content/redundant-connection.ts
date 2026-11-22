import type { GrindProblemContent } from "../types";

export const redundantConnectionGrind: GrindProblemContent = {
  slug: "redundant-connection",
  pattern: "Union Find",
  dataStructures: ["Union-Find", "Disjoint Set"],
  depth: "full",
  realWorldAnalogy: "A tree of family connections gets ONE extra marriage link added, accidentally creating a cycle (two people who were already connected through ancestors get directly linked too). Find that one 'redundant' extra edge - the one that, when added, connects two people who were ALREADY in the same family group.",
  analogy: "Given a graph that was originally a tree but has ONE extra edge added (creating exactly one cycle), find that redundant edge.",
  intuition: "Union-Find (Disjoint Set): process edges one by one. For each edge, check if both endpoints are ALREADY in the same set (connected). If so, THIS edge is redundant (it creates the cycle) - return it. Otherwise, union the two sets.",
  whyTricky: ["Must process edges IN ORDER and return the LAST one that creates a cycle (since problem guarantees exactly one redundant edge, we need the one specifically identified when a cycle first forms).", "Union-Find with path compression + union by rank gives near O(1) operations."],
  hiddenClues: ["find(x): recursively find the root of x's set, with path compression for efficiency.", "union(x,y): if find(x)==find(y), they're already connected - this edge is redundant!", "Otherwise, merge the two sets."],
  constraints: ["3 ≤ edges.length ≤ 1000"],
  examples: [
    {
      input: "edges = [[1,2],[1,3],[2,3]]",
      output: "[2,3]",
      explanation: "1-2 and 1-3 form a tree; 2-3 creates a cycle (2 and 3 already connected via 1).",
    },
  ],
  edgeCases: ["Multiple possible redundant edges → return the one that appears LAST in the edge list"],
  interviewerFocus: ["Why does checking 'already same set' identify the redundant edge?", "Explain path compression and union by rank optimizations."],
  whyBruteFirst: "Brute: for each edge, remove it and check if remaining graph is a valid tree (via DFS/BFS) = O(n²). Optimal: Union-Find processes each edge once = O(n α(n)) (near-constant).",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — Try Removing Each Edge",
      intuition: "For each edge, temporarily remove it and check if the remaining graph is a valid tree (connected, no cycles). If yes, that removed edge was the redundant one.",
      whyBeginners: "Try taking out each connection one at a time and see if what's left forms a clean, cycle-free family tree.",
      theory: "O(n²): for each of n edges, checking tree validity takes O(n).",
      logicSteps: ["For each edge: remove it, check if remaining graph is connected and acyclic (valid tree)", "If valid, that edge was redundant"],
      code: `// Conceptual - checking each edge removal is expensive
int[] findRedundantConnection(int[][] edges) {
    for (int i = edges.length - 1; i >= 0; i--) {
        if (isValidTreeWithoutEdge(edges, i)) {
            return edges[i];
        }
    }
    return new int[0];
}
// isValidTreeWithoutEdge would need its own O(n) traversal check`,
      codeAnnotations: [],
      dryRun: [],
      timeComplexity: "O(n²)",
      timeWhy: "n possible edges to remove, each requiring O(n) validity check.",
      spaceComplexity: "O(n)",
      spaceWhy: "Graph representation for each check.",
      weaknesses: ["Quadratic time - much slower than Union-Find approach."],
      mistakes: [],
      quiz: {
        question: "Is there a more direct way to identify the redundant edge?",
        options: ["No", "Yes, using Union-Find to detect when an edge connects an already-connected pair", "Maybe", "Unlikely"],
        answer: 1,
      },
    },
    {
      level: "optimal",
      title: "Optimal — Union-Find (Disjoint Set)",
      intuition: "Process edges one at a time. For each edge (u,v): if u and v are ALREADY in the same set (find(u)==find(v)), this edge is redundant - return it immediately. Otherwise, union their sets.",
      whyBeginners: "Keep track of which 'family group' each person belongs to. When you see a new connection, check if both people are ALREADY in the same family - if so, this connection is the extra unnecessary one.",
      theory: "O(n α(n)) ≈ O(n): near-constant time per operation with path compression and union by rank.",
      logicSteps: [
        "Initialize parent array: each node is its own parent initially",
        "For each edge (u,v): find root of u, find root of v",
        "If same root, THIS edge is redundant - return it",
        "Otherwise, union: make one root point to the other",
      ],
      code: `int[] findRedundantConnection(int[][] edges) {
    int n = edges.length;
    int[] parent = new int[n + 1];
    for (int i = 0; i <= n; i++) parent[i] = i;

    for (int[] edge : edges) {
        int rootU = find(parent, edge[0]);
        int rootV = find(parent, edge[1]);

        if (rootU == rootV) {
            return edge;  // Redundant: already connected!
        }

        parent[rootU] = rootV;  // Union
    }

    return new int[0];
}

private int find(int[] parent, int x) {
    if (parent[x] != x) {
        parent[x] = find(parent, parent[x]);  // Path compression
    }
    return parent[x];
}`,
      codeAnnotations: [
        {
          line: "if (rootU == rootV) return edge",
          why: "Both nodes already in the same set - this edge creates a cycle, making it redundant.",
        },
        {
          line: "parent[x] = find(parent, parent[x])",
          why: "Path compression: flatten the tree structure during find, speeding up future lookups.",
        },
        {
          line: "parent[rootU] = rootV",
          why: "Union: merge the two sets by pointing one root to the other.",
        },
      ],
      dryRun: [
        {
          label: "edges = [[1,2],[1,3],[2,3]]",
          lines: [
            "parent=[0,1,2,3] initially",
            "",
            "Edge[1,2]: find(1)=1, find(2)=2, different → union: parent[1]=2. parent=[0,2,2,3]",
            "",
            "Edge[1,3]: find(1)=2 (via parent[1]=2), find(3)=3, different → union: parent[2]=3. parent=[0,2,3,3]",
            "",
            "Edge[2,3]: find(2)=3 (path: 2→3), find(3)=3, SAME! → return [2,3] ✓",
          ],
        },
      ],
      timeComplexity: "O(n α(n))",
      timeWhy: "Near-constant time per operation due to path compression (α is the inverse Ackermann function, effectively constant).",
      spaceComplexity: "O(n)",
      spaceWhy: "Parent array of size n+1.",
      weaknesses: [],
      mistakes: [
        {
          bug: "Forgot path compression in find()",
          why: "Without it, repeated find() calls could degrade to O(n) each in worst case (long chains), losing the efficiency benefit.",
        },
        {
          bug: "Checked equality of edge[0]==edge[1] directly instead of find(edge[0])==find(edge[1])",
          why: "Must compare ROOT representatives, not the raw node values, to correctly detect if they're in the same connected component.",
        },
      ],
      quiz: {
        question: "Why does finding rootU==rootV indicate redundancy?",
        options: ["Arbitrary check", "If both nodes are already in the same connected component, connecting them AGAIN creates a cycle - unnecessary", "Random coincidence", "Not actually meaningful"],
        answer: 1,
      },
      pausePrompt: "Trace edges=[[1,2],[2,3],[3,4],[1,4],[1,5]] - which edge is redundant?",
    },
  ],
  visualSummary: "Brute: try removing each edge O(n²). Optimal: Union-Find O(n α(n)) ≈ O(n).",
  fixTheCode: {
    brokenCode: `private int find(int[] parent, int x) {
    // BUG: no path compression!
    while (parent[x] != x) {
        x = parent[x];
    }
    return x;
}`,
    bugs: [
      "Doesn't compress the path during find - just walks up without updating pointers.",
      "While still correct, this misses the optimization that keeps future find() calls fast, potentially degrading to O(n) per call in worst-case chain structures.",
    ],
    fixedCode: `private int find(int[] parent, int x) {
    if (parent[x] != x) {
        parent[x] = find(parent, parent[x]);  // FIX: path compression
    }
    return parent[x];
}`,
    debugSteps: [
      "Broken: still functionally correct but slower for adversarial/chain-like input structures",
      "Fixed: path compression flattens the tree, keeping subsequent finds fast",
    ],
  },
  timedMinutes: 20,
  timedPrompt: "Code Union-Find for Redundant Connection in 20 minutes.",
  masteryQuiz: [
    {
      category: "concept",
      question: "How do we identify the redundant edge?",
      options: ["It's always the last edge", "When both endpoints are already in the same connected component (same root)", "Random selection", "The edge with largest values"],
      answer: 1,
    },
    {
      category: "optimization",
      question: "What does path compression achieve?",
      options: ["Nothing significant", "Flattens the tree structure during find(), speeding up future operations", "Sorts the parent array", "Reduces memory usage"],
      answer: 1,
    },
  ],
  takeaways: [
    "Union-Find detects redundant edges: same root means already connected.",
    "Path compression + union by rank give near O(1) amortized operations.",
    "Process edges in order; the first one connecting an already-same-set pair is the answer.",
  ],
  relatedPatterns: [
    "Number of Connected Components (same Union-Find technique)",
    "Graph Valid Tree (similar cycle detection via Union-Find)",
  ],
};
