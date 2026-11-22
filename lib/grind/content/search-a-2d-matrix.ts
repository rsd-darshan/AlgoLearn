import type { GrindProblemContent } from "../types";

export const searchA2DMatrixGrind: GrindProblemContent = {
  slug: "search-a-2d-matrix",
  pattern: "Binary Search",
  dataStructures: ["Binary Search", "2D Array"],
  depth: "full",
  realWorldAnalogy: "A spreadsheet where each row is sorted left-to-right, and each column is sorted top-to-bottom. Search for a value. Treat 2D as 1D: flatten indexing. Binary search on the flattened space.",
  analogy: "Search for a value in m×n matrix where rows and columns are sorted.",
  intuition: "Treat 2D matrix as 1D sorted array. Convert index: row = index / cols, col = index % cols. Binary search normally.",
  whyTricky: ["2D indexing: convert between 1D and 2D.", "Ensure matrix is truly sorted (rows and columns)."],
  hiddenClues: ["Index i in 1D → row = i/cols, col = i%cols.", "Search on flattened space."],
  constraints: ["m ≤ 100, n ≤ 100"],
  examples: [
    {
      input: "matrix = [[1,3,5,7],[10,11,16,20],[23,30,34,60]], target = 3",
      output: "true",
      explanation: "Found at [0,1].",
    },
  ],
  edgeCases: ["1×1 matrix", "Single row", "Single column"],
  interviewerFocus: ["How to treat 2D as 1D?", "Index conversion?"],
  whyBruteFirst: "Brute: scan all O(m×n). Binary: O(log(m×n)).",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — Linear Scan",
      intuition: "Scan each row.",
      whyBeginners: "Simple: check every element.",
      theory: "O(m×n).",
      logicSteps: ["For each row, scan for target"],
      code: `boolean searchMatrix(int[][] matrix, int target) {
    for (int[] row : matrix) {
        for (int val : row) {
            if (val == target) return true;
        }
    }
    return false;
}`,
      codeAnnotations: [],
      dryRun: [],
      timeComplexity: "O(m×n)",
      timeWhy: "Scan all.",
      spaceComplexity: "O(1)",
      spaceWhy: "Only loop variables.",
      weaknesses: ["Ignores sorted property."],
      mistakes: [],
      quiz: {
        question: "Can we do better?",
        options: ["No", "Yes, binary search O(log(m×n))", "Maybe", "Depends"],
        answer: 1,
      },
    },
    {
      level: "optimal",
      title: "Optimal — Binary Search (Flattened)",
      intuition: "Treat 2D as 1D. Binary search. Convert index back to 2D.",
      whyBeginners: "Index i → row = i/cols, col = i%cols. Then binary search normally.",
      theory: "O(log(m×n)).",
      logicSteps: [
        "Binary search on 0 to m×n-1",
        "Convert mid to 2D: row = mid/cols, col = mid%cols",
        "Compare matrix[row][col] with target",
      ],
      code: `boolean searchMatrix(int[][] matrix, int target) {
    int m = matrix.length, n = matrix[0].length;
    int left = 0, right = m * n - 1;

    while (left <= right) {
        int mid = left + (right - left) / 2;
        int row = mid / n, col = mid % n;
        int val = matrix[row][col];

        if (val == target) return true;
        else if (val < target) left = mid + 1;
        else right = mid - 1;
    }

    return false;
}`,
      codeAnnotations: [
        {
          line: "int row = mid / n, col = mid % n",
          why: "Convert 1D index to 2D.",
        },
      ],
      dryRun: [],
      timeComplexity: "O(log(m×n))",
      timeWhy: "Binary search.",
      spaceComplexity: "O(1)",
      spaceWhy: "Only pointers.",
      weaknesses: [],
      mistakes: [
        {
          bug: "Wrong index conversion",
          why: "Use /cols for row, %cols for col.",
        },
      ],
      quiz: {
        question: "Convert index 5 in 3×3?",
        options: [
          "[5,0]",
          "[1,2]",
          "[2,1]? Actually 5/3=1, 5%3=2",
          "[2,2]",
        ],
        answer: 2,
      },
    },
  ],
  visualSummary: "Brute: O(m×n). Optimal: binary search on flattened O(log(m×n)).",
  fixTheCode: {
    brokenCode: `boolean searchMatrix(int[][] matrix, int target) {
    int m = matrix.length, n = matrix[0].length;
    int left = 0, right = m * n - 1;

    while (left <= right) {
        int mid = left + (right - left) / 2;
        int row = mid % n;  // BUG: % should be /
        int col = mid / n;  // BUG: / should be %
        int val = matrix[row][col];

        if (val == target) return true;
        else if (val < target) left = mid + 1;
        else right = mid - 1;
    }

    return false;
}`,
    bugs: [
      "Index conversion swapped: row should use /, col should use %.",
    ],
    fixedCode: `boolean searchMatrix(int[][] matrix, int target) {
    int m = matrix.length, n = matrix[0].length;
    int left = 0, right = m * n - 1;

    while (left <= right) {
        int mid = left + (right - left) / 2;
        int row = mid / n;   // FIX: / for row
        int col = mid % n;   // FIX: % for col
        int val = matrix[row][col];

        if (val == target) return true;
        else if (val < target) left = mid + 1;
        else right = mid - 1;
    }

    return false;
}`,
    debugSteps: [
      "Broken: index conversion errors cause wrong lookups",
      "Fixed: correct 1D to 2D conversion",
    ],
  },
  timedMinutes: 15,
  timedPrompt: "Code the 2D binary search in 15 minutes. Get index conversion right.",
  masteryQuiz: [
    {
      category: "technique",
      question: "1D index to 2D: row = ?",
      options: [
        "index % cols",
        "index / cols",
        "index / rows",
        "index - cols",
      ],
      answer: 1,
    },
  ],
  takeaways: [
    "Treat 2D as 1D with index conversion.",
    "row = index / cols, col = index % cols.",
    "Binary search on flattened space.",
  ],
  relatedPatterns: [
    "Binary Search (1D variant)",
  ],
};
