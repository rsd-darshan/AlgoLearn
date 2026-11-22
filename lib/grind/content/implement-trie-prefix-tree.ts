import type { GrindProblemContent } from "../types";

export const implementTriePrefixTreeGrind: GrindProblemContent = {
  slug: "implement-trie-prefix-tree",
  pattern: "Trie",
  dataStructures: ["Trie", "Tree", "HashMap/Array"],
  depth: "full",
  realWorldAnalogy: "A trie is like a dictionary organized letter by letter. Starting from a blank page, each letter you type leads you down a specific path. Multiple words sharing a prefix (like 'cat' and 'car') share the same path until they diverge.",
  analogy: "Design a Trie (prefix tree) supporting insert, search, and startsWith operations.",
  intuition: "Each node has 26 children (one per letter) and a flag marking 'end of word'. Insert/search walk down the tree letter by letter.",
  whyTricky: ["Must track 'end of word' separately from 'node exists' - a node can be both a valid prefix AND a complete word.", "startsWith only needs to reach the node; search needs the end-of-word flag true."],
  hiddenClues: ["TrieNode has children[26] array (or HashMap) and isEndOfWord boolean.", "Insert: create nodes as needed along the path, mark last node's isEndOfWord=true.", "Search: walk path, check isEndOfWord at end.", "startsWith: walk path, don't check isEndOfWord."],
  constraints: ["1 ≤ word.length ≤ 2000", "word consists of lowercase English letters"],
  examples: [
    {
      input: 'insert("apple"), search("apple")→true, search("app")→false, startsWith("app")→true',
      output: "Demonstrates the difference between search and startsWith",
      explanation: "'app' is a valid PREFIX but not a complete inserted word.",
    },
  ],
  edgeCases: ["Empty string", "Single character words", "Overlapping prefixes"],
  interviewerFocus: ["Why is a Trie better than a HashSet for prefix operations?", "Space complexity tradeoffs?"],
  whyBruteFirst: "Brute: use HashSet of all words, but prefix search would be O(n*m) checking every word. Trie: O(m) where m is word/prefix length, independent of dictionary size.",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — HashSet",
      intuition: "Store all words in a HashSet. For prefix check, iterate through all words checking startsWith.",
      whyBeginners: "Simple: use a set for exact word lookup, but prefixes require checking every stored word.",
      theory: "O(1) for search (word lookup), but O(n*m) for startsWith (check every word).",
      logicSteps: ["insert: add to set", "search: set.contains(word)", "startsWith: iterate all words, check if any starts with prefix"],
      code: `class Trie {
    Set<String> words = new HashSet<>();

    void insert(String word) {
        words.add(word);
    }

    boolean search(String word) {
        return words.contains(word);
    }

    boolean startsWith(String prefix) {
        for (String word : words) {
            if (word.startsWith(prefix)) return true;
        }
        return false;
    }
}`,
      codeAnnotations: [],
      dryRun: [],
      timeComplexity: "O(1) insert/search, O(n*m) startsWith",
      timeWhy: "startsWith must check every stored word.",
      spaceComplexity: "O(total characters)",
      spaceWhy: "Store full words.",
      weaknesses: ["startsWith is very slow with many words - defeats the purpose of a prefix structure."],
      mistakes: [],
      quiz: {
        question: "Why is HashSet bad for startsWith?",
        options: ["It's not", "Must check every word individually, no shared structure", "Uses too much memory", "Can't store strings"],
        answer: 1,
      },
    },
    {
      level: "optimal",
      title: "Optimal — Trie Data Structure",
      intuition: "Build a tree where each path from root represents a prefix. Shared prefixes share nodes. O(m) operations regardless of how many words are stored.",
      whyBeginners: "Think of an actual dictionary index: 'ap' leads to a specific branch, and 'apple', 'app', 'application' all share that same 'ap' branch.",
      theory: "O(m) for insert/search/startsWith, where m is the length of the word/prefix.",
      logicSteps: [
        "TrieNode: children array[26], isEndOfWord flag",
        "insert: walk/create path letter by letter, mark last node as end of word",
        "search: walk path; if path breaks, return false; at end, check isEndOfWord",
        "startsWith: walk path; if path breaks, return false; don't check isEndOfWord",
      ],
      code: `class TrieNode {
    TrieNode[] children = new TrieNode[26];
    boolean isEndOfWord = false;
}

class Trie {
    TrieNode root = new TrieNode();

    void insert(String word) {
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
        TrieNode node = findNode(word);
        return node != null && node.isEndOfWord;
    }

    boolean startsWith(String prefix) {
        return findNode(prefix) != null;
    }

    private TrieNode findNode(String s) {
        TrieNode curr = root;
        for (char c : s.toCharArray()) {
            int idx = c - 'a';
            if (curr.children[idx] == null) return null;
            curr = curr.children[idx];
        }
        return curr;
    }
}`,
      codeAnnotations: [
        {
          line: "if (curr.children[idx] == null) curr.children[idx] = new TrieNode()",
          why: "Create node only if path doesn't exist yet - shares existing prefixes.",
        },
        {
          line: "curr.isEndOfWord = true",
          why: "Mark the LAST node in the path as a complete word.",
        },
        {
          line: "return node != null && node.isEndOfWord",
          why: "search requires BOTH path exists AND it's marked as a complete word.",
        },
        {
          line: "return findNode(prefix) != null",
          why: "startsWith only requires the PATH to exist, not end-of-word flag.",
        },
      ],
      dryRun: [
        {
          label: 'insert("app"), search("app"), search("ap"), startsWith("ap")',
          lines: [
            "insert('app'): create path a→p→p, mark last p's isEndOfWord=true",
            "search('app'): findNode reaches last p, isEndOfWord=true → return true",
            "search('ap'): findNode reaches first p, isEndOfWord=false (not marked) → return false",
            "startsWith('ap'): findNode reaches first p (exists) → return true",
          ],
        },
      ],
      timeComplexity: "O(m)",
      timeWhy: "m = length of word/prefix; each character requires O(1) work.",
      spaceComplexity: "O(total characters across all words, with shared prefixes reducing actual usage)",
      spaceWhy: "Each unique path segment stored once, shared among words with common prefixes.",
      weaknesses: ["Uses more memory per node (26-array) compared to more compact structures like HashMap<Character,TrieNode>."],
      mistakes: [
        {
          bug: "Forgot to mark isEndOfWord=true after insert",
          why: "search() would always return false even for inserted words.",
        },
        {
          bug: "search() only checked node exists, not isEndOfWord",
          why: "Would incorrectly return true for prefixes that aren't complete words.",
        },
      ],
      quiz: {
        question: "Difference between search() and startsWith()?",
        options: ["No difference", "search checks isEndOfWord flag too, startsWith just checks path exists", "startsWith is faster", "search is for exact match, startsWith uses different structure"],
        answer: 1,
      },
      pausePrompt: "Trace inserting 'cat' and 'car', then search('ca') and startsWith('ca').",
    },
  ],
  visualSummary: "Brute: HashSet, O(n*m) prefix search. Optimal: Trie tree structure, O(m) for all operations.",
  fixTheCode: {
    brokenCode: `boolean search(String word) {
    TrieNode node = findNode(word);
    return node != null;  // BUG: doesn't check isEndOfWord!
}`,
    bugs: [
      "Only checks if the path exists, not if it's marked as a complete word.",
      "Would incorrectly return true for any valid prefix, even if never explicitly inserted as a full word.",
    ],
    fixedCode: `boolean search(String word) {
    TrieNode node = findNode(word);
    return node != null && node.isEndOfWord;  // FIX: check both
}`,
    debugSteps: [
      "Broken: after inserting 'apple', search('app') incorrectly returns true",
      "Fixed: search('app') correctly returns false (only 'apple' was marked as end of word)",
    ],
  },
  timedMinutes: 25,
  timedPrompt: "Code Trie with insert/search/startsWith in 25 minutes.",
  masteryQuiz: [
    {
      category: "concept",
      question: "What distinguishes a complete word from just a valid prefix in a Trie?",
      options: ["Node depth", "isEndOfWord flag on the node", "Number of children", "Node color"],
      answer: 1,
    },
    {
      category: "complexity",
      question: "Time complexity of insert/search operations?",
      options: ["O(1)", "O(m) where m = word length", "O(n) where n = number of words", "O(26^m)"],
      answer: 1,
    },
  ],
  takeaways: [
    "Trie shares common prefixes across words, saving space and enabling fast prefix queries.",
    "isEndOfWord flag distinguishes complete words from mere prefixes.",
    "O(m) time for all operations, independent of how many words are stored.",
  ],
  relatedPatterns: [
    "Design Add and Search Words Data Structure (Trie with wildcard)",
    "Word Search II (Trie + backtracking)",
  ],
};
