import type { GrindProblemContent } from "../types";

export const nQueensGrind: GrindProblemContent = {
  slug: "n-queens",
  pattern: "Backtracking",
  dataStructures: ["Backtracking", "HashSet", "2D Grid"],
  depth: "full",
  realWorldAnalogy: "Placing n chess queens on an n×n board so none attack each other - no two queens share a row, column, or diagonal. Place queens row by row; for each row, try each column, but only if it doesn't conflict with previously placed queens.",
  analogy: "Place n queens on an n×n chessboard so that no two queens attack each other (same row, column, or diagonal). Return all distinct solutions.",
  intuition: "Place one queen per row (guarantees no row conflicts automatically). For each row, try each column; check column and both diagonals for conflicts using HashSets for O(1) lookup.",
  whyTricky: ["Must check THREE constraints: column, and BOTH diagonals (not just one).", "Diagonal identification: for '/' diagonal use (row+col), for '\\' diagonal use (row-col) - these are constant along each diagonal."],
  hiddenClues: ["Process row by row - automatically avoids row conflicts.", "Track used columns, and used (row+col) and (row-col) diagonal identifiers in HashSets.", "Backtrack: remove from all three sets after exploring."],
  constraints: ["1 ≤ n ≤ 9"],
  examples: [
    {
      input: "n = 4",
      output: '[[".Q..","...Q","Q...","..Q."],["..Q.","Q...","...Q",".Q.."]]',
      explanation: "2 distinct solutions for 4-queens problem.",
    },
  ],
  edgeCases: ["n=1 → trivial single solution", "n=2 or n=3 → no solutions exist"],
  interviewerFocus: ["Why use (row+col) and (row-col) for diagonals?", "Why process row by row?"],
  whyBruteFirst: "Backtracking with constraint-set tracking IS the natural, optimal approach for this classic constraint-satisfaction problem.",
  approaches: [
    {
      level: "optimal",
      title: "Optimal — Backtracking with Column/Diagonal Sets",
      intuition: "Place queens row by row. For each row, try each column. Use HashSets to track occupied columns and diagonals for O(1) conflict checking.",
      whyBeginners: "Since each row gets exactly one queen, just decide WHICH column in each row. Before placing, quickly check: is this column taken? Is either diagonal through this cell taken?",
      theory: "O(n!) worst case exploration, heavily pruned by constraint checking.",
      logicSteps: [
        "Track: usedCols, usedDiag1 (row+col), usedDiag2 (row-col) as HashSets",
        "Backtrack(row): if row==n, save current board configuration to result",
        "For each col in 0..n-1: if col/diag1/diag2 not used, place queen, mark all three sets, recurse to row+1, then unmark (backtrack)",
      ],
      code: `List<List<String>> solveNQueens(int n) {
    List<List<String>> result = new ArrayList<>();
    Set<Integer> usedCols = new HashSet<>();
    Set<Integer> usedDiag1 = new HashSet<>();  // row + col
    Set<Integer> usedDiag2 = new HashSet<>();  // row - col
    int[] queens = new int[n];  // queens[row] = col

    backtrack(0, n, usedCols, usedDiag1, usedDiag2, queens, result);
    return result;
}

private void backtrack(int row, int n, Set<Integer> usedCols, Set<Integer> usedDiag1,
                        Set<Integer> usedDiag2, int[] queens, List<List<String>> result) {
    if (row == n) {
        result.add(buildBoard(queens, n));
        return;
    }

    for (int col = 0; col < n; col++) {
        int diag1 = row + col, diag2 = row - col;
        if (usedCols.contains(col) || usedDiag1.contains(diag1) || usedDiag2.contains(diag2)) {
            continue;  // Conflict, skip this column
        }

        // Place queen
        usedCols.add(col);
        usedDiag1.add(diag1);
        usedDiag2.add(diag2);
        queens[row] = col;

        backtrack(row + 1, n, usedCols, usedDiag1, usedDiag2, queens, result);

        // Backtrack
        usedCols.remove(col);
        usedDiag1.remove(diag1);
        usedDiag2.remove(diag2);
    }
}

private List<String> buildBoard(int[] queens, int n) {
    List<String> board = new ArrayList<>();
    for (int row = 0; row < n; row++) {
        StringBuilder sb = new StringBuilder();
        for (int col = 0; col < n; col++) {
            sb.append(col == queens[row] ? 'Q' : '.');
        }
        board.add(sb.toString());
    }
    return board;
}`,
      codeAnnotations: [
        {
          line: "int diag1 = row + col, diag2 = row - col",
          why: "For '/' diagonals, (row+col) is constant. For '\\' diagonals, (row-col) is constant. Perfect unique identifiers.",
        },
        {
          line: "if (usedCols.contains(col) || usedDiag1.contains(diag1) || usedDiag2.contains(diag2))",
          why: "Check ALL THREE constraints - column and both diagonal directions.",
        },
        {
          line: "usedCols.remove(col); usedDiag1.remove(diag1); usedDiag2.remove(diag2)",
          why: "Backtrack: free up this column/diagonals so other branches can use them.",
        },
      ],
      dryRun: [
        {
          label: "n = 4, placing queens row by row",
          lines: [
            "row=0: try col=0. No conflicts (all sets empty). Place: usedCols={0}, diag1={0}, diag2={0}",
            "  row=1: try col=0: usedCols has 0, conflict, skip",
            "         try col=1: diag2=1-1=0, usedDiag2 has 0! conflict, skip",
            "         try col=2: diag1=1+2=3, diag2=1-2=-1, no conflicts. Place: usedCols={0,2}",
            "           row=2: try col=0: conflict (col used)",
            "                  try col=1: diag1=2+1=3, usedDiag1 has 3! conflict",
            "                  try col=3: diag1=2+3=5, diag2=2-3=-1, usedDiag2 has -1! conflict",
            "                  No valid column at row=2 → backtrack",
            "         remove col=2 placement, try col=3 at row=1: diag1=4,diag2=-2, no conflict, place",
            "           ... continues exploring until valid full solution found",
            "Eventually finds: [1,3,0,2] and [2,0,3,1] as the two valid queen placements (by column per row)",
          ],
        },
      ],
      timeComplexity: "O(n!)",
      timeWhy: "Worst case explores permutation-like space, but pruned heavily by column/diagonal constraint checks.",
      spaceComplexity: "O(n)",
      spaceWhy: "HashSets and queens array all bounded by n; recursion depth also n.",
      weaknesses: ["Still exponential in worst case, though practical performance is good due to aggressive pruning."],
      mistakes: [
        {
          bug: "Only checked column conflicts, forgot diagonals",
          why: "Would allow queens to attack each other diagonally, producing invalid solutions.",
        },
        {
          bug: "Used wrong diagonal formula (e.g., row*col instead of row+col/row-col)",
          why: "row+col and row-col are the ONLY formulas that stay constant along actual chess diagonals.",
        },
        {
          bug: "Forgot to remove from HashSets when backtracking",
          why: "Would incorrectly carry conflicts from abandoned branches into future attempts.",
        },
      ],
      quiz: {
        question: "Why use (row+col) and (row-col) for diagonal tracking?",
        options: ["Arbitrary formulas", "These values are constant along each of the two diagonal directions on a chessboard", "Required by problem", "Just convention"],
        answer: 1,
      },
      pausePrompt: "Trace n=1 (trivial) then think through why n=2 and n=3 have NO solutions.",
    },
  ],
  visualSummary: "Backtracking with column + two diagonal HashSets: O(n!) worst case, heavily pruned.",
  fixTheCode: {
    brokenCode: `for (int col = 0; col < n; col++) {
    // BUG: only checks column, ignores diagonals!
    if (usedCols.contains(col)) {
        continue;
    }

    usedCols.add(col);
    queens[row] = col;
    backtrack(row + 1, n, usedCols, usedDiag1, usedDiag2, queens, result);
    usedCols.remove(col);
}`,
    bugs: [
      "Only checks usedCols, completely ignores diagonal conflicts.",
      "Would produce invalid solutions where queens attack each other diagonally.",
    ],
    fixedCode: `for (int col = 0; col < n; col++) {
    int diag1 = row + col, diag2 = row - col;
    // FIX: check ALL three constraints
    if (usedCols.contains(col) || usedDiag1.contains(diag1) || usedDiag2.contains(diag2)) {
        continue;
    }

    usedCols.add(col);
    usedDiag1.add(diag1);
    usedDiag2.add(diag2);
    queens[row] = col;
    backtrack(row + 1, n, usedCols, usedDiag1, usedDiag2, queens, result);
    usedCols.remove(col);
    usedDiag1.remove(diag1);
    usedDiag2.remove(diag2);
}`,
    debugSteps: [
      "Broken: for n=4, produces invalid boards with diagonally-attacking queens",
      "Fixed: correctly validates all three constraints, producing only valid non-attacking placements",
    ],
  },
  timedMinutes: 35,
  timedPrompt: "Code N-Queens with column/diagonal tracking in 35 minutes. Classic hard backtracking problem.",
  masteryQuiz: [
    {
      category: "concept",
      question: "Why place one queen per ROW specifically?",
      options: ["Arbitrary choice", "Guarantees no two queens share a row automatically, simplifying the problem", "Required by problem statement", "Faster only"],
      answer: 1,
    },
    {
      category: "technique",
      question: "What formula identifies a '\\' diagonal (top-left to bottom-right)?",
      options: ["row+col", "row-col", "row*col", "row/col"],
      answer: 1,
    },
    {
      category: "constraints",
      question: "How many constraints must be checked per placement?",
      options: ["1 (column only)", "2 (column and one diagonal)", "3 (column and both diagonals)", "4"],
      answer: 2,
    },
  ],
  takeaways: [
    "Place one queen per row - eliminates row-conflict checking entirely.",
    "Track column, and BOTH diagonal directions using (row+col) and (row-col) as HashSet keys.",
    "Classic backtracking: try, check three constraints, recurse, then undo (remove from sets).",
  ],
  relatedPatterns: [
    "Permutations (similar backtracking structure)",
    "Word Search (similar constraint-based DFS backtracking)",
  ],
};
