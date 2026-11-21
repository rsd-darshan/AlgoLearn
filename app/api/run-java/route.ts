import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import fs from "fs";
import path from "path";
import { hashSource, runJavaLocally, validateJavaSource } from "@/lib/run-java";
import type { RunJavaResponse } from "@/lib/trace/types";

const bodySchema = z.object({
  source: z.string(),
  stdin: z.string().optional(),
  testInputs: z.array(z.string()).optional(),
});

const cache = new Map<string, RunJavaResponse>();
const MAX_CACHE_ENTRIES = 50;

// Bust the cache when the tracer JAR is rebuilt.
const TRACER_JAR = path.join(process.cwd(), "java-tracer/target/tracer.jar");
function jarMtime(): string {
  try {
    return String(fs.statSync(TRACER_JAR).mtimeMs);
  } catch {
    return "0";
  }
}

export async function POST(req: NextRequest) {
  try {
    const json = await req.json();
    const parsed = bodySchema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: "Invalid request body" },
        { status: 400 }
      );
    }

    const { source, stdin = "", testInputs } = parsed.data;
    const validation = validateJavaSource(source);
    if (validation) {
      return NextResponse.json({ ok: false, error: validation }, { status: 400 });
    }

    const key = hashSource(source + stdin + JSON.stringify(testInputs ?? []) + jarMtime());
    const cached = cache.get(key);
    if (cached) {
      return NextResponse.json(cached);
    }

    const result = await runJavaLocally(source, stdin, testInputs);
    if (result.ok) {
      cache.set(key, result);
      if (cache.size > MAX_CACHE_ENTRIES) {
        const oldest = cache.keys().next().value;
        if (oldest) cache.delete(oldest);
      }
    }

    return NextResponse.json(result, {
      status: result.ok ? 200 : 422,
    });
  } catch (e) {
    const message = e instanceof Error ? e.message : "Unknown error";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
