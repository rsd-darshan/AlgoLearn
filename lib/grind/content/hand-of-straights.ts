import type { GrindProblemContent } from "../types";

export const handOfStraightsGrind: GrindProblemContent = {
  slug: "hand-of-straights",
  pattern: "Greedy + Hash",
  dataStructures: ["HashMap", "TreeMap", "Greedy"],
  depth: "full",
  realWorldAnalogy: "Sorting a hand of playing cards into consecutive-run groups (like 'straights' in poker: 3,4,5 or 7,8,9). Each group must be EXACTLY groupSize consecutive numbers. Greedily start each group from the SMALLEST remaining card - it can never be part of a 'better' later group, so use it immediately.",
  analogy: "Given a hand of cards and a group size, determine if the hand can be divided into groups of groupSize CONSECUTIVE cards.",
  intuition: "Count frequency of each card. Always try to start a new group from the SMALLEST remaining card (greedy - it can't belong to any group starting later). Use up groupSize consecutive cards from there, decrementing counts.",
  whyTricky: ["Must process cards in SORTED order, always starting groups from the smallest available card.", "If total cards isn't divisible by groupSize, immediately impossible - quick pre-check."],
  hiddenClues: ["TreeMap (sorted) or sort keys manually to process smallest-first.", "For each group start: take groupSize consecutive values starting there, decrement each count by the starting count."],
  constraints: ["1 ≤ hand.length ≤ 10^4", "1 ≤ groupSize ≤ hand.length"],
  examples: [
    {
      input: "hand = [1,2,3,6,2,3,4,7,8], groupSize = 3",
      output: "true",
      explanation: "Groups: [1,2,3], [2,3,4], [6,7,8].",
    },
  ],
  edgeCases: ["hand.length not divisible by groupSize → immediately false", "Duplicate values needing multiple groups"],
  interviewerFocus: ["Why always start from the SMALLEST remaining card?", "Why use TreeMap/sorted processing?"],
  whyBruteFirst: "Brute: try all possible groupings recursively = O(n!) or similar exponential. Optimal: greedy smallest-first with frequency map = O(n log n).",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — Try All Groupings Recursively",
      intuition: "Recursively try forming groups in various orders, backtracking if a grouping fails.",
      whyBeginners: "Try different ways of grouping the cards, backtrack if you get stuck.",
      theory: "Exponential without a clear greedy strategy.",
      logicSteps: ["Recursively pick a starting card, try to form a valid consecutive group, backtrack if impossible"],
      code: `// Conceptual - exponential without greedy insight
boolean isNStraightHand(int[] hand, int groupSize) {
    // Try all possible ways to partition into groups
    // Without the greedy 'smallest first' insight, this explores many invalid paths
    return false;
}`,
      codeAnnotations: [],
      dryRun: [],
      timeComplexity: "Exponential",
      timeWhy: "Without greedy strategy, many invalid groupings explored.",
      spaceComplexity: "O(n)",
      spaceWhy: "Recursion stack.",
      weaknesses: ["Impractical without the greedy insight."],
      mistakes: [],
      quiz: {
        question: "Is there a greedy strategy that always works here?",
        options: ["No", "Yes, always start groups from the smallest remaining card", "Maybe", "Unlikely"],
        answer: 1,
      },
    },
    {
      level: "optimal",
      title: "Optimal — Greedy Smallest-First with Frequency Map",
      intuition: "Count card frequencies. Always start a new group from the smallest card with remaining count > 0. Consume groupSize consecutive values, decrementing each.",
      whyBeginners: "Sort your cards. The smallest card MUST be the start of some group (it can't fit into a group that starts even smaller, since none exists) - so greedily use it as a group start immediately.",
      theory: "O(n log n): sorting/TreeMap operations dominate.",
      logicSteps: [
        "If hand.length % groupSize != 0, return false immediately",
        "Build frequency map, use TreeMap for sorted iteration",
        "While map not empty: take smallest key, use its count as the group count",
        "For each of the next groupSize consecutive values: decrement by that count, remove if 0, fail if missing/insufficient",
      ],
      code: `boolean isNStraightHand(int[] hand, int groupSize) {
    if (hand.length % groupSize != 0) return false;

    TreeMap<Integer, Integer> count = new TreeMap<>();
    for (int card : hand) {
        count.put(card, count.getOrDefault(card, 0) + 1);
    }

    while (!count.isEmpty()) {
        int first = count.firstKey();
        int need = count.get(first);

        for (int i = 0; i < groupSize; i++) {
            int card = first + i;
            if (!count.containsKey(card) || count.get(card) < need) {
                return false;  // Can't form this group
            }

            int remaining = count.get(card) - need;
            if (remaining == 0) {
                count.remove(card);
            } else {
                count.put(card, remaining);
            }
        }
    }

    return true;
}`,
      codeAnnotations: [
        {
          line: "int first = count.firstKey()",
          why: "Always process the SMALLEST remaining card - it must start a new group since nothing smaller exists.",
        },
        {
          line: "if (!count.containsKey(card) || count.get(card) < need)",
          why: "Verify each consecutive card exists with SUFFICIENT count to match how many groups we're forming simultaneously.",
        },
      ],
      dryRun: [
        {
          label: "hand = [1,2,3,6,2,3,4,7,8], groupSize = 3",
          lines: [
            "count: {1:1,2:2,3:2,4:1,6:1,7:1,8:1}",
            "",
            "first=1, need=1. Check 1,2,3: all have >=1. Decrement each by 1.",
            "count: {2:1,3:1,4:1,6:1,7:1,8:1}",
            "",
            "first=2, need=1. Check 2,3,4: all have >=1. Decrement.",
            "count: {6:1,7:1,8:1}",
            "",
            "first=6, need=1. Check 6,7,8: all have >=1. Decrement.",
            "count: {} (empty)",
            "",
            "Return true ✓",
          ],
        },
      ],
      timeComplexity: "O(n log n)",
      timeWhy: "TreeMap operations (firstKey, get, put) are O(log n) each, done O(n) times total.",
      spaceComplexity: "O(n)",
      spaceWhy: "Frequency map storage.",
      weaknesses: ["TreeMap overhead; could use sorted array of unique keys for similar effect."],
      mistakes: [
        {
          bug: "Didn't use the SAME 'need' count for all groupSize positions",
          why: "Multiple groups might start from the same smallest value simultaneously - must consume the same count across for consistency.",
        },
        {
          bug: "Processed cards in arbitrary order instead of smallest-first",
          why: "Without smallest-first ordering, might incorrectly consume cards needed by an earlier (smaller-starting) group.",
        },
      ],
      quiz: {
        question: "Why must we always start from the SMALLEST remaining card?",
        options: ["Arbitrary rule", "The smallest card can't belong to any group starting at a smaller value (none exists), so it MUST start a new group now", "Performance only", "Random heuristic"],
        answer: 1,
      },
      pausePrompt: "Trace hand=[1,2,3,4,5,6], groupSize=2 - verify 3 groups form correctly.",
    },
  ],
  visualSummary: "Greedy smallest-first with TreeMap: O(n log n) time.",
  fixTheCode: {
    brokenCode: `boolean isNStraightHand(int[] hand, int groupSize) {
    if (hand.length % groupSize != 0) return false;

    TreeMap<Integer, Integer> count = new TreeMap<>();
    for (int card : hand) count.put(card, count.getOrDefault(card, 0) + 1);

    while (!count.isEmpty()) {
        int first = count.firstKey();

        for (int i = 0; i < groupSize; i++) {
            int card = first + i;
            if (!count.containsKey(card)) return false;

            // BUG: always decrements by 1, not by the actual 'need' amount!
            int remaining = count.get(card) - 1;
            if (remaining == 0) count.remove(card);
            else count.put(card, remaining);
        }
    }

    return true;
}`,
    bugs: [
      "Decrements by 1 instead of by the actual count of the starting card (need).",
      "When multiple groups start from the same smallest value (count > 1), this incorrectly processes them one group at a time instead of matching quantities properly, potentially leaving inconsistent state.",
    ],
    fixedCode: `boolean isNStraightHand(int[] hand, int groupSize) {
    if (hand.length % groupSize != 0) return false;

    TreeMap<Integer, Integer> count = new TreeMap<>();
    for (int card : hand) count.put(card, count.getOrDefault(card, 0) + 1);

    while (!count.isEmpty()) {
        int first = count.firstKey();
        int need = count.get(first);  // FIX: use actual count

        for (int i = 0; i < groupSize; i++) {
            int card = first + i;
            if (!count.containsKey(card) || count.get(card) < need) return false;

            int remaining = count.get(card) - need;
            if (remaining == 0) count.remove(card);
            else count.put(card, remaining);
        }
    }

    return true;
}`,
    debugSteps: [
      "Broken: hand with multiple copies of the smallest value processes incorrectly, potential incorrect results",
      "Fixed: correctly handles multiple simultaneous groups starting from the same value",
    ],
  },
  timedMinutes: 25,
  timedPrompt: "Code the greedy smallest-first solution with TreeMap in 25 minutes.",
  masteryQuiz: [
    {
      category: "concept",
      question: "Why always start from the smallest remaining card?",
      options: ["Arbitrary", "It cannot belong to a group starting at a smaller value, so it must start a new one now", "Faster performance", "Convention"],
      answer: 1,
    },
  ],
  takeaways: [
    "Greedy: always start new groups from the smallest remaining card.",
    "Use the SAME 'need' count across the entire consecutive sequence when multiple groups start simultaneously.",
    "O(n log n) with TreeMap for sorted access.",
  ],
  relatedPatterns: [
    "Merge Triplets to Form Target (different greedy technique, similar category)",
  ],
};
