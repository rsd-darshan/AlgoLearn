import type { GrindProblemContent } from "../types";

export const longestIncreasingPathInAMatrixGrind: GrindProblemContent = {
  slug: "longest-increasing-path-in-a-matrix",
  pattern: "DFS + Memo",
  dataStructures: ["DFS", "Memoization", "2D Grid"],
  depth: "full",
  realWorldAnalogy: "Hiking trails on a topographic map where you can only move to STRICTLY higher elevation points (in 4 directions). Find the longest possible hiking trail. Since elevation only increases, you'll never revisit a cell (no cycles possible) - this makes memoization safe and powerful.",
  analogy: "Given a matrix, find the length of the longest path where each step moves to a strictly greater value (4-directionally adjacent).",
  intuition: "DFS from each cell, only moving to strictly greater neighbors. Memoize results per cell - since values strictly increase, no cell is ever revisited in a way that would cause infinite loops, making memoization safe.",
  whyTricky: ["Without memoization, this becomes exponential due to overlapping paths explored from different starting cells.", "Key insight: because path must be STRICTLY increasing, there's no cycle risk, so memoization is straightforward (no visited-tracking needed beyond memo)."],
  hiddenClues: ["memo[r][c] = longest increasing path STARTING at (r,c).", "DFS explores all 4 directions, only moving to cells with GREATER value.", "Cache result per cell since it only depends on its neighbors' values, always."],
  constraints: ["1 ≤ rows, cols ≤ 200", "0 ≤ matrix[i][j] ≤ 2^31 - 1"],
  examples: [
    {
      input: "matrix = [[9,9,4],[6,6,8],[2,1,1]]",
      output: "4",
      explanation: "Path: 1→2→6→9, length 4.",
    },
  ],
  edgeCases: ["Single cell → 1", "All same values → 1 (no strictly increasing moves possible)"],
  interviewerFocus: ["Why is memoization safe here despite it being a graph traversal?", "Why no need for a separate 'visited' set?"],
  whyBruteFirst: "Brute: DFS from every cell without caching, recalculating overlapping paths repeatedly = O(2^(rows×cols)) worst case. Optimal: DFS + memoization = O(rows×cols).",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — DFS Without Memoization",
      intuition: "From each cell, DFS to all valid greater neighbors, tracking the longest path found, without caching results.",
      whyBeginners: "Try hiking from every starting point, exploring all valid uphill paths, remembering the longest.",
      theory: "O(4^(rows×cols)) worst case: exponential without caching, as paths overlap and get recalculated.",
      logicSteps: ["For each cell, DFS(r,c): explore all 4 directions where neighbor value > current", "Track max path length found"],
      code: `int longestIncreasingPath(int[][] matrix) {
    int rows = matrix.length, cols = matrix[0].length;
    int maxPath = 0;

    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            maxPath = Math.max(maxPath, dfs(matrix, r, c));
        }
    }

    return maxPath;
}

private int dfs(int[][] matrix, int r, int c) {
    int rows = matrix.length, cols = matrix[0].length;
    int[][] directions = {{0,1},{0,-1},{1,0},{-1,0}};

    int maxLen = 1;
    for (int[] dir : directions) {
        int nr = r + dir[0], nc = c + dir[1];
        if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && matrix[nr][nc] > matrix[r][c]) {
            maxLen = Math.max(maxLen, 1 + dfs(matrix, nr, nc));
        }
    }

    return maxLen;
}`,
      codeAnnotations: [],
      dryRun: [],
      timeComplexity: "O(4^(rows×cols)) worst case",
      timeWhy: "Without caching, paths overlapping through the same cells get recalculated exponentially many times.",
      spaceComplexity: "O(rows×cols)",
      spaceWhy: "Recursion stack depth.",
      weaknesses: ["Extremely slow without memoization - recalculates the same cell's 'longest path from here' repeatedly."],
      mistakes: [],
      quiz: {
        question: "What gets recalculated repeatedly without caching?",
        options: ["Nothing", "The longest increasing path STARTING at a given cell, reached via multiple different paths", "Matrix values", "Direction arrays"],
        answer: 1,
      },
    },
    {
      level: "optimal",
      title: "Optimal — DFS with Memoization",
      intuition: "Cache the longest increasing path starting at each cell. Since values must strictly increase, there's no risk of cycles, making memoization completely safe and effective.",
      whyBeginners: "Once you've figured out 'the longest hike starting from THIS exact spot', remember it - you'll never need to recompute it, since the answer from any given cell never changes.",
      theory: "O(rows × cols): each cell's DFS result computed once and cached.",
      logicSteps: [
        "memo[r][c] = -1 initially (uncached)",
        "dfs(r,c): if memo[r][c] != -1, return cached value",
        "Otherwise, explore all 4 directions to STRICTLY greater neighbors, take max, cache result",
      ],
      code: `int longestIncreasingPath(int[][] matrix) {
    int rows = matrix.length, cols = matrix[0].length;
    int[][] memo = new int[rows][cols];
    int maxPath = 0;

    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            maxPath = Math.max(maxPath, dfs(matrix, r, c, memo));
        }
    }

    return maxPath;
}

private int dfs(int[][] matrix, int r, int c, int[][] memo) {
    if (memo[r][c] != 0) return memo[r][c];  // Already computed

    int rows = matrix.length, cols = matrix[0].length;
    int[][] directions = {{0,1},{0,-1},{1,0},{-1,0}};

    int maxLen = 1;
    for (int[] dir : directions) {
        int nr = r + dir[0], nc = c + dir[1];
        if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && matrix[nr][nc] > matrix[r][c]) {
            maxLen = Math.max(maxLen, 1 + dfs(matrix, nr, nc, memo));
        }
    }

    memo[r][c] = maxLen;  // Cache before returning
    return maxLen;
}`,
      codeAnnotations: [
        {
          line: "if (memo[r][c] != 0) return memo[r][c]",
          why: "Cache hit - this cell's answer was already computed, reuse it instead of recalculating.",
        },
        {
          line: "memo[r][c] = maxLen",
          why: "Cache this result before returning, so future calls to this cell are instant.",
        },
      ],
      dryRun: [
        {
          label: "matrix = [[9,9,4],[6,6,8],[2,1,1]]",
          lines: [
            "dfs(2,1) [value=1]: neighbors: (1,1)=6>1 valid, (2,0)=2>1 valid, (2,2)=1 not >",
            "  dfs(1,1) [value=6]: neighbors: (0,1)=9>6 valid, (1,2)=8>6 valid, (2,1)=1 not >, (1,0)=6 not >",
            "    dfs(0,1)[value=9]: no greater neighbors, memo[0][1]=1",
            "    dfs(1,2)[value=8]: neighbor (0,2)=4 not>, memo[1][2]=1",
            "    memo[1][1] = 1+max(1,1) = 2",
            "  dfs(2,0)[value=2]: neighbor (1,0)=6>2 valid",
            "    dfs(1,0)[value=6]: neighbor (0,0)=9>6 valid",
            "      dfs(0,0)[value=9]: no greater, memo[0][0]=1",
            "      memo[1][0]=1+1=2",
            "    memo[2][0]=1+2=3",
            "  memo[2][1] = 1+max(2,3) = 4",
            "",
            "Overall max = 4 ✓ (path: 1→2→6→9)",
          ],
        },
      ],
      timeComplexity: "O(rows × cols)",
      timeWhy: "Each cell's DFS computed exactly once due to memoization; each cell checks 4 neighbors.",
      spaceComplexity: "O(rows × cols)",
      spaceWhy: "Memo table plus recursion stack.",
      weaknesses: ["Requires understanding why memoization is safe here (no cycles due to strict increase requirement)."],
      mistakes: [
        {
          bug: "Used a separate 'visited' array to prevent revisiting cells",
          why: "Unnecessary! Since values strictly increase along any path, natural cycle prevention exists - you can never return to a cell with a smaller/equal value.",
        },
        {
          bug: "Forgot to cache result before returning",
          why: "Without caching, memoization provides no benefit - defeats the entire optimization.",
        },
      ],
      quiz: {
        question: "Why don't we need a separate 'visited' set to prevent cycles?",
        options: ["We do need one", "Values must strictly increase along any path, making cycles mathematically impossible", "Matrix is always acyclic by definition", "Not actually true, this is a bug risk"],
        answer: 1,
      },
      pausePrompt: "Trace dfs(0,0) in the example matrix - what's cached along the way?",
    },
  ],
  visualSummary: "Brute: DFS without caching O(4^(rows×cols)). Optimal: DFS with memoization O(rows×cols).",
  fixTheCode: {
    brokenCode: `private int dfs(int[][] matrix, int r, int c, int[][] memo) {
    // BUG: doesn't check memo before recomputing!
    int rows = matrix.length, cols = matrix[0].length;
    int[][] directions = {{0,1},{0,-1},{1,0},{-1,0}};

    int maxLen = 1;
    for (int[] dir : directions) {
        int nr = r + dir[0], nc = c + dir[1];
        if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && matrix[nr][nc] > matrix[r][c]) {
            maxLen = Math.max(maxLen, 1 + dfs(matrix, nr, nc, memo));
        }
    }

    return maxLen;  // Never caches!
}`,
    bugs: [
      "Never checks memo[r][c] at the start (no cache-hit shortcut).",
      "Never stores the computed maxLen into memo before returning.",
      "Completely defeats the purpose of the memo array - still O(4^(rows×cols)) in the worst case.",
    ],
    fixedCode: `private int dfs(int[][] matrix, int r, int c, int[][] memo) {
    if (memo[r][c] != 0) return memo[r][c];  // FIX: check cache first

    int rows = matrix.length, cols = matrix[0].length;
    int[][] directions = {{0,1},{0,-1},{1,0},{-1,0}};

    int maxLen = 1;
    for (int[] dir : directions) {
        int nr = r + dir[0], nc = c + dir[1];
        if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && matrix[nr][nc] > matrix[r][c]) {
            maxLen = Math.max(maxLen, 1 + dfs(matrix, nr, nc, memo));
        }
    }

    memo[r][c] = maxLen;  // FIX: cache before returning
    return maxLen;
}`,
    debugSteps: [
      "Broken: extremely slow (exponential) for larger matrices since nothing is cached",
      "Fixed: fast O(rows×cols) since each cell's result is computed exactly once",
    ],
  },
  timedMinutes: 30,
  timedPrompt: "Code DFS with memoization in 30 minutes.",
  masteryQuiz: [
    {
      category: "concept",
      question: "Why is memoization safe here without a separate visited-tracking mechanism?",
      options: ["It's not actually safe", "Values must strictly increase, making cycles impossible by definition", "Matrix size guarantees it", "Random luck"],
      answer: 1,
    },
    {
      category: "complexity",
      question: "Time complexity with memoization?",
      options: ["O(4^(rows×cols))", "O(rows×cols)", "O((rows×cols)²)", "O(rows+cols)"],
      answer: 1,
    },
  ],
  takeaways: [
    "DFS + memoization: cache longest path starting from each cell.",
    "Strictly-increasing constraint naturally prevents cycles, making memoization straightforward.",
    "O(rows×cols) time - each cell's result computed exactly once.",
  ],
  relatedPatterns: [
    "Number of Islands (DFS grid traversal, different goal)",
    "Word Search (DFS with explicit visited tracking, contrast with this cycle-free case)",
  ],
};
