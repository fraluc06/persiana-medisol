# syntax=docker/dockerfile:1

FROM node:22-alpine AS build
WORKDIR /app

RUN --mount=type=bind,source=package.json,target=package.json \
    --mount=type=bind,source=package-lock.json,target=package-lock.json \
    --mount=type=cache,target=/root/.npm \
    npm ci

COPY . .
RUN npm run build

FROM caddy:2.11-alpine AS runtime
RUN addgroup -S -g 1001 appgroup && \
    adduser -S -u 1001 -G appgroup appuser
COPY --link Caddyfile /etc/caddy/Caddyfile
COPY --link --from=build --chown=1001:1001 /app/dist /srv

USER appuser
EXPOSE 8080

CMD ["caddy", "run", "--config", "/etc/caddy/Caddyfile", "--adapter", "caddyfile"]
