"use client";

import { DataTable } from "@workspace/ui/components/data-table";

import { userColumns } from "@/features/users/components/user-columns";
import type { UserRecord } from "@/features/users/data";

export function RecentUsersTable({ data }: { data: UserRecord[] }) {
  return (
    <DataTable
      columns={userColumns.slice(0, 4)}
      data={data}
      getRowId={(row) => row.id}
      showPagination={false}
    />
  );
}
