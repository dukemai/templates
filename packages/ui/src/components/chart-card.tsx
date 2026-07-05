import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/card";
import type * as React from "react";

type ChartCardProps = {
  title: string;
  description: string;
  summary: string;
  children: React.ReactNode;
  action?: React.ReactNode;
};

export function ChartCard({ title, description, summary, children, action }: ChartCardProps) {
  return (
    <Card>
      <CardHeader className="flex-row items-start justify-between gap-4">
        <div>
          <CardTitle>{title}</CardTitle>
          <CardDescription className="mt-1.5">{description}</CardDescription>
        </div>
        {action}
      </CardHeader>
      <CardContent>
        <figure>
          <div aria-label={summary} role="img">
            {children}
          </div>
          <figcaption className="sr-only">{summary}</figcaption>
        </figure>
      </CardContent>
    </Card>
  );
}
