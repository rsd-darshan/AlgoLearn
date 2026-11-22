import type { GrindProblemContent } from "../types";

export const minimumWindowSubstringGrind: GrindProblemContent = {
  slug: "minimum-window-substring",
  pattern: "Sliding Window",
  dataStructures: ["Sliding Window", "HashMap", "Character Frequency"],
  depth: "full",
  realWorldAnalogy:
    "You need to mail a gift with specific required items in a box. You have a bin with many items. Use a two-pointer window sliding through the bin: expand right to grab items until you have everything needed. Once you have all items, shrink from the left to minimize the box size while still keeping all required items. Track the smallest valid box.",
  analogy:
    "Given two strings s and t, find the minimum window substring of s which contains all characters in t. Return empty if no such window exists.",
  intuition:
    "Sliding window: expand right to include characters from t. When window contains all required characters, shrink left to minimize size. Track minimum window.",
  whyTricky: [
    "Not a fixed-size window; it expands and shrinks.",
    "Must track character counts and validate window contains all required.",
    "Balancing expansion and shrinking to minimize length.",
  ],
  hiddenClues: [
    "Track frequency of characters needed from t.",
    "Track frequency of characters in current window.",
    "Count how many unique characters have satisfied their requirement.",
    "Shrink from left when all requirements met.",
  ],
  constraints: [
    "m == s.length, n == t.length",
    "1 ≤ m, n ≤ 10^5",
    "s and t consist of uppercase and lowercase English letters",
  ],
  examples: [
    {
      input: 's = "ADOBECODEBANC", t = "ABC"',
      output: '"BANC"',
      explanation:
        'Minimum window is "BANC" with length 4. Contains A, B, C from t.',
    },
    {
      input: 's = "a", t = "aa"',
      output: '""',
      explanation: "No window contains two A's from t.",
    },
  ],
  edgeCases: [
    "t is empty → empty window",
    "s shorter than t → empty",
    "t has duplicate characters → must have all in window",
  ],
  interviewerFocus: [
    "Explain the sliding window approach.",
    "How do you track requirements?",
    "Why expand then shrink?",
    "Can you optimize with fewer comparisons?",
  ],
  whyBruteFirst:
    "Brute force: all substrings O(n²) × checking if valid O(m) = O(n²m). Sliding window: O(n+m) with smart expansion/shrinking.",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — All Substrings",
      intuition:
        "Generate all substrings of s. For each, check if it contains all characters from t. Track minimum.",
      whyBeginners:
        "Try every possible substring and see which is the shortest that contains all required letters.",
      theory: "Substrings = O(n²). Validation = O(m). Total = O(n²m).",
      logicSteps: [
        "For each starting position i:",
        "  For each ending position j (where j >= i):",
        "    Check if substring [i..j] contains all chars from t",
        "    Track minimum length",
      ],
      code: `String minWindow(String s, String t) {
    if (t.isEmpty()) return "";

    int[] tFreq = new int[128];
    for (char c : t.toCharArray()) {
        tFreq[c]++;
    }

    String minWindow = "";

    // Try all substrings
    for (int i = 0; i < s.length(); i++) {
        int[] windowFreq = new int[128];

        for (int j = i; j < s.length(); j++) {
            windowFreq[s.charAt(j)]++;

            // Check if valid
            boolean valid = true;
            for (char c : t.toCharArray()) {
                if (windowFreq[c] < tFreq[c]) {
                    valid = false;
                    break;
                }
            }

            if (valid) {
                String window = s.substring(i, j + 1);
                if (minWindow.isEmpty() || window.length() < minWindow.length()) {
                    minWindow = window;
                }
            }
        }
    }

    return minWindow;
}`,
      codeAnnotations: [
        {
          line: "windowFreq[s.charAt(j)]++",
          why: "Add character to window.",
        },
        {
          line: "if (windowFreq[c] < tFreq[c])",
          why: "Check if all required characters present with sufficient count.",
        },
      ],
      dryRun: [
        {
          label: 's = "ADOBECODEBANC", t = "ABC"',
          lines: [
            "tFreq: A=1, B=1, C=1",
            "",
            "i=0 (A): A (not valid, no B,C), AB (not valid, no C), ... ADOBECOD (valid, len=7)",
            "i=1 (D): DB, DBO, ... (skip non-valid)",
            "...",
            "i=9 (B): B (not valid), BA (not valid), BAN (not valid), BANC (valid, len=4) ← MIN",
            "...",
            "minWindow = 'BANC'",
          ],
        },
      ],
      timeComplexity: "O(n²m)",
      timeWhy: "Substrings O(n²). Validation O(m).",
      spaceComplexity: "O(1)",
      spaceWhy: "Frequency arrays of fixed size.",
      weaknesses: [
        "Very slow for large inputs.",
        "Rechecks the same validations.",
      ],
      mistakes: [
        {
          bug: "Used == instead of >= for frequency check",
          why: "Window might have extra characters.",
        },
      ],
      quiz: {
        question: "A valid window contains?",
        options: [
          "Exact characters from t",
          "At least the required counts from t",
          "All characters in order",
          "Sorted characters",
        ],
        answer: 1,
      },
    },
    {
      level: "optimal",
      title: "Optimal — Sliding Window with Matching",
      intuition:
        "Expand right to find a valid window. Once valid, shrink left to minimize. Track minimum window seen.",
      whyBeginners:
        "Grow the window until you have all letters from t. Then shrink from the left to make it smaller (while keeping all letters).",
      theory:
        "Two pointers: left and right. Expand right, shrink left when valid. Track character counts and matching count.",
      logicSteps: [
        "Step 1: Count required characters from t",
        "Step 2: left=0, right=0, matches=0",
        "Step 3: For each right pointer:",
        "  Add character to window",
        "  If requirement met, increment matches",
        "  While all requirements met (matches == unique_chars):",
        "    Update min window",
        "    Shrink left",
      ],
      code: `String minWindow(String s, String t) {
    if (t.isEmpty() || s.length() < t.length()) return "";

    // Count required characters
    Map<Character, Integer> required = new HashMap<>();
    for (char c : t.toCharArray()) {
        required.put(c, required.getOrDefault(c, 0) + 1);
    }

    // Sliding window
    Map<Character, Integer> window = new HashMap<>();
    int left = 0, matches = 0;  // matches = chars with sufficient count
    int minLen = Integer.MAX_VALUE, minStart = 0;

    for (int right = 0; right < s.length(); right++) {
        char rightChar = s.charAt(right);

        // Add to window
        window.put(rightChar, window.getOrDefault(rightChar, 0) + 1);

        // If this char now has required count
        if (required.containsKey(rightChar) &&
            window.get(rightChar).equals(required.get(rightChar))) {
            matches++;
        }

        // Shrink from left when valid
        while (matches == required.size()) {
            // Update min window
            if (right - left + 1 < minLen) {
                minLen = right - left + 1;
                minStart = left;
            }

            // Try to shrink
            char leftChar = s.charAt(left);
            window.put(leftChar, window.get(leftChar) - 1);

            if (required.containsKey(leftChar) &&
                window.get(leftChar) < required.get(leftChar)) {
                matches--;
            }

            left++;
        }
    }

    return minLen == Integer.MAX_VALUE ? "" : s.substring(minStart, minStart + minLen);
}`,
      codeAnnotations: [
        {
          line: "if (required.containsKey(rightChar) && window.get(rightChar).equals(required.get(rightChar)))",
          why: "Character now has required count.",
        },
        {
          line: "while (matches == required.size())",
          why: "All unique required characters have sufficient counts.",
        },
        {
          line: "window.put(leftChar, window.get(leftChar) - 1)",
          why: "Remove character from left.",
        },
      ],
      dryRun: [
        {
          label: 's = "ADOBECODEBANC", t = "ABC"',
          lines: [
            "required: {A:1, B:1, C:1}",
            "",
            "right=0 (A): window={A:1}, A has 1? matches=1/3",
            "right=1 (D): window={A:1, D:1}, no new match",
            "right=2 (O): window={A:1, D:1, O:1}, no new match",
            "right=3 (B): window={A:1, D:1, O:1, B:1}, B has 1? matches=2/3",
            "right=4 (E): window={A:1, D:1, O:1, B:1, E:1}, no new match",
            "right=5 (C): window={A:1, D:1, O:1, B:1, E:1, C:1}, C has 1? matches=3/3",
            "  Valid! window='ADOBEC', len=6",
            "  Shrink: remove A, len=5",
            "  Shrink: remove D, len=4, 'OBECOD'? No, still valid",
            "  ...",
            "right=9 (A): window grows",
            "right=10 (N): window grows",
            "right=11 (C): duplicates, count increased",
            "right=12 (B): duplicates, count increased",
            "minWindow found = 'BANC' with len=4",
          ],
        },
      ],
      timeComplexity: "O(n + m)",
      timeWhy: "Each character visited at most twice (right and left pointers).",
      spaceComplexity: "O(1)",
      spaceWhy: "Maps store at most unique characters.",
      weaknesses: [
        "Complex logic with multiple conditions.",
        "Requires careful handling of character counts.",
      ],
      mistakes: [
        {
          bug: "Didn't update matches when shrinking",
          why: "Matches count would be incorrect.",
        },
        {
          bug: "Used > instead of >= when checking count equality",
          why: "Off-by-one in matching logic.",
        },
      ],
      quiz: {
        question: "When is matches == required.size()?",
        options: [
          "All characters have exact count",
          "All unique required chars have >= required count",
          "Window is empty",
          "Left pointer at end",
        ],
        answer: 1,
      },
      pausePrompt: "Manually trace s='ab', t='ba'. What's the minimum window?",
    },
  ],
  visualSummary:
    "Brute force: all substrings O(n²m). Optimal: sliding window O(n+m) with expand-shrink.",
  fixTheCode: {
    brokenCode: `String minWindow(String s, String t) {
    Map<Character, Integer> required = new HashMap<>();
    for (char c : t.toCharArray()) {
        required.put(c, required.getOrDefault(c, 0) + 1);
    }

    Map<Character, Integer> window = new HashMap<>();
    int left = 0, matches = 0;
    int minLen = Integer.MAX_VALUE, minStart = 0;

    for (int right = 0; right < s.length(); right++) {
        char rightChar = s.charAt(right);
        window.put(rightChar, window.getOrDefault(rightChar, 0) + 1);

        // BUG: No matches increment!
        while (window.size() == required.size()) {  // BUG: Wrong condition!
            if (right - left + 1 < minLen) {
                minLen = right - left + 1;
                minStart = left;
            }
            window.put(s.charAt(left), window.get(s.charAt(left)) - 1);
            left++;
        }
    }

    return minLen == Integer.MAX_VALUE ? "" : s.substring(minStart, minStart + minLen);
}`,
    bugs: [
      "Doesn't track matches (when requirements are met).",
      "Uses window.size() == required.size(), but window might have extra chars not in t.",
      "Condition is wrong: should check if all required chars have sufficient counts.",
    ],
    fixedCode: `String minWindow(String s, String t) {
    Map<Character, Integer> required = new HashMap<>();
    for (char c : t.toCharArray()) {
        required.put(c, required.getOrDefault(c, 0) + 1);
    }

    Map<Character, Integer> window = new HashMap<>();
    int left = 0, matches = 0;
    int minLen = Integer.MAX_VALUE, minStart = 0;

    for (int right = 0; right < s.length(); right++) {
        char rightChar = s.charAt(right);
        window.put(rightChar, window.getOrDefault(rightChar, 0) + 1);

        // FIX: Track matches when requirements met
        if (required.containsKey(rightChar) &&
            window.get(rightChar).equals(required.get(rightChar))) {
            matches++;
        }

        // FIX: Correct condition
        while (matches == required.size()) {
            if (right - left + 1 < minLen) {
                minLen = right - left + 1;
                minStart = left;
            }
            char leftChar = s.charAt(left);
            window.put(leftChar, window.get(leftChar) - 1);

            if (required.containsKey(leftChar) &&
                window.get(leftChar) < required.get(leftChar)) {
                matches--;
            }
            left++;
        }
    }

    return minLen == Integer.MAX_VALUE ? "" : s.substring(minStart, minStart + minLen);
}`,
    debugSteps: [
      "Broken: wrong shrinking condition, misses valid windows",
      "Fixed: tracks matches correctly, finds minimum window",
    ],
  },
  timedMinutes: 40,
  timedPrompt: "Code the sliding window solution in 40 minutes. Handle matching correctly.",
  masteryQuiz: [
    {
      category: "concept",
      question: "What does matches track?",
      options: [
        "Total characters in window",
        "Unique required chars with sufficient counts",
        "Window size",
        "Left pointer position",
      ],
      answer: 1,
    },
    {
      category: "technique",
      question: "When to increment matches?",
      options: [
        "Always",
        "When char count goes from <required to >=required",
        "At window boundaries",
        "Never",
      ],
      answer: 1,
    },
    {
      category: "complexity",
      question: "Time complexity?",
      options: [
        "O(n²)",
        "O(nm)",
        "O(n+m)",
        "O(1)",
      ],
      answer: 2,
    },
  ],
  takeaways: [
    "Expand right to find valid windows.",
    "Shrink left to minimize window while valid.",
    "Track matches: unique required chars with sufficient counts.",
    "O(n+m) time, efficient sliding window.",
  ],
  relatedPatterns: [
    "Permutation in String (fixed window, simpler condition)",
    "Longest Substring Without Repeating Characters (simpler sliding window)",
  ],
};
