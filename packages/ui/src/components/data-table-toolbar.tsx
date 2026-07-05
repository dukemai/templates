"use client";

import { Button } from "@workspace/ui/components/button";
import { Input } from "@workspace/ui/components/input";
import { Search, X } from "lucide-react";
import type * as React from "react";

type DataTableToolbarProps = {
  search: string;
  onSearchChange: (value: string) => void;
  searchLabel?: string;
  searchPlaceholder?: string;
  children?: React.ReactNode;
};

export function DataTableToolbar({
  search,
  onSearchChange,
  searchLabel = "Search table",
  searchPlaceholder = "Search…",
  children,
}: DataTableToolbarProps) {
  return (
    <div className="flex flex-col gap-3 border-b p-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="relative w-full sm:max-w-sm">
        <Search
          aria-hidden="true"
          className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
        />
        <Input
          aria-label={searchLabel}
          className="pl-9 pr-9"
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder={searchPlaceholder}
          type="search"
          value={search}
        />
        {search.length > 0 && (
          <Button
            aria-label="Clear search"
            className="absolute right-1 top-1/2 size-8 -translate-y-1/2"
            onClick={() => onSearchChange("")}
            size="icon"
            type="button"
            variant="ghost"
          >
            <X aria-hidden="true" className="size-4" />
          </Button>
        )}
      </div>
      {children && <div className="flex items-center gap-2">{children}</div>}
    </div>
  );
}
