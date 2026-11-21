"use client";

import dynamic from "next/dynamic";
import { Loader2 } from "lucide-react";

const PlaygroundEmbed = dynamic(
  () =>
    import("@/components/playground/playground-embed").then(
      (m) => m.PlaygroundEmbed
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full min-h-[20rem] items-center justify-center gap-2 text-sm text-muted-foreground">
        <Loader2 className="size-4 animate-spin" aria-hidden />
        Loading playground…
      </div>
    ),
  }
);

export function PlaygroundShell() {
  return (
    <div className="flex h-full min-h-0 flex-col">
      <PlaygroundEmbed className="h-full min-h-0 flex-1" />
    </div>
  );
}
