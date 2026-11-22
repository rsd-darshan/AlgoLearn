import type { GrindProblemContent } from "../types";

export const regularExpressionMatchingGrind: GrindProblemContent = {
  slug: "regular-expression-matching",
  pattern: "String DP",
  dataStructures: ["2D Dynamic Programming", "String"],
  depth: "full",
  realWorldAnalogy: "A simplified regex engine supporting '.' (matches any single character) and '*' (matches zero or more of the PRECEDING character). Like checking if 'a*b' matches 'aaab' - the '*' means 'a' can repeat any number of times (including zero) before requiring 'b'.",
  analogy: "Given a string s and pattern p with support for '.' (any char) and '*' (zero or more of preceding element), determine if p matches the ENTIRE string s.",
  intuition: "dp[i][j] = does first i chars of s match first j chars of p? Handle '*' specially: it can mean 'use zero of the preceding element' (skip both pattern chars) OR 'use one more of the preceding element' (if it matches current s character).",
  whyTricky: ["'*' applies to the PRECEDING pattern character, not itself - must look back one position in the pattern.", "'*' has two behaviors: match zero occurrences (skip 2 pattern chars) OR match one more occurrence (if current chars align) - both must be considered.", "Must match the ENTIRE string, not just a prefix."],
  hiddenClues: ["If p[j-1]=='.': matches any single character.", "If p[j-1]=='*': dp[i][j] = dp[i][j-2] (zero occurrences) OR (if s[i-1] matches p[j-2]) dp[i-1][j] (one more occurrence)."],
  constraints: ["1 ≤ s.length ≤ 20", "1 ≤ p.length ≤ 20", "p contains only lowercase letters, '.', and '*'"],
  examples: [
    {
      input: 's = "aa", p = "a*"',
      output: "true",
      explanation: "'a*' means zero or more 'a's - matches 'aa' with two repetitions.",
    },
    {
      input: 's = "mississippi", p = "mis*is*p*."',
      output: "false",
      explanation: "The pattern doesn't align with the full string despite partial matches.",
    },
  ],
  edgeCases: ["Empty pattern matching empty string → true", "Pattern like 'a*' matching empty string → true (zero occurrences)"],
  interviewerFocus: ["Explain both behaviors of '*' precisely.", "Why must we handle '*' by looking back TWO pattern positions?"],
  whyBruteFirst: "Brute: recursive exploration of all matching possibilities without caching = O(2^(m+n)). DP: O(m×n) bottom-up.",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — Naive Recursion",
      intuition: "Recursively check character-by-character match, handling '.' and '*' with their special recursive behaviors.",
      whyBeginners: "At each position, check if current characters 'match' (considering '.'), and if the NEXT pattern character is '*', handle its special zero-or-more logic recursively.",
      theory: "O(2^(m+n)): exponential without memoization due to overlapping subproblems.",
      logicSteps: ["isMatch(i,j): if j==p.length, return i==s.length", "Check firstMatch: i<s.length AND (p[j]==s[i] OR p[j]=='.')", "If next pattern char is '*': try zero occurrences (isMatch(i,j+2)) OR (if firstMatch) one more (isMatch(i+1,j))", "Else: return firstMatch AND isMatch(i+1,j+1)"],
      code: `boolean isMatch(String s, String p) {
    return match(s, p, 0, 0);
}

private boolean match(String s, String p, int i, int j) {
    if (j == p.length()) return i == s.length();

    boolean firstMatch = i < s.length() &&
        (p.charAt(j) == s.charAt(i) || p.charAt(j) == '.');

    if (j + 1 < p.length() && p.charAt(j + 1) == '*') {
        return match(s, p, i, j + 2) ||               // Zero occurrences
               (firstMatch && match(s, p, i + 1, j));  // One more occurrence
    } else {
        return firstMatch && match(s, p, i + 1, j + 1);
    }
}`,
      codeAnnotations: [],
      dryRun: [],
      timeComplexity: "O(2^(m+n))",
      timeWhy: "Exponential without memoization.",
      spaceComplexity: "O(m+n)",
      spaceWhy: "Recursion stack.",
      weaknesses: ["Recalculates overlapping (i,j) states many times."],
      mistakes: [],
      quiz: {
        question: "What are the two behaviors of '*'?",
        options: ["Match exactly once, or twice", "Match ZERO occurrences of preceding char, OR one MORE occurrence", "Always matches everything", "Only matches zero occurrences"],
        answer: 1,
      },
    },
    {
      level: "optimal",
      title: "Optimal — Bottom-Up 2D DP",
      intuition: "Build dp[i][j] = does s[0..i) match p[0..j)? Handle '*' by checking BOTH: skip it entirely (zero occurrences) OR use it one more time (if current chars align).",
      whyBeginners: "For each position, figure out if everything matches so far. When you hit a '*' in the pattern, you have two options to consider: 'pretend that whole X* part isn't there' or 'the current letter matches X, so let's use one more X and stay at this pattern position for the next letter'.",
      theory: "O(m×n) time and space.",
      logicSteps: [
        "dp[0][0]=true (empty matches empty)",
        "dp[0][j] for '*' patterns that can match empty: dp[0][j]=dp[0][j-2] if p[j-1]=='*'",
        "For each (i,j): if p[j-1]=='*': dp[i][j] = dp[i][j-2] (zero) OR (charMatch && dp[i-1][j]) (one more)",
        "Else: dp[i][j] = charMatch && dp[i-1][j-1]",
      ],
      code: `boolean isMatch(String s, String p) {
    int m = s.length(), n = p.length();
    boolean[][] dp = new boolean[m + 1][n + 1];
    dp[0][0] = true;

    // Handle patterns like a*, a*b*, a*b*c* that can match empty string
    for (int j = 1; j <= n; j++) {
        if (p.charAt(j - 1) == '*') {
            dp[0][j] = dp[0][j - 2];
        }
    }

    for (int i = 1; i <= m; i++) {
        for (int j = 1; j <= n; j++) {
            char pc = p.charAt(j - 1);

            if (pc == '*') {
                // Zero occurrences of preceding element
                dp[i][j] = dp[i][j - 2];

                // One more occurrence, if preceding element matches current s char
                char precedingChar = p.charAt(j - 2);
                if (precedingChar == '.' || precedingChar == s.charAt(i - 1)) {
                    dp[i][j] = dp[i][j] || dp[i - 1][j];
                }
            } else {
                boolean charMatch = pc == '.' || pc == s.charAt(i - 1);
                dp[i][j] = charMatch && dp[i - 1][j - 1];
            }
        }
    }

    return dp[m][n];
}`,
      codeAnnotations: [
        {
          line: "dp[i][j] = dp[i][j - 2]",
          why: "Zero occurrences: completely ignore 'X*', jump back 2 positions in the pattern.",
        },
        {
          line: "if (precedingChar == '.' || precedingChar == s.charAt(i - 1)) dp[i][j] = dp[i][j] || dp[i - 1][j]",
          why: "One more occurrence: current s character matches the element before '*', so consume it and STAY at the same pattern position (since '*' can repeat).",
        },
      ],
      dryRun: [
        {
          label: 's = "aa", p = "a*"',
          lines: [
            "dp[0][0]=true",
            "dp[0][1]: p[0]='a', not '*', stays false",
            "dp[0][2]: p[1]='*', dp[0][2]=dp[0][0]=true (zero a's matches empty)",
            "",
            "dp[1][2]: p[1]='*', precedingChar='a'",
            "  Zero: dp[1][2]=dp[1][0]=false",
            "  One more: precedingChar='a'==s[0]='a'? YES → dp[1][2]=dp[1][2]||dp[0][2]=true",
            "",
            "dp[2][2]: p[1]='*', precedingChar='a'",
            "  Zero: dp[2][2]=dp[2][0]=false",
            "  One more: 'a'==s[1]='a'? YES → dp[2][2]=dp[2][2]||dp[1][2]=true",
            "",
            "Return dp[2][2]=true ✓",
          ],
        },
      ],
      timeComplexity: "O(m × n)",
      timeWhy: "Fill every cell in the DP table once.",
      spaceComplexity: "O(m × n)",
      spaceWhy: "Full 2D boolean table.",
      weaknesses: ["Complex logic with multiple special cases for '*' - among the trickiest string DP problems."],
      mistakes: [
        {
          bug: "Forgot to handle dp[0][j] initialization for patterns like 'a*b*' matching empty string",
          why: "Without this, valid empty-string matches would be incorrectly marked false.",
        },
        {
          bug: "Used dp[i-1][j-1] instead of dp[i-1][j] for the 'one more occurrence' case",
          why: "Since '*' can match multiple repetitions, consuming one more character should STAY at the same pattern position (j), not advance past it.",
        },
      ],
      quiz: {
        question: "For the 'one more occurrence' case with '*', why use dp[i-1][j] not dp[i-1][j-1]?",
        options: ["Arbitrary", "Since '*' allows repeated matches, we stay at the SAME pattern position after consuming one more source character", "Typo in most solutions", "Both work identically"],
        answer: 1,
      },
      pausePrompt: "Trace isMatch('aab', 'c*a*b') - a classic tricky case with a leading zero-match '*'.",
    },
  ],
  visualSummary: "Brute: naive recursion O(2^(m+n)). Optimal: 2D DP table O(m×n).",
  fixTheCode: {
    brokenCode: `boolean isMatch(String s, String p) {
    int m = s.length(), n = p.length();
    boolean[][] dp = new boolean[m + 1][n + 1];
    dp[0][0] = true;
    // BUG: missing dp[0][j] initialization for patterns matching empty string!

    for (int i = 1; i <= m; i++) {
        for (int j = 1; j <= n; j++) {
            char pc = p.charAt(j - 1);
            if (pc == '*') {
                dp[i][j] = dp[i][j - 2];
                char precedingChar = p.charAt(j - 2);
                if (precedingChar == '.' || precedingChar == s.charAt(i - 1)) {
                    dp[i][j] = dp[i][j] || dp[i - 1][j];
                }
            } else {
                boolean charMatch = pc == '.' || pc == s.charAt(i - 1);
                dp[i][j] = charMatch && dp[i - 1][j - 1];
            }
        }
    }

    return dp[m][n];
}`,
    bugs: [
      "Missing the dp[0][j] initialization loop for patterns like 'a*' or 'a*b*c*' that can match an empty string.",
      "Without this, s='' with p='a*' would incorrectly return false instead of true.",
    ],
    fixedCode: `boolean isMatch(String s, String p) {
    int m = s.length(), n = p.length();
    boolean[][] dp = new boolean[m + 1][n + 1];
    dp[0][0] = true;

    for (int j = 1; j <= n; j++) {  // FIX: handle empty-string matches
        if (p.charAt(j - 1) == '*') {
            dp[0][j] = dp[0][j - 2];
        }
    }

    for (int i = 1; i <= m; i++) {
        for (int j = 1; j <= n; j++) {
            char pc = p.charAt(j - 1);
            if (pc == '*') {
                dp[i][j] = dp[i][j - 2];
                char precedingChar = p.charAt(j - 2);
                if (precedingChar == '.' || precedingChar == s.charAt(i - 1)) {
                    dp[i][j] = dp[i][j] || dp[i - 1][j];
                }
            } else {
                boolean charMatch = pc == '.' || pc == s.charAt(i - 1);
                dp[i][j] = charMatch && dp[i - 1][j - 1];
            }
        }
    }

    return dp[m][n];
}`,
    debugSteps: [
      "Broken: isMatch('', 'a*') incorrectly returns false",
      "Fixed: correctly returns true, recognizing 'a*' can match zero 'a's (empty string)",
    ],
  },
  timedMinutes: 40,
  timedPrompt: "Code Regular Expression Matching 2D DP in 40 minutes. This is one of the hardest string DP problems!",
  masteryQuiz: [
    {
      category: "concept",
      question: "What does '*' mean in this simplified regex?",
      options: ["Matches literal asterisk", "Zero or more of the PRECEDING element", "Matches end of string", "One or more repetitions"],
      answer: 1,
    },
    {
      category: "technique",
      question: "For 'one more occurrence' with '*', which DP cell do we reference?",
      options: ["dp[i-1][j-1]", "dp[i-1][j] (stay at same pattern position)", "dp[i][j-1]", "dp[i-2][j]"],
      answer: 1,
    },
  ],
  takeaways: [
    "'*' has two behaviors: zero occurrences (skip 2 pattern chars) or one more (stay at same pattern position).",
    "Must initialize dp[0][j] for patterns that can match empty string.",
    "This is genuinely one of the harder DP problems - the '*' logic requires careful case analysis.",
  ],
  relatedPatterns: [
    "Wildcard Matching (similar problem with different wildcard semantics)",
    "Edit Distance (similar 2D string DP structure)",
  ],
};
