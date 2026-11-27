# Production image for self-hosting (UCSC server). Used by docker-compose.prod.yml.
#   target "runner"  → small image that serves the site (Next.js standalone output)
#   target "builder" → full source + dependencies, for one-off commands
#                      (npm run seed / migrate / reset-password) via the `tools` service

# Node.js 26 = current Active LTS ("Lithium"). The 26-alpine tag picks up LTS security
# patches on every rebuild; keep it in step with "engines" in package.json.
FROM node:26-alpine AS base
RUN apk add --no-cache libc6-compat
WORKDIR /app

# ---- dependencies --------------------------------------------------------------
FROM base AS deps
# .npmrc carries legacy-peer-deps=true (required by the Payload template)
COPY package.json package-lock.json .npmrc ./
RUN npm ci --no-audit --no-fund

# ---- build -----------------------------------------------------------------------
FROM base AS builder
COPY --from=deps /app/node_modules ./node_modules
COPY . .
# NEXT_PUBLIC_* values are baked into the browser bundle at build time.
ARG NEXT_PUBLIC_SITE_URL
ENV NEXT_PUBLIC_SITE_URL=$NEXT_PUBLIC_SITE_URL \
    NEXT_TELEMETRY_DISABLED=1 \
    NEXT_OUTPUT=standalone
RUN npm run build

# ---- runtime ---------------------------------------------------------------------
FROM base AS runner
ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    PORT=3000 \
    HOSTNAME=0.0.0.0 \
    MEDIA_DIR=/app/media \
    MIGRATE_ON_START=true

RUN addgroup --system --gid 1001 nodejs && adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
# Uploads live in a volume mounted here; create it owned by the app user.
RUN mkdir -p /app/media && chown nextjs:nodejs /app/media

USER nextjs
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=10s --start-period=60s --retries=3 \
  CMD wget -qO /dev/null http://127.0.0.1:3000/ || exit 1

# Pending database migrations run automatically on start (prodMigrations).
CMD ["node", "server.js"]
