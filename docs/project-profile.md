# Project profile

The project profile is a declarative description of a generated project. It records what the project is, which template created it, the technologies it uses, and the common commands and directories that automation can rely on.

The profile describes the resulting project. It is not the reusable template definition. The template manifest declares what can be generated, while the scaffold skill generates files, resolves selections into this profile, and verifies the setup.

## Initial profile

```yaml
schema_version: 1

project:
  name: example-product
  description: Example full-stack product
  kind: monorepo

template:
  name: fullstack-product
  version: "1.0.0"

applications:
  admin:
    path: apps/admin
    archetype: admin
  web:
    path: apps/web
    archetype: customer-web

workspace:
  package_manager: pnpm
  package_manager_version: "10"
  task_runner: turbo

stack:
  language: typescript
  framework: nextjs
  router: app-router
  runtime: node
  runtime_version: "24"
  styling: tailwind
  components: shadcn-ui
  database:
    engine: postgres
    provider: supabase

ui:
  shared_package: packages/ui
  theming: css-variables
  dark_mode: true
  rsc: true

services:
  supabase:
    auth: true
    storage: true
    realtime: false
    edge_functions: false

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

commands:
  setup: pnpm install
  dev: pnpm dev
  check: pnpm check
  test: pnpm test
  build: pnpm build

structure:
  applications: apps
  shared_packages: packages
  documentation: docs
```

## Sections

### `schema_version`

Identifies the version of the project-profile format. It evolves independently from individual templates.

### `project`

Contains the project's identity and category. The `kind` value expresses the broad project shape, such as `service`, `web-app`, `library`, `cli`, or `monorepo`.

### `template`

Records the template recipe and version used to create the project. This makes generated projects reproducible and gives future upgrade tooling a known starting point.

The template version is separate from `schema_version`: changing the profile format does not necessarily change a template, and changing a template does not necessarily change the profile format.

### `applications`

Lists the deployable applications selected for the monorepo. Each entry records its path and archetype, such as `admin`, `customer-web`, or `public-web`. Applications describe actual projects; directory conventions remain under `structure`.

### `workspace`

Describes how the monorepo is managed. pnpm provides package workspaces and dependency linking, while Turborepo provides task orchestration and caching.

### `stack`

Lists the primary technologies and versions that define the applications. Versions that affect reproducibility, such as the runtime, should be explicit.

For managed databases, the underlying database engine and its provider are recorded separately. For example, Supabase provides PostgreSQL, so projects can retain PostgreSQL conventions while still identifying the platform that manages it.

### `ui`

Records shared interface conventions that affect generated application structure. The initial templates use a shared shadcn/ui package, semantic CSS-variable theming, dark-mode support, and React Server Component-compatible component generation.

### `services`

Records external platforms and the capabilities used from them. Supabase is treated as a backend platform because it can provide authentication, storage, realtime, and edge functions in addition to PostgreSQL. A project that only uses its hosted database can omit the unused capability settings.

### `tooling`

Lists development tools selected by the template, such as the formatter, linter, and test runners. Detailed configuration remains in each tool's native configuration file.

### `libraries`

Lists application-level libraries that establish shared implementation patterns. Unlike `tooling`, these libraries are part of the generated application runtime and influence its code architecture.

### `commands`

Provides a stable interface for developers, CI, and Codex. A consumer can set up, run, check, test, or build the project without first learning stack-specific command names.

### `structure`

Names the important directory conventions so that humans and automation can locate applications, shared packages, and documentation consistently.

## Design principles

- Keep the profile declarative; generation logic belongs in scaffold skills.
- Prefer explicit versions where they affect reproducibility.
- Keep detailed tool configuration in native configuration files.
- Describe underlying technologies separately from the services that provide them.
- Add new sections only when real projects demonstrate a shared need.
- Avoid a generic `features` section that can become an unstructured collection of unrelated settings.

## Relationship between artifacts

1. The template manifest defines supported choices and defaults for a family of projects.
2. The project profile records the resolved choices for one generated project.
3. The scaffold skill creates and verifies the project from those decisions.
