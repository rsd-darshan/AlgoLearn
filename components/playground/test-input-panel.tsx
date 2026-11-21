"use client";

import { useEffect, useRef } from "react";
import { FlaskConical } from "lucide-react";
import { cn } from "@/lib/utils";
import type { JavaParam } from "@/lib/java-parse";

interface Props {
  params: JavaParam[];
  values: Record<string, string>;
  onChange: (name: string, value: string) => void;
  disabled?: boolean;
  className?: string;
}

export function TestInputPanel({ params, values, onChange, disabled, className }: Props) {
  if (params.length === 0) return null;

  return (
    <div className={cn("flex flex-wrap items-center gap-x-3 gap-y-1.5 border-b bg-muted/30 px-3 py-2", className)}>
      <span className="flex shrink-0 items-center gap-1 text-xs font-medium text-muted-foreground">
        <FlaskConical className="size-3.5" aria-hidden />
        Test input
      </span>
      {params.map((p) => (
        <label key={p.name} className="flex items-center gap-1.5">
          <span className="shrink-0 font-mono text-xs text-foreground/70">
            {p.name}
            <span className="text-muted-foreground"> ({p.type})</span>
            {" ="}
          </span>
          <input
            type="text"
            value={values[p.name] ?? ""}
            onChange={(e) => onChange(p.name, e.target.value)}
            placeholder={p.placeholder}
            disabled={disabled}
            spellCheck={false}
            className={cn(
              "h-6 min-w-[80px] max-w-[220px] rounded border border-input bg-background px-2 font-mono text-xs",
              "focus:outline-none focus:ring-1 focus:ring-ring",
              "disabled:opacity-50"
            )}
          />
        </label>
      ))}
    </div>
  );
}
