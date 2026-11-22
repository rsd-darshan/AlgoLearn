import type { GrindProblemContent } from "../types";

export const longestPalindromicSubstringGrind: GrindProblemContent = {
  slug: "longest-palindromic-substring",
  pattern: "DP / Expand",
  dataStructures: ["Dynamic Programming", "Two Pointers"],
  depth: "full",
  realWorldAnalogy: "Finding the longest 'mirror word' hidden inside a longer word - like finding 'racecar' inside 'thisracecarword'. Expand outward from every possible CENTER point (each character, and each gap between characters) to find how far the mirror extends.",
  analogy: "Given a string, find the longest substring that is a palindrome.",
  intuition: "Expand Around Center: for each possible center (n single-character centers + n-1 between-character centers), expand outward while characters match. Track the longest found.",
  whyTricky: ["Palindromes can have ODD length (single center character) or EVEN length (center between two characters) - must check BOTH types.", "Brute force checking every substring is O(n³); expand-around-center reduces to O(n²)."],
  hiddenClues: ["2n-1 possible centers total (n for odd-length, n-1 for even-length).", "expandFromCenter(left, right): while chars match and in bounds, expand outward."],
  constraints: ["1 ≤ s.length ≤ 1000"],
  examples: [
    {
      input: 's = "babad"',
      output: '"bab" (or "aba")',
      explanation: "Both are valid longest palindromic substrings of length 3.",
    },
  ],
  edgeCases: ["Single character → itself is the answer", "All same characters → entire string is the answer"],
  interviewerFocus: ["Why check both odd and even length centers?", "Can you do this in O(n) with Manacher's algorithm?"],
  whyBruteFirst: "Brute: check all O(n²) substrings, each validated in O(n) = O(n³). Optimal: expand around center = O(n²).",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — Check All Substrings",
      intuition: "Generate every possible substring, check if it's a palindrome, track the longest one found.",
      whyBeginners: "Simple: try every possible start and end, check if that piece is a palindrome.",
      theory: "O(n³): O(n²) substrings, each O(n) to verify palindrome.",
      logicSteps: ["For each start i, for each end j>=i: check if s[i..j] is palindrome", "Track longest valid palindrome"],
      code: `String longestPalindrome(String s) {
    String longest = "";

    for (int i = 0; i < s.length(); i++) {
        for (int j = i; j < s.length(); j++) {
            String sub = s.substring(i, j + 1);
            if (isPalindrome(sub) && sub.length() > longest.length()) {
                longest = sub;
            }
        }
    }

    return longest;
}

private boolean isPalindrome(String s) {
    int left = 0, right = s.length() - 1;
    while (left < right) {
        if (s.charAt(left) != s.charAt(right)) return false;
        left++; right--;
    }
    return true;
}`,
      codeAnnotations: [],
      dryRun: [],
      timeComplexity: "O(n³)",
      timeWhy: "O(n²) substrings, each O(n) palindrome check.",
      spaceComplexity: "O(n)",
      spaceWhy: "Substring storage.",
      weaknesses: ["Very slow for larger strings due to cubic complexity."],
      mistakes: [],
      quiz: {
        question: "Can we avoid checking every substring independently?",
        options: ["No", "Yes, expand around centers instead", "Maybe", "Unlikely"],
        answer: 1,
      },
    },
    {
      level: "optimal",
      title: "Optimal — Expand Around Center",
      intuition: "For each of the 2n-1 possible centers (characters and gaps between them), expand outward while characters match. Track the longest palindrome found.",
      whyBeginners: "Instead of checking pre-built substrings, GROW palindromes outward from every possible middle point - like ripples expanding from a point in water.",
      theory: "O(n²): n centers, each expansion up to O(n).",
      logicSteps: [
        "For each index i: expand from center (i,i) for odd-length palindromes",
        "Also expand from center (i,i+1) for even-length palindromes",
        "Track the longest palindrome found across all expansions",
      ],
      code: `String longestPalindrome(String s) {
    if (s.isEmpty()) return "";

    int start = 0, maxLen = 1;

    for (int i = 0; i < s.length(); i++) {
        int len1 = expandFromCenter(s, i, i);       // Odd length
        int len2 = expandFromCenter(s, i, i + 1);   // Even length
        int len = Math.max(len1, len2);

        if (len > maxLen) {
            maxLen = len;
            start = i - (len - 1) / 2;
        }
    }

    return s.substring(start, start + maxLen);
}

private int expandFromCenter(String s, int left, int right) {
    while (left >= 0 && right < s.length() && s.charAt(left) == s.charAt(right)) {
        left--;
        right++;
    }
    return right - left - 1;  // Length of the palindrome found
}`,
      codeAnnotations: [
        {
          line: "int len1 = expandFromCenter(s, i, i)",
          why: "Odd-length palindrome: center is a single character at index i.",
        },
        {
          line: "int len2 = expandFromCenter(s, i, i + 1)",
          why: "Even-length palindrome: center is the gap between index i and i+1.",
        },
        {
          line: "start = i - (len - 1) / 2",
          why: "Calculate the starting index of the palindrome based on its center and length.",
        },
      ],
      dryRun: [
        {
          label: 's = "babad"',
          lines: [
            "i=0 ('b'): odd expand from (0,0): 'b' alone, len=1. even expand (0,1): 'b'!='a', len=0",
            "i=1 ('a'): odd expand from (1,1): check (0,2)='b','b' match! expand further (out of bounds), len=3 ('bab')",
            "  maxLen updates to 3, start=1-(3-1)/2=0",
            "i=2 ('b'): odd expand from (2,2): check (1,3)='a','a' match! expand (0,4)='b','d' no match, len=3 ('aba')",
            "  len(3) not > maxLen(3), no update (keeps first found: 'bab')",
            "...",
            "Result: 'bab' (length 3) ✓",
          ],
        },
      ],
      timeComplexity: "O(n²)",
      timeWhy: "n possible centers, each expansion takes up to O(n) time.",
      spaceComplexity: "O(1)",
      spaceWhy: "Only tracking indices and lengths, no extra data structures.",
      weaknesses: ["Can be further optimized to O(n) using Manacher's algorithm, though that's rarely expected in interviews."],
      mistakes: [
        {
          bug: "Only checked odd-length centers, forgot even-length",
          why: "Would miss palindromes like 'abba' which have no single-character center.",
        },
        {
          bug: "Wrong start index calculation",
          why: "Must correctly derive start position from center index and palindrome length.",
        },
      ],
      quiz: {
        question: "Why check BOTH (i,i) and (i,i+1) as centers?",
        options: ["Redundant, only one needed", "Covers both odd-length (single center) and even-length (center between two chars) palindromes", "Performance optimization", "Convention only"],
        answer: 1,
      },
      pausePrompt: "Trace finding the longest palindrome in 'cbbd'.",
    },
  ],
  visualSummary: "Brute: check all substrings O(n³). Optimal: expand around center O(n²).",
  fixTheCode: {
    brokenCode: `String longestPalindrome(String s) {
    int start = 0, maxLen = 1;

    for (int i = 0; i < s.length(); i++) {
        int len1 = expandFromCenter(s, i, i);
        // BUG: forgot even-length check!

        if (len1 > maxLen) {
            maxLen = len1;
            start = i - (len1 - 1) / 2;
        }
    }

    return s.substring(start, start + maxLen);
}`,
    bugs: [
      "Only checks odd-length palindromes (single-character centers).",
      "Misses even-length palindromes like 'abba' or 'cbbd's 'bb'.",
    ],
    fixedCode: `String longestPalindrome(String s) {
    int start = 0, maxLen = 1;

    for (int i = 0; i < s.length(); i++) {
        int len1 = expandFromCenter(s, i, i);
        int len2 = expandFromCenter(s, i, i + 1);  // FIX: also check even-length
        int len = Math.max(len1, len2);

        if (len > maxLen) {
            maxLen = len;
            start = i - (len - 1) / 2;
        }
    }

    return s.substring(start, start + maxLen);
}`,
    debugSteps: [
      "Broken: for 'cbbd', misses 'bb' (even-length), might return just 'c' or 'b'",
      "Fixed: correctly finds 'bb' by also checking even-length centers",
    ],
  },
  timedMinutes: 25,
  timedPrompt: "Code expand-around-center in 25 minutes. Remember both odd and even cases.",
  masteryQuiz: [
    {
      category: "concept",
      question: "How many possible palindrome centers exist for a string of length n?",
      options: ["n", "n-1", "2n-1 (n odd-centers + n-1 even-centers)", "n²"],
      answer: 2,
    },
    {
      category: "technique",
      question: "Why two separate expandFromCenter calls per index?",
      options: ["Redundant", "One handles odd-length, the other handles even-length palindromes", "Performance trick", "Not necessary"],
      answer: 1,
    },
  ],
  takeaways: [
    "Expand around center: try all 2n-1 possible centers (odd and even).",
    "For each center, expand outward while characters match.",
    "O(n²) time, O(1) space - much better than brute force O(n³).",
  ],
  relatedPatterns: [
    "Palindromic Substrings (counts instead of finding longest)",
    "Valid Palindrome (simpler single palindrome check)",
  ],
};
