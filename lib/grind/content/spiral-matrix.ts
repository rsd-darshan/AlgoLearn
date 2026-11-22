import type { GrindProblemContent } from "../types";

export const spiralMatrixGrind: GrindProblemContent = {
  slug: "spiral-matrix",
  pattern: "Matrix",
  dataStructures: ["2D Array", "Boundary Tracking"],
  depth: "full",
  realWorldAnalogy: "Reading a matrix like peeling an onion from outside in, going right along the top, down the right side, left along the bottom, up the left side, then repeating one layer inward - exactly like a spiral staircase pattern.",
  analogy: "Given an m×n matrix, return all elements in spiral order (clockwise, from outside to inside).",
  intuition: "Track four boundaries: top, bottom, left, right. Traverse right along top row, down along right column, left along bottom row, up along left column - shrinking boundaries after each direction, repeating until boundaries cross.",
  whyTricky: ["Must carefully update boundaries AFTER each directional pass, and CHECK boundaries are still valid before each pass (handles non-square matrices and odd layer counts correctly).", "Easy to double-count or skip elements at the edges without careful boundary checks."],
  hiddenClues: ["Four boundaries: top, bottom, left, right, shrinking inward after each side traversed.", "Check top<=bottom and left<=right before EACH directional pass (handles remaining single row/column correctly)."],
  constraints: ["1 ≤ rows, cols ≤ 10"],
  examples: [
    {
      input: "matrix = [[1,2,3],[4,5,6],[7,8,9]]",
      output: "[1,2,3,6,9,8,7,4,5]",
      explanation: "Spiral order: right along top, down right side, left along bottom, up left side, then center.",
    },
  ],
  edgeCases: ["Single row → just that row left to right", "Single column → just that column top to bottom"],
  interviewerFocus: ["Why check boundaries before EACH directional pass, not just once per full loop?", "How handle non-square matrices correctly?"],
  whyBruteFirst: "This problem directly requires the boundary-tracking technique - no simpler brute force worth presenting separately.",
  approaches: [
    {
      level: "optimal",
      title: "Optimal — Four-Boundary Tracking",
      intuition: "Maintain top, bottom, left, right boundaries. Traverse right (top row), down (right col), left (bottom row), up (left col), shrinking boundaries after each. Check validity before each pass to handle odd-shaped remainders correctly.",
      whyBeginners: "Imagine four walls closing in: right wall, bottom wall, left wall, top wall. Walk along each wall in order (right, down, left, up), then each wall moves one step closer to the center, repeat until there's no more room.",
      theory: "O(rows × cols): visit each cell exactly once.",
      logicSteps: [
        "top=0, bottom=rows-1, left=0, right=cols-1",
        "While top<=bottom and left<=right:",
        "  Traverse left to right along top row, then top++",
        "  Traverse top to bottom along right column, then right--",
        "  If top<=bottom: traverse right to left along bottom row, then bottom--",
        "  If left<=right: traverse bottom to top along left column, then left++",
      ],
      code: `List<Integer> spiralOrder(int[][] matrix) {
    List<Integer> result = new ArrayList<>();
    int top = 0, bottom = matrix.length - 1;
    int left = 0, right = matrix[0].length - 1;

    while (top <= bottom && left <= right) {
        // Traverse right along top row
        for (int j = left; j <= right; j++) {
            result.add(matrix[top][j]);
        }
        top++;

        // Traverse down along right column
        for (int i = top; i <= bottom; i++) {
            result.add(matrix[i][right]);
        }
        right--;

        // Traverse left along bottom row (if still valid)
        if (top <= bottom) {
            for (int j = right; j >= left; j--) {
                result.add(matrix[bottom][j]);
            }
            bottom--;
        }

        // Traverse up along left column (if still valid)
        if (left <= right) {
            for (int i = bottom; i >= top; i--) {
                result.add(matrix[i][left]);
            }
            left++;
        }
    }

    return result;
}`,
      codeAnnotations: [
        {
          line: "if (top <= bottom) { ... bottom row traversal ... }",
          why: "Critical check: after processing top row and right column, verify there's still a valid bottom row remaining (prevents re-processing or invalid access for single-row matrices).",
        },
        {
          line: "if (left <= right) { ... left column traversal ... }",
          why: "Similarly, verify there's still a valid left column remaining before traversing it.",
        },
      ],
      dryRun: [
        {
          label: "matrix = [[1,2,3],[4,5,6],[7,8,9]]",
          lines: [
            "top=0,bottom=2,left=0,right=2",
            "",
            "Traverse top row (j=0..2): add 1,2,3. top=1",
            "Traverse right col (i=1..2): add 6,9. right=1",
            "top(1)<=bottom(2)? YES. Traverse bottom row (j=1..0): add 8,7. bottom=1",
            "left(0)<=right(1)? YES. Traverse left col (i=1..1): add 4. left=1",
            "",
            "top(1)<=bottom(1) and left(1)<=right(1)? YES, continue",
            "Traverse top row (j=1..1): add 5. top=2",
            "Traverse right col (i=2..1): empty range (i starts>bottom already? top=2>bottom=1, loop doesn't execute). right=0",
            "top(2)<=bottom(1)? NO, skip bottom row",
            "left(1)<=right(0)? NO, skip left col",
            "",
            "top(2)<=bottom(1)? NO, exit main loop",
            "",
            "Result: [1,2,3,6,9,8,7,4,5] ✓",
          ],
        },
      ],
      timeComplexity: "O(rows × cols)",
      timeWhy: "Each cell visited exactly once across all directional passes.",
      spaceComplexity: "O(1)",
      spaceWhy: "Only boundary variables (excluding output storage).",
      weaknesses: ["Requires careful boundary checking - easy to introduce off-by-one errors."],
      mistakes: [
        {
          bug: "Forgot the 'if (top <= bottom)' check before bottom row traversal",
          why: "For single-row matrices, this would incorrectly re-traverse the same row already processed as 'top row'.",
        },
        {
          bug: "Forgot the 'if (left <= right)' check before left column traversal",
          why: "For single-column matrices, would incorrectly re-traverse already-processed column.",
        },
      ],
      quiz: {
        question: "Why check boundaries before bottom row and left column passes specifically (but not top row and right column)?",
        options: ["Arbitrary", "After processing top row and right column, remaining shape might not have a valid bottom row or left column left (e.g., single row/column matrices)", "Not actually necessary", "Style preference"],
        answer: 1,
      },
      pausePrompt: "Trace spiralOrder on a single-row matrix [[1,2,3,4]] - verify no duplicate elements.",
    },
  ],
  visualSummary: "Four-boundary tracking with validity checks: O(rows×cols) time, O(1) space.",
  fixTheCode: {
    brokenCode: `List<Integer> spiralOrder(int[][] matrix) {
    List<Integer> result = new ArrayList<>();
    int top = 0, bottom = matrix.length - 1;
    int left = 0, right = matrix[0].length - 1;

    while (top <= bottom && left <= right) {
        for (int j = left; j <= right; j++) result.add(matrix[top][j]);
        top++;

        for (int i = top; i <= bottom; i++) result.add(matrix[i][right]);
        right--;

        // BUG: missing top<=bottom check!
        for (int j = right; j >= left; j--) result.add(matrix[bottom][j]);
        bottom--;

        // BUG: missing left<=right check!
        for (int i = bottom; i >= top; i--) result.add(matrix[i][left]);
        left++;
    }

    return result;
}`,
    bugs: [
      "Missing validity checks before bottom row and left column traversals.",
      "For single-row or single-column matrices, this causes duplicate element output (re-traversing already-processed row/column).",
    ],
    fixedCode: `List<Integer> spiralOrder(int[][] matrix) {
    List<Integer> result = new ArrayList<>();
    int top = 0, bottom = matrix.length - 1;
    int left = 0, right = matrix[0].length - 1;

    while (top <= bottom && left <= right) {
        for (int j = left; j <= right; j++) result.add(matrix[top][j]);
        top++;

        for (int i = top; i <= bottom; i++) result.add(matrix[i][right]);
        right--;

        if (top <= bottom) {  // FIX: validity check
            for (int j = right; j >= left; j--) result.add(matrix[bottom][j]);
            bottom--;
        }

        if (left <= right) {  // FIX: validity check
            for (int i = bottom; i >= top; i--) result.add(matrix[i][left]);
            left++;
        }
    }

    return result;
}`,
    debugSteps: [
      "Broken: matrix=[[1,2,3]] (single row) produces duplicate elements like [1,2,3,3,2]",
      "Fixed: correctly avoids re-traversal for single-row/column matrices",
    ],
  },
  timedMinutes: 25,
  timedPrompt: "Code the four-boundary spiral traversal in 25 minutes. Get the validity checks right!",
  masteryQuiz: [
    {
      category: "concept",
      question: "How many boundaries do we track?",
      options: ["2", "4 (top, bottom, left, right)", "1", "8"],
      answer: 1,
    },
    {
      category: "technique",
      question: "Why check validity before bottom row and left column passes specifically?",
      options: ["Arbitrary", "Handles edge cases like single-row/column matrices correctly, avoiding duplicate traversal", "Not needed", "Same reason for all four passes"],
      answer: 1,
    },
  ],
  takeaways: [
    "Track four shrinking boundaries: top, bottom, left, right.",
    "Traverse in order: right, down, left, up - checking validity before bottom/left passes.",
    "O(rows×cols) time, O(1) space (excluding output).",
  ],
  relatedPatterns: [
    "Rotate Image (similar matrix boundary manipulation)",
  ],
};
