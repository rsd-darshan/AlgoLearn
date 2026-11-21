"use client";

import { Terminal } from "lucide-react";

export function StdoutPanel({ text }: { text: string }) {
  if (!text) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-2 p-6 text-center text-muted-foreground">
        <Terminal className="size-7 opacity-40" aria-hidden />
        <p className="text-sm">No output yet.</p>
        <p className="text-xs">
          <code className="rounded bg-muted px-1 font-mono text-[11px]">
            System.out.println
          </code>{" "}
          calls will appear here.
        </p>
      </div>
    );
  }

  const lines = text.split("\n");

  return (
    <div className="font-mono text-sm">
      <div className="flex items-center gap-2 border-b bg-muted/40 px-3 py-1.5 text-xs">
        <Terminal className="size-3.5 text-muted-foreground" aria-hidden />
        <span className="text-muted-foreground">stdout</span>
        <span className="ml-auto text-[10px] text-muted-foreground">
          {lines.length} line{lines.length === 1 ? "" : "s"}
        </span>
      </div>
      <pre className="whitespace-pre-wrap p-3 leading-relaxed text-foreground">
        {lines.map((line, i) => (
          <div key={i} className="flex gap-3">
            <span className="w-6 shrink-0 select-none text-right text-[10px] text-muted-foreground">
              {i + 1}
            </span>
            <span className="flex-1">{line || " "}</span>
          </div>
        ))}
      </pre>
    </div>
  );
}
