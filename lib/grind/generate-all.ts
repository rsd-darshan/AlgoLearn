import type { NeetCodeProblem } from "./types";
import type {
  ApproachContent,
  ApproachLevel,
  GrindProblemContent,
  MasteryQuestion,
  SolveStep,
} from "./types";
import { getOptimalCode } from "./code-bank";
import { getPrereqs } from "./prereqs-map";

function approach(
  level: ApproachLevel,
  title: string,
  meta: NeetCodeProblem,
  code: string,
  time: string,
  space: string,
  dryRun: { label: string; lines: string[] }[],
  extra?: Partial<ApproachContent>
): ApproachContent {
  return {
    level,
    title,
    intuition: extra?.intuition ?? defaultIntuition(level, meta),
    whyBeginners: extra?.whyBeginners ?? defaultWhyBeginners(level, meta),
    theory: extra?.theory ?? defaultTheory(level, meta),
    logicSteps: extra?.logicSteps ?? defaultLogicSteps(level, meta),
    code,
    codeAnnotations: extra?.codeAnnotations ?? defaultAnnotations(level, meta),
    dryRun,
    timeComplexity: time,
    timeWhy: extra?.timeWhy ?? defaultTimeWhy(time, meta),
    spaceComplexity: space,
    spaceWhy: extra?.spaceWhy ?? defaultSpaceWhy(space, meta),
    weaknesses: extra?.weaknesses ?? defaultWeaknesses(level),
    mistakes: extra?.mistakes ?? defaultMistakes(level, meta),
    quiz: extra?.quiz ?? defaultQuiz(level, meta),
    pausePrompt: extra?.pausePrompt ?? defaultPause(level, meta),
    algorithmSteps: extra?.algorithmSteps,
    stepsToSolve: extra?.stepsToSolve,
    whenToUse: extra?.whenToUse,
  };
}

function defaultIntuition(level: ApproachLevel, meta: NeetCodeProblem): string {
  if (level === "brute")
    return `Check every reasonable possibility directly until ${meta.name} is answered. No extra data structures — easy to explain in an interview.`;
  if (level === "better")
    return `Reduce repeated work using a simpler structure (${meta.pattern}) before the fully polished version.`;
  return `Use ${meta.pattern} — the standard approach interviewers expect when you explain tradeoffs clearly.`;
}

function defaultWhyBeginners(level: ApproachLevel, meta: NeetCodeProblem): string {
  if (level === "brute")
    return "It mirrors how humans think first: try all options until something works.";
  if (level === "better")
    return "After brute force feels slow, you look for structure in the input — sort, count, or group.";
  return `Once you notice repeated scans, ${meta.pattern} removes redundant work.`;
}

function defaultTheory(level: ApproachLevel, meta: NeetCodeProblem): string {
  if (level === "brute") return `Translate the problem statement literally into nested loops or straight simulation for ${meta.name}.`;
  if (level === "better") return `Preprocess the input (sort, count, index) so the main question becomes one pass.`;
  return `Maintain the right invariant while scanning — ${meta.pattern} tells you what to remember.`;
}

function defaultLogicSteps(level: ApproachLevel, meta: NeetCodeProblem): string[] {
  if (level === "brute")
    return [
      "Restate what the answer must be.",
      "Try the smallest example on paper.",
      "Write loops that exhaust possibilities.",
      "Return as soon as the answer is found.",
    ];
  if (level === "better")
    return [
      "Handle edge cases (empty, size 1).",
      "Preprocess input if helpful.",
      "Single pass with clearer invariant.",
    ];
  return [
    "Initialize the helper structure (map, set, pointers, stack, etc.).",
    "Scan input once updating state.",
    "Return result when invariant proves answer.",
  ];
}

function defaultAnnotations(level: ApproachLevel, meta: NeetCodeProblem): { line: string; why: string }[] {
  return [
    { line: "Edge checks", why: `Empty or single-element inputs often decide ${meta.name} quickly.` },
    { line: "Main loop", why: "Each iteration should move toward the answer — no wasted rescans." },
  ];
}

function defaultTimeWhy(time: string, meta: NeetCodeProblem): string {
  if (time.includes("n²")) return `Nested work over ${meta.name} grows quadratically — fine for tiny n only.`;
  if (time.includes("log")) return "Dominant cost is sorting or halving search space each step.";
  if (time === "O(n)") return "One pass over input — each element handled constant average time.";
  return "Count loops and what grows with input size n.";
}

