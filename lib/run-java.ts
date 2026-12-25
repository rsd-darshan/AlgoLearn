import { createHash } from "crypto";
import { spawn } from "child_process";
import fs from "fs";
import path from "path";
import type { RunJavaResponse, TraceResult } from "./trace/types";

const MAX_SOURCE_BYTES = 64 * 1024;
const TRACER_JAR = path.join(process.cwd(), "java-tracer/target/tracer.jar");

export function validateJavaSource(source: string): string | null {
  if (!source.trim()) return "Source code is empty.";
  if (Buffer.byteLength(source, "utf8") > MAX_SOURCE_BYTES) {
    return "Source exceeds 64 KB limit.";
  }
  const classMatch = source.match(/class\s+(\w+)/);
  if (!classMatch) return "Source must contain a public class declaration.";
  return null;
}

export function hashSource(source: string): string {
  return createHash("sha256").update(source).digest("hex");
}

export async function runJavaLocally(
  source: string,
  stdin = "",
  testInputs?: string[]
): Promise<RunJavaResponse> {
  const validation = validateJavaSource(source);
  if (validation) return { ok: false, error: validation };

  if (!fs.existsSync(TRACER_JAR)) {
    return {
      ok: false,
      error:
        process.env.VERCEL === "1" || process.env.NETLIFY === "true"
          ? "Code execution isn't available in this deployment environment."
          : "Tracer not built. Run: cd java-tracer && mvn -q package -DskipTests",
    };
  }

  return new Promise((resolve) => {
    const proc = spawn("java", ["-jar", TRACER_JAR], {
      cwd: path.join(process.cwd(), "java-tracer"),
      timeout: 8000,
    });

    let stdout = "";
    let stderr = "";

    proc.stdout.on("data", (d) => {
      stdout += d.toString();
    });
    proc.stderr.on("data", (d) => {
      stderr += d.toString();
    });

    proc.on("close", (code) => {
      if (code !== 0) {
        resolve({
          ok: false,
          error: stderr || stdout || `Process exited with code ${code}`,
        });
        return;
      }

      try {
        const parsed = JSON.parse(stdout) as TraceResult & {
          compileError?: string;
        };
        if (parsed.compileError) {
          resolve({ ok: false, error: parsed.compileError });
          return;
        }
        if (!parsed.events) {
          resolve({ ok: false, error: "Invalid trace format" });
          return;
        }
        resolve({ ok: true, trace: parsed });
      } catch {
        resolve({
          ok: false,
          error: stderr || stdout || "Failed to parse tracer output",
        });
      }
    });

    proc.on("error", (err) => {
      const isMissingJava = (err as NodeJS.ErrnoException).code === "ENOENT";
      resolve({
        ok: false,
        error: isMissingJava
          ? "Code execution isn't available in this deployment environment."
          : err.message,
      });
    });

    proc.stdin.write(
      JSON.stringify({ source, stdin, testInputs: testInputs ?? [] }) + "\n"
    );
    proc.stdin.end();
  });
}
