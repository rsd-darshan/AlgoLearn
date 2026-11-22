import type { GrindProblemContent } from "../types";

export const reconstructItineraryGrind: GrindProblemContent = {
  slug: "reconstruct-itinerary",
  pattern: "Eulerian Path",
  dataStructures: ["Graph", "DFS", "Priority Queue / Sorted Adjacency"],
  depth: "full",
  realWorldAnalogy: "Planning a flight itinerary using ALL your purchased tickets exactly once, starting from 'JFK'. This is exactly the classic 'Eulerian Path' problem - visiting every EDGE (ticket) exactly once, not every node. The trick: build the path in REVERSE using post-order DFS, since you must exhaust all 'dead-end' paths before backtracking to find the true route.",
  analogy: "Given airline tickets (pairs of departure/arrival airports), reconstruct the itinerary using ALL tickets exactly once, starting from JFK, choosing the lexicographically SMALLEST valid path when multiple exist.",
  intuition: "This is an Eulerian Path problem (visit every EDGE once, not every node). Use DFS with sorted adjacency lists (to prioritize lexicographic order), removing edges as used. Build result in POST-ORDER (add city to path only after exhausting all its outgoing tickets), then reverse.",
  whyTricky: ["Must visit every EDGE exactly once (Eulerian path), which is DIFFERENT from typical node-visiting DFS.", "The post-order + reverse technique (Hierholzer's algorithm) is non-obvious - greedy DFS alone can get stuck in dead-ends prematurely without this.", "Must sort destinations to ensure lexicographically smallest valid itinerary."],
  hiddenClues: ["Sort adjacency lists so smallest destination is tried first (greedy lexicographic choice).", "DFS: use up a ticket (remove from available), recurse. Add city to result AFTER all its tickets are exhausted (post-order).", "Reverse the final result for the correct forward-order itinerary."],
  constraints: ["1 ≤ tickets.length ≤ 300", "All tickets form at least one valid itinerary"],
  examples: [
    {
      input: 'tickets = [["MUC","LHR"],["JFK","MUC"],["SFO","SJC"],["LHR","SFO"]]',
      output: '["JFK","MUC","LHR","SFO","SJC"]',
      explanation: "Uses all 4 tickets exactly once, starting from JFK.",
    },
  ],
  edgeCases: ["Multiple valid itineraries exist → must choose lexicographically smallest", "Dead-end requiring backtrack (classic Eulerian path challenge)"],
  interviewerFocus: ["Why can't simple greedy DFS work directly?", "Explain why post-order + reverse (Hierholzer's algorithm) solves the dead-end problem."],
  whyBruteFirst: "Brute: try all permutations of tickets, check validity = O(E!). Optimal: Hierholzer's algorithm (post-order DFS + reverse) = O(E log E) for sorting plus O(E) traversal.",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — Try All Ticket Orderings",
      intuition: "Generate all possible orderings of tickets, check which forms a valid connected itinerary starting from JFK.",
      whyBeginners: "Try every possible sequence of using your tickets, see which ones actually connect properly start to finish.",
      theory: "O(E!): E tickets, all possible orderings.",
      logicSteps: ["Generate all permutations of ticket usage", "Check if each forms a valid connected path from JFK using all tickets"],
      code: `// Conceptual - factorial time, completely impractical
List<String> findItinerary(List<List<String>> tickets) {
    // Try all E! orderings of tickets, check validity
    // Extremely impractical even for moderate E
    return null;
}`,
      codeAnnotations: [],
      dryRun: [],
      timeComplexity: "O(E!)",
      timeWhy: "All possible orderings of E tickets.",
      spaceComplexity: "O(E)",
      spaceWhy: "Store current permutation attempt.",
      weaknesses: ["Completely impractical - factorial time explodes even for 10 tickets."],
      mistakes: [],
      quiz: {
        question: "Is there a principled way to avoid dead-ends?",
        options: ["No", "Yes, Hierholzer's algorithm using post-order DFS", "Maybe", "Unlikely"],
        answer: 1,
      },
    },
    {
      level: "optimal",
      title: "Optimal — Hierholzer's Algorithm (Post-Order DFS)",
      intuition: "Sort adjacency lists for lexicographic ordering. DFS greedily, consuming tickets. Add city to result ONLY AFTER all its outgoing tickets are exhausted (post-order). Reverse final result.",
      whyBeginners: "Greedily fly to the smallest-alphabetically available destination each time. If you get stuck in a dead-end, that's actually fine - you add that dead-end city to your path LAST (since you can't go further), and the reversal at the end puts everything in correct order.",
      theory: "O(E log E) for sorting adjacency lists, O(E) for the DFS traversal itself.",
      logicSteps: [
        "Build adjacency list, sort each list of destinations alphabetically",
        "DFS from 'JFK': for each destination (in sorted order), if ticket available, use it and recurse",
        "After exhausting all destinations from current city, add city to result (post-order)",
        "Reverse the final result for correct itinerary order",
      ],
      code: `List<String> findItinerary(List<List<String>> tickets) {
    Map<String, PriorityQueue<String>> graph = new HashMap<>();

    for (List<String> ticket : tickets) {
        graph.computeIfAbsent(ticket.get(0), k -> new PriorityQueue<>()).offer(ticket.get(1));
    }

    List<String> result = new ArrayList<>();
    dfs("JFK", graph, result);
    Collections.reverse(result);

    return result;
}

private void dfs(String airport, Map<String, PriorityQueue<String>> graph, List<String> result) {
    PriorityQueue<String> destinations = graph.get(airport);

    while (destinations != null && !destinations.isEmpty()) {
        String next = destinations.poll();  // Smallest lexicographic destination
        dfs(next, graph, result);
    }

    result.add(airport);  // Post-order: add AFTER exhausting all outgoing tickets
}`,
      codeAnnotations: [
        {
          line: "graph.computeIfAbsent(ticket.get(0), k -> new PriorityQueue<>()).offer(ticket.get(1))",
          why: "PriorityQueue automatically maintains sorted order, giving us the lexicographically smallest option each time.",
        },
        {
          line: "String next = destinations.poll()",
          why: "Greedily take the smallest available destination - uses up that specific ticket.",
        },
        {
          line: "result.add(airport)",
          why: "Post-order: only add this city AFTER we've used ALL its outgoing tickets - this is the key to handling dead-ends correctly.",
        },
      ],
      dryRun: [
        {
          label: 'tickets = [["MUC","LHR"],["JFK","MUC"],["SFO","SJC"],["LHR","SFO"]]',
          lines: [
            "graph: JFK→[MUC], MUC→[LHR], LHR→[SFO], SFO→[SJC]",
            "",
            "dfs(JFK): destinations=[MUC]",
            "  poll MUC, dfs(MUC): destinations=[LHR]",
            "    poll LHR, dfs(LHR): destinations=[SFO]",
            "      poll SFO, dfs(SFO): destinations=[SJC]",
            "        poll SJC, dfs(SJC): no destinations",
            "        add 'SJC' to result. result=[SJC]",
            "      SFO's destinations now empty, add 'SFO'. result=[SJC,SFO]",
            "    LHR's destinations now empty, add 'LHR'. result=[SJC,SFO,LHR]",
            "  MUC's destinations now empty, add 'MUC'. result=[SJC,SFO,LHR,MUC]",
            "JFK's destinations now empty, add 'JFK'. result=[SJC,SFO,LHR,MUC,JFK]",
            "",
            "Reverse: [JFK,MUC,LHR,SFO,SJC] ✓",
          ],
        },
      ],
      timeComplexity: "O(E log E)",
      timeWhy: "Sorting/priority queue operations dominate; E tickets processed with log E overhead each.",
      spaceComplexity: "O(E)",
      spaceWhy: "Graph adjacency storage plus result list.",
      weaknesses: ["The post-order + reverse logic (Hierholzer's algorithm) is genuinely non-intuitive on first encounter."],
      mistakes: [
        {
          bug: "Added city to result BEFORE exhausting its destinations (pre-order instead of post-order)",
          why: "Would produce an invalid itinerary - doesn't correctly handle the dead-end backtracking that Eulerian paths require.",
        },
        {
          bug: "Used a regular list instead of PriorityQueue/sorted structure for destinations",
          why: "Without sorted order, might not find the LEXICOGRAPHICALLY SMALLEST valid itinerary when multiple exist.",
        },
      ],
      quiz: {
        question: "Why add cities to result in POST-order (after exhausting destinations), not pre-order?",
        options: ["Arbitrary style", "Correctly handles dead-ends: a city that's a dead-end gets added last (first in final reversed order) only after nothing else could be explored", "Faster performance", "Required by PriorityQueue"],
        answer: 1,
      },
      pausePrompt: "Trace a scenario with a 'dead-end' airport that requires backtracking to understand why post-order matters.",
    },
  ],
  visualSummary: "Hierholzer's algorithm: sorted DFS + post-order + reverse: O(E log E) time.",
  fixTheCode: {
    brokenCode: `private void dfs(String airport, Map<String, PriorityQueue<String>> graph, List<String> result) {
    result.add(airport);  // BUG: added BEFORE exhausting destinations (pre-order)!

    PriorityQueue<String> destinations = graph.get(airport);
    while (destinations != null && !destinations.isEmpty()) {
        String next = destinations.poll();
        dfs(next, graph, result);
    }
}`,
    bugs: [
      "Adds airport to result in PRE-order (immediately), not post-order.",
      "This breaks the Hierholzer's algorithm logic - doesn't correctly handle dead-end scenarios requiring backtrack-then-continue.",
    ],
    fixedCode: `private void dfs(String airport, Map<String, PriorityQueue<String>> graph, List<String> result) {
    PriorityQueue<String> destinations = graph.get(airport);
    while (destinations != null && !destinations.isEmpty()) {
        String next = destinations.poll();
        dfs(next, graph, result);
    }

    result.add(airport);  // FIX: post-order, AFTER exhausting destinations
}`,
    debugSteps: [
      "Broken: produces invalid/incomplete itineraries when dead-ends require backtracking",
      "Fixed: correctly builds the path in reverse via post-order, handling all dead-end cases properly",
    ],
  },
  timedMinutes: 40,
  timedPrompt: "Code Hierholzer's algorithm for Reconstruct Itinerary in 40 minutes. This is a genuinely advanced graph problem!",
  masteryQuiz: [
    {
      category: "concept",
      question: "This problem is fundamentally about finding a?",
      options: ["Shortest path", "Eulerian path (visiting every EDGE exactly once)", "Minimum spanning tree", "Topological order"],
      answer: 1,
    },
    {
      category: "technique",
      question: "Why post-order + reverse instead of straightforward pre-order?",
      options: ["Style preference", "Correctly handles dead-end backtracking scenarios inherent to Eulerian paths", "Faster performance", "Not actually necessary"],
      answer: 1,
    },
  ],
  takeaways: [
    "This is an Eulerian Path problem - visit every EDGE (ticket) exactly once.",
    "Hierholzer's algorithm: post-order DFS + reverse correctly handles dead-ends.",
    "Sort/PriorityQueue adjacency ensures lexicographically smallest valid itinerary.",
  ],
  relatedPatterns: [
    "Course Schedule (different graph traversal, no Eulerian requirement)",
  ],
};
