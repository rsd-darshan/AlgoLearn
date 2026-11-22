import type { GrindProblemContent } from "../types";

export const maxAreaOfIslandGrind: GrindProblemContent = {
  slug: "max-area-of-island",
  pattern: "DFS",
  dataStructures: ["Grid", "DFS"],
  depth: "full",
  realWorldAnalogy: "Same satellite photo of islands as before, but now measure the SIZE (number of land cells) of each island, and report the biggest one - like finding the largest landmass on a map, not just counting how many exist.",
  analogy: "Given a grid of 0's and 1's, find the maximum area (number of connected land cells) among all islands.",
  intuition: "Same DFS flood-fill technique as Number of Islands, but instead of just counting islands, have the DFS RETURN the size of each island (1 + sum of all its connected cells), tracking the maximum.",
  whyTricky: ["DFS must return a VALUE (area) this time, not just perform side-effect marking.", "Must correctly sum areas from all 4 directions recursively."],
  hiddenClues: ["dfs(r,c) returns 1 (for current cell) + dfs in all 4 directions.", "Mark visited BEFORE recursing to avoid double-counting or infinite loops."],
  constraints: ["1 ≤ rows, cols ≤ 50"],
  examples: [
    {
      input: "grid with multiple islands of varying sizes",
      output: "6",
      explanation: "The largest island has 6 connected land cells.",
    },
  ],
  edgeCases: ["All water → 0", "Single cell island → 1"],
  interviewerFocus: ["How does this differ from Number of Islands?", "Why does DFS need to return a value here?"],
  whyBruteFirst: "This problem directly extends the Number of Islands DFS technique - no separate 'brute force' needed.",
  approaches: [
    {
      level: "optimal",
      title: "Optimal — DFS Returning Area",
      intuition: "Same flood-fill DFS as Number of Islands, but DFS now RETURNS the count of cells in the current island (1 + sum from all directions), tracking the max across all islands found.",
      whyBeginners: "Same 'paint bucket' flood fill idea, but this time you're counting how many tiles got painted, not just noting that painting happened.",
      theory: "O(rows × cols): each cell visited once.",
      logicSteps: [
        "For each cell: if land, calculate its island's area via DFS, track max",
        "dfs(r,c): if invalid/water, return 0. Mark visited. Return 1 + sum of dfs in all 4 directions",
      ],
      code: `int maxAreaOfIsland(int[][] grid) {
    int rows = grid.length, cols = grid[0].length;
    int maxArea = 0;

    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            if (grid[r][c] == 1) {
                maxArea = Math.max(maxArea, dfs(grid, r, c));
            }
        }
    }

    return maxArea;
}

private int dfs(int[][] grid, int r, int c) {
    int rows = grid.length, cols = grid[0].length;
    if (r < 0 || r >= rows || c < 0 || c >= cols || grid[r][c] != 1) {
        return 0;
    }

    grid[r][c] = 0;  // Mark visited

    return 1 + dfs(grid, r + 1, c)
             + dfs(grid, r - 1, c)
             + dfs(grid, r, c + 1)
             + dfs(grid, r, c - 1);
}`,
      codeAnnotations: [
        {
          line: "return 1 + dfs(...) + dfs(...) + dfs(...) + dfs(...)",
          why: "Current cell counts as 1, plus recursively sum the areas contributed by all 4 connected directions.",
        },
      ],
      dryRun: [
        {
          label: "Island shaped like: (0,0),(0,1),(1,0)",
          lines: [
            "dfs(0,0): mark visited, return 1 + dfs(1,0) + dfs(-1,0) + dfs(0,1) + dfs(0,-1)",
            "  dfs(1,0): mark visited, return 1 + dfs(2,0)[=0,water] + dfs(0,0)[=0,visited] + dfs(1,1)[=0,water] + dfs(1,-1)[=0,oob]",
            "    = 1 + 0 + 0 + 0 + 0 = 1",
            "  dfs(-1,0): out of bounds, return 0",
            "  dfs(0,1): mark visited, return 1 + (all neighbors 0 or visited) = 1",
            "  dfs(0,-1): out of bounds, return 0",
            "",
            "dfs(0,0) = 1 + 1 + 0 + 1 + 0 = 3 ✓ (three connected land cells)",
          ],
        },
      ],
      timeComplexity: "O(rows × cols)",
      timeWhy: "Each cell visited exactly once across all DFS calls.",
      spaceComplexity: "O(rows × cols)",
      spaceWhy: "Worst case recursion depth if entire grid is one island.",
      weaknesses: [],
      mistakes: [
        {
          bug: "Marked visited AFTER the recursive calls instead of before",
          why: "Would cause infinite recursion since neighboring cells could call back to this one before it's marked.",
        },
        {
          bug: "Forgot the '1 +' when summing, just added the 4 directions",
          why: "Would miss counting the current cell itself, undercounting every island's area by however many cells there are.",
        },
      ],
      quiz: {
        question: "How does this differ conceptually from Number of Islands?",
        options: ["Completely different algorithm", "Same DFS technique, but returns/sums cell count instead of just counting distinct islands", "Uses BFS instead", "Requires sorting first"],
        answer: 1,
      },
    },
  ],
  visualSummary: "DFS returning area (1 + sum of 4 directions): O(rows×cols) time.",
  fixTheCode: {
    brokenCode: `private int dfs(int[][] grid, int r, int c) {
    int rows = grid.length, cols = grid[0].length;
    if (r < 0 || r >= rows || c < 0 || c >= cols || grid[r][c] != 1) {
        return 0;
    }

    // BUG: missing the 'mark visited' step!

    return 1 + dfs(grid, r + 1, c) + dfs(grid, r - 1, c)
             + dfs(grid, r, c + 1) + dfs(grid, r, c - 1);
}`,
    bugs: [
      "Never marks the cell as visited (never sets grid[r][c] = 0).",
      "Causes infinite recursion since neighbors keep calling back to already-processed cells.",
    ],
    fixedCode: `private int dfs(int[][] grid, int r, int c) {
    int rows = grid.length, cols = grid[0].length;
    if (r < 0 || r >= rows || c < 0 || c >= cols || grid[r][c] != 1) {
        return 0;
    }

    grid[r][c] = 0;  // FIX: mark visited

    return 1 + dfs(grid, r + 1, c) + dfs(grid, r - 1, c)
             + dfs(grid, r, c + 1) + dfs(grid, r, c - 1);
}`,
    debugSteps: [
      "Broken: StackOverflowError from infinite recursion on any island larger than 1 cell",
      "Fixed: correctly marks visited, terminating recursion and giving accurate area counts",
    ],
  },
  timedMinutes: 15,
  timedPrompt: "Code Max Area of Island DFS in 15 minutes.",
  masteryQuiz: [
    {
      category: "concept",
      question: "What does dfs(r,c) return in this problem?",
      options: ["Boolean (visited or not)", "The area (cell count) of the island containing (r,c)", "The island's ID", "Nothing, void function"],
      answer: 1,
    },
  ],
  takeaways: [
    "Same DFS flood-fill as Number of Islands, but returns/accumulates area.",
    "1 + sum of areas from all 4 directions.",
    "Must mark visited BEFORE recursing to prevent infinite loops.",
  ],
  relatedPatterns: [
    "Number of Islands (same core technique, different goal - count vs size)",
  ],
};