function defaultSpaceWhy(space: string, _meta: NeetCodeProblem): string {
  if (space === "O(1)") return "Only a fixed number of variables — no structure growing with n.";
  if (space === "O(n)") return "Helper array/map/stack may store up to n items.";
  return "Account for recursion stack or auxiliary containers.";
}

function defaultWeaknesses(level: ApproachLevel): string[] {
  if (level === "brute") return ["Too slow for large inputs", "Hard to defend in interviews at scale"];
  if (level === "better") return ["Still not minimal time in some cases", "Extra preprocessing step"];
  return ["More code to explain", "Extra memory in many cases"];
}

function defaultMistakes(level: ApproachLevel, meta: NeetCodeProblem): { bug: string; why: string }[] {
  const common = [
    { bug: "Off-by-one in loops", why: "Valid indices are 0 through length - 1." },
    { bug: "Wrong return on empty input", why: `Always trace ${meta.name} with n=0 or n=1.` },
  ];
  if (level === "optimal" && meta.pattern.includes("Hash"))
    common.push({ bug: "Wrong map key or put-before-get order", why: "Duplicates can pair with themselves if order is wrong." });
  return common;
}

function defaultQuiz(level: ApproachLevel, meta: NeetCodeProblem) {
  return {
    question:
      level === "brute"
        ? `Why is brute force risky for ${meta.name}?`
        : `Why does ${meta.pattern} help here?`,
    options: [
      "It uses less memory always",
      "It avoids repeated work as n grows",
      "It requires recursion",
      "It only works on sorted input",
    ],
    answer: 1,
    hint: "Think about how many times you re-scan data.",
  };
}

function defaultPause(level: ApproachLevel, meta: NeetCodeProblem): string | undefined {
  if (level === "optimal") return `Before reading code: predict the next state for a tiny example of ${meta.name}.`;
  return undefined;
}

function bruteCode(meta: NeetCodeProblem, optimal: string): string {
  const cat = meta.categoryId;
  if (cat === "arrays-hashing" || cat === "two-pointers")
    return `// Brute force sketch for ${meta.name}
for (int i = 0; i < n; i++) {
    for (int j = i + 1; j < n; j++) {
        // compare / combine elements at i and j
    }
}`;
  if (cat === "binary-search")
    return `// Linear scan brute for ${meta.name}
for (int i = 0; i < arr.length; i++) {
    if (/* condition */) return i;
}`;
  if (cat === "linked-list")
    return `// Walk nodes brute for ${meta.name}
ListNode cur = head;
while (cur != null) {
    // inspect cur
    cur = cur.next;
}`;
  if (cat === "trees" || cat === "graphs" || cat === "backtracking")
    return `// DFS/BFS exploration brute for ${meta.name}
// Visit nodes; track visited; recurse or queue`;
  if (cat.includes("dp"))
    return `// Recursive brute (overlapping subproblems) for ${meta.name}
// int f(int i) { return f(i-1) + ...; }`;
  return `// Brute force: simulate the problem literally for ${meta.name}
// Refer to optimal below after tracing small example`;
}

function defaultDryRun(meta: NeetCodeProblem, level: ApproachLevel): { label: string; lines: string[] }[] {
  return [
    { label: "Setup", lines: [`Problem: ${meta.name}`, `Pattern: ${meta.pattern}`, `Level: ${level}`] },
    { label: "Trace", lines: ["Use LeetCode example input", "Write variables each step", "Stop when answer found"] },
  ];
}

function defaultAnalogy(meta: NeetCodeProblem): string {
  const m: Record<string, string> = {
    "arrays-hashing": "Like organizing items into labeled bins — you look up or count instead of scanning everything repeatedly.",
    "two-pointers": "Like two fingers walking from both ends of a row of cards, narrowing where the answer must live.",
    "sliding-window": "Like a frame sliding along a street — only the houses inside the frame matter right now.",
    "stack": "Like a stack of plates — last placed is first removed (LIFO).",
    "binary-search": "Like guessing a number in a phone book by always opening the middle page.",
    "linked-list": "Like a treasure hunt where each clue points to the next location.",
    "trees": "Like a family tree — each person has children; walk down branches to find answers.",
    "graphs": "Like cities connected by roads — explore reachable places along edges.",
    "backtracking": "Like exploring a maze — try a path, undo, try another.",
    "dp-1d": "Like remembering answers to smaller versions so you never recompute them.",
    "dp-2d": "Like filling a spreadsheet where each cell depends on earlier cells.",
    "greedy": "Like making the best local choice now, hoping it leads to a global win.",
    "heap": "Like a priority line — most important person served next.",
  };
  return m[meta.categoryId] ?? `Think of ${meta.name} as a structured puzzle using ${meta.pattern}.`;
}

