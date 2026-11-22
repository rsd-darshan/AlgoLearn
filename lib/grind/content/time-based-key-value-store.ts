import type { GrindProblemContent } from "../types";

export const timeBasedKeyValueStoreGrind: GrindProblemContent = {
  slug: "time-based-key-value-store",
  pattern: "Binary Search",
  dataStructures: ["Binary Search", "HashMap", "TreeMap"],
  depth: "full",
  realWorldAnalogy: "Store key-value pairs with timestamps. Later query: given key and timestamp, get value at or before that timestamp. Binary search on timestamps for each key.",
  analogy: "Design a store: set(key, value, timestamp). get(key, timestamp) returns value at or before timestamp.",
  intuition: "For each key, store list of (timestamp, value) pairs sorted by timestamp. On get, binary search for latest timestamp ≤ query time.",
  whyTricky: ["Must handle \"at or before\" timestamp.", "Binary search on timestamps per key."],
  hiddenClues: ["Store as Map<key, List<(time, value)>>.", "Binary search for rightmost timestamp ≤ query."],
  constraints: ["1 ≤ time ≤ 10^7", "All times strictly increasing per key"],
  examples: [
    {
      input: "TimeMap, set('foo', 'bar', 1), get('foo', 3) returns 'bar'",
      output: "'bar'",
      explanation: "Latest value before time 3 is 'bar' at time 1.",
    },
  ],
  edgeCases: ["Query time < all stored times → return empty/null"],
  interviewerFocus: ["Data structure design?", "Binary search on timestamps?"],
  whyBruteFirst: "Brute: linear scan per get O(n). Binary: O(log n).",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — Linear Scan",
      intuition: "For each key, scan all values to find latest before query time.",
      whyBeginners: "Simple: iterate through values.",
      theory: "O(n) per query.",
      logicSteps: ["Scan values for key in reverse, find first ≤ query time"],
      code: `class TimeMap {
    Map<String, List<Integer>> timeMap;
    Map<String, List<String>> valueMap;

    TimeMap() {
        timeMap = new HashMap<>();
        valueMap = new HashMap<>();
    }

    void set(String key, String value, int timestamp) {
        timeMap.putIfAbsent(key, new ArrayList<>());
        valueMap.putIfAbsent(key, new ArrayList<>());
        timeMap.get(key).add(timestamp);
        valueMap.get(key).add(value);
    }

    String get(String key, int timestamp) {
        if (!timeMap.containsKey(key)) return "";
        List<Integer> times = timeMap.get(key);
        for (int i = times.size() - 1; i >= 0; i--) {
            if (times.get(i) <= timestamp) {
                return valueMap.get(key).get(i);
            }
        }
        return "";
    }
}`,
      codeAnnotations: [],
      dryRun: [],
      timeComplexity: "O(1) set, O(n) get",
      timeWhy: "Get scans all values.",
      spaceComplexity: "O(n)",
      spaceWhy: "Store all values.",
      weaknesses: ["Slow for many values per key."],
      mistakes: [],
      quiz: {
        question: "Can we optimize get?",
        options: ["No", "Yes, binary search O(log n)", "Maybe", "Depends"],
        answer: 1,
      },
    },
    {
      level: "optimal",
      title: "Optimal — Binary Search on Timestamps",
      intuition: "Binary search on timestamps list for each key to find largest ≤ query time.",
      whyBeginners: "Timestamps are sorted. Binary search for the rightmost timestamp ≤ query.",
      theory: "O(log n) per query.",
      logicSteps: [
        "For key, binary search on timestamp list",
        "Find largest timestamp ≤ query time",
        "Return corresponding value",
      ],
      code: `class TimeMap {
    Map<String, List<Integer>> timeMap;
    Map<String, List<String>> valueMap;

    TimeMap() {
        timeMap = new HashMap<>();
        valueMap = new HashMap<>();
    }

    void set(String key, String value, int timestamp) {
        timeMap.putIfAbsent(key, new ArrayList<>());
        valueMap.putIfAbsent(key, new ArrayList<>());
        timeMap.get(key).add(timestamp);
        valueMap.get(key).add(value);
    }

    String get(String key, int timestamp) {
        if (!timeMap.containsKey(key)) return "";
        List<Integer> times = timeMap.get(key);
        int idx = binarySearch(times, timestamp);
        return idx >= 0 ? valueMap.get(key).get(idx) : "";
    }

    private int binarySearch(List<Integer> times, int timestamp) {
        int left = 0, right = times.size() - 1;
        int result = -1;
        while (left <= right) {
            int mid = left + (right - left) / 2;
            if (times.get(mid) <= timestamp) {
                result = mid;
                left = mid + 1;
            } else {
                right = mid - 1;
            }
        }
        return result;
    }
}`,
      codeAnnotations: [
        {
          line: "if (times.get(mid) <= timestamp) { result = mid; left = mid + 1; }",
          why: "Find largest timestamp ≤ query.",
        },
      ],
      dryRun: [],
      timeComplexity: "O(1) set, O(log n) get",
      timeWhy: "Binary search on timestamps.",
      spaceComplexity: "O(n)",
      spaceWhy: "Store all values.",
      weaknesses: [],
      mistakes: [
        {
          bug: "Binary search logic wrong",
          why: "Must track largest ≤ query, not just find it.",
        },
      ],
      quiz: {
        question: "Find largest timestamp ≤ query?",
        options: [
          "First timestamp >= query",
          "Last timestamp <= query",
          "Exact match",
          "Random",
        ],
        answer: 1,
      },
    },
  ],
  visualSummary: "Brute: O(n) get. Optimal: binary search O(log n) get.",
  fixTheCode: {
    brokenCode: `private int binarySearch(List<Integer> times, int timestamp) {
    int left = 0, right = times.size() - 1;
    while (left <= right) {
        int mid = left + (right - left) / 2;
        if (times.get(mid) == timestamp) {  // BUG: == only finds exact match
            return mid;
        } else if (times.get(mid) < timestamp) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }
    return -1;
}`,
    bugs: [
      "Only finds exact match.",
      "Doesn't handle query time between stored timestamps.",
    ],
    fixedCode: `private int binarySearch(List<Integer> times, int timestamp) {
    int left = 0, right = times.size() - 1;
    int result = -1;
    while (left <= right) {
        int mid = left + (right - left) / 2;
        if (times.get(mid) <= timestamp) {  // FIX: <= and track result
            result = mid;
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }
    return result;  // Largest <= timestamp
}`,
    debugSteps: [
      "Broken: query time 5 with timestamps [1,3,7] returns -1",
      "Fixed: correctly returns index 1 (timestamp 3)",
    ],
  },
  timedMinutes: 25,
  timedPrompt: "Code binary search on timestamps in 25 minutes.",
  masteryQuiz: [
    {
      category: "technique",
      question: "Find largest timestamp ≤ query?",
      options: [
        "Exact match only",
        "Track result while searching",
        "After loop, check left",
        "Any of above",
      ],
      answer: 1,
    },
  ],
  takeaways: [
    "Design: Map<key, List<(time, value)>>.",
    "Binary search for largest time ≤ query.",
    "Track result during search.",
  ],
  relatedPatterns: [
    "Binary Search (basic)",
  ],
};
