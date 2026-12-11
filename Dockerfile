FROM oven/bun:1.4.5 AS base

WORKDIR /app

FROM base AS build

COPY package.json ./
COPY bun.* ./
COPY frontend/package.json ./frontend/
COPY frontend/bun.* ./frontend/

ARG NODE_ENV

RUN bun install

WORKDIR /app/frontend
RUN bun install --frozen-lockfile

WORKDIR /app

COPY . .

RUN bun run build


FROM oven/bun:1.4.5 AS release

WORKDIR /app

COPY --from=build /app/package.json ./package.json
COPY --from=build /app/dist ./dist
COPY --from=build /app/frontend/dist ./frontend/dist

ENV NODE_ENV=production
EXPOSE 3000

USER bun

HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
	CMD bun -e "const response = await fetch('http://127.0.0.1:3000/api/healthz'); if (!response.ok) process.exit(1)"

CMD ["bun", "run", "start"]
