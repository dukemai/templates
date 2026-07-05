import { Button } from "@workspace/ui/components/button";
import { Card, CardContent } from "@workspace/ui/components/card";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export function PlaceholderPage({ eyebrow, title }: Readonly<{ eyebrow: string; title: string }>) {
  return (
    <div className="space-y-6">
      <div>
        <p className="mb-1 text-sm font-medium text-primary">{eyebrow}</p>
        <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          This route establishes navigation and layout behavior. Its resource pattern will be added
          when the template grows beyond the reference workflow.
        </p>
      </div>
      <Card>
        <CardContent className="flex min-h-64 flex-col items-center justify-center gap-4 text-center">
          <div className="grid size-12 place-items-center rounded-full bg-primary/10 text-primary">
            <span className="text-lg font-semibold">{title.slice(0, 1)}</span>
          </div>
          <div>
            <p className="font-medium">Ready for its first feature</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Keep route composition here and domain behavior inside a feature directory.
            </p>
          </div>
          <Button asChild size="sm" variant="outline">
            <Link href="/">
              <ArrowLeft aria-hidden="true" className="size-4" />
              Back to overview
            </Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
