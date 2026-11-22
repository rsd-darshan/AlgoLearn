import type { GrindProblemContent } from "../types";

export const wordSearchGrind: GrindProblemContent = {
  slug: "word-search",
  pattern: "Backtracking",
  dataStructures: ["2D Grid", "Backtracking", "DFS"],
  depth: "full",
  realWorldAnalogy: "A word search puzzle where you trace a word through adjacent letter cells (up/down/left/right, no diagonals), never reusing the same cell twice within one word.",
  analogy: "Given a 2D board of letters and a word, determine if the word can be constructed from adjacent cells (no cell reused within a single word).",
  intuition: "DFS/backtracking from every starting cell. At each step, try all 4 directions if the letter matches. Mark cell visited, backtrack (unmark) if path fails.",
  whyTricky: ["Must mark cells visited to prevent reuse WITHIN the current word path, then restore (unmark) when backtracking to allow other paths to use that cell.", "Must try starting from EVERY cell, not just cells matching the first letter (though that's an optimization)."],
  hiddenClues: ["Temporarily mark visited cell (e.g., change to a sentinel character) during DFS.", "Restore the cell's original value after exploring all 4 directions from it (backtrack)."],
  constraints: ["1 ≤ board rows/cols ≤ 6", "1 ≤ word.length ≤ 15"],
  examples: [
    {
      input: 'board = [["A","B","C","E"],["S","F","C","S"],["A","D","E","E"]], word = "ABCCED"',
      output: "true",
      explanation: "Path exists: A→B→C→C→E→D through adjacent cells.",
    },
  ],
  edgeCases: ["Word longer than total cells → false", "Single letter word"],
  interviewerFocus: ["Why mark and unmark cells (backtracking)?", "What's the time complexity in terms of board size and word length?"],
  whyBruteFirst: "Backtracking DFS IS the natural, optimal approach for this path-finding problem.",
  approaches: [
    {
      level: "optimal",
      title: "Optimal — DFS Backtracking",
      intuition: "From each starting cell, DFS in 4 directions if the letter matches the next character needed. Mark visited cells temporarily, restore when backtracking.",
      whyBeginners: "Like tracing a path with your finger: move to a matching letter, remember you've been there (so you don't retrace), and if you hit a dead end, go back and try a different direction.",
      theory: "O(R × C × 4^L): R×C starting points, each DFS branching up to 4 ways, depth L (word length).",
      logicSteps: [
        "For each cell (r,c), try DFS(r, c, index=0)",
        "DFS: if index==word.length, return true (found complete match)",
        "If out of bounds, cell doesn't match word[index], or already visited, return false",
        "Mark cell visited (temporarily)",
        "Try all 4 directions recursively with index+1",
        "Restore cell (unmark) before returning",
      ],
      code: `boolean exist(char[][] board, String word) {
    int rows = board.length, cols = board[0].length;

    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            if (dfs(board, word, 0, r, c)) return true;
        }
    }
    return false;
}

private boolean dfs(char[][] board, String word, int index, int r, int c) {
    if (index == word.length()) return true;  // Found complete word

    if (r < 0 || r >= board.length || c < 0 || c >= board[0].length ||
        board[r][c] != word.charAt(index)) {
        return false;
    }

    char temp = board[r][c];
    board[r][c] = '#';  // Mark visited

    boolean found = dfs(board, word, index + 1, r + 1, c) ||
                    dfs(board, word, index + 1, r - 1, c) ||
                    dfs(board, word, index + 1, r, c + 1) ||
                    dfs(board, word, index + 1, r, c - 1);

    board[r][c] = temp;  // Restore (backtrack)

    return found;
}`,
      codeAnnotations: [
        {
          line: "if (index == word.length()) return true",
          why: "Base case: successfully matched every character in the word.",
        },
        {
          line: "board[r][c] != word.charAt(index)",
          why: "Combined bounds-check and letter-match-check for conciseness.",
        },
        {
          line: "board[r][c] = '#'",
          why: "Temporarily mark as visited so this cell isn't reused in the SAME word path.",
        },
        {
          line: "board[r][c] = temp",
          why: "Restore original letter after exploring - critical for allowing OTHER paths to use this cell.",
        },
      ],
      dryRun: [
        {
          label: 'word = "ABCCED", starting at board[0][0]=\'A\'',
          lines: [
            "dfs(index=0, r=0, c=0): board[0][0]='A'==word[0]='A' ✓",
            "  Mark visited: board[0][0]='#'",
            "  Try down: dfs(index=1, r=1, c=0): board[1][0]='S'!='B' → false",
            "  Try up: out of bounds → false",
            "  Try right: dfs(index=1, r=0, c=1): board[0][1]='B'=='B' ✓",
            "    Mark visited: board[0][1]='#'",
            "    Try right: dfs(index=2, r=0, c=2): 'C'=='C' ✓",
            "      ... continues matching C,C,E,D successfully",
            "    Eventually returns true, propagates back up",
            "  Restore board[0][1]='B'",
            "  Restore board[0][0]='A'",
            "Result: true ✓",
          ],
        },
      ],
      timeComplexity: "O(R × C × 4^L)",
      timeWhy: "R×C possible starting cells, each DFS explores up to 4 directions at each of L depth levels.",
      spaceComplexity: "O(L)",
      spaceWhy: "Recursion stack depth equals word length.",
      weaknesses: ["Exponential in word length, though bounded by small constraints in practice."],
      mistakes: [
        {
          bug: "Forgot to restore board[r][c] after exploring (no backtrack)",
          why: "Cell would remain permanently marked, breaking future path attempts that legitimately need to pass through it.",
        },
        {
          bug: "Checked word.charAt(index) before checking bounds",
          why: "Could cause ArrayIndexOutOfBoundsException if r/c are out of range.",
        },
      ],
      quiz: {
        question: "Why restore the cell's value after exploring all directions?",
        options: ["Not necessary", "Backtracking: allows OTHER paths (from different starting cells or directions) to reuse this cell", "Performance optimization", "Required by Java"],
        answer: 1,
      },
      pausePrompt: "Trace searching for 'SEE' starting from a different cell in the example board.",
    },
  ],
  visualSummary: "DFS backtracking with mark/unmark: O(R×C×4^L) time, O(L) space.",
  fixTheCode: {
    brokenCode: `private boolean dfs(char[][] board, String word, int index, int r, int c) {
    if (index == word.length()) return true;
    if (r < 0 || r >= board.length || c < 0 || c >= board[0].length ||
        board[r][c] != word.charAt(index)) {
        return false;
    }

    board[r][c] = '#';

    boolean found = dfs(board, word, index + 1, r + 1, c) ||
                    dfs(board, word, index + 1, r - 1, c) ||
                    dfs(board, word, index + 1, r, c + 1) ||
                    dfs(board, word, index + 1, r, c - 1);

    // BUG: forgot to restore board[r][c]!
    return found;
}`,
    bugs: [
      "Never restores board[r][c] back to its original character after exploring.",
      "Once a cell is visited in ANY failed path, it stays marked '#' forever, breaking future valid searches through that cell.",
    ],
    fixedCode: `private boolean dfs(char[][] board, String word, int index, int r, int c) {
    if (index == word.length()) return true;
    if (r < 0 || r >= board.length || c < 0 || c >= board[0].length ||
        board[r][c] != word.charAt(index)) {
        return false;
    }

    char temp = board[r][c];
    board[r][c] = '#';

    boolean found = dfs(board, word, index + 1, r + 1, c) ||
                    dfs(board, word, index + 1, r - 1, c) ||
                    dfs(board, word, index + 1, r, c + 1) ||
                    dfs(board, word, index + 1, r, c - 1);

    board[r][c] = temp;  // FIX: restore for backtracking

    return found;
}`,
    debugSteps: [
      "Broken: after one failed search attempt marks cells permanently, subsequent valid searches through those cells incorrectly fail",
      "Fixed: properly restores cells, allowing correct exploration of all valid paths",
    ],
  },
  timedMinutes: 25,
  timedPrompt: "Code Word Search DFS backtracking in 25 minutes.",
  masteryQuiz: [
    {
      category: "concept",
      question: "Why mark cells as visited during DFS?",
      options: ["Not necessary", "Prevents reusing the same cell twice within one word's path", "Performance only", "Required syntax"],
      answer: 1,
    },
    {
      category: "technique",
      question: "Why restore the cell after exploring?",
      options: ["Not necessary", "Allows other search paths/starting points to still use this cell", "Wastes time", "Prevents stack overflow"],
      answer: 1,
    },
  ],
  takeaways: [
    "DFS with mark/unmark pattern: classic backtracking for grid path problems.",
    "Try all 4 directions from each matching cell.",
    "Must restore cell state after exploring to allow other paths.",
  ],
  relatedPatterns: [
    "Word Search II (Trie + backtracking for multiple words)",
    "Number of Islands (similar grid DFS, but no backtrack/restore needed)",
  ],
};
