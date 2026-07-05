import { Button } from "@workspace/ui/components/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/card";
import { CategoryBarChart } from "@workspace/ui/components/category-bar-chart";
import { ChartCard } from "@workspace/ui/components/chart-card";
import { TrendChart } from "@workspace/ui/components/trend-chart";
import { ArrowUpRight, CircleDollarSign, Plus, UserCheck, Users } from "lucide-react";
import Link from "next/link";

import { RecentUsersTable } from "@/features/users/components/recent-users-table";
import { users } from "@/features/users/data";

const metrics = [
  { label: "Active users", value: "2,842", change: "+12.4%", icon: Users },
  { label: "Verified accounts", value: "2,391", change: "+8.1%", icon: UserCheck },
  { label: "Monthly revenue", value: "$48,290", change: "+6.8%", icon: CircleDollarSign },
];

const revenueData = [
  { label: "Jan", value: 28100 },
  { label: "Feb", value: 30400 },
  { label: "Mar", value: 33750 },
  { label: "Apr", value: 36100 },
  { label: "May", value: 42100 },
  { label: "Jun", value: 48290 },
];

const userGrowthData = [
  { label: "Jan", value: 182 },
  { label: "Feb", value: 236 },
  { label: "Mar", value: 291 },
  { label: "Apr", value: 318 },
  { label: "May", value: 402 },
  { label: "Jun", value: 451 },
];

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="mb-1 text-sm font-medium text-primary">Overview</p>
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">Good morning, Duc</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Here is what is happening across your workspace.
          </p>
        </div>
        <Button asChild>
          <Link href="/users/new">
            <Plus aria-hidden="true" className="size-4" />
            Add user
          </Link>
        </Button>
      </section>

      <section aria-label="Workspace metrics" className="grid gap-4 md:grid-cols-3">
        {metrics.map((metric) => (
          <Card key={metric.label}>
            <CardHeader className="flex-row items-center justify-between space-y-0 pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {metric.label}
              </CardTitle>
              <span className="grid size-9 place-items-center rounded-lg bg-primary/10 text-primary">
                <metric.icon aria-hidden="true" className="size-4" />
              </span>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-semibold tracking-tight">{metric.value}</div>
              <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
                <span className="font-medium text-emerald-600 dark:text-emerald-400">
                  {metric.change}
                </span>
                from last month
              </p>
            </CardContent>
          </Card>
        ))}
      </section>

      <section aria-label="Workspace trends" className="grid gap-4 xl:grid-cols-2">
        <ChartCard
          description="Recurring revenue during the last six months."
          summary="Monthly revenue increased from $28,100 in January to $48,290 in June, with growth in every month shown."
          title="Revenue trend"
        >
          <TrendChart data={revenueData} seriesLabel="Revenue" valueFormat="currency" />
        </ChartCard>
        <ChartCard
          description="New verified accounts by month."
          summary="New verified accounts increased from 182 in January to 451 in June."
          title="User growth"
        >
          <CategoryBarChart data={userGrowthData} seriesLabel="New users" />
        </ChartCard>
      </section>

      <Card>
        <CardHeader className="flex-row items-start justify-between gap-4">
          <div>
            <CardTitle>Recent users</CardTitle>
            <CardDescription className="mt-1.5">
              People added to the workspace during the last 30 days.
            </CardDescription>
          </div>
          <Button asChild size="sm" variant="outline">
            <Link href="/users">
              View all
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </Link>
          </Button>
        </CardHeader>
        <CardContent className="px-0 sm:px-6">
          <RecentUsersTable data={users.slice(0, 4)} />
        </CardContent>
      </Card>
    </div>
  );
}
