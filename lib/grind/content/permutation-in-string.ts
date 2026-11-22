import type { GrindProblemContent } from "../types";

export const permutationInStringGrind: GrindProblemContent = {
  slug: "permutation-in-string",
  pattern: "Fixed-Size Sliding Window",
  dataStructures: ["Sliding Window", "Character Frequency"],
  depth: "full",
  realWorldAnalogy:
    "You have a set of scrabble tiles spelling one word. You're reading a long sentence. Can you find any substring in the sentence that uses exactly the same tiles (in any order) as your word? Use a fixed-size window sliding through the sentence. Track character counts and compare.",
  analogy:
    "Given two strings s1 and s2, check if any permutation of s1 exists as a substring in s2.",
  intuition:
    "Fixed-size window: size = len(s1). Slide through s2. At each position, check if window has the same character frequencies as s1. Use frequency comparison or hash.",
  whyTricky: [
    "Brute force: generate all permutations O(n!) then search in s2.",
    "Key: not about generating permutations, just matching frequencies.",
    "Fixed-size window matches s1's length.",
  ],
  hiddenClues: [
    "Character frequencies must match exactly.",
    "Window size = len(s1).",
    "Slide window through s2.",
    "Compare frequencies at each window position.",
  ],
  constraints: [
    "1 ≤ s1.length, s2.length ≤ 10^4",
    "s1 and s2 consist of lowercase English letters",
  ],
  examples: [
    {
      input: 's1 = "ab", s2 = "eidbaooo"',
      output: "true",
      explanation: 'Substring "ba" in s2 is a permutation of s1.',
    },
    {
      input: 's1 = "ab", s2 = "eidboaoo"',
      output: "false",
      explanation: "No substring of s2 is a permutation of s1.",
    },
  ],
  edgeCases: [
    "s1 longer than s2 → false",
    "s1 equals s2 → true",
    "s1 is single character → check if it exists in s2",
  ],
  interviewerFocus: [
    "Explain the fixed-size window approach.",
    "How do you compare character frequencies?",
    "Why is this better than generating all permutations?",
  ],
  whyBruteFirst:
    "Brute force: generate all permutations of s1 O(n!) then search in s2 O(n*m). Sliding window: O(n) time matching frequencies.",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — Generate Permutations",
      intuition:
        "Generate all unique permutations of s1. Search for each in s2. If any found, return true.",
      whyBeginners:
        "Simple idea: list all ways to arrange s1, then check if any appear in s2.",
      theory:
        "Permutations = O(n!). Search = O(m*n). Very inefficient for even small inputs.",
      logicSteps: [
        "Generate all permutations of s1 (backtracking)",
        "For each permutation, check if it's a substring of s2",
        "If found, return true",
      ],
      code: `boolean checkInclusion(String s1, String s2) {
    // Generate all permutations of s1
    Set<String> perms = new HashSet<>();
    permute(s1.toCharArray(), 0, perms);

    // Check if any permutation is substring of s2
    for (String perm : perms) {
        if (s2.contains(perm)) return true;
    }
    return false;
}

private void permute(char[] arr, int idx, Set<String> perms) {
    if (idx == arr.length - 1) {
        perms.add(new String(arr));
        return;
    }

    for (int i = idx; i < arr.length; i++) {
        // Swap
        char temp = arr[idx];
        arr[idx] = arr[i];
        arr[i] = temp;

        permute(arr, idx + 1, perms);

        // Swap back
        arr[i] = arr[idx];
        arr[idx] = temp;
    }
}`,
      codeAnnotations: [
        {
          line: "Set<String> perms",
          why: "Store unique permutations.",
        },
        {
          line: "if (s2.contains(perm))",
          why: "Check if substring exists.",
        },
      ],
      dryRun: [
        {
          label: 's1 = "ab", s2 = "eidbaooo"',
          lines: [
            "Generate perms: {'ab', 'ba'}",
            "Check 'ab' in 'eidbaooo'? NO",
            "Check 'ba' in 'eidbaooo'? YES (at index 3)",
            "return true ✓",
          ],
        },
      ],
      timeComplexity: "O(n! * m)",
      timeWhy: "n! permutations × O(m) search time.",
      spaceComplexity: "O(n!)",
      spaceWhy: "Store all permutations.",
      weaknesses: [
        "Extremely slow: factorial time complexity.",
        "Infeasible for n > 10.",
      ],
      mistakes: [
        {
          bug: "Didn't handle duplicates in s1",
          why: "Would generate duplicate permutations.",
        },
      ],
      quiz: {
        question: "Why is permutation generation bad?",
        options: [
          "Slow searching",
          "Too much memory",
          "Factorial time O(n!)",
          "Not accurate",
        ],
        answer: 2,
      },
    },
    {
      level: "optimal",
      title: "Optimal — Fixed-Size Sliding Window",
      intuition:
        "Create frequency map of s1. Slide a fixed-size window through s2. At each position, compare window frequencies with s1 frequencies.",
      whyBeginners:
        "Don't worry about order. Just check if a window in s2 has the same letters (same counts) as s1.",
      theory:
        "Window size = len(s1). Slide through s2. Compare character frequencies.",
      logicSteps: [
        "Step 1: Count frequencies of s1",
        "Step 2: Create window of size len(s1) at start of s2",
        "Step 3: For each window position:",
        "  Count frequencies in window",
        "  If matches s1 frequencies, return true",
        "  Slide window: remove left character, add right character",
        "Step 4: If no match found, return false",
      ],
      code: `boolean checkInclusion(String s1, String s2) {
    if (s1.length() > s2.length()) return false;

    // Count frequencies in s1
    int[] s1Freq = new int[26];
    for (char c : s1.toCharArray()) {
        s1Freq[c - 'a']++;
    }

    // Slide window of size s1.length() through s2
    int[] windowFreq = new int[26];
    for (int i = 0; i < s2.length(); i++) {
        // Add new character to window
        windowFreq[s2.charAt(i) - 'a']++;

        // Remove leftmost character if window too large
        if (i >= s1.length()) {
            windowFreq[s2.charAt(i - s1.length()) - 'a']--;
        }

        // Check if frequencies match
        if (i >= s1.length() - 1 && matches(s1Freq, windowFreq)) {
            return true;
        }
    }

    return false;
}

private boolean matches(int[] freq1, int[] freq2) {
    for (int i = 0; i < 26; i++) {
        if (freq1[i] != freq2[i]) return false;
    }
    return true;
}`,
      codeAnnotations: [
        {
          line: "if (s1.length() > s2.length()) return false",
          why: "Window can't fit.",
        },
        {
          line: "windowFreq[s2.charAt(i) - 'a']++",
          why: "Add new character to window.",
        },
        {
          line: "if (i >= s1.length()) windowFreq[s2.charAt(i - s1.length()) - 'a']--",
          why: "Remove oldest character when window > s1.length().",
        },
        {
          line: "if (matches(s1Freq, windowFreq))",
          why: "Check if frequencies identical.",
        },
      ],
      dryRun: [
        {
          label: 's1 = "ab", s2 = "eidbaooo"',
          lines: [
            "s1Freq: a=1, b=1",
            "",
            "i=0 (e): windowFreq: e=1, window='e', size=1 < 2, skip match",
            "i=1 (i): windowFreq: e=1, i=1, window='ei', size=2 >= 2, check: a≠0? NO",
            "i=2 (d): remove e, add d, window='id', size=2, check: a≠0? NO",
            "i=3 (b): remove i, add b, window='db', size=2, check: a≠0? NO",
            "i=4 (a): remove d, add a, window='ba', size=2, check: a=1, b=1? YES ✓",
            "return true",
          ],
        },
      ],
      timeComplexity: "O(m + 26)",
      timeWhy: "Iterate s2 once O(m). Compare frequencies 26 times per window O(26).",
      spaceComplexity: "O(1)",
      spaceWhy: "Two frequency arrays of fixed size 26.",
      weaknesses: [
        "Slightly complex logic with window boundaries.",
        "But very efficient.",
      ],
      mistakes: [
        {
          bug: "Removed character BEFORE adding new one",
          why: "Window size would be off.",
        },
        {
          bug: "Started matching before window full",
          why: "Would get false matches.",
        },
      ],
      quiz: {
        question: "Window size must equal?",
        options: [
          "s2.length()",
          "s1.length()",
          "26 (letters)",
          "Maximum of s1 and s2",
        ],
        answer: 1,
      },
      pausePrompt: "Manually trace s1='abc', s2='acb'. Where's the match?",
    },
  ],
  visualSummary:
    "Brute force: generate permutations O(n!) then search. Optimal: fixed sliding window O(m) comparing frequencies.",
  fixTheCode: {
    brokenCode: `boolean checkInclusion(String s1, String s2) {
    if (s1.length() > s2.length()) return false;

    int[] s1Freq = new int[26];
    for (char c : s1.toCharArray()) {
        s1Freq[c - 'a']++;
    }

    int[] windowFreq = new int[26];
    for (int i = 0; i < s2.length(); i++) {
        windowFreq[s2.charAt(i) - 'a']++;
        // BUG: No removal!
        if (matches(s1Freq, windowFreq)) return true;
    }

    return false;
}`,
    bugs: [
      "Window keeps growing; never removes characters.",
      "After s1.length() characters, window is too large.",
      "Comparison matches incorrectly.",
    ],
    fixedCode: `boolean checkInclusion(String s1, String s2) {
    if (s1.length() > s2.length()) return false;

    int[] s1Freq = new int[26];
    for (char c : s1.toCharArray()) {
        s1Freq[c - 'a']++;
    }

    int[] windowFreq = new int[26];
    for (int i = 0; i < s2.length(); i++) {
        windowFreq[s2.charAt(i) - 'a']++;

        // FIX: Remove oldest character when window too large
        if (i >= s1.length()) {
            windowFreq[s2.charAt(i - s1.length()) - 'a']--;
        }

        // Only match when window is full
        if (i >= s1.length() - 1 && matches(s1Freq, windowFreq)) {
            return true;
        }
    }

    return false;
}`,
    debugSteps: [
      "Broken: window never shrinks, matches incorrectly",
      "Fixed: maintains fixed-size window, correct matching",
    ],
  },
  timedMinutes: 20,
  timedPrompt: "Code the sliding window solution in 20 minutes. Maintain fixed window size.",
  masteryQuiz: [
    {
      category: "concept",
      question: "Why fixed-size window?",
      options: [
        "Easier to code",
        "Window size must equal s1.length() for permutation matching",
        "Performance optimization",
        "Required by problem",
      ],
      answer: 1,
    },
    {
      category: "technique",
      question: "When can we start checking for matches?",
      options: [
        "Immediately",
        "After window reaches s1.length()",
        "At end of s2",
        "Never",
      ],
      answer: 1,
    },
    {
      category: "complexity",
      question: "Time complexity?",
      options: [
        "O(n!)",
        "O(m * n)",
        "O(m + 26) ≈ O(m)",
        "O(1)",
      ],
      answer: 2,
    },
  ],
  takeaways: [
    "Fixed-size window: size = len(s1).",
    "Compare character frequencies, not order.",
    "Slide window: add right, remove left when full.",
    "O(m) time, O(1) space (26 letters).",
  ],
  relatedPatterns: [
    "Longest Substring Without Repeating Characters (variable window)",
    "Minimum Window Substring (variable window, more complex)",
  ],
};
