import type { GrindProblemContent } from "../types";

export const cloneGraphGrind: GrindProblemContent = {
  slug: "clone-graph",
  pattern: "DFS + Hash",
  dataStructures: ["Graph", "HashMap", "DFS/BFS"],
  depth: "full",
  realWorldAnalogy: "Cloning a social network's friend connections - create a new copy of each person, then wire up their friendships to point to the NEW copies (not the originals). A HashMap tracks 'this original person maps to this new clone'.",
  analogy: "Given a reference to a node in a connected undirected graph, return a deep copy (clone) of the graph.",
  intuition: "DFS/BFS traversal with a HashMap mapping original nodes to their clones. On visiting a new node, create its clone immediately. For each neighbor, either use existing clone (if in map) or recursively clone it.",
  whyTricky: ["Graphs can have CYCLES - must track visited nodes (via the HashMap) to avoid infinite recursion.", "Must clone EVERY node's neighbor list, not just node values."],
  hiddenClues: ["HashMap<Node, Node> maps original → clone.", "Before recursing into a neighbor, check if it's ALREADY in the map - if so, use existing clone instead of creating a duplicate or recursing infinitely."],
  constraints: ["0 ≤ nodes ≤ 100", "Graph is connected and undirected"],
  examples: [
    {
      input: "adjList = [[2,4],[1,3],[2,4],[1,3]]",
      output: "Deep copy with identical structure but all new Node objects",
      explanation: "Every node and every connection is duplicated, referencing new objects.",
    },
  ],
  edgeCases: ["Empty graph (null node) → return null", "Single node with no neighbors", "Self-loop or cycles"],
  interviewerFocus: ["Why is the HashMap essential here (not just nice-to-have)?", "How does it prevent infinite loops on cyclic graphs?"],
  whyBruteFirst: "This problem directly requires the DFS+HashMap approach - there's no meaningfully simpler alternative given the cycle-handling requirement.",
  approaches: [
    {
      level: "optimal",
      title: "Optimal — DFS with HashMap Tracking",
      intuition: "Use a HashMap to track which original nodes have already been cloned. On visiting a node, clone it immediately (add to map) BEFORE recursing into neighbors - this handles cycles safely.",
      whyBeginners: "Keep a 'translation dictionary': original person → their clone. Before you clone someone's friend, check the dictionary - if they're already cloned, just point to that clone instead of making a duplicate or getting stuck in a loop.",
      theory: "O(V+E): visit every node and edge once.",
      logicSteps: [
        "If node is null, return null",
        "If node already in map (visited), return its existing clone",
        "Otherwise: create clone, add to map IMMEDIATELY (before recursing)",
        "For each neighbor, recursively clone and add to the clone's neighbor list",
      ],
      code: `Map<Node, Node> visited = new HashMap<>();

Node cloneGraph(Node node) {
    if (node == null) return null;

    if (visited.containsKey(node)) {
        return visited.get(node);
    }

    Node clone = new Node(node.val);
    visited.put(node, clone);  // Add to map BEFORE recursing (handles cycles)

    for (Node neighbor : node.neighbors) {
        clone.neighbors.add(cloneGraph(neighbor));
    }

    return clone;
}`,
      codeAnnotations: [
        {
          line: "if (visited.containsKey(node)) return visited.get(node)",
          why: "Already cloned this node - reuse the existing clone instead of creating a duplicate.",
        },
        {
          line: "visited.put(node, clone)",
          why: "CRITICAL: add to map BEFORE recursing into neighbors - this is what prevents infinite loops on cyclic graphs.",
        },
      ],
      dryRun: [
        {
          label: "Graph: 1-2-3-4-1 (cycle), starting clone from node 1",
          lines: [
            "cloneGraph(1): not in map. Create clone1, map={1:clone1}",
            "  Neighbor 2: cloneGraph(2): not in map. Create clone2, map={1:clone1, 2:clone2}",
            "    Neighbor 1: cloneGraph(1): ALREADY in map! Return clone1 (no infinite loop)",
            "    Neighbor 3: cloneGraph(3): not in map. Create clone3, map={...,3:clone3}",
            "      Neighbor 2: already in map, return clone2",
            "      Neighbor 4: cloneGraph(4): create clone4",
            "        Neighbor 3: already in map, return clone3",
            "        Neighbor 1: already in map, return clone1",
            "  Return clone1 with fully connected clone graph ✓",
          ],
        },
      ],
      timeComplexity: "O(V + E)",
      timeWhy: "Each node visited once (via map check), each edge processed once.",
      spaceComplexity: "O(V)",
      spaceWhy: "HashMap stores one entry per node; recursion stack up to V deep.",
      weaknesses: [],
      mistakes: [
        {
          bug: "Added to map AFTER recursing into neighbors instead of before",
          why: "Would cause infinite recursion on cyclic graphs - the whole point of adding early is to break cycles.",
        },
        {
          bug: "Created a new clone even when node was already in map",
          why: "Would create duplicate clone objects for the same original node, breaking the graph's structural integrity.",
        },
      ],
      quiz: {
        question: "Why must we add to the map BEFORE recursing into neighbors?",
        options: ["Style preference", "Prevents infinite recursion when the graph has cycles (a neighbor might point back to this node)", "Not actually necessary", "Performance only"],
        answer: 1,
      },
      pausePrompt: "Trace cloning a simple triangle graph (3 nodes, all connected) and verify no infinite loop.",
    },
  ],
  visualSummary: "DFS with HashMap (original→clone), added BEFORE recursing: O(V+E) time, O(V) space.",
  fixTheCode: {
    brokenCode: `Map<Node, Node> visited = new HashMap<>();

Node cloneGraph(Node node) {
    if (node == null) return null;
    if (visited.containsKey(node)) return visited.get(node);

    Node clone = new Node(node.val);

    for (Node neighbor : node.neighbors) {
        clone.neighbors.add(cloneGraph(neighbor));
    }

    visited.put(node, clone);  // BUG: added AFTER recursing!
    return clone;
}`,
    bugs: [
      "Adds to the visited map AFTER recursing into neighbors, not before.",
      "On a cyclic graph, a neighbor's recursive call would revisit the original node before it's in the map, causing infinite recursion.",
    ],
    fixedCode: `Map<Node, Node> visited = new HashMap<>();

Node cloneGraph(Node node) {
    if (node == null) return null;
    if (visited.containsKey(node)) return visited.get(node);

    Node clone = new Node(node.val);
    visited.put(node, clone);  // FIX: add BEFORE recursing

    for (Node neighbor : node.neighbors) {
        clone.neighbors.add(cloneGraph(neighbor));
    }

    return clone;
}`,
    debugSteps: [
      "Broken: StackOverflowError on any graph with a cycle",
      "Fixed: correctly breaks cycles by registering the clone before exploring neighbors",
    ],
  },
  timedMinutes: 25,
  timedPrompt: "Code Clone Graph with DFS+HashMap in 25 minutes.",
  masteryQuiz: [
    {
      category: "concept",
      question: "Why is a HashMap essential (not optional) here?",
      options: ["Just an optimization", "Prevents infinite recursion on cycles AND avoids duplicate clones", "Not actually necessary", "Only for performance"],
      answer: 1,
    },
    {
      category: "technique",
      question: "When must we add to the map?",
      options: ["After recursing into neighbors", "BEFORE recursing into neighbors", "Doesn't matter", "Only for the first node"],
      answer: 1,
    },
  ],
  takeaways: [
    "HashMap maps original nodes to their clones.",
    "Add to map BEFORE recursing into neighbors - critical for handling cycles.",
    "O(V+E) time, O(V) space.",
  ],
  relatedPatterns: [
    "Number of Islands (similar DFS graph traversal, different structure)",
    "Course Schedule (similar graph traversal with cycle concerns)",
  ],
};
