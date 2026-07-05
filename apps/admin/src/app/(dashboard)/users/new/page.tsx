import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/card";

import { CreateUserForm } from "@/features/users/components/create-user-form";

export const metadata = { title: "Add user" };

export default function NewUserPage() {
  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <p className="mb-1 text-sm font-medium text-primary">People</p>
        <h1 className="text-2xl font-semibold tracking-tight">Add a user</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Create an account and assign initial workspace access.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Account details</CardTitle>
          <CardDescription>
            The user will receive an invitation at this email address.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <CreateUserForm />
        </CardContent>
      </Card>
    </div>
  );
}
