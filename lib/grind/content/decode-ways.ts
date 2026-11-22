import type { GrindProblemContent } from "../types";

export const decodeWaysGrind: GrindProblemContent = {
  slug: "decode-ways",
  pattern: "DP",
  dataStructures: ["Dynamic Programming"],
  depth: "full",
  realWorldAnalogy: "A secret code where 'A'=1, 'B'=2, ..., 'Z'=26. Given a string of digits like '226', decode it back to letters - but '22' could be read as 'BB' (2,2) OR 'V' (22) as one unit, and '6' as 'F'. Count how many DIFFERENT valid decodings exist.",
  analogy: "Given a string of digits representing an encoded message (A=1...Z=26), count the number of ways to decode it.",
  intuition: "At each position, decide: decode current digit ALONE (if valid, 1-9) OR decode current+previous digit TOGETHER as a two-digit number (if valid, 10-26). Sum both possibilities.",
  whyTricky: ["'0' can NEVER be decoded alone (no letter maps to 0) - only valid as the second digit of a two-digit code (10 or 20).", "Two-digit codes only valid in range 10-26 - '27' or higher isn't valid as one unit."],
  hiddenClues: ["dp[i] = dp[i-1] (if s[i-1] is valid single digit, 1-9) + dp[i-2] (if s[i-2..i-1] is valid two-digit, 10-26).", "dp[0]=1 (empty string has 1 way - the base case)."],
  constraints: ["1 ≤ s.length ≤ 100", "s consists of digits and may contain leading zeros"],
  examples: [
    {
      input: 's = "226"',
      output: "3",
      explanation: "'2,2,6'→BBF, '22,6'→VF, '2,26'→BZ. Three ways.",
    },
    {
      input: 's = "06"',
      output: "0",
      explanation: "Leading zero makes this undecodable (no letter maps to 0).",
    },
  ],
  edgeCases: ["String starts with '0' → 0 ways (invalid)", "Contains '0' not preceded by '1' or '2' → that path is invalid"],
  interviewerFocus: ["Why can't '0' be decoded alone?", "How handle the two-digit validity range (10-26)?"],
  whyBruteFirst: "Brute: recursive exploration without caching = O(2^n). DP: O(n) with bottom-up or memoized approach.",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — Naive Recursion",
      intuition: "Recursively try decoding 1 digit or 2 digits at each position, without caching results.",
      whyBeginners: "At each position, ask: 'can I take just this digit? Can I take this digit plus the next one?' Try both, add up valid paths.",
      theory: "O(2^n): exponential due to overlapping subproblems recalculated repeatedly.",
      logicSteps: ["ways(i): if i==s.length, return 1 (successfully decoded everything)", "If s[i]!='0': add ways(i+1)", "If i+1<length and s[i..i+1] is 10-26: add ways(i+2)"],
      code: `int numDecodings(String s) {
    return ways(s, 0);
}

private int ways(String s, int i) {
    if (i == s.length()) return 1;
    if (s.charAt(i) == '0') return 0;

    int count = ways(s, i + 1);

    if (i + 1 < s.length()) {
        int twoDigit = Integer.parseInt(s.substring(i, i + 2));
        if (twoDigit >= 10 && twoDigit <= 26) {
            count += ways(s, i + 2);
        }
    }

    return count;
}`,
      codeAnnotations: [],
      dryRun: [],
      timeComplexity: "O(2^n)",
      timeWhy: "Exponential without memoization.",
      spaceComplexity: "O(n)",
      spaceWhy: "Recursion stack.",
      weaknesses: ["Recalculates overlapping subproblems repeatedly."],
      mistakes: [],
      quiz: {
        question: "Can we cache these overlapping subproblems?",
        options: ["No", "Yes, using DP (bottom-up or memoized)", "Maybe", "Unlikely"],
        answer: 1,
      },
    },
    {
      level: "optimal",
      title: "Optimal — Bottom-Up DP (Space Optimized)",
      intuition: "Build up the number of ways iteratively. dp[i] = ways using single digit (dp[i-1]) + ways using two digits (dp[i-2]), when each is valid.",
      whyBeginners: "For each position, calculate how many ways to decode UP TO here, building on what you already calculated for 1 and 2 positions back.",
      theory: "O(n) time, O(1) space.",
      logicSteps: [
        "dp[0]=1 (empty prefix has 1 way - the base case)",
        "dp[1]= 1 if s[0]!='0' else 0",
        "For i from 2 to n: dp[i] = (s[i-1]!='0' ? dp[i-1] : 0) + (valid two-digit s[i-2..i-1] ? dp[i-2] : 0)",
      ],
      code: `int numDecodings(String s) {
    int n = s.length();
    if (s.charAt(0) == '0') return 0;

    int prev2 = 1;  // dp[0]: empty prefix
    int prev1 = 1;  // dp[1]: first character (already validated non-zero)

    for (int i = 2; i <= n; i++) {
        int current = 0;

        // Single digit decode: s[i-1] must not be '0'
        if (s.charAt(i - 1) != '0') {
            current += prev1;
        }

        // Two digit decode: s[i-2..i-1] must be 10-26
        int twoDigit = Integer.parseInt(s.substring(i - 2, i));
        if (twoDigit >= 10 && twoDigit <= 26) {
            current += prev2;
        }

        prev2 = prev1;
        prev1 = current;
    }

    return prev1;
}`,
      codeAnnotations: [
        {
          line: "if (s.charAt(i - 1) != '0') current += prev1",
          why: "Single-digit decode valid only if current digit isn't '0' (no letter maps to 0).",
        },
        {
          line: "if (twoDigit >= 10 && twoDigit <= 26) current += prev2",
          why: "Two-digit decode valid only within range 10-26 (A=1 through Z=26, but two-digit needs leading non-zero, so 10-26).",
        },
      ],
      dryRun: [
        {
          label: 's = "226"',
          lines: [
            "prev2=1 (dp[0]), prev1=1 (dp[1], since s[0]='2'!='0')",
            "",
            "i=2: s[1]='2'!='0' → current+=prev1(1)=1",
            "  twoDigit=s[0..1]='22', 10<=22<=26 → current+=prev2(1)=2",
            "  current=2. prev2=1, prev1=2",
            "",
            "i=3: s[2]='6'!='0' → current+=prev1(2)=2",
            "  twoDigit=s[1..2]='26', 10<=26<=26 → current+=prev2(1)=3",
            "  current=3. prev2=2, prev1=3",
            "",
            "Return prev1=3 ✓",
          ],
        },
      ],
      timeComplexity: "O(n)",
      timeWhy: "Single pass through the string.",
      spaceComplexity: "O(1)",
      spaceWhy: "Only track last two dp values.",
      weaknesses: [],
      mistakes: [
        {
          bug: "Forgot to check s.charAt(i-1) != '0' before adding prev1",
          why: "Would incorrectly count paths where '0' is decoded alone, which is invalid.",
        },
        {
          bug: "Used wrong range for two-digit check (e.g., 0-26 instead of 10-26)",
          why: "Two-digit codes below 10 don't make sense (would have a leading zero, already covered by single-digit case).",
        },
      ],
      quiz: {
        question: "Why must two-digit range be 10-26, not 1-26?",
        options: ["Arbitrary", "Two-digit numbers below 10 would need a leading zero, which isn't a valid 'two-digit' representation", "Convention", "Off-by-one error is intentional"],
        answer: 1,
      },
      pausePrompt: "Trace numDecodings('12') and numDecodings('27'). Why different results?",
    },
  ],
  visualSummary: "Brute: naive recursion O(2^n). Optimal: bottom-up DP O(n) time, O(1) space.",
  fixTheCode: {
    brokenCode: `int numDecodings(String s) {
    int n = s.length();
    int prev2 = 1, prev1 = 1;

    for (int i = 2; i <= n; i++) {
        int current = 0;

        // BUG: missing '0' check for single digit!
        current += prev1;

        int twoDigit = Integer.parseInt(s.substring(i - 2, i));
        if (twoDigit >= 10 && twoDigit <= 26) {
            current += prev2;
        }

        prev2 = prev1;
        prev1 = current;
    }

    return prev1;
}`,
    bugs: [
      "Always adds prev1 regardless of whether current digit is '0'.",
      "Would incorrectly count decodings where '0' is treated as a standalone valid digit.",
    ],
    fixedCode: `int numDecodings(String s) {
    int n = s.length();
    int prev2 = 1, prev1 = 1;

    for (int i = 2; i <= n; i++) {
        int current = 0;

        if (s.charAt(i - 1) != '0') {  // FIX: check for '0'
            current += prev1;
        }

        int twoDigit = Integer.parseInt(s.substring(i - 2, i));
        if (twoDigit >= 10 && twoDigit <= 26) {
            current += prev2;
        }

        prev2 = prev1;
        prev1 = current;
    }

    return prev1;
}`,
    debugSteps: [
      "Broken: for '106', incorrectly allows decoding '0' alone, producing wrong count",
      "Fixed: correctly disallows standalone '0', only allowing it as part of '10' or '20'",
    ],
  },
  timedMinutes: 25,
  timedPrompt: "Code Decode Ways DP in 25 minutes. Watch the '0' edge cases carefully.",
  masteryQuiz: [
    {
      category: "concept",
      question: "Can '0' ever be decoded as a standalone digit?",
      options: ["Yes, it maps to some letter", "No, no letter maps to 0 - only valid within '10' or '20'", "Sometimes", "Depends on position"],
      answer: 1,
    },
    {
      category: "range",
      question: "Valid range for two-digit decoding?",
      options: ["1-26", "10-26", "0-26", "11-26"],
      answer: 1,
    },
  ],
  takeaways: [
    "dp[i] = single-digit contribution (if valid) + two-digit contribution (if valid).",
    "'0' can never be decoded alone - only as part of '10' or '20'.",
    "Two-digit valid range is strictly 10-26.",
  ],
  relatedPatterns: [
    "Climbing Stairs (similar dp[i]=dp[i-1]+dp[i-2] pattern, without validity constraints)",
    "Word Break (similar 'can I split here' DP decision)",
  ],
};
