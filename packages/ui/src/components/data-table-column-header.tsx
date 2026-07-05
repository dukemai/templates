"use client";

import type { Column } from "@tanstack/react-table";
import { Button } from "@workspace/ui/components/button";
import { cn } from "@workspace/ui/lib/utils";
import { ArrowDown, ArrowUp, ChevronsUpDown } from "lucide-react";

type DataTableColumnHeaderProps<TData, TValue> = {
  column: Column<TData, TValue>;
  title: string;
  className?: string;
};

export function DataTableColumnHeader<TData, TValue>({
  column,
  title,
  className,
}: DataTableColumnHeaderProps<TData, TValue>) {
  if (!column.getCanSort()) {
    return <span className={className}>{title}</span>;
  }

  const direction = column.getIsSorted();

  return (
    <Button
      aria-label={`${title}: ${direction ? `sorted ${direction}` : "not sorted"}. Change sorting.`}
      className={cn("-ml-3 h-8 px-3", className)}
      onClick={() => column.toggleSorting(direction === "asc")}
      size="sm"
      type="button"
      variant="ghost"
    >
      {title}
      {direction === "desc" ? (
        <ArrowDown aria-hidden="true" className="size-4" />
      ) : direction === "asc" ? (
        <ArrowUp aria-hidden="true" className="size-4" />
      ) : (
        <ChevronsUpDown aria-hidden="true" className="size-4 text-muted-foreground" />
      )}
    </Button>
  );
}
