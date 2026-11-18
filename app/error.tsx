"use client";

import { useEffect } from "react";
import { AlertTriangle, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ErrorPage({
  error,
  unstable_retry,
}: {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="mx-auto flex min-h-[calc(100vh-3.5rem)] max-w-2xl flex-col items-center justify-center px-4 py-16 text-center">
      <AlertTriangle className="mb-4 size-10 text-destructive" aria-hidden />
      <h1 className="text-3xl font-bold tracking-tight">Something broke</h1>
      <p className="mt-3 text-muted-foreground">
        The lesson shell is still here, but this view failed to render. Try again;
        if it repeats, the page likely needs a content fix.
      </p>
      <Button onClick={unstable_retry} className="mt-6">
        <RotateCcw className="mr-2 size-4" aria-hidden />
        Retry
      </Button>
    </div>
  );
}
