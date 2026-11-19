import { ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

type Difficulty = "Easy" | "Medium" | "Hard";

const difficultyStyles: Record<Difficulty, string> = {
  Easy: "bg-emerald-500/10 text-emerald-600 ring-emerald-500/20 dark:text-emerald-400",
  Medium: "bg-amber-500/10 text-amber-600 ring-amber-500/20 dark:text-amber-400",
  Hard: "bg-rose-500/10 text-rose-600 ring-rose-500/20 dark:text-rose-400",
};

export function Solution({
  n,
  name,
  slug,
  url,
  difficulty,
  time,
  space,
  list,
  idea,
  children,
}: {
  n: number;
  name: string;
  slug?: string;
  url?: string;
  difficulty: Difficulty;
  time: string;
  space: string;
  list?: string;
  idea?: string;
  children?: ReactNode;
}) {
  const href = url ?? (slug ? `https://leetcode.com/problems/${slug}/` : "#");
  return (
    <section
      id={`p-${n}-${slug ?? name.toLowerCase().replace(/\s+/g, "-")}`}
      className="my-6 scroll-mt-20 overflow-hidden rounded-lg border border-border bg-card shadow-sm"
    >
      <header className="flex flex-wrap items-center gap-2 border-b bg-muted/40 px-4 py-3">
        <span className="rounded-md bg-primary/10 px-2 py-0.5 font-mono text-xs font-semibold text-primary">
          #{n}
        </span>
        <a
          href={href}
          target="_blank"
          rel="noreferrer"
          className="group inline-flex items-center gap-1.5 text-base font-semibold underline-offset-4 hover:underline"
        >
          {name}
          <ExternalLink
            className="size-3.5 opacity-60 group-hover:opacity-100"
            aria-hidden
          />
        </a>
        <span
          className={cn(
            "rounded-md px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ring-1 ring-inset",
            difficultyStyles[difficulty]
          )}
        >
          {difficulty}
        </span>
        {list && (
          <span className="rounded-md bg-muted px-2 py-0.5 text-[10px] font-medium text-muted-foreground">
            {list}
          </span>
        )}
        <span className="ml-auto inline-flex items-center gap-2 font-mono text-xs text-muted-foreground">
          <span className="rounded-md bg-emerald-500/10 px-2 py-0.5 text-emerald-600 ring-1 ring-inset ring-emerald-500/20 dark:text-emerald-400">
            time {time}
          </span>
          <span className="rounded-md bg-sky-500/10 px-2 py-0.5 text-sky-600 ring-1 ring-inset ring-sky-500/20 dark:text-sky-400">
            space {space}
          </span>
        </span>
      </header>
      {idea && (
        <p className="border-b bg-muted/20 px-4 py-2 text-sm text-muted-foreground">
          <span className="font-semibold text-foreground">Idea: </span>
          {idea}
        </p>
      )}
      <div className="solution-body px-4 pb-2 pt-3">{children}</div>
    </section>
  );
}
