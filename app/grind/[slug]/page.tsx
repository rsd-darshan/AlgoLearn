import { notFound } from "next/navigation";
import { getAllGrindSlugs, getNeetCodeProblem } from "@/lib/neetcode150/catalog";
import { getGrindContent } from "@/lib/grind/get-content";
import { GrindProblemView } from "@/components/grind/grind-problem-view";

export async function generateStaticParams() {
  return getAllGrindSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const meta = getNeetCodeProblem(slug);
  if (!meta) return { title: "Problem not found" };
  return {
    title: `${meta.name} — NeetCode Grind`,
    description: `Guided walkthrough for ${meta.name}: brute force to optimal, debugging, and interview practice.`,
  };
}

export default async function GrindProblemPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const meta = getNeetCodeProblem(slug);
  const content = getGrindContent(slug);
  if (!meta || !content) notFound();

  return <GrindProblemView meta={meta} content={content} />;
}
