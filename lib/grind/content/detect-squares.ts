import type { GrindProblemContent } from "../types";

export const detectSquaresGrind: GrindProblemContent = {
  slug: "detect-squares",
  pattern: "Geometry",
  dataStructures: ["HashMap", "Geometry"],
  depth: "full",
  realWorldAnalogy: "A system that remembers every point you've plotted, and for any NEW query point, quickly counts how many AXIS-ALIGNED squares could be formed using that point as one corner and three OTHER previously-plotted points as the remaining corners.",
  analogy: "Design a data structure that adds points and counts the number of axis-aligned squares that can be formed using a given query point and previously added points.",
  intuition: "Store point counts in a HashMap (handles duplicates). For a query point (x,y), try every possible diagonal partner (x2,y2) where x2!=x and |x2-x|==|y2-y| (forms a valid square diagonal). Check if the other two corners exist, multiply their counts together.",
  whyTricky: ["A query point could match with MULTIPLE possible squares (different side lengths) - must check ALL points sharing the same x-coordinate (or y-coordinate) as potential diagonal/adjacent partners.", "Must handle duplicate points correctly (same point added multiple times) - count multiplies the number of ways to choose that specific corner."],
  hiddenClues: ["HashMap<point, count> tracks how many times each point was added.", "For query (x,y): for each point (x,y2) sharing the same x-coordinate (potential vertical side), compute side length = |y2-y|. Check if (x+side,y) and (x+side,y2) [or x-side variants] exist as the other two corners."],
  constraints: ["1 ≤ coordinates ≤ 1000", "Up to 3000 calls combined to add and count"],
  examples: [
    {
      input: "add([3,10]), add([11,2]), add([3,2]), count([11,10])",
      output: "1",
      explanation: "Square formed by (3,10),(11,10),(3,2),(11,2) - only one valid square found.",
    },
  ],
  edgeCases: ["No matching points → 0 squares", "Multiple duplicate points at same location → multiplies possible square counts"],
  interviewerFocus: ["Why check points sharing the same x-coordinate as the query?", "How does the multiplication of counts work for duplicate points?"],
  whyBruteFirst: "Brute: for every triple of existing points, check if they + query form a square = O(n³) per query. Optimal: only check points sharing x-coordinate with query = O(n) per query (where n = points sharing that x-coordinate).",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — Check All Point Triples",
      intuition: "For every combination of 3 existing points, check if they, combined with the query point, form a valid axis-aligned square.",
      whyBeginners: "Try every possible group of 3 other points, see if adding the query point completes a square shape.",
      theory: "O(n³) per query: checking all triples of n existing points.",
      logicSteps: ["For each triple of points: check if adding query point forms a valid square (right angles, equal sides, axis-aligned)"],
      code: `// Conceptual - very expensive triple-checking
int count(int[] point) {
    // Check all C(n,3) triples of existing points
    // Extremely slow for large point sets
    return 0;
}`,
      codeAnnotations: [],
      dryRun: [],
      timeComplexity: "O(n³)",
      timeWhy: "All triples of n points checked per query.",
      spaceComplexity: "O(n)",
      spaceWhy: "Store all points.",
      weaknesses: ["Extremely slow - doesn't leverage the axis-aligned square structure."],
      mistakes: [],
      quiz: {
        question: "Can we narrow down candidates more efficiently?",
        options: ["No", "Yes, only points sharing the query's x-coordinate can be valid diagonal/side partners", "Maybe", "Unlikely"],
        answer: 1,
      },
    },
    {
      level: "optimal",
      title: "Optimal — HashMap with X-Coordinate Grouping",
      intuition: "For query (x,y), only consider OTHER points sharing the same x-coordinate (these could form a vertical side of the square). For each such point (x,y2), the side length is |y2-y| - check if the two remaining corners exist at the appropriate x+side or x-side position.",
      whyBeginners: "For an axis-aligned square, if your query point is one corner, another corner directly ABOVE or BELOW it (same x-coordinate) tells you the exact side length needed - then just check if the other two corners (shifted left or right by that same distance) actually exist.",
      theory: "O(n) per query, where n = points sharing the query's x-coordinate (much better than O(n³) in practice).",
      logicSteps: [
        "Store point counts in HashMap<String, Integer> or Map<Integer, Map<Integer,Integer>>",
        "For query (x,y): for each point (x,y2) with same x (y2 != y):",
        "  side = y2 - y (could be positive or negative)",
        "  Check corners (x+side, y) and (x+side, y2) [count their occurrences]",
        "  Also check (x-side, y) and (x-side, y2) for the other direction",
        "  Multiply counts: count(x,y2) * count(x+side,y) * count(x+side,y2), add to total",
      ],
      code: `class DetectSquares {
    Map<Integer, Map<Integer, Integer>> pointCount = new HashMap<>();

    void add(int[] point) {
        int x = point[0], y = point[1];
        pointCount.putIfAbsent(x, new HashMap<>());
        pointCount.get(x).merge(y, 1, Integer::sum);
    }

    int count(int[] point) {
        int x = point[0], y = point[1];
        if (!pointCount.containsKey(x)) return 0;

        int total = 0;
        Map<Integer, Integer> yCounts = pointCount.get(x);

        for (Map.Entry<Integer, Integer> entry : yCounts.entrySet()) {
            int y2 = entry.getKey();
            if (y2 == y) continue;

            int side = y2 - y;
            int countY2 = entry.getValue();

            // Try both directions (x+side and x-side)
            for (int dx : new int[]{side, -side}) {
                int x3 = x + dx;
                if (pointCount.containsKey(x3)) {
                    int count1 = pointCount.get(x3).getOrDefault(y, 0);
                    int count2 = pointCount.get(x3).getOrDefault(y2, 0);
                    total += countY2 * count1 * count2;
                }
            }
        }

        return total;
    }
}`,
      codeAnnotations: [
        {
          line: "for (Map.Entry<Integer, Integer> entry : yCounts.entrySet())",
          why: "Only check points sharing the query's x-coordinate - these are the ONLY valid candidates for forming a vertical side.",
        },
        {
          line: "int side = y2 - y",
          why: "This distance IS the required side length of the square (since it's axis-aligned).",
        },
        {
          line: "for (int dx : new int[]{side, -side})",
          why: "The square could extend in either horizontal direction from the query point - check both.",
        },
        {
          line: "total += countY2 * count1 * count2",
          why: "Multiply counts since duplicate points at each corner multiply the number of DISTINCT square combinations possible.",
        },
      ],
      dryRun: [
        {
          label: "add([3,10]),add([11,2]),add([3,2]), count([11,10])",
          lines: [
            "pointCount: {3:{10:1,2:1}, 11:{2:1}}",
            "",
            "count([11,10]): x=11,y=10. pointCount has x=11: yes, yCounts={2:1}",
            "",
            "y2=2 (!=10): side=2-10=-8, countY2=1",
            "  dx=-8: x3=11-8=3. pointCount has x=3? YES",
            "    count1=pointCount[3][10]=1, count2=pointCount[3][2]=1",
            "    total += 1*1*1 = 1",
            "  dx=8: x3=11+8=19. pointCount has x=19? NO, skip",
            "",
            "Return total=1 ✓",
          ],
        },
      ],
      timeComplexity: "O(n) per count query",
      timeWhy: "n = number of points sharing the query's x-coordinate (much smaller than total points typically).",
      spaceComplexity: "O(n)",
      spaceWhy: "HashMap storage for all added points.",
      weaknesses: ["Still O(n) per query in worst case if many points share the same x-coordinate."],
      mistakes: [
        {
          bug: "Only checked one direction (x+side) instead of both (x+side and x-side)",
          why: "The square could extend either left or right from the shared-x-coordinate side - missing one direction undercounts.",
        },
        {
          bug: "Didn't multiply by countY2 (the count of the second point itself)",
          why: "If the second point was added multiple times (duplicates), each occurrence represents a distinct valid square.",
        },
      ],
      quiz: {
        question: "Why only consider points sharing the query's x-coordinate?",
        options: ["Arbitrary optimization", "For an axis-aligned square, only same-x points can form a valid vertical side with the query point", "Doesn't actually narrow candidates", "Should check same-y instead"],
        answer: 1,
      },
      pausePrompt: "Trace adding duplicate points at the same location - how does that affect count()?",
    },
  ],
  visualSummary: "HashMap grouped by x-coordinate: O(n) per query where n = points sharing query's x-coordinate.",
  fixTheCode: {
    brokenCode: `int count(int[] point) {
    int x = point[0], y = point[1];
    if (!pointCount.containsKey(x)) return 0;

    int total = 0;
    Map<Integer, Integer> yCounts = pointCount.get(x);

    for (Map.Entry<Integer, Integer> entry : yCounts.entrySet()) {
        int y2 = entry.getKey();
        if (y2 == y) continue;

        int side = y2 - y;
        int countY2 = entry.getValue();

        // BUG: only checks ONE direction!
        int x3 = x + side;
        if (pointCount.containsKey(x3)) {
            int count1 = pointCount.get(x3).getOrDefault(y, 0);
            int count2 = pointCount.get(x3).getOrDefault(y2, 0);
            total += countY2 * count1 * count2;
        }
    }

    return total;
}`,
    bugs: [
      "Only checks x+side direction, missing the x-side direction entirely.",
      "Would undercount squares that extend in the OTHER horizontal direction from the query point.",
    ],
    fixedCode: `int count(int[] point) {
    int x = point[0], y = point[1];
    if (!pointCount.containsKey(x)) return 0;

    int total = 0;
    Map<Integer, Integer> yCounts = pointCount.get(x);

    for (Map.Entry<Integer, Integer> entry : yCounts.entrySet()) {
        int y2 = entry.getKey();
        if (y2 == y) continue;

        int side = y2 - y;
        int countY2 = entry.getValue();

        for (int dx : new int[]{side, -side}) {  // FIX: check both directions
            int x3 = x + dx;
            if (pointCount.containsKey(x3)) {
                int count1 = pointCount.get(x3).getOrDefault(y, 0);
                int count2 = pointCount.get(x3).getOrDefault(y2, 0);
                total += countY2 * count1 * count2;
            }
        }
    }

    return total;
}`,
    debugSteps: [
      "Broken: misses valid squares extending in the negative-x direction from the query point",
      "Fixed: correctly checks both possible horizontal extensions",
    ],
  },
  timedMinutes: 30,
  timedPrompt: "Code the HashMap-based square detection in 30 minutes.",
  masteryQuiz: [
    {
      category: "concept",
      question: "Why only check points sharing the query's x-coordinate?",
      options: ["Arbitrary", "These are the only valid candidates for the vertical side of an axis-aligned square with the query point", "Should check y-coordinate instead", "Not actually sufficient"],
      answer: 1,
    },
    {
      category: "technique",
      question: "Why check both +side and -side directions?",
      options: ["Not necessary", "The square could extend either left or right from the shared vertical side", "Only +side matters", "Redundant check"],
      answer: 1,
    },
  ],
  takeaways: [
    "Group points by x-coordinate in a HashMap for efficient same-x lookups.",
    "For each same-x point, side length = y-coordinate difference; check both extension directions.",
    "Multiply counts to handle duplicate points correctly.",
  ],
  relatedPatterns: [
    "Two Sum (similar HashMap-based complement lookup)",
  ],
};
