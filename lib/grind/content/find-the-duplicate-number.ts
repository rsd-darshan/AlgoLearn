import type { GrindProblemContent } from "../types";

export const findTheDuplicateNumberGrind: GrindProblemContent = {
  slug: "find-the-duplicate-number",
  pattern: "Floyd Cycle Detection",
  dataStructures: ["Array as Linked List", "Two Pointers"],
  depth: "full",
  realWorldAnalogy: "Array values as pointers create implicit linked list. Duplicate creates a cycle. Use Floyd's algorithm to find cycle start (the duplicate).",
  analogy: "Find the duplicate number in array where values are in range [1,n].",
  intuition: "Treat array as linked list: index i points to index nums[i]. Duplicate creates a cycle. Floyd's algorithm finds cycle entrance.",
  whyTricky: ["Non-obvious: array values as pointers.", "Must not modify array.", "Floyd's finds cycle START, not just existence."],
  hiddenClues: ["nums[i] is 'next' pointer.", "Duplicate means two indices point to same place: cycle.", "Cycle start = duplicate value."],
  constraints: ["1 ≤ n ≤ 10^5", "nums.length == n+1", "1 ≤ nums[i] ≤ n"],
  examples: [
    {
      input: "nums = [1,3,4,2,2]",
      output: "2",
      explanation: "2 appears twice.",
    },
  ],
  edgeCases: ["Duplicate at start", "Multiple same duplicates"],
  interviewerFocus: ["Why treat as linked list?", "How find cycle start?"],
  whyBruteFirst: "Brute: sort or HashSet = O(n log n) or O(n) space. Floyd's: O(n) time, O(1) space, no modification.",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — HashSet",
      intuition: "Track seen numbers. Return when duplicate found.",
      whyBeginners: "Simple: remember what you've seen.",
      theory: "O(n) space.",
      logicSteps: ["Iterate, track seen", "Return when duplicate found"],
      code: `int findDuplicate(int[] nums) {
    Set<Integer> seen = new HashSet<>();
    for (int num : nums) {
        if (seen.contains(num)) return num;
        seen.add(num);
    }
    return -1;
}`,
      codeAnnotations: [],
      dryRun: [],
      timeComplexity: "O(n)",
      timeWhy: "Single pass.",
      spaceComplexity: "O(n)",
      spaceWhy: "HashSet.",
      weaknesses: ["Uses extra space. Modifies nothing but not optimal."],
      mistakes: [],
      quiz: {
        question: "Can we do O(1) space?",
        options: ["No", "Yes, Floyd's cycle detection", "Maybe", "Unlikely"],
        answer: 1,
      },
    },
    {
      level: "optimal",
      title: "Optimal — Floyd's Cycle Detection",
      intuition: "Array as linked list. Find cycle using slow/fast. Find cycle start = duplicate.",
      whyBeginners: "Treat nums[i] as pointer to next index. Duplicate creates cycle. Find where cycle starts.",
      theory: "O(n) time, O(1) space, no modification.",
      logicSteps: [
        "Phase 1: Find meeting point (slow/fast)",
        "Phase 2: Find cycle start (reset one pointer to head)",
      ],
      code: `int findDuplicate(int[] nums) {
    // Phase 1: Find meeting point
    int slow = nums[0], fast = nums[0];
    do {
        slow = nums[slow];
        fast = nums[nums[fast]];
    } while (slow != fast);

    // Phase 2: Find cycle start (duplicate)
    slow = nums[0];
    while (slow != fast) {
        slow = nums[slow];
        fast = nums[fast];
    }

    return slow;
}`,
      codeAnnotations: [
        {
          line: "slow = nums[slow]; fast = nums[nums[fast]]",
          why: "Treat values as pointers to next index.",
        },
        {
          line: "Phase 2: reset slow to start",
          why: "Standard Floyd's: distance to cycle start equals distance from meeting point.",
        },
      ],
      dryRun: [
        {
          label: "nums = [1,3,4,2,2]",
          lines: [
            "slow=1, fast=1",
            "slow=nums[1]=3, fast=nums[nums[1]]=nums[3]=2",
            "slow=nums[3]=2, fast=nums[nums[2]]=nums[4]=2",
            "slow==fast==2, meeting point found",
            "",
            "Phase 2: slow=nums[0]=1, fast=2",
            "slow=nums[1]=3, fast=nums[2]=4",
            "slow=nums[3]=2, fast=nums[4]=2",
            "slow==fast==2, duplicate found: 2 ✓",
          ],
        },
      ],
      timeComplexity: "O(n)",
      timeWhy: "Two phases, each O(n).",
      spaceComplexity: "O(1)",
      spaceWhy: "Only pointers.",
      weaknesses: ["Non-intuitive: requires understanding cycle math."],
      mistakes: [
        {
          bug: "Didn't reset slow in phase 2",
          why: "Must restart from beginning to find cycle entrance.",
        },
      ],
      quiz: {
        question: "Phase 2 purpose?",
        options: ["Verify cycle", "Find cycle START (the duplicate)", "Speed check", "Confirm answer"],
        answer: 1,
      },
    },
  ],
  visualSummary: "Brute: HashSet O(n) space. Optimal: Floyd's O(1) space, no modification.",
  fixTheCode: {
    brokenCode: `int findDuplicate(int[] nums) {
    int slow = nums[0], fast = nums[0];
    do {
        slow = nums[slow];
        fast = nums[nums[fast]];
    } while (slow != fast);

    // BUG: Forgot to reset slow!
    while (slow != fast) {
        slow = nums[slow];
        fast = nums[fast];
    }

    return slow;
}`,
    bugs: ["Doesn't reset slow to nums[0] before phase 2."],
    fixedCode: `int findDuplicate(int[] nums) {
    int slow = nums[0], fast = nums[0];
    do {
        slow = nums[slow];
        fast = nums[nums[fast]];
    } while (slow != fast);

    slow = nums[0];  // FIX: Reset to start
    while (slow != fast) {
        slow = nums[slow];
        fast = nums[fast];
    }

    return slow;
}`,
    debugSteps: ["Broken: infinite loop or wrong answer", "Fixed: correctly finds cycle start"],
  },
  timedMinutes: 25,
  timedPrompt: "Code Floyd's for duplicate finding in 25 minutes.",
  masteryQuiz: [
    {
      category: "concept",
      question: "Array values represent?",
      options: ["Values only", "Pointers to next index", "Random", "Sorted order"],
      answer: 1,
    },
  ],
  takeaways: [
    "Array as implicit linked list via values as pointers.",
    "Duplicate creates a cycle.",
    "Floyd's finds cycle start = duplicate.",
    "O(n) time, O(1) space, no modification.",
  ],
  relatedPatterns: [
    "Linked List Cycle (same Floyd's technique)",
  ],
};
