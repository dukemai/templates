"use client";

import { BarChart3, Building2, LayoutDashboard, Menu, Settings, Users } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { isCurrentPath } from "@/lib/navigation";

const navigation = [
  { name: "Overview", href: "/", icon: LayoutDashboard },
  { name: "People", href: "/users", icon: Users },
  { name: "Organizations", href: "/organizations", icon: Building2 },
  { name: "Reports", href: "/reports", icon: BarChart3 },
];

export function Navigation() {
  const pathname = usePathname();

  return (
    <>
      <nav aria-label="Primary navigation" className="flex-1 space-y-1 p-3">
        {navigation.map((item) => {
          const current = isCurrentPath(pathname, item.href);
          return (
            <Link
              aria-current={current ? "page" : undefined}
              className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                current
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
              }`}
              href={item.href}
              key={item.name}
            >
              <item.icon aria-hidden="true" className="size-4" />
              {item.name}
            </Link>
          );
        })}
      </nav>

      <div className="border-t p-3">
        <Link
          aria-current={pathname.startsWith("/settings") ? "page" : undefined}
          className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground hover:bg-accent hover:text-accent-foreground"
          href="/settings"
        >
          <Settings aria-hidden="true" className="size-4" />
          Settings
        </Link>
      </div>
    </>
  );
}

export function MobileNavigation() {
  const pathname = usePathname();

  return (
    <details className="relative lg:hidden">
      <summary className="flex cursor-pointer list-none items-center gap-2 rounded-lg px-2 py-1.5 text-sm font-semibold hover:bg-accent">
        <Menu aria-hidden="true" className="size-4" />
        Atlas Admin
      </summary>
      <nav
        aria-label="Mobile navigation"
        className="absolute left-0 top-11 z-20 w-60 space-y-1 rounded-xl border bg-card p-2 shadow-lg"
      >
        {[...navigation, { name: "Settings", href: "/settings", icon: Settings }].map((item) => {
          const current = isCurrentPath(pathname, item.href);
          return (
            <Link
              aria-current={current ? "page" : undefined}
              className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium ${
                current ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-accent"
              }`}
              href={item.href}
              key={item.name}
            >
              <item.icon aria-hidden="true" className="size-4" />
              {item.name}
            </Link>
          );
        })}
      </nav>
    </details>
  );
}