function defaultIntuitionProblem(meta: NeetCodeProblem): string {
  return `Solve **${meta.name}** (${meta.difficulty}). The core pattern is **${meta.pattern}**. Read what the output must be, identify repeated work, then evolve from brute force to the standard efficient approach.`;
}

function defaultFix(meta: NeetCodeProblem, optimal: string): GrindProblemContent["fixTheCode"] {
  return {
    brokenCode: `// Buggy version — find intentional errors
for (int i = 0; i <= nums.length; i++) { // boundary bug
    // logic for ${meta.name}
}`,
    bugs: ["Loop uses `<=` causing ArrayIndexOutOfBoundsException on last index."],
    fixedCode: optimal,
    debugSteps: [
      "Reproduce with smallest input.",
      "Print index and value inside loop.",
      "Fix boundary before optimizing algorithm.",
    ],
  };
}

function defaultInterviewerFocus(meta: NeetCodeProblem): string[] {
  const cat = meta.categoryId;
  const base = [
    `Can you identify that ${meta.pattern} is the right tool here?`,
    "Do you explain brute force before jumping to the optimal solution?",
    "Do you correctly state time and space complexity with justification?",
    "Do you handle edge cases (empty input, single element, duplicates)?",
  ];
  if (cat === "arrays-hashing") base.push("Do you choose Set vs Map correctly — existence check vs key-value lookup?");
  if (cat === "two-pointers") base.push("Do you correctly advance both pointers and handle the termination condition?");
  if (cat === "sliding-window") base.push("Do you properly shrink the window and maintain the window invariant?");
  if (cat === "binary-search") base.push("Do you use the correct boundary (< vs <=) and handle the exit condition?");
  if (cat === "trees") base.push("Do you handle null nodes correctly at every level of recursion?");
  if (cat === "graphs") base.push("Do you use a visited set to prevent infinite loops in cyclic graphs?");
  if (cat.includes("dp")) base.push("Can you identify the recurrence relation and base cases before coding?");
  if (cat === "backtracking") base.push("Do you properly undo state (backtrack) after each recursive call?");
  return base.slice(0, 4);
}

function defaultMisunderstandings(meta: NeetCodeProblem): string[] {
  const cat = meta.categoryId;
  const base: string[] = [
    "Jumping to code before fully understanding what the output must be.",
    "Forgetting that the brute force must still be correct — just slow.",
  ];
  if (cat === "arrays-hashing") base.push("Using a List instead of a Set/Map — loses the O(1) lookup advantage.");
  if (cat === "two-pointers") base.push("Moving both pointers at the same time in cases where only one should move.");
  if (cat === "sliding-window") base.push("Expanding the window when you should shrink it, breaking the invariant.");
  if (cat === "binary-search") base.push("Using `mid = (lo + hi) / 2` which overflows for large values — use `lo + (hi - lo) / 2`.");
  if (cat === "linked-list") base.push("Losing the reference to `next` before re-wiring pointers.");
  if (cat === "trees") base.push("Assuming a non-null node always has two children — null checks are mandatory.");
  if (cat === "graphs") base.push("Treating a directed graph as undirected (or vice versa) when building the adjacency list.");
  if (cat.includes("dp")) base.push("Trying to memoize without first writing the recursive brute force.");
  if (cat === "backtracking") base.push("Not making a deep copy of the current path when adding it to the result list.");
  return base.slice(0, 3);
}

function defaultEdgeCases(meta: NeetCodeProblem): string[] {
  const cat = meta.categoryId;
  const base = [
    "Empty input — what should be returned?",
    "Single-element input — does your algorithm handle n=1 without crashing?",
    "All elements identical — does this produce the correct answer?",
  ];
  if (cat === "arrays-hashing") base.push("Negative values — hashing handles them, but frequency arrays may not.");
  if (cat === "two-pointers") base.push("Array of length 2 — left and right pointers start adjacent.");
  if (cat === "linked-list") base.push("Single-node list and list with two nodes — common reversal edge cases.");
  if (cat === "trees") base.push("Tree with only a left spine (no right children) or only a right spine.");
  if (cat === "graphs") base.push("Disconnected graph — your traversal must handle multiple components.");
  if (cat === "binary-search") base.push("Target smaller than all elements or larger than all elements.");
  if (cat.includes("dp")) base.push("n=0 and n=1 must match the base cases you defined.");
  return base.slice(0, 4);
}

