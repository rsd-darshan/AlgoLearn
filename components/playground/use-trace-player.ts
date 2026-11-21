"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { TraceEvent, TraceResult } from "@/lib/trace/types";
import { findStepIndices, replayToIndex } from "@/lib/trace/replay";

const EMPTY_EVENTS: TraceEvent[] = [];

export function useTracePlayer(trace: TraceResult | null) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    setIndex(0);
    setPlaying(false);
  }, [trace]);

  const events: TraceEvent[] = useMemo(() => trace?.events ?? EMPTY_EVENTS, [trace]);
  const stepIndices = useMemo(() => findStepIndices(events), [events]);
  const stepForIndex = useCallback(
    (eventIndex: number) => {
      const exact = stepIndices.findIndex((i) => i === eventIndex);
      if (exact >= 0) return exact;
      return Math.max(0, stepIndices.findLastIndex((i) => i <= eventIndex));
    },
    [stepIndices]
  );

  const state = useMemo(() => replayToIndex(events, index), [events, index]);
  const prevState = useMemo(
    () => replayToIndex(events, Math.max(0, index - 1)),
    [events, index]
  );
  const currentEvent = events[index] ?? null;

  const reset = useCallback(() => {
    setIndex(0);
    setPlaying(false);
  }, []);

  useEffect(() => {
    if (!playing || events.length === 0) {
      if (timer.current) clearInterval(timer.current);
      return;
    }

    timer.current = setInterval(() => {
      setIndex((i) => {
        const current = stepForIndex(i);
        if (current >= stepIndices.length - 1) {
          setPlaying(false);
          return i;
        }
        return stepIndices[current + 1] ?? i;
      });
    }, 600 / speed);

    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [playing, events.length, speed, stepForIndex, stepIndices]);

  const stepForward = useCallback(
    () =>
      setIndex((i) => {
        const nextStep = Math.min(stepForIndex(i) + 1, stepIndices.length - 1);
        return stepIndices[nextStep] ?? i;
      }),
    [stepForIndex, stepIndices]
  );
  const stepBack = useCallback(
    () =>
      setIndex((i) => {
        const prevStep = Math.max(stepForIndex(i) - 1, 0);
        return stepIndices[prevStep] ?? 0;
      }),
    [stepForIndex, stepIndices]
  );
  const jumpToStep = (step: number) => {
    const idx = stepIndices[step] ?? 0;
    setIndex(idx);
  };

  const currentStep = stepForIndex(index);

  return {
    index,
    setIndex,
    playing,
    setPlaying,
    speed,
    setSpeed,
    state,
    prevState,
    currentEvent,
    events,
    stepIndices,
    currentStep: Math.max(0, currentStep),
    totalSteps: stepIndices.length,
    stepForward,
    stepBack,
    jumpToStep,
    reset,
  };
}
