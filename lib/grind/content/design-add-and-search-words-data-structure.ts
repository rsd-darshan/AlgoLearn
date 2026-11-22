import type { GrindProblemContent } from "../types";

export const designAddAndSearchWordsDataStructureGrind: GrindProblemContent = {
  slug: "design-add-and-search-words-data-structure",
  pattern: "Trie",
  dataStructures: ["Trie", "Backtracking/DFS"],
  depth: "full",
  realWorldAnalogy: "Like the Trie dictionary, but now some letters in your search can be 'any letter' (wildcard '.'). You must try ALL possible letters at that position, exploring every branch until you find a match or exhaust all options.",
  analogy: "Design a data structure supporting addWord and a search that allows '.' as a wildcard matching any single letter.",
  intuition: "Standard Trie for storage. Search uses DFS/backtracking: when hitting '.', try ALL 26 children recursively; otherwise, follow the specific letter's path.",
  whyTricky: ["'.' requires branching into multiple paths - can't just follow one deterministic path like normal Trie search.", "Must use recursion (or explicit stack) to explore all wildcard possibilities."],
  hiddenClues: ["addWord: same as standard Trie insert.", "search: recursive helper with index tracking position in word.", "If char is '.', try all non-null children recursively.", "Otherwise, follow specific child if it exists."],
  constraints: ["1 ≤ word.length ≤ 25", "word in addWord consists of lowercase letters", "word in search consists of lowercase letters or '.'"],
  examples: [
    {
      input: 'addWord("bad"), addWord("dad"), addWord("mad"), search(".ad")',
      output: "true",
      explanation: "'.ad' matches 'bad', 'dad', or 'mad' - wildcard matches any first letter.",
    },
  ],
  edgeCases: ["All dots (e.g., '...') → matches any word of that length", "No wildcards → behaves like standard Trie search"],
  interviewerFocus: ["Why need recursion/backtracking here vs simple Trie?", "Time complexity with wildcards?"],
  whyBruteFirst: "Brute: store words in a list, check each against pattern using string matching = O(n*m). Optimal: Trie + DFS with pruning shares prefixes, often much faster in practice.",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — List with Pattern Matching",
      intuition: "Store all words in a list. For search, check each word against the pattern (handling '.' as wildcard) using character-by-character comparison.",
      whyBeginners: "Simple: just compare the search pattern against every stored word one by one.",
      theory: "O(n*m): n words, each comparison O(m).",
      logicSteps: ["addWord: add to list", "search: for each word, check if lengths match and every character matches (or pattern has '.')"],
      code: `class WordDictionary {
    List<String> words = new ArrayList<>();

    void addWord(String word) {
        words.add(word);
    }

    boolean search(String word) {
        for (String w : words) {
            if (w.length() != word.length()) continue;
            boolean match = true;
            for (int i = 0; i < word.length(); i++) {
                if (word.charAt(i) != '.' && word.charAt(i) != w.charAt(i)) {
                    match = false;
                    break;
                }
            }
            if (match) return true;
        }
        return false;
    }
}`,
      codeAnnotations: [],
      dryRun: [],
      timeComplexity: "O(n*m)",
      timeWhy: "Check every word, each comparison O(m).",
      spaceComplexity: "O(total characters)",
      spaceWhy: "Store all words separately, no sharing.",
      weaknesses: ["No sharing of common prefixes; scales poorly with many words."],
      mistakes: [],
      quiz: {
        question: "Can Trie improve on this?",
        options: ["No", "Yes, shares prefixes and can prune search space", "Maybe", "Unlikely"],
        answer: 1,
      },
    },
    {
      level: "optimal",
      title: "Optimal — Trie with DFS Wildcard Search",
      intuition: "Standard Trie insertion. For search, use recursive DFS: on '.', branch into ALL children; on regular letter, follow specific path.",
      whyBeginners: "Same dictionary structure as before, but now when you hit a wildcard, you explore every possible letter at that spot instead of just one.",
      theory: "O(m) best case (no wildcards), up to O(26^m) worst case (all wildcards), but shared prefixes still help significantly in practice.",
      logicSteps: [
        "addWord: standard Trie insert",
        "search: recursive helper(node, word, index)",
        "If index == word.length, return node.isEndOfWord",
        "If char is '.', try all 26 children recursively, return true if any succeeds",
        "Else, follow specific child if it exists, recurse",
      ],
      code: `class TrieNode {
    TrieNode[] children = new TrieNode[26];
    boolean isEndOfWord = false;
}

class WordDictionary {
    TrieNode root = new TrieNode();

    void addWord(String word) {
        TrieNode curr = root;
        for (char c : word.toCharArray()) {
            int idx = c - 'a';
            if (curr.children[idx] == null) {
                curr.children[idx] = new TrieNode();
            }
            curr = curr.children[idx];
        }
        curr.isEndOfWord = true;
    }

    boolean search(String word) {
        return searchHelper(root, word, 0);
    }

    private boolean searchHelper(TrieNode node, String word, int index) {
        if (node == null) return false;
        if (index == word.length()) return node.isEndOfWord;

        char c = word.charAt(index);

        if (c == '.') {
            // Wildcard: try ALL children
            for (TrieNode child : node.children) {
                if (searchHelper(child, word, index + 1)) return true;
            }
            return false;
        } else {
            // Regular character: follow specific path
            return searchHelper(node.children[c - 'a'], word, index + 1);
        }
    }
}`,
      codeAnnotations: [
        {
          line: "if (c == '.') { for (TrieNode child : node.children) ... }",
          why: "Wildcard means try every possible letter at this position.",
        },
        {
          line: "if (searchHelper(child, word, index + 1)) return true",
          why: "Short-circuit: if any branch succeeds, we found a match.",
        },
        {
          line: "return searchHelper(node.children[c - 'a'], word, index + 1)",
          why: "Regular character: only one specific path to follow.",
        },
      ],
      dryRun: [
        {
          label: 'addWord("bad"), addWord("dad"), search(".ad")',
          lines: [
            "Trie contains: b→a→d(end), d→a→d(end)",
            "search('.ad'): searchHelper(root, '.ad', 0)",
            "  c='.', try all children of root: 'b' and 'd'",
            "  Try 'b': searchHelper(b-node, '.ad', 1)",
            "    c='a', follow specific path to a-node",
            "    searchHelper(a-node, '.ad', 2)",
            "      c='d', follow specific path to d-node",
            "      searchHelper(d-node, '.ad', 3): index==length, isEndOfWord=true → return true",
            "  Found match via 'bad'! return true ✓",
          ],
        },
      ],
      timeComplexity: "O(m) to O(26^m)",
      timeWhy: "Best case no wildcards is O(m). Worst case all wildcards branches into 26 paths per level.",
      spaceComplexity: "O(m) recursion stack, plus Trie storage",
      spaceWhy: "Recursion depth equals word length; Trie shares prefixes.",
      weaknesses: ["Worst case (many wildcards) can be slow, though bounded by actual Trie structure size."],
      mistakes: [
        {
          bug: "Didn't check node == null at start of helper",
          why: "Would cause NullPointerException when following a non-existent path.",
        },
        {
          bug: "Used && instead of returning true on first successful branch (didn't short-circuit)",
          why: "Wildcard needs only ONE successful path, using || logic via early return.",
        },
      ],
      quiz: {
        question: "Why is this potentially O(26^m) in worst case?",
        options: ["Trie is inefficient", "Each '.' can branch into up to 26 recursive calls", "Recursion is always slow", "Java overhead"],
        answer: 1,
      },
      pausePrompt: "Trace search('..') after adding 'ab' and 'cd'.",
    },
  ],
  visualSummary: "Brute: linear scan O(n*m). Optimal: Trie + DFS branching on wildcards, shares prefixes.",
  fixTheCode: {
    brokenCode: `private boolean searchHelper(TrieNode node, String word, int index) {
    // BUG: missing null check!
    if (index == word.length()) return node.isEndOfWord;

    char c = word.charAt(index);
    if (c == '.') {
        for (TrieNode child : node.children) {
            if (searchHelper(child, word, index + 1)) return true;
        }
        return false;
    } else {
        return searchHelper(node.children[c - 'a'], word, index + 1);
    }
}`,
    bugs: [
      "Missing null check at the start, causes NullPointerException when node.children[c-'a'] is null.",
    ],
    fixedCode: `private boolean searchHelper(TrieNode node, String word, int index) {
    if (node == null) return false;  // FIX: check null first
    if (index == word.length()) return node.isEndOfWord;

    char c = word.charAt(index);
    if (c == '.') {
        for (TrieNode child : node.children) {
            if (searchHelper(child, word, index + 1)) return true;
        }
        return false;
    } else {
        return searchHelper(node.children[c - 'a'], word, index + 1);
    }
}`,
    debugSteps: [
      "Broken: crashes with NPE when searching for a word/path that doesn't exist",
      "Fixed: safely returns false when path doesn't exist",
    ],
  },
  timedMinutes: 30,
  timedPrompt: "Code Trie with wildcard DFS search in 30 minutes.",
  masteryQuiz: [
    {
      category: "concept",
      question: "How does '.' differ from a regular character in search?",
      options: ["No difference", "'.' branches into ALL children, regular char follows ONE specific path", "'.' is faster", "'.' only works at the end"],
      answer: 1,
    },
    {
      category: "complexity",
      question: "Worst case time complexity with many wildcards?",
      options: ["O(m)", "O(n)", "O(26^m)", "O(log n)"],
      answer: 2,
    },
  ],
  takeaways: [
    "Standard Trie insertion, but search uses recursive DFS for wildcard support.",
    "'.' branches into all 26 children; regular characters follow one specific path.",
    "Short-circuit on first successful match (return true immediately).",
  ],
  relatedPatterns: [
    "Implement Trie (base Trie structure)",
    "Word Search II (Trie + backtracking on grid)",
  ],
};
