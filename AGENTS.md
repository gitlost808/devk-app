# AGENTS.md

## Purpose

This repository is a small monorepo being reshaped into a reusable web app template. It currently contains:

- `packages/service`: NestJS + Fastify + Prisma backend
- `packages/web`: Vue 3 + Vite + Vuetify frontend
- `packages/shared-api`: generated OpenAPI types consumed by the frontend
- `docker/` and `docker-compose.yml`: local PostgreSQL, Keycloak, and helper services

The current example domain is intentionally generic:

- `tags`
- `projects`
- `tasks`
- `notes`
- `dashboard`

Most useful work spans the backend API, generated types, and the frontend query layer.

## Monorepo shape

- Root `package.json` uses npm workspaces with `packages/*`.
- Root scripts delegate into package scripts.
- Keep package responsibilities separate; avoid duplicating API types or fetch logic across packages.

Important root commands:

- `npm install`
- `npm run build`
- `npm run lint`
- `npm run test`
- `npm run typecheck`
- `npm run dev:service`
- `npm run dev:web`
- `npm run openapi`

## Local runtime assumptions

- Frontend dev server: `http://localhost:5173`
- Backend API: `http://localhost:3002`
- Swagger UI: `http://localhost:3002/docs`
- Frontend proxies `/api` to the backend via Vite.
- Backend uses `DATABASE_URL` from `envs/service.local.env` in local dev.
- Docker compose provides:
  - app Postgres on `5432`
  - PGAdmin on `5000`
  - Keycloak on `8081`

The seeded local database is initialized from `docker/db/sql/app/01_init.sql`. It currently uses raw SQL bootstrap data for local development. A likely future template improvement is replacing that bootstrap path with Prisma migrations plus a seed script.

## Backend architecture

Backend entry points:

- `packages/service/src/main.ts`
- `packages/service/src/app.module.ts`

Conventions in `service`:

- API routes are exposed under the global `/api` prefix.
- Each feature lives in its own Nest module directory.
- Typical structure per feature:
  - `*.controller.ts` for HTTP contract
  - `*.service.ts` for Prisma/data logic
  - `dto/` for request DTOs
  - `*.spec.ts` for Vitest unit tests
- Validation is global via `ValidationPipe` with `whitelist`, `transform`, and `forbidNonWhitelisted`.
- Services commonly enforce existence checks and throw `NotFoundException` before updating or deleting.

Persistence:

- Prisma schema lives in `packages/service/prisma/schema.prisma`.
- Prisma models currently map onto the example app tables using `@@map(...)`.

Generated/backend-derived artifacts:

- Runtime spec: `/docs/openapi.json` from the Nest Swagger setup
- Checked-in generated spec: `packages/service/openapi.json`
- Type generation script: `packages/service/scripts/write-openapi.ts`

When changing backend DTOs, routes, or response shapes:

1. Update Nest controllers, services, and DTOs.
2. Regenerate OpenAPI with `npm run openapi`.
3. Review changes in `packages/service/openapi.json`.
4. Review regenerated types in `packages/shared-api/src/generated/openapi.ts`.
5. Update frontend API wrappers and query composables as needed.

## Frontend architecture

Frontend entry points:

- `packages/web/src/main.ts`
- `packages/web/src/App.vue`
- `packages/web/src/router/index.ts`

Routing and layouts:

- Uses file-based routing via `vue-router/auto-routes`.
- Pages live in `packages/web/src/pages`.
- Layout selection is route-meta based in `App.vue`.

Frontend state conventions:

- Use Vue Query for server state.
- Use Pinia for UI and client state only.
- Route all HTTP access through `packages/web/src/api`.
- Prefer generated DTO types from `@shared-api`.

This is also documented in `docs/frontend-migration.md`. The `tags`, `projects`, `tasks`, and `notes` slices are the current reference patterns.

Expected layering for a feature:

1. `src/api/*.ts`: typed fetch wrappers using `apiRequest`
2. `src/composables/queries/*.ts`: Vue Query hooks and invalidation
3. `src/pages/*` and `src/components/*`: UI that consumes composables directly
4. `src/stores/*`: optional Pinia state for local UI concerns only, not server persistence

Notable frontend implementation details:

- `packages/web/src/api/client.ts` is the common fetch helper and error wrapper.
- Vite alias `@shared-api` points to `../shared-api/src`.
- Auto-imports are enabled for Vue, Vue Router, Pinia, stores, and composables.
- Components are auto-registered from `src/components`.
- Vuetify is the main UI system; Tailwind is present for utility styling.

## Cross-package change workflow

For API-backed features, prefer this order:

1. Change backend DTO, controller, and service behavior.
2. Regenerate OpenAPI and shared types.
3. Update `packages/web/src/api/...`.
4. Update `packages/web/src/composables/queries/...`.
5. Update pages and components.
6. Add or adjust tests in the affected package or packages.

Avoid:

- hand-maintaining duplicate frontend types when generated types are usable
- fetching directly from Vue components
- putting remote data lifecycle into Pinia stores

## Testing and verification

Repo-level:

- `npm run test`
- `npm run lint`
- `npm run typecheck`

Package-level:

- `npm run test --workspace @app-template/service`
- `npm run test --workspace @app-template/web`
- `npm run lint --workspace @app-template/service`
- `npm run lint --workspace @app-template/web`
- `npm run typecheck --workspace @app-template/web`

Current tests are mostly focused unit tests, not large integration coverage. When changing behavior, add narrow tests close to the affected slice.

## High-value files to inspect first

- `README.md`
- `docs/frontend-migration.md`
- `packages/service/src/app.module.ts`
- `packages/service/prisma/schema.prisma`
- `packages/service/scripts/write-openapi.ts`
- `packages/web/src/api/client.ts`
- `packages/web/src/composables/queries/useTags.ts`
- `packages/web/src/composables/queries/useProjects.ts`
- `packages/web/src/pages/tags.vue`
- `packages/web/src/pages/tasks.vue`
- `packages/web/vite.config.ts`

## Editing guidance for agents

- Keep package boundaries clean.
- Treat `packages/shared-api/src/generated/openapi.ts` as generated; do not hand-edit it unless explicitly required.
- Preserve the current frontend direction: Vue Query for server state, Pinia for local state.
- Prefer following the `tags` slice for simple CRUD, `projects` for relational CRUD, and `tasks` for filtered list views.
- If you change route structure, remember routing is file-based.
