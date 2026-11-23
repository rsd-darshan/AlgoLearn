"use client";

import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { buildCodeSteps } from "@/lib/grind/wrap-java";

export function GrindCodeBuilder({
  code,
  logicSteps,
  onStepCode,
}: {
  code: string;
  logicSteps: string[];
  onStepCode: (code: string) => void;
}) {
  const steps = useMemo(() => buildCodeSteps(code, logicSteps), [code, logicSteps]);
  const [active, setActive] = useState(0);

  if (steps.length === 0) return null;

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap gap-1">
        {steps.map((s, i) => (
          <Button
            key={s.label}
            size="sm"
            variant={active === i ? "default" : "ghost"}
            className="h-6 px-2 text-[10px]"
            onClick={() => {
              setActive(i);
              onStepCode(s.code);
            }}
          >
            {i + 1}
          </Button>
        ))}
      </div>
      <p className="text-xs leading-relaxed text-muted-foreground">{steps[active]?.why}</p>
    </div>
  );
}
