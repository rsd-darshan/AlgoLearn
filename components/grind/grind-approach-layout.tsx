"use client";

import { cn } from "@/lib/utils";

/** Left = reading focus · Right = sticky visual execution */
export function GrindApproachLayout({
  title,
  subtitle,
  badge,
  left,
  right,
  className,
  id,
}: {
  title: string;
  subtitle?: string;
  badge?: React.ReactNode;
  left: React.ReactNode;
  right: React.ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section
      id={id}
      className={cn("scroll-mt-20 border-b border-border/60 py-10 last:border-b-0", className)}
    >
      <header className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          {badge}
          <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">{title}</h2>
          {subtitle && (
            <p className="mt-1 text-base font-medium text-primary">{subtitle}</p>
          )}
        </div>
      </header>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(420px,48%)] lg:items-start">
        <div className="min-w-0 space-y-4">{left}</div>
        <aside className="min-w-0 lg:sticky lg:top-14 lg:max-h-[calc(100vh-3.5rem)] lg:overflow-y-auto">
          {right}
        </aside>
      </div>
    </section>
  );
}
