import type { GrindProblemContent } from "../types";

export const surroundedRegionsGrind: GrindProblemContent = {
  slug: "surrounded-regions",
  pattern: "DFS/BFS",
  dataStructures: ["Grid", "DFS", "BFS"],
  depth: "full",
  realWorldAnalogy: "Capturing territory in a board game where any region of 'O' completely surrounded by 'X' gets captured (flipped to 'X') - but regions touching the BORDER can never be captured, since they have an 'escape route'. Instead of checking each region's surroundedness directly, mark all border-CONNECTED regions as SAFE first, then flip everything else.",
  analogy: "Given a board of 'X' and 'O', capture all regions of 'O' that are completely surrounded by 'X' (flip them to 'X'). Regions touching the border are never captured.",
  intuition: "REVERSE thinking: instead of checking if each 'O' region is surrounded, first find all 'O's connected to the BORDER (these can NEVER be captured) and mark them safe. Everything else gets flipped.",
  whyTricky: ["Checking 'is this region surrounded' directly requires knowing about ALL its border connections - complex. Reverse thinking (mark border-safe first) is much cleaner.", "Border-connected 'O's form the 'safe' set; everything else is capturable."],
  hiddenClues: ["DFS/BFS from every border cell that's 'O', marking connected 'O's as safe (e.g., temporarily change to a sentinel like 'S').", "After marking all safe regions: any remaining 'O' gets flipped to 'X'; any 'S' gets restored to 'O'."],
  constraints: ["1 ≤ rows, cols ≤ 200"],
  examples: [
    {
      input: 'board = [["X","X","X","X"],["X","O","O","X"],["X","X","O","X"],["X","O","X","X"]]',
      output: 'The middle O region gets captured (flipped to X), but the border-touching bottom O stays.',
      explanation: "Only fully enclosed regions get captured.",
    },
  ],
  edgeCases: ["All 'O' touching border → nothing captured", "Single enclosed 'O' → captured"],
  interviewerFocus: ["Why mark border-connected regions SAFE instead of checking surrounded regions directly?", "Why start from border cells specifically?"],
  whyBruteFirst: "Brute: for each 'O' region, check if ANY cell touches the border = O((rows×cols)²) worst case checking. Optimal: mark border-safe regions first = O(rows×cols).",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — Check Each Region's Border Connectivity",
      intuition: "For every 'O' region found, check via DFS/BFS if ANY cell in that region touches the border. If not, flip the entire region.",
      whyBeginners: "Find each connected group of O's, then separately check if it touches the edge.",
      theory: "O((rows×cols)²) worst case: many regions, each requiring a full scan to verify border-touching.",
      logicSteps: ["For each unvisited 'O', find its full connected region", "Check if any cell in that region is on the border", "If not, flip entire region to 'X'"],
      code: `// Conceptual - checking each region's border-touching status separately
void solve(char[][] board) {
    // For each region, DFS to collect all cells,
    // separately check if any cell has row=0, row=rows-1, col=0, or col=cols-1
    // If none do, flip the whole collected region
    // This requires re-scanning each region's cells, less efficient than reverse approach
}`,
      codeAnnotations: [],
      dryRun: [],
      timeComplexity: "O((rows×cols)²) worst case",
      timeWhy: "Each region potentially requires re-checking against all border cells.",
      spaceComplexity: "O(rows×cols)",
      spaceWhy: "Storing region cells.",
      weaknesses: ["Redundant checking - reverse approach is much cleaner."],
      mistakes: [],
      quiz: {
        question: "Is there a more direct way to identify safe regions?",
        options: ["No", "Yes, start DFS FROM the border cells directly", "Maybe", "Unlikely"],
        answer: 1,
      },
    },
    {
      level: "optimal",
      title: "Optimal — Mark Border-Connected as Safe First",
      intuition: "DFS/BFS from every border 'O' cell, marking all connected 'O's as safe (temporarily, e.g., 'S'). Afterward, flip all REMAINING 'O's to 'X' (they're enclosed), and restore 'S' back to 'O'.",
      whyBeginners: "Start AT the borders and 'flood' outward marking everyone connected as 'safe from capture'. Whatever's left unmarked after that must be fully enclosed - capture it.",
      theory: "O(rows × cols): single pass marking safe regions, plus one more pass to flip/restore.",
      logicSteps: [
        "For every border cell that's 'O': DFS/BFS marking all connected 'O's as safe (change to 'S')",
        "Scan entire board: any remaining 'O' (never marked safe) gets flipped to 'X'",
        "Any 'S' (marked safe) gets restored back to 'O'",
      ],
      code: `void solve(char[][] board) {
    int rows = board.length, cols = board[0].length;

    // Step 1: Mark all border-connected O's as safe
    for (int r = 0; r < rows; r++) {
        markSafe(board, r, 0);
        markSafe(board, r, cols - 1);
    }
    for (int c = 0; c < cols; c++) {
        markSafe(board, 0, c);
        markSafe(board, rows - 1, c);
    }

    // Step 2: Flip remaining O's, restore S's
    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            if (board[r][c] == 'O') board[r][c] = 'X';       // Enclosed, capture
            else if (board[r][c] == 'S') board[r][c] = 'O';  // Safe, restore
        }
    }
}

private void markSafe(char[][] board, int r, int c) {
    int rows = board.length, cols = board[0].length;
    if (r < 0 || r >= rows || c < 0 || c >= cols || board[r][c] != 'O') return;

    board[r][c] = 'S';  // Mark safe

    markSafe(board, r + 1, c);
    markSafe(board, r - 1, c);
    markSafe(board, r, c + 1);
    markSafe(board, r, c - 1);
}`,
      codeAnnotations: [
        {
          line: "for (int r = 0; r < rows; r++) { markSafe(board, r, 0); markSafe(board, r, cols - 1); }",
          why: "Start DFS from EVERY left-column and right-column cell (part of the border).",
        },
        {
          line: "board[r][c] = 'S'",
          why: "Temporary marker distinguishing 'safe' O's from potentially-capturable O's.",
        },
        {
          line: "if (board[r][c] == 'O') board[r][c] = 'X'",
          why: "Any 'O' remaining (never reached from border) is fully enclosed - capture it.",
        },
      ],
      dryRun: [
        {
          label: 'Board with middle-enclosed O and border-touching O',
          lines: [
            "Step 1: DFS from all border cells that are 'O'",
            "  Border-touching O region gets marked 'S' entirely",
            "  Enclosed O region in the middle is NEVER reached (not connected to border)",
            "",
            "Step 2: Scan and finalize",
            "  Enclosed O's (still 'O', never marked) → flip to 'X' (captured)",
            "  Border-connected O's (marked 'S') → restore to 'O' (safe)",
          ],
        },
      ],
      timeComplexity: "O(rows × cols)",
      timeWhy: "Border DFS visits each connected cell once; final scan is O(rows×cols).",
      spaceComplexity: "O(rows × cols)",
      spaceWhy: "Recursion stack in worst case (large connected region).",
      weaknesses: [],
      mistakes: [
        {
          bug: "Started DFS from ALL 'O' cells instead of just border cells",
          why: "Would incorrectly mark ALL O's as safe, capturing nothing (defeats the whole purpose).",
        },
        {
          bug: "Forgot to restore 'S' back to 'O' in the final pass",
          why: "Board would remain corrupted with sentinel values instead of the expected 'X'/'O' output.",
        },
      ],
      quiz: {
        question: "Why start DFS only from BORDER cells, not all 'O' cells?",
        options: ["Arbitrary", "Only border-connected regions are safe from capture; starting everywhere would incorrectly mark everything safe", "Performance only", "Doesn't matter"],
        answer: 1,
      },
      pausePrompt: "Trace a board where an O region touches only ONE border corner - verify it's correctly marked safe.",
    },
  ],
  visualSummary: "Brute: check each region's border-touching O((rows×cols)²). Optimal: mark border-connected safe first O(rows×cols).",
  fixTheCode: {
    brokenCode: `void solve(char[][] board) {
    int rows = board.length, cols = board[0].length;

    // BUG: marks safe from EVERY O cell, not just border!
    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            if (board[r][c] == 'O') {
                markSafe(board, r, c);
            }
        }
    }

    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            if (board[r][c] == 'S') board[r][c] = 'O';
        }
    }
}`,
    bugs: [
      "Starts markSafe from EVERY 'O' cell in the entire board, not just border cells.",
      "This marks ALL O's as safe, so nothing ever gets captured - completely defeats the algorithm's purpose.",
    ],
    fixedCode: `void solve(char[][] board) {
    int rows = board.length, cols = board[0].length;

    // FIX: only start from border cells
    for (int r = 0; r < rows; r++) {
        markSafe(board, r, 0);
        markSafe(board, r, cols - 1);
    }
    for (int c = 0; c < cols; c++) {
        markSafe(board, 0, c);
        markSafe(board, rows - 1, c);
    }

    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            if (board[r][c] == 'O') board[r][c] = 'X';
            else if (board[r][c] == 'S') board[r][c] = 'O';
        }
    }
}`,
    debugSteps: [
      "Broken: no regions ever get captured, since everything is marked 'safe'",
      "Fixed: only border-connected regions are safe, correctly capturing enclosed regions",
    ],
  },
  timedMinutes: 25,
  timedPrompt: "Code Surrounded Regions with border-first marking in 25 minutes.",
  masteryQuiz: [
    {
      category: "concept",
      question: "Which regions can NEVER be captured?",
      options: ["Small regions", "Regions connected to the border", "Regions in corners", "All regions eventually get captured"],
      answer: 1,
    },
    {
      category: "technique",
      question: "Why use a temporary marker 'S' instead of directly modifying?",
      options: ["Not necessary", "Distinguishes 'confirmed safe' cells from cells still needing evaluation, preventing premature capture", "Style only", "Required by Java"],
      answer: 1,
    },
  ],
  takeaways: [
    "Reverse thinking: mark border-connected regions SAFE first, capture everything else.",
    "Start DFS/BFS ONLY from border cells, not all 'O' cells.",
    "Use temporary marker to distinguish safe vs capturable regions during processing.",
  ],
  relatedPatterns: [
    "Number of Islands (similar grid DFS technique)",
    "Pacific Atlantic Water Flow (similar border-first reverse thinking)",
  ],
};
