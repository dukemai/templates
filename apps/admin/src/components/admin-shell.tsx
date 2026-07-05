import { Button } from "@workspace/ui/components/button";
import { ChevronDown } from "lucide-react";
import Link from "next/link";

import { MobileNavigation, Navigation } from "@/components/navigation";
import { ThemeToggle } from "@/components/theme-toggle";

export function AdminShell({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="min-h-screen bg-muted/35 lg:grid lg:grid-cols-[16rem_1fr]">
      <aside className="hidden border-r bg-card lg:flex lg:flex-col">
        <div className="flex h-16 items-center border-b px-5">
          <Link className="flex items-center gap-3 font-semibold tracking-tight" href="/">
            <span className="grid size-9 place-items-center rounded-lg bg-primary text-sm font-bold text-primary-foreground">
              A
            </span>
            Atlas Admin
          </Link>
        </div>

        <Navigation />
      </aside>

      <div className="min-w-0">
        <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b bg-background/90 px-4 backdrop-blur md:px-8">
          <div>
            <MobileNavigation />
            <p className="hidden text-sm text-muted-foreground lg:block">Operations workspace</p>
          </div>
          <div className="flex items-center gap-1">
            <ThemeToggle />
            <Button className="ml-1" variant="ghost">
              <span className="grid size-7 place-items-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                DM
              </span>
              <span className="hidden sm:inline">Duc Mai</span>
              <ChevronDown aria-hidden="true" className="size-4 text-muted-foreground" />
            </Button>
          </div>
        </header>
        <main className="mx-auto w-full max-w-[96rem] p-4 md:p-8">{children}</main>
      </div>
    </div>
  );
}
