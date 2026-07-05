"use client";

import { ChartTooltipContent } from "@workspace/ui/components/chart";
import { formatCompactNumber, formatCurrency, formatPercent } from "@workspace/ui/lib/formatters";
import { useId } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

export type TrendChartDatum = {
  label: string;
  value: number;
};

type TrendChartProps = {
  data: TrendChartDatum[];
  seriesLabel: string;
  valueFormat?: "compact" | "currency" | "percent";
};

export function TrendChart({ data, seriesLabel, valueFormat = "compact" }: TrendChartProps) {
  const gradientId = useId().replaceAll(":", "");
  const valueFormatter = (value: number) => {
    if (valueFormat === "currency") return formatCurrency(value);
    if (valueFormat === "percent") return formatPercent(value);
    return formatCompactNumber(value);
  };
  return (
    <div className="h-72 w-full">
      <ResponsiveContainer height="100%" width="100%">
        <AreaChart accessibilityLayer data={data} margin={{ left: 0, right: 8, top: 8 }}>
          <defs>
            <linearGradient id={gradientId} x1="0" x2="0" y1="0" y2="1">
              <stop offset="5%" stopColor="var(--chart-1)" stopOpacity={0.28} />
              <stop offset="95%" stopColor="var(--chart-1)" stopOpacity={0.02} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" vertical={false} />
          <XAxis
            axisLine={false}
            dataKey="label"
            minTickGap={24}
            tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
            tickLine={false}
            tickMargin={10}
          />
          <YAxis
            axisLine={false}
            tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
            tickFormatter={valueFormatter}
            tickLine={false}
            width={valueFormat === "currency" ? 64 : 42}
          />
          <Tooltip
            content={(props) => <ChartTooltipContent {...props} valueFormatter={valueFormatter} />}
            cursor={{ stroke: "var(--border)" }}
          />
          <Area
            dataKey="value"
            fill={`url(#${gradientId})`}
            name={seriesLabel}
            stroke="var(--chart-1)"
            strokeWidth={2}
            type="monotone"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
