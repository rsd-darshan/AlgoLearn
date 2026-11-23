import type { SolveStep } from "@/lib/grind/types";

export function StepsToSolve({ steps }: { steps: SolveStep[] }) {
  if (!steps?.length) return null;

  return (
    <div>
      <p className="mb-4 text-base font-semibold text-foreground">Steps to solve</p>
      <ol className="space-y-4">
        {steps.map((step, i) => (
          <li key={i} className="flex gap-4">
            {/* number bubble */}
            <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
              {i + 1}
            </span>

            <div className="min-w-0 flex-1 pt-0.5">
              {/* step title */}
              <p className="text-base leading-snug text-foreground">{step.title}</p>

              {/* optional sub-lines in a mono block */}
              {step.lines && step.lines.length > 0 && (
                <div className="mt-2 rounded-md border border-border/60 bg-muted/40 px-3 py-2 font-mono text-sm leading-[1.65]">
                  {step.lines.map((line, j) => (
                    <div
                      key={j}
                      className={
                        line.startsWith("//")
                          ? "text-muted-foreground/60"
                          : "text-foreground/85"
                      }
                    >
                      {line}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