function defaultRealWorldAnalogy(meta: NeetCodeProblem): string {
  const m: Record<string, string> = {
    "arrays-hashing": `Like checking a guest list at a party — you don't scan the whole list every time; you look up the name in a hashtable in one step.`,
    "two-pointers": `Like two people starting at opposite ends of a hallway and walking toward each other — they meet in the middle without one person having to walk the whole hall twice.`,
    "sliding-window": `Like looking through a train window — only the scenery inside the window matters right now, and you slide it forward without going back.`,
    "stack": `Like a stack of plates — you only ever add to or remove from the top.`,
    "binary-search": `Like guessing a number by always opening the phone book to the middle page — you eliminate half the possibilities each time.`,
    "linked-list": `Like a scavenger hunt where each clue points to the next location — you must follow the chain from start to finish.`,
    "trees": `Like a company org chart — each manager has subordinates, and decisions ripple down the hierarchy.`,
    "heap": `Like a hospital triage system — the most critical patient is always treated next, regardless of arrival order.`,
    "graphs": `Like a city map — intersections are nodes, roads are edges, and you're finding paths or checking connectivity.`,
    "backtracking": `Like solving a maze by trying every path, and whenever you hit a dead end, backing up and trying a different turn.`,
    "dp-1d": `Like remembering the answer to a math problem you've already solved so you never recalculate it.`,
    "dp-2d": `Like filling out a spreadsheet where each cell depends on cells you've already calculated.`,
    "greedy": `Like picking the shortest checkout line at a supermarket — you always make the locally best choice without reconsidering.`,
    "intervals": `Like scheduling meetings in a calendar — you sort by start time and merge or select non-overlapping blocks.`,
    "bit-manipulation": `Like flipping light switches where XOR is 'different' and AND is 'both on' — operating on individual bits instead of whole numbers.`,
    "tries": `Like an autocomplete feature — you follow a shared prefix tree to quickly find all words starting with typed letters.`,
  };
  return m[meta.categoryId] ?? `${meta.name} is like solving a real-world puzzle using ${meta.pattern} — a pattern that recurs across many interview problems.`;
}

function defaultWhyBruteFirst(meta: NeetCodeProblem): string {
  return `Even experienced engineers start with brute force for ${meta.name}. It forces you to fully understand the problem constraints before optimizing. In an interview, stating "my brute force is O(n²) and here's why we can do better" demonstrates clearer thinking than jumping straight to ${meta.pattern}.`;
}

