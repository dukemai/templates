"use client";

import { Badge } from "@workspace/ui/components/badge";
import type { ColumnDef } from "@workspace/ui/components/data-table";
import { DataTableColumnHeader } from "@workspace/ui/components/data-table-column-header";

import type { UserRecord } from "@/features/users/data";

export const userColumns: ColumnDef<UserRecord>[] = [
  {
    accessorKey: "name",
    header: ({ column }) => <DataTableColumnHeader column={column} title="User" />,
    cell: ({ row }) => (
      <div>
        <div className="font-medium">{row.original.name}</div>
        <div className="text-xs text-muted-foreground">{row.original.email}</div>
      </div>
    ),
  },
  {
    accessorKey: "organization",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Organization" />,
  },
  {
    accessorKey: "role",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Role" />,
  },
  {
    accessorKey: "status",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Status" />,
    cell: ({ row }) => {
      const status = row.original.status;
      return (
        <Badge
          variant={status === "Active" ? "success" : status === "Invited" ? "secondary" : "outline"}
        >
          {status}
        </Badge>
      );
    },
  },
  {
    accessorKey: "joinedAt",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Joined" />,
    cell: ({ row }) =>
      new Intl.DateTimeFormat("en", { dateStyle: "medium" }).format(
        new Date(row.original.joinedAt),
      ),
  },
];
