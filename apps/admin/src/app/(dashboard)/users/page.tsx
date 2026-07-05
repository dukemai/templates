import { Button } from "@workspace/ui/components/button";
import { Plus } from "lucide-react";
import Link from "next/link";

import { UsersDirectory } from "@/features/users/components/users-directory";
import { users } from "@/features/users/data";

export const metadata = { title: "People" };

export default function UsersPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="mb-1 text-sm font-medium text-primary">Directory</p>
          <h1 className="text-2xl font-semibold tracking-tight">People</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Search, sort, and manage access across the workspace.
          </p>
        </div>
        <Button asChild>
          <Link href="/users/new">
            <Plus aria-hidden="true" className="size-4" />
            Add user
          </Link>
        </Button>
      </div>
      <UsersDirectory data={users} />
    </div>
  );
}
