import type { GrindProblemContent } from "../types";

export const validAnagramGrind: GrindProblemContent = {
  slug: "valid-anagram",
  pattern: "Frequency Count",
  dataStructures: ["Frequency Counter", "Sorting"],
  depth: "full",
  realWorldAnalogy:
    "Imagine you have a box of letter tiles (like from Scrabble). Your friend has another box. You want to know: do both boxes contain exactly the same letters, the same number of times? The order doesn't matter. If both boxes have 2 A's, 1 B, and 1 C, then they match — they're anagrams.",
  analogy:
    "Two words are anagrams if they use the exact same letters the same number of times. The order just shuffles them around.",
  intuition:
    "Given two strings s and t, check if they're anagrams: same letters, same counts, any order. (Only lowercase English letters)",
  whyTricky: [
    "Don't just check if both have same letters — you need the SAME COUNT of each letter.",
    "If one word is shorter, they can't be anagrams — quick exit!",
    "The simple approach (sorting) is slow. A frequency counter is faster.",
  ],
  hiddenClues: [
    "Only 26 letters (a-z) → you need 26 buckets (not infinite).",
    "If lengths are different → they can't be anagrams → return false immediately.",
    "Count frequency of each letter → if all counts match → they're anagrams.",
  ],
  constraints: [
    "1 ≤ s.length, t.length ≤ 5 * 10^4",
    "s and t consist of lowercase English letters only",
  ],
  examples: [
    {
      input: 's = "anagram", t = "nagaram"',
      output: "true",
      explanation:
        "Both have: 3 a's, 1 n, 1 g, 1 r, 1 m. Order is different but letters are identical.",
    },
    {
      input: 's = "rat", t = "car"',
      output: "false",
      explanation:
        's has r,a,t but t has c,a,r. Different letters (c vs t), so not anagrams.',
    },
  ],
  edgeCases: [
    "Different lengths → immediately false",
    "Same word → true (it's an anagram of itself)",
    "Single letter → depends if letters match",
  ],
  interviewerFocus: [
    "Can you explain why this approach is O(n) instead of O(n log n)?",
    "Why do we use exactly 26 buckets and not a HashMap?",
    "How would you modify this if strings had uppercase, numbers, or special characters?",
  ],
  whyBruteFirst:
    "The brute force approach (sorting) is easiest to understand and code. It works. Then we learn WHY it's slow and discover the faster frequency counter approach.",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — Sort Both Strings",
      intuition: "If we sort both words alphabetically, anagrams will look identical. 'anagram' sorted = 'aaagmnr'. 'nagaram' sorted = 'aaagmnr'. Same!",
      whyBeginners: "Sorting groups all the same letters together. Once grouped, it's obvious if they match.",
      theory: "The Algorithm: (1) Check if lengths match. (2) Sort both strings. (3) Compare sorted results.",
      logicSteps: [
        "Step 1: If s and t have different lengths, they can't be anagrams → return false",
        "Step 2: Convert both strings to character arrays",
        "Step 3: Sort both arrays alphabetically",
        "Step 4: Compare the sorted arrays — if they're identical, it's an anagram",
      ],
      code: `boolean isAnagram(String s, String t) {
    // Step 1: Quick exit if lengths are different
    if (s.length() != t.length()) return false;

    // Step 2 & 3: Convert to char arrays and sort them
    char[] sChars = s.toCharArray();
    char[] tChars = t.toCharArray();
    Arrays.sort(sChars);      // Sort s: "anagram" → "aaagmnr"
    Arrays.sort(tChars);      // Sort t: "nagaram" → "aaagmnr"

    // Step 4: After sorting, anagrams are identical
    return Arrays.equals(sChars, tChars);
}`,
      codeAnnotations: [
        {
          line: "if (s.length() != t.length())",
          why: "Different lengths mean different letter counts. Quick exit saves time."
        },
        {
          line: "toCharArray()",
          why: "Convert string to array of characters so we can sort them."
        },
        {
          line: "Arrays.sort()",
          why: "Sorts alphabetically. Anagrams become identical after sorting."
        },
        {
          line: "Arrays.equals()",
          why: "Compares two arrays element by element."
        },
      ],
      dryRun: [
        {
          label: "Example: s='ab', t='ba'",
          lines: [
            "s.length()=2, t.length()=2 ✓ (continue)",
            "sChars = ['a','b']",
            "tChars = ['b','a']",
            "After sort: sChars = ['a','b']",
            "After sort: tChars = ['a','b']",
            "Arrays.equals(['a','b'], ['a','b']) → true ✓",
          ]
        },
        {
          label: "Example: s='ab', t='aa'",
          lines: [
            "s.length()=2, t.length()=2 ✓ (continue)",
            "sChars = ['a','b']",
            "tChars = ['a','a']",
            "After sort: sChars = ['a','b']",
            "After sort: tChars = ['a','a']",
            "Arrays.equals(['a','b'], ['a','a']) → false ✗",
          ]
        },
      ],
      timeComplexity: "O(n log n)",
      timeWhy: "n = length of string. Sorting takes n log n time. That's the slowest part. Everything else is O(n).",
      spaceComplexity: "O(n)",
      spaceWhy: "We create two char arrays (each size n) to store the converted strings.",
      weaknesses: [
        "Sorting is slow for large strings.",
        "Interview hint: 'Can you do this in O(n) time?' — that's when you switch to counting.",
      ],
      mistakes: [
        {
          bug: "Forgot length check",
          why: "You'll waste time sorting strings of different lengths. Check lengths first!"
        },
        {
          bug: "Compared original strings instead of sorted arrays",
          why: "Original 'anagram' ≠ 'nagaram' even though they're anagrams. You MUST sort first."
        },
      ],
      quiz: {
        question: "After sorting, why do anagrams look identical?",
        options: [
          "Sorting removes duplicate letters",
          "Sorting puts all same letters together in order",
          "Sorting changes the meaning of letters",
          "Sorting compares dictionary order",
        ],
        answer: 1,
      },
      pausePrompt: "Before reading further: sort 'listen' and 'silent' by hand. Do they match?",
    },
    {
      level: "optimal",
      title: "Optimal — Frequency Counter (O(n) Time!)",
      intuition: "Instead of sorting, count how many of each letter appears in s, then subtract for t. If all counts end at zero, they're anagrams.",
      whyBeginners: "We use an array of 26 buckets (one for each letter a-z). We count 'add letters from s' and 'subtract letters from t'. If everything balances to zero, it's an anagram.",
      theory: "The Data Structure: int[26] array where index 0='a', index 1='b', ... index 25='z'. Count tells us how many of each letter we have.",
      logicSteps: [
        "Step 1: If lengths differ → return false",
        "Step 2: Create array of 26 buckets (one per letter)",
        "Step 3: Loop through both strings simultaneously:",
        "  - For each letter in s: increment its bucket",
        "  - For each letter in t: decrement its bucket",
        "Step 4: Check if all buckets are zero. If yes → anagram. If any bucket ≠ 0 → not an anagram.",
      ],
      code: `boolean isAnagram(String s, String t) {
    // Step 1: Quick exit if lengths differ
    if (s.length() != t.length()) return false;

    // Step 2: Create 26 buckets (indices 0-25 for 'a'-'z')
    int[] count = new int[26];

    // Step 3: Count letters from both strings simultaneously
    for (int i = 0; i < s.length(); i++) {
        // Get character and convert to index (a=0, b=1, ... z=25)
        count[s.charAt(i) - 'a']++;   // Add letter from s
        count[t.charAt(i) - 'a']--;   // Subtract letter from t
    }

    // Step 4: Check if all buckets balance to zero
    for (int bucket : count) {
        if (bucket != 0) return false;  // If any bucket not zero → not anagram
    }
    return true;  // All buckets zero → anagrams!
}`,
      codeAnnotations: [
        {
          line: "int[] count = new int[26]",
          why: "26 buckets: index 0 for 'a', index 1 for 'b', ..., index 25 for 'z'. All start at 0."
        },
        {
          line: "s.charAt(i) - 'a'",
          why: "Magic! 'a'-'a'=0, 'b'-'a'=1, ... 'z'-'a'=25. This converts a character to its bucket index."
        },
        {
          line: "count[s.charAt(i) - 'a']++",
          why: "Increment the bucket for this letter. Count how many times it appears in s."
        },
        {
          line: "count[t.charAt(i) - 'a']--",
          why: "Decrement the bucket for this letter. 'Undo' one from t. If final count is 0, letters match!"
        },
        {
          line: "for (int bucket : count)",
          why: "Enhanced for-loop. Check all 26 buckets. If ANY bucket ≠ 0, not an anagram."
        },
      ],
      dryRun: [
        {
          label: "Example: s='ab', t='ba' (Anagram ✓)",
          lines: [
            "Lengths: 2 == 2 ✓",
            "count = [0,0,0,...,0] (26 zeros)",
            "",
            "i=0: s[0]='a', t[0]='b'",
            "  count['a'-'a']++ → count[0]++ → count=[1,0,0,...]",
            "  count['b'-'a']-- → count[1]-- → count=[1,-1,0,...]",
            "",
            "i=1: s[1]='b', t[1]='a'",
            "  count['b'-'a']++ → count[1]++ → count=[1,0,0,...]",
            "  count['a'-'a']-- → count[0]-- → count=[0,0,0,...]",
            "",
            "Final check: all buckets are 0 → return true ✓",
          ]
        },
        {
          label: "Example: s='ab', t='aa' (NOT an anagram ✗)",
          lines: [
            "Lengths: 2 == 2 ✓",
            "count = [0,0,0,...,0]",
            "",
            "i=0: s[0]='a', t[0]='a'",
            "  count['a'-'a']++ → count[0]++ → count=[1,0,0,...]",
            "  count['a'-'a']-- → count[0]-- → count=[0,0,0,...]",
            "",
            "i=1: s[1]='b', t[1]='a'",
            "  count['b'-'a']++ → count[1]++ → count=[0,1,0,...]",
            "  count['a'-'a']-- → count[0]-- → count=[-1,1,0,...]",
            "",
            "Final check: count[0]=-1, count[1]=1 → NOT zero → return false ✗",
          ]
        },
      ],
      timeComplexity: "O(n)",
      timeWhy: "We loop through the string ONCE (that's O(n)). Then we check 26 buckets (that's just 26 checks = O(1)). Total = O(n) + O(1) = O(n). No sorting!",
      spaceComplexity: "O(1)",
      spaceWhy: "We always use exactly 26 buckets (one per letter). Whether the string is 10 letters or 10,000 letters, we still use 26 buckets. That's constant space — O(1)!",
      weaknesses: [
        "Only works for lowercase letters a-z. If we need uppercase, numbers, or special characters, we'd use HashMap instead of int[26].",
      ],
      mistakes: [
        {
          bug: "Forgot to subtract from t's letters",
          why: "If you only count s, you'll match any string with same or more letters. Must SUBTRACT t to check exact match."
        },
        {
          bug: "Used two separate loops instead of one",
          why: "One loop is cleaner and faster: increment s, decrement t, both in same loop."
        },
        {
          bug: "Forgot length check at the beginning",
          why: "Optimization: if lengths differ, they can't be anagrams. Exit immediately!"
        },
      ],
      quiz: {
        question: "Why is this O(n) instead of O(n log n)?",
        options: [
          "We don't sort the string",
          "We count instead of comparing",
          "We use an array instead of recursion",
          "A and B are correct",
        ],
        answer: 3,
      },
      pausePrompt: "Before reading the dry run: trace through s='listen', t='silent' yourself. What should each bucket be?",
    },
  ],
  visualSummary: "Sorting: O(n log n) time. Frequency counter: O(n) time with O(1) space. Why? No sorting!",
  fixTheCode: {
    brokenCode: `boolean isAnagram(String s, String t) {
    int[] count = new int[26];

    // BUG: Both loops increment!
    for (int i = 0; i < s.length(); i++) {
        count[s.charAt(i) - 'a']++;
    }
    for (int i = 0; i < t.length(); i++) {
        count[t.charAt(i) - 'a']++;  // Should decrement!
    }

    for (int bucket : count) {
        if (bucket != 0) return false;
    }
    return true;
}`,
    bugs: [
      "Both loops ADD to the count. It should ADD for s, SUBTRACT for t.",
      "Missing length check at the start (minor optimization)."
    ],
    fixedCode: `boolean isAnagram(String s, String t) {
    if (s.length() != t.length()) return false;

    int[] count = new int[26];
    for (int i = 0; i < s.length(); i++) {
        count[s.charAt(i) - 'a']++;    // Add from s
        count[t.charAt(i) - 'a']--;    // Subtract from t
    }

    for (int bucket : count) {
        if (bucket != 0) return false;
    }
    return true;
}`,
    debugSteps: [
      "Test 1: s='ab' t='ba' → both increment wrongly → count['a']=2, count['b']=2 (wrong!)",
      "Test 2: s='ab' t='ba' → fixed code → count['a']=0, count['b']=0 (correct!)",
      "Key insight: ++ and -- cancel out if letters match perfectly",
    ],
  },
  timedMinutes: 15,
  timedPrompt: "Code the frequency counter approach in 15 minutes. Explain why it's O(n) instead of O(n log n).",
  masteryQuiz: [
    {
      category: "concept",
      question: "What makes two words anagrams?",
      options: [
        "Same length",
        "Same letters, same frequency, any order",
        "Alphabetically similar",
        "Same first letter",
      ],
      answer: 1,
    },
    {
      category: "technique",
      question: "Why use count[c - 'a'] instead of count[c]?",
      options: [
        "c might be negative",
        "To convert 'a'→0, 'b'→1, etc.",
        "It makes the code faster",
        "ASCII values are too big",
      ],
      answer: 1,
    },
    {
      category: "complexity",
      question: "Why is frequency counting O(1) space?",
      options: [
        "No array created",
        "Array size depends on input",
        "Always exactly 26 buckets (constant)",
        "Uses less memory than sorting",
      ],
      answer: 2,
    },
    {
      category: "tradeoff",
      question: "When would you use sorting instead of counting?",
      options: [
        "For lowercase letters only",
        "For uppercase, numbers, special chars (use HashMap instead)",
        "For very large strings",
        "Never — counting is always better",
      ],
      answer: 1,
    },
  ],
  takeaways: [
    "Frequency counting is faster than sorting (O(n) vs O(n log n))",
    "For 26 letters: use int[26]. For unlimited characters: use HashMap<Character, Integer>",
    "The 'subtract' trick is elegant: if all counts end at 0, they're anagrams",
    "Always check lengths first — quick exit if they don't match",
  ],
  relatedPatterns: [
    "Group Anagrams (group words by their anagram signature)",
    "Contains Duplicate (another frequency counting problem)",
  ],
};
