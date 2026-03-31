# DEVK Callback Request Prototype

This repository now contains a single-purpose full-stack prototype for the DEVK online callback form.

- `packages/service`: NestJS + Fastify API
- `packages/web`: Vue 3 + Vite + Vuetify frontend
- `packages/shared-api`: generated OpenAPI types used by the frontend

## What The App Does

- Collects callback requests from existing DEVK customers and new prospects
- Applies conditional validation on both client and server
- Includes template-ready `vue-i18n` support with German and English UI copy
- Requires privacy-policy acceptance before submission
- Stores every successful submission as an HTML file on the server
- Does not send email; another service can process the stored files later

## Run Locally

1. Install dependencies:

```bash
npm install
```

2. Start the backend:

```bash
npm run dev:service
```

3. Start the frontend:

```bash
npm run dev:web
```

4. Open:

- Web: `http://localhost:5173`
- Callback form: `http://localhost:5173/callback-request`
- API: `http://localhost:3002`
- Swagger UI: `http://localhost:3002/docs`

## Architecture

Backend:

- `POST /api/callback-requests` accepts the submission payload
- `class-validator` enforces the same rules as the UI
- `callback-request-html.ts` renders a self-contained HTML document
- `callback-request-storage.service.ts` writes the HTML file to disk

Frontend:

- `packages/web/src/pages/callback-request.vue` contains the callback form UX
- `packages/web/src/api/callbackRequests.ts` owns the typed HTTP call
- `packages/web/src/composables/queries/useCallbackRequests.ts` owns the Vue Query mutation
- `packages/web/src/plugins/i18n.ts` and `packages/web/src/i18n/messages.ts` provide reusable app-level translation support
- `/` is now a lightweight landing page for the callback flow only

Generated contract:

- `npm run openapi` refreshes `packages/service/openapi.json`
- The same command refreshes `packages/shared-api/src/generated/openapi.ts`

## Storage

Generated HTML files are written to:

```bash
packages/service/storage/callback-requests
```

Override the location with:

```bash
CALLBACK_REQUEST_STORAGE_DIR=/absolute/or/relative/path
```

The path is resolved from the backend process working directory.

## Key Decisions

- Existing customers only need customer number plus shared contact fields; new prospects provide the full personal-detail set.
- Email remains required for both paths so the sales team has a stable contact identifier.
- No database layer is used for this prototype because the requirement only asked for validated intake plus server-side HTML persistence.
- OpenAPI remains checked in so the frontend can continue using generated types instead of local duplicate DTOs.
