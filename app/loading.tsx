export default function Loading() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-10">
      <div className="h-4 w-48 animate-pulse rounded bg-muted" />
      <div className="mt-6 h-9 w-3/4 animate-pulse rounded bg-muted" />
      <div className="mt-8 space-y-3">
        <div className="h-4 animate-pulse rounded bg-muted" />
        <div className="h-4 w-11/12 animate-pulse rounded bg-muted" />
        <div className="h-4 w-2/3 animate-pulse rounded bg-muted" />
      </div>
      <div className="mt-8 h-64 animate-pulse rounded-lg border bg-muted/60" />
    </div>
  );
}
