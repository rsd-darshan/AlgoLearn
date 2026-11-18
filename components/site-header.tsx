import Link from "next/link";
import { BookOpen, Code2, Sparkles, Target, Zap } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { cn } from "@/lib/utils";

const nav = [
  { href: "/curriculum", label: "Curriculum",   icon: BookOpen  },
  { href: "/grind",      label: "NC 150 Grind", icon: Target    },
  { href: "/playground", label: "Playground",   icon: Code2     },
  { href: "/focus",      label: "Focus Zone",   icon: Zap       },
] as const;

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2 text-base font-semibold tracking-tight">
          <Sparkles className="size-5 text-primary" aria-hidden />
          <span>AlgoLearn</span>
        </Link>

        <nav className="hidden items-center gap-0.5 sm:flex" aria-label="Main">
          {nav.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className={cn(buttonVariants({ variant: "ghost" }), "gap-2 text-sm font-medium")}
            >
              <Icon className="size-4" aria-hidden />
              {label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link href="/playground" className={cn(buttonVariants({ size: "sm" }), "sm:hidden")}>
            Playground
          </Link>
          <Link href="/curriculum" className={cn(buttonVariants(), "hidden sm:inline-flex")}>
            Start learning
          </Link>
        </div>
      </div>
    </header>
  );
}
