import { BookOpen, Brain, Eye, Lightbulb, Target, Trophy, AlertTriangle } from "lucide-react";

const icons = {
  objective: Target,
  intuition: Lightbulb,
  visual: Eye,
  mental: Brain,
  walkthrough: BookOpen,
  mistakes: AlertTriangle,
  challenge: Trophy,
  recap: BookOpen,
} as const;

type SectionKind = keyof typeof icons;

export function LessonObjective({ children }: { children: React.ReactNode }) {
  return <LessonSection kind="objective" title="Lesson objective">{children}</LessonSection>;
}

export function BeginnerIntuition({ children }: { children: React.ReactNode }) {
  return <LessonSection kind="intuition" title="Beginner intuition">{children}</LessonSection>;
}

export function VisualExplanation({ children }: { children: React.ReactNode }) {
  return <LessonSection kind="visual" title="Visual explanation">{children}</LessonSection>;
}

export function MentalModel({ children }: { children: React.ReactNode }) {
  return <LessonSection kind="mental" title="Mental model">{children}</LessonSection>;
}

export function MemoryVisualization({ children }: { children: React.ReactNode }) {
  return (
    <LessonSection kind="visual" title="Memory visualization">
      <div className="overflow-x-auto rounded-md border bg-muted/40 p-4 font-mono text-xs leading-relaxed whitespace-pre-wrap text-foreground/90">
        {children}
      </div>
    </LessonSection>
  );
}

export function StepWalkthrough({ children }: { children: React.ReactNode }) {
  return <LessonSection kind="walkthrough" title="Step-by-step walkthrough">{children}</LessonSection>;
}

export function CommonMistakes({ children }: { children: React.ReactNode }) {
  return <LessonSection kind="mistakes" title="Common beginner mistakes">{children}</LessonSection>;
}

export function MiniChallenge({ children }: { children: React.ReactNode }) {
  return <LessonSection kind="challenge" title="Mini challenge">{children}</LessonSection>;
}

export function LessonRecap({ children }: { children: React.ReactNode }) {
  return <LessonSection kind="recap" title="Lesson recap">{children}</LessonSection>;
}

function LessonSection({
  kind,
  title,
  children,
}: {
  kind: SectionKind;
  title: string;
  children: React.ReactNode;
}) {
  const Icon = icons[kind];
  return (
    <section className="my-8 scroll-mt-20">
      <div className="mb-3 flex items-center gap-2 border-b border-border/80 pb-2">
        <Icon className="size-5 text-primary" aria-hidden />
        <h2 className="!mt-0 !border-0 !pb-0 text-xl font-semibold tracking-tight">{title}</h2>
      </div>
      <div className="lesson-section-body space-y-3 text-base leading-[1.75] text-muted-foreground [&_strong]:text-foreground [&_h3]:mt-6 [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:text-foreground [&_li]:mt-1.5 [&_ol]:my-3 [&_ol]:ml-6 [&_ol]:list-decimal [&_ul]:my-3 [&_ul]:ml-6 [&_ul]:list-disc [&_div]:leading-[1.75]">
        {children}
      </div>
    </section>
  );
}

/** Numbered iteration trace for loop teaching */
export function IterationTrace({
  steps = [],
}: {
  steps?: { label: string; lines: string[] }[];
}) {
  const safeSteps = Array.isArray(steps) ? steps : [];
  return (
    <div className="my-4 space-y-3">
      {safeSteps.map((step) => (
        <div
          key={step.label}
          className="rounded-lg border border-border/80 bg-card/50 p-4 text-base"
        >
          <p className="font-semibold text-foreground">{step.label}</p>
          <ul className="mt-2 space-y-1.5 font-mono text-sm text-muted-foreground">
            {step.lines.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
