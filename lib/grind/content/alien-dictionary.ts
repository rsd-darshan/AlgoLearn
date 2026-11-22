import type { GrindProblemContent } from "../types";

export const alienDictionaryGrind: GrindProblemContent = {
  slug: "alien-dictionary",
  pattern: "Topological Sort",
  dataStructures: ["Graph", "Topological Sort", "HashMap"],
  depth: "full",
  realWorldAnalogy: "Given words from an alien language already sorted alphabetically (like an alphabetized phone book from another planet), figure out what their ALPHABET ORDER must be. Comparing adjacent words reveals ordering clues (like 'if \"hot\" comes before \"dog\", then h must come before d'), building a graph of letter dependencies that can be topologically sorted.",
  analogy: "Given a list of words sorted according to an unknown alien alphabet's ordering, derive that alphabet's letter order. Return empty string if invalid/impossible.",
  intuition: "Compare each pair of ADJACENT words to find the first differing character - that reveals an ordering constraint (earlier word's char comes before later word's char in the alien alphabet). Build a graph of these constraints, then topologically sort.",
  whyTricky: ["Must find the FIRST differing character between adjacent words - only that comparison gives a valid ordering clue.", "Special invalid case: if word A is a PREFIX of word B but appears AFTER it (e.g., 'abc' after 'ab'), that's impossible in any valid ordering.", "Standard cycle detection applies (via topological sort) - a cycle means no valid ordering exists."],
  hiddenClues: ["For each adjacent word pair, find first index where characters differ; that gives edge: word1[i] → word2[i].", "If no difference found and word1 is LONGER than word2 (word2 is a true prefix that comes first), that's invalid - return \"\".", "Build graph, use topological sort (Kahn's or DFS-based); if cycle detected, return \"\"."],
  constraints: ["1 ≤ words.length ≤ 100", "1 ≤ words[i].length ≤ 100"],
  examples: [
    {
      input: 'words = ["wrt","wrf","er","ett","rftt"]',
      output: '"wertf"',
      explanation: "Comparing adjacent words reveals: t<f (wrt,wrf), w<e (wrf,er), r<t (er,ett), e<r (ett,rftt).",
    },
  ],
  edgeCases: ["Word is a prefix of the previous word (invalid order) → return \"\"", "Cycle in constraints → return \"\""],
  interviewerFocus: ["Why only compare ADJACENT words, not all pairs?", "What's the special invalid case involving prefixes?"],
  whyBruteFirst: "This problem directly requires the compare-adjacent-words + topological sort approach - no simpler brute force exists given we must derive an unknown ordering.",
  approaches: [
    {
      level: "optimal",
      title: "Optimal — Build Graph from Adjacent Comparisons + Topological Sort",
      intuition: "Compare each pair of adjacent words to find their first differing character, creating a directed edge (earlier char → later char). Build in-degree counts, then use Kahn's BFS algorithm to produce the topological order.",
      whyBeginners: "Since the word LIST itself is already sorted, comparing NEIGHBORING words tells you which letter comes first between them. Collect all these 'X before Y' clues into a graph, then find an order that satisfies ALL the clues at once (topological sort) - if that's not possible, the input was contradictory.",
      theory: "O(C) where C is total character count across all words - building the graph and edges takes this long; sorting is O(V+E) where V≤26.",
      logicSteps: [
        "Initialize all unique characters as graph nodes with in-degree 0",
        "For each adjacent word pair: find first differing character, add edge (char1→char2), increment in-degree of char2 (only if this edge is new)",
        "Special case: if word1 is longer than word2 AND word2 is a prefix of word1, return \"\" (invalid)",
        "Kahn's algorithm: start with all in-degree-0 characters, process and reduce neighbors' in-degree, collect order",
        "If result size != number of unique characters, a cycle exists - return \"\"",
      ],
      code: `String alienOrder(String[] words) {
    Map<Character, Set<Character>> graph = new HashMap<>();
    Map<Character, Integer> inDegree = new HashMap<>();

    // Initialize all characters
    for (String word : words) {
        for (char c : word.toCharArray()) {
            graph.putIfAbsent(c, new HashSet<>());
            inDegree.putIfAbsent(c, 0);
        }
    }

    // Compare adjacent words
    for (int i = 0; i < words.length - 1; i++) {
        String w1 = words[i], w2 = words[i + 1];
        int minLen = Math.min(w1.length(), w2.length());
        boolean foundDiff = false;

        for (int j = 0; j < minLen; j++) {
            char c1 = w1.charAt(j), c2 = w2.charAt(j);
            if (c1 != c2) {
                if (!graph.get(c1).contains(c2)) {
                    graph.get(c1).add(c2);
                    inDegree.put(c2, inDegree.get(c2) + 1);
                }
                foundDiff = true;
                break;
            }
        }

        // Invalid: w1 longer than w2 but w2 is a prefix of w1
        if (!foundDiff && w1.length() > w2.length()) {
            return "";
        }
    }

    // Kahn's algorithm
    Queue<Character> queue = new LinkedList<>();
    for (char c : inDegree.keySet()) {
        if (inDegree.get(c) == 0) queue.offer(c);
    }

    StringBuilder result = new StringBuilder();
    while (!queue.isEmpty()) {
        char c = queue.poll();
        result.append(c);

        for (char next : graph.get(c)) {
            inDegree.put(next, inDegree.get(next) - 1);
            if (inDegree.get(next) == 0) queue.offer(next);
        }
    }

    return result.length() == inDegree.size() ? result.toString() : "";
}`,
      codeAnnotations: [
        {
          line: "for (int j = 0; j < minLen; j++) { if (c1 != c2) { ... break; } }",
          why: "Find the FIRST differing character - this is the only valid ordering clue from comparing these two words.",
        },
        {
          line: "if (!foundDiff && w1.length() > w2.length()) return \"\"",
          why: "If w2 is a true prefix of w1 but comes AFTER it, no valid ordering can satisfy this - immediately invalid.",
        },
        {
          line: "return result.length() == inDegree.size() ? result.toString() : \"\"",
          why: "If not all characters got included in the result, a cycle prevented some from ever reaching in-degree 0.",
        },
      ],
      dryRun: [
        {
          label: 'words = ["wrt","wrf","er","ett","rftt"]',
          lines: [
            "Compare 'wrt','wrf': first diff at index2: t vs f. Edge t→f",
            "Compare 'wrf','er': first diff at index0: w vs e. Edge w→e",
            "Compare 'er','ett': first diff at index1: r vs t. Edge r→t",
            "Compare 'ett','rftt': first diff at index0: e vs r. Edge e→r",
            "",
            "Graph: t→f, w→e, r→t, e→r",
            "inDegree: w=0,e=1,r=1,t=1,f=1",
            "",
            "Kahn's: start with w (inDegree=0)",
            "Process w: result='w', decrement e→0. queue=[e]",
            "Process e: result='we', decrement r→0. queue=[r]",
            "Process r: result='wer', decrement t→0. queue=[t]",
            "Process t: result='wert', decrement f→0. queue=[f]",
            "Process f: result='wertf'",
            "",
            "Return 'wertf' ✓",
          ],
        },
      ],
      timeComplexity: "O(C)",
      timeWhy: "C = total characters across all words; building graph and edges is linear in this.",
      spaceComplexity: "O(1) or O(26)",
      spaceWhy: "At most 26 letters in the alphabet, bounding graph size.",
      weaknesses: ["The prefix-invalid edge case is easy to overlook."],
      mistakes: [
        {
          bug: "Compared ALL pairs of words instead of just adjacent ones",
          why: "Only ADJACENT words in the sorted list provide valid, directly-usable ordering clues - non-adjacent comparisons can be misleading or redundant.",
        },
        {
          bug: "Forgot the prefix-invalid check (longer word before its own prefix)",
          why: "This specific case (e.g., 'abc' listed before 'ab') is impossible in ANY valid alphabetical ordering and must be explicitly caught.",
        },
      ],
      quiz: {
        question: "Why is it invalid if a longer word appears before its own prefix?",
        options: ["Arbitrary rule", "In any valid dictionary order, shorter prefixes must come before longer extensions of themselves", "Not actually invalid", "Only matters for equal-length words"],
        answer: 1,
      },
      pausePrompt: "Trace words=['abc','ab'] - why does this return empty string?",
    },
  ],
  visualSummary: "Build graph from adjacent word comparisons + Kahn's topological sort: O(C) time.",
  fixTheCode: {
    brokenCode: `String alienOrder(String[] words) {
    Map<Character, Set<Character>> graph = new HashMap<>();
    Map<Character, Integer> inDegree = new HashMap<>();

    for (String word : words) {
        for (char c : word.toCharArray()) {
            graph.putIfAbsent(c, new HashSet<>());
            inDegree.putIfAbsent(c, 0);
        }
    }

    for (int i = 0; i < words.length - 1; i++) {
        String w1 = words[i], w2 = words[i + 1];
        int minLen = Math.min(w1.length(), w2.length());

        for (int j = 0; j < minLen; j++) {
            char c1 = w1.charAt(j), c2 = w2.charAt(j);
            if (c1 != c2) {
                if (!graph.get(c1).contains(c2)) {
                    graph.get(c1).add(c2);
                    inDegree.put(c2, inDegree.get(c2) + 1);
                }
                break;
            }
        }
        // BUG: missing the prefix-invalid check!
    }

    // ... Kahn's algorithm same as before ...
    return "";
}`,
    bugs: [
      "Missing the check for when w1 is longer than w2 but w2 is a true prefix of w1.",
      "Would incorrectly process invalid inputs like ['abc','ab'] as if they were valid, potentially producing a wrong (or accidentally 'valid-looking') result.",
    ],
    fixedCode: `String alienOrder(String[] words) {
    // ... same setup ...

    for (int i = 0; i < words.length - 1; i++) {
        String w1 = words[i], w2 = words[i + 1];
        int minLen = Math.min(w1.length(), w2.length());
        boolean foundDiff = false;

        for (int j = 0; j < minLen; j++) {
            char c1 = w1.charAt(j), c2 = w2.charAt(j);
            if (c1 != c2) {
                if (!graph.get(c1).contains(c2)) {
                    graph.get(c1).add(c2);
                    inDegree.put(c2, inDegree.get(c2) + 1);
                }
                foundDiff = true;
                break;
            }
        }

        if (!foundDiff && w1.length() > w2.length()) {  // FIX: check prefix validity
            return "";
        }
    }

    // ... Kahn's algorithm ...
    return "";
}`,
    debugSteps: [
      "Broken: words=['abc','ab'] incorrectly proceeds without detecting the invalid ordering",
      "Fixed: correctly returns empty string for this impossible-to-satisfy case",
    ],
  },
  timedMinutes: 35,
  timedPrompt: "Code Alien Dictionary with topological sort in 35 minutes. Watch the prefix edge case!",
  masteryQuiz: [
    {
      category: "concept",
      question: "Why only compare ADJACENT words in the list?",
      options: ["Arbitrary", "Since the list is already sorted, only adjacent comparisons reveal direct, valid ordering constraints", "Should compare all pairs", "Performance only"],
      answer: 1,
    },
    {
      category: "edge-case",
      question: "When is the input definitively invalid?",
      options: ["Never", "When a longer word appears before its own shorter prefix, OR when a cycle exists in the derived constraints", "Only cycles matter", "Only prefix issues matter"],
      answer: 1,
    },
  ],
  takeaways: [
    "Compare adjacent words to find first differing character - gives ordering constraints.",
    "Special invalid case: longer word before its own prefix.",
    "Topological sort (Kahn's) on the constraint graph; cycle means invalid input.",
  ],
  relatedPatterns: [
    "Course Schedule II (same topological sort technique)",
  ],
};
