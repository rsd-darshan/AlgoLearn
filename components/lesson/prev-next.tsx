import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { FlatLesson } from "@/lib/curriculum";

export function PrevNextNav({
  prev,
  next,
}: {
  prev?: FlatLesson;
  next?: FlatLesson;
}) {
  return (
    <div className="mt-12 flex justify-between gap-4 border-t pt-8">
      {prev ? (
        <Link href={prev.path} className="group flex max-w-[45%] flex-col gap-1">
          <span className="flex items-center gap-1 text-sm text-muted-foreground">
            <ChevronLeft className="size-4" /> Previous
          </span>
          <span className="text-base font-medium group-hover:text-primary transition-colors">{prev.title}</span>
        </Link>
      ) : (
        <div />
      )}
      {next ? (
        <Link href={next.path} className="group flex max-w-[45%] flex-col items-end gap-1">
          <span className="flex items-center gap-1 text-sm text-muted-foreground">
            Next <ChevronRight className="size-4" />
          </span>
          <span className="text-base font-medium group-hover:text-primary transition-colors">{next.title}</span>
        </Link>
      ) : (
        <div />
      )}
    </div>
  );
}
