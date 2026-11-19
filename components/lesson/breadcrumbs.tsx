import Link from "next/link";
import { ChevronRight } from "lucide-react";

export function LessonBreadcrumbs({
  chapterTitle,
  lessonTitle,
  chapterId,
}: {
  chapterTitle: string;
  lessonTitle: string;
  chapterId: string;
}) {
  return (
    <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-1 text-sm text-muted-foreground">
      <Link href="/curriculum" className="hover:text-foreground">
        Curriculum
      </Link>
      <ChevronRight className="size-3" aria-hidden />
      <Link href={`/curriculum#${chapterId}`} className="hover:text-foreground">
        {chapterTitle}
      </Link>
      <ChevronRight className="size-3" aria-hidden />
      <span className="text-foreground">{lessonTitle}</span>
    </nav>
  );
}
