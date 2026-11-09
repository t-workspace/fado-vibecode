FROM node:24-alpine AS base
WORKDIR /app
COPY . .
RUN corepack enable && pnpm install --frozen-lockfile && SKIP_ENV_VALIDATION=1 pnpm build
CMD ["sh", "docker/entrypoint.sh"]
