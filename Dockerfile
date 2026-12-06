FROM oven/bun:latest AS base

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


FROM oven/bun:latest AS release

WORKDIR /app

COPY --from=build /app/package.json ./package.json
COPY --from=build /app/dist ./dist
COPY --from=build /app/frontend/dist ./frontend/dist

CMD ["bun", "run", "start"]
