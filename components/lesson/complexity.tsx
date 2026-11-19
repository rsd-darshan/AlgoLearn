import { cn } from "@/lib/utils";

type Tier = "constant" | "log" | "linear" | "linearithmic" | "quadratic" | "exponential" | "other";

function classify(complexity: string): Tier {
  const c = complexity.replace(/\s+/g, "").toLowerCase();
  if (c === "o(1)" || c === "θ(1)" || c === "ω(1)") return "constant";
  if (/o\(log/.test(c)) return "log";
  if (/o\(n?log/.test(c) && /n\*?log/.test(c)) return "linearithmic";
  if (/^o\(n\)$|^o\(m\)$|^o\(v\)$|^o\(e\)$/.test(c)) return "linear";
  if (/o\(nlogn\)|o\(nm\)|o\(v\+e\)/.test(c)) return "linearithmic";
  if (/o\(n\^?2\)|o\(n²\)|o\(n\*n\)/.test(c)) return "quadratic";
  if (/o\(2\^n\)|o\(n!\)|o\(k\^n\)/.test(c)) return "exponential";
  return "other";
}

const tierStyles: Record<Tier, string> = {
  constant:
    "bg-emerald-500/10 text-emerald-600 ring-emerald-500/20 dark:text-emerald-400",
  log: "bg-sky-500/10 text-sky-600 ring-sky-500/20 dark:text-sky-400",
  linear: "bg-amber-500/10 text-amber-600 ring-amber-500/20 dark:text-amber-400",
  linearithmic:
    "bg-orange-500/10 text-orange-600 ring-orange-500/20 dark:text-orange-400",
  quadratic:
    "bg-rose-500/10 text-rose-600 ring-rose-500/20 dark:text-rose-400",
  exponential:
    "bg-red-500/15 text-red-600 ring-red-500/30 dark:text-red-400",
  other: "bg-muted text-muted-foreground ring-border",
};

function ComplexityBadge({ value }: { value: string }) {
  const tier = classify(value);
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md px-2 py-0.5 font-mono text-xs font-semibold ring-1 ring-inset",
        tierStyles[tier]
      )}
    >
      {value}
    </span>
  );
}

export function Complexity({
  rows = [],
  title,
}: {
  rows?: { operation: string; time: string; space: string; notes?: string }[];
  title?: string;
}) {
  return (
    <figure className="my-6 overflow-hidden rounded-lg border border-border bg-card shadow-sm">
      {title && (
        <figcaption className="border-b bg-muted/60 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          {title}
        </figcaption>
      )}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead className="border-b bg-muted/40">
            <tr>
              <th className="px-4 py-2.5 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Operation
              </th>
              <th className="px-4 py-2.5 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Time
              </th>
              <th className="px-4 py-2.5 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Space
              </th>
              <th className="px-4 py-2.5 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Notes
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/60 [&_tr:nth-child(even)]:bg-muted/20">
            {rows.map((row) => (
              <tr key={row.operation} className="transition-colors hover:bg-muted/40">
                <td className="px-4 py-2.5 font-medium text-foreground">{row.operation}</td>
                <td className="px-4 py-2.5">
                  <ComplexityBadge value={row.time} />
                </td>
                <td className="px-4 py-2.5">
                  <ComplexityBadge value={row.space} />
                </td>
                <td className="px-4 py-2.5 text-sm text-muted-foreground">
                  {row.notes ?? "—"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </figure>
  );
}
