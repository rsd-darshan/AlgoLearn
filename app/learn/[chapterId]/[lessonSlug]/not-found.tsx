import Link from "next/link";
import { BookOpen } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function LessonNotFound() {
  return (
    <div className="mx-auto flex min-h-[calc(100vh-3.5rem)] max-w-2xl flex-col items-center justify-center px-4 py-16 text-center">
      <BookOpen className="mb-4 size-10 text-primary" aria-hidden />
      <h1 className="text-3xl font-bold tracking-tight">Lesson not found</h1>
      <p className="mt-3 text-muted-foreground">
        That chapter/lesson pair is not in the curriculum, or the MDX file is missing
        on disk. Open the course map and pick a listed lesson.
      </p>
      <p className="mt-2 text-sm text-muted-foreground">
        If every lesson fails locally, stop all dev servers, run{" "}
        <code className="rounded bg-muted px-1.5 py-0.5">npm run dev:clean</code>, then
        reload.
      </p>
      <Link href="/curriculum" className={cn(buttonVariants(), "mt-6")}>
        View curriculum
      </Link>
    </div>
  );
}
