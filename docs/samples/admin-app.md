# Admin application sample

The first executable template sample lives in `apps/admin`. It validates the workspace structure and provides a concrete surface from which to derive the visual style guide.

## Included patterns

- Next.js App Router application inside a pnpm and Turborepo workspace
- Shared shadcn-style primitives from `packages/ui`
- Semantic Tailwind theme tokens with light and dark modes
- Responsive application shell and route-aware navigation
- Dashboard metrics, accessible charts, and a resource table
- Searchable, sortable, paginated people directory
- TanStack Query provider with a non-zero default stale time
- TanStack Form resource-creation workflow with accessible field errors
- Separate Supabase browser and authenticated-server clients
- Feature-oriented application directories
- Biome formatting and linting, TypeScript checking, Vitest, and production builds

The sample uses static data. This is deliberate: database schema, roles, Row Level Security, and mutation-result conventions must be defined before the template presents a Supabase workflow as canonical.

## Run the sample

```sh
pnpm install
pnpm --filter admin dev
```

## Style-guide inputs

The next style-guide pass should turn the provisional visual choices into explicit rules for:

1. Brand and semantic color tokens
2. Typography scale, weights, and line lengths
3. Spacing, density, and page-width conventions
4. Radius, border, shadow, and elevation usage
5. Application shell and responsive navigation
6. Form layout, labels, help text, validation, and actions
7. Tables, filters, pagination, and bulk actions
8. Loading, empty, error, disabled, and success states
9. Icon sizing and accessible labeling
10. Keyboard focus, contrast, reduced motion, and touch targets

The style guide should cite this sample as a reference implementation, but it should remain authoritative when the sample and written rules differ.
