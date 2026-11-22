import type { GrindProblemContent } from "../types";

export const partitionLabelsGrind: GrindProblemContent = {
  slug: "partition-labels",
  pattern: "Greedy",
  dataStructures: ["Greedy", "HashMap"],
  depth: "full",
  realWorldAnalogy: "Splitting a string into the maximum number of pieces such that each letter appears in only ONE piece (all its occurrences stay together). Like organizing a parade where each performer's group must stay together in one contiguous block - find the natural 'break points' where you've included ALL performances of every performer seen so far.",
  analogy: "Given a string, partition it into as many parts as possible such that each letter appears in at most one part. Return the sizes of these parts.",
  intuition: "For each character, know its LAST occurrence index. Greedily extend the current partition's end to the maximum 'last occurrence' among all characters seen so far. When current position reaches that end, we've found a valid partition boundary.",
  whyTricky: ["Must track the LAST occurrence of every character (precompute in one pass) to know how far the current partition might need to extend.", "Partition boundary is where current index EQUALS the extended end (not before)."],
  hiddenClues: ["First pass: record last occurrence index for each character.", "Second pass: track 'end' = max(end, lastOccurrence[current char]). When i==end, that's a partition boundary."],
  constraints: ["1 ≤ s.length ≤ 500", "s consists of lowercase English letters"],
  examples: [
    {
      input: 's = "ababcbacadfegdehijhklij"',
      output: "[9,7,8]",
      explanation: "Partitions: 'ababcbaca' (9), 'defegde' (7), 'hijhklij' (8).",
    },
  ],
  edgeCases: ["Single character → partition size 1", "All same character → one partition of full length"],
  interviewerFocus: ["Why track last occurrence instead of first?", "Why does i==end signal a valid partition boundary?"],
  whyBruteFirst: "This problem directly requires the greedy 'extend to last occurrence' technique - no simpler brute force worth presenting separately.",
  approaches: [
    {
      level: "optimal",
      title: "Optimal — Greedy Extend-to-Last-Occurrence",
      intuition: "Precompute each character's LAST occurrence index. Then scan left to right, extending the current partition's 'end' boundary to include the last occurrence of every character encountered. When the scan position reaches 'end', that's a complete partition.",
      whyBeginners: "Imagine reading through the string and, for each letter you see, immediately checking 'when does this exact letter appear for the LAST time?' Keep pushing your partition boundary out to cover that. Once you've reached that boundary with nothing new pushing it further, you've found a clean cut point.",
      theory: "O(n): two linear passes (one to find last occurrences, one to build partitions).",
      logicSteps: [
        "First pass: build map of character → last occurrence index",
        "Second pass: track start (partition start) and end (current partition's required extent)",
        "For each i: end = max(end, lastOccurrence[s[i]])",
        "If i==end: partition found (size = i-start+1), record it, start=i+1",
      ],
      code: `List<Integer> partitionLabels(String s) {
    int[] lastOccurrence = new int[26];
    for (int i = 0; i < s.length(); i++) {
        lastOccurrence[s.charAt(i) - 'a'] = i;
    }

    List<Integer> result = new ArrayList<>();
    int start = 0, end = 0;

    for (int i = 0; i < s.length(); i++) {
        end = Math.max(end, lastOccurrence[s.charAt(i) - 'a']);

        if (i == end) {
            result.add(end - start + 1);
            start = i + 1;
        }
    }

    return result;
}`,
      codeAnnotations: [
        {
          line: "lastOccurrence[s.charAt(i) - 'a'] = i",
          why: "Overwriting with each occurrence naturally leaves the LAST index for each character after the full scan.",
        },
        {
          line: "end = Math.max(end, lastOccurrence[s.charAt(i) - 'a'])",
          why: "Extend the current partition's boundary to cover the last occurrence of the CURRENT character.",
        },
        {
          line: "if (i == end) { result.add(end - start + 1); start = i + 1; }",
          why: "Reaching 'end' means every character in this range has been fully accounted for - clean partition boundary found.",
        },
      ],
      dryRun: [
        {
          label: 's = "ababcbacadfegdehijhklij"',
          lines: [
            "lastOccurrence: a=8,b=5,c=7,d=14,e=15,f=11,g=13,h=19,i=22,j=21,k=20,l=21... (approx)",
            "",
            "i=0('a'): end=max(0,8)=8",
            "i=1('b'): end=max(8,5)=8",
            "i=2('a'): end=max(8,8)=8",
            "... continues, end stays 8 until i reaches 8",
            "i=8('a'): end=8. i==end! partition size=8-0+1=9. start=9",
            "",
            "Continue similarly for next partitions...",
            "Result: [9,7,8] ✓",
          ],
        },
      ],
      timeComplexity: "O(n)",
      timeWhy: "Two linear passes through the string.",
      spaceComplexity: "O(1)",
      spaceWhy: "Fixed-size array of 26 (alphabet size), independent of string length.",
      weaknesses: [],
      mistakes: [
        {
          bug: "Used FIRST occurrence instead of LAST occurrence",
          why: "Must know how far a character's influence extends (its last appearance) to correctly determine partition boundaries.",
        },
        {
          bug: "Forgot to reset start after finding a partition",
          why: "Would incorrectly calculate the size of subsequent partitions using the wrong starting point.",
        },
      ],
      quiz: {
        question: "Why do we need the LAST occurrence, not the first?",
        options: ["Arbitrary", "Determines how far the current partition boundary must extend to fully contain this character", "First would work identically", "Random choice"],
        answer: 1,
      },
      pausePrompt: "Trace partitionLabels('eccbbbeee') and verify the partition sizes.",
    },
  ],
  visualSummary: "Greedy extend-to-last-occurrence: O(n) time, O(1) space.",
  fixTheCode: {
    brokenCode: `List<Integer> partitionLabels(String s) {
    int[] firstOccurrence = new int[26];  // BUG: should track LAST, not first!
    Arrays.fill(firstOccurrence, -1);
    for (int i = 0; i < s.length(); i++) {
        if (firstOccurrence[s.charAt(i) - 'a'] == -1) {
            firstOccurrence[s.charAt(i) - 'a'] = i;
        }
    }

    List<Integer> result = new ArrayList<>();
    int start = 0, end = 0;

    for (int i = 0; i < s.length(); i++) {
        end = Math.max(end, firstOccurrence[s.charAt(i) - 'a']);
        if (i == end) {
            result.add(end - start + 1);
            start = i + 1;
        }
    }

    return result;
}`,
    bugs: [
      "Tracks FIRST occurrence instead of LAST occurrence.",
      "This gives wrong (too small) boundaries, since we need to know the FARTHEST point a character appears, not the nearest.",
    ],
    fixedCode: `List<Integer> partitionLabels(String s) {
    int[] lastOccurrence = new int[26];  // FIX: track LAST occurrence
    for (int i = 0; i < s.length(); i++) {
        lastOccurrence[s.charAt(i) - 'a'] = i;  // Overwrite each time, ends up as last
    }

    List<Integer> result = new ArrayList<>();
    int start = 0, end = 0;

    for (int i = 0; i < s.length(); i++) {
        end = Math.max(end, lastOccurrence[s.charAt(i) - 'a']);
        if (i == end) {
            result.add(end - start + 1);
            start = i + 1;
        }
    }

    return result;
}`,
    debugSteps: [
      "Broken: produces incorrect (too small) partition sizes since it doesn't know how far each character actually extends",
      "Fixed: correctly tracks last occurrence, producing accurate partition boundaries",
    ],
  },
  timedMinutes: 20,
  timedPrompt: "Code the greedy extend-to-last-occurrence solution in 20 minutes.",
  masteryQuiz: [
    {
      category: "concept",
      question: "What does the 'end' variable represent during the scan?",
      options: ["Current position", "Farthest point the current partition must extend to (based on characters seen)", "String length", "Number of partitions"],
      answer: 1,
    },
    {
      category: "technique",
      question: "When is a partition boundary found?",
      options: ["At every character", "When current index i equals the tracked 'end'", "Only at string end", "Randomly"],
      answer: 1,
    },
  ],
  takeaways: [
    "Precompute last occurrence index for each character.",
    "Greedily extend partition boundary to cover last occurrence of every character seen.",
    "i==end signals a clean partition boundary.",
  ],
  relatedPatterns: [
    "Merge Intervals (similar 'extend boundary' greedy technique)",
  ],
};
