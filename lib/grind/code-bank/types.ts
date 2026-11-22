import type {
  ApproachContent,
  CurriculumPrereq,
  FixTheCodeChallenge,
  MasteryQuestion,
  ProblemExample,
  SolveStep,
} from "../types";

export interface CodeBankEntry {
  optimal: string;
  brute?: string;
  better?: string;
  pattern?: string;
  analogy?: string;
  intuition?: string;
  whyTricky?: string[];
  hiddenClues?: string[];
  bruteTime?: string;
  bruteSpace?: string;
  betterTime?: string;
  betterSpace?: string;
  optimalTime?: string;
  optimalSpace?: string;
  bruteDry?: { label: string; lines: string[] }[];
  betterDry?: { label: string; lines: string[] }[];
  optimalDry?: { label: string; lines: string[] }[];
  bruteExtra?: Partial<ApproachContent>;
  betterExtra?: Partial<ApproachContent>;
  optimalExtra?: Partial<ApproachContent>;
  /** Plain numbered "Steps to do" recipe for the optimal approach. */
  optimalSteps?: SolveStep[];
  visualSummary?: string;
  fixTheCode?: FixTheCodeChallenge;
  timedPrompt?: string;
  masteryQuiz?: MasteryQuestion[];
  takeaways?: string[];
  relatedPatterns?: string[];
  // Extended overview fields
  constraints?: string[];
  examples?: ProblemExample[];
  interviewerFocus?: string[];
  commonMisunderstandings?: string[];
  hiddenObservations?: string[];
  edgeCases?: string[];
  realWorldAnalogy?: string;
  whyBruteFirst?: string;
  // Curriculum integration
  prerequisites?: CurriculumPrereq[];
  relatedNeetcodeProblems?: string[];
}
