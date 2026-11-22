import type { GrindProblemContent } from "../types";

export const mergeTripletsToFormTargetTripletGrind: GrindProblemContent = {
  slug: "merge-triplets-to-form-target-triplet",
  pattern: "Greedy",
  dataStructures: ["Greedy"],
  depth: "full",
  realWorldAnalogy: "Merging (taking max of each position) several [x,y,z] score triplets together to try to hit an EXACT target triplet. Any triplet with a value EXCEEDING the target in ANY position is 'poisonous' - using it would overshoot that position (since merge takes MAX, not sum) and can never be brought back down. Filter those out; use only 'safe' triplets.",
  analogy: "Given triplets and a target triplet, determine if you can select some triplets and merge them (taking element-wise max) to exactly form the target.",
  intuition: "A triplet is USABLE only if ALL its values are <= corresponding target values (otherwise merging would overshoot and can never be undone, since max never decreases). Among usable triplets, check if each target position is achieved by at least one of them.",
  whyTricky: ["Key insight: merge takes MAX, so any value exceeding target in ANY position makes that triplet permanently unusable - discard immediately.", "Must verify EACH of the 3 positions is achieved by SOME valid triplet, not necessarily the same one."],
  hiddenClues: ["Skip triplet entirely if triplet[0]>target[0] OR triplet[1]>target[1] OR triplet[2]>target[2].", "Track achieved[0..2] booleans; for USABLE triplets, mark achieved[i]=true if triplet[i]==target[i]."],
  constraints: ["1 ≤ triplets.length ≤ 10^5", "triplets[i].length == target.length == 3"],
  examples: [
    {
      input: "triplets = [[2,5,3],[1,8,4],[1,7,5]], target = [2,7,5]",
      output: "true",
      explanation: "Use triplet [2,5,3] for position 0, [1,7,5] for positions 1 and 2 (7 and 5 match). [1,8,4] would overshoot position 1 (8>7), discard it.",
    },
  ],
  edgeCases: ["No usable triplets → false", "Single triplet exactly matching target → true"],
  interviewerFocus: ["Why discard triplets with ANY value exceeding target?", "Why check achieved positions independently, not requiring one triplet to match everything?"],
  whyBruteFirst: "Brute: try all possible subsets of triplets and check if their merge equals target = O(2^n). Optimal: greedy filter + track achieved positions = O(n).",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — Try All Subsets",
      intuition: "Generate all possible subsets of triplets, compute their merged (max) result, check if it equals target.",
      whyBeginners: "Try every possible combination of triplets, merge them, see if any combination gives exactly the target.",
      theory: "O(2^n × 3): 2^n subsets, each requiring O(3) merge computation (but actually building each subset's merge takes more).",
      logicSteps: ["For each subset: compute element-wise max across all triplets in subset", "Check if result equals target"],
      code: `// Conceptual - exponential subsets
boolean mergeTriplets(int[][] triplets, int[] target) {
    // Try all 2^n subsets, compute merge for each
    // Completely impractical for large n
    return false;
}`,
      codeAnnotations: [],
      dryRun: [],
      timeComplexity: "O(2^n)",
      timeWhy: "All possible subsets of triplets.",
      spaceComplexity: "O(n)",
      spaceWhy: "Subset storage.",
      weaknesses: ["Exponential - completely impractical."],
      mistakes: [],
      quiz: {
        question: "Can we determine usability without trying combinations?",
        options: ["No", "Yes, any triplet exceeding target in any position is immediately unusable", "Maybe", "Unlikely"],
        answer: 1,
      },
    },
    {
      level: "optimal",
      title: "Optimal — Greedy Filter + Track Achieved Positions",
      intuition: "Skip any triplet with a value exceeding target in ANY position (permanently unusable due to max-merge). For remaining 'safe' triplets, track which target positions get exactly matched.",
      whyBeginners: "Throw out any triplet that's 'too big' anywhere compared to target - using it would ruin things forever since merging only goes up, never down. For what's left, just check off each target number as you find a safe triplet that hits it exactly.",
      theory: "O(n): single pass through triplets.",
      logicSteps: [
        "achieved = [false, false, false]",
        "For each triplet: if ANY value exceeds target, skip entirely",
        "Otherwise, for each position where triplet[i]==target[i], mark achieved[i]=true",
        "Return true if all 3 achieved flags are true",
      ],
      code: `boolean mergeTriplets(int[][] triplets, int[] target) {
    boolean[] achieved = new boolean[3];

    for (int[] triplet : triplets) {
        // Skip if this triplet would overshoot ANY target position
        if (triplet[0] > target[0] || triplet[1] > target[1] || triplet[2] > target[2]) {
            continue;
        }

        // Mark achieved positions
        for (int i = 0; i < 3; i++) {
            if (triplet[i] == target[i]) {
                achieved[i] = true;
            }
        }
    }

    return achieved[0] && achieved[1] && achieved[2];
}`,
      codeAnnotations: [
        {
          line: "if (triplet[0] > target[0] || triplet[1] > target[1] || triplet[2] > target[2]) continue",
          why: "Merge takes MAX - any value exceeding target here would overshoot and can NEVER be reduced back down.",
        },
        {
          line: "if (triplet[i] == target[i]) achieved[i] = true",
          why: "This SAFE triplet exactly matches target at position i - mark it as achievable.",
        },
      ],
      dryRun: [
        {
          label: "triplets = [[2,5,3],[1,8,4],[1,7,5]], target = [2,7,5]",
          lines: [
            "achieved=[F,F,F]",
            "",
            "triplet[2,5,3]: 2<=2,5<=7,3<=5, all safe. Check matches: 2==2✓(achieved[0]=T), 5==7✗, 3==5✗",
            "  achieved=[T,F,F]",
            "",
            "triplet[1,8,4]: 8>7! UNSAFE, skip entirely",
            "",
            "triplet[1,7,5]: 1<=2,7<=7,5<=5, all safe. Check matches: 1==2✗, 7==7✓(achieved[1]=T), 5==5✓(achieved[2]=T)",
            "  achieved=[T,T,T]",
            "",
            "All achieved! Return true ✓",
          ],
        },
      ],
      timeComplexity: "O(n)",
      timeWhy: "Single pass through all triplets, constant work per triplet.",
      spaceComplexity: "O(1)",
      spaceWhy: "Only 3 boolean flags.",
      weaknesses: [],
      mistakes: [
        {
          bug: "Didn't skip unsafe triplets before checking achieved positions",
          why: "Would incorrectly mark a position 'achieved' using a triplet that ALSO overshoots elsewhere, ignoring that using it is actually invalid overall.",
        },
        {
          bug: "Required ONE triplet to match all 3 positions instead of tracking independently",
          why: "Different SAFE triplets can each contribute different matching positions - they don't need to be the same triplet.",
        },
      ],
      quiz: {
        question: "Why discard a triplet entirely if even ONE value exceeds target?",
        options: ["Overly cautious", "Merge takes MAX, so any excess value permanently overshoots that position, making the triplet unusable regardless of its other values", "Not actually necessary", "Performance only"],
        answer: 1,
      },
      pausePrompt: "Trace triplets=[[3,4,5],[4,5,6]], target=[3,4,5] - is [4,5,6] usable?",
    },
  ],
  visualSummary: "Greedy filter (discard overshooting triplets) + track achieved positions: O(n) time.",
  fixTheCode: {
    brokenCode: `boolean mergeTriplets(int[][] triplets, int[] target) {
    boolean[] achieved = new boolean[3];

    for (int[] triplet : triplets) {
        // BUG: doesn't check for overshoot before marking achieved!
        for (int i = 0; i < 3; i++) {
            if (triplet[i] == target[i]) {
                achieved[i] = true;
            }
        }
    }

    return achieved[0] && achieved[1] && achieved[2];
}`,
    bugs: [
      "Never checks if the triplet overshoots target in any position before using it.",
      "Would incorrectly credit 'achieved' positions from triplets that are actually UNUSABLE due to overshooting elsewhere.",
    ],
    fixedCode: `boolean mergeTriplets(int[][] triplets, int[] target) {
    boolean[] achieved = new boolean[3];

    for (int[] triplet : triplets) {
        if (triplet[0] > target[0] || triplet[1] > target[1] || triplet[2] > target[2]) {
            continue;  // FIX: skip overshooting triplets
        }

        for (int i = 0; i < 3; i++) {
            if (triplet[i] == target[i]) {
                achieved[i] = true;
            }
        }
    }

    return achieved[0] && achieved[1] && achieved[2];
}`,
    debugSteps: [
      "Broken: incorrectly validates impossible combinations by ignoring overshoot constraints",
      "Fixed: correctly filters out unusable triplets before crediting any achieved positions",
    ],
  },
  timedMinutes: 20,
  timedPrompt: "Code the greedy filter + achieved-tracking solution in 20 minutes.",
  masteryQuiz: [
    {
      category: "concept",
      question: "Why is merge (max) operation important to the overshoot logic?",
      options: ["Not related", "Max never decreases, so overshooting a position can never be corrected by future merges", "Random detail", "Only affects performance"],
      answer: 1,
    },
  ],
  takeaways: [
    "Discard any triplet overshooting target in ANY position (permanently unusable).",
    "Track achieved positions independently - different safe triplets can contribute different matches.",
    "O(n) time, O(1) space.",
  ],
  relatedPatterns: [
    "Hand of Straights (different greedy technique, similar category)",
  ],
};
