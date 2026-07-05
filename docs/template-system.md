# Template system

The template system composes application archetypes and shared capabilities into a consistent monorepo. It avoids maintaining a separate copy of the entire stack for every project shape.

## Initial template families

### Admin

An authenticated operational application with a sidebar shell, role-aware navigation, data tables, filtering, pagination, CRUD forms, confirmation flows, and complete loading, empty, and error states.

### Customer web

An authenticated customer-facing product with onboarding, account and organization settings, product navigation, dashboards, and responsive application layouts.

### Public web

A public website optimized for content, metadata, search visibility, pricing, and conversion flows. It is a separate archetype because its rendering, navigation, and content concerns differ from an authenticated product.

## Supported compositions

The first supported project compositions are:

1. `admin` — an admin application with Supabase.
2. `customer-web` — an authenticated customer application with Supabase.
3. `full-product` — admin and customer applications in one monorepo.

Public web support can be added without changing the underlying model.

## Artifact responsibilities

### Template manifest

The reusable `template.yaml` declares supported choices and defaults:

```yaml
schema_version: 1

template:
  name: fullstack-product
  version: "1.0.0"
  description: Full-stack product monorepo

supports:
  applications:
    - admin
    - customer-web
    - public-web

defaults:
  applications:
    - admin
    - customer-web

  workspace:
    package_manager: pnpm
    task_runner: turbo

  stack:
    language: typescript
    framework: nextjs
    router: app-router
    styling: tailwind
    components: shadcn-ui

  ui:
    shared_package: packages/ui
    theming: css-variables
    dark_mode: true
    rsc: true

  tooling:
    formatter: biome
    linter: biome
    unit_tests: vitest
    end_to_end_tests: playwright

  libraries:
    client_data: tanstack-query
    forms: tanstack-form
    tables: tanstack-table
    charts: recharts

  services:
    supabase:
      database: true
      auth: true
      storage: false
```

### Project profile

The generated `project.profile.yaml` records the resolved choices and application paths for one project. See [Project profile](project-profile.md).

### Scaffold skill

The scaffold skill interprets the manifest and requested options, creates the workspace, writes the resolved project profile, and verifies the generated project.

### Native configuration

Detailed settings remain in native files such as `turbo.json`, `biome.json`, `next.config.ts`, and tool-specific test configuration. The manifests identify choices; they do not replace native configuration.

## Default monorepo layout

```text
apps/
  admin/
  web/
packages/
  auth/
  config/
  database/
  query/
  ui/
  validation/
docs/
```

Applications own their product features. Shared packages contain stable infrastructure, low-level UI, schemas, authentication helpers, and configuration. A feature should not move into a shared package merely because two applications currently contain similar code.
