import type { GrindProblemContent } from "../types";

export const containsDuplicateGrind: GrindProblemContent = {
  slug: "contains-duplicate",
  pattern: "Hash Set",
  depth: "full",

  // ── Overview ────────────────────────────────────────────────────────────────
  analogy:
    "Imagine calling attendance in class. If you write each name on a sticky note and paste it on a board, you'll immediately know when a name is already there — that's a HashSet.",
  intuition:
    "Given an integer array nums, return true if any value appears at least twice. The key insight: we need a structure that tells us 'have I seen this before?' in O(1) time.",

  realWorldAnalogy:
    "A bouncer at a club keeps a list of people already inside. When someone new arrives, he checks the list instantly — if the name is there, he turns them away. That list is your HashSet.",

  whyBruteFirst:
    "The most natural first thought is to check every pair: 'does this number match any of the ones I already passed?' That's O(n²) but completely correct and easy to explain in an interview.",

  constraints: [
    "1 ≤ nums.length ≤ 10⁵",
    "-10⁹ ≤ nums[i] ≤ 10⁹",
  ],

  examples: [
    {
      input: "nums = [1, 2, 3, 1]",
      output: "true",
      explanation: "1 appears at index 0 and index 3.",
    },
    {
      input: "nums = [1, 2, 3, 4]",
      output: "false",
      explanation: "All four values are distinct.",
    },
    {
      input: "nums = [1, 1, 1, 3, 3, 4, 3, 2, 4, 2]",
      output: "true",
      explanation: "Multiple values repeat — 1, 3, and 4 each appear more than once.",
    },
  ],

  interviewerFocus: [
    "Can you identify the most efficient data structure for membership testing?",
    "Do you articulate tradeoffs between brute force, sorting, and hash-based approaches?",
    "Do you handle edge cases (empty array, single element)?",
    "Do you know that HashSet.add() returns false for duplicates — the idiomatic Java approach?",
  ],

  commonMisunderstandings: [
    "Thinking you need to find WHICH values are duplicated — you only need yes/no.",
    "Using a List instead of a Set for 'seen' — List.contains() is O(n), destroying the optimization.",
    "Sorting in place and forgetting the problem says nothing about preserving order.",
    "Checking nums.length == 0 unnecessarily — an empty array simply returns false from the loop.",
  ],

  hiddenObservations: [
    "You only need a boolean answer — this means you can short-circuit the moment you find one duplicate.",
    "The problem never asks which value is duplicated or how many times.",
    "Values can be ±10⁹ — a frequency array indexed by value is impractical here.",
    "If you sort, duplicates become adjacent — a single O(n) scan then suffices.",
  ],

  edgeCases: [
    "Single-element array [5] → false (nothing to duplicate against).",
    "All-same array [7, 7, 7] → true immediately on second element.",
    "Negative values like [-1, -2, -3, -1] → HashSet handles negatives correctly.",
    "Array length 1 → always false.",
  ],

  // ── Prerequisites ───────────────────────────────────────────────────────────
  prerequisites: [
    {
      title: "HashSet Fundamentals",
      chapterId: "05-hashing",
      lessonSlug: "hashset-fundamentals",
      why: "HashSet gives O(1) average-time lookup — the key operation that makes the optimal solution efficient.",
    },
    {
      title: "Set vs Map",
      chapterId: "05-hashing",
      lessonSlug: "set-vs-map",
      why: "This problem only needs existence checking (Set), not key-value storage (Map). Understanding the difference prevents over-engineering.",
    },
    {
      title: "Comparison Sorts",
      chapterId: "09-sorting-searching",
      lessonSlug: "comparison-sorts",
      why: "The sorting approach relies on Arrays.sort() — knowing it's O(n log n) and mutates the array is essential for the tradeoff discussion.",
    },
    {
      title: "Big-O Notation",
      chapterId: "01-foundations",
      lessonSlug: "big-o",
      why: "You need to articulate why O(n) beats O(n²) and what 'O(1) average lookup' actually means.",
    },
    {
      title: "Arrays in Java",
      chapterId: "02-arrays-strings",
      lessonSlug: "arrays-basics",
      why: "Traversal patterns (for-each vs index loop) and understanding array bounds prevents off-by-one bugs.",
    },
  ],

  whyTricky: [
    "Sorting 'feels' optimal because it's a known algorithm — but HashSet is actually faster.",
    "Using `seen.contains(x); seen.add(x);` works but misses the idiomatic `!seen.add(x)` pattern.",
    "HashSet uses equals() and hashCode() — fine for Integer, but breaks for custom objects without overrides.",
  ],

  hiddenClues: [
    "'Appears at least twice' → you only need the first duplicate. Stop immediately when found.",
    "'Return true/false' → boolean answer, short-circuit on first match.",
    "No constraint on original order → sorting is allowed.",
  ],

  // ── Approaches ──────────────────────────────────────────────────────────────
  approaches: [
    {
      level: "brute",
      title: "Brute Force — Compare Every Pair",
      intuition:
        "For each element, check all previous elements to see if any match. Simple, correct, but does O(n²) comparisons.",
      whyBeginners:
        "The most natural idea: if I'm at position i, check if any earlier position j had the same value.",
      theory:
        "Two nested loops exhaust all pairs. For an array of length n, there are n(n-1)/2 ≈ n²/2 pairs. We stop early if a match is found.",
      logicSteps: [
        "For each index i from 0 to n-1:",
        "  For each index j from 0 to i-1:",
        "    If nums[i] == nums[j], return true (duplicate found).",
        "If no pair matched, return false.",
      ],
      algorithmSteps: [
        {
          step: 1,
          title: "Set up the outer loop over every element",
          why: "We need to check each element against all earlier elements.",
          code: "for (int i = 0; i < nums.length; i++) {",
          hint: "i goes from 0 to nums.length - 1 (inclusive).",
        },
        {
          step: 2,
          title: "Set up the inner loop over all previous elements",
          why: "j only goes up to i-1 to avoid re-checking pairs and self-comparison.",
          code: "    for (int j = 0; j < i; j++) {",
          hint: "Why j < i? We compare nums[i] with every element before position i. Using j < nums.length would compare the same pair twice.",
        },
        {
          step: 3,
          title: "Compare the current pair",
          why: "If nums[i] equals nums[j], we've found a duplicate and can return immediately.",
          code: "        if (nums[i] == nums[j]) return true;",
        },
        {
          step: 4,
          title: "Return false after all pairs checked",
          why: "If the loops complete with no match, every element is unique.",
          code: "return false;",
        },
      ],
      code: `class Solution {
    public boolean containsDuplicate(int[] nums) {
        for (int i = 0; i < nums.length; i++) {
            for (int j = 0; j < i; j++) {
                if (nums[i] == nums[j]) return true;
            }
        }
        return false;
    }
}`,
      codeAnnotations: [
        { line: "j < i", why: "Avoids self-comparison and re-checking pairs already tested." },
        { line: "return true", why: "Short-circuit — stop the moment we find one duplicate." },
      ],
      dryRun: [
        { label: "Input: [1, 2, 3, 1]", lines: ["n = 4"] },
        { label: "i=0", lines: ["inner loop is empty (j < 0)"] },
        { label: "i=1", lines: ["j=0: 2 vs 1 → no match"] },
        { label: "i=2", lines: ["j=0: 3 vs 1 → no", "j=1: 3 vs 2 → no"] },
        { label: "i=3", lines: ["j=0: 1 vs 1 → MATCH → return true"] },
      ],
      timeComplexity: "O(n²)",
      timeWhy: "About n(n-1)/2 comparisons — grows quadratically. Fine for n ≤ 100, terrible for n = 10⁵.",
      spaceComplexity: "O(1)",
      spaceWhy: "Only loop index variables — no extra data structures.",
      weaknesses: [
        "Way too slow for n = 10⁵ — up to 5 billion comparisons in the worst case.",
        "Hard to defend in a real interview — immediately signals there's a better approach.",
      ],
      mistakes: [
        { bug: "j starts at 0 when it should iterate only up to i", why: "Starting j at 0 is correct here since we want to compare with all previous elements. The key is j < i, not j < nums.length." },
        { bug: "j = i causes self-comparison", why: "nums[i] == nums[i] is always true — every element would look like a duplicate." },
      ],
      quiz: {
        question: "Why does the inner loop use j < i instead of j < nums.length?",
        options: [
          "It's a performance micro-optimization that doesn't matter.",
          "j < i ensures we compare nums[i] only with earlier elements, avoiding self-comparison and redundant pair checks.",
          "It's a bug that should be j <= i.",
          "It only works for sorted arrays.",
        ],
        answer: 1,
        hint: "Think about what pair (i=2, j=3) would represent if j went all the way to nums.length.",
      },
      whenToUse:
        "Only when n is tiny (≤ 100) and code simplicity matters more than performance. In interviews, present it as your starting point before optimizing.",
      relatedProblems: ["two-sum"],
      pausePrompt: "For [1, 2, 3, 4, 1]: which exact pair (i, j) catches the duplicate?",
    },
    {
      level: "better",
      title: "Better — Sort First, Scan Neighbors",
      intuition:
        "After sorting, duplicates must be adjacent. One linear scan is then enough to find them.",
      whyBeginners:
        "Many students try sorting as the second step after brute force — 'if everything is in order, duplicates must be side by side.'",
      theory:
        "Sorting takes O(n log n). After that, a single O(n) pass checks if any element equals the one before it. Total: O(n log n), which beats O(n²).",
      logicSteps: [
        "Sort the array using Arrays.sort(nums).",
        "Scan from index 1 to n-1.",
        "If nums[i] == nums[i-1], return true.",
        "Return false if the scan completes without finding a match.",
      ],
      algorithmSteps: [
        {
          step: 1,
          title: "Sort the array in place",
          why: "After sorting, any duplicate values will be adjacent to each other — they'll be the only equal elements we need to compare.",
          code: "Arrays.sort(nums);",
          hint: "Arrays.sort() for int[] uses dual-pivot quicksort — O(n log n) time, O(log n) stack space. It modifies the array in place.",
        },
        {
          step: 2,
          title: "Iterate from index 1, comparing each element to its predecessor",
          why: "After sorting, duplicates are guaranteed to be neighbors. Comparing further apart would be redundant.",
          code: "for (int i = 1; i < nums.length; i++) {",
          hint: "Why start at i=1? We compare nums[i] with nums[i-1]. If i=0, there's no previous element.",
        },
        {
          step: 3,
          title: "Check if current element equals the previous",
          why: "After sorting, only adjacent elements can be equal. If nums[i] == nums[i-1], they are duplicates.",
          code: "    if (nums[i] == nums[i - 1]) return true;",
        },
        {
          step: 4,
          title: "Return false if no adjacent duplicates found",
          why: "If we scan all neighbors without a match, all values are unique.",
          code: "return false;",
        },
      ],
      code: `class Solution {
    public boolean containsDuplicate(int[] nums) {
        Arrays.sort(nums);
        for (int i = 1; i < nums.length; i++) {
            if (nums[i] == nums[i - 1]) return true;
        }
        return false;
    }
}`,
      codeAnnotations: [
        { line: "Arrays.sort(nums)", why: "Mutates the input array — acceptable unless the caller needs original order preserved." },
        { line: "i = 1", why: "Compare each element with the one before it; index 0 has no predecessor." },
      ],
      dryRun: [
        { label: "Input: [1, 2, 3, 1]", lines: ["Before sort: [1, 2, 3, 1]"] },
        { label: "After Arrays.sort()", lines: ["[1, 1, 2, 3]"] },
        { label: "i=1", lines: ["nums[1]=1, nums[0]=1 → MATCH → return true"] },
      ],
      timeComplexity: "O(n log n)",
      timeWhy: "Arrays.sort() dominates. The subsequent scan is O(n).",
      spaceComplexity: "O(log n)",
      spaceWhy: "Java's dual-pivot quicksort uses O(log n) call stack space.",
      weaknesses: [
        "Mutates the input array — original order is lost.",
        "Still slower than the O(n) HashSet approach.",
        "Sort is wasted work when the duplicate is near the start of the array.",
      ],
      mistakes: [
        { bug: "Starting scan at i=0", why: "nums[-1] doesn't exist — ArrayIndexOutOfBoundsException." },
        { bug: "Forgetting Arrays.sort() call", why: "Without sorting, comparing neighbors is meaningless — adjacent elements have no special relationship." },
      ],
      quiz: {
        question: "After sorting, why is it enough to only compare adjacent elements?",
        options: [
          "Sorting guarantees all duplicates land at index 0.",
          "Equal values are placed next to each other by sorting — no duplicate can be non-adjacent.",
          "It's a coincidence that works for small integers.",
          "It only works when all elements are positive.",
        ],
        answer: 1,
        hint: "Sorting by definition puts equal elements together. If [3, 1, 3] becomes [1, 3, 3], the duplicates are now at indices 1 and 2.",
      },
      whenToUse:
        "When O(n) extra space is not allowed but O(n log n) time is acceptable, or when the problem requires sorting as a prerequisite for a follow-up step.",
      relatedProblems: ["valid-anagram"],
      pausePrompt: "Before looking at code: what does [3, 1, 2, 1] look like after sorting?",
    },
    {
      level: "optimal",
      title: "Optimal — HashSet O(1) Lookup",
      intuition:
        "Keep a set of values seen so far. The moment you try to add a value that's already there, you've found a duplicate. One pass, O(1) per step.",
      whyBeginners:
        "Once you ask 'how can I check for a previous value without re-scanning the whole array?', a HashSet gives the answer: O(1) average lookup instead of O(n).",
      theory:
        "HashSet.add(x) returns false when x is already in the set. We use that return value as our duplicate signal — no separate contains() call needed.",
      logicSteps: [
        "Create an empty HashSet<Integer> called seen.",
        "For each number x in nums:",
        "  Call seen.add(x). If it returns false, x was already in the set → return true.",
        "Return false — no duplicate was found.",
      ],
      algorithmSteps: [
        {
          step: 1,
          title: "Declare a HashSet to track seen values",
          why: "A HashSet gives O(1) average-time add and lookup. It acts as a 'memory' of every value we've passed.",
          code: "Set<Integer> seen = new HashSet<>();",
          hint: "Why Set<Integer> not Set<int>? Java generics don't work with primitives — int autoboxes to Integer automatically.",
        },
        {
          step: 2,
          title: "Iterate through every number with a for-each loop",
          why: "We scan once from left to right. For each element we ask: have I seen this before?",
          code: "for (int x : nums) {",
        },
        {
          step: 3,
          title: "Try to add x — the return value detects the duplicate",
          why: "seen.add(x) returns true when x is new to the set, and false when x was already there. The false case means we found a duplicate.",
          code: "    if (!seen.add(x)) return true;",
          hint: "This is equivalent to: if (seen.contains(x)) return true; seen.add(x); — but one line is cleaner and only does one hash lookup.",
        },
        {
          step: 4,
          title: "Return false if the loop completes without any duplicate",
          why: "Every element was successfully added (no rejection), so all values are unique.",
          code: "return false;",
        },
      ],
      code: `class Solution {
    public boolean containsDuplicate(int[] nums) {
        Set<Integer> seen = new HashSet<>();
        for (int x : nums) {
            if (!seen.add(x)) return true;
        }
        return false;
    }
}`,
      codeAnnotations: [
        { line: "Set<Integer> seen", why: "HashSet gives O(1) average add/contains — the structure that makes this O(n) overall." },
        { line: "!seen.add(x)", why: "add() returns false when x was already present — that is the duplicate signal." },
        { line: "for (int x : nums)", why: "Single pass through the array — total O(n)." },
      ],
      dryRun: [
        { label: "Input: [1, 2, 3, 1]", lines: ["seen = {}"] },
        { label: "x = 1", lines: ["add(1) → true (new element)", "seen = {1}"] },
        { label: "x = 2", lines: ["add(2) → true", "seen = {1, 2}"] },
        { label: "x = 3", lines: ["add(3) → true", "seen = {1, 2, 3}"] },
        { label: "x = 1 (again)", lines: ["add(1) → false — 1 already in set!", "return true"] },
      ],
      timeComplexity: "O(n)",
      timeWhy: "Single pass through nums. Each HashSet.add() is O(1) average (amortized, good hash distribution).",
      spaceComplexity: "O(n)",
      spaceWhy: "The set stores up to n distinct integers before a duplicate is found (worst case: all unique).",
      weaknesses: [
        "Uses O(n) extra memory — sorting approach uses only O(log n).",
        "Worst-case HashSet add/lookup is O(n) due to hash collisions (extremely rare in practice).",
      ],
      mistakes: [
        { bug: "Using seen.contains(x) before seen.add(x) in two separate calls", why: "Works but verbose and does two hash lookups — add() return value is the idiomatic Java approach." },
        { bug: "Using List<Integer> instead of Set<Integer>", why: "List.contains() is O(n), making the overall algorithm O(n²) and defeating the purpose." },
      ],
      quiz: {
        question: "What does seen.add(x) return when x is already in the set?",
        options: ["true", "false", "null", "throws DuplicateKeyException"],
        answer: 1,
        hint: "The Set contract: add() returns false when the collection was not modified (element already present).",
      },
      whenToUse:
        "Whenever you need to detect first-occurrence or membership in O(1) time. The 'maintain a seen set, return early on duplicate' pattern recurs in Two Sum, Longest Consecutive Sequence, and sliding window problems.",
      relatedProblems: ["two-sum", "valid-anagram", "longest-consecutive-sequence"],
      pausePrompt: "Before reading code: for [2, 3, 2], which call to add() returns false?",
    },
  ],

  // ── Visual summary ───────────────────────────────────────────────────────────
  visualSummary:
    "Brute O(n²) pairs → Sort O(n log n) neighbors → HashSet O(n) one-pass seen set",

  // ── Fix the Code ─────────────────────────────────────────────────────────────
  fixTheCode: {
    brokenCode: `class Solution {
    public boolean containsDuplicate(int[] nums) {
        Set<Integer> seen = new HashSet<>();
        for (int i = 0; i <= nums.length; i++) {
            if (seen.contains(nums[i])) return true;
            seen.add(nums[i]);
        }
        return false;
    }
}`,
    bugs: [
      "Loop condition `i <= nums.length` — when i == nums.length, accessing nums[i] is out of bounds. Fix: use `i < nums.length` or a for-each loop.",
      "Using `contains` then `add` is correct but verbose — the idiomatic form is `if (!seen.add(nums[i])) return true;`.",
    ],
    fixedCode: `class Solution {
    public boolean containsDuplicate(int[] nums) {
        Set<Integer> seen = new HashSet<>();
        for (int x : nums) {
            if (!seen.add(x)) return true;
        }
        return false;
    }
}`,
    debugSteps: [
      "Run with input [1] — a single-element array crashes on i=1 with the off-by-one.",
      "Change `i <= nums.length` to `i < nums.length`, or switch to a for-each loop.",
      "Re-test with [1,1] (expect true) and [1,2,3] (expect false).",
    ],
  },

  // ── Timed Practice ───────────────────────────────────────────────────────────
  timedMinutes: 15,
  timedPrompt:
    "Solve Contains Duplicate on LeetCode in 15 minutes. Before coding: state the brute force and its complexity, then explain why HashSet reduces it to O(n). After solving, verify your solution handles negative values and a single-element array.",

  // ── Mastery Quiz ─────────────────────────────────────────────────────────────
  masteryQuiz: [
    {
      category: "concept",
      question: "Why does a HashSet solve Contains Duplicate more efficiently than a List?",
      options: [
        "HashSet uses less memory than List.",
        "HashSet.contains() is O(1) average vs O(n) for List.contains().",
        "HashSet is always faster regardless of operation.",
        "List doesn't support Integer elements.",
      ],
      answer: 1,
      hint: "What is the time complexity of membership testing in each structure?",
    },
    {
      category: "complexity",
      question: "What is the optimal time complexity?",
      options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
      answer: 2,
      hint: "One pass with O(1) per step.",
    },
    {
      category: "complexity",
      question: "The sorting approach uses O(?) extra space.",
      options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
      answer: 1,
      hint: "Java's Arrays.sort is a dual-pivot quicksort with a recursive call stack.",
    },
    {
      category: "debug",
      question: "First thing to check when you get ArrayIndexOutOfBoundsException on an array loop?",
      options: ["Hash function", "Loop boundary condition (<= vs <)", "Return type", "Class name"],
      answer: 1,
    },
    {
      category: "optimization",
      question: "What weakness does the sorting approach have compared to the HashSet approach?",
      options: [
        "It's O(n²)",
        "It mutates the input array and is O(n log n) — slower than O(n)",
        "It cannot handle negative numbers",
        "It requires recursion",
      ],
      answer: 1,
    },
    {
      category: "dry-run",
      question: "When running the HashSet solution on [4, 3, 4], which call to seen.add() returns false?",
      options: [
        "add(4) — the first call",
        "add(3)",
        "add(4) — the third call (second time 4 appears)",
        "It never returns false for this input",
      ],
      answer: 2,
    },
  ],

  // ── Takeaways ────────────────────────────────────────────────────────────────
  takeaways: [
    "Duplicate detection → reach for a Set first. It gives O(1) membership testing.",
    "seen.add(x) returning false is the idiomatic Java way to detect a duplicate in one operation.",
    "Always explain brute force before optimal in interviews — it shows your reasoning process.",
    "Sorting is a valid middle-ground when O(n) space is not allowed, but it mutates the input.",
    "The 'maintain a seen set' pattern recurs in Two Sum, Longest Consecutive Sequence, and sliding window problems.",
  ],

  relatedPatterns: ["Hash Set", "Hash Map", "Frequency Array"],
  relatedNeetcodeProblems: [
    "valid-anagram",
    "two-sum",
    "longest-consecutive-sequence",
    "group-anagrams",
  ],
};
