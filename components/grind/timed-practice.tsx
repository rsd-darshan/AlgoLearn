"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { GRIND_STORAGE_KEY, parseProgress, defaultEntry } from "@/lib/grind/progress";

export function TimedPractice({
  slug,
  minutes,
  prompt,
}: {
  slug: string;
  minutes: number;
  prompt: string;
}) {
  const [secondsLeft, setSecondsLeft] = useState(minutes * 60);
  const [running, setRunning] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!running || secondsLeft <= 0) return;
    const id = setInterval(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearInterval(id);
  }, [running, secondsLeft]);

  useEffect(() => {
    if (running && secondsLeft <= 0) {
      setRunning(false);
      setDone(true);
    }
  }, [secondsLeft, running]);

  function recordTime(sec: number) {
    const map = parseProgress(localStorage.getItem(GRIND_STORAGE_KEY));
    const prev = map[slug] ?? defaultEntry();
    const best =
      prev.bestTimeSec == null ? sec : Math.min(prev.bestTimeSec, sec);
    map[slug] = {
      ...prev,
      bestTimeSec: best,
      attempts: prev.attempts + 1,
      lastAttemptAt: new Date().toISOString(),
    };
    localStorage.setItem(GRIND_STORAGE_KEY, JSON.stringify(map));
  }

  const m = Math.floor(secondsLeft / 60);
  const s = secondsLeft % 60;

  return (
    <div className="rounded-lg border border-primary/30 bg-primary/5 p-4">
      <p className="font-semibold text-foreground">Solve under {minutes} minutes</p>
      <p className="mt-2 text-sm text-muted-foreground">{prompt}</p>
      <p className="mt-4 font-mono text-3xl font-bold tabular-nums text-primary">
        {String(m).padStart(2, "0")}:{String(s).padStart(2, "0")}
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        {!running && !done && (
          <Button onClick={() => setRunning(true)}>Start timer</Button>
        )}
        {running && (
          <Button variant="outline" onClick={() => setRunning(false)}>
            Pause
          </Button>
        )}
        <Button
          variant="secondary"
          onClick={() => {
            setRunning(false);
            setDone(true);
            const used = minutes * 60 - secondsLeft;
            recordTime(used);
          }}
        >
          I finished — save time
        </Button>
      </div>
      {done && (
        <p className="mt-3 text-sm text-muted-foreground">
          Nice work. Explain your approach out loud, then compare with the walkthroughs above.
        </p>
      )}
    </div>
  );
}
