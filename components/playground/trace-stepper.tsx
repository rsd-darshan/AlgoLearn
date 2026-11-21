"use client";

import { Pause, Play, SkipBack, SkipForward, StepBack, StepForward } from "lucide-react";
import { Button } from "@/components/ui/button";

export function TraceStepper({
  currentStep,
  totalSteps,
  playing,
  speed,
  onPlayPause,
  onStepBack,
  onStepForward,
  onJump,
  onSpeedChange,
  compact = false,
}: {
  currentStep: number;
  totalSteps: number;
  playing: boolean;
  speed: number;
  onPlayPause: () => void;
  onStepBack: () => void;
  onStepForward: () => void;
  onJump: (step: number) => void;
  onSpeedChange: (s: number) => void;
  compact?: boolean;
}) {
  const hasSteps = totalSteps > 0;

  if (compact) {
    return (
      <div className="flex shrink-0 items-center gap-1.5 border-t bg-muted/20 px-2 py-1">
        <input
          type="range"
          min={0}
          max={Math.max(0, totalSteps - 1)}
          value={currentStep}
          onChange={(e) => onJump(Number(e.target.value))}
          disabled={!hasSteps}
          className="min-w-0 flex-1 accent-amber-500"
          aria-label="Timeline"
        />
        <div className="flex shrink-0 items-center gap-0.5">
          <Button variant="ghost" size="icon-sm" className="size-6" onClick={onStepBack} disabled={!hasSteps || currentStep === 0} aria-label="Back">
            <StepBack className="size-3" />
          </Button>
          <Button variant="ghost" size="icon-sm" className="size-6" onClick={onPlayPause} disabled={!hasSteps} aria-label={playing ? "Pause" : "Play"}>
            {playing ? <Pause className="size-3" /> : <Play className="size-3" />}
          </Button>
          <Button variant="ghost" size="icon-sm" className="size-6" onClick={onStepForward} disabled={!hasSteps || currentStep === totalSteps - 1} aria-label="Forward">
            <StepForward className="size-3" />
          </Button>
          <select
            className="h-6 rounded border-0 bg-transparent px-0.5 text-[10px] text-muted-foreground"
            value={speed}
            onChange={(e) => onSpeedChange(Number(e.target.value))}
            aria-label="Speed"
            disabled={!hasSteps}
          >
            <option value={0.5}>½×</option>
            <option value={1}>1×</option>
            <option value={2}>2×</option>
          </select>
        </div>
        <span className="shrink-0 font-mono text-[10px] tabular-nums text-muted-foreground">
          {hasSteps ? `${currentStep + 1}/${totalSteps}` : "—"}
        </span>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-2 border-t bg-muted/30 p-3">
      <input
        type="range"
        min={0}
        max={Math.max(0, totalSteps - 1)}
        value={currentStep}
        onChange={(e) => onJump(Number(e.target.value))}
        disabled={!hasSteps}
        className="w-full accent-amber-500"
        aria-label="Execution timeline"
      />
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs text-muted-foreground">
          {hasSteps ? `Step ${currentStep + 1} / ${totalSteps}` : "No executable steps"}
        </span>
        <div className="flex items-center gap-1 rounded-md border bg-background/70 p-1">
          <Button variant="ghost" size="icon-sm" onClick={onStepBack} disabled={!hasSteps || currentStep === 0} aria-label="Step back">
            <StepBack className="size-4" />
          </Button>
          <Button variant="ghost" size="icon-sm" onClick={() => onJump(0)} disabled={!hasSteps || currentStep === 0} aria-label="Jump to start">
            <SkipBack className="size-4" />
          </Button>
          <Button variant="default" size="icon-sm" onClick={onPlayPause} disabled={!hasSteps} aria-label={playing ? "Pause" : "Play"}>
            {playing ? <Pause className="size-4" /> : <Play className="size-4" />}
          </Button>
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={() => onJump(Math.max(0, totalSteps - 1))}
            disabled={!hasSteps || currentStep === totalSteps - 1}
            aria-label="Jump to end"
          >
            <SkipForward className="size-4" />
          </Button>
          <Button variant="ghost" size="icon-sm" onClick={onStepForward} disabled={!hasSteps || currentStep === totalSteps - 1} aria-label="Step forward">
            <StepForward className="size-4" />
          </Button>
          <select
            className="ml-2 rounded border bg-background px-2 py-1 text-xs"
            value={speed}
            onChange={(e) => onSpeedChange(Number(e.target.value))}
            aria-label="Playback speed"
            disabled={!hasSteps}
          >
            <option value={0.5}>0.5x</option>
            <option value={1}>1x</option>
            <option value={2}>2x</option>
          </select>
        </div>
      </div>
    </div>
  );
}
