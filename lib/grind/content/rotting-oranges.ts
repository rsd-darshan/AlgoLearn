import type { GrindProblemContent } from "../types";

export const rottingOrangesGrind: GrindProblemContent = {
  slug: "rotting-oranges",
  pattern: "BFS",
  dataStructures: ["Grid", "BFS", "Queue"],
  depth: "full",
  realWorldAnalogy: "A box of oranges where rotten ones (2) spread rot to ADJACENT fresh oranges (1) every minute, spreading outward like a ripple. Find how many minutes until ALL oranges rot (or -1 if some can never be reached). BFS processes 'wave by wave' (minute by minute), exactly matching how rot spreads simultaneously from all rotten sources.",
  analogy: "Given a grid of oranges (0=empty, 1=fresh, 2=rotten), find the minimum minutes until no fresh orange remains (rot spreads to adjacent cells each minute). Return -1 if impossible.",
  intuition: "Multi-source BFS: start with ALL initially rotten oranges in the queue simultaneously. Process level by level (each level = one minute), spreading rot to adjacent fresh oranges. Track minutes elapsed and remaining fresh count.",
  whyTricky: ["MULTI-SOURCE BFS: must start with ALL rotten oranges in the queue at once (not just one), since rot spreads from everywhere simultaneously.", "Must track fresh orange count to determine if any remain unreachable at the end."],
  hiddenClues: ["Queue starts with ALL initially rotten (2) cell positions.", "BFS level-by-level = minute-by-minute rot spreading.", "Track freshCount; if it's not 0 at the end, some oranges could never be reached, return -1."],
  constraints: ["1 ≤ rows, cols ≤ 10"],
  examples: [
    {
      input: "grid = [[2,1,1],[1,1,0],[0,1,1]]",
      output: "4",
      explanation: "Takes 4 minutes for rot to spread to all reachable fresh oranges.",
    },
    {
      input: "grid = [[2,1,1],[0,1,1],[1,0,1]]",
      output: "-1",
      explanation: "Bottom-left orange is isolated by 0's, can never rot.",
    },
  ],
  edgeCases: ["No fresh oranges at all → 0 minutes", "Fresh orange completely isolated by empty cells → -1"],
  interviewerFocus: ["Why start BFS with ALL rotten oranges simultaneously (multi-source)?", "How determine if the answer is -1?"],
  whyBruteFirst: "This problem directly requires multi-source BFS - there's no meaningfully simpler brute force worth presenting separately.",
  approaches: [
    {
      level: "optimal",
      title: "Optimal — Multi-Source BFS",
      intuition: "Add ALL initially rotten oranges to the queue at once. BFS level-by-level, where each level represents one minute of rot spreading. Track fresh count to detect unreachable oranges.",
      whyBeginners: "Instead of tracking one 'rot source' at a time, put ALL the rotten oranges into your 'to spread from' list simultaneously - they all infect their neighbors during the SAME minute, naturally modeling real-world simultaneous spread.",
      theory: "O(rows × cols): each cell processed once via BFS.",
      logicSteps: [
        "Scan grid: add all rotten (2) positions to queue, count all fresh (1) oranges",
        "BFS level by level (each level = 1 minute):",
        "  For each rotten orange in current level, spread to fresh neighbors, mark them rotten, decrement fresh count, add to next level's queue",
        "  Increment minutes if any spreading happened this level",
        "Return minutes if freshCount==0, else -1",
      ],
      code: `int orangesRotting(int[][] grid) {
    int rows = grid.length, cols = grid[0].length;
    Queue<int[]> queue = new LinkedList<>();
    int freshCount = 0;

    // Multi-source: add ALL rotten oranges initially
    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            if (grid[r][c] == 2) queue.offer(new int[]{r, c});
            else if (grid[r][c] == 1) freshCount++;
        }
    }

    if (freshCount == 0) return 0;

    int minutes = 0;
    int[][] dirs = {{0,1},{0,-1},{1,0},{-1,0}};

    while (!queue.isEmpty()) {
        int size = queue.size();
        boolean rotted = false;

        for (int i = 0; i < size; i++) {
            int[] curr = queue.poll();

            for (int[] dir : dirs) {
                int nr = curr[0] + dir[0], nc = curr[1] + dir[1];
                if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && grid[nr][nc] == 1) {
                    grid[nr][nc] = 2;
                    freshCount--;
                    queue.offer(new int[]{nr, nc});
                    rotted = true;
                }
            }
        }

        if (rotted) minutes++;
    }

    return freshCount == 0 ? minutes : -1;
}`,
      codeAnnotations: [
        {
          line: "if (grid[r][c] == 2) queue.offer(new int[]{r, c})",
          why: "Multi-source BFS: seed the queue with ALL initially rotten oranges at once.",
        },
        {
          line: "if (rotted) minutes++",
          why: "Only increment minutes if actual spreading happened this level (avoids overcounting the final 'no-op' level).",
        },
        {
          line: "return freshCount == 0 ? minutes : -1",
          why: "If fresh oranges remain after BFS completes, they were unreachable - return -1.",
        },
      ],
      dryRun: [
        {
          label: "grid = [[2,1,1],[1,1,0],[0,1,1]]",
          lines: [
            "Initial: queue=[(0,0)], freshCount=6",
            "",
            "Minute 1: process (0,0). Neighbors (0,1)=1→rot, (1,0)=1→rot. freshCount=4",
            "  queue=[(0,1),(1,0)], rotted=true, minutes=1",
            "",
            "Minute 2: process (0,1),(1,0). (0,1)→(0,2)=1→rot,(1,1)=1→rot. (1,0)→(1,1)already rotted this round",
            "  freshCount=2, queue=[(0,2),(1,1)], minutes=2",
            "",
            "Minute 3: process (0,2),(1,1). (1,1)→(2,1)=1→rot. freshCount=1",
            "  queue=[(2,1)], minutes=3",
            "",
            "Minute 4: process (2,1). →(2,2)=1→rot. freshCount=0",
            "  queue=[(2,2)], minutes=4",
            "",
            "Minute 5: process (2,2), no fresh neighbors, rotted=false, minutes stays 4",
            "",
            "Return freshCount==0? YES, return minutes=4 ✓",
          ],
        },
      ],
      timeComplexity: "O(rows × cols)",
      timeWhy: "Each cell enqueued and processed at most once.",
      spaceComplexity: "O(rows × cols)",
      spaceWhy: "Queue can hold up to all cells in the worst case.",
      weaknesses: [],
      mistakes: [
        {
          bug: "Started BFS from only ONE rotten orange instead of all",
          why: "Real rot spreads from ALL sources simultaneously - single-source BFS wouldn't correctly model simultaneous multi-point spread timing.",
        },
        {
          bug: "Incremented minutes even when no rotting happened in a level",
          why: "Would overcount by 1 extra minute for the final 'empty' processing round.",
        },
      ],
      quiz: {
        question: "Why start with ALL rotten oranges in the queue, not just one?",
        options: ["Arbitrary", "Rot spreads simultaneously from every source; multi-source BFS correctly models this parallel spread", "Performance only", "Doesn't matter"],
        answer: 1,
      },
      pausePrompt: "Trace grid=[[0,2]] (single rotten, no fresh) - what should be returned?",
    },
  ],
  visualSummary: "Multi-source BFS, level-by-level = minute-by-minute: O(rows×cols) time.",
  fixTheCode: {
    brokenCode: `int orangesRotting(int[][] grid) {
    // ... setup ...
    int minutes = 0;

    while (!queue.isEmpty()) {
        int size = queue.size();

        for (int i = 0; i < size; i++) {
            // ... process and spread rot ...
        }

        minutes++;  // BUG: always increments, even if nothing rotted!
    }

    return freshCount == 0 ? minutes : -1;
}`,
    bugs: [
      "Increments minutes unconditionally every iteration, even when no actual rotting occurred.",
      "Overcounts by 1 for the final 'no more spreading' iteration.",
    ],
    fixedCode: `int orangesRotting(int[][] grid) {
    // ... setup ...
    int minutes = 0;

    while (!queue.isEmpty()) {
        int size = queue.size();
        boolean rotted = false;

        for (int i = 0; i < size; i++) {
            // ... process and spread rot ...
            // set rotted = true when spreading occurs
        }

        if (rotted) minutes++;  // FIX: only increment if something happened
    }

    return freshCount == 0 ? minutes : -1;
}`,
    debugSteps: [
      "Broken: returns 1 minute too many due to counting the final empty processing round",
      "Fixed: only counts minutes where actual rot-spreading occurred",
    ],
  },
  timedMinutes: 20,
  timedPrompt: "Code multi-source BFS for Rotting Oranges in 20 minutes.",
  masteryQuiz: [
    {
      category: "concept",
      question: "Why is this called 'multi-source' BFS?",
      options: ["Arbitrary naming", "BFS starts from MULTIPLE initial positions (all rotten oranges) simultaneously, not just one", "Uses multiple queues", "Not actually multi-source"],
      answer: 1,
    },
    {
      category: "edge-case",
      question: "When should we return -1?",
      options: ["Always", "When fresh oranges remain after BFS completes (unreachable)", "Never", "When grid is empty"],
      answer: 1,
    },
  ],
  takeaways: [
    "Multi-source BFS: seed queue with ALL initial rotten oranges simultaneously.",
    "Level-by-level BFS processing naturally matches minute-by-minute spread.",
    "Track fresh count to detect unreachable oranges (return -1).",
  ],
  relatedPatterns: [
    "Walls and Gates (similar multi-source BFS pattern)",
    "Number of Islands (grid traversal, different goal)",
  ],
};
