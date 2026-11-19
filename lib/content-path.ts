import fs from "fs";
import path from "path";

/** Resolve `content/lessons` from the project root (works in dev, build, and Vercel). */
export function getLessonsContentDir(): string {
  const cwd = process.cwd();
  const fromCwd = path.join(cwd, "content", "lessons");
  if (fs.existsSync(fromCwd)) return fromCwd;

  // Fallback when cwd differs (some tooling / monorepo layouts)
  const fromConfig = path.join(__dirname, "..", "content", "lessons");
  if (fs.existsSync(fromConfig)) return fromConfig;

  return fromCwd;
}
