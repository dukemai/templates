# UI component foundation

## Status

Parked for later investigation. Tailwind CSS and shadcn/ui are the provisional default for the first templates.

## Context

Generated projects need high-quality, customizable, accessible components while keeping engineering focused on business functionality. shadcn/ui maximizes source ownership and visual control, but that ownership may create more component maintenance than a batteries-included library.

## Candidates

### shadcn/ui with Tailwind CSS

Strongest customization and source ownership. Fits bespoke product interfaces and the existing Tailwind preference. The principal risk is spending too much time maintaining, composing, and testing component code.

### Mantine

Broad, batteries-included component and hooks ecosystem with CSS-variable theming. It may reduce interface plumbing across both admin and customer applications, but would replace Tailwind as the primary styling model.

### Material UI

Mature choice for dense administrative applications, particularly advanced data grids and enterprise controls. The principal tradeoffs are its stronger visual identity, deeper customization model, and the packaging of some advanced components outside the core library.

### Chakra UI

Accessible, general-purpose components with a flexible styling model. It should be reconsidered if shadcn maintenance becomes costly but Mantine or Material UI prove too opinionated.

### Radix Themes

Polished accessible components with straightforward theme configuration. Its narrower component coverage and more constrained deep customization may limit it for complex administrative products.

## Evaluation trigger

Revisit this decision after the first substantial admin application or earlier if any of these conditions occur:

- Repeated accessibility defects in shared components
- Excessive time spent assembling common controls
- Significant duplication between admin and customer applications
- A need for advanced grids, date controls, trees, or other complex widgets
- Frequent breakage while updating copied component source

## Comparison spike

Build the same representative workflow with shadcn/ui and the leading alternative:

1. Responsive admin shell with sidebar navigation.
2. Filterable, sortable, paginated data table.
3. Create and edit dialog using the selected form pattern.
4. Validation and server-error presentation.
5. Loading, empty, error, and success states.
6. Light and dark themes with a small brand override.
7. Keyboard-only operation and automated accessibility checks.

Compare implementation time, source size, customization effort, accessibility results, bundle impact, dependency maintenance, and developer experience. Record the outcome as an architecture decision before changing the template default.

