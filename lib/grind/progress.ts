import type { GrindProgressEntry, GrindProgressMap, GrindStatus } from "./types";

export const GRIND_STORAGE_KEY = "algolearn-grind-progress-v1";

export function emptyProgress(): GrindProgressMap {
  return {};
}

export function defaultEntry(): GrindProgressEntry {
  return { status: "unsolved", attempts: 0 };
}

export function parseProgress(raw: string | null): GrindProgressMap {
  if (!raw) return emptyProgress();
  try {
    return JSON.parse(raw) as GrindProgressMap;
  } catch {
    return emptyProgress();
  }
}

export function countByStatus(map: GrindProgressMap) {
  let solved = 0;
  let skipped = 0;
  let failed = 0;
  let retrying = 0;
  for (const e of Object.values(map)) {
    if (e.status === "solved") solved++;
    else if (e.status === "skipped") skipped++;
    else if (e.status === "failed") failed++;
    else if (e.status === "retrying") retrying++;
  }
  return { solved, skipped, failed, retrying };
}

export function nextStatus(current: GrindStatus, action: "solve" | "skip" | "fail" | "retry"): GrindStatus {
  if (action === "solve") return "solved";
  if (action === "skip") return "skipped";
  if (action === "fail") return "failed";
  return "retrying";
}
