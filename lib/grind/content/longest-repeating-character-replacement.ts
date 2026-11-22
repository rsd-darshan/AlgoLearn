import type { GrindProblemContent } from "../types";

export const longestRepeatingCharacterReplacementGrind: GrindProblemContent = {
  slug: "longest-repeating-character-replacement",
  pattern: "Sliding Window",
  dataStructures: ["Sliding Window", "Character Frequency"],
  depth: "full",
  realWorldAnalogy:
    "You're editing a document. In a substring, you want all characters to be the same (all 'A's or all 'B's). You can replace up to k characters. Expand your selection to include more characters. If you need more than k replacements, shrink from the left. Track the longest selection where you needed <= k replacements.",
  analogy:
    "Given a string and integer k, find the length of the longest substring where you can make all characters the same by replacing at most k characters.",
  intuition:
    "Sliding window: track character frequencies. A substring is valid if (window_size - max_frequency) <= k (need at most k replacements). Expand right, shrink left if invalid.",
  whyTricky: [
    "Need to track frequencies of each character in the window.",
    "Condition: window_length - most_frequent_char_count <= k.",
    "Window expands to right, shrinks from left when invalid.",
  ],
  hiddenClues: [
    "Keep frequency count of each character.",
    "Most frequent character in window = max_freq.",
    "Characters to replace = window_length - max_freq.",
    "Valid if characters_to_replace <= k.",
  ],
  constraints: [
    "1 ≤ s.length ≤ 10^5",
    "0 ≤ k ≤ s.length",
    "s consists of uppercase English letters",
  ],
  examples: [
    {
      input: 's = "ABAB", k = 2',
      output: "4",
      explanation: "Replace 2 'A's to get 'BBBB' or replace 2 'B's to get 'AAAA'. Length = 4.",
    },
    {
      input: 's = "AABABBA", k = 1',
      output: "4",
      explanation: 'Longest is "AABAA". Replace 1 "B" to get "AAAAA". Length = 4.',
    },
  ],
  edgeCases: [
    "k = 0 → longest run of same character",
    "k >= length → entire string (replace all)",
    "All unique characters → length = k+1",
  ],
  interviewerFocus: [
    "Explain the condition: window_length - max_freq <= k.",
    "Why shrink left when condition fails?",
    "How do you track character frequencies?",
  ],
  whyBruteFirst:
    "Brute force: all substrings = O(n²) substrings × O(n) validity check = O(n³). Sliding window with frequency tracking = O(n).",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — All Substrings",
      intuition:
        "Generate all substrings. For each, count characters, find max frequency. Check if valid. Track max length.",
      whyBeginners: "Try all substrings and see which is longest with at most k replacements.",
      theory: "Two nested loops O(n²). For each substring, count frequencies O(26 letters).",
      logicSteps: [
        "For each starting position i:",
        "  For each ending position j (where j >= i):",
        "    Count character frequencies in [i..j]",
        "    Find max frequency",
        "    Check if (j-i+1) - max_freq <= k",
        "    Track max length",
      ],
      code: `int characterReplacement(String s, int k) {
    int maxLength = 0;

    // Try all substrings
    for (int i = 0; i < s.length(); i++) {
        int[] freq = new int[26];  // Count each letter

        for (int j = i; j < s.length(); j++) {
            freq[s.charAt(j) - 'A']++;

            // Find max frequency
            int maxFreq = 0;
            for (int f : freq) {
                maxFreq = Math.max(maxFreq, f);
            }

            // Check if valid
            int windowLength = j - i + 1;
            int replacements = windowLength - maxFreq;

            if (replacements <= k) {
                maxLength = Math.max(maxLength, windowLength);
            }
        }
    }

    return maxLength;
}`,
      codeAnnotations: [
        {
          line: "freq[s.charAt(j) - 'A']++",
          why: "Increment count for letter at position j.",
        },
        {
          line: "int replacements = windowLength - maxFreq",
          why: "Characters that need replacing.",
        },
      ],
      dryRun: [
        {
          label: 's = "ABAB", k = 2',
          lines: [
            "i=0: A (freq=[1,0,...], max=1, repl=1-1=0<=2? YES, len=1)",
            "     AB (freq=[1,1,...], max=1, repl=2-1=1<=2? YES, len=2)",
            "     ABA (freq=[2,1,...], max=2, repl=3-2=1<=2? YES, len=3)",
            "     ABAB (freq=[2,2,...], max=2, repl=4-2=2<=2? YES, len=4) ← MAX",
            "i=1: B (freq=[0,1,...], max=1, repl=1-1=0<=2? YES, len=1)",
            "     BA (freq=[1,1,...], max=1, repl=2-1=1<=2? YES, len=2)",
            "     BAB (freq=[1,2,...], max=2, repl=3-2=1<=2? YES, len=3)",
            "i=2: A (freq=[1,0,...], max=1, repl=1-1=0<=2? YES, len=1)",
            "     AB (freq=[1,1,...], max=1, repl=2-1=1<=2? YES, len=2)",
            "i=3: B (freq=[0,1,...], max=1, repl=1-1=0<=2? YES, len=1)",
            "maxLength = 4 ✓",
          ],
        },
      ],
      timeComplexity: "O(n³)",
      timeWhy: "Substrings O(n²) × finding max freq O(26) ≈ O(n²).",
      spaceComplexity: "O(1)",
      spaceWhy: "Frequency array of fixed size 26.",
      weaknesses: [
        "Very slow for large n.",
        "Recalculates max frequency repeatedly.",
      ],
      mistakes: [
        {
          bug: "Forgot to count frequency correctly",
          why: "Need to increment as we expand.",
        },
      ],
      quiz: {
        question: "Replacements needed = ?",
        options: [
          "Max frequency",
          "Window length",
          "Window length - max frequency",
          "k",
        ],
        answer: 2,
      },
    },
    {
      level: "optimal",
      title: "Optimal — Sliding Window with Frequency",
      intuition:
        "Sliding window with frequency array. Expand right to add characters. If condition fails, shrink left. Condition: window_length - max_freq <= k.",
      whyBeginners:
        "Keep a counter of each letter in the window. When you expand, add the new letter's count. If you need more than k replacements, shrink from the left.",
      theory:
        "Window tracking with frequency array. Validity: window_length - max_freq <= k. Shrink from left when invalid.",
      logicSteps: [
        "Step 1: left=0, freq array, maxFreq=0",
        "Step 2: For each right pointer:",
        "  Increment freq[right]",
        "  Update maxFreq",
        "  While (right-left+1) - maxFreq > k:",
        "    Decrement freq[left]",
        "    left++",
        "  Update max window length",
      ],
      code: `int characterReplacement(String s, int k) {
    int[] freq = new int[26];
    int left = 0, maxFreq = 0, maxLength = 0;

    for (int right = 0; right < s.length(); right++) {
        // Add character at right
        freq[s.charAt(right) - 'A']++;
        maxFreq = Math.max(maxFreq, freq[s.charAt(right) - 'A']);

        // Shrink window if invalid
        while ((right - left + 1) - maxFreq > k) {
            freq[s.charAt(left) - 'A']--;
            left++;
        }

        // Update max length
        maxLength = Math.max(maxLength, right - left + 1);
    }

    return maxLength;
}`,
      codeAnnotations: [
        {
          line: "freq[s.charAt(right) - 'A']++",
          why: "Increment frequency of character at right.",
        },
        {
          line: "maxFreq = Math.max(maxFreq, freq[s.charAt(right) - 'A'])",
          why: "Track max frequency in current window.",
        },
        {
          line: "while ((right - left + 1) - maxFreq > k)",
          why: "Shrink if replacements needed > k.",
        },
      ],
      dryRun: [
        {
          label: 's = "ABAB", k = 2',
          lines: [
            "left=0, maxFreq=0, maxLength=0",
            "",
            "right=0 (A): freq[A]++→1, maxFreq=1",
            "  window=1, repl=1-1=0<=2? valid",
            "  maxLength=1",
            "",
            "right=1 (B): freq[B]++→1, maxFreq=1",
            "  window=2, repl=2-1=1<=2? valid",
            "  maxLength=2",
            "",
            "right=2 (A): freq[A]++→2, maxFreq=2",
            "  window=3, repl=3-2=1<=2? valid",
            "  maxLength=3",
            "",
            "right=3 (B): freq[B]++→2, maxFreq=2",
            "  window=4, repl=4-2=2<=2? valid",
            "  maxLength=4",
            "",
            "Return 4 ✓",
          ],
        },
      ],
      timeComplexity: "O(n)",
      timeWhy: "Each character visited by right pointer once. Left pointer also traverses once.",
      spaceComplexity: "O(1)",
      spaceWhy: "Frequency array of fixed size 26.",
      weaknesses: [
        "maxFreq doesn't shrink when left moves (minor optimization, doesn't affect correctness).",
        "But very efficient.",
      ],
      mistakes: [
        {
          bug: "Updated maxFreq only, never decremented it",
          why: "When left shrinks, character count decreases, but maxFreq stays high (still valid logic).",
        },
        {
          bug: "Used > instead of >=",
          why: "Condition should be > k, not >= k.",
        },
      ],
      quiz: {
        question: "When do we shrink the window?",
        options: [
          "Always move both pointers",
          "When (window_length - maxFreq) > k",
          "When left pointer reaches right",
          "Never shrink",
        ],
        answer: 1,
      },
      pausePrompt: "Manually trace 'AABCCCCCCDE' with k=2. What's the longest?",
    },
  ],
  visualSummary:
    "Brute force: all substrings O(n³). Optimal: sliding window O(n) tracking frequencies.",
  fixTheCode: {
    brokenCode: `int characterReplacement(String s, int k) {
    int[] freq = new int[26];
    int left = 0, maxFreq = 0, maxLength = 0;

    for (int right = 0; right < s.length(); right++) {
        freq[s.charAt(right) - 'A']++;
        maxFreq = Math.max(maxFreq, freq[s.charAt(right) - 'A']);

        // BUG: No shrinking!
        maxLength = Math.max(maxLength, right - left + 1);
    }

    return maxLength;
}`,
    bugs: [
      "Doesn't shrink left pointer when window becomes invalid.",
      "Input 'AABAA' with k=1 would include 'AAB' as valid, then 'AABA' (needs 1 repl), then 'AABAA' (needs 2 repls, should shrink).",
      "Returns wrong answer (too large).",
    ],
    fixedCode: `int characterReplacement(String s, int k) {
    int[] freq = new int[26];
    int left = 0, maxFreq = 0, maxLength = 0;

    for (int right = 0; right < s.length(); right++) {
        freq[s.charAt(right) - 'A']++;
        maxFreq = Math.max(maxFreq, freq[s.charAt(right) - 'A']);

        // FIX: Shrink when invalid
        while ((right - left + 1) - maxFreq > k) {
            freq[s.charAt(left) - 'A']--;
            left++;
        }

        maxLength = Math.max(maxLength, right - left + 1);
    }

    return maxLength;
}`,
    debugSteps: [
      "Broken: returns length 5 for 'AABAA' with k=1 (needs 2 repls)",
      "Fixed: shrinks when needed, returns correct 4",
    ],
  },
  timedMinutes: 25,
  timedPrompt: "Code the sliding window solution in 25 minutes. Watch the shrinking condition.",
  masteryQuiz: [
    {
      category: "concept",
      question: "What does maxFreq represent?",
      options: [
        "Total characters in window",
        "Most frequent character count in current window",
        "Largest k value",
        "Position of max character",
      ],
      answer: 1,
    },
    {
      category: "technique",
      question: 'Condition to shrink: (window_len - maxFreq) > k means?',
      options: [
        "Window is too big",
        "Replacements needed exceed k",
        "Left pointer exceeds right",
        "All characters same",
      ],
      answer: 1,
    },
    {
      category: "complexity",
      question: "Time complexity of optimal?",
      options: [
        "O(n²)",
        "O(n log n)",
        "O(n)",
        "O(1)",
      ],
      answer: 2,
    },
  ],
  takeaways: [
    "Sliding window with character frequency tracking.",
    "Valid if: window_length - max_frequency <= k.",
    "Expand right, shrink left when invalid.",
    "O(n) time with constant space (26 letters).",
  ],
  relatedPatterns: [
    "Longest Substring Without Repeating Characters (sliding window variant)",
    "Permutation in String (sliding window with matching)",
  ],
};
