"use client";

import { useFocusZone } from "@/lib/focus-zone/focus-context";
import { Loader2 } from "lucide-react";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const UnifiedWhiteboard = dynamic(
  () => import("./unified-whiteboard").then((mod) => mod.UnifiedWhiteboard),
  {
    loading: () => (
      <div className="flex items-center justify-center h-full bg-white">
        <div className="flex flex-col items-center gap-2">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <p className="text-sm text-muted-foreground">Loading Focus Zone...</p>
        </div>
      </div>
    ),
  }
);

export function FocusZoneShell() {
  const { session } = useFocusZone();
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    setIsReady(!!session);
  }, [session]);

  if (!isReady) {
    return (
      <div className="flex items-center justify-center h-full bg-white">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="h-screen w-full bg-white overflow-hidden">
      <UnifiedWhiteboard />
    </div>
  );
}
