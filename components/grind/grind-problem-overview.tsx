import { Lightbulb } from "lucide-react";
import type { GrindProblemContent } from "@/lib/grind/types";

function SectionLabel({ children }: { children: React.ReactNode }) {
  return <p className="mb-3 text-base font-semibold text-foreground">{children}</p>;
}

function BulletList({ items }: { items: string[] }) {
  if (!items?.length) return null;
  return (
    <ul className="list-disc space-y-2 pl-5">
      {items.map((item, i) => (
        <li key={i} className="text-base leading-[1.75] text-foreground/75">{item}</li>
      ))}
    </ul>
  );
}

function Examples({ examples }: { examples: GrindProblemContent["examples"] }) {
  if (!examples?.length) return null;
  return (
    <div className="space-y-4">
      {examples.map((ex, i) => (
        <div key={i} className="rounded-lg border border-border/60 bg-muted/30 p-4">
          <p className="mb-3 text-sm font-semibold text-muted-foreground">Example {i + 1}</p>
          <div className="rounded border border-border/50 bg-background/60 p-3 font-mono text-sm space-y-1.5">
            <div><span className="text-muted-foreground">Input:  </span><span className="text-foreground">{ex.input}</span></div>
            <div><span className="text-muted-foreground">Output: </span><span className="font-semibold text-primary">{ex.output}</span></div>
          </div>
          {ex.explanation && (
            <p className="mt-3 text-base leading-[1.75] text-muted-foreground">
              <span className="font-medium text-foreground">Explanation: </span>{ex.explanation}
            </p>
          )}
        </div>
      ))}
    </div>
  );
}

export function GrindProblemOverview({
  content,
  analogy,
  intuition,
}: {
  content: GrindProblemContent;
  analogy: string;
  intuition: string;
}) {
  return (
    <div className="space-y-8">
      {/* Analogy */}
      {content.realWorldAnalogy && (
        <div className="flex gap-3.5 rounded-lg border border-yellow-400/25 bg-yellow-50/50 dark:bg-yellow-500/5 p-4">
          <Lightbulb className="mt-1 size-5 shrink-0 text-yellow-500" />
          <p className="text-base leading-[1.75] text-foreground/80">
            <span className="font-semibold text-foreground">Think of it like this — </span>
            {content.realWorldAnalogy}
          </p>
        </div>
      )}

      {/* Intuition */}
      <div>
        <p className="text-base leading-[1.75] text-foreground/75">{analogy}</p>
        <p className="mt-2 text-base leading-[1.75] text-foreground/75">{intuition}</p>
      </div>

      {/* Why tricky */}
      {content.whyTricky?.length > 0 && (
        <div>
          <SectionLabel>Why this trips people up</SectionLabel>
          <BulletList items={content.whyTricky} />
        </div>
      )}

      {/* Examples */}
      {(content.examples?.length ?? 0) > 0 && (
        <div>
          <SectionLabel>Examples</SectionLabel>
          <Examples examples={content.examples} />
        </div>
      )}

      {/* Constraints */}
      {(content.constraints?.length ?? 0) > 0 && (
        <div>
          <SectionLabel>Constraints</SectionLabel>
          <ul className="list-disc space-y-1.5 pl-5">
            {content.constraints!.map((c, i) => (
              <li key={i} className="font-mono text-base text-foreground/70">{c}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Two-column info grid */}
      <div className="grid gap-7 sm:grid-cols-2">
        {(content.interviewerFocus?.length ?? 0) > 0 && (
          <div>
            <SectionLabel>What the interviewer tests</SectionLabel>
            <BulletList items={content.interviewerFocus ?? []} />
          </div>
        )}
        {(content.commonMisunderstandings?.length ?? 0) > 0 && (
          <div>
            <SectionLabel>Common misunderstandings</SectionLabel>
            <BulletList items={content.commonMisunderstandings ?? []} />
          </div>
        )}
        {(content.edgeCases?.length ?? 0) > 0 && (
          <div>
            <SectionLabel>Edge cases</SectionLabel>
            <BulletList items={content.edgeCases ?? []} />
          </div>
        )}
        {(content.hiddenObservations?.length ?? 0) > 0 && (
          <div>
            <SectionLabel>Hidden observations</SectionLabel>
            <BulletList items={content.hiddenObservations ?? []} />
          </div>
        )}
      </div>

      {/* Why brute first */}
      {content.whyBruteFirst && (
        <div>
          <SectionLabel>Why start with brute force</SectionLabel>
          <p className="text-base leading-[1.75] text-foreground/75">{content.whyBruteFirst}</p>
        </div>
      )}
    </div>
  );
}
