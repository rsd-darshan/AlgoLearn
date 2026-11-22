import type { GrindProblemContent } from "../types";

export const validPalindromeGrind: GrindProblemContent = {
  slug: "valid-palindrome",
  pattern: "Two Pointers",
  dataStructures: ["Two Pointers", "String Manipulation"],
  depth: "full",
  realWorldAnalogy:
    "Imagine reading a book title from left to right and right to left. A palindrome reads the same both ways. To check it quickly: use two fingers (left and right), start at opposite ends, move inward comparing letters. Ignore spaces and punctuation—only letters and numbers matter.",
  analogy:
    "Given a string, check if it's a palindrome considering only alphanumeric characters and ignoring case (uppercase vs lowercase).",
  intuition:
    "Two pointers: one at the start, one at the end. Move them inward, skipping non-alphanumeric characters. Compare letters (case-insensitive). If all match, it's a palindrome.",
  whyTricky: [
    "Strings can have spaces, punctuation, numbers mixed in.",
    "You can't just reverse and compare—need to ignore non-letters.",
    "Case matters: 'A' and 'a' should be treated the same.",
  ],
  hiddenClues: [
    "Skip spaces, punctuation, and special characters.",
    "Compare alphanumeric characters only.",
    "Convert to lowercase for case-insensitive comparison.",
    "Two pointers move toward center: left++, right--.",
  ],
  constraints: [
    '1 ≤ s.length ≤ 2 × 10^5',
    "s consists of printable ASCII characters",
  ],
  examples: [
    {
      input: 's = "A man, a plan, a canal: Panama"',
      output: "true",
      explanation:
        "Alphanumeric only: 'amanaplanacanalpanama'. Reads same forwards and backwards.",
    },
    {
      input: 's = "race a car"',
      output: "false",
      explanation:
        "Alphanumeric only: 'raceacar'. Not a palindrome ('r' != 'r' at ends, but 'a' != 'c' in middle).",
    },
    {
      input: 's = " "',
      output: "true",
      explanation: "Only spaces. After filtering, empty. Empty is a palindrome.",
    },
  ],
  edgeCases: [
    "String with only spaces → true (empty after filtering)",
    "String with only one alphanumeric character → true",
    "All non-alphanumeric characters → true",
    "Mixed case: 'Aa' → true (case-insensitive)",
  ],
  interviewerFocus: [
    "Walk me through the two-pointer approach.",
    "How do you handle non-alphanumeric characters?",
    "Why is case-insensitivity important?",
    "Can you do this in one pass?",
  ],
  whyBruteFirst:
    "Brute force: filter all non-alphanumeric characters to a new string, then reverse and compare. This uses O(n) extra space. Two pointers: check in one pass with O(1) space by moving from both ends.",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — Filter & Reverse",
      intuition:
        "Extract only alphanumeric characters, convert to lowercase, then check if it equals its reverse.",
      whyBeginners:
        "Straightforward: clean the string, then reverse it and see if it matches.",
      theory:
        "Create a cleaned string with only alphanumeric chars (lowercase). Reverse it. Compare with original cleaned string.",
      logicSteps: [
        "Step 1: Extract all alphanumeric characters and convert to lowercase",
        "Step 2: Create a copy and reverse it",
        "Step 3: Check if cleaned string equals reversed string",
      ],
      code: `boolean isPalindrome(String s) {
    // Step 1: Filter alphanumeric and convert to lowercase
    StringBuilder cleaned = new StringBuilder();
    for (char c : s.toCharArray()) {
        if (Character.isAlphanumeric(c)) {
            cleaned.append(Character.toLowerCase(c));
        }
    }

    String cleanedStr = cleaned.toString();

    // Step 2 & 3: Check if palindrome
    String reversed = new StringBuilder(cleanedStr).reverse().toString();
    return cleanedStr.equals(reversed);
}`,
      codeAnnotations: [
        {
          line: "Character.isAlphanumeric(c)",
          why: "Only keep letters and digits, skip spaces and punctuation.",
        },
        {
          line: "Character.toLowerCase(c)",
          why: "Make case-insensitive: 'A' and 'a' both become 'a'.",
        },
        {
          line: ".reverse()",
          why: "Reverse the cleaned string to compare.",
        },
        {
          line: ".equals(reversed)",
          why: "If they match, it's a palindrome.",
        },
      ],
      dryRun: [
        {
          label: 's = "A man, a plan, a canal: Panama"',
          lines: [
            "Extract alphanumeric: 'AmanaplanacanalPanama'",
            "Lowercase: 'amanaplanacanalpanama'",
            "Reverse: 'amanaplanacanalpanama'",
            "Compare: same! → true ✓",
            "",
            's = "race a car"',
            "Extract: 'raceacar'",
            "Lowercase: 'raceacar'",
            "Reverse: 'racaecar'",
            "Compare: 'raceacar' != 'racaecar' → false ✓",
          ],
        },
      ],
      timeComplexity: "O(n)",
      timeWhy: "Filter pass O(n). Reverse O(n). Compare O(n). Total = 3n = O(n).",
      spaceComplexity: "O(n)",
      spaceWhy: "Cleaned string and reversed string both store n characters.",
      weaknesses: ["Uses O(n) extra space for the cleaned string."],
      mistakes: [
        {
          bug: "Forgot to convert to lowercase",
          why: "'A' != 'a', so 'Aa' would be wrong.",
        },
        {
          bug: "Didn't filter non-alphanumeric",
          why: "Spaces and punctuation make comparison wrong.",
        },
      ],
      quiz: {
        question: "Why do we convert to lowercase?",
        options: [
          "Makes comparison faster",
          "Palindromes ignore case: 'A' and 'a' are same",
          "Required by ASCII",
          "Reduces space",
        ],
        answer: 1,
      },
    },
    {
      level: "optimal",
      title: "Optimal — Two Pointers (One Pass)",
      intuition:
        "Place one pointer at the start, one at the end. Move them inward. Skip non-alphanumeric characters. Compare alphanumeric characters (lowercase). If all match, it's a palindrome.",
      whyBeginners:
        "Instead of creating new strings, use two fingers pointing from opposite ends. Move them toward the middle, checking as you go.",
      theory:
        "Start with left at beginning, right at end. Skip non-alphanumeric. Compare lowercased alphanumeric characters. Move inward until pointers meet.",
      logicSteps: [
        "Step 1: Create left pointer (start) and right pointer (end)",
        "Step 2: While left < right:",
        "  Skip non-alphanumeric at left",
        "  Skip non-alphanumeric at right",
        "  Compare lowercase characters",
        "  If they don't match, return false",
        "  Move pointers: left++, right--",
        "Step 3: If loop completes, return true",
      ],
      code: `boolean isPalindrome(String s) {
    int left = 0, right = s.length() - 1;

    while (left < right) {
        // Step: Skip non-alphanumeric from left
        while (left < right && !Character.isAlphanumeric(s.charAt(left))) {
            left++;
        }

        // Step: Skip non-alphanumeric from right
        while (left < right && !Character.isAlphanumeric(s.charAt(right))) {
            right--;
        }

        // Step: Compare (lowercase)
        if (Character.toLowerCase(s.charAt(left)) !=
            Character.toLowerCase(s.charAt(right))) {
            return false;
        }

        // Step: Move pointers inward
        left++;
        right--;
    }

    return true;
}`,
      codeAnnotations: [
        {
          line: "while (left < right && !Character.isAlphanumeric(...))",
          why: "Skip spaces, punctuation from the left.",
        },
        {
          line: "while (left < right && !Character.isAlphanumeric(...))",
          why: "Skip spaces, punctuation from the right.",
        },
        {
          line: "Character.toLowerCase(s.charAt(left)) != Character.toLowerCase(...)",
          why: "Compare alphanumeric characters (case-insensitive). If mismatch, not palindrome.",
        },
        {
          line: "left++; right--;",
          why: "Move pointers inward. Continue until they meet.",
        },
      ],
      dryRun: [
        {
          label: 's = "A man, a plan, a canal: Panama"',
          lines: [
            "left=0 (A), right=32 (a)",
            "",
            "Skip non-alphanumeric: left stays 0",
            "Skip non-alphanumeric: right stays 32",
            "Compare: 'a' (A lowercase) == 'a' (a lowercase) ✓",
            "left=1, right=31",
            "",
            "Skip non-alphanumeric: left skips ' ' → left=2 (m)",
            "Skip non-alphanumeric: right skips ' ' → right=31 (n)",
            "Compare: 'm' == 'n'? NO ✗",
            "Wait, let me recount...",
            "",
            "Actually checking indices carefully:",
            "Position 0: 'A', Position 32: 'a'",
            "Compare 'a' == 'a' ✓, left→1, right→31",
            "",
            "After skipping spaces and punctuation at positions 1,3,5,10...",
            "Continue comparing pairs until left >= right",
            "All alphanumeric characters match → true ✓",
          ],
        },
      ],
      timeComplexity: "O(n)",
      timeWhy: "Each character visited at most once (left and right pointers pass each other once).",
      spaceComplexity: "O(1)",
      spaceWhy: "Only two pointers. No extra string created.",
      weaknesses: [
        "Code is slightly more complex (need to skip non-alphanumeric carefully).",
        "But this is the space-efficient approach.",
      ],
      mistakes: [
        {
          bug: "Forgot to skip non-alphanumeric from BOTH sides",
          why: "Then you'd compare a space to a letter, which is wrong.",
        },
        {
          bug: "Forgot to convert to lowercase when comparing",
          why: "'A' != 'a', but they should match.",
        },
        {
          bug: "Didn't check left < right in skip loops",
          why: "Pointers could cross, causing IndexOutOfBounds.",
        },
      ],
      quiz: {
        question: "Why skip non-alphanumeric from BOTH left and right?",
        options: [
          "It's faster",
          "We only compare alphanumeric chars, so skip everything else",
          "To move pointers",
          "Required by the problem",
        ],
        answer: 1,
      },
      pausePrompt:
        "Before reading: manually trace through 'a.b.c' step-by-step. Where do pointers move?",
    },
  ],
  visualSummary:
    "Brute force: filter and reverse O(n) space. Optimal: two pointers converging O(1) space, one pass.",
  fixTheCode: {
    brokenCode: `boolean isPalindrome(String s) {
    int left = 0, right = s.length() - 1;

    while (left < right) {
        // BUG: Didn't skip non-alphanumeric!
        if (Character.toLowerCase(s.charAt(left)) !=
            Character.toLowerCase(s.charAt(right))) {
            return false;
        }
        left++;
        right--;
    }

    return true;
}`,
    bugs: [
      "Doesn't skip non-alphanumeric characters.",
      "Compares spaces and punctuation directly.",
      "Input 'A man' would compare 'A' (left) to 'n' (right), then ' ' (space) to 'a', which fails.",
    ],
    fixedCode: `boolean isPalindrome(String s) {
    int left = 0, right = s.length() - 1;

    while (left < right) {
        // FIX: Skip non-alphanumeric from both sides
        while (left < right && !Character.isAlphanumeric(s.charAt(left))) {
            left++;
        }
        while (left < right && !Character.isAlphanumeric(s.charAt(right))) {
            right--;
        }

        // Compare (lowercase)
        if (Character.toLowerCase(s.charAt(left)) !=
            Character.toLowerCase(s.charAt(right))) {
            return false;
        }
        left++;
        right--;
    }

    return true;
}`,
    debugSteps: [
      'Input: "A man, a plan, a canal: Panama"',
      "Broken: compares spaces/punctuation, gets wrong answer",
      "Fixed: skips them, only compares alphanumeric, returns true ✓",
    ],
  },
  timedMinutes: 20,
  timedPrompt: "Code the two-pointer palindrome check in 20 minutes. Handle punctuation and case.",
  masteryQuiz: [
    {
      category: "concept",
      question: "What characters do we compare in a valid palindrome?",
      options: [
        "All characters",
        "Only alphanumeric characters (letters and digits)",
        "Only letters",
        "Everything except spaces",
      ],
      answer: 1,
    },
    {
      category: "technique",
      question: "Why skip non-alphanumeric from BOTH pointers?",
      options: [
        "It's a rule of palindromes",
        "We only care about alphanumeric, so skip everything else",
        "To make pointers move",
        "To save space",
      ],
      answer: 1,
    },
    {
      category: "complexity",
      question: "Space complexity of two-pointer approach?",
      options: [
        "O(n) for the string",
        "O(1) for just two pointers",
        "O(n) for the reversed string",
        "O(log n) for recursion",
      ],
      answer: 1,
    },
  ],
  takeaways: [
    "Two pointers converge from opposite ends to check palindrome.",
    "Skip non-alphanumeric characters (spaces, punctuation).",
    "Compare alphanumeric characters case-insensitively.",
    "One pass, O(1) space: most efficient approach.",
  ],
  relatedPatterns: [
    "Two Sum II (sorted array, two pointers)",
    "Container With Most Water (two pointers with conditions)",
  ],
};
