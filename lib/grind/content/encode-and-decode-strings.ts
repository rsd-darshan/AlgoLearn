import type { GrindProblemContent } from "../types";

export const encodeDecodeStringsGrind: GrindProblemContent = {
  slug: "encode-and-decode-strings",
  pattern: "String Encoding",
  dataStructures: ["String Concatenation", "Delimiter Strategy"],
  depth: "full",
  realWorldAnalogy:
    "Imagine you're sending a list of secret messages through a mail system that can't handle lists—only single strings. You encode: attach each message's LENGTH before it. When decoding, read the length, then grab exactly that many characters. Example: ['hello', 'world'] → '5hello5world'. Decode by parsing lengths and extracting strings.",
  analogy:
    "Design two methods: encode() converts a list of strings into a single string, and decode() reverses it. The trick: how do you know where one string ends and another begins?",
  intuition:
    "Use a delimiter strategy: prepend each string's length before the string. 'hello' → '5#hello'. When decoding, read the length, then extract exactly that many characters.",
  whyTricky: [
    "Can't use a simple delimiter like ',' because strings might contain ','",
    "Length-based approach sidesteps the delimiter problem entirely.",
    "Parsing must be exact: read length, extract bytes, repeat.",
  ],
  hiddenClues: [
    "Store: length + '#' + string for each string.",
    "['hi', 'bye'] → '2#hi3#bye'",
    "Decode by reading digits, then '#', then extracting exactly that many chars.",
  ],
  constraints: [
    "1 ≤ strs.length ≤ 200",
    "0 ≤ strs[i].length ≤ 200",
    "strs[i] can contain any character (including digits, '#', etc.)",
  ],
  examples: [
    {
      input: 'strs = ["hello","world"]',
      output: '"5#hello5#world"',
      explanation:
        "'hello' has length 5, 'world' has length 5. Decode reverses it.",
    },
    {
      input: 'strs = ["#","test#string"]',
      output: '"1##9#test#string"',
      explanation:
        "Special characters don't break it because we use length, not delimiter.",
    },
  ],
  edgeCases: [
    "Empty string in list → '0#'",
    "String with '#' in it → doesn't matter, we use length",
    "String with digits → doesn't matter, we use length",
    "Single string → '5#hello'",
  ],
  interviewerFocus: [
    "Why is length-based encoding better than delimiter-based?",
    "Can you handle strings containing '#' or digits?",
    "Walk me through encoding and decoding step by step.",
    "What if a string is empty?",
  ],
  whyBruteFirst:
    "Brute force: join with a delimiter like ','. But what if strings contain ','? Then split fails. Solution: use length! Length is unambiguous—it tells exactly how many characters to read.",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — Simple Delimiter (Fragile)",
      intuition:
        "Join strings with a delimiter like ','. Decode by splitting on ','.",
      whyBeginners:
        "Simple and natural—but breaks if strings contain the delimiter.",
      theory:
        "Works for strings without delimiter, fails for strings with delimiter.",
      logicSteps: [
        "Encode: join all strings with ',' separator",
        "Decode: split by ','",
        "Problem: fails if any string contains ','",
      ],
      code: `String encode(List<String> strs) {
    return String.join(",", strs);
}

List<String> decode(String s) {
    return Arrays.asList(s.split(","));
}`,
      codeAnnotations: [
        {
          line: "String.join(\",\", strs)",
          why: "Join with comma. Simple but fragile.",
        },
        {
          line: "s.split(\",\")",
          why: "Split by comma. Breaks if any string contains comma!",
        },
      ],
      dryRun: [
        {
          label: 'strs = ["hello","world"]',
          lines: [
            "Encode: 'hello,world'",
            "Decode: split(',') → ['hello', 'world'] ✓",
            "",
            'strs = ["hello,goodbye"]',
            "Encode: 'hello,goodbye'",
            "Decode: split(',') → ['hello', 'goodbye'] ✗ WRONG!",
            "Expected: ['hello,goodbye']",
          ],
        },
      ],
      timeComplexity: "O(n)",
      timeWhy: "Join and split are O(total characters).",
      spaceComplexity: "O(n)",
      spaceWhy: "Store encoded string.",
      weaknesses: [
        "Breaks if any string contains the delimiter.",
        "Not robust for arbitrary input.",
      ],
      mistakes: [
        {
          bug: "Chose ',' as delimiter without considering strings might contain it",
          why: "Any chosen delimiter has this problem.",
        },
      ],
      quiz: {
        question: "What breaks with delimiter-based encoding?",
        options: [
          "Large strings",
          "Strings containing the delimiter",
          "Empty strings",
          "Numbers in strings",
        ],
        answer: 1,
      },
    },
    {
      level: "optimal",
      title: "Optimal — Length-Based Encoding",
      intuition:
        "Store: length + '#' + string. When decoding, read length, extract exactly that many characters. Length is unambiguous—nothing can break it.",
      whyBeginners:
        "Instead of relying on a delimiter that might appear in the string, we USE THE LENGTH to know exactly how many characters to read.",
      theory:
        "Prepend each string's length. '#' marks the boundary. Decode by reading length, then extracting that many bytes.",
      logicSteps: [
        "Encode: for each string, append length+'#'+string",
        "Decode: read digits (the length), skip '#', extract length bytes, repeat",
      ],
      code: `String encode(List<String> strs) {
    StringBuilder sb = new StringBuilder();
    for (String s : strs) {
        // Append: length + '#' + string
        sb.append(s.length()).append('#').append(s);
    }
    return sb.toString();
}

List<String> decode(String s) {
    List<String> result = new ArrayList<>();
    int i = 0;

    while (i < s.length()) {
        // Step 1: Read the length (digits before '#')
        int hashIndex = s.indexOf('#', i);
        int length = Integer.parseInt(s.substring(i, hashIndex));

        // Step 2: Extract exactly 'length' characters after '#'
        String decoded = s.substring(hashIndex + 1, hashIndex + 1 + length);
        result.add(decoded);

        // Step 3: Move to next string
        i = hashIndex + 1 + length;
    }

    return result;
}`,
      codeAnnotations: [
        {
          line: "sb.append(s.length()).append('#').append(s)",
          why: "Encode as: length#string",
        },
        {
          line: "int hashIndex = s.indexOf('#', i)",
          why: "Find where '#' is. Everything before it is the length.",
        },
        {
          line: "Integer.parseInt(s.substring(i, hashIndex))",
          why: "Parse the length from digits.",
        },
        {
          line: "s.substring(hashIndex + 1, hashIndex + 1 + length)",
          why: "Extract EXACTLY 'length' characters starting after '#'.",
        },
        {
          line: "i = hashIndex + 1 + length",
          why: "Move to the start of the next string.",
        },
      ],
      dryRun: [
        {
          label: 'strs = ["hello", "world"]',
          lines: [
            'Encode: "5#hello5#world"',
            "",
            "Decode:",
            "i=0: indexOf('#')=1, length=5",
            "  Extract substring(2, 2+5) = substring(2, 7) = 'hello'",
            "  i = 1 + 1 + 5 = 7",
            "",
            "i=7: indexOf('#')=8, length=5",
            "  Extract substring(9, 9+5) = substring(9, 14) = 'world'",
            "  i = 8 + 1 + 5 = 14",
            "",
            "i=14: i >= length, done",
            "Result: ['hello', 'world'] ✓",
            "",
            'strs = ["hello,goodbye"]',
            'Encode: "14#hello,goodbye"',
            "",
            "Decode:",
            "i=0: indexOf('#')=2, length=14",
            "  Extract substring(3, 3+14) = substring(3, 17) = 'hello,goodbye'",
            "  i = 2 + 1 + 14 = 17",
            "",
            "Result: ['hello,goodbye'] ✓ CORRECT!",
          ],
        },
      ],
      timeComplexity: "O(n)",
      timeWhy: "Encode: iterate strings O(n). Decode: iterate characters O(n).",
      spaceComplexity: "O(n)",
      spaceWhy: "Encoded string size = total characters + overhead.",
      weaknesses: [
        "Slightly more complex to understand than delimiter approach.",
        "But this is the CORRECT approach for arbitrary strings.",
      ],
      mistakes: [
        {
          bug: "Used '#' as delimiter in decode, forgot it marks length/string boundary",
          why: "Read the length FIRST, then '#', then extract bytes.",
        },
        {
          bug: "Extracted wrong number of characters",
          why: "Must extract EXACTLY 'length' characters, not more or less.",
        },
      ],
      quiz: {
        question: 'For encoded string "3#hi#4#bye!", what is first decoded string?',
        options: [
          "'hi#' (up to the next #)",
          "'hi#' (3 chars after first #)",
          "'hi' (3 chars as specified)",
          "'hi#bye!' (everything after first #)",
        ],
        answer: 2,
      },
      pausePrompt:
        "Before coding: manually encode ['a', 'bb', 'ccc'] and decode it step-by-step.",
    },
  ],
  visualSummary:
    "Delimiter approach: simple but fragile (breaks if delimiter appears in string). Length-based: robust (length is unambiguous, no escaping needed).",
  fixTheCode: {
    brokenCode: `String encode(List<String> strs) {
    StringBuilder sb = new StringBuilder();
    for (String s : strs) {
        sb.append(s.length()).append('#').append(s);
    }
    return sb.toString();
}

List<String> decode(String s) {
    List<String> result = new ArrayList<>();
    String[] parts = s.split("#");  // BUG: Split by '#'!

    for (String part : parts) {
        result.add(part);
    }

    return result;
}`,
    bugs: [
      "Decode splits by '#', but that's wrong!",
      "Encoding is correct, but decoding loses the length information.",
      "['5#hello5#world'] split('#') → ['5', 'hello5', 'world'] ✗ WRONG!",
    ],
    fixedCode: `String encode(List<String> strs) {
    StringBuilder sb = new StringBuilder();
    for (String s : strs) {
        sb.append(s.length()).append('#').append(s);
    }
    return sb.toString();
}

List<String> decode(String s) {
    List<String> result = new ArrayList<>();
    int i = 0;

    while (i < s.length()) {
        // FIX: Parse length, don't just split by '#'
        int hashIndex = s.indexOf('#', i);
        int length = Integer.parseInt(s.substring(i, hashIndex));

        // Extract EXACTLY 'length' characters
        String decoded = s.substring(hashIndex + 1, hashIndex + 1 + length);
        result.add(decoded);

        i = hashIndex + 1 + length;
    }

    return result;
}`,
    debugSteps: [
      'Encoding ["5#hello"] → "1#5#hello"',
      "Broken decode: split('#') → ['1', '5', 'hello'] ✗",
      "Fixed decode: length=1, extract 1 char after # → '5' ✓",
      "Then length=5, extract 5 chars → 'hello' ✓",
    ],
  },
  timedMinutes: 25,
  timedPrompt:
    "Code the length-based encoding in 25 minutes. Test with strings containing '#'.",
  masteryQuiz: [
    {
      category: "concept",
      question: "Why is length-based encoding better than delimiter-based?",
      options: [
        "It's faster",
        "Length is unambiguous; any delimiter might appear in strings",
        "It uses less memory",
        "Delimiters don't work at all",
      ],
      answer: 1,
    },
    {
      category: "technique",
      question: "What do you do after extracting a string during decoding?",
      options: [
        "Move to the next '#'",
        "Split the rest of the string",
        "Move i to: current# position + 1 + string length",
        "Start from the beginning again",
      ],
      answer: 2,
    },
    {
      category: "debugging",
      question:
        'Decoding "3#hi#4#bye!" — how many characters after first # should you extract?',
      options: [
        "All remaining: 'hi#4#bye!'",
        "Up to next #: 'hi'",
        "3 as specified: 'hi#'",
        "4 for next length",
      ],
      answer: 2,
    },
  ],
  takeaways: [
    "Length-based encoding is the robust way to handle arbitrary strings.",
    "Format: length#string for each string concatenated.",
    "Decode by: read digits → parse length → extract that many bytes → repeat.",
    "Delimiters are fragile; length is absolute.",
  ],
  relatedPatterns: [
    "Valid Anagram (string operations)",
    "Group Anagrams (string handling)",
  ],
};
