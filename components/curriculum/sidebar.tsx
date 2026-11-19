"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { curriculum } from "@/lib/curriculum";

export function CurriculumSidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden h-full w-72 shrink-0 overflow-y-auto border-r bg-sidebar/70 lg:block">
      <nav className="space-y-6 p-4" aria-label="Curriculum">
        {curriculum.map((chapter) => (
          <div key={chapter.id}>
            <p className="mb-2 px-2 text-sm font-semibold text-foreground/60">
              {chapter.title}
            </p>
            <ul className="space-y-0.5">
              {chapter.sections.flatMap((s) =>
                s.lessons.map((lesson) => {
                  const href = `/learn/${chapter.id}/${lesson.slug}`;
                  const active = pathname === href;
                  return (
                    <li key={lesson.slug}>
                      <Link
                        href={href}
                        className={cn(
                          "block rounded-md px-3 py-2 text-[15px] leading-snug transition-colors",
                          active
                            ? "bg-primary text-primary-foreground font-medium"
                            : "text-muted-foreground hover:bg-muted hover:text-foreground"
                        )}
                      >
                        {lesson.title}
                      </Link>
                    </li>
                  );
                })
              )}
            </ul>
          </div>
        ))}
      </nav>
    </aside>
  );
}
