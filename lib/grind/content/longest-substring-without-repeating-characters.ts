import type { GrindProblemContent } from "../types";

export const longestSubstringWithoutRepeatingCharactersGrind: GrindProblemContent = {
  slug: "longest-substring-without-repeating-characters",
  pattern: "Sliding Window",
  dataStructures: ["Sliding Window", "HashMap", "Character Set"],
  depth: "full",
  realWorldAnalogy:
    "Imagine reading a long book and tracking unique letters you've seen in the current page. When you see a repeated letter, you bookmark where the previous occurrence was and skip to just after it (new starting point). Track the longest stretch of unique letters you've seen.",
  analogy:
    "Given a string, find the length of the longest substring without repeating characters.",
  intuition:
    "Sliding window: maintain a window of unique characters. Expand by moving right pointer. When we hit a repeat, shrink from left until repeat is gone. Track max window size.",
  whyTricky: [
    "Brute force: all substrings = O(n³) checking each.",
    "Window approach: expand and shrink = O(n) with HashSet tracking.",
    "Must track last position of each character to shrink correctly.",
  ],
  hiddenClues: [
    "HashMap stores: character → last seen index.",
    "Expand right: add characters to window.",
    "If character repeats: move left to just after previous occurrence.",
    "Track max window size seen.",
  ],
  constraints: [
    "0 ≤ s.length ≤ 5 × 10^4",
    "s consists of English letters, digits, symbols, and spaces",
  ],
  examples: [
    {
      input: 's = "abcabcbb"',
      output: "3",
      explanation: "Longest without repeating: 'abc' or 'bca' or 'cab'. Length = 3.",
    },
    {
      input: 's = "bbbbb"',
      output: "1",
      explanation: "Only 'b' is unique. Length = 1.",
    },
    {
      input: 's = "pwwkew"',
      output: "3",
      explanation: 'Longest: "wke". Length = 3.',
    },
  ],
  edgeCases: [
    "Empty string → 0",
    "All unique → length of string",
    "All same character → 1",
  ],
  interviewerFocus: [
    "Walk me through the sliding window approach.",
    "How do you handle duplicate characters?",
    "Why use a HashMap instead of HashSet?",
    "What's the time complexity?",
  ],
  whyBruteFirst:
    "Brute force: all substrings = O(n²) substrings × O(n) checking = O(n³). Sliding window: O(n) with HashSet tracking characters.",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — All Substrings",
      intuition:
        "Generate all substrings. For each, check if all characters are unique. Track max length.",
      whyBeginners:
        "Try all possible substrings and see which is longest without repeating.",
      theory:
        "Two nested loops generate substrings. Inner loop checks uniqueness using Set.",
      logicSteps: [
        "For each starting position i:",
        "  For each ending position j (where j >= i):",
        "    Check if substring [i..j] has all unique characters",
        "    Track max length",
      ],
      code: `int lengthOfLongestSubstring(String s) {
    int maxLength = 0;

    // Try all substrings
    for (int i = 0; i < s.length(); i++) {
        Set<Character> seen = new HashSet<>();

        for (int j = i; j < s.length(); j++) {
            char c = s.charAt(j);

            // If duplicate found, break
            if (seen.contains(c)) break;

            seen.add(c);
            maxLength = Math.max(maxLength, j - i + 1);
        }
    }

    return maxLength;
}`,
      codeAnnotations: [
        {
          line: "if (seen.contains(c)) break",
          why: "If we see a repeat, this substring can't be extended.",
        },
        {
          line: "maxLength = Math.max(maxLength, j - i + 1)",
          why: "Length from i to j inclusive.",
        },
      ],
      dryRun: [
        {
          label: 's = "abcabcbb"',
          lines: [
            "i=0: seen={} → a (seen={a}, len=1) → b (seen={a,b}, len=2) → c (seen={a,b,c}, len=3) → a (repeat, break)",
            "i=1: seen={} → b (seen={b}, len=1) → c (seen={b,c}, len=2) → a (seen={a,b,c}, len=3) → b (repeat, break)",
            "i=2: seen={} → c (seen={c}, len=1) → a (seen={a,c}, len=2) → b (seen={a,b,c}, len=3) → c (repeat, break)",
            "i=3: seen={} → a (seen={a}, len=1) → b (seen={a,b}, len=2) → c (seen={a,b,c}, len=3) → b (repeat, break)",
            "i=4: seen={} → b (seen={b}, len=1) → c (seen={b,c}, len=2) → b (repeat, break)",
            "i=5: seen={} → c (seen={c}, len=1) → b (seen={b,c}, len=2) → b (repeat, break)",
            "i=6: seen={} → b (seen={b}, len=1) → b (repeat, break)",
            "maxLength = 3 ✓",
          ],
        },
      ],
      timeComplexity: "O(n²) or O(n³)",
      timeWhy: "Two nested loops O(n²). Inner Set operations can be O(n) in worst case.",
      spaceComplexity: "O(min(n, k))",
      spaceWhy: "Set stores at most k unique characters (k = charset size).",
      weaknesses: [
        "Slow for large strings.",
        "Doesn't leverage sliding window efficiently.",
      ],
      mistakes: [
        {
          bug: "Didn't check contains before adding",
          why: "Would miss duplicates.",
        },
      ],
      quiz: {
        question: "When we see a duplicate, why break?",
        options: [
          "Optimization",
          "Substring from i with repeat can't be longer",
          "Required by problem",
          "Arbitrary",
        ],
        answer: 1,
      },
    },
    {
      level: "optimal",
      title: "Optimal — Sliding Window with HashMap",
      intuition:
        "Two pointers (left, right) form a window. Expand right to include characters. If duplicate, shrink left to remove previous occurrence. Track max window size.",
      whyBeginners:
        "Use two fingers: left and right. Expand right to add characters. When you see a repeat, move left to skip the previous one.",
      theory:
        "HashMap stores character → index. Sliding window: expand right, check for duplicates, shrink left if needed.",
      logicSteps: [
        "Step 1: left=0, HashMap with char→index, maxLength=0",
        "Step 2: For each right pointer:",
        "  If character at right is in map and its index >= left:",
        "    Move left to index after previous occurrence",
        "  Add/update character in map with current index",
        "  Update max length",
      ],
      code: `int lengthOfLongestSubstring(String s) {
    Map<Character, Integer> lastSeen = new HashMap<>();
    int left = 0, maxLength = 0;

    for (int right = 0; right < s.length(); right++) {
        char c = s.charAt(right);

        // If duplicate exists in current window
        if (lastSeen.containsKey(c) && lastSeen.get(c) >= left) {
            // Move left to skip previous occurrence
            left = lastSeen.get(c) + 1;
        }

        // Add/update character
        lastSeen.put(c, right);

        // Update max length
        maxLength = Math.max(maxLength, right - left + 1);
    }

    return maxLength;
}`,
      codeAnnotations: [
        {
          line: "if (lastSeen.containsKey(c) && lastSeen.get(c) >= left)",
          why: "Duplicate exists in current window if index >= left.",
        },
        {
          line: "left = lastSeen.get(c) + 1",
          why: "Move left to just after previous occurrence.",
        },
        {
          line: "lastSeen.put(c, right)",
          why: "Update character's latest position.",
        },
      ],
      dryRun: [
        {
          label: 's = "abcabcbb"',
          lines: [
            "left=0, maxLength=0",
            "",
            "right=0, c='a': not in map → put(a,0), len=0-0+1=1, max=1",
            "right=1, c='b': not in map → put(b,1), len=1-0+1=2, max=2",
            "right=2, c='c': not in map → put(c,2), len=2-0+1=3, max=3",
            "right=3, c='a': in map at 0 >= left(0) → left=0+1=1, put(a,3), len=3-1+1=3, max=3",
            "right=4, c='b': in map at 1 >= left(1) → left=1+1=2, put(b,4), len=4-2+1=3, max=3",
            "right=5, c='c': in map at 2 >= left(2) → left=2+1=3, put(c,5), len=5-3+1=3, max=3",
            "right=6, c='b': in map at 4 >= left(3) → left=4+1=5, put(b,6), len=6-5+1=2, max=3",
            "right=7, c='b': in map at 6 >= left(5) → left=6+1=7, put(b,7), len=7-7+1=1, max=3",
            "Return 3 ✓",
          ],
        },
      ],
      timeComplexity: "O(n)",
      timeWhy: "Each character visited at most twice (right pointer, then left pointer passes).",
      spaceComplexity: "O(min(n, k))",
      spaceWhy: "HashMap stores at most k unique characters.",
      weaknesses: [
        "Slightly complex logic with left pointer movement.",
        "But very efficient.",
      ],
      mistakes: [
        {
          bug: "Didn't check lastSeen.get(c) >= left",
          why: "Character might be in map but before left (outside window).",
        },
        {
          bug: "Moved left to lastSeen.get(c) instead of lastSeen.get(c)+1",
          why: "Would include the duplicate in the new window.",
        },
      ],
      quiz: {
        question: "Why move left to lastSeen.get(c) + 1?",
        options: [
          "Skip the duplicate character",
          "Move left to just after previous occurrence",
          "Standard rule",
          "Arbitrary increment",
        ],
        answer: 1,
      },
      pausePrompt: "Manually trace 'dvdf'. At each step, what's the window?",
    },
  ],
  visualSummary:
    "Brute force: all substrings O(n²/n³). Optimal: sliding window O(n) with HashMap tracking.",
  fixTheCode: {
    brokenCode: `int lengthOfLongestSubstring(String s) {
    Map<Character, Integer> lastSeen = new HashMap<>();
    int left = 0, maxLength = 0;

    for (int right = 0; right < s.length(); right++) {
        char c = s.charAt(right);

        if (lastSeen.containsKey(c)) {
            left = lastSeen.get(c);  // BUG: Should be +1
        }

        lastSeen.put(c, right);
        maxLength = Math.max(maxLength, right - left + 1);
    }

    return maxLength;
}`,
    bugs: [
      "Set left to lastSeen.get(c) instead of lastSeen.get(c) + 1.",
      "This includes the duplicate character in the window.",
      "Input 'au' would incorrectly handle when 'u' repeats.",
    ],
    fixedCode: `int lengthOfLongestSubstring(String s) {
    Map<Character, Integer> lastSeen = new HashMap<>();
    int left = 0, maxLength = 0;

    for (int right = 0; right < s.length(); right++) {
        char c = s.charAt(right);

        if (lastSeen.containsKey(c) && lastSeen.get(c) >= left) {
            // FIX: Move left to AFTER previous occurrence
            left = lastSeen.get(c) + 1;
        }

        lastSeen.put(c, right);
        maxLength = Math.max(maxLength, right - left + 1);
    }

    return maxLength;
}`,
    debugSteps: [
      "Broken: includes duplicate in window, gives wrong lengths",
      "Fixed: moves left past duplicate, correctly excludes it",
    ],
  },
  timedMinutes: 25,
  timedPrompt: "Code the sliding window solution in 25 minutes. Handle duplicates with HashMap.",
  masteryQuiz: [
    {
      category: "concept",
      question: "What does the window represent?",
      options: [
        "All characters in string",
        "Substring from left to right without repeats",
        "Random characters",
        "Sorted substring",
      ],
      answer: 1,
    },
    {
      category: "technique",
      question: "Why use HashMap instead of HashSet?",
      options: [
        "Faster performance",
        "Stores character → index to know where to shrink",
        "Required by problem",
        "Personal preference",
      ],
      answer: 1,
    },
    {
      category: "edge case",
      question: "If character is in map but before left pointer, do we move left?",
      options: [
        "Yes, always",
        "No, it's outside current window",
        "Only if duplicate",
        "Never",
      ],
      answer: 1,
    },
  ],
  takeaways: [
    "Sliding window: left and right pointers bound a substring.",
    "Expand right to add characters.",
    "When duplicate found, shrink left to remove previous occurrence.",
    "HashMap tracks character → last seen index for efficient shrinking.",
  ],
  relatedPatterns: [
    "Permutation in String (sliding window with constraints)",
    "Minimum Window Substring (sliding window variant)",
  ],
};
