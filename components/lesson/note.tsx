import { Info } from "lucide-react";

export function Note({
  title = "Note",
  children,
}: {
  title?: string;
  children: React.ReactNode;
}) {
  return (
    <aside
      className="my-6 flex gap-3.5 rounded-lg border border-primary/20 bg-primary/5 p-5"
      role="note"
    >
      <Info className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />
      <div>
        <p className="text-base font-semibold text-foreground">{title}</p>
        <div className="mt-1.5 text-base leading-[1.7] text-muted-foreground">{children}</div>
      </div>
    </aside>
  );
}
