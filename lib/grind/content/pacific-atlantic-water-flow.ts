import type { GrindProblemContent } from "../types";

export const pacificAtlanticWaterFlowGrind: GrindProblemContent = {
  slug: "pacific-atlantic-water-flow",
  pattern: "DFS",
  dataStructures: ["Grid", "DFS", "HashSet"],
  depth: "full",
  realWorldAnalogy: "A rectangular island bordered by the Pacific (top+left edges) and Atlantic (bottom+right edges). Water flows from HIGHER to EQUAL-or-LOWER elevation cells. Find every cell where rain could reach BOTH oceans. Instead of checking 'can water flow FROM here to each ocean' (hard, many paths), reverse it: 'can water flow BACKWARDS from each ocean edge, going to equal-or-HIGHER ground' - much simpler starting points.",
  analogy: "Given a grid of heights, find all cells where water can flow to BOTH the Pacific (top/left) and Atlantic (bottom/right) oceans.",
  intuition: "REVERSE the flow direction: start DFS from EVERY Pacific-adjacent cell and EVERY Atlantic-adjacent cell, moving to equal-or-HIGHER neighbors (reverse of normal flow). Cells reachable from BOTH starting sets are the answer.",
  whyTricky: ["The 'reverse thinking' insight is key: checking each cell's flow path to both oceans individually would be O(rows×cols) separate expensive searches.", "Starting from ocean edges and flowing 'uphill' (reverse) is much more efficient - just 2 traversals total."],
  hiddenClues: ["Pacific reachable set: DFS from top row + left column cells, moving to neighbors with height >= current.", "Atlantic reachable set: DFS from bottom row + right column cells, similarly.", "Answer: intersection of both reachable sets."],
  constraints: ["1 ≤ rows, cols ≤ 200"],
  examples: [
    {
      input: "heights grid with borders representing oceans",
      output: "List of [row,col] pairs reachable by both oceans",
      explanation: "Cells where water can flow to both Pacific and Atlantic.",
    },
  ],
  edgeCases: ["Single cell → reaches both oceans trivially (borders both)", "Flat grid (all same height) → all cells reach both oceans"],
  interviewerFocus: ["Why reverse the flow direction for this search?", "Why is this more efficient than checking each cell individually?"],
  whyBruteFirst: "Brute: for each cell, DFS/BFS to check if it can reach Pacific AND separately check Atlantic = O((rows×cols)²) in the worst case. Optimal: reverse-flow from ocean borders = O(rows×cols).",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — Check Each Cell Individually",
      intuition: "For every single cell, run a DFS/BFS to see if it can reach the Pacific border, then separately check if it can reach the Atlantic border.",
      whyBeginners: "For each starting point, trace ALL possible downhill water paths and see if any reaches each ocean's edge.",
      theory: "O((rows×cols)²): each of rows×cols cells triggers its own O(rows×cols) search.",
      logicSteps: ["For each cell: DFS/BFS following decreasing-or-equal height paths, check if reaches top/left (Pacific) edge", "Separately check if reaches bottom/right (Atlantic) edge", "If both, add to result"],
      code: `// Conceptual - very expensive, checking each cell's reachability separately
List<List<Integer>> pacificAtlantic(int[][] heights) {
    List<List<Integer>> result = new ArrayList<>();
    int rows = heights.length, cols = heights[0].length;

    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            if (canReachPacific(heights, r, c) && canReachAtlantic(heights, r, c)) {
                result.add(Arrays.asList(r, c));
            }
        }
    }
    return result;
}
// canReachPacific/canReachAtlantic would each be expensive DFS/BFS searches`,
      codeAnnotations: [],
      dryRun: [],
      timeComplexity: "O((rows×cols)²)",
      timeWhy: "Each of rows×cols cells requires its own full grid search.",
      spaceComplexity: "O(rows×cols)",
      spaceWhy: "Visited tracking per search.",
      weaknesses: ["Extremely inefficient due to massive redundant path exploration."],
      mistakes: [],
      quiz: {
        question: "Can we avoid checking each cell's path individually?",
        options: ["No", "Yes, by reversing the search direction from ocean borders", "Maybe", "Unlikely"],
        answer: 1,
      },
    },
    {
      level: "optimal",
      title: "Optimal — Reverse DFS from Ocean Borders",
      intuition: "Instead of checking 'can this cell reach the ocean', ask 'which cells can the ocean reach, flowing BACKWARDS (uphill)?' Start DFS from Pacific border cells and Atlantic border cells separately, moving to equal-or-HIGHER neighbors.",
      whyBeginners: "Instead of asking every single water drop 'can you reach the ocean', stand AT the ocean and ask 'which land could send water to me?' - flip the direction of the question entirely, starting from just the border cells.",
      theory: "O(rows × cols): two separate DFS traversals, each visiting all cells at most once.",
      logicSteps: [
        "DFS from all Pacific-border cells (top row + left column), moving to neighbors with height >= current",
        "DFS from all Atlantic-border cells (bottom row + right column), similarly",
        "Cells marked reachable by BOTH searches are the answer",
      ],
      code: `List<List<Integer>> pacificAtlantic(int[][] heights) {
    int rows = heights.length, cols = heights[0].length;
    boolean[][] pacific = new boolean[rows][cols];
    boolean[][] atlantic = new boolean[rows][cols];

    for (int c = 0; c < cols; c++) {
        dfs(heights, 0, c, pacific);
        dfs(heights, rows - 1, c, atlantic);
    }
    for (int r = 0; r < rows; r++) {
        dfs(heights, r, 0, pacific);
        dfs(heights, r, cols - 1, atlantic);
    }

    List<List<Integer>> result = new ArrayList<>();
    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            if (pacific[r][c] && atlantic[r][c]) {
                result.add(Arrays.asList(r, c));
            }
        }
    }
    return result;
}

private void dfs(int[][] heights, int r, int c, boolean[][] visited) {
    visited[r][c] = true;
    int[][] dirs = {{0,1},{0,-1},{1,0},{-1,0}};

    for (int[] dir : dirs) {
        int nr = r + dir[0], nc = c + dir[1];
        if (nr >= 0 && nr < heights.length && nc >= 0 && nc < heights[0].length &&
            !visited[nr][nc] && heights[nr][nc] >= heights[r][c]) {
            dfs(heights, nr, nc, visited);
        }
    }
}`,
      codeAnnotations: [
        {
          line: "for (int c = 0; c < cols; c++) { dfs(heights, 0, c, pacific); dfs(heights, rows-1, c, atlantic); }",
          why: "Start DFS from every top-row cell (Pacific) and bottom-row cell (Atlantic).",
        },
        {
          line: "heights[nr][nc] >= heights[r][c]",
          why: "REVERSED condition: since we're flowing backwards from the ocean, we move to equal-or-HIGHER ground (water would have flowed down to us).",
        },
        {
          line: "if (pacific[r][c] && atlantic[r][c])",
          why: "Cell is in the answer only if BOTH reverse-searches reached it.",
        },
      ],
      dryRun: [
        {
          label: "Small grid example",
          lines: [
            "Pacific DFS starts from row 0 and column 0 cells, flowing to >= height neighbors",
            "Atlantic DFS starts from last row and last column cells, similarly",
            "",
            "Each DFS marks a 'reachable' boolean grid independently",
            "",
            "Final answer: cells where BOTH pacific[r][c] and atlantic[r][c] are true",
          ],
        },
      ],
      timeComplexity: "O(rows × cols)",
      timeWhy: "Two separate DFS traversals, each cell visited at most once per traversal.",
      spaceComplexity: "O(rows × cols)",
      spaceWhy: "Two boolean visited grids plus recursion stack.",
      weaknesses: ["Requires the non-obvious 'reverse direction' insight."],
      mistakes: [
        {
          bug: "Used <= instead of >= for the reverse flow condition",
          why: "Since we're flowing backwards from the ocean (uphill), we need equal-or-HIGHER neighbors, not lower.",
        },
        {
          bug: "Forgot to check both boolean grids for the final answer",
          why: "Must be reachable from BOTH oceans, not just one.",
        },
      ],
      quiz: {
        question: "Why flow to EQUAL-OR-HIGHER neighbors in the reverse search?",
        options: ["Arbitrary", "We're simulating water flowing backwards from the ocean, so we go uphill (opposite of normal downhill flow)", "Bug in most solutions", "Should be lower, not higher"],
        answer: 1,
      },
      pausePrompt: "Trace a 3x3 grid to see how Pacific and Atlantic reachable sets are built independently.",
    },
  ],
  visualSummary: "Brute: check each cell individually O((rows×cols)²). Optimal: reverse DFS from ocean borders O(rows×cols).",
  fixTheCode: {
    brokenCode: `private void dfs(int[][] heights, int r, int c, boolean[][] visited) {
    visited[r][c] = true;
    int[][] dirs = {{0,1},{0,-1},{1,0},{-1,0}};

    for (int[] dir : dirs) {
        int nr = r + dir[0], nc = c + dir[1];
        if (nr >= 0 && nr < heights.length && nc >= 0 && nc < heights[0].length &&
            !visited[nr][nc] && heights[nr][nc] <= heights[r][c]) {  // BUG: should be >=!
            dfs(heights, nr, nc, visited);
        }
    }
}`,
    bugs: [
      "Uses <= instead of >= for the height comparison.",
      "This simulates NORMAL downhill flow direction, but we need REVERSE (uphill) flow since we're starting from the ocean and working backwards.",
    ],
    fixedCode: `private void dfs(int[][] heights, int r, int c, boolean[][] visited) {
    visited[r][c] = true;
    int[][] dirs = {{0,1},{0,-1},{1,0},{-1,0}};

    for (int[] dir : dirs) {
        int nr = r + dir[0], nc = c + dir[1];
        if (nr >= 0 && nr < heights.length && nc >= 0 && nc < heights[0].length &&
            !visited[nr][nc] && heights[nr][nc] >= heights[r][c]) {  // FIX: >=
            dfs(heights, nr, nc, visited);
        }
    }
}`,
    debugSteps: [
      "Broken: reverse search flows the wrong direction, producing incorrect reachability sets",
      "Fixed: correctly flows uphill from ocean borders, matching the reverse-search logic",
    ],
  },
  timedMinutes: 30,
  timedPrompt: "Code the reverse-DFS approach in 30 minutes. The direction-reversal insight is the key challenge!",
  masteryQuiz: [
    {
      category: "concept",
      question: "Why start DFS from ocean borders instead of checking each cell?",
      options: ["Arbitrary choice", "Reduces to just 2 traversals total instead of one expensive search per cell", "Not actually better", "Required by problem"],
      answer: 1,
    },
    {
      category: "technique",
      question: "In the reverse search, we flow to neighbors with height?",
      options: ["Strictly lower", "Equal or higher", "Equal or lower", "Strictly higher"],
      answer: 1,
    },
  ],
  takeaways: [
    "Reverse the search direction: start from ocean borders, flow 'uphill' (equal or higher).",
    "Two independent DFS traversals (Pacific, Atlantic), then intersect the results.",
    "O(rows×cols) time instead of O((rows×cols)²) from checking each cell individually.",
  ],
  relatedPatterns: [
    "Number of Islands (similar grid DFS technique)",
    "Surrounded Regions (similar border-based reverse thinking)",
  ],
};