function defaultStepsToSolve(meta: NeetCodeProblem): SolveStep[] {
  const cat = meta.categoryId;
  if (cat === "arrays-hashing") return [
    { title: "Read the problem and identify what you need to track", lines: ["What must be remembered as you scan the array?"] },
    { title: "Choose your data structure", lines: ["HashSet → checking existence only", "HashMap → counting or mapping key to value"] },
    { title: "Initialise the structure before the loop" },
    { title: "Iterate once through the input array" },
    { title: "On each element, check your structure first", lines: ["If found → return the answer immediately"] },
    { title: "Otherwise, insert the element into the structure" },
    { title: "After the loop, return the result (if not already returned)" },
  ];
  if (cat === "two-pointers") return [
    { title: "Sort the array if needed (check the problem)" },
    { title: "Place left = 0 and right = n - 1" },
    { title: "Loop while left < right" },
    { title: "Compute the current value using both pointers" },
    { title: "If value matches target → record result, move both pointers" },
    { title: "If value too small → move left pointer right" },
    { title: "If value too large → move right pointer left" },
    { title: "Return result after loop exits" },
  ];
  if (cat === "sliding-window") return [
    { title: "Initialise left = 0, and any window state (sum, count, map)" },
    { title: "Expand the window by moving right forward each iteration" },
    { title: "Update window state with the new element at right" },
    { title: "While window violates the constraint, shrink from left", lines: ["Remove element at left from window state", "Advance left++"] },
    { title: "Record answer from valid window (size, length, etc.)" },
    { title: "Return best answer after right reaches the end" },
  ];
  if (cat === "stack") return [
    { title: "Initialise an empty Deque/Stack" },
    { title: "Iterate through each element" },
    { title: "Decide: does this element resolve something waiting in the stack?", lines: ["If yes → pop from stack and process the pair"] },
    { title: "Otherwise push the current element onto the stack" },
    { title: "After iteration, handle any remaining stack elements" },
    { title: "Return result" },
  ];
  if (cat === "binary-search") return [
    { title: "Set lo = 0, hi = n - 1 (or the answer range)" },
    { title: "Loop while lo <= hi (or lo < hi for boundary search)" },
    { title: "Compute mid = lo + (hi - lo) / 2" },
    { title: "Check the condition at mid" },
    { title: "If condition met → record mid, narrow to one side" },
    { title: "If target is smaller → hi = mid - 1" },
    { title: "If target is larger  → lo = mid + 1" },
    { title: "Return lo / hi / recorded answer after loop" },
  ];
  if (cat === "linked-list") return [
    { title: "Handle edge case: null or single-node list" },
    { title: "Declare pointer variables (prev, curr, next or slow, fast)" },
    { title: "Traverse the list, updating pointers each step" },
    { title: "Rewire .next pointers as required by the problem" },
    { title: "Return the new head (or answer node)" },
  ];
  if (cat === "trees") return [
    { title: "Handle base case: node == null → return base value" },
    { title: "Recurse on left subtree, store result" },
    { title: "Recurse on right subtree, store result" },
    { title: "Combine left result + current node + right result" },
    { title: "Return combined result to the caller" },
  ];
  if (cat === "graphs" || cat === "advanced-graphs") return [
    { title: "Build adjacency list from input (if not already given)" },
    { title: "Initialise a visited set / boolean array" },
    { title: "For each unvisited node, start BFS or DFS" },
    { title: "Inside BFS/DFS, mark node visited before enqueuing/recurring" },
    { title: "Process each neighbour, skip if already visited" },
    { title: "Collect or update the answer after each traversal" },
    { title: "Return final answer" },
  ];
  if (cat === "backtracking") return [
    { title: "Define the recursive function: backtrack(start, current)" },
    { title: "Base case: if current is a complete solution → add to result" },
    { title: "Iterate over choices starting from 'start'" },
    { title: "Choose: add element to current" },
    { title: "Recurse: call backtrack(next start, updated current)" },
    { title: "Unchoose: remove element from current (backtrack)" },
    { title: "Return result after the initial call" },
  ];
  if (cat === "dp-1d") return [
    { title: "Define dp[i] = answer for subproblem of size i" },
    { title: "Set base cases: dp[0] and dp[1] (or dp[0] only)" },
    { title: "Write the recurrence: dp[i] = f(dp[i-1], dp[i-2], ...)" },
    { title: "Fill dp table from left to right" },
    { title: "Return dp[n]" },
  ];
  if (cat === "dp-2d") return [
    { title: "Define dp[i][j] = answer for subproblem (i, j)" },
    { title: "Set base cases: first row and/or first column" },
    { title: "Write the recurrence using dp[i-1][j], dp[i][j-1], or dp[i-1][j-1]" },
    { title: "Fill dp table row by row, left to right" },
    { title: "Return dp[m][n] (bottom-right corner or required cell)" },
  ];
  if (cat === "heap") return [
    { title: "Initialise a PriorityQueue (min-heap by default in Java)" },
    { title: "For max-heap use: new PriorityQueue<>(Collections.reverseOrder())" },
    { title: "Insert elements with pq.offer()" },
    { title: "Keep heap size ≤ K by polling if it exceeds K" },
    { title: "Read result from pq.peek() or pq.poll()" },
  ];
  // Generic fallback
  return meta.pattern
    ? [
        { title: `Identify that this problem uses the ${meta.pattern} pattern` },
        { title: "Handle edge cases first (empty input, n = 1)" },
        { title: "Initialise any required data structures" },
        { title: "Perform the main traversal or computation" },
        { title: "Return the answer" },
      ]
    : [
        { title: "Understand what the output must be — write it in one sentence" },
        { title: "Handle base cases before the main logic" },
        { title: "Perform the main traversal or computation" },
        { title: "Return the answer" },
      ];
}

function defaultMastery(meta: NeetCodeProblem): MasteryQuestion[] {
  return [
    {
      category: "concept",
      question: `Primary pattern for ${meta.name}?`,
      options: [meta.pattern, "Only recursion", "Only sorting", "Segment tree only"],
      answer: 0,
    },
    {
      category: "complexity",
      question: "Why avoid brute force on large n?",
      options: ["Memory", "Growth rate too high", "Java slow", "Compiler"],
      answer: 1,
    },
    {
      category: "debug",
      question: "First check on index out of bounds?",
      options: ["Hash function", "Loop boundaries", "Class name", "Println"],
      answer: 1,
    },
    {
      category: "optimization",
      question: `What does ${meta.pattern} usually remove?`,
      options: ["Repeated scanning", "All memory use", "Need for loops", "Input"],
      answer: 0,
    },
  ];
}

