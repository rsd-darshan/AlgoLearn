import { ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";

type Difficulty = "Easy" | "Medium" | "Hard";

interface Problem {
  n: number;
  name: string;
  slug?: string;
  url?: string;
  difficulty: Difficulty;
  list?: string;
  note?: string;
}

const difficultyStyles: Record<Difficulty, string> = {
  Easy: "bg-emerald-500/10 text-emerald-600 ring-emerald-500/20 dark:text-emerald-400",
  Medium: "bg-amber-500/10 text-amber-600 ring-amber-500/20 dark:text-amber-400",
  Hard: "bg-rose-500/10 text-rose-600 ring-rose-500/20 dark:text-rose-400",
};

function problemUrl(p: Problem): string {
  if (p.url) return p.url;
  if (p.slug) return `https://leetcode.com/problems/${p.slug}/`;
  return "#";
}

export function Practice({
  problems = [],
  title = "Practice (NeetCode)",
}: {
  problems?: Problem[];
  title?: string;
}) {
  if (problems.length === 0) return null;
  return (
    <figure className="my-6 overflow-hidden rounded-lg border border-border bg-card shadow-sm">
      <figcaption className="border-b bg-muted/60 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        {title}
      </figcaption>
      <ol className="divide-y divide-border/60">
        {problems.map((p) => (
          <li
            key={`${p.n}-${p.name}`}
            className="flex items-start gap-3 px-4 py-2.5 transition-colors hover:bg-muted/30"
          >
            <span className="mt-0.5 w-6 shrink-0 font-mono text-xs text-muted-foreground">
              {p.n}.
            </span>
            <div className="min-w-0 flex-1">
              <a
                href={problemUrl(p)}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-1.5 font-medium text-primary underline-offset-4 hover:underline"
              >
                {p.name}
                <ExternalLink
                  className="size-3 opacity-60 group-hover:opacity-100"
                  aria-hidden
                />
              </a>
              {p.note && (
                <p className="mt-0.5 text-xs text-muted-foreground">{p.note}</p>
              )}
            </div>
            <div className="flex shrink-0 items-center gap-1.5">
              <span
                className={cn(
                  "rounded-md px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ring-1 ring-inset",
                  difficultyStyles[p.difficulty]
                )}
              >
                {p.difficulty}
              </span>
              {p.list && (
                <span className="rounded-md bg-muted px-2 py-0.5 text-[10px] font-medium text-muted-foreground">
                  {p.list}
                </span>
              )}
            </div>
          </li>
        ))}
      </ol>
    </figure>
  );
}
