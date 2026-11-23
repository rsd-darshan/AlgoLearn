import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { CurriculumPrereq } from "@/lib/grind/types";

export function GrindPrerequisites({ prerequisites }: { prerequisites: CurriculumPrereq[] }) {
  if (!prerequisites?.length) return null;

  return (
    <div>
      <p className="mb-1 text-base font-semibold text-foreground">Learn these first</p>
      <p className="mb-5 text-base text-muted-foreground">
        Make sure you understand these topics before attempting this problem.
      </p>
      <div className="grid gap-3 sm:grid-cols-2">
        {prerequisites.map(prereq => (
          <Link
            key={prereq.lessonSlug}
            href={`/learn/${prereq.chapterId}/${prereq.lessonSlug}`}
            className="group flex items-start justify-between gap-3 rounded-lg border border-border/60 bg-card/40 p-4 hover:border-primary/50 hover:bg-muted/30 transition-colors"
          >
            <div className="min-w-0">
              <p className="text-base font-medium text-foreground group-hover:text-primary transition-colors">
                {prereq.title}
              </p>
              <p className="mt-1 text-sm leading-[1.6] text-muted-foreground line-clamp-2">{prereq.why}</p>
            </div>
            <ArrowUpRight className="mt-0.5 size-4 shrink-0 text-muted-foreground/40 group-hover:text-primary transition-colors" />
          </Link>
        ))}
      </div>
    </div>
  );
}
