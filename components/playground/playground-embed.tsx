"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  AlertCircle,
  Code2,
  FlaskConical,
  Loader2,
  Play,
  RotateCcw,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable";
import { cn } from "@/lib/utils";
import { describeStep } from "@/lib/trace/narrate";
import { JavaEditor } from "./java-editor";
import { SourceViewer } from "./source-viewer";
import { TraceStepper } from "./trace-stepper";
import { WalkthroughTab } from "./walkthrough-tab";
import { VarsPanel } from "./vars-panel";
import { CallStackPanel } from "./call-stack-panel";
import { StdoutPanel } from "./stdout-panel";
import { DSDiagram } from "./heap/ds-diagram";
import { TestInputPanel } from "./test-input-panel";
import { VisualVarsPanel } from "./visual-vars-panel";
import { useTracePlayer } from "./use-trace-player";
import { parseMethodParams } from "@/lib/java-parse";
import type { TraceResult } from "@/lib/trace/types";

const DEFAULT_SOURCE = `class Main {
    public static void main(String[] args) {
        int[] nums = {2, 7, 11, 15};
        int target = 9;
        for (int i = 0; i < nums.length; i++) {
            for (int j = i + 1; j < nums.length; j++) {
                if (nums[i] + nums[j] == target) {
                    System.out.println(i + " " + j);
                    return;
                }
            }
        }
    }
}`;

