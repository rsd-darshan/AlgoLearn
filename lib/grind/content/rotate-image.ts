import type { GrindProblemContent } from "../types";

export const rotateImageGrind: GrindProblemContent = {
  slug: "rotate-image",
  pattern: "Matrix",
  dataStructures: ["2D Array", "Matrix Manipulation"],
  depth: "full",
  realWorldAnalogy: "Physically rotating a square photograph 90 degrees clockwise, but you must do it 'in place' without a second photo to copy onto - like flipping a puzzle piece using only the same tray. The trick: rotation = transpose (flip along diagonal) + reverse each row.",
  analogy: "Given an n×n matrix, rotate it 90 degrees clockwise IN PLACE (no extra matrix allowed).",
  intuition: "Rotating 90° clockwise = Transpose (swap matrix[i][j] with matrix[j][i]) + Reverse each row. This two-step combination achieves the rotation using only O(1) extra space.",
  whyTricky: ["The transpose+reverse trick isn't immediately obvious - must understand WHY this combination equals a 90° rotation.", "In-place transpose requires careful swapping to avoid overwriting values before they're used."],
  hiddenClues: ["Transpose: for i<j, swap matrix[i][j] and matrix[j][i] (only upper triangle needed to avoid double-swapping).", "Reverse each row after transposing."],
  constraints: ["1 ≤ n ≤ 20"],
  examples: [
    {
      input: "matrix = [[1,2,3],[4,5,6],[7,8,9]]",
      output: "[[7,4,1],[8,5,2],[9,6,3]]",
      explanation: "Rotated 90 degrees clockwise.",
    },
  ],
  edgeCases: ["1x1 matrix → unchanged", "2x2 matrix → simple rotation"],
  interviewerFocus: ["Why does transpose + reverse rows equal 90° rotation?", "How achieve this with O(1) extra space?"],
  whyBruteFirst: "Brute: create a new matrix, compute rotated positions directly = O(n²) time, O(n²) space. Optimal: transpose + reverse in place = O(n²) time, O(1) space.",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — New Matrix with Direct Mapping",
      intuition: "Create a new matrix. For each cell, calculate where it maps to after rotation directly: new[j][n-1-i] = old[i][j].",
      whyBeginners: "Figure out the mathematical formula for where each cell moves to, and build a brand new matrix with cells in their rotated positions.",
      theory: "O(n²) time, O(n²) extra space for the new matrix.",
      logicSteps: ["Create new matrix of same size", "For each cell (i,j): new[j][n-1-i] = old[i][j]", "Copy new matrix back to original (if in-place required)"],
      code: `void rotate(int[][] matrix) {
    int n = matrix.length;
    int[][] rotated = new int[n][n];

    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) {
            rotated[j][n - 1 - i] = matrix[i][j];
        }
    }

    // Copy back (if truly in-place required)
    for (int i = 0; i < n; i++) {
        System.arraycopy(rotated[i], 0, matrix[i], 0, n);
    }
}`,
      codeAnnotations: [
        {
          line: "rotated[j][n - 1 - i] = matrix[i][j]",
          why: "Direct formula for 90° clockwise rotation: row i becomes column (n-1-i).",
        },
      ],
      dryRun: [],
      timeComplexity: "O(n²)",
      timeWhy: "Visit every cell once.",
      spaceComplexity: "O(n²)",
      spaceWhy: "Extra matrix for the rotated result.",
      weaknesses: ["Uses O(n²) extra space - doesn't satisfy strict in-place requirement."],
      mistakes: [],
      quiz: {
        question: "Can we achieve this with O(1) extra space?",
        options: ["No", "Yes, using transpose + reverse rows technique", "Maybe", "Unlikely"],
        answer: 1,
      },
    },
    {
      level: "optimal",
      title: "Optimal — Transpose + Reverse Rows",
      intuition: "Two-step in-place transformation: (1) Transpose the matrix (swap matrix[i][j] with matrix[j][i]), (2) Reverse each row. This combination produces exactly a 90° clockwise rotation.",
      whyBeginners: "First, flip the matrix along its main diagonal (like folding a paper along the diagonal crease) - this is the transpose. THEN, flip each row left-to-right. Together, these two simple flips achieve a full 90-degree rotation.",
      theory: "O(n²) time, O(1) extra space.",
      logicSteps: [
        "Transpose: for i from 0 to n-1, for j from i+1 to n-1: swap matrix[i][j] and matrix[j][i]",
        "Reverse each row: for each row, reverse its elements",
      ],
      code: `void rotate(int[][] matrix) {
    int n = matrix.length;

    // Step 1: Transpose (swap across diagonal)
    for (int i = 0; i < n; i++) {
        for (int j = i + 1; j < n; j++) {
            int temp = matrix[i][j];
            matrix[i][j] = matrix[j][i];
            matrix[j][i] = temp;
        }
    }

    // Step 2: Reverse each row
    for (int i = 0; i < n; i++) {
        int left = 0, right = n - 1;
        while (left < right) {
            int temp = matrix[i][left];
            matrix[i][left] = matrix[i][right];
            matrix[i][right] = temp;
            left++;
            right--;
        }
    }
}`,
      codeAnnotations: [
        {
          line: "for (int j = i + 1; j < n; j++)",
          why: "Only process upper triangle (j>i) to avoid swapping the same pair twice.",
        },
        {
          line: "swap matrix[i][j] and matrix[j][i]",
          why: "Transpose: flip across the main diagonal.",
        },
        {
          line: "while (left < right) { swap... }",
          why: "Reverse each row using two-pointer technique after transposing.",
        },
      ],
      dryRun: [
        {
          label: "matrix = [[1,2,3],[4,5,6],[7,8,9]]",
          lines: [
            "Transpose: swap (0,1)<->(1,0): 2<->4. swap(0,2)<->(2,0): 3<->7. swap(1,2)<->(2,1): 6<->8",
            "After transpose: [[1,4,7],[2,5,8],[3,6,9]]",
            "",
            "Reverse each row:",
            "Row0: [1,4,7] -> [7,4,1]",
            "Row1: [2,5,8] -> [8,5,2]",
            "Row2: [3,6,9] -> [9,6,3]",
            "",
            "Final: [[7,4,1],[8,5,2],[9,6,3]] ✓",
          ],
        },
      ],
      timeComplexity: "O(n²)",
      timeWhy: "Transpose visits each cell once (upper triangle), reverse visits each cell once.",
      spaceComplexity: "O(1)",
      spaceWhy: "All swaps done in-place, no extra matrix needed.",
      weaknesses: ["Requires understanding WHY transpose+reverse equals rotation - not immediately intuitive."],
      mistakes: [
        {
          bug: "Transposed the FULL matrix (including j<=i) instead of just upper triangle",
          why: "Would swap each pair TWICE, effectively undoing the transpose (back to original).",
        },
        {
          bug: "Reversed columns instead of rows (or vice versa)",
          why: "Must reverse ROWS after transposing to achieve clockwise rotation; reversing columns would give counter-clockwise.",
        },
      ],
      quiz: {
        question: "Why only transpose the upper triangle (j>i)?",
        options: ["Arbitrary", "Processing full matrix would swap each pair twice, undoing the transpose", "Performance only", "Doesn't matter"],
        answer: 1,
      },
      pausePrompt: "Trace rotating a 2x2 matrix [[1,2],[3,4]] using transpose+reverse.",
    },
  ],
  visualSummary: "Brute: new matrix with direct mapping O(n²) space. Optimal: transpose+reverse rows O(1) space.",
  fixTheCode: {
    brokenCode: `void rotate(int[][] matrix) {
    int n = matrix.length;

    // BUG: processes full matrix, double-swapping!
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) {  // Should start from i+1!
            int temp = matrix[i][j];
            matrix[i][j] = matrix[j][i];
            matrix[j][i] = temp;
        }
    }

    for (int i = 0; i < n; i++) {
        int left = 0, right = n - 1;
        while (left < right) {
            int temp = matrix[i][left];
            matrix[i][left] = matrix[i][right];
            matrix[i][right] = temp;
            left++; right--;
        }
    }
}`,
    bugs: [
      "Inner loop starts from j=0 instead of j=i+1.",
      "This swaps each pair (i,j) and (j,i) TWICE (once when processing (i,j), once when processing (j,i)), effectively undoing the transpose back to the original matrix.",
    ],
    fixedCode: `void rotate(int[][] matrix) {
    int n = matrix.length;

    for (int i = 0; i < n; i++) {
        for (int j = i + 1; j < n; j++) {  // FIX: start from i+1
            int temp = matrix[i][j];
            matrix[i][j] = matrix[j][i];
            matrix[j][i] = temp;
        }
    }

    for (int i = 0; i < n; i++) {
        int left = 0, right = n - 1;
        while (left < right) {
            int temp = matrix[i][left];
            matrix[i][left] = matrix[i][right];
            matrix[i][right] = temp;
            left++; right--;
        }
    }
}`,
    debugSteps: [
      "Broken: matrix ends up unchanged (or incorrectly transformed) due to double-swapping undoing the transpose",
      "Fixed: correctly transposes only the upper triangle, achieving proper rotation after row reversal",
    ],
  },
  timedMinutes: 20,
  timedPrompt: "Code the transpose+reverse rotation in 20 minutes.",
  masteryQuiz: [
    {
      category: "concept",
      question: "90° clockwise rotation equals which two operations combined?",
      options: ["Reverse rows then reverse columns", "Transpose then reverse each row", "Reverse each row then transpose", "Just transpose alone"],
      answer: 1,
    },
    {
      category: "technique",
      question: "Why only process upper triangle when transposing?",
      options: ["Not necessary", "Avoids double-swapping the same pair, which would undo the transpose", "Performance trick", "Random optimization"],
      answer: 1,
    },
  ],
  takeaways: [
    "90° clockwise rotation = Transpose + Reverse each row.",
    "Transpose only the upper triangle (j>i) to avoid double-swapping.",
    "O(n²) time, O(1) extra space - truly in-place.",
  ],
  relatedPatterns: [
    "Spiral Matrix (different matrix traversal pattern)",
    "Set Matrix Zeroes (similar in-place matrix manipulation)",
  ],
};
