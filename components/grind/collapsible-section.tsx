"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export function CollapsibleSection({
  title,
  defaultOpen = false,
  children,
  className,
}: {
  title: string;
  defaultOpen?: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className={cn("border-b border-border/50 last:border-0", className)}>
      <button
        type="button"
        onClick={() => setOpen(o => !o)}
        className="flex w-full items-center justify-between py-4 text-left text-base font-semibold text-foreground hover:text-primary transition-colors"
      >
        {title}
        <ChevronDown className={cn("size-5 text-muted-foreground transition-transform duration-200", open && "rotate-180")} />
      </button>
      {open && <div className="pb-5 text-base leading-[1.75] text-foreground/80">{children}</div>}
    </div>
  );
}
