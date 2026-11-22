import type { ApproachContent, GrindProblemContent, NeetCodeProblem } from "./types";

function levelTitle(level: ApproachContent["level"]): string {
  if (level === "brute") return "Brute Force Approach";
  if (level === "better") return "Better Approach";
  return "Optimal Approach";
}

function stubApproach(
  meta: NeetCodeProblem,
  level: ApproachContent["level"],
  title: string,
  idea: string
): ApproachContent {
  return {
    level,
    title,
    intuition: idea,
    whyBeginners: `Most beginners start here on ${meta.name} because the logic is direct — you can explain it in plain English without extra data structures.`,
    theory: `This version focuses on ${meta.pattern}. Read the LeetCode statement, sketch a tiny example on paper, then map each step to Java.`,
    logicSteps: [
      "Restate the problem in one sentence.",
      "Pick a small example input and expected output.",
      "Write the naive steps a human would follow.",
      "Translate each step into a loop or condition in Java.",
      "Check edge cases (empty input, single element, duplicates).",
    ],
    code: `// Full mentor walkthrough coming soon for ${meta.name}.\n// Pattern: ${meta.pattern}\n// Open LeetCode, attempt brute force first, then compare with the optimal ${meta.pattern} solution.`,
    codeAnnotations: [
      { line: "Pattern", why: `${meta.pattern} is the usual interview expectation for this problem family.` },
    ],
    dryRun: [
      { label: "Step 1", lines: ["Use the problem example from LeetCode.", "Track variables on paper."] },
      { label: "Step 2", lines: ["Ask: what repeated work can we remove?", "That question leads to the optimal approach."] },
    ],
    timeComplexity: level === "brute" ? "O(n²) typical" : "O(n) typical",
    timeWhy: "Count how many times the outer work scales with n. Each nested scan multiplies cost.",
    spaceComplexity: level === "brute" ? "O(1)" : "O(n) typical",
    spaceWhy: "Extra memory usually comes from a helper array, hash map, stack, or queue.",
    weaknesses: level === "brute" ? ["Slow on large inputs", "Repeats the same comparisons"] : ["Extra memory", "More code to explain in interviews"],
    mistakes: [
      { bug: "Off-by-one in loops", why: "Array indices stop at length - 1, not length." },
      { bug: "Wrong return value on empty input", why: "Always trace the edge case before coding." },
    ],
    quiz: {
      question: `Why do we usually move past brute force on ${meta.name}?`,
      options: [
        "Because Java is slow",
        "Because repeated work grows too fast as n grows",
        "Because hash maps are always required",
        "Because recursion is mandatory",
      ],
      answer: 1,
      hint: "Think about how many times you re-scan the data.",
    },
    pausePrompt: "Pause and predict the next variable state before reading the optimal code.",
  };
}

export function createStubGrindContent(meta: NeetCodeProblem): GrindProblemContent {
  const isEasy = meta.difficulty === "Easy";
  const approaches: ApproachContent[] = [
    stubApproach(meta, "brute", levelTitle("brute"), "Check every possibility until you find the answer."),
  ];
  if (!isEasy) {
    approaches.push(
      stubApproach(
        meta,
        "better",
        levelTitle("better"),
        `Reduce repeated work using a simpler structure before the full ${meta.pattern} optimization.`
      )
    );
  }
  approaches.push(
    stubApproach(
      meta,
      "optimal",
      levelTitle("optimal"),
      `Use ${meta.pattern} — the approach interviewers expect when you explain tradeoffs clearly.`
    )
  );

  return {
    slug: meta.slug,
    pattern: meta.pattern,
    analogy: `Think of ${meta.name} like a real-world matching puzzle — you scan items, remember what you have seen, and stop as soon as the rule is satisfied.`,
    intuition: `You are given input data and must return a specific answer. The hidden pattern is **${meta.pattern}**. Your job is not to memorize code — it is to explain why each approach exists.`,
    whyTricky: [
      "Edge cases are easy to skip when rushing to code.",
      "It is tempting to jump to the optimal trick without understanding brute force.",
      `The ${meta.pattern} pattern shows up in many other problems — learn the idea, not just this one answer.`,
    ],
    hiddenClues: [
      `Keywords in the statement often point to ${meta.pattern}.`,
      "Ask: can I avoid re-scanning the same data?",
      "Ask: do I need to remember something from earlier in the scan?",
    ],
    approaches,
    visualSummary: `Brute force → ${isEasy ? "" : "better → "}optimal (${meta.pattern}). Full line-by-line mentor content is being added — use the timed challenge below to practice independently first.`,
    fixTheCode: {
      brokenCode: `// Common bug pattern for ${meta.name}\nfor (int i = 0; i <= nums.length; i++) { // BUG: <= causes out of bounds\n    // ...\n}`,
      bugs: ["Loop uses `<=` instead of `<` — ArrayIndexOutOfBoundsException."],
      fixedCode: `for (int i = 0; i < nums.length; i++) {\n    // safe access to nums[i]\n}`,
      debugSteps: [
        "Reproduce with the smallest failing input.",
        "Print index and value inside the loop.",
        "Fix boundary first — most beginner bugs are off-by-one.",
      ],
    },
    timedMinutes: meta.timedMinutes,
    timedPrompt: `Solve **${meta.name}** on LeetCode without looking at notes. Explain your approach out loud before coding.`,
    masteryQuiz: [
      {
        category: "concept",
        question: `What pattern family does ${meta.name} belong to?`,
        options: [meta.pattern, "Binary Search only", "Union Find only", "Segment Tree"],
        answer: 0,
      },
      {
        category: "complexity",
        question: "Why does brute force often fail on large n?",
        options: ["Java types", "Growth rate — too many repeated operations", "Compiler", "Memory is always O(1)"],
        answer: 1,
      },
      {
        category: "debug",
        question: "First fix when you see ArrayIndexOutOfBounds?",
        options: ["Change algorithm", "Check loop boundaries", "Add recursion", "Sort the array"],
        answer: 1,
      },
    ],
    takeaways: [
      `Recognize the ${meta.pattern} pattern when you see similar clues.`,
      "Always articulate brute force before optimal in interviews.",
      "Trace one small example on paper before writing Java.",
    ],
    relatedPatterns: [meta.pattern, meta.categoryTitle],
    depth: "stub",
  };
}
