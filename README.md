# App Template

This branch turns the project into a reusable full-stack web app template built on:

- npm workspaces
- `packages/service`: NestJS + Fastify + Prisma backend
- `packages/web`: Vue 3 + Vite + Vuetify frontend
- `packages/shared-api`: generated OpenAPI types shared with the frontend
- `docker/` and `docker-compose.yml`: local PostgreSQL, Keycloak, and helper services

The template ships with a neutral example domain:

- `tags`: small reference CRUD slice
- `projects`: relation-backed records with filters
- `tasks`: enum fields, due dates, and list filtering
- `notes`: time-based content records
- `dashboard`: lightweight aggregated summary endpoint

The template value is the repo shape, package boundaries, API-generation flow, frontend query layer, and local development setup.

## What To Reuse

- Monorepo structure with isolated backend, frontend, and generated shared types
- Backend-first API workflow with checked-in OpenAPI output
- Frontend API wrappers and Vue Query composables
- Docker-backed local database and auth-adjacent development environment
- Shared lint, test, build, and typecheck commands at the root

## Quick Start

### 1. Install dependencies

```bash
npm install
```

### 2. Start local services

On Linux, run this once first:

```bash
echo "UID=$UID" > .env
```

Then start the local database:

```bash
docker compose up -d db
```

Keycloak uses its own dedicated PostgreSQL service, `keycloak-db`, instead of sharing the app database. The application database is seeded with lightweight template data from `docker/db/sql/app/01_init.sql`.

### 3. Configure backend env

Create `envs/service.local.env` with at least:

```bash
DATABASE_URL=postgres://postgres:postgres@localhost:5432/postgres
```

### 4. Run the backend

```bash
npm run dev:service
```

### 5. Run the frontend

```bash
npm run dev:web
```

### 6. Local URLs

- Web: `http://localhost:5173`
- Web (containerized): `http://localhost:3001`
- API: `http://localhost:3002`
- Swagger UI: `http://localhost:3002/docs`
- OpenAPI JSON: `http://localhost:3002/docs/openapi.json`

## OpenAPI Workflow

When you change backend DTOs, routes, or response shapes:

```bash
DATABASE_URL=postgres://postgres:postgres@localhost:5432/postgres npm run openapi
```

That updates:

- `packages/service/openapi.json`
- `packages/shared-api/src/generated/openapi.ts`

## Suggested Template Cleanup

If you want to spin this into a neutral starter, do the next cleanup pass in this order:

1. Replace the example `tags/projects/tasks/notes` domain with your app domain.
2. Decide whether Keycloak should remain in the default template or become optional.
3. Replace SQL bootstrap files with Prisma migrations and a seed workflow.
4. Keep the typed API and Vue Query layering unchanged.
