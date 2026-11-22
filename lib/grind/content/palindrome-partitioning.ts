import type { GrindProblemContent } from "../types";

export const palindromePartitioningGrind: GrindProblemContent = {
  slug: "palindrome-partitioning",
  pattern: "Backtracking",
  dataStructures: ["Backtracking", "String", "Palindrome Check"],
  depth: "full",
  realWorldAnalogy: "Cutting a ransom note made of letters into pieces where EVERY piece must read the same forwards and backwards. Try every possible cutting point, but only keep cuts where the resulting piece is a palindrome.",
  analogy: "Given a string, partition it such that every substring in the partition is a palindrome. Return all possible partitionings.",
  intuition: "Backtracking: try every possible 'cut' starting from current position. Only recurse further if the substring from start to cut is a palindrome.",
  whyTricky: ["Must check palindrome validity BEFORE recursing (pruning invalid branches early).", "Different from typical backtracking - the 'choice' here is WHERE to cut, not WHICH element to include."],
  hiddenClues: ["For each possible end position, check if substring[start..end] is a palindrome.", "If yes, add to current partition and recurse from end position; if no, skip this cut point."],
  constraints: ["1 ≤ s.length ≤ 16"],
  examples: [
    {
      input: 's = "aab"',
      output: '[["a","a","b"],["aa","b"]]',
      explanation: "Two ways to partition into all-palindrome pieces.",
    },
  ],
  edgeCases: ["Single character → itself is trivially a palindrome", "Entire string is a palindrome → includes whole string as one option"],
  interviewerFocus: ["How determine if a substring is a palindrome efficiently?", "Why backtrack instead of just checking all partitions?"],
  whyBruteFirst: "Backtracking with palindrome-check pruning IS the natural, optimal approach for this problem.",
  approaches: [
    {
      level: "optimal",
      title: "Optimal — Backtracking with Palindrome Pruning",
      intuition: "At each starting position, try every possible substring ending point. If that substring is a palindrome, add it to current partition and recurse from the next position.",
      whyBeginners: "Like cutting a rope: try cutting at each possible next point, but only proceed with cuts that leave you a valid (palindrome) piece.",
      theory: "O(n × 2^n) worst case: exponential partitions, each requiring O(n) palindrome check.",
      logicSteps: [
        "Backtrack(start, current partition)",
        "If start == s.length, add current partition (copy) to result",
        "For end from start to s.length: if s[start..end] is palindrome, add substring to current, recurse from end, then remove (backtrack)",
      ],
      code: `List<List<String>> partition(String s) {
    List<List<String>> result = new ArrayList<>();
    backtrack(s, 0, new ArrayList<>(), result);
    return result;
}

private void backtrack(String s, int start, List<String> current, List<List<String>> result) {
    if (start == s.length()) {
        result.add(new ArrayList<>(current));
        return;
    }

    for (int end = start; end < s.length(); end++) {
        if (isPalindrome(s, start, end)) {
            current.add(s.substring(start, end + 1));
            backtrack(s, end + 1, current, result);
            current.remove(current.size() - 1);  // Backtrack
        }
    }
}

private boolean isPalindrome(String s, int left, int right) {
    while (left < right) {
        if (s.charAt(left) != s.charAt(right)) return false;
        left++;
        right--;
    }
    return true;
}`,
      codeAnnotations: [
        {
          line: "if (start == s.length()) { result.add(...); return; }",
          why: "Base case: successfully partitioned the ENTIRE string into palindromes.",
        },
        {
          line: "if (isPalindrome(s, start, end))",
          why: "Only proceed with this cut if the resulting substring is a valid palindrome - prunes invalid branches immediately.",
        },
        {
          line: "current.remove(current.size() - 1)",
          why: "Backtrack: remove the last added substring to try a different cut length.",
        },
      ],
      dryRun: [
        {
          label: 's = "aab"',
          lines: [
            "backtrack(start=0, current=[])",
            "  end=0: s[0..0]='a' is palindrome → add 'a', current=['a']",
            "    backtrack(start=1, current=['a'])",
            "      end=1: s[1..1]='a' is palindrome → add 'a', current=['a','a']",
            "        backtrack(start=2, current=['a','a'])",
            "          end=2: s[2..2]='b' is palindrome → add 'b', current=['a','a','b']",
            "            backtrack(start=3): start==length! ADD ['a','a','b'] to result",
            "          remove 'b'",
            "      remove 'a', current=['a']",
            "      end=2: s[1..2]='ab' is NOT palindrome → skip",
            "  remove 'a', current=[]",
            "  end=1: s[0..1]='aa' is palindrome → add 'aa', current=['aa']",
            "    backtrack(start=2, current=['aa'])",
            "      end=2: s[2..2]='b' is palindrome → add 'b', current=['aa','b']",
            "        backtrack(start=3): ADD ['aa','b'] to result",
            "      remove 'b'",
            "  remove 'aa'",
            "  end=2: s[0..2]='aab' is NOT palindrome → skip",
            "Result: [['a','a','b'],['aa','b']] ✓",
          ],
        },
      ],
      timeComplexity: "O(n × 2^n)",
      timeWhy: "Up to 2^n ways to partition an n-length string, each requiring O(n) palindrome check (can optimize with precomputed table).",
      spaceComplexity: "O(n)",
      spaceWhy: "Recursion depth bounded by string length.",
      weaknesses: ["Can be optimized further with precomputed palindrome table (DP) to avoid repeated isPalindrome calls, achieving O(n²) preprocessing."],
      mistakes: [
        {
          bug: "Checked palindrome AFTER adding to current (didn't prune before recursing)",
          why: "Would waste time exploring invalid branches instead of pruning immediately.",
        },
        {
          bug: "Forgot to backtrack (remove from current) after recursive call",
          why: "Current partition would incorrectly accumulate substrings across different branches.",
        },
      ],
      quiz: {
        question: "Why check isPalindrome BEFORE recursing (not after)?",
        options: ["Style preference", "Prunes invalid branches immediately, avoiding wasted exploration", "Required syntax", "Doesn't matter"],
        answer: 1,
      },
      pausePrompt: "Trace partitioning 'aba' - what partitions are valid?",
    },
  ],
  visualSummary: "Backtracking with palindrome-check pruning: O(n × 2^n) worst case.",
  fixTheCode: {
    brokenCode: `private void backtrack(String s, int start, List<String> current, List<List<String>> result) {
    if (start == s.length()) {
        result.add(new ArrayList<>(current));
        return;
    }

    for (int end = start; end < s.length(); end++) {
        current.add(s.substring(start, end + 1));  // BUG: adds BEFORE checking palindrome!
        if (isPalindrome(s, start, end)) {
            backtrack(s, end + 1, current, result);
        }
        current.remove(current.size() - 1);
    }
}`,
    bugs: [
      "Adds the substring to current BEFORE checking if it's a palindrome.",
      "While this technically 'works' due to the remove() at the end, it's wasteful - explores/allocates for invalid substrings unnecessarily, and if the remove were misplaced, could corrupt state.",
    ],
    fixedCode: `private void backtrack(String s, int start, List<String> current, List<List<String>> result) {
    if (start == s.length()) {
        result.add(new ArrayList<>(current));
        return;
    }

    for (int end = start; end < s.length(); end++) {
        if (isPalindrome(s, start, end)) {  // FIX: check first
            current.add(s.substring(start, end + 1));
            backtrack(s, end + 1, current, result);
            current.remove(current.size() - 1);
        }
    }
}`,
    debugSteps: [
      "Broken: wastes work adding/removing non-palindrome substrings unnecessarily",
      "Fixed: only adds to current when substring is confirmed to be a valid palindrome",
    ],
  },
  timedMinutes: 25,
  timedPrompt: "Code palindrome partitioning backtracking in 25 minutes.",
  masteryQuiz: [
    {
      category: "concept",
      question: "What determines a valid 'cut' in this problem?",
      options: ["Any position", "The resulting substring must be a palindrome", "Equal-length pieces only", "Random selection"],
      answer: 1,
    },
    {
      category: "optimization",
      question: "How could you speed up repeated palindrome checks?",
      options: ["Not possible", "Precompute a DP table of palindrome substrings", "Use a different data structure only", "Sort the string first"],
      answer: 1,
    },
  ],
  takeaways: [
    "Backtracking explores all possible 'cut points' for partitioning.",
    "Prune immediately: only recurse if current substring is a valid palindrome.",
    "Can optimize with precomputed palindrome DP table for repeated substring checks.",
  ],
  relatedPatterns: [
    "Subsets (similar backtracking structure)",
    "Word Break (similar substring partitioning idea, but DP-focused)",
  ],
};
