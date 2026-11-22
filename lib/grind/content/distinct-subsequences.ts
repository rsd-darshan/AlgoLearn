import type { GrindProblemContent } from "../types";

export const distinctSubsequencesGrind: GrindProblemContent = {
  slug: "distinct-subsequences",
  pattern: "String DP",
  dataStructures: ["2D Dynamic Programming", "String"],
  depth: "full",
  realWorldAnalogy: "Counting how many different ways you can pick letters (in order, skipping any you want) from a long word to spell out a shorter target word - like finding how many ways 'rabbit' hides inside 'rabbbit' by choosing which extra 'b's to skip.",
  analogy: "Given strings s and t, count the number of distinct subsequences of s that equal t.",
  intuition: "dp[i][j] = number of ways first i chars of s can form first j chars of t. If characters match, you can EITHER use this character (dp[i-1][j-1] ways) OR skip it (dp[i-1][j] ways) - add both. If no match, must skip (only dp[i-1][j]).",
  whyTricky: ["When characters match, there are TWO choices (use it or skip it) - both contribute to the count, must ADD them.", "dp[i][0]=1 for all i (empty target can always be formed exactly 1 way: by choosing nothing)."],
  hiddenClues: ["dp[i][0]=1 (base case: forming empty string from anything, exactly 1 way - skip everything).", "dp[0][j]=0 for j>0 (can't form non-empty target from empty source).", "Match: dp[i][j]=dp[i-1][j-1]+dp[i-1][j]. No match: dp[i][j]=dp[i-1][j]."],
  constraints: ["1 ≤ s.length, t.length ≤ 1000"],
  examples: [
    {
      input: 's = "rabbbit", t = "rabbit"',
      output: "3",
      explanation: "3 ways to pick 'rabbit' from 'rabbbit' by choosing which of the three 'b's to skip.",
    },
  ],
  edgeCases: ["t longer than s → 0 (impossible)", "t is empty → 1 (always 1 way: pick nothing)"],
  interviewerFocus: ["Why do matching characters give TWO options, not one?", "Explain the base cases dp[i][0] and dp[0][j]."],
  whyBruteFirst: "Brute: recursive exploration of all subsequence choices without caching = O(2^n). DP: O(m×n) bottom-up.",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — Naive Recursion",
      intuition: "Recursively try 'use this character of s' or 'skip it', counting paths that successfully form t.",
      whyBeginners: "At each character of s, if it matches what we need next in t, try BOTH using it and skipping it. If it doesn't match, we must skip it.",
      theory: "O(2^n): each character of s can be included or excluded.",
      logicSteps: ["countWays(i,j): if j==t.length, return 1 (fully formed t)", "If i==s.length, return 0 (ran out of s)", "If s[i]==t[j]: return countWays(i+1,j+1) [use] + countWays(i+1,j) [skip]", "Else: return countWays(i+1,j) [must skip]"],
      code: `int numDistinct(String s, String t) {
    return countWays(s, t, 0, 0);
}

private int countWays(String s, String t, int i, int j) {
    if (j == t.length()) return 1;
    if (i == s.length()) return 0;

    int ways = 0;
    if (s.charAt(i) == t.charAt(j)) {
        ways += countWays(s, t, i + 1, j + 1);  // Use this character
    }
    ways += countWays(s, t, i + 1, j);  // Skip this character

    return ways;
}`,
      codeAnnotations: [],
      dryRun: [],
      timeComplexity: "O(2^n)",
      timeWhy: "Exponential branching without memoization.",
      spaceComplexity: "O(n)",
      spaceWhy: "Recursion stack.",
      weaknesses: ["Recalculates overlapping (i,j) states repeatedly."],
      mistakes: [],
      quiz: {
        question: "When characters match, how many choices exist?",
        options: ["1 (must use it)", "2 (use it OR skip it)", "0", "3"],
        answer: 1,
      },
    },
    {
      level: "optimal",
      title: "Optimal — Bottom-Up 2D DP",
      intuition: "Build dp[i][j] = ways to form first j chars of t using first i chars of s. Match gives two contributing paths (use or skip); no match forces skip only.",
      whyBeginners: "For each position, ask: 'how many ways to spell out the target UP TO HERE, using the source UP TO HERE?' If letters match, you get credit for both 'using this letter' and 'ignoring it', added together.",
      theory: "O(m×n) time and space.",
      logicSteps: [
        "dp[i][0]=1 for all i (empty target: 1 way, skip everything)",
        "dp[0][j]=0 for j>0 (can't form non-empty target from nothing)",
        "For each (i,j): if s[i-1]==t[j-1]: dp[i][j]=dp[i-1][j-1]+dp[i-1][j]. Else: dp[i][j]=dp[i-1][j]",
      ],
      code: `int numDistinct(String s, String t) {
    int m = s.length(), n = t.length();
    long[][] dp = new long[m + 1][n + 1];

    // Base case: empty t can always be formed 1 way (skip everything)
    for (int i = 0; i <= m; i++) dp[i][0] = 1;

    for (int i = 1; i <= m; i++) {
        for (int j = 1; j <= n; j++) {
            if (s.charAt(i - 1) == t.charAt(j - 1)) {
                dp[i][j] = dp[i - 1][j - 1] + dp[i - 1][j];  // Use OR skip
            } else {
                dp[i][j] = dp[i - 1][j];  // Must skip
            }
        }
    }

    return (int) dp[m][n];
}`,
      codeAnnotations: [
        {
          line: "for (int i = 0; i <= m; i++) dp[i][0] = 1",
          why: "Forming an empty target string is always possible exactly 1 way: skip every character of s.",
        },
        {
          line: "dp[i][j] = dp[i - 1][j - 1] + dp[i - 1][j]",
          why: "Match: ways using this char (diagonal) PLUS ways skipping this char (straight up) - both are valid distinct subsequence formations.",
        },
        {
          line: "dp[i][j] = dp[i - 1][j]",
          why: "No match: this character of s can't contribute to t, so we inherit the count from one fewer character of s.",
        },
      ],
      dryRun: [
        {
          label: 's = "rabbbit", t = "rabbit"',
          lines: [
            "dp[i][0]=1 for all i=0..7",
            "",
            "Building up row by row, tracking key matches at the 'b' positions...",
            "At the three 'b's in 'rabbbit' matching the two 'b's needed in 'rabbit',",
            "the DP accumulates: each 'b' position offers a 'use or skip' choice,",
            "leading to 3 distinct ways to select exactly 2 of the 3 b's while preserving order.",
            "",
            "Final dp[7][6] = 3 ✓",
          ],
        },
      ],
      timeComplexity: "O(m × n)",
      timeWhy: "Fill every cell in the DP table once.",
      spaceComplexity: "O(m × n)",
      spaceWhy: "Full 2D table (can use long instead of int for potentially large counts).",
      weaknesses: ["Can optimize space to O(n) using rolling array, since each row only depends on the previous row."],
      mistakes: [
        {
          bug: "Used int instead of long for the DP table",
          why: "Counts can grow very large (many possible subsequences), risking integer overflow.",
        },
        {
          bug: "Forgot dp[i][0]=1 base case for ALL i, not just i=0",
          why: "Every prefix of s can form empty t exactly 1 way (skip everything) - must set this for every row.",
        },
      ],
      quiz: {
        question: "Why does dp[i][0]=1 for ALL i, not just i=0?",
        options: ["Arbitrary", "Any prefix of s can form empty target string exactly 1 way: skip all characters", "Bug in most implementations", "Only true for i=0"],
        answer: 1,
      },
      pausePrompt: "Trace numDistinct('babgbag', 'bag') using this DP approach.",
    },
  ],
  visualSummary: "Brute: naive recursion O(2^n). Optimal: 2D DP table O(m×n).",
  fixTheCode: {
    brokenCode: `int numDistinct(String s, String t) {
    int m = s.length(), n = t.length();
    int[][] dp = new int[m + 1][n + 1];

    dp[0][0] = 1;  // BUG: only sets dp[0][0], not dp[i][0] for all i!

    for (int i = 1; i <= m; i++) {
        for (int j = 1; j <= n; j++) {
            if (s.charAt(i - 1) == t.charAt(j - 1)) {
                dp[i][j] = dp[i - 1][j - 1] + dp[i - 1][j];
            } else {
                dp[i][j] = dp[i - 1][j];
            }
        }
    }

    return dp[m][n];
}`,
    bugs: [
      "Only initializes dp[0][0]=1, missing dp[i][0]=1 for i>0.",
      "Every non-empty prefix of s should ALSO be able to form empty t (1 way each), but this is left as 0.",
    ],
    fixedCode: `int numDistinct(String s, String t) {
    int m = s.length(), n = t.length();
    long[][] dp = new long[m + 1][n + 1];

    for (int i = 0; i <= m; i++) dp[i][0] = 1;  // FIX: all rows

    for (int i = 1; i <= m; i++) {
        for (int j = 1; j <= n; j++) {
            if (s.charAt(i - 1) == t.charAt(j - 1)) {
                dp[i][j] = dp[i - 1][j - 1] + dp[i - 1][j];
            } else {
                dp[i][j] = dp[i - 1][j];
            }
        }
    }

    return (int) dp[m][n];
}`,
    debugSteps: [
      "Broken: undercounts significantly since the base case chain is broken for most rows",
      "Fixed: correctly initializes every row's base case, allowing accurate accumulation",
    ],
  },
  timedMinutes: 30,
  timedPrompt: "Code Distinct Subsequences 2D DP in 30 minutes.",
  masteryQuiz: [
    {
      category: "concept",
      question: "When s[i-1] matches t[j-1], how many contributing paths exist?",
      options: ["1", "2: use this character, or skip it", "0", "Depends on position"],
      answer: 1,
    },
    {
      category: "base case",
      question: "Why is dp[i][0]=1 for ALL i?",
      options: ["Arbitrary", "Every prefix of s can form the empty string by skipping all characters", "Only true for i=0", "Not actually needed"],
      answer: 1,
    },
  ],
  takeaways: [
    "Match gives TWO contributing paths (use or skip) - must ADD them together.",
    "dp[i][0]=1 for all i - every s-prefix can form empty t exactly 1 way.",
    "Use long instead of int - counts can grow very large.",
  ],
  relatedPatterns: [
    "Longest Common Subsequence (similar 2D string DP structure, different goal)",
    "Edit Distance (similar 2D string DP structure)",
  ],
};
