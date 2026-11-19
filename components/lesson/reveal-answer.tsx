"use client";

import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

/** Collapsible answer for MDX — no native <details>/<summary> (avoids hydration mismatches) */
export function RevealAnswer({
  title = "Answer",
  children,
}: {
  title?: string;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  return (
    <div className="my-3 rounded-lg border border-border/80 bg-muted/30 px-3 py-2">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between gap-2 text-left font-medium text-foreground"
      >
        <span>{title}</span>
        <ChevronDown
          className={cn("size-4 shrink-0 text-muted-foreground transition-transform", open && "rotate-180")}
          aria-hidden
        />
      </button>
      <div
        id={panelId}
        hidden={!open}
        className="mt-2 space-y-2 text-sm leading-relaxed text-muted-foreground"
      >
        {children}
      </div>
    </div>
  );
}
