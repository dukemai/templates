"use client";

import { useForm } from "@tanstack/react-form";
import { Button } from "@workspace/ui/components/button";
import { useRouter } from "next/navigation";

const inputClassName =
  "h-10 w-full rounded-lg border border-input bg-background px-3 text-sm shadow-sm outline-none transition focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50";

export function CreateUserForm() {
  const router = useRouter();
  const form = useForm({
    defaultValues: {
      name: "",
      email: "",
      role: "member",
    },
    onSubmit: async () => {
      await new Promise((resolve) => setTimeout(resolve, 400));
      router.push("/");
    },
  });

  return (
    <form
      className="space-y-6"
      onSubmit={(event) => {
        event.preventDefault();
        event.stopPropagation();
        void form.handleSubmit();
      }}
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <form.Field
          name="name"
          validators={{
            onBlur: ({ value }) =>
              value.trim().length < 2 ? "Enter the user's full name." : undefined,
          }}
        >
          {(field) => (
            <label className="grid gap-2 text-sm font-medium">
              Full name
              <input
                aria-describedby={field.state.meta.errors.length ? "name-error" : undefined}
                aria-invalid={field.state.meta.errors.length > 0}
                className={inputClassName}
                name={field.name}
                onBlur={field.handleBlur}
                onChange={(event) => field.handleChange(event.target.value)}
                placeholder="Maya Chen"
                value={field.state.value}
              />
              {field.state.meta.errors.length > 0 && (
                <span className="text-xs font-normal text-red-600" id="name-error">
                  {field.state.meta.errors.join(", ")}
                </span>
              )}
            </label>
          )}
        </form.Field>

        <form.Field
          name="email"
          validators={{
            onBlur: ({ value }) =>
              /^[^@]+@[^@]+\.[^@]+$/.test(value) ? undefined : "Enter a valid email address.",
          }}
        >
          {(field) => (
            <label className="grid gap-2 text-sm font-medium">
              Email address
              <input
                aria-describedby={field.state.meta.errors.length ? "email-error" : undefined}
                aria-invalid={field.state.meta.errors.length > 0}
                className={inputClassName}
                name={field.name}
                onBlur={field.handleBlur}
                onChange={(event) => field.handleChange(event.target.value)}
                placeholder="maya@example.com"
                type="email"
                value={field.state.value}
              />
              {field.state.meta.errors.length > 0 && (
                <span className="text-xs font-normal text-red-600" id="email-error">
                  {field.state.meta.errors.join(", ")}
                </span>
              )}
            </label>
          )}
        </form.Field>
      </div>

      <form.Field name="role">
        {(field) => (
          <label className="grid gap-2 text-sm font-medium">
            Role
            <select
              className={inputClassName}
              name={field.name}
              onBlur={field.handleBlur}
              onChange={(event) => field.handleChange(event.target.value)}
              value={field.state.value}
            >
              <option value="admin">Admin</option>
              <option value="member">Member</option>
              <option value="viewer">Viewer</option>
            </select>
            <span className="text-xs font-normal text-muted-foreground">
              Roles determine the user's initial workspace permissions.
            </span>
          </label>
        )}
      </form.Field>

      <div className="flex justify-end gap-3 border-t pt-6">
        <Button onClick={() => router.back()} type="button" variant="outline">
          Cancel
        </Button>
        <form.Subscribe selector={(state) => [state.canSubmit, state.isSubmitting]}>
          {([canSubmit, isSubmitting]) => (
            <Button disabled={!canSubmit} type="submit">
              {isSubmitting ? "Creating…" : "Create user"}
            </Button>
          )}
        </form.Subscribe>
      </div>
    </form>
  );
}
