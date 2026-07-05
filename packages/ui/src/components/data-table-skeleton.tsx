export function DataTableSkeleton({ columns = 4, rows = 5 }: { columns?: number; rows?: number }) {
  return (
    <div
      aria-label="Loading table"
      aria-live="polite"
      className="overflow-hidden rounded-xl border"
      role="status"
    >
      <div className="border-b p-4">
        <div className="h-10 w-full max-w-sm animate-pulse rounded-lg bg-muted" />
      </div>
      <div className="divide-y">
        {Array.from({ length: rows }, (_, row) => (
          <div
            className="grid gap-4 p-4"
            // biome-ignore lint/suspicious/noArrayIndexKey: static placeholders never reorder
            key={row}
            style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
          >
            {Array.from({ length: columns }, (_, column) => (
              <div
                className="h-5 animate-pulse rounded bg-muted"
                // biome-ignore lint/suspicious/noArrayIndexKey: static placeholders never reorder
                key={column}
              />
            ))}
          </div>
        ))}
      </div>
      <span className="sr-only">Loading data</span>
    </div>
  );
}
