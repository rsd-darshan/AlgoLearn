import { LearningPhase, AlgoBotState } from "../types";

export type StateTransition = {
  from: LearningPhase;
  to: LearningPhase;
  condition: (state: AlgoBotState) => boolean;
};

const transitions: StateTransition[] = [
  {
    from: "assess",
    to: "teach",
    condition: (state) => state.messages.length >= 3, // After initial assessment questions
  },
  {
    from: "teach",
    to: "practice",
    condition: (state) => state.messages.length >= 5, // After teaching phase
  },
  {
    from: "practice",
    to: "verify",
    condition: (state) => {
      const practiceMessages = state.messages.filter((m) => m.phase === "practice");
      return practiceMessages.length >= 2; // After 2 practice problems
    },
  },
  {
    from: "verify",
    to: "reflect",
    condition: (state) => {
      const verifyMessages = state.messages.filter((m) => m.phase === "verify");
      return verifyMessages.length >= 1;
    },
  },
  {
    from: "reflect",
    to: "assess",
    condition: (state) => {
      const reflectMessages = state.messages.filter((m) => m.phase === "reflect");
      return reflectMessages.length >= 1; // User responded to reflection
    },
  },
];

export function getNextPhase(currentState: AlgoBotState): LearningPhase {
  const applicableTransitions = transitions.filter((t) => t.from === currentState.currentPhase);

  for (const transition of applicableTransitions) {
    if (transition.condition(currentState)) {
      return transition.to;
    }
  }

  return currentState.currentPhase;
}

export function getPhasePrompt(
  phase: LearningPhase,
  concept: string,
  problemSlug?: string
): string {
  switch (phase) {
    case "assess":
      return `Give a quick 2-question quiz to gauge the user's current understanding of ${concept}. Keep questions specific and focused. Ask one question at a time.`;

    case "teach":
      return `Explain ${concept} in 3-4 clear sentences with a concrete Java example. Focus on intuition and real-world analogy first, then the technical details. Make it beginner-friendly but accurate.`;

    case "practice":
      return `Provide a small practice problem related to ${concept}. Make it applicable to ${problemSlug || "DSA problems"}. State just the problem and constraints, no solution. Ask the user to solve it.`;

    case "verify":
      return `The user has provided their solution. Check if it's correct. If it is, praise them explicitly and ask what they learned. If it's wrong, give a hint without spoiling the solution. Guide them to fix it.`;

    case "reflect":
      return `Summarize what we covered about ${concept}. Ask: (1) What was most confusing? (2) Do you want more practice on this? (3) Ready to move to a harder topic?`;

    default:
      return "";
  }
}

export function shouldMaskConcept(
  phase: LearningPhase,
  previousMastered: string[],
  currentFocus: string
): boolean {
  if (phase === "assess" || phase === "teach") {
    return false; // Always teach
  }

  if (previousMastered.includes(currentFocus)) {
    return true; // Already mastered, can practice harder
  }

  return false;
}

export interface PhaseConfig {
  emoji: string;
  label: string;
  description: string;
  icon: string;
}

export const phaseConfig: Record<LearningPhase, PhaseConfig> = {
  assess: {
    emoji: "📋",
    label: "Assess",
    description: "Quick quiz to gauge understanding",
    icon: "CheckCircle",
  },
  teach: {
    emoji: "📚",
    label: "Teach",
    description: "Explanation with examples",
    icon: "BookOpen",
  },
  practice: {
    emoji: "💪",
    label: "Practice",
    description: "Solve problems to reinforce",
    icon: "Code",
  },
  verify: {
    emoji: "✅",
    label: "Verify",
    description: "Check solution correctness",
    icon: "CheckCircle",
  },
  reflect: {
    emoji: "🤔",
    label: "Reflect",
    description: "Summarize and identify gaps",
    icon: "Brain",
  },
};
