export type ValueKind =
  | "null"
  | "primitive"
  | "string"
  | "array"
  | "object"
  | "listNode"
  | "ref";

export interface TraceValue {
  kind: ValueKind;
  type?: string;
  value?: string | number | boolean;
  elements?: TraceValue[];
  fields?: Record<string, TraceValue>;
  refId?: string;
  label?: string;
}

export type TraceEvent =
  | {
      kind: "step";
      line: number;
      locals: Record<string, TraceValue>;
      frame: number;
      callStack?: string[];
    }
  | {
      kind: "call";
      method: string;
      args: Record<string, TraceValue>;
      line: number;
      frame: number;
      callStack?: string[];
    }
  | {
      kind: "return";
      value: TraceValue | null;
      line: number;
      frame: number;
      callStack?: string[];
    }
  | { kind: "stdout"; text: string; callStack?: string[] }
  | {
      kind: "exception";
      type: string;
      message: string;
      line: number;
      callStack?: string[];
    };

export interface TraceResult {
  events: TraceEvent[];
  source: string;
  className: string;
  truncated?: boolean;
  compileError?: string;
  runtimeError?: string;
}

export interface RunJavaRequest {
  source: string;
  stdin?: string;
}

export interface RunJavaResponse {
  ok: boolean;
  trace?: TraceResult;
  error?: string;
}
