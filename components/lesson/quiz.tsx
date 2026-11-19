"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function Quiz({
  question,
  options,
  answer,
  hint,
}: {
  question: string;
  options?: string[];
  answer?: number;
  hint?: string;
}) {
  const opts = options ?? [];
  const correct = answer ?? 0;
  const [selected, setSelected] = useState<number | null>(null);
  const [showHint, setShowHint] = useState(false);

  const isCorrect = selected === correct;

  return (
    <Card className="my-6">
      <CardHeader>
        <CardTitle>Practice</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-base font-medium text-foreground">{question}</p>
        <ul className="space-y-2" role="list">
          {opts.map((opt, i) => (
            <li key={opt}>
              <Button
                variant={selected === i ? "default" : "outline"}
                className="h-auto w-full justify-start whitespace-normal py-2.5 text-left text-base"
                onClick={() => setSelected(i)}
              >
                {opt}
              </Button>
            </li>
          ))}
        </ul>
        {selected !== null && (
          <p className={`text-base font-medium ${isCorrect ? "text-emerald-600 dark:text-emerald-400" : "text-destructive"}`}>
            {isCorrect ? "Correct!" : "Not quite — try again or reveal the hint."}
          </p>
        )}
        {hint && (
          <Button variant="ghost" onClick={() => setShowHint(!showHint)}>
            {showHint ? "Hide hint" : "Show hint"}
          </Button>
        )}
        {showHint && hint && (
          <p className="text-base leading-[1.7] text-muted-foreground">{hint}</p>
        )}
      </CardContent>
    </Card>
  );
}