export function PlaygroundEmbed({
  initialSource = DEFAULT_SOURCE,
  height,
  compact = false,
  className,
  defaultTestInputs,
  defaultSpeed = 1,
  beginnerMode = false,
  readOnly = false,
  autoRun = false,
  defaultTab = "visual",
  title,
  dense = false,
  wrapForExecution,
}: {
  initialSource?: string;
  height?: number;
  compact?: boolean;
  className?: string;
  defaultTestInputs?: Record<string, string>;
  defaultSpeed?: number;
  beginnerMode?: boolean;
  readOnly?: boolean;
  autoRun?: boolean;
  defaultTab?: "visual" | "walkthrough" | "vars" | "stack" | "heap" | "stdout";
  title?: string;
  /** Compact mode — reduces chrome for more code + visual space */
  dense?: boolean;
  /** If provided, called with current editor source before sending to API. Use to inject Main wrapper without showing it in the editor. */
  wrapForExecution?: (source: string) => string;
}) {
  const [source, setSource] = useState(initialSource);
  const [trace, setTrace] = useState<TraceResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState<"edit" | "trace">("edit");
  const [activeTab, setActiveTab] = useState<"visual" | "walkthrough" | "vars" | "stack" | "heap" | "stdout">(
    beginnerMode ? "walkthrough" : defaultTab
  );
  const [testInputValues, setTestInputValues] = useState<Record<string, string>>(
    () => defaultTestInputs ?? {}
  );
  const [showInputs, setShowInputs] = useState(false);

  const methodParams = useMemo(() => parseMethodParams(source), [source]);
  const player = useTracePlayer(trace);
  const effectiveSpeed = beginnerMode ? Math.min(defaultSpeed, 0.45) : defaultSpeed;

  useEffect(() => { setSource(initialSource); }, [initialSource]);
  useEffect(() => {
    if (defaultTestInputs) setTestInputValues(defaultTestInputs);
  }, [defaultTestInputs]);

  useEffect(() => {
    player.setSpeed(effectiveSpeed);
  }, [effectiveSpeed, player.setSpeed]);

  useEffect(() => {
    if (!trace) return;
    if (beginnerMode) {
      setActiveTab("walkthrough");
    } else {
      setActiveTab(defaultTab);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [trace]);


  const narration = useMemo(() => {
    const src = trace?.source ?? source;
    return describeStep(src, player.currentEvent, player.prevState.locals);
  }, [trace, source, player.currentEvent, player.prevState.locals]);

  const sourceLine = useMemo(() => {
    const src = trace?.source ?? source;
    const line = player.state.currentLine;
    if (!line) return undefined;
    return src.split("\n")[line - 1] ?? undefined;
  }, [trace, source, player.state.currentLine]);

  const run = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const execSource = wrapForExecution ? wrapForExecution(source) : source;
      const testInputs = methodParams.map((p) => testInputValues[p.name] ?? "");
      const res = await fetch("/api/run-java", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ source: execSource, testInputs }),
      });
      const data = await res.json().catch(() => ({
        ok: false,
        error: `Server returned ${res.status}`,
      }));
      if (!data.ok) {
        setError(data.error ?? "Execution failed");
        setTrace(null);
        return;
      }
      setTrace(data.trace);
      setMode("trace");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Network error");
    } finally {
      setLoading(false);
    }
  }, [source, methodParams, testInputValues]);

  const autoRan = useRef(false);
  useEffect(() => {
    if (!autoRun || autoRan.current) return;
    autoRan.current = true;
    void run();
  }, [autoRun, run]);

  const reset = useCallback(() => {
    setTrace(null);
    setMode(readOnly ? "edit" : "edit");
    setError(null);
    setTestInputValues(defaultTestInputs ?? {});
    player.reset();
    autoRan.current = false;
  }, [player, defaultTestInputs, readOnly]);

  const rootStyle = height != null ? { minHeight: height, height } : undefined;

  return (
    <div
      className={cn(
        "flex min-h-0 flex-col bg-background",
        height == null && "h-full",
        className
      )}
      style={rootStyle}
    >
      {/* ── Toolbar ── */}
      <div className={cn(
        "flex shrink-0 flex-col border-b bg-muted/10",
      )}>
        {/* Main button row */}
        <div className={cn(
          "flex items-center gap-1",
          dense ? "px-2 py-0.5" : "px-3 py-1.5"
        )}>
          {title && !dense && (
            <span className="mr-1 text-xs font-semibold text-foreground">{title}</span>
          )}
          <Button
            size="sm"
            variant="default"
            className={cn(dense ? "h-7 gap-1 px-2 text-xs" : "h-7 px-3 text-xs")}
            onClick={run}
            disabled={loading}
            aria-label="Run and trace"
          >
            {loading ? (
              <Loader2 className={cn("animate-spin", dense ? "size-3.5" : "mr-1 size-3.5")} />
            ) : (
              <Play className={cn(dense ? "size-3.5" : "mr-1 size-3.5")} />
            )}
            {dense ? "Run" : "Run & trace"}
          </Button>

          <Button size="sm" variant="ghost" className="size-7 px-1.5" onClick={reset} aria-label="Reset">
            <RotateCcw className="size-3.5" />
          </Button>

          {trace && mode === "trace" && !readOnly && !dense && (
            <Button size="sm" variant="outline" className="h-7 px-3 text-xs" onClick={() => setMode("edit")}>
              <Code2 className="mr-1 size-3.5" />
              Edit
            </Button>
          )}

          {/* Input toggle — only when there are params and in edit mode */}
          {methodParams.length > 0 && mode === "edit" && !readOnly && (
            <Button
              size="sm"
              variant={showInputs ? "default" : "ghost"}
              className={cn("h-7 gap-1 px-2 text-xs", showInputs && "bg-primary/15 text-primary hover:bg-primary/20")}
              onClick={() => setShowInputs(s => !s)}
              aria-label="Toggle test inputs"
            >
              <FlaskConical className="size-3.5" />
              {!dense && "Input"}
            </Button>
          )}

          {error && (
            <span className="ml-1 min-w-0 truncate text-[10px] text-destructive" role="alert">
              {error}
            </span>
          )}
          {trace && !error && mode === "trace" && dense && (
            <span className="ml-auto font-mono text-[10px] tabular-nums text-muted-foreground" aria-live="polite">
              {player.currentStep + 1}/{player.totalSteps}
            </span>
          )}
        </div>

        {/* Inline input row — slides open when toggled */}
        {showInputs && mode === "edit" && !readOnly && (
          <TestInputPanel
            params={methodParams}
            values={testInputValues}
            onChange={(name, value) =>
              setTestInputValues((prev) => ({ ...prev, [name]: value }))
            }
            disabled={loading}
            className="border-t border-border/50"
          />
        )}
      </div>

      {/* ── Main panels ── */}
      {dense ? (
      <ResizablePanelGroup orientation="vertical" className="min-h-0 flex-1">
        {/* Code panel */}
        <ResizablePanel defaultSize={38} minSize={18}>
          <div className="h-full">
            {mode === "edit" && !readOnly ? (
              <JavaEditor value={source} onChange={setSource} height="100%" />
            ) : (
              <div className="flex h-full flex-col">
                <div className="min-h-0 flex-1 overflow-auto">
                  <SourceViewer
                    source={trace?.source ?? source}
                    highlightLine={trace ? player.state.currentLine : null}
                  />
                </div>
                {trace && (
                  <TraceStepper
                    compact={dense}
                    currentStep={player.currentStep}
                    totalSteps={player.totalSteps}
                    playing={player.playing}
                    speed={player.speed}
                    onPlayPause={() => player.setPlaying(!player.playing)}
                    onStepBack={player.stepBack}
                    onStepForward={player.stepForward}
                    onJump={player.jumpToStep}
                    onSpeedChange={player.setSpeed}
                  />
                )}
              </div>
            )}
          </div>
        </ResizablePanel>

        <ResizableHandle withHandle className="h-1.5 bg-border/30 hover:bg-primary/15 transition-colors data-[resize-handle-state=drag]:bg-primary/25" />

        {/* Visual panel */}
        <ResizablePanel defaultSize={62} minSize={20}>
          <div className="h-full overflow-hidden">
          <Tabs
            value={activeTab}
            onValueChange={(v) =>
              setActiveTab(v as "visual" | "walkthrough" | "vars" | "stack" | "heap" | "stdout")
            }
            className="flex h-full min-h-0 flex-col"
          >
            <TabsList className="mx-1 mt-0.5 h-7 w-auto shrink-0 justify-start gap-0 bg-transparent p-0">
              <TabsTrigger value="visual" className="h-6 px-2 text-[10px]">Visual</TabsTrigger>
              <TabsTrigger value="walkthrough" className="h-6 px-2 text-[10px]">Walk</TabsTrigger>
              <TabsTrigger value="vars" className="h-6 px-2 text-[10px]">Vars</TabsTrigger>
              <TabsTrigger value="stack" className="h-6 px-2 text-[10px]">Stack</TabsTrigger>
              <TabsTrigger value="heap" className="h-6 px-2 text-[10px]">Heap</TabsTrigger>
              <TabsTrigger value="stdout" className="h-6 px-2 text-[10px]">Out</TabsTrigger>
            </TabsList>
            <TabsContent value="visual" className="mt-0 min-h-0 flex-1 overflow-hidden">
              <VisualVarsPanel
                dense={dense}
                locals={player.state.locals}
                prevLocals={player.prevState.locals}
                narration={narration.title}
                sourceLine={sourceLine}
              />
            </TabsContent>
            <TabsContent value="walkthrough" className="mt-0 min-h-0 flex-1 overflow-auto px-3 pb-3">
              <WalkthroughTab narration={narration} step={player.currentStep} totalSteps={player.totalSteps} />
            </TabsContent>
            <TabsContent value="vars" className="mt-0 min-h-0 flex-1 overflow-auto px-1 pb-2">
              <VarsPanel locals={player.state.locals} />
            </TabsContent>
            <TabsContent value="stack" className="mt-0 min-h-0 flex-1 overflow-auto px-1 pb-2">
              <CallStackPanel stack={player.state.callStack} />
            </TabsContent>
            <TabsContent value="heap" className="mt-0 min-h-0 flex-1 overflow-auto px-1 pb-2">
              <DSDiagram heap={player.state.heap} locals={player.state.locals} />
            </TabsContent>
            <TabsContent value="stdout" className="mt-0 min-h-0 flex-1 overflow-auto px-1 pb-2">
              <StdoutPanel text={player.state.stdout} />
            </TabsContent>
          </Tabs>
          </div>
        </ResizablePanel>
      </ResizablePanelGroup>
      ) : (
      <ResizablePanelGroup
        orientation={compact ? "vertical" : "horizontal"}
        className="min-h-0 flex-1"
        style={height != null ? { minHeight: height - 80 } : undefined}
      >
        <ResizablePanel defaultSize={40} minSize={22}>
          <div className="flex h-full min-h-0 flex-col">
            {mode === "edit" && !readOnly ? (
              <div className="h-full min-h-[12rem]">
                <JavaEditor value={source} onChange={setSource} height="100%" />
              </div>
            ) : (
              <div className="flex h-full min-h-0 flex-col">
                <div className="min-h-0 flex-1 overflow-hidden">
                  <SourceViewer
                    source={trace?.source ?? source}
                    highlightLine={trace ? player.state.currentLine : null}
                  />
                </div>
                {trace && (
                  <TraceStepper
                    currentStep={player.currentStep}
                    totalSteps={player.totalSteps}
                    playing={player.playing}
                    speed={player.speed}
                    onPlayPause={() => player.setPlaying(!player.playing)}
                    onStepBack={player.stepBack}
                    onStepForward={player.stepForward}
                    onJump={player.jumpToStep}
                    onSpeedChange={player.setSpeed}
                  />
                )}
              </div>
            )}
          </div>
        </ResizablePanel>
        <ResizableHandle withHandle />
        <ResizablePanel defaultSize={60} minSize={30}>
          <Tabs
            value={activeTab}
            onValueChange={(v) =>
              setActiveTab(v as "visual" | "walkthrough" | "vars" | "stack" | "heap" | "stdout")
            }
            className="flex h-full min-h-0 flex-col"
          >
            <TabsList className="mx-2 mt-1.5 h-auto w-auto shrink-0 flex-wrap justify-start gap-0.5 bg-transparent p-0">
              <TabsTrigger value="visual" className="h-7 px-3 text-xs">Visual</TabsTrigger>
              <TabsTrigger value="walkthrough" className="h-7 px-3 text-xs">Walkthrough</TabsTrigger>
              <TabsTrigger value="vars" className="h-7 px-3 text-xs">Variables</TabsTrigger>
              <TabsTrigger value="stack" className="h-7 px-3 text-xs">Call stack</TabsTrigger>
              <TabsTrigger value="heap" className="h-7 px-3 text-xs">Heap</TabsTrigger>
              <TabsTrigger value="stdout" className="h-7 px-3 text-xs">Output</TabsTrigger>
            </TabsList>
            <TabsContent value="visual" className="mt-0 min-h-0 flex-1 overflow-hidden">
              <VisualVarsPanel
                locals={player.state.locals}
                prevLocals={player.prevState.locals}
                narration={narration.title}
                sourceLine={sourceLine}
              />
            </TabsContent>
            <TabsContent value="walkthrough" className="mt-0 min-h-0 flex-1 overflow-auto px-3 pb-3">
              <WalkthroughTab narration={narration} step={player.currentStep} totalSteps={player.totalSteps} />
            </TabsContent>
            <TabsContent value="vars" className="mt-0 min-h-0 flex-1 overflow-auto px-1 pb-2">
              <VarsPanel locals={player.state.locals} />
            </TabsContent>
            <TabsContent value="stack" className="mt-0 min-h-0 flex-1 overflow-auto px-1 pb-2">
              <CallStackPanel stack={player.state.callStack} />
            </TabsContent>
            <TabsContent value="heap" className="mt-0 min-h-0 flex-1 overflow-auto px-1 pb-2">
              <DSDiagram heap={player.state.heap} locals={player.state.locals} />
            </TabsContent>
            <TabsContent value="stdout" className="mt-0 min-h-0 flex-1 overflow-auto px-1 pb-2">
              <StdoutPanel text={player.state.stdout} />
            </TabsContent>
          </Tabs>
        </ResizablePanel>
      </ResizablePanelGroup>
      )}
    </div>
  );
}
