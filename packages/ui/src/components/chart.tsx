"use client";

import type { TooltipContentProps, TooltipValueType } from "recharts";

type ChartTooltipContentProps = TooltipContentProps<TooltipValueType, number | string> & {
  valueFormatter?: (value: number) => string;
};

export function ChartTooltipContent({
  active,
  label,
  payload,
  valueFormatter = (value) => String(value),
}: ChartTooltipContentProps) {
  if (!active || !payload?.length) {
    return null;
  }

  return (
    <div className="min-w-36 rounded-lg border bg-card px-3 py-2 text-sm shadow-lg">
      <p className="mb-1 text-xs font-medium text-muted-foreground">{String(label)}</p>
      {payload.map((item) => (
        <div
          className="flex items-center justify-between gap-4"
          key={`${item.name}-${item.dataKey}`}
        >
          <span className="flex items-center gap-2 text-muted-foreground">
            <span
              aria-hidden="true"
              className="size-2 rounded-full"
              style={{ backgroundColor: item.color }}
            />
            {item.name}
          </span>
          <span className="font-mono font-medium tabular-nums">
            {valueFormatter(Number(item.value))}
          </span>
        </div>
      ))}
    </div>
  );
}
