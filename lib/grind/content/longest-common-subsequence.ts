import type { GrindProblemContent } from "../types";

export const longestCommonSubsequenceGrind: GrindProblemContent = {
  slug: "longest-common-subsequence",
  pattern: "String DP",
  dataStructures: ["2D Dynamic Programming", "String"],
  depth: "full",
  realWorldAnalogy: "Comparing two versions of a document (like git diff) to find the longest sequence of lines that appear in BOTH, in the same relative order - even if other lines were inserted/deleted between them.",
  analogy: "Given two strings, find the length of their longest common subsequence (characters in same relative order, not necessarily contiguous).",
  intuition: "Build a 2D DP table. If characters match, extend the diagonal (dp[i-1][j-1]+1). If not, take the best of skipping either character (max of dp[i-1][j], dp[i][j-1]).",
  whyTricky: ["Subsequence, not substring - characters don't need to be contiguous.", "Two different recurrences depending on whether characters match or not."],
  hiddenClues: ["dp[i][j] represents LCS of first i chars of s1 and first j chars of s2.", "If s1[i-1]==s2[j-1]: dp[i][j]=dp[i-1][j-1]+1.", "Else: dp[i][j]=max(dp[i-1][j], dp[i][j-1])."],
  constraints: ["1 ≤ text1.length, text2.length ≤ 1000"],
  examples: [
    {
      input: 'text1 = "abcde", text2 = "ace"',
      output: "3",
      explanation: "LCS is 'ace', length 3.",
    },
  ],
  edgeCases: ["No common characters → 0", "One string is entirely contained as subsequence of other → length of shorter string"],
  interviewerFocus: ["Explain the two different cases (match vs no match).", "Why use dp[i-1][j-1]+1 specifically when characters match?"],
  whyBruteFirst: "Brute: recursive exploration of all subsequence pairs without caching = O(2^(m+n)). DP: O(m×n) bottom-up.",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — Naive Recursion",
      intuition: "Recursively compare characters at current positions in both strings. If match, extend both. If not, try skipping one character from either string.",
      whyBeginners: "At each pair of positions, if the letters match, they're part of the LCS - move both pointers forward. If not, try skipping a letter from EITHER string and see which gives a longer result.",
      theory: "O(2^(m+n)): exponential branching without memoization.",
      logicSteps: ["lcs(i,j): if i==0 or j==0, return 0", "If s1[i-1]==s2[j-1]: return 1+lcs(i-1,j-1)", "Else: return max(lcs(i-1,j), lcs(i,j-1))"],
      code: `int longestCommonSubsequence(String text1, String text2) {
    return lcs(text1, text2, text1.length(), text2.length());
}

private int lcs(String s1, String s2, int i, int j) {
    if (i == 0 || j == 0) return 0;

    if (s1.charAt(i - 1) == s2.charAt(j - 1)) {
        return 1 + lcs(s1, s2, i - 1, j - 1);
    } else {
        return Math.max(lcs(s1, s2, i - 1, j), lcs(s1, s2, i, j - 1));
    }
}`,
      codeAnnotations: [],
      dryRun: [],
      timeComplexity: "O(2^(m+n))",
      timeWhy: "Exponential branching without caching.",
      spaceComplexity: "O(m+n)",
      spaceWhy: "Recursion stack.",
      weaknesses: ["Recalculates the same (i,j) subproblems many times."],
      mistakes: [],
      quiz: {
        question: "Can we cache overlapping (i,j) subproblems?",
        options: ["No", "Yes, using DP (memoization or bottom-up)", "Maybe", "Unlikely"],
        answer: 1,
      },
    },
    {
      level: "optimal",
      title: "Optimal — Bottom-Up 2D DP",
      intuition: "Build a table dp[i][j] representing LCS of first i characters of text1 and first j characters of text2. Fill it using the match/no-match recurrence.",
      whyBeginners: "Build up the answer character by character: if the current letters from both strings match, extend the previous diagonal answer. If not, take whichever direction (skip a letter from string 1, or from string 2) gives more.",
      theory: "O(m×n) time and space.",
      logicSteps: [
        "dp table of size (m+1)×(n+1), all initialized to 0",
        "For i from 1 to m, j from 1 to n:",
        "  If text1[i-1]==text2[j-1]: dp[i][j]=dp[i-1][j-1]+1",
        "  Else: dp[i][j]=max(dp[i-1][j], dp[i][j-1])",
        "Return dp[m][n]",
      ],
      code: `int longestCommonSubsequence(String text1, String text2) {
    int m = text1.length(), n = text2.length();
    int[][] dp = new int[m + 1][n + 1];

    for (int i = 1; i <= m; i++) {
        for (int j = 1; j <= n; j++) {
            if (text1.charAt(i - 1) == text2.charAt(j - 1)) {
                dp[i][j] = dp[i - 1][j - 1] + 1;
            } else {
                dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
            }
        }
    }

    return dp[m][n];
}`,
      codeAnnotations: [
        {
          line: "if (text1.charAt(i - 1) == text2.charAt(j - 1)) dp[i][j] = dp[i - 1][j - 1] + 1",
          why: "Characters match: extend the LCS found using one FEWER character from each string (diagonal).",
        },
        {
          line: "else dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1])",
          why: "No match: take the best result from skipping a character in EITHER string.",
        },
      ],
      dryRun: [
        {
          label: 'text1 = "abcde", text2 = "ace"',
          lines: [
            "dp table (rows=text1 chars, cols=text2 chars), all start at 0",
            "",
            "i=1('a'),j=1('a'): match! dp[1][1]=dp[0][0]+1=1",
            "i=2('b'),j=1('a'): no match, dp[2][1]=max(dp[1][1],dp[2][0])=max(1,0)=1",
            "i=3('c'),j=2('c'): match! dp[3][2]=dp[2][1]+1=2",
            "i=4('d'),j=2: no match, dp[4][2]=max(dp[3][2],dp[4][1])=2",
            "i=5('e'),j=3('e'): match! dp[5][3]=dp[4][2]+1=3",
            "",
            "Return dp[5][3]=3 ✓ (LCS='ace')",
          ],
        },
      ],
      timeComplexity: "O(m × n)",
      timeWhy: "Fill every cell in the DP table once.",
      spaceComplexity: "O(m × n)",
      spaceWhy: "Full 2D table (can be optimized to O(min(m,n)) with rolling array).",
      weaknesses: ["Can optimize space further using two 1D rolling arrays."],
      mistakes: [
        {
          bug: "Used dp[i][j-1]+1 instead of dp[i-1][j-1]+1 when characters match",
          why: "Matching characters must extend the diagonal (both strings advance), not just one.",
        },
        {
          bug: "Off-by-one errors in string indexing (charAt(i) instead of charAt(i-1))",
          why: "DP table is 1-indexed conceptually (size m+1×n+1), but strings are 0-indexed - must subtract 1 when accessing characters.",
        },
      ],
      quiz: {
        question: "When characters match, why use dp[i-1][j-1]+1, not dp[i-1][j]+1?",
        options: ["Arbitrary", "Matching means BOTH strings advance one character, requiring the diagonal (both indices decremented)", "Performance choice", "Convention only"],
        answer: 1,
      },
      pausePrompt: "Trace LCS of 'abc' and 'abc' - what's the expected result?",
    },
  ],
  visualSummary: "Brute: naive recursion O(2^(m+n)). Optimal: 2D DP table O(m×n).",
  fixTheCode: {
    brokenCode: `int longestCommonSubsequence(String text1, String text2) {
    int m = text1.length(), n = text2.length();
    int[][] dp = new int[m + 1][n + 1];

    for (int i = 1; i <= m; i++) {
        for (int j = 1; j <= n; j++) {
            if (text1.charAt(i - 1) == text2.charAt(j - 1)) {
                dp[i][j] = dp[i][j - 1] + 1;  // BUG: should be dp[i-1][j-1]!
            } else {
                dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
            }
        }
    }

    return dp[m][n];
}`,
    bugs: [
      "Uses dp[i][j-1]+1 instead of dp[i-1][j-1]+1 when characters match.",
      "This only advances text2's pointer, not text1's, producing incorrect (usually inflated) results.",
    ],
    fixedCode: `int longestCommonSubsequence(String text1, String text2) {
    int m = text1.length(), n = text2.length();
    int[][] dp = new int[m + 1][n + 1];

    for (int i = 1; i <= m; i++) {
        for (int j = 1; j <= n; j++) {
            if (text1.charAt(i - 1) == text2.charAt(j - 1)) {
                dp[i][j] = dp[i - 1][j - 1] + 1;  // FIX: diagonal
            } else {
                dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
            }
        }
    }

    return dp[m][n];
}`,
    debugSteps: [
      "Broken: for text1='abc', text2='abc', might overcount due to incorrect diagonal reference",
      "Fixed: correctly extends the diagonal when characters match, producing accurate LCS length",
    ],
  },
  timedMinutes: 25,
  timedPrompt: "Code the 2D LCS DP in 25 minutes. Get the diagonal reference right.",
  masteryQuiz: [
    {
      category: "concept",
      question: "What does dp[i][j] represent?",
      options: ["LCS of full strings", "LCS of first i chars of text1 and first j chars of text2", "Position of match", "Total string length"],
      answer: 1,
    },
    {
      category: "technique",
      question: "When characters DON'T match, what do we take?",
      options: ["dp[i-1][j-1]", "max(dp[i-1][j], dp[i][j-1])", "min of the two", "Always 0"],
      answer: 1,
    },
  ],
  takeaways: [
    "Match: extend diagonal dp[i-1][j-1]+1 (both strings advance).",
    "No match: take best of skipping a character from either string.",
    "O(m×n) time and space for the classic 2D DP table.",
  ],
  relatedPatterns: [
    "Edit Distance (similar 2D string DP structure)",
    "Unique Paths (similar 2D grid DP building pattern)",
  ],
};
