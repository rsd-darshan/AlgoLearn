import type { GrindProblemContent } from "../types";

export const gasStationGrind: GrindProblemContent = {
  slug: "gas-station",
  pattern: "Greedy",
  dataStructures: ["Greedy"],
  depth: "full",
  realWorldAnalogy: "A circular road trip with gas stations that each give you SOME gas but cost some gas to reach the next station. Find the starting station where you can complete the full loop without running out of gas - the key insight: if your TOTAL gas across all stations exceeds your TOTAL cost, a valid starting point ALWAYS exists.",
  analogy: "Given gas[i] (gas available at station i) and cost[i] (cost to travel from i to i+1), find the starting gas station index to complete the circular route, or -1 if impossible.",
  intuition: "Two key insights: (1) if total gas >= total cost, a solution EXISTS. (2) If you run out of gas at some point starting from station S, NONE of the stations between S and the failure point can be valid starts either - so jump straight past the failure point.",
  whyTricky: ["Non-obvious insight: when your tank goes negative starting from some index, you can safely skip ALL indices between the start and the failure point (not just move forward by 1) - saves needing an O(n²) check.", "Must first verify total gas >= total cost, otherwise no solution exists regardless of starting point."],
  hiddenClues: ["totalTank tracks overall gas surplus/deficit across the entire trip.", "currentTank tracks the running total from the CURRENT candidate start.", "If currentTank goes negative, reset start to i+1, reset currentTank to 0."],
  constraints: ["1 ≤ gas.length ≤ 10^5", "gas.length == cost.length"],
  examples: [
    {
      input: "gas = [1,2,3,4,5], cost = [3,4,5,1,2]",
      output: "3",
      explanation: "Starting at station 3, you can complete the circuit.",
    },
  ],
  edgeCases: ["Total gas < total cost → -1 (impossible regardless of start)", "Single station → 0 if gas[0]>=cost[0]"],
  interviewerFocus: ["Why can we skip all indices between failed start and failure point?", "Why does total gas >= total cost guarantee a solution exists?"],
  whyBruteFirst: "Brute: try each starting station, simulate the full loop = O(n²). Optimal: greedy single pass with skip-ahead insight = O(n).",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — Try Each Starting Station",
      intuition: "For each possible starting station, simulate the full circular trip, checking if the tank ever goes negative.",
      whyBeginners: "Try starting from every single station, see if you can make it all the way around without running dry.",
      theory: "O(n²): n possible starts, each requiring O(n) simulation.",
      logicSteps: ["For each start: simulate full circular trip, tracking tank", "If tank never goes negative, this start works"],
      code: `int canCompleteCircuit(int[] gas, int[] cost) {
    int n = gas.length;

    for (int start = 0; start < n; start++) {
        int tank = 0;
        boolean valid = true;

        for (int i = 0; i < n; i++) {
            int station = (start + i) % n;
            tank += gas[station] - cost[station];
            if (tank < 0) {
                valid = false;
                break;
            }
        }

        if (valid) return start;
    }

    return -1;
}`,
      codeAnnotations: [],
      dryRun: [],
      timeComplexity: "O(n²)",
      timeWhy: "n possible starts, each O(n) simulation.",
      spaceComplexity: "O(1)",
      spaceWhy: "Only tracking tank.",
      weaknesses: ["Quadratic time; can skip many redundant starting point checks."],
      mistakes: [],
      quiz: {
        question: "Can we avoid checking every single starting point independently?",
        options: ["No", "Yes, using the greedy skip-ahead insight", "Maybe", "Unlikely"],
        answer: 1,
      },
    },
    {
      level: "optimal",
      title: "Optimal — Greedy Single Pass",
      intuition: "Track total gas surplus (across ALL stations) and current running tank (from current candidate start). If current tank goes negative, the failure means NONE of the stations up to this point could be valid starts - skip to the next index as new candidate.",
      whyBeginners: "If you run out of gas trying to reach station X from your current starting guess, none of the stations between your guess and X could have worked either (they'd have even LESS gas built up) - so just try starting fresh from X+1.",
      theory: "O(n): single pass, constant work per element.",
      logicSteps: [
        "totalTank=0, currentTank=0, start=0",
        "For each station i: totalTank += gas[i]-cost[i], currentTank += gas[i]-cost[i]",
        "If currentTank<0: start=i+1, currentTank=0 (reset, skip past failure)",
        "After loop: if totalTank>=0, return start; else return -1",
      ],
      code: `int canCompleteCircuit(int[] gas, int[] cost) {
    int totalTank = 0, currentTank = 0;
    int start = 0;

    for (int i = 0; i < gas.length; i++) {
        int diff = gas[i] - cost[i];
        totalTank += diff;
        currentTank += diff;

        if (currentTank < 0) {
            start = i + 1;  // Skip past this failure point
            currentTank = 0;  // Reset for new candidate start
        }
    }

    return totalTank >= 0 ? start : -1;
}`,
      codeAnnotations: [
        {
          line: "if (currentTank < 0) { start = i + 1; currentTank = 0; }",
          why: "Failure means none of the stations from old start to i could work - jump past the failure point entirely.",
        },
        {
          line: "return totalTank >= 0 ? start : -1",
          why: "Overall gas surplus (totalTank) determines if ANY solution exists; if so, our tracked 'start' is guaranteed valid.",
        },
      ],
      dryRun: [
        {
          label: "gas=[1,2,3,4,5], cost=[3,4,5,1,2]",
          lines: [
            "totalTank=0, currentTank=0, start=0",
            "",
            "i=0: diff=1-3=-2. totalTank=-2, currentTank=-2. Negative! start=1, currentTank=0",
            "i=1: diff=2-4=-2. totalTank=-4, currentTank=-2. Negative! start=2, currentTank=0",
            "i=2: diff=3-5=-2. totalTank=-6, currentTank=-2. Negative! start=3, currentTank=0",
            "i=3: diff=4-1=3. totalTank=-3, currentTank=3. Positive, continue",
            "i=4: diff=5-2=3. totalTank=0, currentTank=6. Positive, continue",
            "",
            "totalTank=0>=0, return start=3 ✓",
          ],
        },
      ],
      timeComplexity: "O(n)",
      timeWhy: "Single pass through the stations.",
      spaceComplexity: "O(1)",
      spaceWhy: "Only a few tracking variables.",
      weaknesses: ["The 'skip ahead' insight requires proof/trust - not immediately obvious why it's valid."],
      mistakes: [
        {
          bug: "Forgot to reset currentTank to 0 after updating start",
          why: "Would carry over the negative deficit incorrectly into the new candidate start's calculation.",
        },
        {
          bug: "Returned start without checking totalTank>=0 first",
          why: "If total gas is insufficient overall, NO starting point works, regardless of what 'start' ended up being.",
        },
      ],
      quiz: {
        question: "Why can we skip ALL stations between old start and the failure point?",
        options: ["Arbitrary shortcut", "If starting from 'start' fails by index i, any station between them would have even LESS accumulated gas, guaranteed to fail too", "Random heuristic", "Not actually valid, this is a bug"],
        answer: 1,
      },
      pausePrompt: "Trace gas=[2,3,4], cost=[3,4,3] - does a solution exist?",
    },
  ],
  visualSummary: "Brute: try each start O(n²). Optimal: greedy single pass with skip-ahead O(n).",
  fixTheCode: {
    brokenCode: `int canCompleteCircuit(int[] gas, int[] cost) {
    int totalTank = 0, currentTank = 0;
    int start = 0;

    for (int i = 0; i < gas.length; i++) {
        int diff = gas[i] - cost[i];
        totalTank += diff;
        currentTank += diff;

        if (currentTank < 0) {
            start = i + 1;
            // BUG: forgot to reset currentTank to 0!
        }
    }

    return totalTank >= 0 ? start : -1;
}`,
    bugs: [
      "Doesn't reset currentTank to 0 after updating start.",
      "Carries over the negative deficit into the new candidate's calculation, causing incorrect subsequent failure detection.",
    ],
    fixedCode: `int canCompleteCircuit(int[] gas, int[] cost) {
    int totalTank = 0, currentTank = 0;
    int start = 0;

    for (int i = 0; i < gas.length; i++) {
        int diff = gas[i] - cost[i];
        totalTank += diff;
        currentTank += diff;

        if (currentTank < 0) {
            start = i + 1;
            currentTank = 0;  // FIX: reset for new candidate
        }
    }

    return totalTank >= 0 ? start : -1;
}`,
    debugSteps: [
      "Broken: carries stale negative value forward, causing incorrect start point calculation",
      "Fixed: correctly resets tracking for each new candidate starting point",
    ],
  },
  timedMinutes: 25,
  timedPrompt: "Code the greedy skip-ahead solution in 25 minutes.",
  masteryQuiz: [
    {
      category: "concept",
      question: "If totalTank >= 0, what's guaranteed?",
      options: ["Nothing", "A valid starting point EXISTS somewhere", "Every station is a valid start", "The first station always works"],
      answer: 1,
    },
    {
      category: "technique",
      question: "Why skip past ALL stations between old start and failure point?",
      options: ["Arbitrary", "They would all fail too, having even less accumulated gas surplus", "Performance trick only", "Not actually valid"],
      answer: 1,
    },
  ],
  takeaways: [
    "totalTank >= 0 guarantees SOME valid starting point exists.",
    "When currentTank goes negative, skip past ALL stations up to that point (they'd fail too).",
    "O(n) time, O(1) space via this greedy insight.",
  ],
  relatedPatterns: [
    "Jump Game (similar greedy single-pass reachability logic)",
  ],
};
