import type { GrindProblemContent } from "../types";

export const interleavingStringGrind: GrindProblemContent = {
  slug: "interleaving-string",
  pattern: "String DP",
  dataStructures: ["2D Dynamic Programming", "String"],
  depth: "full",
  realWorldAnalogy: "Shuffling two decks of cards together (like a riffle shuffle) while preserving each deck's internal order - checking if a THIRD deck could have resulted from interleaving the first two this way.",
  analogy: "Given three strings s1, s2, s3, determine if s3 is formed by interleaving s1 and s2 (preserving the relative order of characters from each).",
  intuition: "dp[i][j] = true if first i characters of s1 and first j characters of s2 can interleave to form first (i+j) characters of s3. At each step, check if we could have just placed a character from s1 OR from s2.",
  whyTricky: ["Length check first: s3.length must equal s1.length+s2.length, else immediately false.", "Two-dimensional recurrence: must consider BOTH possible sources (from s1 or from s2) at each position."],
  hiddenClues: ["dp[i][j] = (dp[i-1][j] AND s1[i-1]==s3[i+j-1]) OR (dp[i][j-1] AND s2[j-1]==s3[i+j-1]).", "dp[0][0]=true (empty+empty=empty)."],
  constraints: ["0 ≤ s1.length, s2.length ≤ 100", "0 ≤ s3.length ≤ 200"],
  examples: [
    {
      input: 's1 = "aabcc", s2 = "dbbca", s3 = "aadbbcbcac"',
      output: "true",
      explanation: "s3 can be formed by interleaving characters from s1 and s2 while preserving each's order.",
    },
  ],
  edgeCases: ["s3 length mismatch → immediately false", "One of s1/s2 is empty → s3 must exactly equal the other"],
  interviewerFocus: ["Why check length first?", "Explain the two-source recurrence."],
  whyBruteFirst: "Brute: recursive exploration of all interleaving choices without caching = O(2^(m+n)). DP: O(m×n) bottom-up.",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — Naive Recursion",
      intuition: "Recursively try matching the next character of s3 with either the next character of s1 or s2.",
      whyBeginners: "At each position in s3, ask: 'could this character have come from s1? Could it have come from s2?' Try both paths.",
      theory: "O(2^(m+n)): exponential without memoization.",
      logicSteps: ["canInterleave(i,j): if i==m and j==n, return true (fully consumed both)", "Try: if s1[i]==s3[i+j] and canInterleave(i+1,j), return true", "Try: if s2[j]==s3[i+j] and canInterleave(i,j+1), return true"],
      code: `boolean isInterleave(String s1, String s2, String s3) {
    if (s1.length() + s2.length() != s3.length()) return false;
    return canInterleave(s1, s2, s3, 0, 0);
}

private boolean canInterleave(String s1, String s2, String s3, int i, int j) {
    if (i == s1.length() && j == s2.length()) return true;

    boolean fromS1 = i < s1.length() && s1.charAt(i) == s3.charAt(i + j) &&
                      canInterleave(s1, s2, s3, i + 1, j);
    boolean fromS2 = j < s2.length() && s2.charAt(j) == s3.charAt(i + j) &&
                      canInterleave(s1, s2, s3, i, j + 1);

    return fromS1 || fromS2;
}`,
      codeAnnotations: [],
      dryRun: [],
      timeComplexity: "O(2^(m+n))",
      timeWhy: "Exponential branching without caching.",
      spaceComplexity: "O(m+n)",
      spaceWhy: "Recursion stack.",
      weaknesses: ["Recalculates the same (i,j) states many times."],
      mistakes: [],
      quiz: {
        question: "Can we cache overlapping (i,j) states?",
        options: ["No", "Yes, using DP (memoization or bottom-up)", "Maybe", "Unlikely"],
        answer: 1,
      },
    },
    {
      level: "optimal",
      title: "Optimal — Bottom-Up 2D DP",
      intuition: "dp[i][j] represents: can first i chars of s1 + first j chars of s2 interleave to form first (i+j) chars of s3? Build this table considering both possible sources at each step.",
      whyBeginners: "For each combination of 'how much of s1 used' and 'how much of s2 used', check: did the LAST character come from s1 (and was everything before valid)? Or did it come from s2 (and was everything before THAT valid)?",
      theory: "O(m×n) time and space.",
      logicSteps: [
        "dp[0][0] = true (both empty, forms empty s3 prefix)",
        "For each (i,j): dp[i][j] = (dp[i-1][j] AND s1[i-1]==s3[i+j-1]) OR (dp[i][j-1] AND s2[j-1]==s3[i+j-1])",
        "Return dp[m][n]",
      ],
      code: `boolean isInterleave(String s1, String s2, String s3) {
    int m = s1.length(), n = s2.length();
    if (m + n != s3.length()) return false;

    boolean[][] dp = new boolean[m + 1][n + 1];
    dp[0][0] = true;

    for (int i = 0; i <= m; i++) {
        for (int j = 0; j <= n; j++) {
            if (i == 0 && j == 0) continue;  // Already set

            boolean fromS1 = i > 0 && dp[i - 1][j] && s1.charAt(i - 1) == s3.charAt(i + j - 1);
            boolean fromS2 = j > 0 && dp[i][j - 1] && s2.charAt(j - 1) == s3.charAt(i + j - 1);

            dp[i][j] = fromS1 || fromS2;
        }
    }

    return dp[m][n];
}`,
      codeAnnotations: [
        {
          line: "boolean fromS1 = i > 0 && dp[i - 1][j] && s1.charAt(i - 1) == s3.charAt(i + j - 1)",
          why: "Could the current s3 character have come from s1, GIVEN that everything before was already validly interleaved?",
        },
        {
          line: "boolean fromS2 = j > 0 && dp[i][j - 1] && s2.charAt(j - 1) == s3.charAt(i + j - 1)",
          why: "Same check, but for s2 as the source of the current character.",
        },
      ],
      dryRun: [
        {
          label: 's1 = "ab", s2 = "cd", s3 = "acbd"',
          lines: [
            "dp[0][0]=true",
            "",
            "dp[1][0]: fromS1: dp[0][0]=true AND s1[0]='a'==s3[0]='a'? YES → dp[1][0]=true",
            "dp[0][1]: fromS2: dp[0][0]=true AND s2[0]='c'==s3[0]='a'? NO → dp[0][1]=false",
            "",
            "dp[1][1]: fromS1: dp[0][1]=false, skip. fromS2: dp[1][0]=true AND s2[0]='c'==s3[1]='c'? YES → dp[1][1]=true",
            "",
            "dp[2][1]: fromS1: dp[1][1]=true AND s1[1]='b'==s3[2]='b'? YES → dp[2][1]=true",
            "",
            "dp[2][2]: fromS1: dp[1][2] (need to compute)... fromS2: dp[2][1]=true AND s2[1]='d'==s3[3]='d'? YES → dp[2][2]=true",
            "",
            "Return dp[2][2]=true ✓",
          ],
        },
      ],
      timeComplexity: "O(m × n)",
      timeWhy: "Fill every cell in the DP table once.",
      spaceComplexity: "O(m × n)",
      spaceWhy: "Full 2D boolean table.",
      weaknesses: ["Can optimize space to O(n) with rolling array technique."],
      mistakes: [
        {
          bug: "Used wrong index for s3 (e.g., s3.charAt(i+j) instead of s3.charAt(i+j-1))",
          why: "Off-by-one: when considering dp[i][j], we're checking the (i+j)th character overall, which is index (i+j-1) in 0-indexed s3.",
        },
        {
          bug: "Didn't check length equality first",
          why: "If lengths don't add up, it's immediately impossible - save wasted computation.",
        },
      ],
      quiz: {
        question: "Why check s1.length()+s2.length()==s3.length() first?",
        options: ["Not necessary", "If lengths don't match, interleaving is impossible regardless of content", "Performance optimization only", "Arbitrary check"],
        answer: 1,
      },
      pausePrompt: "Trace isInterleave('aa','ab','aaba') by hand using the DP table.",
    },
  ],
  visualSummary: "Brute: naive recursion O(2^(m+n)). Optimal: 2D DP table O(m×n).",
  fixTheCode: {
    brokenCode: `boolean isInterleave(String s1, String s2, String s3) {
    int m = s1.length(), n = s2.length();
    // BUG: missing length check!

    boolean[][] dp = new boolean[m + 1][n + 1];
    dp[0][0] = true;

    for (int i = 0; i <= m; i++) {
        for (int j = 0; j <= n; j++) {
            if (i == 0 && j == 0) continue;
            boolean fromS1 = i > 0 && dp[i - 1][j] && s1.charAt(i - 1) == s3.charAt(i + j - 1);
            boolean fromS2 = j > 0 && dp[i][j - 1] && s2.charAt(j - 1) == s3.charAt(i + j - 1);
            dp[i][j] = fromS1 || fromS2;
        }
    }

    return dp[m][n];
}`,
    bugs: [
      "Missing the length equality check at the start.",
      "If s3's length doesn't match s1.length()+s2.length(), accessing s3.charAt(i+j-1) could throw StringIndexOutOfBoundsException.",
    ],
    fixedCode: `boolean isInterleave(String s1, String s2, String s3) {
    int m = s1.length(), n = s2.length();
    if (m + n != s3.length()) return false;  // FIX: check length first

    boolean[][] dp = new boolean[m + 1][n + 1];
    dp[0][0] = true;

    for (int i = 0; i <= m; i++) {
        for (int j = 0; j <= n; j++) {
            if (i == 0 && j == 0) continue;
            boolean fromS1 = i > 0 && dp[i - 1][j] && s1.charAt(i - 1) == s3.charAt(i + j - 1);
            boolean fromS2 = j > 0 && dp[i][j - 1] && s2.charAt(j - 1) == s3.charAt(i + j - 1);
            dp[i][j] = fromS1 || fromS2;
        }
    }

    return dp[m][n];
}`,
    debugSteps: [
      "Broken: crashes with StringIndexOutOfBoundsException when lengths don't match",
      "Fixed: safely returns false immediately for mismatched lengths",
    ],
  },
  timedMinutes: 30,
  timedPrompt: "Code the interleaving string DP in 30 minutes.",
  masteryQuiz: [
    {
      category: "concept",
      question: "What does dp[i][j] represent?",
      options: ["Length of match", "Whether first i chars of s1 + first j chars of s2 can form first (i+j) chars of s3", "Character comparison", "Random state"],
      answer: 1,
    },
    {
      category: "technique",
      question: "Why check length equality first?",
      options: ["Not necessary", "If lengths don't match, interleaving is impossible - avoids wasted work and out-of-bounds errors", "Style", "Random check"],
      answer: 1,
    },
  ],
  takeaways: [
    "dp[i][j] tracks whether s1's first i and s2's first j chars can interleave to form s3's first i+j chars.",
    "Check length equality first as a quick impossibility filter.",
    "Two-source recurrence: character could have come from s1 OR s2.",
  ],
  relatedPatterns: [
    "Longest Common Subsequence (similar 2D string DP structure)",
    "Edit Distance (similar 2D string DP structure)",
  ],
};
