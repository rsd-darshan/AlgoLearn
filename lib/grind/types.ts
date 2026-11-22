export type Difficulty = "Easy" | "Medium" | "Hard";
export type ApproachLevel = "brute" | "better" | "optimal";
export type GrindStatus = "unsolved" | "solved" | "skipped" | "failed" | "retrying";

export interface DryRunStep {
  label: string;
  lines: string[];
}

/** A link back to a specific curriculum lesson the user should learn first. */
export interface CurriculumPrereq {
  title: string;       // "Hash Sets"
  chapterId: string;   // "05-hashing"
  lessonSlug: string;  // "hashset-fundamentals"
  why: string;         // one sentence: why this concept is needed for the problem
}

/** A worked example showing input → output with a human explanation. */
export interface ProblemExample {
  input: string;
  output: string;
  explanation: string;
}

/** One step in the interactive "build it from scratch" guide per approach. */
export interface AlgorithmStep {
  step: number;
  title: string;   // "Declare a HashSet to track seen values"
  why: string;     // "We need O(1) average-time lookup to check duplicates"
  code: string;    // "Set<Integer> seen = new HashSet<>();"
  hint?: string;   // Optional nudge shown before revealing code
}

/**
 * A plain numbered step in the "Steps to do" recipe for the optimal approach.
 * Rendered as a scannable numbered list — not collapsible, always visible.
 */
export interface SolveStep {
  title: string;    // "Initialise a HashSet<Integer>"
  lines?: string[]; // optional sub-lines shown in a mono block, e.g. ["Set<Integer> seen = new HashSet<>();"]
}

export interface ApproachContent {
  level: ApproachLevel;
  title: string;
  intuition: string;
  whyBeginners: string;
  theory: string;
  logicSteps: string[];
  /** Detailed guided steps for building the solution from scratch. */
  algorithmSteps?: AlgorithmStep[];
  /** Plain numbered recipe — always visible "Steps to do" list (optimal only). */
  stepsToSolve?: SolveStep[];
  code: string;
  codeAnnotations: { line: string; why: string }[];
  dryRun: DryRunStep[];
  timeComplexity: string;
  timeWhy: string;
  spaceComplexity: string;
  spaceWhy: string;
  weaknesses: string[];
  mistakes: { bug: string; why: string }[];
  quiz: { question: string; options: string[]; answer: number; hint?: string };
  pausePrompt?: string;
  /** Explains when this approach pattern applies beyond this problem. */
  whenToUse?: string;
  /** Slugs of related NeetCode problems that use the same approach. */
  relatedProblems?: string[];
}

export interface FixTheCodeChallenge {
  brokenCode: string;
  bugs: string[];
  fixedCode: string;
  debugSteps: string[];
}

export interface MasteryQuestion {
  question: string;
  options: string[];
  answer: number;
  hint?: string;
  category: string;
}

export interface GrindProblemContent {
  slug: string;
  pattern: string;
  /** Key data structures used: e.g. ["HashMap", "Frequency Count"] */
  dataStructures?: string[];
  analogy: string;
  intuition: string;

  // ── Extended Overview ──────────────────────────────────────────────────────
  /** E.g. "1 ≤ nums.length ≤ 10⁵" */
  constraints?: string[];
  /** Worked input/output examples with explanations. */
  examples?: ProblemExample[];
  /** What the interviewer actually wants to observe. */
  interviewerFocus?: string[];
  /** Things people misread or assume wrongly. */
  commonMisunderstandings?: string[];
  /** Non-obvious properties of the problem worth noticing before coding. */
  hiddenObservations?: string[];
  /** Inputs that break naive solutions. */
  edgeCases?: string[];
  /** Memorable real-world framing for the whole problem. */
  realWorldAnalogy?: string;
  /** Why you'd naturally start with brute force even if you know better approaches. */
  whyBruteFirst?: string;

  // ── Curriculum Integration ─────────────────────────────────────────────────
  /** Lessons the user should understand before tackling this problem. */
  prerequisites?: CurriculumPrereq[];

  whyTricky: string[];
  hiddenClues: string[];
  approaches: ApproachContent[];
  visualSummary: string;
  fixTheCode: FixTheCodeChallenge;
  timedMinutes: number;
  timedPrompt: string;
  masteryQuiz: MasteryQuestion[];
  takeaways: string[];
  relatedPatterns: string[];
  /** Slugs of related NeetCode problems for the bottom "Related Learning" section. */
  relatedNeetcodeProblems?: string[];
  /** full = mentor walkthrough; stub = structured template from catalog */
  depth: "full" | "stub";
}

export interface NeetCodeProblem {
  n: number;
  name: string;
  slug: string;
  difficulty: Difficulty;
  pattern: string;
  categoryId: string;
  categoryTitle: string;
  leetcodeUrl: string;
  timedMinutes: number;
}

export interface GrindProgressEntry {
  status: GrindStatus;
  attempts: number;
  bestTimeSec?: number;
  lastAttemptAt?: string;
}

export type GrindProgressMap = Record<string, GrindProgressEntry>;
