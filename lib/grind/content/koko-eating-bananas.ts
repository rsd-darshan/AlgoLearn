import type { GrindProblemContent } from "../types";

export const kokoEatingBananasGrind: GrindProblemContent = {
  slug: "koko-eating-bananas",
  pattern: "Binary Search on Answer",
  dataStructures: ["Binary Search", "Math"],
  depth: "full",
  realWorldAnalogy: "Koko eats bananas from piles. Each hour, eats from one pile at speed k bananas/hour. Can eat all in h hours? Speed k is answer. Binary search for minimum k where answer is YES.",
  analogy: "Find minimum eating speed k where Koko finishes all bananas in ≤ h hours.",
  intuition: "Binary search on speed k. For each k, calculate hours needed. Find minimum k where hours ≤ h.",
  whyTricky: ["Not searching in array, searching in answer space.", "Must calculate time for each k efficiently."],
  hiddenClues: ["Min speed = 1, max speed = max(piles).", "Time for k = sum of ceil(pile/k) for each pile."],
  constraints: ["1 ≤ h ≤ 10^9"],
  examples: [
    {
      input: "piles = [1,1,1,1], h = 4",
      output: "1",
      explanation: "Speed 1: 1+1+1+1 = 4 hours.",
    },
  ],
  edgeCases: [],
  interviewerFocus: ["Why binary search on answer?", "Calculate time for speed k?"],
  whyBruteFirst: "Try all speeds 1 to max(piles) = O(max(piles) * n). Binary search: O(log(max(piles)) * n).",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — Try All Speeds",
      intuition: "Try each speed from 1 to max(piles).",
      whyBeginners: "Simple: test every speed.",
      theory: "O(max(piles) × n).",
      logicSteps: ["For each speed k from 1 to max(piles)", "Calculate hours needed", "If ≤ h, return k"],
      code: `int minEatingSpeed(int[] piles, int h) {
    int maxPile = 0;
    for (int pile : piles) maxPile = Math.max(maxPile, pile);

    for (int k = 1; k <= maxPile; k++) {
        long hours = 0;
        for (int pile : piles) {
            hours += (pile + k - 1) / k;  // Ceiling division
        }
        if (hours <= h) return k;
    }
    return maxPile;
}`,
      codeAnnotations: [
        {
          line: "hours += (pile + k - 1) / k",
          why: "Ceiling division: ceil(a/b) = (a+b-1)/b.",
        },
      ],
      dryRun: [],
      timeComplexity: "O(max(piles) × n)",
      timeWhy: "Try all speeds.",
      spaceComplexity: "O(1)",
      spaceWhy: "Only variables.",
      weaknesses: ["Slow if max(piles) large."],
      mistakes: [],
      quiz: {
        question: "Ceiling division?",
        options: [
          "pile / k",
          "(pile + k - 1) / k",
          "Math.ceil(pile / k)",
          "(pile - 1) / k",
        ],
        answer: 1,
      },
    },
    {
      level: "optimal",
      title: "Optimal — Binary Search on Speed",
      intuition: "Binary search k from 1 to max(piles). For each k, check if hours ≤ h.",
      whyBeginners: "If speed k works, all speeds > k work (can finish faster). If doesn't work, all speeds < k don't work either. Binary search property!",
      theory: "O(log(max(piles)) × n).",
      logicSteps: [
        "Left = 1, right = max(piles)",
        "While left < right:",
        "  Mid = left + (right - left) / 2",
        "  If canFinish(mid, h): right = mid",
        "  Else: left = mid + 1",
        "Return left",
      ],
      code: `int minEatingSpeed(int[] piles, int h) {
    int left = 1, right = 0;
    for (int pile : piles) right = Math.max(right, pile);

    while (left < right) {
        int mid = left + (right - left) / 2;
        long hours = 0;
        for (int pile : piles) {
            hours += (pile + mid - 1) / mid;
        }

        if (hours <= h) {
            right = mid;  // mid works, try slower
        } else {
            left = mid + 1;  // mid too slow, need faster
        }
    }

    return left;
}`,
      codeAnnotations: [
        {
          line: "if (hours <= h) right = mid",
          why: "Speed works, try slower (minimize).",
        },
        {
          line: "else left = mid + 1",
          why: "Too slow, need faster.",
        },
      ],
      dryRun: [],
      timeComplexity: "O(log(max(piles)) × n)",
      timeWhy: "Binary search × calculating hours.",
      spaceComplexity: "O(1)",
      spaceWhy: "Only variables.",
      weaknesses: [],
      mistakes: [
        {
          bug: "Used left <= right (wrong for minimization)",
          why: "Use left < right to find minimum.",
        },
      ],
      quiz: {
        question: "If speed k works, what about k+1?",
        options: [
          "Also works",
          "Doesn't work",
          "Unknown",
          "Depends on piles",
        ],
        answer: 0,
      },
    },
  ],
  visualSummary: "Brute: try all speeds O(max×n). Optimal: binary search O(log(max)×n).",
  fixTheCode: {
    brokenCode: `int minEatingSpeed(int[] piles, int h) {
    int left = 1, right = 0;
    for (int pile : piles) right = Math.max(right, pile);

    while (left <= right) {  // BUG: Should be <
        int mid = left + (right - left) / 2;
        long hours = 0;
        for (int pile : piles) {
            hours += (pile + mid - 1) / mid;
        }

        if (hours <= h) {
            left = mid + 1;  // BUG: Should be right = mid
        } else {
            right = mid - 1;  // BUG: Should be left = mid + 1
        }
    }

    return left;  // Might return wrong answer
}`,
    bugs: [
      "Wrong comparison logic for minimization.",
      "Should use left < right, not left <= right.",
    ],
    fixedCode: `int minEatingSpeed(int[] piles, int h) {
    int left = 1, right = 0;
    for (int pile : piles) right = Math.max(right, pile);

    while (left < right) {  // FIX: <
        int mid = left + (right - left) / 2;
        long hours = 0;
        for (int pile : piles) {
            hours += (pile + mid - 1) / mid;
        }

        if (hours <= h) {
            right = mid;  // FIX: Minimize, try slower
        } else {
            left = mid + 1;  // Need faster
        }
    }

    return left;  // Minimum speed
}`,
    debugSteps: [
      "Broken: returns wrong speed",
      "Fixed: correctly finds minimum speed",
    ],
  },
  timedMinutes: 20,
  timedPrompt: "Code binary search on answer in 20 minutes.",
  masteryQuiz: [
    {
      category: "concept",
      question: "Why binary search works here?",
      options: [
        "Array is sorted",
        "Speed space is monotonic: higher speed always finishes faster",
        "Math property",
        "By chance",
      ],
      answer: 1,
    },
  ],
  takeaways: [
    "Binary search on answer space (not array).",
    "Check if answer is feasible.",
    "Find minimum feasible answer.",
  ],
  relatedPatterns: [
    "Binary Search (basic)",
  ],
};
