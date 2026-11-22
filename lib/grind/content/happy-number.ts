import type { GrindProblemContent } from "../types";

export const happyNumberGrind: GrindProblemContent = {
  slug: "happy-number",
  pattern: "Math",
  dataStructures: ["HashSet", "Floyd's Cycle Detection"],
  depth: "full",
  realWorldAnalogy: "Repeatedly replacing a number with the sum of squares of its digits (like 19 → 1²+9²=82 → 8²+2²=68 → ...) - if you eventually reach 1, it's 'happy'. If not, you'll get stuck in an infinite LOOP (cycle) instead - detecting that loop tells you it's 'unhappy'.",
  analogy: "A number is 'happy' if repeatedly replacing it with the sum of squares of its digits eventually reaches 1. Determine if a given number is happy.",
  intuition: "Two approaches: (1) HashSet to detect if we've seen this value before (cycle = unhappy). (2) Floyd's cycle detection (slow/fast pointers) to detect cycles without extra space.",
  whyTricky: ["Must recognize that NON-happy numbers always enter a cycle (never diverge to infinity) - this is a non-obvious mathematical property that justifies the whole approach.", "Floyd's cycle detection can be applied here just like in linked lists, treating 'next number' as a pointer."],
  hiddenClues: ["HashSet approach: track seen values, if we see a repeat, cycle detected (not happy).", "Floyd's approach: slow moves 1 step (one digit-square-sum), fast moves 2 steps; if they meet at a value other than 1, cycle detected."],
  constraints: ["1 ≤ n ≤ 2^31 - 1"],
  examples: [
    {
      input: "n = 19",
      output: "true",
      explanation: "19→82→68→100→1. Reaches 1, happy!",
    },
    {
      input: "n = 2",
      output: "false",
      explanation: "2→4→16→37→58→89→145→42→20→4 (cycles back to 4)",
    },
  ],
  edgeCases: ["n=1 → trivially happy (already there)", "Single digit numbers → quick to determine"],
  interviewerFocus: ["Why must non-happy numbers eventually cycle (not diverge forever)?", "HashSet vs Floyd's cycle detection tradeoffs?"],
  whyBruteFirst: "Brute: HashSet tracking seen values = O(log n) space for the cycle. Optimal (in terms of space): Floyd's cycle detection = O(1) space.",
  approaches: [
    {
      level: "brute",
      title: "Approach 1 — HashSet Cycle Detection",
      intuition: "Keep computing the sum of squared digits. Track all values seen in a HashSet. If we see a repeat, we're in a cycle (not happy). If we reach 1, happy.",
      whyBeginners: "Remember every number you've computed. If you ever see the SAME number twice, you're going in circles - never happy. If you hit 1, you're happy!",
      theory: "O(log n) space in practice (numbers stay bounded), O(log n) time per squared-digit-sum computation.",
      logicSteps: ["Compute sum of squared digits repeatedly", "Track seen values in HashSet", "If value becomes 1, return true. If value repeats, return false"],
      code: `boolean isHappy(int n) {
    Set<Integer> seen = new HashSet<>();

    while (n != 1 && !seen.contains(n)) {
        seen.add(n);
        n = sumOfSquaredDigits(n);
    }

    return n == 1;
}

private int sumOfSquaredDigits(int n) {
    int sum = 0;
    while (n > 0) {
        int digit = n % 10;
        sum += digit * digit;
        n /= 10;
    }
    return sum;
}`,
      codeAnnotations: [
        {
          line: "while (n != 1 && !seen.contains(n))",
          why: "Stop if we reach 1 (happy) or detect a repeat (cycle, unhappy).",
        },
      ],
      dryRun: [
        {
          label: "n = 19",
          lines: [
            "seen={}",
            "n=19: not 1, not seen. seen={19}. n=1²+9²=82",
            "n=82: not 1, not seen. seen={19,82}. n=8²+2²=68",
            "n=68: not 1, not seen. seen={19,82,68}. n=6²+8²=100",
            "n=100: not 1, not seen. seen={...,100}. n=1²+0²+0²=1",
            "n=1: loop exits (n==1)",
            "Return true ✓",
          ],
        },
      ],
      timeComplexity: "O(log n) per iteration, bounded iterations",
      timeWhy: "Sum of squared digits computation is O(log n) (number of digits); cycle detection bounds total iterations.",
      spaceComplexity: "O(log n)",
      spaceWhy: "HashSet stores seen values until a cycle is detected.",
      weaknesses: ["Uses extra space for the HashSet."],
      mistakes: [],
      quiz: {
        question: "Why must non-happy numbers eventually cycle?",
        options: ["They might diverge to infinity", "Sum of squared digits is BOUNDED for a given digit count, so values can't grow forever - must eventually repeat", "Random property", "Not actually guaranteed"],
        answer: 1,
      },
    },
    {
      level: "optimal",
      title: "Approach 2 — Floyd's Cycle Detection (O(1) Space)",
      intuition: "Treat 'compute next value' as a pointer advance, exactly like linked list cycle detection. Slow pointer moves one step, fast pointer moves two steps. If they meet at a value other than 1, cycle detected (not happy).",
      whyBeginners: "Just like finding a loop in a chain of dominoes: send one 'slow' pointer forward one step at a time, and a 'fast' pointer two steps at a time. If they end up at the same domino before reaching 1, there's definitely a loop.",
      theory: "O(1) space, similar time complexity as HashSet approach.",
      logicSteps: [
        "slow = n, fast = sumOfSquaredDigits(n)",
        "While fast != 1 and slow != fast:",
        "  slow = sumOfSquaredDigits(slow) [1 step]",
        "  fast = sumOfSquaredDigits(sumOfSquaredDigits(fast)) [2 steps]",
        "Return fast == 1",
      ],
      code: `boolean isHappy(int n) {
    int slow = n, fast = sumOfSquaredDigits(n);

    while (fast != 1 && slow != fast) {
        slow = sumOfSquaredDigits(slow);
        fast = sumOfSquaredDigits(sumOfSquaredDigits(fast));
    }

    return fast == 1;
}

private int sumOfSquaredDigits(int n) {
    int sum = 0;
    while (n > 0) {
        int digit = n % 10;
        sum += digit * digit;
        n /= 10;
    }
    return sum;
}`,
      codeAnnotations: [
        {
          line: "fast = sumOfSquaredDigits(sumOfSquaredDigits(fast))",
          why: "Fast pointer advances TWO steps (applies the transformation twice) per iteration.",
        },
        {
          line: "while (fast != 1 && slow != fast)",
          why: "Stop if fast reaches 1 (happy) or slow catches up to fast (cycle detected, unhappy).",
        },
      ],
      dryRun: [
        {
          label: "n = 2 (known unhappy)",
          lines: [
            "slow=2, fast=sumSq(2)=4",
            "",
            "slow=sumSq(2)=4, fast=sumSq(sumSq(4))=sumSq(16)=1+36=37",
            "slow(4) != fast(37), continue",
            "",
            "slow=sumSq(4)=16, fast=sumSq(sumSq(37))=sumSq(58)=25+64=89",
            "slow(16) != fast(89), continue",
            "",
            "... eventually slow and fast meet at some cycle value (not 1)",
            "",
            "Return fast==1? NO → false ✓ (2 is indeed unhappy)",
          ],
        },
      ],
      timeComplexity: "O(log n) per step, bounded total iterations",
      timeWhy: "Similar to HashSet approach but without extra space.",
      spaceComplexity: "O(1)",
      spaceWhy: "Only two integer variables (slow, fast), no HashSet needed.",
      weaknesses: ["Slightly more complex to reason about than the straightforward HashSet approach."],
      mistakes: [
        {
          bug: "Advanced both slow and fast by the same amount (1 step each)",
          why: "Fast MUST move twice as fast as slow for Floyd's algorithm to correctly detect cycles.",
        },
      ],
      quiz: {
        question: "Why does Floyd's cycle detection work here, just like in linked lists?",
        options: ["Coincidence", "The 'next value' computation acts exactly like a pointer to the next node, and cycles behave identically", "Doesn't actually work the same way", "Random similarity"],
        answer: 1,
      },
    },
  ],
  visualSummary: "HashSet: O(log n) space. Floyd's: O(1) space. Both detect the same underlying cycle property.",
  fixTheCode: {
    brokenCode: `boolean isHappy(int n) {
    int slow = n, fast = sumOfSquaredDigits(n);

    while (fast != 1 && slow != fast) {
        slow = sumOfSquaredDigits(slow);
        fast = sumOfSquaredDigits(fast);  // BUG: only one step, not two!
    }

    return fast == 1;
}`,
    bugs: [
      "Fast pointer only advances ONE step instead of two.",
      "Without the speed difference, slow and fast would always move together, never catching up to detect a cycle correctly (or would behave identically to a simple sequential check, defeating Floyd's algorithm's purpose).",
    ],
    fixedCode: `boolean isHappy(int n) {
    int slow = n, fast = sumOfSquaredDigits(n);

    while (fast != 1 && slow != fast) {
        slow = sumOfSquaredDigits(slow);
        fast = sumOfSquaredDigits(sumOfSquaredDigits(fast));  // FIX: two steps
    }

    return fast == 1;
}`,
    debugSteps: [
      "Broken: slow and fast move in lockstep, never properly detecting the cycle via meeting point",
      "Fixed: fast correctly moves twice as fast, enabling proper Floyd's cycle detection",
    ],
  },
  timedMinutes: 15,
  timedPrompt: "Code both HashSet and Floyd's cycle detection approaches in 15 minutes.",
  masteryQuiz: [
    {
      category: "concept",
      question: "Why must non-happy numbers eventually cycle rather than grow infinitely?",
      options: ["No mathematical reason", "Sum of squared digits is bounded for any fixed number of digits, so values can't escape to infinity", "Random property", "Not actually true"],
      answer: 1,
    },
  ],
  takeaways: [
    "Non-happy numbers always cycle (bounded values prevent infinite growth).",
    "HashSet detects cycles with O(log n) space; Floyd's does it with O(1) space.",
    "Same slow/fast pointer technique as linked list cycle detection.",
  ],
  relatedPatterns: [
    "Linked List Cycle (same Floyd's algorithm technique)",
    "Find the Duplicate Number (similar cycle detection application)",
  ],
};
