import type { GrindProblemContent } from "../types";

export const setMatrixZeroesGrind: GrindProblemContent = {
  slug: "set-matrix-zeroes",
  pattern: "Matrix",
  dataStructures: ["2D Array", "In-place Marking"],
  depth: "full",
  realWorldAnalogy: "If any cell in a spreadsheet contains an error (0), that entire row AND column should be wiped clean. But you must do this WITHOUT extra memory to track which rows/columns need wiping - clever trick: use the matrix's own FIRST row and column as your 'marker' storage.",
  analogy: "Given an m×n matrix, if an element is 0, set its entire row and column to 0. Do this in-place with O(1) extra space (beyond simple variables).",
  intuition: "Use the matrix's FIRST ROW and FIRST COLUMN as marker storage (instead of separate arrays). Mark matrix[i][0]=0 and matrix[0][j]=0 if matrix[i][j]==0. Use separate flags for whether the first row/column ITSELF needs zeroing (to avoid conflating markers with actual zeros).",
  whyTricky: ["Using first row/column as both DATA and MARKERS creates ambiguity - must track first row/column's own zero-status SEPARATELY with dedicated boolean flags.", "Must process markers AFTER fully scanning the matrix (order matters to avoid premature zeroing affecting subsequent marker detection)."],
  hiddenClues: ["firstRowZero, firstColZero booleans track if row 0 / column 0 originally contained a zero.", "For i>0,j>0: if matrix[i][j]==0, mark matrix[i][0]=0 and matrix[0][j]=0.", "Apply zeros based on markers (working backwards from bottom-right to avoid corrupting markers early).", "Finally handle first row/column using the separate boolean flags."],
  constraints: ["1 ≤ rows, cols ≤ 200"],
  examples: [
    {
      input: "matrix = [[1,1,1],[1,0,1],[1,1,1]]",
      output: "[[1,0,1],[0,0,0],[1,0,1]]",
      explanation: "The 0 at (1,1) zeroes out row 1 and column 1 entirely.",
    },
  ],
  edgeCases: ["Zero in first row or column → need separate flags to handle correctly", "No zeros at all → matrix unchanged"],
  interviewerFocus: ["Why need separate flags for first row/column?", "Why process in a specific order (backwards)?"],
  whyBruteFirst: "Brute: use separate sets/arrays to track which rows/columns need zeroing = O(m+n) extra space. Optimal: use matrix's own first row/column as markers = O(1) extra space.",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — Separate Tracking Sets",
      intuition: "Use two separate boolean arrays (or sets) to track which rows and columns contain a zero, then apply zeros in a second pass.",
      whyBeginners: "Keep two 'to-do lists': one for rows that need zeroing, one for columns. Scan once to fill these lists, then scan again to apply.",
      theory: "O(rows×cols) time, O(rows+cols) extra space.",
      logicSteps: ["Scan matrix, record rows/cols containing zero in separate boolean arrays", "Second pass: zero out any cell whose row or column was marked"],
      code: `void setZeroes(int[][] matrix) {
    int rows = matrix.length, cols = matrix[0].length;
    boolean[] zeroRows = new boolean[rows];
    boolean[] zeroCols = new boolean[cols];

    for (int i = 0; i < rows; i++) {
        for (int j = 0; j < cols; j++) {
            if (matrix[i][j] == 0) {
                zeroRows[i] = true;
                zeroCols[j] = true;
            }
        }
    }

    for (int i = 0; i < rows; i++) {
        for (int j = 0; j < cols; j++) {
            if (zeroRows[i] || zeroCols[j]) {
                matrix[i][j] = 0;
            }
        }
    }
}`,
      codeAnnotations: [],
      dryRun: [],
      timeComplexity: "O(rows × cols)",
      timeWhy: "Two full passes through the matrix.",
      spaceComplexity: "O(rows + cols)",
      spaceWhy: "Two boolean arrays for tracking.",
      weaknesses: ["Uses extra space proportional to matrix dimensions - not truly O(1)."],
      mistakes: [],
      quiz: {
        question: "Can we avoid the extra boolean arrays entirely?",
        options: ["No", "Yes, use the matrix's own first row/column as markers", "Maybe", "Unlikely"],
        answer: 1,
      },
    },
    {
      level: "optimal",
      title: "Optimal — Use First Row/Column as Markers",
      intuition: "Instead of separate arrays, use the matrix's OWN first row and column to mark which rows/columns need zeroing. Track the first row/column's own zero-status separately with two boolean flags.",
      whyBeginners: "Why waste extra memory on a separate to-do list when the matrix itself has a 'margin' (first row and column) you can scribble notes on? Just remember separately whether that margin ITSELF started with any zeros.",
      theory: "O(rows×cols) time, O(1) extra space (just two boolean flags).",
      logicSteps: [
        "Check if first row/column originally contains a zero (store in firstRowZero, firstColZero)",
        "For i>0,j>0: if matrix[i][j]==0, mark matrix[i][0]=0 and matrix[0][j]=0",
        "Using these markers, zero out cells for i>0,j>0 based on matrix[i][0] or matrix[0][j] being 0",
        "Finally, zero first row/column if their respective flags were true",
      ],
      code: `void setZeroes(int[][] matrix) {
    int rows = matrix.length, cols = matrix[0].length;
    boolean firstRowZero = false, firstColZero = false;

    for (int j = 0; j < cols; j++) {
        if (matrix[0][j] == 0) firstRowZero = true;
    }
    for (int i = 0; i < rows; i++) {
        if (matrix[i][0] == 0) firstColZero = true;
    }

    // Use first row/col as markers
    for (int i = 1; i < rows; i++) {
        for (int j = 1; j < cols; j++) {
            if (matrix[i][j] == 0) {
                matrix[i][0] = 0;
                matrix[0][j] = 0;
            }
        }
    }

    // Apply zeros based on markers
    for (int i = 1; i < rows; i++) {
        for (int j = 1; j < cols; j++) {
            if (matrix[i][0] == 0 || matrix[0][j] == 0) {
                matrix[i][j] = 0;
            }
        }
    }

    // Handle first row/column separately
    if (firstRowZero) {
        for (int j = 0; j < cols; j++) matrix[0][j] = 0;
    }
    if (firstColZero) {
        for (int i = 0; i < rows; i++) matrix[i][0] = 0;
    }
}`,
      codeAnnotations: [
        {
          line: "boolean firstRowZero = false, firstColZero = false",
          why: "Track first row/column's ORIGINAL zero-status separately, since we're about to reuse them as markers.",
        },
        {
          line: "matrix[i][0] = 0; matrix[0][j] = 0;",
          why: "Use the matrix's own margins as marker storage instead of separate arrays.",
        },
        {
          line: "if (firstRowZero) { ... } if (firstColZero) { ... }",
          why: "Handle first row/column LAST, using the separately-tracked flags (avoids confusion with marker usage).",
        },
      ],
      dryRun: [
        {
          label: "matrix = [[1,1,1],[1,0,1],[1,1,1]]",
          lines: [
            "firstRowZero: check row0=[1,1,1], no zero, firstRowZero=false",
            "firstColZero: check col0=[1,1,1], no zero, firstColZero=false",
            "",
            "Mark phase: matrix[1][1]=0 found → matrix[1][0]=0, matrix[0][1]=0",
            "Matrix now: [[1,0,1],[0,0,1],[1,1,1]]",
            "",
            "Apply phase: for i=1,j=1: matrix[1][0]=0 or matrix[0][1]=0? YES → matrix[1][1]=0 (already was)",
            "  for i=1,j=2: matrix[1][0]=0? YES → matrix[1][2]=0",
            "  for i=2,j=1: matrix[0][1]=0? YES → matrix[2][1]=0",
            "  for i=2,j=2: neither marker set → stays 1",
            "",
            "firstRowZero=false, firstColZero=false, no additional changes",
            "",
            "Final: [[1,0,1],[0,0,0],[1,0,1]] ✓",
          ],
        },
      ],
      timeComplexity: "O(rows × cols)",
      timeWhy: "Three passes through the matrix (mark, apply, handle first row/col), still linear overall.",
      spaceComplexity: "O(1)",
      spaceWhy: "Only two boolean flags - reuses the matrix itself for marker storage.",
      weaknesses: ["Conceptually more complex than the separate-arrays approach."],
      mistakes: [
        {
          bug: "Forgot to save firstRowZero/firstColZero BEFORE using first row/col as markers",
          why: "Would lose track of whether the first row/column ORIGINALLY had zeros, since we're about to overwrite them with marker values.",
        },
        {
          bug: "Processed first row/column zeroing BEFORE the marker-based main zeroing",
          why: "Could prematurely zero out marker cells needed for correctly processing the rest of the matrix.",
        },
      ],
      quiz: {
        question: "Why must we save firstRowZero/firstColZero BEFORE using row0/col0 as markers?",
        options: ["Not necessary", "We're about to overwrite matrix[0][j] and matrix[i][0] with marker values, losing original zero information", "Performance only", "Random precaution"],
        answer: 1,
      },
      pausePrompt: "Trace a matrix where the first row itself contains an original zero - verify correct handling.",
    },
  ],
  visualSummary: "Brute: separate tracking arrays O(rows+cols) space. Optimal: use first row/col as markers O(1) space.",
  fixTheCode: {
    brokenCode: `void setZeroes(int[][] matrix) {
    int rows = matrix.length, cols = matrix[0].length;

    // BUG: doesn't save first row/col zero status before overwriting!
    for (int i = 1; i < rows; i++) {
        for (int j = 1; j < cols; j++) {
            if (matrix[i][j] == 0) {
                matrix[i][0] = 0;
                matrix[0][j] = 0;
            }
        }
    }

    for (int i = 1; i < rows; i++) {
        for (int j = 1; j < cols; j++) {
            if (matrix[i][0] == 0 || matrix[0][j] == 0) {
                matrix[i][j] = 0;
            }
        }
    }

    // Missing proper firstRowZero/firstColZero handling
}`,
    bugs: [
      "Never checks/saves whether first row or column ORIGINALLY contained zeros.",
      "First row/column never get zeroed even if they should be, since there's no tracking of their original state.",
    ],
    fixedCode: `void setZeroes(int[][] matrix) {
    int rows = matrix.length, cols = matrix[0].length;
    boolean firstRowZero = false, firstColZero = false;  // FIX: track original state

    for (int j = 0; j < cols; j++) if (matrix[0][j] == 0) firstRowZero = true;
    for (int i = 0; i < rows; i++) if (matrix[i][0] == 0) firstColZero = true;

    for (int i = 1; i < rows; i++) {
        for (int j = 1; j < cols; j++) {
            if (matrix[i][j] == 0) {
                matrix[i][0] = 0;
                matrix[0][j] = 0;
            }
        }
    }

    for (int i = 1; i < rows; i++) {
        for (int j = 1; j < cols; j++) {
            if (matrix[i][0] == 0 || matrix[0][j] == 0) {
                matrix[i][j] = 0;
            }
        }
    }

    if (firstRowZero) for (int j = 0; j < cols; j++) matrix[0][j] = 0;  // FIX
    if (firstColZero) for (int i = 0; i < rows; i++) matrix[i][0] = 0;  // FIX
}`,
    debugSteps: [
      "Broken: matrix with a zero in the first row/column doesn't correctly zero that entire row/column",
      "Fixed: correctly tracks and applies first row/column zeroing using saved flags",
    ],
  },
  timedMinutes: 30,
  timedPrompt: "Code the O(1) space solution using first row/column as markers in 30 minutes.",
  masteryQuiz: [
    {
      category: "concept",
      question: "Why use the matrix's own first row/column as markers?",
      options: ["Arbitrary choice", "Avoids needing separate O(rows+cols) space for tracking arrays", "Faster performance only", "Required by problem"],
      answer: 1,
    },
    {
      category: "technique",
      question: "Why need separate firstRowZero/firstColZero flags?",
      options: ["Not necessary", "We're overwriting row0/col0 as markers, so must remember their ORIGINAL zero-status separately", "Performance only", "Random requirement"],
      answer: 1,
    },
  ],
  takeaways: [
    "Use matrix's own first row/column as O(1)-space marker storage.",
    "Save first row/column's ORIGINAL zero status in separate flags before overwriting.",
    "Process order matters: mark, apply to rest of matrix, THEN handle first row/column.",
  ],
  relatedPatterns: [
    "Rotate Image (similar in-place matrix manipulation)",
  ],
};
