# Charts

The shared chart toolkit uses Recharts for rendering and shadcn-style composition for cards, tooltips, themes, and states.

## Initial patterns

- `TrendChart` displays time-series values as a line and area.
- `CategoryBarChart` compares discrete categories.
- `ChartCard` provides the required title, description, and textual summary.
- `ChartTooltipContent` provides consistent labels and number formatting.
- `ChartEmpty` and `ChartSkeleton` cover unavailable and loading states.
- Shared formatters cover compact numbers, currency, and percentages.

Add new chart patterns as focused components. Do not create a single `Chart` component with a large `type` switch, and do not wrap every Recharts option.

## Data and formatting rules

- Pass serializable data and format presets across the Server Component boundary; do not pass formatter functions into client charts.
- Use `compact`, `currency`, or `percent` value formats unless a feature has a documented domain-specific format.
- Keep a stable explicit chart height so responsive measurement works on first render.
- Use line charts for trends, bars for category comparisons, and part-to-whole charts only when the number of segments is small.
- Start axes at zero for bar charts unless the visualization clearly discloses a justified exception.
- Avoid chart decoration that does not communicate information.

## Accessibility

- Every chart uses Recharts' accessibility layer.
- Every chart card supplies a concise textual summary of its main conclusion.
- Color is never the only way to identify a series or status.
- Tooltips supplement visible axes and labels; they are not the sole source of important values.
- Respect reduced-motion preferences when animation is introduced.
- Provide a table or downloadable data when users need exact values beyond the chart's purpose.

The revenue and user-growth charts on the admin overview are the reference implementations.

