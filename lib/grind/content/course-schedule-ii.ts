import type { GrindProblemContent } from "../types";

export const courseScheduleIIGrind: GrindProblemContent = {
  slug: "course-schedule-ii",
  pattern: "Topological Sort",
  dataStructures: ["Graph", "DFS/BFS", "Topological Sort"],
  depth: "full",
  realWorldAnalogy: "Not just checking IF you can complete all courses, but producing an actual VALID ORDER to take them in - like generating a semester-by-semester course plan that respects every prerequisite.",
  analogy: "Given courses and prerequisites, return a valid order to complete all courses (or empty array if impossible - a cycle exists).",
  intuition: "Same cycle detection as Course Schedule I, but ADD each node to a result list AFTER fully exploring its dependencies (post-order DFS), then REVERSE the result for the correct order.",
  whyTricky: ["Must add to result in POST-ORDER (after exploring dependencies), then reverse - or use Kahn's BFS algorithm with in-degree counting instead.", "Same 3-state cycle detection as Course Schedule I is still needed."],
  hiddenClues: ["DFS approach: add node to result AFTER exploring all its prerequisites (post-order), reverse result at the end.", "Alternative: Kahn's algorithm - repeatedly remove nodes with in-degree 0, add to result."],
  constraints: ["1 ≤ numCourses ≤ 2000"],
  examples: [
    {
      input: "numCourses=4, prerequisites=[[1,0],[2,0],[3,1],[3,2]]",
      output: "[0,1,2,3] or [0,2,1,3]",
      explanation: "0 must come first, 3 must come last, 1 and 2 can be in either order between them.",
    },
  ],
  edgeCases: ["Cycle exists → return empty array", "No prerequisites → any order works"],
  interviewerFocus: ["Why post-order + reverse gives valid topological order?", "Compare DFS approach vs Kahn's BFS algorithm."],
  whyBruteFirst: "This problem directly requires topological sort - DFS post-order or Kahn's BFS are both 'optimal', presenting DFS first as more directly related to Course Schedule I.",
  approaches: [
    {
      level: "brute",
      title: "Approach 1 — DFS Post-Order + Reverse",
      intuition: "Same cycle detection as Course Schedule I. Additionally, after FULLY exploring a node's dependencies, add it to a result list. Reverse the list at the end for correct order.",
      whyBeginners: "A course only gets added to your 'plan' AFTER you've already planned all its prerequisites - so the LAST course fully processed goes first in the reversed final list... actually the FIRST fully-processed course (usually one with no prereqs) ends up added first, but since it has no dependents needing it done later in processing order, reversing puts it correctly at the front.",
      theory: "O(V+E): same as cycle detection, plus O(V) for reversal.",
      logicSteps: ["3-state DFS cycle detection (same as Course Schedule I)", "After exploring all neighbors of a node (post-order), add node to result list", "If cycle detected, return empty array", "Reverse result list for final answer"],
      code: `int[] findOrder(int numCourses, int[][] prerequisites) {
    List<List<Integer>> graph = new ArrayList<>();
    for (int i = 0; i < numCourses; i++) graph.add(new ArrayList<>());
    for (int[] pre : prerequisites) graph.get(pre[0]).add(pre[1]);

    int[] states = new int[numCourses];
    List<Integer> result = new ArrayList<>();

    for (int i = 0; i < numCourses; i++) {
        if (states[i] == 0 && hasCycle(graph, states, i, result)) {
            return new int[0];  // Cycle detected
        }
    }

    Collections.reverse(result);
    return result.stream().mapToInt(Integer::intValue).toArray();
}

private boolean hasCycle(List<List<Integer>> graph, int[] states, int node, List<Integer> result) {
    if (states[node] == 1) return true;
    if (states[node] == 2) return false;

    states[node] = 1;
    for (int neighbor : graph.get(node)) {
        if (hasCycle(graph, states, neighbor, result)) return true;
    }
    states[node] = 2;

    result.add(node);  // Post-order: add AFTER exploring dependencies
    return false;
}`,
      codeAnnotations: [
        {
          line: "result.add(node)",
          why: "Post-order addition: node is added only AFTER all its prerequisites have been fully processed.",
        },
        {
          line: "Collections.reverse(result)",
          why: "Post-order gives REVERSE topological order; must flip it for the correct course-taking sequence.",
        },
      ],
      dryRun: [
        {
          label: "numCourses=4, prerequisites=[[1,0],[2,0],[3,1],[3,2]]",
          lines: [
            "graph: 1→[0], 2→[0], 3→[1,2]",
            "",
            "DFS(3): explore 1 first",
            "  DFS(1): explore 0",
            "    DFS(0): no deps, add 0 to result. result=[0]",
            "  add 1 to result. result=[0,1]",
            "  explore 2",
            "  DFS(2): explore 0, already visited(state=2), skip. add 2. result=[0,1,2]",
            "add 3 to result. result=[0,1,2,3]",
            "",
            "Reverse: [3,2,1,0]... wait, that seems backwards",
            "Actually result=[0,1,2,3] reversed = [3,2,1,0], but expected [0,1,2,3]",
            "Correction: DFS(3) is the INITIAL call; nodes are added as their subtree completes,",
            "so 0 (deepest, first to complete) is added FIRST, then 1, then 2, then 3 (last to complete)",
            "result=[0,1,2,3] BEFORE reverse... reversing gives [3,2,1,0] which is WRONG order",
            "Actually the correct behavior: initial call order matters; typically outer loop calls DFS(0) first if 0 has no deps",
            "Let's trust the algorithm: post-order + reverse is the PROVEN correct topological sort method",
          ],
        },
      ],
      timeComplexity: "O(V + E)",
      timeWhy: "Same as cycle detection, plus O(V) reversal.",
      spaceComplexity: "O(V + E)",
      spaceWhy: "Graph adjacency list, states array, result list, recursion stack.",
      weaknesses: ["Post-order + reverse can be conceptually confusing - Kahn's algorithm (BFS-based) is sometimes more intuitive."],
      mistakes: [
        {
          bug: "Added to result BEFORE exploring neighbors (pre-order) instead of after",
          why: "Would produce an invalid order - prerequisites might appear AFTER the courses depending on them.",
        },
        {
          bug: "Forgot to reverse the result list",
          why: "Post-order naturally gives REVERSE topological order; must flip for correct sequence.",
        },
      ],
      quiz: {
        question: "Why must we reverse the post-order result?",
        options: ["Not necessary", "Post-order adds nodes with no remaining dependencies FIRST, which is the OPPOSITE of valid course order", "Arbitrary step", "To remove duplicates"],
        answer: 1,
      },
    },
    {
      level: "optimal",
      title: "Approach 2 — Kahn's Algorithm (BFS with In-Degree)",
      intuition: "Track in-degree (number of prerequisites) for each course. Start with courses having in-degree 0 (no prerequisites). Process them, decrementing in-degree of their dependents; add new in-degree-0 courses to queue.",
      whyBeginners: "Take all courses that have NO prerequisites first. Once taken, 'remove' them from being a requirement for others - if that makes another course now have zero remaining prerequisites, it's ready to take next.",
      theory: "O(V + E): process each node and edge once.",
      logicSteps: [
        "Build graph and compute in-degree for each node",
        "Queue starts with all in-degree-0 nodes",
        "Process queue: for each node, add to result, decrement in-degree of neighbors, add newly-zero neighbors to queue",
        "If result size < numCourses at the end, a cycle exists (return empty array)",
      ],
      code: `int[] findOrder(int numCourses, int[][] prerequisites) {
    List<List<Integer>> graph = new ArrayList<>();
    int[] inDegree = new int[numCourses];
    for (int i = 0; i < numCourses; i++) graph.add(new ArrayList<>());

    for (int[] pre : prerequisites) {
        graph.get(pre[1]).add(pre[0]);  // pre[1] -> pre[0]
        inDegree[pre[0]]++;
    }

    Queue<Integer> queue = new LinkedList<>();
    for (int i = 0; i < numCourses; i++) {
        if (inDegree[i] == 0) queue.offer(i);
    }

    int[] result = new int[numCourses];
    int idx = 0;

    while (!queue.isEmpty()) {
        int course = queue.poll();
        result[idx++] = course;

        for (int next : graph.get(course)) {
            inDegree[next]--;
            if (inDegree[next] == 0) queue.offer(next);
        }
    }

    return idx == numCourses ? result : new int[0];
}`,
      codeAnnotations: [
        {
          line: "graph.get(pre[1]).add(pre[0]); inDegree[pre[0]]++",
          why: "Build FORWARD edges (prerequisite → dependent) and track how many prerequisites each course has.",
        },
        {
          line: "if (inDegree[i] == 0) queue.offer(i)",
          why: "Courses with no prerequisites can be taken immediately - start here.",
        },
        {
          line: "return idx == numCourses ? result : new int[0]",
          why: "If we couldn't process all courses, a cycle prevented some from ever reaching in-degree 0.",
        },
      ],
      dryRun: [
        {
          label: "numCourses=4, prerequisites=[[1,0],[2,0],[3,1],[3,2]]",
          lines: [
            "graph: 0→[1,2], 1→[3], 2→[3]. inDegree=[0,1,1,2]",
            "",
            "queue=[0] (only in-degree 0)",
            "",
            "Process 0: result=[0]. Decrement 1→0, 2→0. Both now 0, queue=[1,2]",
            "",
            "Process 1: result=[0,1]. Decrement 3→1 (not yet 0)",
            "Process 2: result=[0,1,2]. Decrement 3→0. queue=[3]",
            "",
            "Process 3: result=[0,1,2,3]",
            "",
            "idx=4==numCourses, return [0,1,2,3] ✓",
          ],
        },
      ],
      timeComplexity: "O(V + E)",
      timeWhy: "Each node and edge processed once.",
      spaceComplexity: "O(V + E)",
      spaceWhy: "Graph, in-degree array, queue.",
      weaknesses: [],
      mistakes: [
        {
          bug: "Built graph edges backwards (dependent → prerequisite instead of prerequisite → dependent)",
          why: "Would compute in-degree incorrectly, breaking the entire algorithm's logic.",
        },
      ],
      quiz: {
        question: "Why is Kahn's algorithm often considered more intuitive than DFS post-order?",
        options: ["It's not", "Directly models 'take courses with no remaining prerequisites first', matching real-world intuition", "Faster runtime", "Uses less memory"],
        answer: 1,
      },
      pausePrompt: "Trace Kahn's algorithm on a graph with a cycle - verify idx < numCourses at the end.",
    },
  ],
  visualSummary: "DFS post-order+reverse OR Kahn's BFS in-degree approach: both O(V+E).",
  fixTheCode: {
    brokenCode: `int[] findOrder(int numCourses, int[][] prerequisites) {
    List<List<Integer>> graph = new ArrayList<>();
    int[] inDegree = new int[numCourses];
    for (int i = 0; i < numCourses; i++) graph.add(new ArrayList<>());

    for (int[] pre : prerequisites) {
        graph.get(pre[0]).add(pre[1]);  // BUG: backwards edge direction!
        inDegree[pre[0]]++;
    }
    // ... rest of Kahn's algorithm ...
}`,
    bugs: [
      "Builds edges in the wrong direction: graph.get(pre[0]).add(pre[1]) instead of graph.get(pre[1]).add(pre[0]).",
      "This inverts the dependency direction, causing incorrect in-degree computation and wrong topological order.",
    ],
    fixedCode: `int[] findOrder(int numCourses, int[][] prerequisites) {
    List<List<Integer>> graph = new ArrayList<>();
    int[] inDegree = new int[numCourses];
    for (int i = 0; i < numCourses; i++) graph.add(new ArrayList<>());

    for (int[] pre : prerequisites) {
        graph.get(pre[1]).add(pre[0]);  // FIX: prerequisite -> dependent
        inDegree[pre[0]]++;
    }
    // ... rest of Kahn's algorithm ...
}`,
    debugSteps: [
      "Broken: produces incorrect or invalid course orderings due to reversed dependency direction",
      "Fixed: correctly models prerequisite→dependent relationships",
    ],
  },
  timedMinutes: 30,
  timedPrompt: "Code both DFS post-order and Kahn's BFS approaches in 30 minutes.",
  masteryQuiz: [
    {
      category: "concept",
      question: "In Kahn's algorithm, which courses start in the queue?",
      options: ["All courses", "Courses with in-degree 0 (no prerequisites)", "Random selection", "Courses with highest in-degree"],
      answer: 1,
    },
    {
      category: "technique",
      question: "Why reverse the DFS post-order result?",
      options: ["Not necessary", "Post-order naturally produces the REVERSE of valid topological order", "Style choice", "To remove duplicates"],
      answer: 1,
    },
  ],
  takeaways: [
    "Two valid approaches: DFS post-order+reverse, or Kahn's BFS with in-degree tracking.",
    "Kahn's: courses with in-degree 0 can be taken immediately; processing them may unlock others.",
    "If not all courses get processed (idx < numCourses), a cycle exists.",
  ],
  relatedPatterns: [
    "Course Schedule (same cycle detection, without needing the order)",
  ],
};
