import type { GrindProblemContent } from "../types";

export const validSudokuGrind: GrindProblemContent = {
  slug: "valid-sudoku",
  pattern: "Hash Set",
  dataStructures: ["HashSet Array", "Multiple Tracking"],
  depth: "full",
  realWorldAnalogy:
    "You're a Sudoku validator. To check if a partially-filled board is valid, you check three rules: (1) each row has no duplicates, (2) each column has no duplicates, (3) each 3×3 box has no duplicates. You don't need to solve it—just verify it's not broken YET.",
  analogy:
    "Given a 9×9 Sudoku board, check if it's VALID (no rule violations). Don't solve it—just validate.",
  intuition:
    "For each cell with a digit, check: is this digit already in this row? This column? This 3×3 box? If yes to any, it's invalid.",
  whyTricky: [
    "You need to track three separate things: rows, columns, AND 3×3 boxes.",
    "How do you map a cell (row, col) to its 3×3 box? Formula: (row/3, col/3).",
    "Empty cells (represented as '.') should be skipped.",
  ],
  hiddenClues: [
    "Use 9 HashSets for rows, 9 for columns, 9 for 3×3 boxes = 27 total.",
    "Box index = (row/3) * 3 + (col/3) = integer division.",
    "Check when ADDING to a set: if already exists, invalid.",
  ],
  constraints: [
    "board.length == 9",
    "board[i].length == 9",
    "board[i][j] is a digit '1'-'9' or '.'",
  ],
  examples: [
    {
      input: `board = [
  ["5","3",".",".","7",".",".",".","."],
  ["6",".",".","1","9","5",".",".","."],
  [".","9","8",".",".",".",".","6","."],
  ["8",".",".",".","6",".",".",".","3"],
  ["4",".",".","8",".","3",".",".","1"],
  ["7",".",".",".","2",".",".",".","6"],
  [".","6",".",".",".",".","2","8","."],
  [".",".",".","4","1","9",".",".","5"],
  [".",".",".",".","8",".",".","7","9"]
]`,
      output: "true",
      explanation:
        "All rows, columns, and 3×3 boxes are valid (no repeating digits)",
    },
    {
      input: `board = [
  ["8","3",".",".","7",".",".",".","."],
  ["6",".",".","1","9","5",".",".","."],
  [".","9","8",".",".",".",".","6","."],
  ["8",".",".",".","6",".",".",".","3"],
  ["4",".",".","8",".","3",".",".","1"],
  ["7",".",".",".","2",".",".",".","6"],
  [".","6",".",".",".",".","2","8","."],
  [".",".",".","4","1","9",".",".","5"],
  [".",".",".",".","8",".",".","7","9"]
]`,
      output: "false",
      explanation: "Two 8's in first column → invalid",
    },
  ],
  edgeCases: [
    "Empty board (all dots) → valid",
    "Digits only in specific areas → depends on specific placement",
    "Duplicate in row, column, or box → invalid",
  ],
  interviewerFocus: [
    "How do you map (row, col) to a 3×3 box?",
    "Why use 27 separate HashSets?",
    "Walk me through the validation logic.",
    "What's the time and space complexity?",
  ],
  whyBruteFirst:
    "Brute force: for each digit, check all 3 rules separately = lots of code. Smarter: maintain 27 HashSets (9 rows + 9 cols + 9 boxes). When adding a digit, check if it exists. If yes, invalid. If no, add it.",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — Check Each Rule Separately",
      intuition:
        "For each digit, manually check: is it in this row? Is it in this column? Is it in this 3×3 box?",
      whyBeginners:
        "Straightforward but repetitive: check rows, check columns, check boxes.",
      theory:
        "Three separate loops for three separate checks. O(n²) time with repeated logic.",
      logicSteps: [
        "Step 1: Check all rows for duplicates",
        "Step 2: Check all columns for duplicates",
        "Step 3: Check all 3×3 boxes for duplicates",
      ],
      code: `boolean isValidSudoku(char[][] board) {
    // Check rows
    for (int row = 0; row < 9; row++) {
        Set<Character> seen = new HashSet<>();
        for (int col = 0; col < 9; col++) {
            char digit = board[row][col];
            if (digit != '.') {
                if (seen.contains(digit)) return false;
                seen.add(digit);
            }
        }
    }

    // Check columns
    for (int col = 0; col < 9; col++) {
        Set<Character> seen = new HashSet<>();
        for (int row = 0; row < 9; row++) {
            char digit = board[row][col];
            if (digit != '.') {
                if (seen.contains(digit)) return false;
                seen.add(digit);
            }
        }
    }

    // Check 3x3 boxes
    for (int boxRow = 0; boxRow < 3; boxRow++) {
        for (int boxCol = 0; boxCol < 3; boxCol++) {
            Set<Character> seen = new HashSet<>();
            for (int i = 0; i < 3; i++) {
                for (int j = 0; j < 3; j++) {
                    char digit = board[boxRow * 3 + i][boxCol * 3 + j];
                    if (digit != '.') {
                        if (seen.contains(digit)) return false;
                        seen.add(digit);
                    }
                }
            }
        }
    }

    return true;
}`,
      codeAnnotations: [
        {
          line: "if (digit != '.')",
          why: "Skip empty cells.",
        },
        {
          line: "if (seen.contains(digit)) return false",
          why: "Found duplicate → invalid immediately.",
        },
        {
          line: "boxRow * 3 + i",
          why: "Map box index to actual row in board.",
        },
      ],
      dryRun: [
        {
          label: "Check 3×3 box starting at (0,0)",
          lines: [
            "boxRow=0, boxCol=0",
            "Check cells: (0,0),(0,1),(0,2), (1,0),(1,1),(1,2), (2,0),(2,1),(2,2)",
            "If any digit repeats → return false",
          ],
        },
      ],
      timeComplexity: "O(n²)",
      timeWhy: "Three separate loops, each O(n²) where n=9. Total = 3×81 = 243 = O(1) actually, but conceptually O(n²).",
      spaceComplexity: "O(n)",
      spaceWhy: "27 HashSets (but bounded by 9).",
      weaknesses: [
        "Repetitive: three separate checking loops.",
        "Could combine into single pass.",
      ],
      mistakes: [
        {
          bug: "Forgot to skip '.' cells",
          why: "Empty cells should be ignored.",
        },
      ],
      quiz: {
        question: "How many 3×3 boxes does a 9×9 Sudoku have?",
        options: ["3", "9", "27", "81"],
        answer: 1,
      },
    },
    {
      level: "optimal",
      title: "Optimal — Single Pass with 27 HashSets",
      intuition:
        "Maintain 9 sets for rows + 9 sets for columns + 9 sets for boxes. In ONE pass, check if each digit violates any set. If not, add it.",
      whyBeginners:
        "Instead of checking three times, check once while iterating through every cell.",
      theory:
        "Use 27 HashSets indexed by row, column, and box. When adding a digit, check all three. If conflict, invalid. If no conflict, add to all three.",
      logicSteps: [
        "Step 1: Create 27 HashSets (array of HashSets)",
        "Step 2: For each cell in the board:",
        "  If digit is '.' skip",
        "  Check if digit exists in row set, column set, or box set",
        "  If exists anywhere → invalid",
        "  If not, add to all three sets",
        "Step 3: If we get through whole board → valid",
      ],
      code: `boolean isValidSudoku(char[][] board) {
    // 27 HashSets: 9 rows + 9 columns + 9 boxes
    Set<Character>[] rows = new HashSet[9];
    Set<Character>[] cols = new HashSet[9];
    Set<Character>[] boxes = new HashSet[9];

    for (int i = 0; i < 9; i++) {
        rows[i] = new HashSet<>();
        cols[i] = new HashSet<>();
        boxes[i] = new HashSet<>();
    }

    // Single pass through the board
    for (int row = 0; row < 9; row++) {
        for (int col = 0; col < 9; col++) {
            char digit = board[row][col];
            if (digit == '.') continue;

            // Calculate which 3x3 box this cell belongs to
            int boxIndex = (row / 3) * 3 + (col / 3);

            // Check if digit already exists in row, column, or box
            if (rows[row].contains(digit) ||
                cols[col].contains(digit) ||
                boxes[boxIndex].contains(digit)) {
                return false;
            }

            // Add digit to row, column, and box sets
            rows[row].add(digit);
            cols[col].add(digit);
            boxes[boxIndex].add(digit);
        }
    }

    return true;
}`,
      codeAnnotations: [
        {
          line: "Set<Character>[] rows = new HashSet[9]",
          why: "Array of 9 HashSets, one per row.",
        },
        {
          line: "boxIndex = (row / 3) * 3 + (col / 3)",
          why: "Magic formula: converts (row, col) to box index 0-8.",
        },
        {
          line: "if (digit == '.') continue",
          why: "Skip empty cells.",
        },
        {
          line: "if (rows[row].contains(digit) || cols[col].contains(digit) || boxes[boxIndex].contains(digit))",
          why: "Check all three rules at once.",
        },
        {
          line: "rows[row].add(digit); cols[col].add(digit); boxes[boxIndex].add(digit);",
          why: "Add to all three sets if valid.",
        },
      ],
      dryRun: [
        {
          label: "board[0][0] = '5'",
          lines: [
            "row=0, col=0, digit='5'",
            "boxIndex = (0/3)*3 + (0/3) = 0",
            "Check: rows[0].contains('5')? no, cols[0].contains('5')? no, boxes[0].contains('5')? no",
            "Add '5' to rows[0], cols[0], boxes[0]",
            "",
            "board[1][0] = '6'",
            "row=1, col=0, digit='6'",
            "boxIndex = (1/3)*3 + (0/3) = 0",
            "Check: rows[1].contains('6')? no, cols[0].contains('6')? no, boxes[0].contains('6')? no",
            "Add '6' to rows[1], cols[0], boxes[0]",
            "",
            "board[0][0] = '8' (hypothetically different board)",
            "row=0, col=0, digit='8'",
            "boxIndex = 0",
            "Check: rows[0].contains('8')? no, cols[0].contains('8')? no, boxes[0].contains('8')? no",
            "All pass, continue",
          ],
        },
      ],
      timeComplexity: "O(n²) = O(1)",
      timeWhy: "Single pass through 9×9 = 81 cells. Each cell checked/added in O(1) time (HashSet). Total = 81 = O(1), or O(n²) if considering n=9 as variable.",
      spaceComplexity: "O(n) = O(1)",
      spaceWhy: "27 HashSets, each storing at most 9 digits = 27×9 = 243 = O(1) or O(n²) bounded.",
      weaknesses: [
        "Requires understanding of box index formula.",
        "27 HashSets might seem like overkill to beginners.",
      ],
      mistakes: [
        {
          bug: "Wrong box formula: (row/3) + (col/3)",
          why: "Should be (row/3)*3 + (col/3). Without *3, you get 0-6, not 0-8.",
        },
        {
          bug: "Only checked row, forgot column and box",
          why: "Must check all three rules!",
        },
      ],
      quiz: {
        question: "For cell (5, 7), what is its 3×3 box index?",
        options: [
          "(5/3)*3 + (7/3) = 1*3 + 2 = 5",
          "(5/3)*3 + (7/3) = 1*3 + 2 = 5",
          "5 * 7 = 35",
          "(5 + 7) / 2 = 6",
        ],
        answer: 0,
      },
      pausePrompt:
        "Before coding: calculate box indices for (0,8), (8,0), (4,4). What should they be?",
    },
  ],
  visualSummary:
    "Brute force: Three separate checks for rows, columns, boxes. Optimal: Single pass with 27 HashSets tracking all three dimensions simultaneously.",
  fixTheCode: {
    brokenCode: `boolean isValidSudoku(char[][] board) {
    Set<Character>[] rows = new HashSet[9];
    Set<Character>[] cols = new HashSet[9];
    Set<Character>[] boxes = new HashSet[9];

    for (int i = 0; i < 9; i++) {
        rows[i] = new HashSet<>();
        cols[i] = new HashSet<>();
        boxes[i] = new HashSet<>();
    }

    for (int row = 0; row < 9; row++) {
        for (int col = 0; col < 9; col++) {
            char digit = board[row][col];

            // BUG: Wrong box formula!
            int boxIndex = row + col;  // WRONG

            if (rows[row].contains(digit) ||
                cols[col].contains(digit) ||
                boxes[boxIndex].contains(digit)) {
                return false;
            }

            rows[row].add(digit);
            cols[col].add(digit);
            boxes[boxIndex].add(digit);
        }
    }

    return true;
}`,
    bugs: [
      "boxIndex = row + col is WRONG. Should be (row/3)*3 + (col/3).",
      "row + col gives 0-16, but you only have boxes 0-8.",
      "Also missing '.' check.",
    ],
    fixedCode: `boolean isValidSudoku(char[][] board) {
    Set<Character>[] rows = new HashSet[9];
    Set<Character>[] cols = new HashSet[9];
    Set<Character>[] boxes = new HashSet[9];

    for (int i = 0; i < 9; i++) {
        rows[i] = new HashSet<>();
        cols[i] = new HashSet<>();
        boxes[i] = new HashSet<>();
    }

    for (int row = 0; row < 9; row++) {
        for (int col = 0; col < 9; col++) {
            char digit = board[row][col];
            if (digit == '.') continue;  // FIX: Skip empty

            // FIX: Correct box formula
            int boxIndex = (row / 3) * 3 + (col / 3);

            if (rows[row].contains(digit) ||
                cols[col].contains(digit) ||
                boxes[boxIndex].contains(digit)) {
                return false;
            }

            rows[row].add(digit);
            cols[col].add(digit);
            boxes[boxIndex].add(digit);
        }
    }

    return true;
}`,
    debugSteps: [
      "Test cell (4,4): With wrong formula row+col=8. With correct (4/3)*3+(4/3)=1*3+1=4",
      "Test cell (8,8): With wrong formula row+col=16 (out of bounds!). With correct (8/3)*3+(8/3)=2*3+2=8",
      "The formula must produce indices 0-8, not 0-16!",
    ],
  },
  timedMinutes: 25,
  timedPrompt:
    "Code the 27-HashSet solution in 25 minutes. Explain the box index formula clearly.",
  masteryQuiz: [
    {
      category: "concept",
      question: "Why use 27 HashSets instead of checking rules separately?",
      options: [
        "27 is a lucky number",
        "Single pass: check and add all three dimensions simultaneously",
        "It uses less memory",
        "HashSets are required by Sudoku",
      ],
      answer: 1,
    },
    {
      category: "technique",
      question: "What is the box index formula for cell (row, col)?",
      options: [
        "(row + col) / 2",
        "(row / 3) * 3 + (col / 3)",
        "row * col",
        "row - col",
      ],
      answer: 1,
    },
    {
      category: "complexity",
      question: "Time complexity of optimal solution?",
      options: [
        "O(n²) = O(1) since n=9 is constant",
        "O(n³)",
        "O(27) = O(1)",
        "O(n log n)",
      ],
      answer: 0,
    },
  ],
  takeaways: [
    "Sudoku validation requires checking 3 dimensions: rows, columns, 3×3 boxes.",
    "27 HashSets (9+9+9) track all three dimensions.",
    "Box index formula: (row/3)*3 + (col/3) maps any cell to box 0-8.",
    "Single pass through board checking all three rules simultaneously = O(n²)=O(1) for 9×9.",
  ],
  relatedPatterns: [
    "Valid Anagram (HashSet usage)",
    "Contains Duplicate (checking for duplicates)",
  ],
};
