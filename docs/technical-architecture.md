# Technical architecture

This document tracks implementation choices shared by generated projects. Confirmed choices form the baseline; proposed patterns require agreement before becoming scaffold behavior.

## Confirmed baseline

- Monorepo package management: pnpm workspaces
- Task orchestration and caching: Turborepo
- Language: TypeScript
- Web framework: Next.js with App Router
- Styling: Tailwind CSS
- Component foundation: shadcn/ui
- Database: PostgreSQL provided by Supabase
- Authentication: Supabase Auth
- Client-side server state: TanStack Query
- Form state: TanStack Form
- Data tables: TanStack Table
- Charts: Recharts through shared shadcn-style chart components
- Formatting and linting: Biome
- Unit testing: Vitest
- End-to-end testing: Playwright

These are version-one defaults. They can change when implementation experience demonstrates that a different pattern is simpler or more reliable.

## Interface foundation

Tailwind CSS and shadcn/ui are the initial interface foundation. This is a provisional decision: it gives generated projects complete control of component source and strong customization, but its maintenance cost will be evaluated after real project use.

Shared primitives live in `packages/ui`:

```text
packages/ui/src/
  components/
  hooks/
  lib/
  styles/
```

The shared package contains low-level, product-neutral components such as buttons, inputs, dialogs, and tables. Application shells, resource tables, forms, and other feature compositions remain inside their owning application.

The interface conventions are:

- Use semantic CSS variables for color, typography, radius, and other design tokens.
- Support light and dark themes from the initial scaffold.
- Share the token vocabulary while allowing each application to override token values.
- Configure shadcn/ui for React Server Components and TypeScript.
- Resolve shared components through workspace package exports.
- Modify owned shadcn component source directly when needed instead of automatically wrapping every component.
- Promote a component into `packages/ui` only when it is product-neutral and has a stable cross-application purpose.

Alternative foundations are parked in [UI component foundation](research/ui-component-foundation.md).

Table and visualization behavior is defined in [Data table](components/data-table.md) and [Charts](components/charts.md).

## Data ownership

Next.js owns routing, layouts, initial server rendering, streaming, authentication access, and server-side data access. TanStack libraries are added where client interactivity needs state that outlives the initial server render.

Use Server Components by default for reads. Use TanStack Query when the browser must continue to own server state after rendering, including:

- Interactive filtering, sorting, and pagination
- Polling or frequent background refreshes
- Infinite lists
- Optimistic updates
- Data shared between multiple interactive components

Do not independently render the same query result in both a Server Component and a TanStack Query Client Component. Client revalidation would update only the client-owned copy. When a Client Component owns the data, the Server Component may prefetch and dehydrate that query but should not render a separate authoritative representation of it.

## Query pattern

Each feature owns its query keys and reusable query options. The same options are used for server prefetching and client fetching where possible.

```text
features/users/
  queries/
    keys.ts
    options.ts
    server.ts
```

Query keys are hierarchical and begin with the feature name. Inputs that affect a result, such as filters or pagination, must be included in the key.

```ts
export const userQueries = {
  all: ["users"] as const,
  list: (filters: UserFilters) =>
    queryOptions({
      queryKey: [...userQueries.all, "list", filters],
      queryFn: () => fetchUsers(filters),
    }),
}
```

## Mutation pattern

The default mutation boundary is deliberately mixed:

- Use Server Actions for ordinary forms and mutations tied closely to a rendered route.
- Use route handlers for Query-driven workflows, parallel requests, external consumers, or endpoints that benefit from conventional HTTP semantics.
- Use TanStack Query mutations for optimistic updates and client workflows that must invalidate or update query caches.

Every mutation validates its input on the server, authenticates the caller, relies on Supabase Row Level Security for authorization, and returns a consistent serializable result. Successful mutations either revalidate the relevant Next.js path or invalidate the relevant TanStack Query keys according to data ownership.

## Form pattern

Use native forms with Server Actions for small forms that do not need substantial client state. Use TanStack Form for non-trivial forms, including dynamic fields, multi-step flows, dependent fields, and rich client-side validation.

Client validation exists for feedback only. Every submitted value is validated again at the server boundary using a shared schema. The specific schema library remains a separate decision.

## Supabase boundaries

Generated projects provide separate Supabase clients for distinct execution contexts:

- Browser client: uses the publishable key and the current user's session.
- Server client: uses the publishable key and cookie-backed user session.
- Privileged server client: uses secret credentials and is restricted to explicitly reviewed server-only operations.

Privileged credentials must never enter a client bundle. Row Level Security is the primary authorization boundary; hiding interface elements or guarding a route is not sufficient authorization.

## Application structure

Application code is organized by feature rather than by technical file type:

```text
apps/admin/src/
  app/
  features/
    users/
      actions.ts
      queries.ts
      schema.ts
      components/
    organizations/
    audit-log/
```

The `app` directory owns routing and composition. Feature directories own domain-specific queries, mutations, validation, and interface components. Shared packages contain stable infrastructure and primitives, not application-specific features.

## Remaining decisions

Before implementing the first scaffold, the following patterns need explicit decisions and examples:

1. Shared schema and validation library.
2. URL-state conventions for filtering, sorting, and pagination.
3. Standard mutation-result and error representation.
4. Authentication roles and Row Level Security conventions.
5. Logging and observability.
6. Testing boundaries for units, database behavior, components, and full workflows.
7. Detailed package boundaries and dependency rules.

Each settled pattern should include a small reference implementation. Those examples will become inputs to the scaffold skill and verification suite.
