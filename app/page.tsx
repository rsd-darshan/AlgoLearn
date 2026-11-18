import Link from "next/link";
import { ArrowRight, BookOpen, Code2, Layers, Zap } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { curriculum } from "@/lib/curriculum";

const features = [
  {
    icon: BookOpen,
    title: "Complete curriculum",
    description:
      "14 chapters from Big-O through graphs, DP, and advanced topics — every topic covered in Java.",
  },
  {
    icon: Code2,
    title: "Step-through playground",
    description:
      "Run real Java and scrub through execution: variables, call stack, heap, and stdout — NeetCode-style.",
  },
  {
    icon: Layers,
    title: "Authentic explanations",
    description:
      "Simple explanations first, then code, complexity tables, common mistakes, and practice problems.",
  },
  {
    icon: Zap,
    title: "Dry-run every algorithm",
    description:
      "Embedded visualizers in lessons so you never just read — you see the algorithm move.",
  },
];

export default function HomePage() {
  const lessonCount = curriculum.reduce(
    (n, ch) => n + ch.sections.reduce((s, sec) => s + sec.lessons.length, 0),
    0
  );

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden border-b bg-[linear-gradient(to_bottom,var(--muted),transparent_42%)]">
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-[size:42px_42px] opacity-30" />
        <div className="relative mx-auto max-w-5xl px-4 py-20 text-center sm:py-28">
          <p className="mb-4 text-sm font-medium text-primary">
            AlgoLearn · Data Structures & Algorithms in Java
          </p>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
            Learn algorithms in Java,
            <br />
            <span className="text-muted-foreground">see every step explained</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-[1.7] text-muted-foreground">
            A free course that explains each topic in plain language, then lets you run real
            Java and step through every line — variables, stack, heap, and output.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/curriculum" className={cn(buttonVariants({ size: "lg" }))}>
              Start learning
              <ArrowRight className="ml-2 size-4" />
            </Link>
            <Link href="/grind" className={cn(buttonVariants({ size: "lg", variant: "outline" }))}>
              NeetCode 150 Grind
            </Link>
            <Link href="/playground" className={cn(buttonVariants({ size: "lg", variant: "outline" }))}>
              Open playground
            </Link>
          </div>
          <p className="mt-6 text-base text-muted-foreground">
            {curriculum.length} chapters · {lessonCount} lessons
          </p>
        </div>
      </section>

      {/* Feature cards */}
      <section className="mx-auto max-w-5xl px-4 py-16">
        <div className="grid gap-6 sm:grid-cols-2">
          {features.map(({ icon: Icon, title, description }) => (
            <Card key={title}>
              <CardHeader>
                <Icon className="mb-2 size-8 text-primary" aria-hidden />
                <CardTitle>{title}</CardTitle>
                <CardDescription>{description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      {/* Curriculum overview */}
      <section className="border-t bg-muted/30 py-16">
        <div className="mx-auto max-w-5xl px-4">
          <h2 className="text-2xl font-bold">Curriculum overview</h2>
          <p className="mt-2 text-base text-muted-foreground">
            Structured path from foundations to advanced topics.
          </p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {curriculum.map((ch) => (
              <li key={ch.id}>
                <Link
                  href={`/learn/${ch.id}/${ch.sections[0].lessons[0].slug}`}
                  className="block rounded-lg border bg-card p-4 transition-colors hover:border-primary/50 hover:bg-muted/30"
                >
                  <span className="text-base font-medium">{ch.title}</span>
                  <p className="mt-1 text-sm leading-[1.6] text-muted-foreground line-clamp-2">
                    {ch.description}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
