# Frontend Architecture

## Direction

`packages/web` is the active frontend and should remain the reference implementation for the template.

## State Rules

- Use Vue Query for server state.
- Use Pinia for UI and client state only.
- Route all HTTP access through `packages/web/src/api`.
- Prefer generated backend DTO types from `packages/shared-api` where they are usable.
- Keep Vuetify as the primary UI system; use Tailwind for lightweight utility styling only.

## Template Pattern

The target layering for any feature is:

1. `src/api/*.ts`: typed fetch wrappers using `apiRequest`
2. `src/composables/queries/*.ts`: Vue Query hooks and invalidation
3. `src/pages/*` and `src/components/*`: UI consuming composables directly
4. `src/stores/*`: Pinia only for local UI state, not remote persistence

## Current Status

The example app in this branch is intentionally generic. Treat the current slices as replaceable references rather than framework requirements.

## Reference Slices

- `tags`: minimal CRUD list with cards and dialogs
- `projects`: relational CRUD with filter state routed through Vue Query
- `tasks`: richer list filtering plus enum and date inputs
- `notes`: time-based records with derived query params

In all cases, the intended layering is unchanged:

- API functions in `src/api/*.ts`
- Vue Query composables in `src/composables/queries/*.ts`
- Components and pages calling composables directly
