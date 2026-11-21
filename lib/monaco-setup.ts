import { loader } from "@monaco-editor/react";

let configured = false;
let configuring: Promise<void> | null = null;

/** Bind Monaco to the local npm package (avoids CDN / worker load hangs in Next.js). */
export function ensureMonacoConfigured(): Promise<void> {
  if (configured) return Promise.resolve();
  if (configuring) return configuring;

  configuring = import("monaco-editor")
    .then((monaco) => {
      loader.config({ monaco });
      configured = true;
    })
    .catch((err) => {
      configuring = null;
      throw err;
    });

  return configuring;
}
