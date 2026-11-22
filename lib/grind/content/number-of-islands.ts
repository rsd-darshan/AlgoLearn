import type { GrindProblemContent } from "../types";

export const numberOfIslandsGrind: GrindProblemContent = {
  slug: "number-of-islands",
  pattern: "DFS/BFS",
  dataStructures: ["Grid", "DFS", "BFS"],
  depth: "full",
  realWorldAnalogy: "Looking at a satellite photo of land ('1') and water ('0'), counting how many separate islands exist - where land connects only through adjacent (up/down/left/right) cells, not diagonally.",
  analogy: "Given a 2D grid of '1's (land) and '0's (water), count the number of islands (connected groups of land).",
  intuition: "Scan every cell. When you find unvisited land ('1'), it's a NEW island - DFS/BFS to mark all connected land as visited (so it's not counted again), increment island count.",
  whyTricky: ["Must mark visited cells (e.g., change '1' to '0' or use a separate visited set) to avoid recounting the same island.", "Connectivity is only 4-directional (up/down/left/right), not diagonal."],
  hiddenClues: ["For each unvisited '1' found during the main scan, that's a brand new island - increment count.", "DFS/BFS from that cell marks the ENTIRE connected island as visited in one pass."],
  constraints: ["1 ≤ rows, cols ≤ 300"],
  examples: [
    {
      input: 'grid = [["1","1","0"],["1","1","0"],["0","0","1"]]',
      output: "2",
      explanation: "One island of 4 connected 1's (top-left), one isolated 1 (bottom-right).",
    },
  ],
  edgeCases: ["All water → 0 islands", "All land → 1 island"],
  interviewerFocus: ["Why mark cells visited during traversal?", "DFS vs BFS tradeoffs here?"],
  whyBruteFirst: "This problem IS naturally solved with DFS/BFS directly - there's no simpler brute force worth presenting as a separate 'worse' approach.",
  approaches: [
    {
      level: "optimal",
      title: "Optimal — DFS Flood Fill",
      intuition: "Scan the grid. On finding unvisited land, that's a new island - DFS outward marking all connected land as visited (sink it), so it's never recounted.",
      whyBeginners: "Think of it like a 'flood fill' paint bucket tool: click on a land cell, and it 'floods' to fill in (mark as visited) every connected land cell in that same island.",
      theory: "O(rows × cols): each cell visited at most once across all DFS calls combined.",
      logicSteps: [
        "For each cell in the grid: if it's unvisited land ('1'), increment island count",
        "DFS from that cell: mark current cell visited (e.g., set to '0'), recurse into all 4 neighbors that are still '1'",
      ],
      code: `int numIslands(char[][] grid) {
    int rows = grid.length, cols = grid[0].length;
    int count = 0;

    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            if (grid[r][c] == '1') {
                count++;
                dfs(grid, r, c);
            }
        }
    }

    return count;
}

private void dfs(char[][] grid, int r, int c) {
    int rows = grid.length, cols = grid[0].length;
    if (r < 0 || r >= rows || c < 0 || c >= cols || grid[r][c] != '1') {
        return;
    }

    grid[r][c] = '0';  // Mark visited (sink the land)

    dfs(grid, r + 1, c);
    dfs(grid, r - 1, c);
    dfs(grid, r, c + 1);
    dfs(grid, r, c - 1);
}`,
      codeAnnotations: [
        {
          line: "if (grid[r][c] == '1') { count++; dfs(grid, r, c); }",
          why: "Found unvisited land - this starts a NEW island. DFS will mark all its connected cells visited.",
        },
        {
          line: "grid[r][c] = '0'",
          why: "Mark visited by 'sinking' the land - prevents recounting this cell as part of a different island later.",
        },
      ],
      dryRun: [
        {
          label: 'grid = [["1","1","0"],["1","1","0"],["0","0","1"]]',
          lines: [
            "r=0,c=0: '1' found! count=1",
            "  dfs(0,0): sink it, recurse to (1,0),(−1,0),(0,1),(0,−1)",
            "    dfs(1,0): sink, recurse further",
            "    dfs(0,1): sink, recurse further",
            "    (out of bounds calls return immediately)",
            "  All 4 connected land cells in top-left now sunk to '0'",
            "",
            "Continue scanning: r=2,c=2: '1' found! count=2",
            "  dfs(2,2): sink it, no connected neighbors (isolated)",
            "",
            "Final count = 2 ✓",
          ],
        },
      ],
      timeComplexity: "O(rows × cols)",
      timeWhy: "Each cell visited and processed at most once total across all DFS calls.",
      spaceComplexity: "O(rows × cols)",
      spaceWhy: "Worst case recursion stack depth if the entire grid is one connected island.",
      weaknesses: ["Modifies the input grid (sinks land to water) - might not be acceptable if input must be preserved; could use a separate visited array instead."],
      mistakes: [
        {
          bug: "Forgot to mark cells visited (didn't sink them)",
          why: "Would cause infinite recursion or massively overcounting the same island multiple times.",
        },
        {
          bug: "Checked diagonal neighbors too",
          why: "Problem specifies only 4-directional connectivity (up/down/left/right), not diagonal.",
        },
      ],
      quiz: {
        question: "Why mark cells as visited (sink them)?",
        options: ["Not necessary", "Prevents recounting the same island's cells as separate islands or infinite loops", "Performance only", "Required by grid format"],
        answer: 1,
      },
      pausePrompt: "Trace a grid with an L-shaped island - verify DFS correctly marks all of it in one pass.",
    },
  ],
  visualSummary: "DFS flood fill: mark connected land as visited, count new islands found: O(rows×cols) time.",
  fixTheCode: {
    brokenCode: `private void dfs(char[][] grid, int r, int c) {
    int rows = grid.length, cols = grid[0].length;
    if (r < 0 || r >= rows || c < 0 || c >= cols || grid[r][c] != '1') {
        return;
    }

    // BUG: forgot to mark visited!

    dfs(grid, r + 1, c);
    dfs(grid, r - 1, c);
    dfs(grid, r, c + 1);
    dfs(grid, r, c - 1);
}`,
    bugs: [
      "Never marks the current cell as visited (doesn't sink it to '0').",
      "Causes infinite recursion: cell (r,c) calls its neighbor, which calls back to (r,c), forever.",
    ],
    fixedCode: `private void dfs(char[][] grid, int r, int c) {
    int rows = grid.length, cols = grid[0].length;
    if (r < 0 || r >= rows || c < 0 || c >= cols || grid[r][c] != '1') {
        return;
    }

    grid[r][c] = '0';  // FIX: mark visited

    dfs(grid, r + 1, c);
    dfs(grid, r - 1, c);
    dfs(grid, r, c + 1);
    dfs(grid, r, c - 1);
}`,
    debugSteps: [
      "Broken: infinite recursion/StackOverflowError on any land cell with a neighbor",
      "Fixed: correctly sinks visited land, terminating recursion naturally",
    ],
  },
  timedMinutes: 15,
  timedPrompt: "Code DFS flood fill for islands in 15 minutes.",
  masteryQuiz: [
    {
      category: "concept",
      question: "Why mark cells as visited during DFS?",
      options: ["Not necessary", "Prevents infinite recursion and recounting the same island", "Style choice", "Required syntax"],
      answer: 1,
    },
    {
      category: "complexity",
      question: "Time complexity?",
      options: ["O((rows×cols)²)", "O(rows×cols)", "O(rows+cols)", "O(rows×cols log(rows×cols))"],
      answer: 1,
    },
  ],
  takeaways: [
    "DFS/BFS flood fill: mark connected components as visited.",
    "Each new unvisited land cell found = a new island.",
    "O(rows×cols) time - each cell processed once.",
  ],
  relatedPatterns: [
    "Max Area of Island (same DFS technique, track size instead of count)",
    "Surrounded Regions (similar flood fill, different goal)",
  ],
};
