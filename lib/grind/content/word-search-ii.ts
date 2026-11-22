import type { GrindProblemContent } from "../types";

export const wordSearchIIGrind: GrindProblemContent = {
  slug: "word-search-ii",
  pattern: "Trie + Backtrack",
  dataStructures: ["Trie", "Backtracking", "2D Grid DFS"],
  depth: "full",
  realWorldAnalogy: "Searching a letter grid (like Boggle) for multiple words at once. Instead of searching the grid separately for each word (slow), build a Trie of ALL words first, then do ONE grid traversal that checks all words simultaneously by following Trie paths.",
  analogy: "Given a 2D board of letters and a list of words, find all words that can be formed by connecting adjacent cells (no cell reused within one word).",
  intuition: "Build a Trie from all target words. DFS from every cell, following Trie paths (not fixed word paths). This lets us search for ALL words in a single traversal instead of one traversal per word.",
  whyTricky: ["Naive: search grid separately for each word = O(words × cells × 4^L). Trie combines all searches into shared paths.", "Must mark cells visited during DFS and unmark on backtrack.", "Optimization: remove found words from Trie / prune dead-end nodes to avoid duplicate work."],
  hiddenClues: ["Build Trie with all words, each end node stores the complete word.", "DFS from each grid cell, only continuing if current letter matches a Trie child.", "Mark cell visited (e.g., temporarily change to '#'), restore after backtracking."],
  constraints: ["1 ≤ board rows/cols ≤ 12", "1 ≤ words.length ≤ 3×10^4"],
  examples: [
    {
      input: 'board = [["o","a","a","n"],["e","t","a","e"],["i","h","k","r"],["i","f","l","v"]], words = ["oath","pea","eat","rain"]',
      output: '["eat","oath"]',
      explanation: "'oath' and 'eat' can be traced through adjacent cells; 'pea' and 'rain' cannot.",
    },
  ],
  edgeCases: ["Single letter words", "Word longer than total cells", "Duplicate letters requiring different paths"],
  interviewerFocus: ["Why build a Trie instead of searching per word?", "How avoid reusing the same cell twice?", "Optimization: pruning found words from Trie?"],
  whyBruteFirst: "Brute: for each word, do separate DFS search on grid = O(words × 4^L). Optimal: single Trie-guided DFS shares work across all words = O(cells × 4^L) roughly, independent of word count for the traversal itself.",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — Search Grid Once Per Word",
      intuition: "For each word independently, do a standard word-search DFS/backtracking on the grid.",
      whyBeginners: "Simplest idea: solve 'does this ONE word exist' for each word, one at a time.",
      theory: "O(W × R × C × 4^L): W words, each doing full grid search with branching factor 4.",
      logicSteps: ["For each word: for each cell, try DFS matching word character by character", "Mark visited, backtrack, restrict to unvisited neighbors"],
      code: `List<String> findWords(char[][] board, String[] words) {
    List<String> result = new ArrayList<>();
    for (String word : words) {
        if (existsInBoard(board, word)) {
            result.add(word);
        }
    }
    return result;
}

private boolean existsInBoard(char[][] board, String word) {
    for (int r = 0; r < board.length; r++) {
        for (int c = 0; c < board[0].length; c++) {
            if (dfs(board, word, 0, r, c)) return true;
        }
    }
    return false;
}

private boolean dfs(char[][] board, String word, int idx, int r, int c) {
    if (idx == word.length()) return true;
    if (r < 0 || r >= board.length || c < 0 || c >= board[0].length) return false;
    if (board[r][c] != word.charAt(idx)) return false;

    char temp = board[r][c];
    board[r][c] = '#';
    boolean found = dfs(board, word, idx+1, r+1, c) || dfs(board, word, idx+1, r-1, c) ||
                     dfs(board, word, idx+1, r, c+1) || dfs(board, word, idx+1, r, c-1);
    board[r][c] = temp;
    return found;
}`,
      codeAnnotations: [
        {
          line: "for (String word : words) { if (existsInBoard(...)) ... }",
          why: "Completely separate search for each word - no shared work.",
        },
      ],
      dryRun: [],
      timeComplexity: "O(W × R × C × 4^L)",
      timeWhy: "W words, each requiring a full grid scan with DFS branching.",
      spaceComplexity: "O(L)",
      spaceWhy: "Recursion depth = word length.",
      weaknesses: ["Redundant: re-explores the same grid paths for words sharing prefixes."],
      mistakes: [],
      quiz: {
        question: "What's wasteful about searching per word?",
        options: ["Nothing", "Words sharing prefixes redo the same grid exploration repeatedly", "Uses too much memory", "Not thorough enough"],
        answer: 1,
      },
    },
    {
      level: "optimal",
      title: "Optimal — Trie-Guided Single DFS",
      intuition: "Build one Trie containing all words. DFS from every cell ONCE, following Trie paths (not fixed word targets) - this naturally shares work across words with common prefixes.",
      whyBeginners: "Instead of asking 'does oath exist? does eat exist?' separately, ask once: 'starting here, what words CAN I spell by following the Trie?'",
      theory: "O(R × C × 4^L) for the traversal (L = max word length), independent of word count due to shared Trie structure.",
      logicSteps: [
        "Build Trie from all words; store complete word string at end-of-word nodes",
        "DFS from every grid cell",
        "At each step, only continue if current letter matches a Trie child",
        "If current Trie node marks end-of-word, add that word to result",
        "Mark visited, backtrack, prune Trie branches with no children (optimization)",
      ],
      code: `class TrieNode {
    TrieNode[] children = new TrieNode[26];
    String word = null;  // Set at end-of-word nodes
}

List<String> findWords(char[][] board, String[] words) {
    TrieNode root = buildTrie(words);
    List<String> result = new ArrayList<>();

    for (int r = 0; r < board.length; r++) {
        for (int c = 0; c < board[0].length; c++) {
            dfs(board, r, c, root, result);
        }
    }

    return result;
}

private TrieNode buildTrie(String[] words) {
    TrieNode root = new TrieNode();
    for (String word : words) {
        TrieNode curr = root;
        for (char ch : word.toCharArray()) {
            int idx = ch - 'a';
            if (curr.children[idx] == null) curr.children[idx] = new TrieNode();
            curr = curr.children[idx];
        }
        curr.word = word;
    }
    return root;
}

private void dfs(char[][] board, int r, int c, TrieNode node, List<String> result) {
    if (r < 0 || r >= board.length || c < 0 || c >= board[0].length) return;

    char ch = board[r][c];
    if (ch == '#' || node.children[ch - 'a'] == null) return;

    TrieNode next = node.children[ch - 'a'];
    if (next.word != null) {
        result.add(next.word);
        next.word = null;  // Avoid duplicate additions
    }

    board[r][c] = '#';  // Mark visited
    dfs(board, r+1, c, next, result);
    dfs(board, r-1, c, next, result);
    dfs(board, r, c+1, next, result);
    dfs(board, r, c-1, next, result);
    board[r][c] = ch;  // Restore (backtrack)
}`,
      codeAnnotations: [
        {
          line: "if (ch == '#' || node.children[ch - 'a'] == null) return",
          why: "Stop if cell already visited in this path, OR if Trie has no matching path (word doesn't match any prefix).",
        },
        {
          line: "if (next.word != null) { result.add(next.word); next.word = null; }",
          why: "Found a complete word! Clear it to avoid adding duplicates if reached again.",
        },
        {
          line: "board[r][c] = '#'; ... board[r][c] = ch",
          why: "Standard backtracking: mark visited during exploration, restore after.",
        },
      ],
      dryRun: [
        {
          label: 'words=["oath","eat"], searching from cell containing "o"',
          lines: [
            "Trie built: o→a→t→h(word='oath'), e→a→t(word='eat')",
            "dfs at 'o' cell: node=root, ch='o', root.children['o']exists → next=o-node",
            "  o-node.word=null, continue",
            "  Mark 'o' visited, explore neighbors",
            "  At 'a' cell: next=a-node (child of o), continue similarly",
            "  ... eventually reach 't' then 'h': h-node.word='oath'",
            "  result.add('oath'), clear h-node.word to prevent duplicate",
          ],
        },
      ],
      timeComplexity: "O(R × C × 4^L)",
      timeWhy: "Single traversal from each cell, branching factor 4, depth up to L (max word length). Word count doesn't multiply this since Trie shares prefixes.",
      spaceComplexity: "O(total Trie nodes + L recursion depth)",
      spaceWhy: "Trie storage shared across words; recursion stack bounded by max word length.",
      weaknesses: ["More complex to implement than per-word search; requires understanding Trie integration with DFS."],
      mistakes: [
        {
          bug: "Didn't clear next.word after finding it",
          why: "Same word could be added multiple times if multiple paths lead to it.",
        },
        {
          bug: "Forgot to check ch == '#' (visited marker)",
          why: "Would allow reusing the same cell twice within one word's path.",
        },
      ],
      quiz: {
        question: "Why is Trie-guided search better than per-word search?",
        options: ["It's not, just different style", "Shares exploration of common prefixes across ALL words in ONE traversal", "Trie is always faster regardless", "Uses less memory always"],
        answer: 1,
      },
      pausePrompt: "Trace how searching for both 'eat' and 'ear' shares the 'ea' path exploration.",
    },
  ],
  visualSummary: "Brute: per-word search O(W×R×C×4^L). Optimal: Trie-guided single DFS O(R×C×4^L), sharing prefixes.",
  fixTheCode: {
    brokenCode: `private void dfs(char[][] board, int r, int c, TrieNode node, List<String> result) {
    if (r < 0 || r >= board.length || c < 0 || c >= board[0].length) return;

    char ch = board[r][c];
    if (ch == '#' || node.children[ch - 'a'] == null) return;

    TrieNode next = node.children[ch - 'a'];
    if (next.word != null) {
        result.add(next.word);
        // BUG: doesn't clear next.word, allows duplicates!
    }

    board[r][c] = '#';
    dfs(board, r+1, c, next, result);
    dfs(board, r-1, c, next, result);
    dfs(board, r, c+1, next, result);
    dfs(board, r, c-1, next, result);
    board[r][c] = ch;
}`,
    bugs: [
      "Doesn't clear next.word to null after adding it to results.",
      "If multiple paths reach the same word-ending node, it gets added multiple times, producing duplicate results.",
    ],
    fixedCode: `private void dfs(char[][] board, int r, int c, TrieNode node, List<String> result) {
    if (r < 0 || r >= board.length || c < 0 || c >= board[0].length) return;

    char ch = board[r][c];
    if (ch == '#' || node.children[ch - 'a'] == null) return;

    TrieNode next = node.children[ch - 'a'];
    if (next.word != null) {
        result.add(next.word);
        next.word = null;  // FIX: prevent duplicate additions
    }

    board[r][c] = '#';
    dfs(board, r+1, c, next, result);
    dfs(board, r-1, c, next, result);
    dfs(board, r, c+1, next, result);
    dfs(board, r, c-1, next, result);
    board[r][c] = ch;
}`,
    debugSteps: [
      "Broken: word appears multiple times in result if reachable via multiple grid paths",
      "Fixed: each word added exactly once, regardless of how many paths reach it",
    ],
  },
  timedMinutes: 40,
  timedPrompt: "Code Trie-guided DFS for Word Search II in 40 minutes. This is a genuinely challenging Hard problem.",
  masteryQuiz: [
    {
      category: "concept",
      question: "Why build ONE Trie instead of searching per word?",
      options: ["Style preference", "Shares exploration of common prefixes across all words simultaneously", "Trie uses less memory always", "Required by problem"],
      answer: 1,
    },
    {
      category: "technique",
      question: "Why clear next.word after adding to results?",
      options: ["Not necessary", "Prevents the same word being added multiple times via different paths", "Saves memory", "Required by Trie structure"],
      answer: 1,
    },
  ],
  takeaways: [
    "Build one Trie from all target words before searching.",
    "DFS follows Trie structure, not fixed word targets - naturally shares prefix exploration.",
    "Clear found words from Trie to avoid duplicate results.",
    "Standard backtracking: mark/unmark visited cells during DFS.",
  ],
  relatedPatterns: [
    "Implement Trie (base structure)",
    "Word Search (single-word version, simpler backtracking)",
  ],
};
