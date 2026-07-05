# Data table

The shared data-table toolkit combines semantic table primitives with TanStack Table behavior. It standardizes rendering and controls without hiding resource-specific behavior behind a large configuration object.

## Shared components

- `DataTable` renders columns, rows, empty states, sorting, and pagination.
- `DataTableColumnHeader` provides accessible sorting controls.
- `DataTableToolbar` provides search placement and space for feature-owned filters and actions.
- `DataTablePagination` announces the visible range and provides labeled navigation controls.
- `DataTableSkeleton` provides a stable loading layout.

## Ownership

Shared UI owns structure, interaction affordances, responsive overflow, and visual states. Each feature owns its column definitions, cell formatting, row actions, filters, query keys, and authorization.

## Data rules

- Use client-side sorting, filtering, and pagination only for small, fully loaded datasets.
- Use controlled `sorting` and `pagination` state with `manualSorting` and `manualPagination` for server-backed resources.
- Include sorting, filtering, and pagination values in the TanStack Query key.
- Reset the page index when a filter changes.
- Do not combine server pagination with client-only sorting or filtering.
- Put shareable filter state in URL parameters.
- Supply a stable `getRowId`; never rely on the visible row index for mutations or selection.

## Accessibility

- Sorting controls expose the column name and current direction.
- Pagination controls have explicit accessible names and announce the visible row range.
- Empty and loading states remain inside the table region.
- Tables scroll within their own container on narrow screens rather than widening the page.
- Row actions must be keyboard reachable and must not depend on hover visibility.

The people directory in `apps/admin` is the reference implementation.

