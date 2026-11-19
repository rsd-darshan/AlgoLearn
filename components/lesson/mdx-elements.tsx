import React from "react";
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { Note } from "@/components/lesson/note";
import { Complexity } from "@/components/lesson/complexity";
import { Quiz } from "@/components/lesson/quiz";
import { Visualizer } from "@/components/lesson/visualizer";
import { Practice } from "@/components/lesson/practice";
import { Solution } from "@/components/lesson/solution";
import {
  BeginnerIntuition,
  CommonMistakes,
  IterationTrace,
  LessonObjective,
  LessonRecap,
  MemoryVisualization,
  MentalModel,
  MiniChallenge,
  StepWalkthrough,
  VisualExplanation,
} from "@/components/lesson/lesson-blocks";
import { RevealAnswer } from "@/components/lesson/reveal-answer";

type Align = "left" | "right" | "center" | undefined;

/** Decide whether a java fenced block is worth showing as an interactive visualizer.
 *  Rejects single-line snippets and pure declarations; accepts methods, classes, and
 *  any block with a loop or conditional spanning ≥ 3 non-blank lines. */
function isWorthVisualizing(code: string): boolean {
  const lines = code.trim().split("\n").filter((l) => l.trim().length > 0);
  if (lines.length < 3) return false;
  // Full method or class definition
  if (/(?:public|private|protected|[\w\[\]<>]+)\s+\w+\s*\([^)]*\)\s*\{/.test(code)) return true;
  // Block with a loop or conditional (worth tracing even without a wrapper)
  if (/\b(for|while|if)\b/.test(code) && /\{/.test(code)) return true;
  return false;
}

const proseClass =
  "text-base leading-[1.75] text-muted-foreground [&:not(:first-child)]:mt-4";

/** MDX must not emit <p> around block/interactive nodes — use div for all prose paragraphs */
function ProseBlock({ children }: { children: ReactNode }) {
  return <div className={proseClass}>{children}</div>;
}

function alignClass(align: Align) {
  if (align === "right") return "text-right";
  if (align === "center") return "text-center";
  return "text-left";
}

export const mdxElements = {
  h1: ({ children }: ComponentProps<"h1">) => (
    <h1 className="mt-2 scroll-m-20 text-3xl font-bold tracking-tight">
      {children}
    </h1>
  ),
  h2: ({ children }: ComponentProps<"h2">) => (
    <h2 className="mt-10 scroll-m-20 border-b pb-2 text-2xl font-semibold tracking-tight first:mt-0">
      {children}
    </h2>
  ),
  h3: ({ children }: ComponentProps<"h3">) => (
    <h3 className="mt-8 scroll-m-20 text-xl font-semibold tracking-tight">
      {children}
    </h3>
  ),
  // Never render <p> — MDX often nests block nodes inside paragraphs (hydration error)
  p: ({ children }: ComponentProps<"p">) => <ProseBlock>{children}</ProseBlock>,
  // Never emit native <summary>/<details> — browsers/extensions cause hydration drift
  summary: ({ children }: ComponentProps<"summary">) => (
    <span className="mb-1 block font-medium text-foreground">{children}</span>
  ),
  details: ({ children }: ComponentProps<"details">) => (
    <div className="my-3 rounded-lg border border-border/80 bg-muted/30 px-3 py-2">
      {children}
    </div>
  ),
  ul: ({ children }: ComponentProps<"ul">) => (
    <ul className="my-4 ml-6 list-disc space-y-1.5 text-base text-muted-foreground">{children}</ul>
  ),
  ol: ({ children }: ComponentProps<"ol">) => (
    <ol className="my-4 ml-6 list-decimal space-y-1.5 text-base text-muted-foreground">{children}</ol>
  ),
  li: ({ children }: ComponentProps<"li">) => <li className="leading-[1.75]">{children}</li>,
  blockquote: ({ children }: ComponentProps<"blockquote">) => (
    <blockquote className="my-4 border-l-2 border-primary/50 pl-4 italic text-muted-foreground">
      {children}
    </blockquote>
  ),
  hr: () => <hr className="my-8 border-border" />,

  table: ({ children }: ComponentProps<"table">) => (
    <div className="my-6 overflow-x-auto rounded-lg border border-border bg-card shadow-sm">
      <table className="w-full border-collapse text-base">{children}</table>
    </div>
  ),
  thead: ({ children }: ComponentProps<"thead">) => (
    <thead className="border-b bg-muted/60">{children}</thead>
  ),
  tbody: ({ children }: ComponentProps<"tbody">) => (
    <tbody className="divide-y divide-border/60 [&_tr:nth-child(even)]:bg-muted/20">
      {children}
    </tbody>
  ),
  tr: ({ children }: ComponentProps<"tr">) => (
    <tr className="transition-colors hover:bg-muted/40">{children}</tr>
  ),
  th: ({ children, align }: ComponentProps<"th"> & { align?: Align }) => (
    <th
      scope="col"
      className={`px-4 py-3 text-sm font-semibold text-muted-foreground ${alignClass(align)}`}
    >
      {children}
    </th>
  ),
  td: ({ children, align }: ComponentProps<"td"> & { align?: Align }) => (
    <td className={`px-4 py-3 align-top text-base text-foreground/85 ${alignClass(align)}`}>
      {children}
    </td>
  ),

  code: ({ children, className }: ComponentProps<"code">) => {
    const isBlock = className?.includes("language-");
    if (isBlock) {
      return (
        <code className={`${className} font-mono text-sm`}>{children}</code>
      );
    }
    return (
      <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[0.85em] text-foreground">
        {children}
      </code>
    );
  },
  pre: ({ children }: ComponentProps<"pre">) => {
    if (React.isValidElement(children)) {
      const child = children as React.ReactElement<{ className?: string; children?: unknown }>;
      if (
        child.props.className?.includes("language-java") &&
        typeof child.props.children === "string"
      ) {
        const code = child.props.children.replace(/\n$/, "");
        if (isWorthVisualizing(code)) {
          return <Visualizer initial={code} />;
        }
      }
    }
    return (
      <pre className="my-4 overflow-x-auto rounded-lg border bg-muted/50 p-4 font-mono text-sm leading-relaxed">
        {children}
      </pre>
    );
  },
  a: ({ href, children }: ComponentProps<"a">) => {
    const isExternal = href?.startsWith("http");
    const className = "font-medium text-primary underline-offset-4 hover:underline";
    if (isExternal) {
      return (
        <a href={href} target="_blank" rel="noreferrer" className={className}>
          {children}
        </a>
      );
    }
    return (
      <Link href={href ?? "#"} className={className}>
        {children}
      </Link>
    );
  },

  Note,
  Complexity,
  Quiz,
  Visualizer,
  Practice,
  Solution,
  LessonObjective,
  BeginnerIntuition,
  VisualExplanation,
  MentalModel,
  MemoryVisualization,
  StepWalkthrough,
  CommonMistakes,
  MiniChallenge,
  LessonRecap,
  IterationTrace,
  RevealAnswer,
};
