import type { GrindProblemContent } from "../types";

export const palindromicSubstringsGrind: GrindProblemContent = {
  slug: "palindromic-substrings",
  pattern: "DP",
  dataStructures: ["Dynamic Programming", "Two Pointers"],
  depth: "full",
  realWorldAnalogy: "Counting ALL the mirror-words hidden inside a longer word, not just finding the longest one - every single palindromic piece counts, even overlapping ones.",
  analogy: "Given a string, count how many substrings are palindromes (including single characters, which always count).",
  intuition: "Same expand-around-center technique as Longest Palindromic Substring, but instead of tracking the longest, COUNT every valid expansion.",
  whyTricky: ["Every single character is trivially a palindrome - must count these too.", "Overlapping palindromic substrings all count separately (not just distinct ones)."],
  hiddenClues: ["Same 2n-1 centers as Longest Palindromic Substring.", "Each successful expansion step represents ONE valid palindrome - increment counter each time."],
  constraints: ["1 ≤ s.length ≤ 1000"],
  examples: [
    {
      input: 's = "abc"',
      output: "3",
      explanation: "Three palindromes: 'a', 'b', 'c' (each single character).",
    },
    {
      input: 's = "aaa"',
      output: "6",
      explanation: "'a','a','a' (3 singles), 'aa','aa' (2 pairs), 'aaa' (1 triple) = 6 total.",
    },
  ],
  edgeCases: ["Single character → 1", "All same characters → n(n+1)/2 (maximum possible)"],
  interviewerFocus: ["Why count during expansion rather than after?", "Relationship to Longest Palindromic Substring?"],
  whyBruteFirst: "Brute: check all O(n²) substrings, each O(n) to verify = O(n³). Optimal: expand around center, counting each valid expansion = O(n²).",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — Check All Substrings",
      intuition: "Generate every substring, check if palindrome, increment counter if so.",
      whyBeginners: "Simple: try every possible substring, count the palindromic ones.",
      theory: "O(n³): O(n²) substrings, O(n) each to check.",
      logicSteps: ["For each start i, each end j>=i: check if s[i..j] is palindrome, if so increment count"],
      code: `int countSubstrings(String s) {
    int count = 0;

    for (int i = 0; i < s.length(); i++) {
        for (int j = i; j < s.length(); j++) {
            if (isPalindrome(s, i, j)) {
                count++;
            }
        }
    }

    return count;
}

private boolean isPalindrome(String s, int left, int right) {
    while (left < right) {
        if (s.charAt(left) != s.charAt(right)) return false;
        left++; right--;
    }
    return true;
}`,
      codeAnnotations: [],
      dryRun: [],
      timeComplexity: "O(n³)",
      timeWhy: "O(n²) substrings, O(n) verification each.",
      spaceComplexity: "O(1)",
      spaceWhy: "Only a counter.",
      weaknesses: ["Cubic time is slow for larger strings."],
      mistakes: [],
      quiz: {
        question: "Can we combine generation and checking more efficiently?",
        options: ["No", "Yes, expand around center counts palindromes directly during expansion", "Maybe", "Unlikely"],
        answer: 1,
      },
    },
    {
      level: "optimal",
      title: "Optimal — Expand Around Center, Count Each Expansion",
      intuition: "For each of the 2n-1 centers, expand outward. EVERY successful expansion step represents one valid palindrome - increment count each time.",
      whyBeginners: "Same ripple-expansion idea as finding the longest palindrome, but instead of just remembering the biggest ripple, count every single ripple that successfully forms.",
      theory: "O(n²): n centers, each expansion up to O(n) with counting.",
      logicSteps: [
        "For each index i: expandAndCount(i,i) for odd-length, expandAndCount(i,i+1) for even-length",
        "In expandAndCount: while valid and matching, increment count and expand outward",
      ],
      code: `int countSubstrings(String s) {
    int count = 0;

    for (int i = 0; i < s.length(); i++) {
        count += expandAndCount(s, i, i);       // Odd length
        count += expandAndCount(s, i, i + 1);   // Even length
    }

    return count;
}

private int expandAndCount(String s, int left, int right) {
    int count = 0;

    while (left >= 0 && right < s.length() && s.charAt(left) == s.charAt(right)) {
        count++;  // This expansion IS a valid palindrome
        left--;
        right++;
    }

    return count;
}`,
      codeAnnotations: [
        {
          line: "count++",
          why: "Every successful expansion (chars match) represents exactly one new palindromic substring found.",
        },
        {
          line: "count += expandAndCount(s, i, i); count += expandAndCount(s, i, i + 1)",
          why: "Accumulate counts from both odd-length and even-length centers at this position.",
        },
      ],
      dryRun: [
        {
          label: 's = "aaa"',
          lines: [
            "i=0: odd expand(0,0): 'a' matches itself, count=1. Try expand(-1,1): out of bounds, stop. Returns 1",
            "     even expand(0,1): 'a'=='a'? YES, count=1. Try expand(-1,2): out of bounds, stop. Returns 1",
            "i=1: odd expand(1,1): 'a' matches, count=1. Try expand(0,2): 'a'=='a'? YES, count=2. Try expand(-1,3): out, stop. Returns 2",
            "     even expand(1,2): 'a'=='a', count=1. Try expand(0,3): out of bounds. Returns 1",
            "i=2: odd expand(2,2): 'a' matches, count=1. Try expand(1,3): out of bounds. Returns 1",
            "     even expand(2,3): out of bounds immediately (right=3 is out). Returns 0",
            "Total: 1+1+2+1+1+0 = 6 ✓",
          ],
        },
      ],
      timeComplexity: "O(n²)",
      timeWhy: "n centers, each expansion up to O(n).",
      spaceComplexity: "O(1)",
      spaceWhy: "Only counters and indices.",
      weaknesses: [],
      mistakes: [
        {
          bug: "Only checked odd-length centers",
          why: "Would miss even-length palindromes like 'aa'.",
        },
        {
          bug: "Incremented count OUTSIDE the while loop (once per center) instead of inside",
          why: "Must count EVERY successful expansion step, not just whether ANY expansion succeeded.",
        },
      ],
      quiz: {
        question: "Why increment count INSIDE the while loop, not just once per center?",
        options: ["Style choice", "Each successful expansion step is a DIFFERENT valid palindrome substring", "Performance", "Bug in most implementations"],
        answer: 1,
      },
      pausePrompt: "Trace countSubstrings('abc') - verify you get exactly 3.",
    },
  ],
  visualSummary: "Brute: check all substrings O(n³). Optimal: expand around center, count each expansion O(n²).",
  fixTheCode: {
    brokenCode: `private int expandAndCount(String s, int left, int right) {
    while (left >= 0 && right < s.length() && s.charAt(left) == s.charAt(right)) {
        left--;
        right++;
    }
    return 1;  // BUG: always returns 1, not the actual count of expansions!
}`,
    bugs: [
      "Returns a hardcoded 1 regardless of how many successful expansions occurred.",
      "Should count EACH successful match as the loop progresses, not just return a constant.",
    ],
    fixedCode: `private int expandAndCount(String s, int left, int right) {
    int count = 0;
    while (left >= 0 && right < s.length() && s.charAt(left) == s.charAt(right)) {
        count++;  // FIX: increment for each successful expansion
        left--;
        right++;
    }
    return count;
}`,
    debugSteps: [
      "Broken: for 'aaa', undercounts since every center returns only 1 instead of actual palindrome count at that center",
      "Fixed: correctly counts every palindrome found during expansion (e.g., center (1,1) for 'aaa' finds both 'a' and 'aaa', returning 2)",
    ],
  },
  timedMinutes: 20,
  timedPrompt: "Code the counting variant of expand-around-center in 20 minutes.",
  masteryQuiz: [
    {
      category: "concept",
      question: "Each successful expansion step represents?",
      options: ["Nothing significant", "One additional valid palindromic substring", "A repeated count", "An error"],
      answer: 1,
    },
    {
      category: "relation",
      question: "How does this relate to Longest Palindromic Substring?",
      options: ["Unrelated problems", "Same expand-around-center technique, but counting instead of tracking max length", "Completely different algorithm", "Uses sorting instead"],
      answer: 1,
    },
  ],
  takeaways: [
    "Same expand-around-center technique as Longest Palindromic Substring.",
    "Count EVERY successful expansion step (not just whether expansion succeeded once).",
    "O(n²) time, O(1) space.",
  ],
  relatedPatterns: [
    "Longest Palindromic Substring (same core technique, different goal)",
  ],
};
