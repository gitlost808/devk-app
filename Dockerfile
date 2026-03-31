FROM node:lts-alpine AS service-deps

USER node

RUN mkdir -p /home/node/monorepo
WORKDIR /home/node/monorepo

COPY --chown=node package*.json ./
COPY --chown=node packages/service/package*.json ./packages/service/

RUN npm ci --workspace @app-template/service --include-workspace-root=false

FROM node:lts-alpine AS service-prod-deps

USER node

RUN mkdir -p /home/node/monorepo
WORKDIR /home/node/monorepo

COPY --chown=node package*.json ./
COPY --chown=node packages/service/package*.json ./packages/service/

RUN npm ci --omit=dev --workspace @app-template/service --include-workspace-root=false

FROM service-deps AS service-builder

WORKDIR /home/node/monorepo/packages/service
ARG DATABASE_URL=postgres://postgres:postgres@db:5432/postgres
ENV DATABASE_URL=${DATABASE_URL}
COPY --chown=node packages/service/ ./
RUN npm run prisma:generate && npm run build

FROM service-prod-deps AS service-runtime-deps

COPY --from=service-builder /home/node/monorepo/node_modules/@prisma/client /home/node/monorepo/node_modules/@prisma/client
COPY --from=service-builder /home/node/monorepo/node_modules/.prisma /home/node/monorepo/node_modules/.prisma

FROM node:lts-alpine AS service-runner

USER node
WORKDIR /service

COPY --from=service-deps /home/node/monorepo/packages/service/package.json ./
COPY --from=service-runtime-deps /home/node/monorepo/node_modules/ ./node_modules/
COPY --from=service-builder /home/node/monorepo/packages/service/dist ./dist
COPY --from=service-builder /home/node/monorepo/packages/service/prisma ./prisma

ENV HOST=0.0.0.0 PORT=3002
EXPOSE ${PORT}

CMD ["node", "dist/main.js"]

FROM node:lts-alpine AS web-deps

USER node

RUN mkdir -p /home/node/monorepo
WORKDIR /home/node/monorepo

COPY --chown=node package*.json ./
COPY --chown=node packages/web/package*.json ./packages/web/
COPY --chown=node packages/shared-api/package*.json ./packages/shared-api/

RUN npm ci --workspace @app-template/web --include-workspace-root=false

FROM web-deps AS web-builder

WORKDIR /home/node/monorepo/packages/web
COPY --chown=node packages/shared-api/ ../shared-api/
COPY --chown=node packages/web/ ./
RUN npm run build

FROM nginx:alpine AS web-runner

COPY --from=web-builder /home/node/monorepo/packages/web/dist /usr/share/nginx/html
COPY docker/nginx/web.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
