import type { GrindProblemContent } from "../types";

export const editDistanceGrind: GrindProblemContent = {
  slug: "edit-distance",
  pattern: "String DP",
  dataStructures: ["2D Dynamic Programming", "String"],
  depth: "full",
  realWorldAnalogy: "Spell-checkers calculate how many single-letter edits (insert, delete, replace) turn your typo into the correct word - fewer edits means a better suggestion. This is exactly that calculation between any two words.",
  analogy: "Given two words, find the minimum number of operations (insert, delete, replace) to convert word1 into word2.",
  intuition: "dp[i][j] = min edits to convert first i chars of word1 into first j chars of word2. If characters match, no edit needed (diagonal). If not, take the best of insert/delete/replace, each costing 1 + a smaller subproblem.",
  whyTricky: ["Three possible operations, each mapping to a DIFFERENT DP transition direction.", "Matching characters means NO cost, but you still move diagonally (unlike LCS which specifically counts matches)."],
  hiddenClues: ["If chars match: dp[i][j]=dp[i-1][j-1] (free, no edit).", "If not: dp[i][j]=1+min(dp[i-1][j] [delete], dp[i][j-1] [insert], dp[i-1][j-1] [replace])."],
  constraints: ["0 ≤ word1.length, word2.length ≤ 500"],
  examples: [
    {
      input: 'word1 = "horse", word2 = "ros"',
      output: "3",
      explanation: "horse→rorse(replace h→r)→rose(delete r)→ros(delete e). 3 operations.",
    },
  ],
  edgeCases: ["One string empty → length of the other (all inserts or all deletes)", "Identical strings → 0"],
  interviewerFocus: ["Explain each of the three operations' DP transition.", "Why does matching mean 'no cost' but still requires the diagonal move?"],
  whyBruteFirst: "Brute: recursive exploration of all edit sequences without caching = O(3^(m+n)). DP: O(m×n) bottom-up.",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — Naive Recursion",
      intuition: "Recursively try all three operations (insert, delete, replace) OR matching (if chars equal), tracking minimum edits.",
      whyBeginners: "At each pair of positions, if letters match, move both forward for free. Otherwise, try all three possible fixes and see which leads to the fewest total edits.",
      theory: "O(3^(m+n)): exponential branching without memoization.",
      logicSteps: ["minEdits(i,j): if i==0, return j (insert all remaining). If j==0, return i (delete all remaining)", "If word1[i-1]==word2[j-1]: return minEdits(i-1,j-1) (free)", "Else: return 1+min(minEdits(i-1,j), minEdits(i,j-1), minEdits(i-1,j-1))"],
      code: `int minDistance(String word1, String word2) {
    return editDist(word1, word2, word1.length(), word2.length());
}

private int editDist(String w1, String w2, int i, int j) {
    if (i == 0) return j;
    if (j == 0) return i;

    if (w1.charAt(i - 1) == w2.charAt(j - 1)) {
        return editDist(w1, w2, i - 1, j - 1);
    }

    return 1 + Math.min(editDist(w1, w2, i - 1, j),      // delete
                Math.min(editDist(w1, w2, i, j - 1),      // insert
                         editDist(w1, w2, i - 1, j - 1))); // replace
}`,
      codeAnnotations: [],
      dryRun: [],
      timeComplexity: "O(3^(m+n))",
      timeWhy: "Exponential branching without caching.",
      spaceComplexity: "O(m+n)",
      spaceWhy: "Recursion stack.",
      weaknesses: ["Recalculates overlapping (i,j) subproblems repeatedly."],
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
      intuition: "Build dp[i][j] = min edits to convert first i chars of word1 to first j chars of word2. Base cases handle one string being empty (all inserts/deletes). Otherwise, match is free, mismatch costs 1 + best of three operations.",
      whyBeginners: "Build up the answer character by character: if this pair of letters already matches, no work needed here. Otherwise, figure out the cheapest of three options: delete a letter, insert a letter, or swap a letter.",
      theory: "O(m×n) time and space.",
      logicSteps: [
        "dp[i][0]=i (delete all i characters), dp[0][j]=j (insert all j characters)",
        "For each (i,j): if match, dp[i][j]=dp[i-1][j-1]",
        "Else: dp[i][j]=1+min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1])",
      ],
      code: `int minDistance(String word1, String word2) {
    int m = word1.length(), n = word2.length();
    int[][] dp = new int[m + 1][n + 1];

    // Base cases
    for (int i = 0; i <= m; i++) dp[i][0] = i;
    for (int j = 0; j <= n; j++) dp[0][j] = j;

    for (int i = 1; i <= m; i++) {
        for (int j = 1; j <= n; j++) {
            if (word1.charAt(i - 1) == word2.charAt(j - 1)) {
                dp[i][j] = dp[i - 1][j - 1];  // Match: free
            } else {
                dp[i][j] = 1 + Math.min(dp[i - 1][j],       // Delete
                            Math.min(dp[i][j - 1],           // Insert
                                     dp[i - 1][j - 1]));      // Replace
            }
        }
    }

    return dp[m][n];
}`,
      codeAnnotations: [
        {
          line: "for (int i = 0; i <= m; i++) dp[i][0] = i",
          why: "Converting word1's first i chars to empty string requires i deletions.",
        },
        {
          line: "if (word1.charAt(i - 1) == word2.charAt(j - 1)) dp[i][j] = dp[i - 1][j - 1]",
          why: "Characters match - no edit needed, inherit the diagonal's answer directly.",
        },
        {
          line: "dp[i][j] = 1 + Math.min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1])",
          why: "Mismatch: try deleting from word1 (dp[i-1][j]), inserting into word1 (dp[i][j-1]), or replacing (dp[i-1][j-1]) - take the cheapest.",
        },
      ],
      dryRun: [
        {
          label: 'word1 = "horse", word2 = "ros"',
          lines: [
            "Base: dp[i][0]=i for i=0..5, dp[0][j]=j for j=0..3",
            "",
            "dp[1][1]: 'h' vs 'r', no match. dp=1+min(dp[0][1]=1,dp[1][0]=1,dp[0][0]=0)=1",
            "dp[2][1]: 'o' vs 'r', no match. dp=1+min(dp[1][1]=1,dp[2][0]=2,dp[1][0]=1)=2",
            "dp[2][2]: 'o' vs 'o', match! dp=dp[1][1]=1",
            "dp[3][2]: 'r' vs 'o', no match. dp=1+min(dp[2][2]=1,dp[3][1]=?,dp[2][1]=2)=2",
            "dp[3][3]: 'r' vs 's', no match... continuing similarly",
            "",
            "Eventually dp[5][3]=3 ✓",
          ],
        },
      ],
      timeComplexity: "O(m × n)",
      timeWhy: "Fill every cell in the DP table once.",
      spaceComplexity: "O(m × n)",
      spaceWhy: "Full 2D table (can optimize to O(min(m,n)) with rolling array).",
      weaknesses: ["Can optimize space with rolling array technique."],
      mistakes: [
        {
          bug: "Forgot the base cases (dp[i][0] and dp[0][j])",
          why: "Without these, the recurrence has nothing to build from - would give wrong results at boundaries.",
        },
        {
          bug: "Used dp[i-1][j-1]+1 for match case instead of dp[i-1][j-1] directly",
          why: "Matching characters cost NOTHING - no edit operation performed, so no +1.",
        },
      ],
      quiz: {
        question: "Why does a matching character cost 0 (not 1)?",
        options: ["Arbitrary rule", "No edit operation was needed - the characters already agree, so we just move past them", "Bug in most solutions", "Convention only"],
        answer: 1,
      },
      pausePrompt: "Trace minDistance('intention', 'execution') step by step (or at least the first few cells).",
    },
  ],
  visualSummary: "Brute: naive recursion O(3^(m+n)). Optimal: 2D DP table O(m×n).",
  fixTheCode: {
    brokenCode: `int minDistance(String word1, String word2) {
    int m = word1.length(), n = word2.length();
    int[][] dp = new int[m + 1][n + 1];
    // BUG: missing base case initialization!

    for (int i = 1; i <= m; i++) {
        for (int j = 1; j <= n; j++) {
            if (word1.charAt(i - 1) == word2.charAt(j - 1)) {
                dp[i][j] = dp[i - 1][j - 1];
            } else {
                dp[i][j] = 1 + Math.min(dp[i - 1][j], Math.min(dp[i][j - 1], dp[i - 1][j - 1]));
            }
        }
    }

    return dp[m][n];
}`,
    bugs: [
      "Doesn't initialize dp[i][0]=i and dp[0][j]=j base cases.",
      "These default to 0 in Java, causing incorrect results at the boundaries that then propagate throughout the table.",
    ],
    fixedCode: `int minDistance(String word1, String word2) {
    int m = word1.length(), n = word2.length();
    int[][] dp = new int[m + 1][n + 1];

    for (int i = 0; i <= m; i++) dp[i][0] = i;  // FIX
    for (int j = 0; j <= n; j++) dp[0][j] = j;  // FIX

    for (int i = 1; i <= m; i++) {
        for (int j = 1; j <= n; j++) {
            if (word1.charAt(i - 1) == word2.charAt(j - 1)) {
                dp[i][j] = dp[i - 1][j - 1];
            } else {
                dp[i][j] = 1 + Math.min(dp[i - 1][j], Math.min(dp[i][j - 1], dp[i - 1][j - 1]));
            }
        }
    }

    return dp[m][n];
}`,
    debugSteps: [
      "Broken: gives incorrect (usually too small) edit distances due to missing boundary initialization",
      "Fixed: correctly initializes base cases, producing accurate edit distances",
    ],
  },
  timedMinutes: 30,
  timedPrompt: "Code Edit Distance 2D DP in 30 minutes. Classic hard string DP problem.",
  masteryQuiz: [
    {
      category: "concept",
      question: "What are the three operations considered?",
      options: ["Sort, reverse, rotate", "Insert, delete, replace", "Add, subtract, multiply", "Split, merge, copy"],
      answer: 1,
    },
    {
      category: "technique",
      question: "Why does a character match cost 0, not 1?",
      options: ["Bug", "No edit was actually performed - characters already agree", "Arbitrary", "Always costs 1"],
      answer: 1,
    },
  ],
  takeaways: [
    "dp[i][j] = min edits to convert word1's first i chars to word2's first j chars.",
    "Match: free (dp[i-1][j-1]). Mismatch: 1 + min(delete, insert, replace).",
    "Base cases: converting to/from empty string costs the full length (all inserts or deletes).",
  ],
  relatedPatterns: [
    "Longest Common Subsequence (similar 2D string DP, different operation)",
    "Interleaving String (similar 2D string DP structure)",
  ],
};
