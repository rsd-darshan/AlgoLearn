import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  turbopack: {
    root: path.join(__dirname),
  },
  transpilePackages: ["monaco-editor"],
  outputFileTracingIncludes: {
    "/learn/[chapterId]/[lessonSlug]": ["./content/lessons/**/*"],
  },
};

export default nextConfig;
