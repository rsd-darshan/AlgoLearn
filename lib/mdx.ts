import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { flattenCurriculum, getLessonByPath } from "./curriculum";
import { getLessonsContentDir } from "./content-path";

const CONTENT_DIR = getLessonsContentDir();

export interface LessonFrontmatter {
  title: string;
  description: string;
  chapter: string;
  slug: string;
}

export function getLessonContent(chapterId: string, lessonSlug: string) {
  const meta = getLessonByPath(chapterId, lessonSlug);
  if (!meta) return null;

  const filePath = path.join(CONTENT_DIR, meta.file);
  if (!fs.existsSync(filePath)) return null;

  const raw = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(raw);

  return {
    meta,
    frontmatter: data as LessonFrontmatter,
    content,
    filePath,
  };
}

export function getAllLessonParams() {
  return flattenCurriculum().map((l) => ({
    chapterId: l.chapterId,
    lessonSlug: l.slug,
  }));
}
