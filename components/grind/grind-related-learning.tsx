import Link from "next/link";
import { BookOpen, Code2, ArrowRight, TrendingUp } from "lucide-react";
import { flattenCurriculum } from "@/lib/curriculum";
import { neetcode150Problems } from "@/lib/neetcode150/catalog";
import type { GrindProblemContent } from "@/lib/grind/types";

export function GrindRelatedLearning({
  content,
  currentSlug,
}: {
  content: GrindProblemContent;
  currentSlug: string;
}) {
  const allLessons = flattenCurriculum();

  // Collect curriculum lessons matching relatedPatterns by scanning lesson titles/descriptions
  const patternKeywords = [
    ...(content.relatedPatterns ?? []),
    content.pattern,
  ].map((p) => p.toLowerCase());

  const relatedLessons = allLessons
    .filter((l) => {
      if (l.slug === "solutions") return false;
      const text = (l.title + " " + l.description).toLowerCase();
      return patternKeywords.some((kw) => text.includes(kw));
    })
    .slice(0, 4);

  // Related NeetCode problems
  const relatedProblems = (content.relatedNeetcodeProblems ?? [])
    .map((slug) => neetcode150Problems.find((p) => p.slug === slug))
    .filter(Boolean)
    .slice(0, 6);

  if (relatedLessons.length === 0 && relatedProblems.length === 0) return null;

  return (
    <section className="py-10" id="related">
      <h2 className="mb-6 text-lg font-semibold">Related Learning</h2>

      <div className="grid gap-8 lg:grid-cols-2">
        {/* Curriculum lessons */}
        {relatedLessons.length > 0 && (
          <div>
            <div className="mb-3 flex items-center gap-2">
              <BookOpen className="size-4 text-muted-foreground" />
              <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                Curriculum lessons
              </h3>
            </div>
            <ul className="space-y-2">
              {relatedLessons.map((lesson) => (
                <li key={lesson.path}>
                  <Link
                    href={lesson.path}
                    className="group flex items-center justify-between rounded-lg border border-border bg-card/50 px-4 py-3 text-sm transition-all hover:border-primary/30 hover:bg-primary/5"
                  >
                    <div>
                      <p className="font-medium text-foreground group-hover:text-primary transition-colors">
                        {lesson.title}
                      </p>
                      <p className="mt-0.5 text-xs text-muted-foreground">{lesson.chapterTitle}</p>
                    </div>
                    <ArrowRight className="size-4 shrink-0 text-muted-foreground/50 transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Related NeetCode problems */}
        {relatedProblems.length > 0 && (
          <div>
            <div className="mb-3 flex items-center gap-2">
              <Code2 className="size-4 text-muted-foreground" />
              <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                Related problems
              </h3>
            </div>
            <ul className="space-y-2">
              {relatedProblems.map((p) => {
                if (!p) return null;
                const diffColor =
                  p.difficulty === "Easy"
                    ? "bg-emerald-500/10 text-emerald-600"
                    : p.difficulty === "Medium"
                      ? "bg-amber-500/10 text-amber-600"
                      : "bg-rose-500/10 text-rose-600";
                return (
                  <li key={p.slug}>
                    <Link
                      href={`/grind/${p.slug}`}
                      className="group flex items-center justify-between rounded-lg border border-border bg-card/50 px-4 py-3 text-sm transition-all hover:border-primary/30 hover:bg-primary/5"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className={`rounded px-1.5 py-0.5 text-[10px] font-semibold ${diffColor}`}>
                          {p.difficulty}
                        </span>
                        <span className="font-medium text-foreground group-hover:text-primary transition-colors">
                          {p.name}
                        </span>
                      </div>
                      <ArrowRight className="size-4 shrink-0 text-muted-foreground/50 transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </div>

      {/* Pattern roadmap strip */}
      {content.relatedPatterns && content.relatedPatterns.length > 0 && (
        <div className="mt-6 rounded-xl border border-border bg-muted/20 p-4">
          <div className="mb-2 flex items-center gap-2">
            <TrendingUp className="size-4 text-muted-foreground" />
            <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Pattern roadmap
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {content.relatedPatterns.map((pattern) => (
              <span
                key={pattern}
                className="rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-muted-foreground"
              >
                {pattern}
              </span>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