export function generateGrindContent(meta: NeetCodeProblem): GrindProblemContent {
  const bank = getOptimalCode(meta.slug);
  const optimal = bank.optimal;
  const brute = bank.brute ?? bruteCode(meta, optimal);
  const approaches: ApproachContent[] = [
    approach("brute", "Brute Force", meta, brute, bank.bruteTime ?? "O(n²)", bank.bruteSpace ?? "O(1)", bank.bruteDry ?? defaultDryRun(meta, "brute"), bank.bruteExtra),
  ];
  if (meta.difficulty !== "Easy" && bank.better) {
    approaches.push(
      approach("better", "Better Approach", meta, bank.better, bank.betterTime ?? "O(n log n)", bank.betterSpace ?? "O(n)", bank.betterDry ?? defaultDryRun(meta, "better"), bank.betterExtra)
    );
  }
  // Merge optimalSteps into optimalExtra so the approach() fn can pick it up
  const optimalExtra = bank.optimalExtra
    ? { ...bank.optimalExtra, stepsToSolve: bank.optimalExtra.stepsToSolve ?? bank.optimalSteps ?? defaultStepsToSolve(meta) }
    : { stepsToSolve: bank.optimalSteps ?? defaultStepsToSolve(meta) };
  approaches.push(
    approach("optimal", "Optimal Approach", meta, optimal, bank.optimalTime ?? "O(n)", bank.optimalSpace ?? "O(n)", bank.optimalDry ?? defaultDryRun(meta, "optimal"), optimalExtra)
  );

  return {
    slug: meta.slug,
    pattern: bank.pattern ?? meta.pattern,
    depth: "full",
    analogy: bank.analogy ?? defaultAnalogy(meta),
    intuition: bank.intuition ?? defaultIntuitionProblem(meta),
    // Extended overview — falls back to smart defaults if not hand-authored
    constraints: bank.constraints,
    examples: bank.examples,
    interviewerFocus: bank.interviewerFocus ?? defaultInterviewerFocus(meta),
    commonMisunderstandings: bank.commonMisunderstandings ?? defaultMisunderstandings(meta),
    hiddenObservations: bank.hiddenObservations,
    edgeCases: bank.edgeCases ?? defaultEdgeCases(meta),
    realWorldAnalogy: bank.realWorldAnalogy ?? defaultRealWorldAnalogy(meta),
    whyBruteFirst: bank.whyBruteFirst ?? defaultWhyBruteFirst(meta),
    // Curriculum prerequisites — auto-generated from category + pattern
    prerequisites: bank.prerequisites ?? getPrereqs(meta.categoryId, bank.pattern ?? meta.pattern),
    relatedNeetcodeProblems: bank.relatedNeetcodeProblems,
    whyTricky: bank.whyTricky ?? [
      "Edge cases are easy to skip when rushing.",
      "Jumping to optimal code without brute force hurts interview communication.",
      `Pattern ${meta.pattern} appears in many other problems — learn the idea.`,
    ],
    hiddenClues: bank.hiddenClues ?? [
      `Keywords often hint at ${meta.pattern}.`,
      "Ask: can I avoid re-scanning the same data?",
      "Ask: what should I remember from earlier in the scan?",
    ],
    approaches,
    visualSummary:
      bank.visualSummary ??
      `Brute → ${meta.difficulty !== "Easy" ? "better → " : ""}optimal (${meta.pattern}). Explain tradeoffs clearly in interviews.`,
    fixTheCode: bank.fixTheCode ?? defaultFix(meta, optimal),
    timedMinutes: meta.timedMinutes,
    timedPrompt: bank.timedPrompt ?? `Solve **${meta.name}** in ${meta.timedMinutes} minutes on LeetCode. Talk through brute then optimal before coding.`,
    masteryQuiz: bank.masteryQuiz ?? defaultMastery(meta),
    takeaways: bank.takeaways ?? [
      `Recognize ${meta.pattern} when you see similar clues.`,
      "Always articulate brute force before optimal.",
      "Trace one small example on paper before writing Java.",
    ],
    relatedPatterns: bank.relatedPatterns ?? [meta.pattern, meta.categoryTitle],
  };
}
