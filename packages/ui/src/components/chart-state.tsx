import { BarChart3 } from "lucide-react";

export function ChartEmpty({
  message = "No data available for this period.",
}: {
  message?: string;
}) {
  return (
    <div className="flex h-72 flex-col items-center justify-center gap-3 rounded-lg border border-dashed text-center">
      <span className="grid size-10 place-items-center rounded-full bg-muted text-muted-foreground">
        <BarChart3 aria-hidden="true" className="size-5" />
      </span>
      <p className="text-sm text-muted-foreground">{message}</p>
    </div>
  );
}

export function ChartSkeleton() {
  return (
    <div
      aria-label="Loading chart"
      aria-live="polite"
      className="flex h-72 items-end gap-3 rounded-lg border border-dashed p-6"
      role="status"
    >
      {[42, 68, 51, 82, 64, 91, 74].map((height, index) => (
        <div
          className="flex-1 animate-pulse rounded-t bg-muted"
          // biome-ignore lint/suspicious/noArrayIndexKey: static placeholders never reorder
          key={`${height}-${index}`}
          style={{ height: `${height}%` }}
        />
      ))}
      <span className="sr-only">Loading chart</span>
    </div>
  );
}
