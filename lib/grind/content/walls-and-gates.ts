import type { GrindProblemContent } from "../types";

export const wallsAndGatesGrind: GrindProblemContent = {
  slug: "walls-and-gates",
  pattern: "BFS",
  dataStructures: ["Grid", "BFS", "Queue"],
  depth: "full",
  realWorldAnalogy: "A building floor plan with exit doors (gates), walls (obstacles), and empty rooms. Fill each empty room with the distance to its NEAREST exit. Just like Rotting Oranges, start BFS from ALL gates simultaneously - the 'distance wave' naturally finds each room's nearest gate.",
  analogy: "Given a grid with walls (-1), gates (0), and empty rooms (INF), fill each empty room with the distance to its nearest gate.",
  intuition: "Multi-source BFS: start with ALL gates in the queue simultaneously. BFS level-by-level, where level number = distance from nearest gate. First time a room is reached IS its shortest distance (BFS guarantees this).",
  whyTricky: ["Multi-source BFS: must start from ALL gates at once, not process them one at a time (which would give wrong 'closest gate' results if processed sequentially with individual searches).", "First visit to any room via BFS is guaranteed to be the SHORTEST path due to BFS's level-by-level nature."],
  hiddenClues: ["Queue starts with ALL gate (0) positions.", "BFS level = distance; update room value on first visit, add to queue for next level."],
  constraints: ["1 ≤ rows, cols ≤ 250"],
  examples: [
    {
      input: "grid with gates, walls, and INF rooms",
      output: "Grid where each room shows distance to nearest gate",
      explanation: "BFS naturally computes shortest distances from multiple sources.",
    },
  ],
  edgeCases: ["No gates → rooms remain INF (unreachable)", "Room surrounded by walls → remains INF"],
  interviewerFocus: ["Why multi-source BFS instead of running BFS from each room to find nearest gate?", "Why does first-visit guarantee shortest distance?"],
  whyBruteFirst: "Brute: BFS from each room individually to find its nearest gate = O((rows×cols)²). Optimal: multi-source BFS from all gates simultaneously = O(rows×cols).",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — BFS From Each Room",
      intuition: "For every empty room, run a separate BFS to find the distance to the nearest gate.",
      whyBeginners: "For each room, explore outward until you find any gate, recording that distance.",
      theory: "O((rows×cols)²): each of rows×cols rooms triggers its own O(rows×cols) search.",
      logicSteps: ["For each room: BFS outward until a gate is found, record distance"],
      code: `// Conceptual - very expensive, one BFS per room
void wallsAndGates(int[][] rooms) {
    for (int r = 0; r < rooms.length; r++) {
        for (int c = 0; c < rooms[0].length; c++) {
            if (rooms[r][c] == INF) {
                rooms[r][c] = bfsNearestGate(rooms, r, c);
            }
        }
    }
}`,
      codeAnnotations: [],
      dryRun: [],
      timeComplexity: "O((rows×cols)²)",
      timeWhy: "Each room requires its own full grid search.",
      spaceComplexity: "O(rows×cols)",
      spaceWhy: "BFS queue and visited tracking per search.",
      weaknesses: ["Extremely redundant - recalculates similar paths repeatedly for nearby rooms."],
      mistakes: [],
      quiz: {
        question: "Can we avoid searching from each room individually?",
        options: ["No", "Yes, start BFS from all gates simultaneously instead", "Maybe", "Unlikely"],
        answer: 1,
      },
    },
    {
      level: "optimal",
      title: "Optimal — Multi-Source BFS from All Gates",
      intuition: "Start BFS with ALL gates in the queue at once. Process level by level - each level's distance from gates increases by 1. First visit to any room is guaranteed to be its shortest distance.",
      whyBeginners: "Instead of each room searching FOR a gate, have all the gates simultaneously 'broadcast' outward together - whichever gate's signal reaches a room FIRST determines that room's distance.",
      theory: "O(rows × cols): single BFS traversal, each cell visited once.",
      logicSteps: [
        "Add all gate (0) positions to the queue",
        "BFS: for each cell dequeued, check 4 neighbors",
        "If neighbor is INF (unvisited room): set its distance = current distance + 1, add to queue",
      ],
      code: `void wallsAndGates(int[][] rooms) {
    int rows = rooms.length, cols = rooms[0].length;
    Queue<int[]> queue = new LinkedList<>();

    // Multi-source: add ALL gates initially
    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            if (rooms[r][c] == 0) queue.offer(new int[]{r, c});
        }
    }

    int[][] dirs = {{0,1},{0,-1},{1,0},{-1,0}};

    while (!queue.isEmpty()) {
        int[] curr = queue.poll();

        for (int[] dir : dirs) {
            int nr = curr[0] + dir[0], nc = curr[1] + dir[1];
            if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && rooms[nr][nc] == Integer.MAX_VALUE) {
                rooms[nr][nc] = rooms[curr[0]][curr[1]] + 1;
                queue.offer(new int[]{nr, nc});
            }
        }
    }
}`,
      codeAnnotations: [
        {
          line: "if (rooms[r][c] == 0) queue.offer(new int[]{r, c})",
          why: "Multi-source seed: start from ALL gates simultaneously.",
        },
        {
          line: "if (... && rooms[nr][nc] == Integer.MAX_VALUE)",
          why: "Only process unvisited rooms (still INF) - first visit guarantees shortest distance.",
        },
        {
          line: "rooms[nr][nc] = rooms[curr[0]][curr[1]] + 1",
          why: "Distance is one more than the current cell's distance (BFS level increment).",
        },
      ],
      dryRun: [
        {
          label: "Grid with 2 gates and several INF rooms",
          lines: [
            "queue starts with both gate positions (distance 0 each)",
            "",
            "Process gate1: neighbors that are INF get distance=1, added to queue",
            "Process gate2: its INF neighbors get distance=1, added to queue",
            "",
            "Process distance=1 rooms: their INF neighbors get distance=2",
            "",
            "Continue until queue empty - all reachable rooms now have shortest distance to NEAREST gate",
          ],
        },
      ],
      timeComplexity: "O(rows × cols)",
      timeWhy: "Each cell enqueued and processed at most once.",
      spaceComplexity: "O(rows × cols)",
      spaceWhy: "Queue can hold up to all cells.",
      weaknesses: [],
      mistakes: [
        {
          bug: "Started BFS from just one gate instead of all simultaneously",
          why: "Would give wrong distances for rooms closer to a DIFFERENT gate than the one processed first.",
        },
        {
          bug: "Didn't check rooms[nr][nc] == INF before updating",
          why: "Might overwrite an already-correct (shorter) distance with a longer one from a later-processed path.",
        },
      ],
      quiz: {
        question: "Why does the FIRST visit to a room guarantee shortest distance?",
        options: ["Coincidence", "BFS explores level-by-level (distance 1, then 2, then 3...), so first arrival is always via the shortest path", "Not actually guaranteed", "Only true for single-source BFS"],
        answer: 1,
      },
      pausePrompt: "Trace a grid with 2 gates on opposite sides - verify each room gets distance to its NEAREST gate, not just any gate.",
    },
  ],
  visualSummary: "Multi-source BFS from all gates: O(rows×cols) time, first-visit = shortest distance.",
  fixTheCode: {
    brokenCode: `void wallsAndGates(int[][] rooms) {
    int rows = rooms.length, cols = rooms[0].length;
    Queue<int[]> queue = new LinkedList<>();

    // BUG: only adds the FIRST gate found, not all!
    outer:
    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            if (rooms[r][c] == 0) {
                queue.offer(new int[]{r, c});
                break outer;
            }
        }
    }

    // ... rest of BFS ...
}`,
    bugs: [
      "Only adds the FIRST gate encountered to the queue, ignoring all other gates.",
      "Rooms closer to OTHER gates would get incorrect (too large) distances, since only one gate's 'wave' spreads.",
    ],
    fixedCode: `void wallsAndGates(int[][] rooms) {
    int rows = rooms.length, cols = rooms[0].length;
    Queue<int[]> queue = new LinkedList<>();

    // FIX: add ALL gates
    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            if (rooms[r][c] == 0) {
                queue.offer(new int[]{r, c});
            }
        }
    }

    // ... rest of BFS ...
}`,
    debugSteps: [
      "Broken: rooms near a second/third gate get incorrect distances computed via only the first gate's path",
      "Fixed: all gates seed the BFS simultaneously, giving each room its TRUE nearest-gate distance",
    ],
  },
  timedMinutes: 20,
  timedPrompt: "Code multi-source BFS for Walls and Gates in 20 minutes.",
  masteryQuiz: [
    {
      category: "concept",
      question: "Why seed BFS with ALL gates, not just one?",
      options: ["Arbitrary", "Ensures each room gets distance to its NEAREST gate, not just the first gate processed", "Performance only", "Doesn't matter"],
      answer: 1,
    },
    {
      category: "technique",
      question: "Why does first-visit in BFS guarantee shortest distance?",
      options: ["Coincidence", "BFS explores in increasing distance order (level by level)", "Not actually guaranteed", "Only for DFS"],
      answer: 1,
    },
  ],
  takeaways: [
    "Multi-source BFS: seed queue with ALL gates simultaneously.",
    "First visit to a room via BFS is guaranteed to be its shortest distance.",
    "O(rows×cols) time - avoids redundant per-room searches.",
  ],
  relatedPatterns: [
    "Rotting Oranges (identical multi-source BFS pattern)",
  ],
};
