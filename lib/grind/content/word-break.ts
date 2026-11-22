import type { GrindProblemContent } from "../types";

export const wordBreakGrind: GrindProblemContent = {
  slug: "word-break",
  pattern: "DP",
  dataStructures: ["Dynamic Programming", "HashSet"],
  depth: "full",
  realWorldAnalogy: "Checking if a long string of letters (with no spaces) can be split into valid dictionary words, like 'leetcode' → 'leet'+'code'. At each position, check: can I form a valid word ending HERE, given that everything before it was already successfully split?",
  analogy: "Given a string and a dictionary of words, determine if the string can be segmented into a sequence of one or more dictionary words.",
  intuition: "dp[i] = true if the substring s[0..i) can be fully segmented into dictionary words. dp[i] is true if there's SOME split point j where dp[j] is true AND s[j..i) is a valid word.",
  whyTricky: ["Words CAN be reused multiple times (unlike some other partition problems).", "Must check all possible split points j for each ending position i, not just one."],
  hiddenClues: ["dp[0]=true (empty string is trivially 'segmented').", "dp[i] = true if ANY j<i has dp[j]=true AND s[j..i) is in the dictionary.", "Use a HashSet for O(1) word lookup."],
  constraints: ["1 ≤ s.length ≤ 300", "1 ≤ wordDict.length ≤ 1000"],
  examples: [
    {
      input: 's = "leetcode", wordDict = ["leet","code"]',
      output: "true",
      explanation: "'leetcode' = 'leet' + 'code'.",
    },
    {
      input: 's = "catsandog", wordDict = ["cats","dog","sand","and","cat"]',
      output: "false",
      explanation: "No valid segmentation exists ('catsandog' leaves 'og' unmatched).",
    },
  ],
  edgeCases: ["Empty string → true (trivially segmented)", "Single word matching entire string → true"],
  interviewerFocus: ["Why check ALL split points j, not just the last one?", "How does this differ from Combination Sum-style backtracking?"],
  whyBruteFirst: "Brute: recursive exploration of all split points without caching = O(2^n). DP: O(n²) with memoization/bottom-up.",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — Naive Recursion",
      intuition: "Recursively try every possible split point, checking if the prefix is a valid word and the remainder can also be segmented.",
      whyBeginners: "At each position, try cutting off a valid word, then recursively check if the REST can also be broken into valid words.",
      theory: "O(2^n): exponential due to overlapping subproblems recalculated repeatedly.",
      logicSteps: ["canBreak(start): if start==s.length, return true", "For each end>start: if s[start..end) is valid word AND canBreak(end), return true", "If no valid split works, return false"],
      code: `boolean wordBreak(String s, List<String> wordDict) {
    Set<String> dict = new HashSet<>(wordDict);
    return canBreak(s, 0, dict);
}

private boolean canBreak(String s, int start, Set<String> dict) {
    if (start == s.length()) return true;

    for (int end = start + 1; end <= s.length(); end++) {
        String word = s.substring(start, end);
        if (dict.contains(word) && canBreak(s, end, dict)) {
            return true;
        }
    }

    return false;
}`,
      codeAnnotations: [],
      dryRun: [],
      timeComplexity: "O(2^n)",
      timeWhy: "Exponential without memoization - same 'start' position explored repeatedly through different paths.",
      spaceComplexity: "O(n)",
      spaceWhy: "Recursion stack.",
      weaknesses: ["Recalculates the same subproblems (same start index) many times."],
      mistakes: [],
      quiz: {
        question: "What subproblem gets recalculated repeatedly?",
        options: ["Nothing", "canBreak(start) for the same start value, reached via different paths", "The dictionary lookup", "String length"],
        answer: 1,
      },
    },
    {
      level: "optimal",
      title: "Optimal — Bottom-Up DP",
      intuition: "Build dp[i] = true if s[0..i) can be segmented. For each i, check all possible last-word start points j.",
      whyBeginners: "For each ending position, ask: 'is there some earlier point where everything before was already valid, AND the piece from there to here is a dictionary word?'",
      theory: "O(n² ) time: n positions, each checking up to n possible split points.",
      logicSteps: [
        "dp array size n+1, dp[0]=true",
        "For each i from 1 to n: for each j from 0 to i-1: if dp[j] AND s[j..i) in dict, set dp[i]=true, break",
        "Return dp[n]",
      ],
      code: `boolean wordBreak(String s, List<String> wordDict) {
    Set<String> dict = new HashSet<>(wordDict);
    int n = s.length();
    boolean[] dp = new boolean[n + 1];
    dp[0] = true;

    for (int i = 1; i <= n; i++) {
        for (int j = 0; j < i; j++) {
            if (dp[j] && dict.contains(s.substring(j, i))) {
                dp[i] = true;
                break;  // Found a valid split, no need to check more
            }
        }
    }

    return dp[n];
}`,
      codeAnnotations: [
        {
          line: "dp[0] = true",
          why: "Base case: empty prefix is trivially segmentable.",
        },
        {
          line: "if (dp[j] && dict.contains(s.substring(j, i)))",
          why: "Check: was everything before j already valid, AND is THIS piece (j to i) a dictionary word?",
        },
        {
          line: "dp[i] = true; break",
          why: "Once we find ONE valid way to reach i, that's enough - no need to check other split points.",
        },
      ],
      dryRun: [
        {
          label: 's = "leetcode", wordDict = ["leet","code"]',
          lines: [
            "dp[0]=true",
            "i=1..3: no valid words yet (checking 'l','le','lee' etc, none match)",
            "i=4: j=0, s[0..4)='leet', dict contains it AND dp[0]=true → dp[4]=true",
            "i=5..7: checking combos, none work yet with dp[4]",
            "i=8: j=4, s[4..8)='code', dict contains it AND dp[4]=true → dp[8]=true",
            "Return dp[8]=true (n=8, full string length) ✓",
          ],
        },
      ],
      timeComplexity: "O(n²)",
      timeWhy: "For each of n ending positions, check up to n split points; substring creation is O(n), giving O(n³) worst case, or O(n²) with efficient substring handling.",
      spaceComplexity: "O(n)",
      spaceWhy: "DP boolean array plus HashSet for dictionary.",
      weaknesses: ["Substring operations can add extra overhead; can optimize with fixed word-length checks if dictionary words are short."],
      mistakes: [
        {
          bug: "Forgot dp[0] = true base case",
          why: "Without it, NOTHING would ever be considered 'reachable', since the recurrence depends on this base case.",
        },
        {
          bug: "Checked s.substring(i, j) instead of s.substring(j, i)",
          why: "Substring arguments must be in the correct order: (start, end) where start < end.",
        },
      ],
      quiz: {
        question: "Why is dp[0] = true the critical base case?",
        options: ["Arbitrary", "Empty prefix is trivially segmented, and every other dp[i] builds on this via the recurrence", "Not actually needed", "Just a convention"],
        answer: 1,
      },
      pausePrompt: "Trace wordBreak('applepenapple', ['apple','pen']) using this DP table.",
    },
  ],
  visualSummary: "Brute: naive recursion O(2^n). Optimal: bottom-up DP O(n²).",
  fixTheCode: {
    brokenCode: `boolean wordBreak(String s, List<String> wordDict) {
    Set<String> dict = new HashSet<>(wordDict);
    int n = s.length();
    boolean[] dp = new boolean[n + 1];
    // BUG: missing dp[0] = true!

    for (int i = 1; i <= n; i++) {
        for (int j = 0; j < i; j++) {
            if (dp[j] && dict.contains(s.substring(j, i))) {
                dp[i] = true;
                break;
            }
        }
    }

    return dp[n];
}`,
    bugs: [
      "Missing dp[0] = true initialization.",
      "Without this, dp[j] is never true for j=0, so the very first word can never be validated, breaking the entire chain.",
    ],
    fixedCode: `boolean wordBreak(String s, List<String> wordDict) {
    Set<String> dict = new HashSet<>(wordDict);
    int n = s.length();
    boolean[] dp = new boolean[n + 1];
    dp[0] = true;  // FIX: base case

    for (int i = 1; i <= n; i++) {
        for (int j = 0; j < i; j++) {
            if (dp[j] && dict.contains(s.substring(j, i))) {
                dp[i] = true;
                break;
            }
        }
    }

    return dp[n];
}`,
    debugSteps: [
      "Broken: always returns false since dp[0] defaults to false in Java, breaking the entire chain",
      "Fixed: correctly initializes dp[0]=true, allowing the recurrence to work properly",
    ],
  },
  timedMinutes: 25,
  timedPrompt: "Code Word Break bottom-up DP in 25 minutes.",
  masteryQuiz: [
    {
      category: "concept",
      question: "Why is dp[0] = true necessary?",
      options: ["Not necessary", "Represents the base case: empty prefix is trivially valid, enabling the recurrence to build up correctly", "Java requirement", "Arbitrary convention"],
      answer: 1,
    },
    {
      category: "complexity",
      question: "Time complexity of the bottom-up approach?",
      options: ["O(n)", "O(n²)", "O(2^n)", "O(n log n)"],
      answer: 1,
    },
  ],
  takeaways: [
    "dp[i] = true if some split point j exists where dp[j] is true and s[j..i) is a dictionary word.",
    "dp[0] = true is the critical base case enabling the whole recurrence.",
    "HashSet enables O(1) dictionary word lookups.",
  ],
  relatedPatterns: [
    "Palindrome Partitioning (similar substring-splitting DP/backtracking idea)",
    "Coin Change (similar 'can I reach this point' DP structure)",
  ],
};
