"use client";

import { DataTable, type PaginationState } from "@workspace/ui/components/data-table";
import { DataTableToolbar } from "@workspace/ui/components/data-table-toolbar";
import { useMemo, useState } from "react";

import { userColumns } from "@/features/users/components/user-columns";
import type { UserRecord } from "@/features/users/data";

export function UsersDirectory({ data }: { data: UserRecord[] }) {
  const [search, setSearch] = useState("");
  const [pagination, setPagination] = useState<PaginationState>({ pageIndex: 0, pageSize: 5 });
  const filteredData = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return data;
    return data.filter((user) =>
      [user.name, user.email, user.organization, user.role, user.status].some((value) =>
        value.toLowerCase().includes(query),
      ),
    );
  }, [data, search]);

  return (
    <div className="overflow-hidden rounded-xl border bg-card">
      <DataTableToolbar
        onSearchChange={(value) => {
          setSearch(value);
          setPagination((current) => ({ ...current, pageIndex: 0 }));
        }}
        search={search}
        searchLabel="Search people"
        searchPlaceholder="Search people, roles, or organizations…"
      />
      <div className="-m-px">
        <DataTable
          columns={userColumns}
          data={filteredData}
          getRowId={(row) => row.id}
          onPaginationChange={setPagination}
          pagination={pagination}
        />
      </div>
    </div>
  );
}
