import type { TraceEvent, TraceValue } from "./types";

export interface ReplayState {
  currentLine: number | null;
  locals: Record<string, TraceValue>;
  callStack: string[];
  stdout: string;
  frame: number;
  heap: Record<string, TraceValue>;
  lastEvent: TraceEvent | null;
}

const initial: ReplayState = {
  currentLine: null,
  locals: {},
  callStack: [],
  stdout: "",
  frame: 0,
  heap: {},
  lastEvent: null,
};

export function replayToIndex(
  events: TraceEvent[],
  index: number
): ReplayState {
  if (index < 0 || events.length === 0) return { ...initial };

  const state: ReplayState = { ...initial, heap: {} };
  const stack: string[] = [];
  let stdout = "";

  const end = Math.min(index, events.length - 1);
  for (let i = 0; i <= end; i++) {
    const e = events[i];
    state.lastEvent = e;

    switch (e.kind) {
      case "step":
        state.currentLine = e.line;
        state.locals = { ...e.locals };
        state.frame = e.frame;
        if (e.callStack) {
          stack.length = 0;
          stack.push(...e.callStack);
        }
        state.callStack = e.callStack ? [...e.callStack] : [...stack];
        mergeHeap(state.heap, e.locals);
        break;
      case "call":
        state.currentLine = e.line;
        state.frame = e.frame;
        if (e.callStack) {
          stack.length = 0;
          stack.push(...e.callStack);
        } else {
          stack.push(e.method);
        }
        state.callStack = e.callStack ? [...e.callStack] : [...stack];
        state.locals = { ...e.args };
        mergeHeap(state.heap, e.args);
        break;
      case "return":
        state.currentLine = e.line;
        state.frame = e.frame;
        if (e.callStack) {
          stack.length = 0;
          stack.push(...e.callStack);
          state.callStack = [...e.callStack];
        } else {
          if (stack.length > 0) stack.pop();
          state.callStack = [...stack];
        }
        break;
      case "stdout":
        stdout += e.text;
        state.stdout = stdout;
        if (e.callStack) state.callStack = [...e.callStack];
        break;
      case "exception":
        state.currentLine = e.line;
        if (e.callStack) state.callStack = [...e.callStack];
        break;
    }
  }

  return state;
}

function mergeHeap(
  heap: Record<string, TraceValue>,
  locals: Record<string, TraceValue>
) {
  for (const v of Object.values(locals)) {
    collectRefs(v, heap);
  }
}

function collectRefs(v: TraceValue, heap: Record<string, TraceValue>) {
  if (v.refId) heap[v.refId] = v;
  if (v.elements) v.elements.forEach((el) => collectRefs(el, heap));
  if (v.fields) Object.values(v.fields).forEach((f) => collectRefs(f, heap));
}

export function findStepIndices(events: TraceEvent[]): number[] {
  return events
    .map((e, i) =>
      e.kind === "step" || e.kind === "call" || e.kind === "return" ? i : -1
    )
    .filter((i) => i >= 0);
}
