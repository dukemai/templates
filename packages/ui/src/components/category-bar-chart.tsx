"use client";

import { ChartTooltipContent } from "@workspace/ui/components/chart";
import { formatCompactNumber, formatCurrency, formatPercent } from "@workspace/ui/lib/formatters";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

export type CategoryBarChartDatum = {
  label: string;
  value: number;
};

type CategoryBarChartProps = {
  data: CategoryBarChartDatum[];
  seriesLabel: string;
  valueFormat?: "compact" | "currency" | "percent";
};

export function CategoryBarChart({
  data,
  seriesLabel,
  valueFormat = "compact",
}: CategoryBarChartProps) {
  const valueFormatter = (value: number) => {
    if (valueFormat === "currency") return formatCurrency(value);
    if (valueFormat === "percent") return formatPercent(value);
    return formatCompactNumber(value);
  };
  return (
    <div className="h-72 w-full">
      <ResponsiveContainer height="100%" width="100%">
        <BarChart accessibilityLayer data={data} margin={{ left: 0, right: 8, top: 8 }}>
          <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" vertical={false} />
          <XAxis
            axisLine={false}
            dataKey="label"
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
            cursor={{ fill: "var(--muted)", opacity: 0.5 }}
          />
          <Bar dataKey="value" fill="var(--chart-2)" name={seriesLabel} radius={[5, 5, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
