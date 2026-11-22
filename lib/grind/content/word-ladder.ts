import type { GrindProblemContent } from "../types";

export const wordLadderGrind: GrindProblemContent = {
  slug: "word-ladder",
  pattern: "BFS",
  dataStructures: ["BFS", "Graph", "HashSet"],
  depth: "full",
  realWorldAnalogy: "A word game where you transform one word into another by changing ONE letter at a time, with every intermediate step being a valid dictionary word (like hit→hot→dot→dog→cog). Find the SHORTEST such transformation chain - exactly like finding shortest path in an unweighted graph, where words are nodes and one-letter-different words are connected edges.",
  analogy: "Given a start word, end word, and a word dictionary, find the length of the shortest transformation sequence (changing one letter at a time, each intermediate word must be in the dictionary).",
  intuition: "Treat this as a graph shortest-path problem: each word is a node, edges connect words differing by exactly one letter. BFS naturally finds shortest path in unweighted graphs - level by level exploration matches 'one transformation per step'.",
  whyTricky: ["Building explicit edges (checking every word pair) is expensive - better to GENERATE all possible one-letter variations of the current word and check if they're in the dictionary.", "Must track visited words to avoid revisiting (infinite loops) and wasted work."],
  hiddenClues: ["For each word, try changing EACH position to each of 26 letters, checking if result is in dictionary.", "BFS level = number of transformations; track this as the 'distance'.", "Remove found words from the dictionary (or use visited set) to prevent revisiting."],
  constraints: ["1 ≤ beginWord.length ≤ 10", "endWord.length == beginWord.length", "1 ≤ wordList.length ≤ 5000"],
  examples: [
    {
      input: 'beginWord="hit", endWord="cog", wordList=["hot","dot","dog","lot","log","cog"]',
      output: "5",
      explanation: "hit→hot→dot→dog→cog (or hit→hot→lot→log→cog), 5 words in the sequence.",
    },
  ],
  edgeCases: ["endWord not in wordList → 0 (impossible)", "beginWord equals endWord → technically 1, though problem usually assumes they differ"],
  interviewerFocus: ["Why is this a shortest-path/BFS problem?", "How efficiently generate neighboring words?"],
  whyBruteFirst: "Brute: build explicit graph by comparing every word pair for one-letter difference = O(n² × L). Optimal: generate variations on the fly = O(n × L × 26) per word.",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — Build Explicit Graph First",
      intuition: "Compare every pair of words in the dictionary; if they differ by exactly one letter, add an edge. Then BFS on this explicit graph.",
      whyBeginners: "First figure out ALL the valid one-step connections between every pair of words, then search through those connections.",
      theory: "O(n² × L): n² word pairs, each comparison O(L) to check one-letter difference.",
      logicSteps: ["For each pair of words, check if they differ by exactly one character", "Build adjacency list from these connections", "BFS from beginWord to endWord using this graph"],
      code: `// Conceptual - building explicit graph is expensive
int ladderLength(String beginWord, String endWord, List<String> wordList) {
    // Build graph: O(n^2 * L) to compare all pairs
    Map<String, List<String>> graph = buildGraph(wordList, beginWord);
    // Then BFS on graph
    return bfs(graph, beginWord, endWord);
}`,
      codeAnnotations: [],
      dryRun: [],
      timeComplexity: "O(n² × L)",
      timeWhy: "Comparing every pair of n words, each comparison O(L) for word length L.",
      spaceComplexity: "O(n²)",
      spaceWhy: "Explicit adjacency list storage.",
      weaknesses: ["Building the full graph upfront is expensive when n is large."],
      mistakes: [],
      quiz: {
        question: "Can we avoid building the explicit graph?",
        options: ["No", "Yes, generate neighboring words on-the-fly during BFS", "Maybe", "Unlikely"],
        answer: 1,
      },
    },
    {
      level: "optimal",
      title: "Optimal — BFS with On-the-Fly Word Generation",
      intuition: "Instead of pre-building a graph, generate all possible one-letter-different variations of the CURRENT word during BFS, checking each against the dictionary set.",
      whyBeginners: "Rather than mapping out every possible connection in advance, just try changing each letter of your CURRENT word to every other letter, checking on-the-spot if that new word is valid and unvisited.",
      theory: "O(n × L × 26): BFS visits up to n words, each generating L×26 variations.",
      logicSteps: [
        "Convert wordList to a HashSet for O(1) lookup",
        "BFS from beginWord, level = transformation count",
        "For each word, try changing each position to each of 26 letters",
        "If resulting word is in the set (and not visited), add to next BFS level, remove from set (mark visited)",
        "If endWord reached, return current level+1",
      ],
      code: `int ladderLength(String beginWord, String endWord, List<String> wordList) {
    Set<String> wordSet = new HashSet<>(wordList);
    if (!wordSet.contains(endWord)) return 0;

    Queue<String> queue = new LinkedList<>();
    queue.offer(beginWord);
    int level = 1;

    while (!queue.isEmpty()) {
        int size = queue.size();

        for (int i = 0; i < size; i++) {
            String word = queue.poll();
            if (word.equals(endWord)) return level;

            char[] chars = word.toCharArray();
            for (int j = 0; j < chars.length; j++) {
                char original = chars[j];

                for (char c = 'a'; c <= 'z'; c++) {
                    if (c == original) continue;
                    chars[j] = c;
                    String newWord = new String(chars);

                    if (wordSet.contains(newWord)) {
                        wordSet.remove(newWord);  // Mark visited
                        queue.offer(newWord);
                    }
                }

                chars[j] = original;  // Restore for next position
            }
        }

        level++;
    }

    return 0;  // endWord unreachable
}`,
      codeAnnotations: [
        {
          line: "for (char c = 'a'; c <= 'z'; c++) { ... }",
          why: "Try replacing current character position with every possible letter, generating potential neighbors.",
        },
        {
          line: "wordSet.remove(newWord)",
          why: "Mark visited by removing from set - prevents revisiting and provides O(1) visited-check via absence.",
        },
        {
          line: "chars[j] = original",
          why: "Restore original character before trying the NEXT position (reuse the same char array efficiently).",
        },
      ],
      dryRun: [
        {
          label: 'beginWord="hit", endWord="cog", wordList=["hot","dot","dog","lot","log","cog"]',
          lines: [
            "wordSet={hot,dot,dog,lot,log,cog}, queue=[hit], level=1",
            "",
            "Level1: process 'hit'. Try all letter changes: 'hot' found! Add to queue, remove from set.",
            "  queue=[hot], level becomes 2",
            "",
            "Level2: process 'hot'. Try changes: 'dot' found, 'lot' found. Add both, remove from set.",
            "  queue=[dot,lot], level becomes 3",
            "",
            "Level3: process 'dot','lot'. 'dot'→'dog' found. 'lot'→'log' found. Add both.",
            "  queue=[dog,log], level becomes 4",
            "",
            "Level4: process 'dog','log'. 'dog'→'cog' found! Add. 'log'→'cog' already removed (found via dog first)",
            "  queue=[cog], level becomes 5",
            "",
            "Level5: process 'cog'. word.equals(endWord)? YES! Return level=5 ✓",
          ],
        },
      ],
      timeComplexity: "O(n × L × 26)",
      timeWhy: "BFS visits up to n words; for each, generate L positions × 26 letter options.",
      spaceComplexity: "O(n)",
      spaceWhy: "HashSet and queue storage.",
      weaknesses: ["Still requires iterating 26 letters per position, though this is a constant factor."],
      mistakes: [
        {
          bug: "Didn't remove found words from the set (no visited tracking)",
          why: "Would cause infinite loops or massive redundant re-processing of the same words.",
        },
        {
          bug: "Checked word.equals(endWord) AFTER generating variations instead of upon dequeuing",
          why: "Should check immediately when processing a word from the queue for early termination.",
        },
      ],
      quiz: {
        question: "Why generate variations on-the-fly instead of pre-building a graph?",
        options: ["No difference", "Avoids expensive O(n²) pairwise comparison; only L×26 checks per word instead", "Slower approach", "Not actually better"],
        answer: 1,
      },
      pausePrompt: "Trace ladderLength('a','c',['a','b','c']) - what's the expected short answer?",
    },
  ],
  visualSummary: "Brute: explicit graph O(n²×L). Optimal: BFS with on-the-fly generation O(n×L×26).",
  fixTheCode: {
    brokenCode: `int ladderLength(String beginWord, String endWord, List<String> wordList) {
    Set<String> wordSet = new HashSet<>(wordList);
    Queue<String> queue = new LinkedList<>();
    queue.offer(beginWord);
    int level = 1;

    while (!queue.isEmpty()) {
        int size = queue.size();
        for (int i = 0; i < size; i++) {
            String word = queue.poll();
            if (word.equals(endWord)) return level;

            char[] chars = word.toCharArray();
            for (int j = 0; j < chars.length; j++) {
                char original = chars[j];
                for (char c = 'a'; c <= 'z'; c++) {
                    chars[j] = c;
                    String newWord = new String(chars);
                    if (wordSet.contains(newWord)) {
                        // BUG: doesn't remove from set (no visited tracking)!
                        queue.offer(newWord);
                    }
                }
                chars[j] = original;
            }
        }
        level++;
    }
    return 0;
}`,
    bugs: [
      "Never removes found words from wordSet.",
      "Same word can be added to the queue multiple times from different paths, causing massive redundant processing and potentially infinite-loop-like behavior.",
    ],
    fixedCode: `int ladderLength(String beginWord, String endWord, List<String> wordList) {
    Set<String> wordSet = new HashSet<>(wordList);
    Queue<String> queue = new LinkedList<>();
    queue.offer(beginWord);
    int level = 1;

    while (!queue.isEmpty()) {
        int size = queue.size();
        for (int i = 0; i < size; i++) {
            String word = queue.poll();
            if (word.equals(endWord)) return level;

            char[] chars = word.toCharArray();
            for (int j = 0; j < chars.length; j++) {
                char original = chars[j];
                for (char c = 'a'; c <= 'z'; c++) {
                    if (c == original) continue;
                    chars[j] = c;
                    String newWord = new String(chars);
                    if (wordSet.contains(newWord)) {
                        wordSet.remove(newWord);  // FIX: mark visited
                        queue.offer(newWord);
                    }
                }
                chars[j] = original;
            }
        }
        level++;
    }
    return 0;
}`,
    debugSteps: [
      "Broken: extremely slow or effectively hangs on larger inputs due to redundant reprocessing",
      "Fixed: each word processed exactly once, achieving expected O(n×L×26) performance",
    ],
  },
  timedMinutes: 35,
  timedPrompt: "Code Word Ladder BFS with on-the-fly generation in 35 minutes.",
  masteryQuiz: [
    {
      category: "concept",
      question: "Why is this fundamentally a BFS shortest-path problem?",
      options: ["Arbitrary choice", "Unweighted graph where each transformation is one edge; BFS naturally finds shortest paths in such graphs", "Random pattern match", "Requires DFS instead"],
      answer: 1,
    },
    {
      category: "technique",
      question: "Why remove found words from the set instead of a separate visited array?",
      options: ["No difference", "Set removal gives O(1) 'is this word available/unvisited' check in one operation", "Required by Java", "Slower approach"],
      answer: 1,
    },
  ],
  takeaways: [
    "Model as unweighted graph shortest-path: BFS naturally finds minimum transformations.",
    "Generate neighboring words on-the-fly (try all 26 letters per position) rather than pre-building explicit graph.",
    "Remove visited words from the set to prevent reprocessing.",
  ],
  relatedPatterns: [
    "Rotting Oranges (similar BFS level-counting pattern)",
    "Course Schedule (graph traversal, different goal)",
  ],
};
