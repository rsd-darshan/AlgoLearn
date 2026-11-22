import type { GrindProblemContent } from "../types";

export const courseScheduleGrind: GrindProblemContent = {
  slug: "course-schedule",
  pattern: "Topological Sort",
  dataStructures: ["Graph", "DFS/BFS", "Topological Sort"],
  depth: "full",
  realWorldAnalogy: "A course catalog where some courses require prerequisites (like 'Calc 2 requires Calc 1'). Determine if it's even POSSIBLE to complete all courses - which is impossible only if there's a CYCLE (like 'A requires B, B requires A' - a deadlock where neither can ever be taken first).",
  analogy: "Given courses and prerequisite pairs, determine if it's possible to finish all courses (detect if the prerequisite graph has a cycle).",
  intuition: "This is CYCLE DETECTION in a directed graph. Build adjacency list from prerequisites. DFS with a 'currently in recursion stack' tracker - if we revisit a node still in the CURRENT path, that's a cycle.",
  whyTricky: ["Must distinguish 'visited in a completed path' (fine) from 'visited in the CURRENT path' (cycle!) - two different visited states needed.", "Graph is DIRECTED - order of prerequisite matters."],
  hiddenClues: ["Track 3 states per node: unvisited, visiting (in current DFS path), visited (fully processed, safe).", "If DFS encounters a 'visiting' node, that's a cycle - return false.", "Mark 'visited' (not just 'visiting') only AFTER fully exploring all of a node's neighbors."],
  constraints: ["1 ≤ numCourses ≤ 2000", "0 ≤ prerequisites.length ≤ 5000"],
  examples: [
    {
      input: "numCourses=2, prerequisites=[[1,0]]",
      output: "true",
      explanation: "Take course 0 first, then course 1. No cycle.",
    },
    {
      input: "numCourses=2, prerequisites=[[1,0],[0,1]]",
      output: "false",
      explanation: "Course 0 needs 1, course 1 needs 0 - circular dependency, impossible.",
    },
  ],
  edgeCases: ["No prerequisites → always true (any order works)", "Self-loop [0,0] → false (course requires itself)"],
  interviewerFocus: ["Why track THREE states (unvisited/visiting/visited), not just two?", "What does encountering a 'visiting' node during DFS mean?"],
  whyBruteFirst: "This problem directly requires cycle-detection DFS - there's no simpler brute-force alternative worth presenting separately.",
  approaches: [
    {
      level: "optimal",
      title: "Optimal — DFS Cycle Detection (3-State)",
      intuition: "Build adjacency list. DFS each unvisited node, tracking 3 states: unvisited (0), visiting/in-current-path (1), visited/fully-done (2). If DFS reaches a 'visiting' node, that's a cycle.",
      whyBeginners: "Think of it like tracking your CURRENT hiking path vs already-explored trails: if your current path loops back to somewhere you're STILL standing on (not just previously visited), you're going in circles.",
      theory: "O(V + E): visit every node and edge once.",
      logicSteps: [
        "Build adjacency list from prerequisites",
        "states[] array: 0=unvisited, 1=visiting, 2=visited",
        "DFS(node): if state==1, cycle found (return false). If state==2, already safe (return true)",
        "Mark state=1 (visiting), recurse into all neighbors",
        "After all neighbors explored safely, mark state=2 (visited)",
      ],
      code: `boolean canFinish(int numCourses, int[][] prerequisites) {
    List<List<Integer>> graph = new ArrayList<>();
    for (int i = 0; i < numCourses; i++) graph.add(new ArrayList<>());
    for (int[] pre : prerequisites) {
        graph.get(pre[0]).add(pre[1]);  // pre[0] depends on pre[1]
    }

    int[] states = new int[numCourses];  // 0=unvisited, 1=visiting, 2=visited

    for (int i = 0; i < numCourses; i++) {
        if (states[i] == 0 && hasCycle(graph, states, i)) {
            return false;
        }
    }

    return true;
}

private boolean hasCycle(List<List<Integer>> graph, int[] states, int node) {
    if (states[node] == 1) return true;   // Currently in path - CYCLE!
    if (states[node] == 2) return false;  // Already fully processed, safe

    states[node] = 1;  // Mark as "in current path"

    for (int neighbor : graph.get(node)) {
        if (hasCycle(graph, states, neighbor)) return true;
    }

    states[node] = 2;  // Fully explored, mark safe
    return false;
}`,
      codeAnnotations: [
        {
          line: "if (states[node] == 1) return true",
          why: "This node is STILL in our current DFS path - reaching it again means we've looped back, a cycle.",
        },
        {
          line: "if (states[node] == 2) return false",
          why: "Already fully processed in a PREVIOUS safe path - no need to recheck, guaranteed no cycle through here.",
        },
        {
          line: "states[node] = 2",
          why: "Only mark fully 'visited/safe' AFTER all neighbors have been explored without finding a cycle.",
        },
      ],
      dryRun: [
        {
          label: "numCourses=2, prerequisites=[[1,0],[0,1]]",
          lines: [
            "graph: 1→[0], 0→[1]",
            "states=[0,0]",
            "",
            "hasCycle(graph,states,0): states[0]=0, not visiting/visited",
            "  states[0]=1 (visiting)",
            "  neighbor=1: hasCycle(graph,states,1)",
            "    states[1]=0, not visiting/visited",
            "    states[1]=1 (visiting)",
            "    neighbor=0: hasCycle(graph,states,0)",
            "      states[0]=1! CYCLE DETECTED → return true",
            "    propagates true up",
            "  propagates true up",
            "",
            "canFinish returns false ✓ (cycle exists)",
          ],
        },
      ],
      timeComplexity: "O(V + E)",
      timeWhy: "Each node visited once (states prevent reprocessing), each edge examined once.",
      spaceComplexity: "O(V + E)",
      spaceWhy: "Adjacency list plus states array plus recursion stack.",
      weaknesses: [],
      mistakes: [
        {
          bug: "Used only 2 states (visited/unvisited) instead of 3",
          why: "Can't distinguish 'currently in this path' from 'previously fully explored elsewhere' - would incorrectly flag safe revisits as cycles, or miss actual cycles.",
        },
        {
          bug: "Forgot to reset state to 2 after exploring all neighbors safely",
          why: "Would leave the node stuck at 'visiting' forever, causing false cycle detection on any later legitimate revisit.",
        },
      ],
      quiz: {
        question: "Why need THREE states instead of just visited/unvisited?",
        options: ["Arbitrary", "Must distinguish 'in current path' (cycle risk) from 'already fully verified safe elsewhere' (no risk)", "Performance optimization only", "Only 2 states are actually needed"],
        answer: 1,
      },
      pausePrompt: "Trace numCourses=4, prerequisites=[[1,0],[2,1],[3,2]] - no cycle, verify canFinish returns true.",
    },
  ],
  visualSummary: "DFS cycle detection with 3-state tracking (unvisited/visiting/visited): O(V+E) time.",
  fixTheCode: {
    brokenCode: `private boolean hasCycle(List<List<Integer>> graph, boolean[] visited, int node) {
    if (visited[node]) return true;  // BUG: treats ANY visited as a cycle!

    visited[node] = true;

    for (int neighbor : graph.get(node)) {
        if (hasCycle(graph, visited, neighbor)) return true;
    }

    return false;
}`,
    bugs: [
      "Uses a single boolean 'visited' array instead of 3-state tracking.",
      "Treats ANY previously visited node (even ones safely explored via a DIFFERENT path) as a cycle - massively over-reports cycles.",
    ],
    fixedCode: `private boolean hasCycle(List<List<Integer>> graph, int[] states, int node) {
    if (states[node] == 1) return true;   // FIX: only 'in current path' is a cycle
    if (states[node] == 2) return false;  // Already safely verified

    states[node] = 1;

    for (int neighbor : graph.get(node)) {
        if (hasCycle(graph, states, neighbor)) return true;
    }

    states[node] = 2;  // FIX: mark fully safe after exploring
    return false;
}`,
    debugSteps: [
      "Broken: any diamond-shaped dependency (A→B, A→C, B→D, C→D) incorrectly flagged as cycle since D is 'visited' twice",
      "Fixed: correctly distinguishes safe revisits (D fully processed via B) from actual cycles",
    ],
  },
  timedMinutes: 25,
  timedPrompt: "Code the 3-state DFS cycle detection in 25 minutes.",
  masteryQuiz: [
    {
      category: "concept",
      question: "What does reaching a 'visiting' state node during DFS mean?",
      options: ["Nothing special", "A cycle exists - we've looped back to a node still in our current path", "The graph is disconnected", "Normal traversal behavior"],
      answer: 1,
    },
    {
      category: "technique",
      question: "When do we mark a node as fully 'visited' (state 2)?",
      options: ["Immediately upon first reaching it", "AFTER exploring all its neighbors without finding a cycle", "Never needed", "Before exploring neighbors"],
      answer: 1,
    },
  ],
  takeaways: [
    "Cycle detection requires 3 states: unvisited, visiting (current path), visited (safe).",
    "Reaching a 'visiting' node means we've looped back - a cycle exists.",
    "O(V+E) time using DFS with proper state tracking.",
  ],
  relatedPatterns: [
    "Course Schedule II (same cycle detection, plus output actual order)",
    "Clone Graph (different problem, but also requires careful visited-tracking for cycles)",
  ],
};
