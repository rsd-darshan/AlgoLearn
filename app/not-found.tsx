import Link from "next/link";
import { BookOpen } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[calc(100vh-3.5rem)] max-w-2xl flex-col items-center justify-center px-4 py-16 text-center">
      <BookOpen className="mb-4 size-10 text-primary" aria-hidden />
      <h1 className="text-3xl font-bold tracking-tight">Page not found</h1>
      <p className="mt-3 text-muted-foreground">
        This URL does not exist. Use the course map for lessons, or NC 150 Grind for
        interview problems.
      </p>
      <Link href="/curriculum" className={cn(buttonVariants(), "mt-6")}>
        View curriculum
      </Link>
    </div>
  );
}
