import type { GrindProblemContent } from "../types";

export const validParenthesisStringGrind: GrindProblemContent = {
  slug: "valid-parenthesis-string",
  pattern: "Greedy",
  dataStructures: ["Greedy"],
  depth: "full",
  realWorldAnalogy: "Checking balanced parentheses, but with a WILDCARD character '*' that can act as '(' OR ')' OR nothing at all - like a joker card in poker that can become whatever suits you best. Instead of trying all possible interpretations of every '*' (exponential), track a RANGE of possible 'open parentheses count' values as you scan.",
  analogy: "Given a string with '(', ')', and '*' (wildcard: can be '(' or ')' or empty), determine if it can be a valid parentheses string.",
  intuition: "Track a RANGE [low, high] of possible open-parenthesis counts. '(' increases both bounds. ')' decreases both. '*' decreases low (treat as ')'), increases high (treat as '('). If high ever goes negative, fail. Clamp low at 0 (can't have negative real opens). Valid if low==0 possible at the end.",
  whyTricky: ["Trying all 3^(number of stars) interpretations of wildcards is exponential - must use range tracking instead.", "Must clamp 'low' at 0, since we can always choose to treat a '*' as empty/close if that keeps things valid, but low can't represent an impossible negative count."],
  hiddenClues: ["low = minimum possible open-paren count (pessimistic: '*' treated as ')' or empty).", "high = maximum possible open-paren count (optimistic: '*' treated as '(').", "If high<0 at any point, no interpretation can save us - fail immediately.", "Final check: low==0 must be achievable, i.e., low<=0<=high, but since low is clamped, checking low==0 suffices."],
  constraints: ["1 ≤ s.length ≤ 100"],
  examples: [
    {
      input: 's = "(*))"',
      output: "true",
      explanation: "'*' can act as '(' making it '(())' - valid.",
    },
  ],
  edgeCases: ["All stars → true (can always be interpreted as empty)", "No stars, just standard parens → standard balance check applies"],
  interviewerFocus: ["Why track a RANGE instead of trying all interpretations?", "Why clamp low at 0 but not high?"],
  whyBruteFirst: "Brute: try all 3^k interpretations of k wildcards, check each for validity = O(3^k). Optimal: greedy range-tracking = O(n).",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — Try All Wildcard Interpretations",
      intuition: "For each '*', recursively try interpreting it as '(', ')', or empty, checking if any combination produces a valid string.",
      whyBeginners: "For every wildcard, try all three possible meanings, see if any combination results in balanced parentheses.",
      theory: "O(3^k) where k = number of '*' characters - exponential.",
      logicSteps: ["Recursively try each interpretation of every '*'", "Check standard balance validity for each complete interpretation"],
      code: `// Conceptual - exponential without range-tracking insight
boolean checkValidString(String s) {
    return tryAll(s, 0, "");
    // Exponential exploration of all wildcard interpretations
}`,
      codeAnnotations: [],
      dryRun: [],
      timeComplexity: "O(3^k)",
      timeWhy: "Each '*' has 3 possible interpretations.",
      spaceComplexity: "O(n)",
      spaceWhy: "Recursion stack.",
      weaknesses: ["Exponential - impractical for many wildcards."],
      mistakes: [],
      quiz: {
        question: "Can we avoid trying every interpretation explicitly?",
        options: ["No", "Yes, by tracking a RANGE of possible open-paren counts simultaneously", "Maybe", "Unlikely"],
        answer: 1,
      },
    },
    {
      level: "optimal",
      title: "Optimal — Greedy Range Tracking",
      intuition: "Instead of trying every wildcard interpretation separately, track the MINIMUM and MAXIMUM possible open-paren count simultaneously as a range [low, high]. This compactly represents ALL interpretations at once.",
      whyBeginners: "Rather than individually testing 'what if this star is a paren, what if it's not', just keep track of the BEST-CASE and WORST-CASE open-parenthesis counts together - if the worst-case ever goes negative, no interpretation can save it; if we end with best-case allowing zero, we're golden.",
      theory: "O(n): single pass, constant work per character.",
      logicSteps: [
        "low=0, high=0 (both represent open-paren count under different interpretations)",
        "For '(': low++, high++",
        "For ')': low--, high--",
        "For '*': low-- (pessimistic: acts as ')'), high++ (optimistic: acts as '(')",
        "If high<0, return false (even best case fails)",
        "Clamp low to 0 if it goes negative (that interpretation is simply invalid, but others might still work)",
        "At the end, valid if low==0",
      ],
      code: `boolean checkValidString(String s) {
    int low = 0, high = 0;

    for (char c : s.toCharArray()) {
        if (c == '(') {
            low++;
            high++;
        } else if (c == ')') {
            low--;
            high--;
        } else {  // '*'
            low--;   // Treat as ')'
            high++;  // Treat as '('
        }

        if (high < 0) return false;  // Even best case fails

        if (low < 0) low = 0;  // Can't have negative real count; clamp
    }

    return low == 0;
}`,
      codeAnnotations: [
        {
          line: "low--; high++;  // for '*'",
          why: "'*' could be ')' (pessimistic, decreases low) or '(' (optimistic, increases high) - track both possibilities simultaneously.",
        },
        {
          line: "if (high < 0) return false",
          why: "Even the MOST OPTIMISTIC interpretation results in negative opens - no valid combination exists, fail immediately.",
        },
        {
          line: "if (low < 0) low = 0",
          why: "Low going negative just means THAT particular pessimistic path is invalid; but since '*' provides flexibility, we clamp and keep exploring other paths represented by staying within [0, high].",
        },
      ],
      dryRun: [
        {
          label: 's = "(*))"',
          lines: [
            "low=0, high=0",
            "",
            "c='(': low=1, high=1",
            "c='*': low=0, high=2",
            "c=')': low=-1→clamp to 0, high=1",
            "c=')': low=-1→clamp to 0, high=0",
            "",
            "high never went negative, low ends at 0",
            "",
            "Return low==0? YES → true ✓",
          ],
        },
      ],
      timeComplexity: "O(n)",
      timeWhy: "Single pass through the string.",
      spaceComplexity: "O(1)",
      spaceWhy: "Only two tracking variables.",
      weaknesses: ["The range-tracking concept requires careful reasoning to trust it covers all cases correctly."],
      mistakes: [
        {
          bug: "Clamped high at 0 too (like low)",
          why: "High represents the BEST case - clamping it would incorrectly limit optimistic possibilities; only low needs clamping since it can't represent a valid negative count.",
        },
        {
          bug: "Checked low<=0<=high instead of just low==0 at the end",
          why: "Since low is clamped at 0 throughout, checking low==0 alone correctly captures whether a fully-valid interpretation exists.",
        },
      ],
      quiz: {
        question: "Why clamp 'low' at 0 but NOT 'high'?",
        options: ["Arbitrary", "Low represents pessimistic/minimum count which can't be negative in a valid real interpretation, but high represents optimistic maximum which should stay uncapped", "Both should be clamped", "Neither should be clamped"],
        answer: 1,
      },
      pausePrompt: "Trace checkValidString('(*)') and verify why it's true.",
    },
  ],
  visualSummary: "Greedy range-tracking [low,high]: O(n) time, O(1) space.",
  fixTheCode: {
    brokenCode: `boolean checkValidString(String s) {
    int low = 0, high = 0;

    for (char c : s.toCharArray()) {
        if (c == '(') { low++; high++; }
        else if (c == ')') { low--; high--; }
        else { low--; high++; }

        if (high < 0) return false;
        // BUG: forgot to clamp low at 0!
    }

    return low == 0;
}`,
    bugs: [
      "Doesn't clamp 'low' at 0 when it goes negative.",
      "Without clamping, low could end up incorrectly negative even when a VALID interpretation exists, causing the final low==0 check to fail incorrectly.",
    ],
    fixedCode: `boolean checkValidString(String s) {
    int low = 0, high = 0;

    for (char c : s.toCharArray()) {
        if (c == '(') { low++; high++; }
        else if (c == ')') { low--; high--; }
        else { low--; high++; }

        if (high < 0) return false;
        if (low < 0) low = 0;  // FIX: clamp
    }

    return low == 0;
}`,
    debugSteps: [
      "Broken: for '(*))'', low ends up at -1 instead of correctly clamped 0, causing incorrect false result",
      "Fixed: correctly clamps low, allowing the valid interpretation to be recognized",
    ],
  },
  timedMinutes: 25,
  timedPrompt: "Code the greedy range-tracking solution in 25 minutes.",
  masteryQuiz: [
    {
      category: "concept",
      question: "What do 'low' and 'high' represent?",
      options: ["Random bounds", "Minimum and maximum possible open-paren counts across all wildcard interpretations", "String length bounds", "Character codes"],
      answer: 1,
    },
    {
      category: "technique",
      question: "Why clamp low (not high) at 0?",
      options: ["Both should be clamped", "Low represents a pessimistic count that can't validly be negative; high represents optimistic potential that shouldn't be capped", "Neither needs clamping", "Arbitrary choice"],
      answer: 1,
    },
  ],
  takeaways: [
    "Track a RANGE [low, high] of possible open-paren counts instead of trying every wildcard interpretation.",
    "'*' decreases low, increases high (dual pessimistic/optimistic treatment).",
    "Clamp low at 0 (can't be negative); check low==0 at the end for validity.",
  ],
  relatedPatterns: [
    "Valid Parentheses (simpler version without wildcards)",
  ],
};
