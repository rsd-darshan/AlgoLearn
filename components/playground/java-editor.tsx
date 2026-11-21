"use client";

import Editor from "@monaco-editor/react";
import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Loader2 } from "lucide-react";
import { ensureMonacoConfigured } from "@/lib/monaco-setup";

export function JavaEditor({
  value,
  onChange,
  height = "100%",
  readOnly = false,
}: {
  value: string;
  onChange?: (v: string) => void;
  height?: string | number;
  readOnly?: boolean;
}) {
  const { resolvedTheme } = useTheme();
  const [ready, setReady] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    ensureMonacoConfigured()
      .then(() => {
        if (!cancelled) setReady(true);
      })
      .catch((e) => {
        if (!cancelled) {
          setError(e instanceof Error ? e.message : "Failed to load editor");
        }
      });
    return () => {
      cancelled = true;
    };
  }, []);

  if (error) {
    return (
      <div className="flex h-full min-h-[12rem] flex-col gap-2 p-3">
        <p className="text-sm text-destructive">{error}</p>
        <textarea
          className="min-h-0 flex-1 resize-none rounded-md border bg-muted/30 p-3 font-mono text-xs"
          value={value}
          onChange={(e) => onChange?.(e.target.value)}
          readOnly={readOnly}
          spellCheck={false}
        />
      </div>
    );
  }

  if (!ready) {
    return (
      <div className="flex h-full min-h-[12rem] items-center justify-center gap-2 text-sm text-muted-foreground">
        <Loader2 className="size-4 animate-spin" aria-hidden />
        Loading editor…
      </div>
    );
  }

  return (
    <Editor
      height={height}
      language="java"
      theme={resolvedTheme === "light" ? "vs" : "vs-dark"}
      value={value}
      onChange={(v) => onChange?.(v ?? "")}
      options={{
        readOnly,
        minimap: { enabled: false },
        fontSize: 13,
        lineNumbers: "on",
        scrollBeyondLastLine: false,
        automaticLayout: true,
        tabSize: 4,
      }}
    />
  );
}
