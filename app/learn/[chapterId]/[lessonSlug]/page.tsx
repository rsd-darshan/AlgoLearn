import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import { getLessonContent } from "@/lib/mdx";
import { getAdjacentLessons } from "@/lib/curriculum";
import { CurriculumSidebar } from "@/components/curriculum/sidebar";
import { LessonBreadcrumbs } from "@/components/lesson/breadcrumbs";
import { PrevNextNav } from "@/components/lesson/prev-next";
import { mdxElements } from "@/components/lesson/mdx-elements";

const components = mdxElements;

export const dynamicParams = true;

export async function generateStaticParams() {
  const { flattenCurriculum } = await import("@/lib/curriculum");
  return flattenCurriculum().map((l) => ({
    chapterId: l.chapterId,
    lessonSlug: l.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ chapterId: string; lessonSlug: string }>;
}) {
  const { chapterId, lessonSlug } = await params;
  const lesson = getLessonContent(chapterId, lessonSlug);
  if (!lesson) return { title: "Lesson not found" };
  return {
    title: lesson.meta.title,
    description: lesson.meta.description,
  };
}

export default async function LessonPage({
  params,
}: {
  params: Promise<{ chapterId: string; lessonSlug: string }>;
}) {
  const { chapterId, lessonSlug } = await params;
  const lesson = getLessonContent(chapterId, lessonSlug);
  if (!lesson) notFound();

  const { prev, next } = getAdjacentLessons(chapterId, lessonSlug);

  return (
    <div className="flex h-full overflow-hidden">
      <CurriculumSidebar />
      <article className="min-w-0 flex-1 overflow-y-auto px-4 py-6 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-3xl">
          <LessonBreadcrumbs
            chapterId={chapterId}
            chapterTitle={lesson.meta.chapterTitle}
            lessonTitle={lesson.meta.title}
          />
          <MDXRemote
            source={lesson.content}
            components={components}
            options={{
              mdxOptions: {
                remarkPlugins: [remarkGfm, remarkMath],
                rehypePlugins: [rehypeKatex],
              },
            }}
          />
          <PrevNextNav prev={prev} next={next} />
        </div>
      </article>
    </div>
  );
}
