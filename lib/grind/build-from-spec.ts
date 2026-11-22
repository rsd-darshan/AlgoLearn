import type { NeetCodeProblem } from "./types";
import type {
  ApproachContent,
  ApproachLevel,
  GrindProblemContent,
  MasteryQuestion,
} from "./types";

export interface ApproachSpec {
  level: ApproachLevel;
  title: string;
  intuition: string;
  whyBeginners: string;
  theory: string;
  logicSteps: string[];
  code: string;
  codeAnnotations: { line: string; why: string }[];
  dryRun: { label: string; lines: string[] }[];
  timeComplexity: string;
  timeWhy: string;
  spaceComplexity: string;
  spaceWhy: string;
  weaknesses: string[];
  mistakes: { bug: string; why: string }[];
  quiz: { question: string; options: string[]; answer: number; hint?: string };
  pausePrompt?: string;
}

export interface ProblemSpec {
  slug: string;
  pattern: string;
  analogy: string;
  intuition: string;
  whyTricky: string[];
  hiddenClues: string[];
  approaches: ApproachSpec[];
  visualSummary: string;
  fixTheCode: {
    brokenCode: string;
    bugs: string[];
    fixedCode: string;
    debugSteps: string[];
  };
  timedPrompt?: string;
  masteryQuiz: MasteryQuestion[];
  takeaways: string[];
  relatedPatterns: string[];
}

function expandApproach(spec: ApproachSpec): ApproachContent {
  return { ...spec };
}

export function buildGrindContent(
  meta: NeetCodeProblem,
  spec: ProblemSpec
): GrindProblemContent {
  return {
    slug: spec.slug,
    pattern: spec.pattern,
    depth: "full",
    analogy: spec.analogy,
    intuition: spec.intuition,
    whyTricky: spec.whyTricky,
    hiddenClues: spec.hiddenClues,
    approaches: spec.approaches.map(expandApproach),
    visualSummary: spec.visualSummary,
    fixTheCode: spec.fixTheCode,
    timedMinutes: meta.timedMinutes,
    timedPrompt:
      spec.timedPrompt ??
      `Solve **${meta.name}** on LeetCode in ${meta.timedMinutes} minutes without notes. Explain brute force, then optimal, out loud.`,
    masteryQuiz: spec.masteryQuiz,
    takeaways: spec.takeaways,
    relatedPatterns: spec.relatedPatterns,
  };
}

export function specsToMap(
  specs: ProblemSpec[],
  metas: NeetCodeProblem[]
): Record<string, GrindProblemContent> {
  const metaBySlug = Object.fromEntries(metas.map((m) => [m.slug, m]));
  const out: Record<string, GrindProblemContent> = {};
  for (const spec of specs) {
    const meta = metaBySlug[spec.slug];
    if (meta) out[spec.slug] = buildGrindContent(meta, spec);
  }
  return out;
}
