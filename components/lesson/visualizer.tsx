"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Play } from "lucide-react";

const PlaygroundEmbed = dynamic(
  () =>
    import("@/components/playground/playground-embed").then((m) => m.PlaygroundEmbed),
  { ssr: false, loading: () => <div className="h-64 animate-pulse rounded-lg bg-muted" /> }
);

export function Visualizer({
  initial,
  height = 420,
}: {
  initial: string;
  height?: number;
}) {
  const [open, setOpen] = useState(true);

  if (!open) {
    return (
      <div className="my-6 rounded-lg border p-4">
        <Button onClick={() => setOpen(true)} variant="outline" size="sm">
          <Play className="mr-2 size-4" />
          Open visualizer
        </Button>
      </div>
    );
  }

  return (
    <div className="my-6 overflow-hidden rounded-lg border">
      <PlaygroundEmbed initialSource={initial} height={height} dense autoRun />
    </div>
  );
}
