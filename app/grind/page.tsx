import Link from "next/link";
import { neetcodeCategories, neetcode150Problems } from "@/lib/neetcode150/catalog";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { GrindStats } from "@/components/grind/grind-stats";
import { GrindIntroduction } from "@/components/grind/grind-introduction";
import { cn } from "@/lib/utils";

export const metadata = {
  title: "NeetCode 150 Grind",
  description:
    "Guided thinking system for all NeetCode 150 problems — brute force to optimal, dry runs, debugging, and interview practice.",
};

const diffStyle = {
  Easy:   "text-emerald-600 dark:text-emerald-400",
  Medium: "text-amber-600  dark:text-amber-400",
  Hard:   "text-rose-600   dark:text-rose-400",
} as const;

export default function GrindPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <div className="border-b pb-8">
        <p className="text-sm font-medium text-primary">Interview prep · Java</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight">NeetCode 150 Grind</h1>
        <p className="mt-3 max-w-2xl text-base leading-[1.7] text-muted-foreground">
          Not memorization. Real understanding. Pattern recognition. Interview confidence.
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          <Badge variant="secondary" className="text-sm px-3 py-1">{neetcode150Problems.length} problems</Badge>
          <Badge className="bg-primary/15 text-primary text-sm px-3 py-1">Full mentor walkthroughs</Badge>
          <Badge variant="outline" className="text-sm px-3 py-1">Brute → optimal · dry runs · edge cases · timed · quiz</Badge>
        </div>
        <GrindStats total={neetcode150Problems.length} className="mt-6" />
      </div>

      {/* Educational Philosophy Introduction */}
      <div className="mt-10">
        <GrindIntroduction />
      </div>

      <div className="mt-16 space-y-12 border-t pt-10">
        {neetcodeCategories.map((cat) => (
          <section key={cat.id} id={cat.id}>
            <h2 className="text-xl font-semibold">{cat.title}</h2>
            <p className="mt-1 text-base text-muted-foreground">{cat.problems.length} problems</p>
            <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {cat.problems.map((p) => (
                <Link key={p.slug} href={`/grind/${p.slug}`}>
                  <Card className="h-full transition-colors hover:border-primary/40 hover:bg-muted/30">
                    <CardHeader className="pb-2">
                      <CardTitle className="flex items-start justify-between gap-2 text-base">
                        <span>
                          <span className="font-mono text-sm text-muted-foreground">{p.n}. </span>
                          {p.name}
                        </span>
                        <Badge className="shrink-0 bg-primary/10 text-xs text-primary">Full</Badge>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="flex flex-wrap items-center gap-2 pt-0">
                      <span className={cn("text-sm font-semibold", diffStyle[p.difficulty])}>
                        {p.difficulty}
                      </span>
                      <span className="text-sm text-muted-foreground">{p.pattern}</span>
                      <span className="text-sm text-muted-foreground">· {p.timedMinutes} min</span>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
