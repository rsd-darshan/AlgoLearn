import type { GrindProblemContent } from "../types";

export const uniquePathsGrind: GrindProblemContent = {
  slug: "unique-paths",
  pattern: "Grid DP",
  dataStructures: ["2D Dynamic Programming", "Grid"],
  depth: "full",
  realWorldAnalogy: "A robot at the top-left corner of a city grid can only move right or down. Count how many different routes it can take to reach the bottom-right corner. To reach ANY intersection, it must have come from either the intersection above OR the intersection to the left.",
  analogy: "A robot starts at top-left of an m×n grid, can only move right or down. Count the number of unique paths to reach the bottom-right corner.",
  intuition: "dp[r][c] = ways to reach cell (r,c) = dp[r-1][c] (came from above) + dp[r][c-1] (came from left). First row and first column each have only 1 way (straight line).",
  whyTricky: ["Base cases: entire first row and first column have exactly 1 path each (can only go straight).", "Easy to mix up row/column indexing when building the DP table."],
  hiddenClues: ["dp[0][j]=1 for all j (only one way: all rights).", "dp[i][0]=1 for all i (only one way: all downs).", "dp[i][j] = dp[i-1][j] + dp[i][j-1]."],
  constraints: ["1 ≤ m, n ≤ 100"],
  examples: [
    {
      input: "m = 3, n = 7",
      output: "28",
      explanation: "28 unique paths from top-left to bottom-right in a 3×7 grid.",
    },
  ],
  edgeCases: ["1×1 grid → 1 path (already there)", "1×n or m×1 grid → exactly 1 path (straight line)"],
  interviewerFocus: ["Why do first row/column have only 1 path?", "Can you optimize space to O(n) instead of O(m×n)?"],
  whyBruteFirst: "Brute: recursive exploration of all paths without caching = O(2^(m+n)). DP: O(m×n) bottom-up, or O(n) with space optimization.",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — Naive Recursion",
      intuition: "Recursively explore both 'move right' and 'move down' options from each cell, without caching.",
      whyBeginners: "At each cell, ask: 'how many ways to reach the end if I go right? How many if I go down?' Add them up.",
      theory: "O(2^(m+n)): exponential branching without memoization.",
      logicSteps: ["paths(r,c): if r==m-1 and c==n-1, return 1 (reached destination)", "If out of bounds, return 0", "Return paths(r+1,c) + paths(r,c+1)"],
      code: `int uniquePaths(int m, int n) {
    return countPaths(0, 0, m, n);
}

private int countPaths(int r, int c, int m, int n) {
    if (r == m - 1 && c == n - 1) return 1;
    if (r >= m || c >= n) return 0;

    return countPaths(r + 1, c, m, n) + countPaths(r, c + 1, m, n);
}`,
      codeAnnotations: [],
      dryRun: [],
      timeComplexity: "O(2^(m+n))",
      timeWhy: "Exponential branching without caching.",
      spaceComplexity: "O(m+n)",
      spaceWhy: "Recursion stack depth.",
      weaknesses: ["Extremely slow for larger grids due to overlapping subproblem recalculation."],
      mistakes: [],
      quiz: {
        question: "Can we cache overlapping (r,c) states?",
        options: ["No", "Yes, using DP (memoization or bottom-up)", "Maybe", "Unlikely"],
        answer: 1,
      },
    },
    {
      level: "optimal",
      title: "Optimal — Bottom-Up Grid DP",
      intuition: "Build a 2D dp table where dp[r][c] = number of ways to reach that cell. First row/column are all 1 (only one path: straight line). Every other cell sums the cell above and the cell to the left.",
      whyBeginners: "To reach any intersection in the grid, you must have arrived either from directly above or directly to the left - so just add up the ways to reach those two cells.",
      theory: "O(m×n) time, can optimize space to O(n) since each row only depends on the previous row.",
      logicSteps: [
        "dp[0][j] = 1 for all j (first row)",
        "dp[i][0] = 1 for all i (first column)",
        "For each remaining cell: dp[i][j] = dp[i-1][j] + dp[i][j-1]",
        "Return dp[m-1][n-1]",
      ],
      code: `int uniquePaths(int m, int n) {
    int[][] dp = new int[m][n];

    // Base cases: first row and first column
    for (int i = 0; i < m; i++) dp[i][0] = 1;
    for (int j = 0; j < n; j++) dp[0][j] = 1;

    for (int i = 1; i < m; i++) {
        for (int j = 1; j < n; j++) {
            dp[i][j] = dp[i - 1][j] + dp[i][j - 1];
        }
    }

    return dp[m - 1][n - 1];
}`,
      codeAnnotations: [
        {
          line: "for (int i = 0; i < m; i++) dp[i][0] = 1",
          why: "First column: only way to reach any cell here is by going straight down.",
        },
        {
          line: "dp[i][j] = dp[i - 1][j] + dp[i][j - 1]",
          why: "Paths to current cell = paths from above (moved down) + paths from left (moved right).",
        },
      ],
      dryRun: [
        {
          label: "m=3, n=3",
          lines: [
            "dp[0][*]=[1,1,1], dp[*][0]=[1,1,1]",
            "",
            "dp[1][1]=dp[0][1]+dp[1][0]=1+1=2",
            "dp[1][2]=dp[0][2]+dp[1][1]=1+2=3",
            "dp[2][1]=dp[1][1]+dp[2][0]=2+1=3",
            "dp[2][2]=dp[1][2]+dp[2][1]=3+3=6",
            "",
            "Return dp[2][2]=6 ✓ (matches C(4,2)=6 combinatorial formula)",
          ],
        },
      ],
      timeComplexity: "O(m × n)",
      timeWhy: "Fill every cell in the grid once.",
      spaceComplexity: "O(m × n), optimizable to O(n)",
      spaceWhy: "Full 2D array, though only the previous row is actually needed at any point.",
      weaknesses: ["Can be optimized to O(n) space using a 1D rolling array, since each row only depends on the row above."],
      mistakes: [
        {
          bug: "Forgot to initialize first row OR first column to 1",
          why: "Both boundaries need base case initialization - missing either breaks the recurrence.",
        },
        {
          bug: "Swapped dp[i-1][j] and dp[i][j-1] (mixed up row/column)",
          why: "Must correctly add 'from above' and 'from left', not confuse the two directions.",
        },
      ],
      quiz: {
        question: "Why does the first row have exactly 1 path to each cell?",
        options: ["Arbitrary", "Only one way to reach any first-row cell: move right repeatedly (can't move up)", "Random coincidence", "Not actually true"],
        answer: 1,
      },
      pausePrompt: "Trace through m=2, n=2 by hand. What's the answer?",
    },
  ],
  visualSummary: "Brute: naive recursion O(2^(m+n)). Optimal: grid DP O(m×n), optimizable to O(n) space.",
  fixTheCode: {
    brokenCode: `int uniquePaths(int m, int n) {
    int[][] dp = new int[m][n];

    for (int i = 0; i < m; i++) dp[i][0] = 1;
    // BUG: forgot to initialize first row!

    for (int i = 1; i < m; i++) {
        for (int j = 1; j < n; j++) {
            dp[i][j] = dp[i - 1][j] + dp[i][j - 1];
        }
    }

    return dp[m - 1][n - 1];
}`,
    bugs: [
      "Doesn't initialize dp[0][j] for the first row.",
      "First row cells default to 0, causing all subsequent calculations to be wrong.",
    ],
    fixedCode: `int uniquePaths(int m, int n) {
    int[][] dp = new int[m][n];

    for (int i = 0; i < m; i++) dp[i][0] = 1;
    for (int j = 0; j < n; j++) dp[0][j] = 1;  // FIX: initialize first row too

    for (int i = 1; i < m; i++) {
        for (int j = 1; j < n; j++) {
            dp[i][j] = dp[i - 1][j] + dp[i][j - 1];
        }
    }

    return dp[m - 1][n - 1];
}`,
    debugSteps: [
      "Broken: for m=3,n=3, returns 0 or drastically undercounts due to uninitialized first row",
      "Fixed: correctly initializes both boundary conditions, producing accurate path count",
    ],
  },
  timedMinutes: 15,
  timedPrompt: "Code the grid DP solution in 15 minutes.",
  masteryQuiz: [
    {
      category: "concept",
      question: "How many paths to any cell in the first row or column?",
      options: ["0", "Exactly 1", "Varies by position", "Always equal to m×n"],
      answer: 1,
    },
    {
      category: "optimization",
      question: "How can space be optimized from O(m×n) to O(n)?",
      options: ["Not possible", "Each row only depends on the previous row, so keep just one row updated in place", "Use recursion instead", "Not applicable here"],
      answer: 1,
    },
  ],
  takeaways: [
    "dp[i][j] = dp[i-1][j] + dp[i][j-1] (paths from above + paths from left).",
    "First row and first column each have exactly 1 path (straight lines).",
    "Can optimize space to O(n) since each row only needs the previous row.",
  ],
  relatedPatterns: [
    "Longest Common Subsequence (similar 2D grid DP structure)",
    "Minimum Path Sum (similar grid traversal DP)",
  ],
};
