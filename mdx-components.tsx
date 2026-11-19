import type { MDXComponents } from "mdx/types";
import { mdxElements } from "@/components/lesson/mdx-elements";

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return { ...mdxElements, ...components };
}
