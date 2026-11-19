import Link from "next/link";
import { curriculum } from "@/lib/curriculum";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const metadata = {
  title: "Curriculum",
};

export default function CurriculumPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <div className="flex flex-col gap-3 border-b pb-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-medium text-primary">AlgoLearn curriculum</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight">Curriculum</h1>
          <p className="mt-2 max-w-2xl text-base leading-[1.7] text-muted-foreground">
            Learn the fundamentals first, then move through patterns, data structures,
            graphs, dynamic programming, and advanced techniques.
          </p>
        </div>
        <Badge variant="secondary" className="w-fit text-sm px-3 py-1">
          {curriculum.length} chapters
        </Badge>
      </div>

      <div className="mt-10 space-y-12">
        {curriculum.map((chapter, ci) => (
          <section key={chapter.id} id={chapter.id}>
            <div className="mb-5 flex items-start gap-3">
              <span className="rounded-md bg-primary/10 px-2.5 py-1.5 font-mono text-sm font-semibold text-primary">
                {String(ci + 1).padStart(2, "0")}
              </span>
              <div>
                <h2 className="text-xl font-semibold">{chapter.title}</h2>
                <p className="mt-1 text-base text-muted-foreground">{chapter.description}</p>
              </div>
            </div>

            <div className="space-y-4">
              {chapter.sections.map((section) => (
                <Card key={section.id} className="overflow-hidden">
                  <CardHeader className="pb-3">
                    <CardTitle>{section.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="grid gap-2 sm:grid-cols-2">
                      {section.lessons.map((lesson) => (
                        <li key={lesson.slug}>
                          <Link
                            href={`/learn/${chapter.id}/${lesson.slug}`}
                            className="block rounded-md border border-transparent px-3 py-3 transition-colors hover:border-primary/30 hover:bg-muted/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                          >
                            <span className="flex items-center justify-between gap-2">
                              <span className="text-base font-medium">{lesson.title}</span>
                              <Badge variant="secondary" className="shrink-0 text-xs">Lesson</Badge>
                            </span>
                            <span className="mt-1 block text-sm leading-[1.6] text-muted-foreground">
                              {lesson.description}
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
