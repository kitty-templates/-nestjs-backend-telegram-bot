FROM oven/bun:1.1.34-alpine AS builder

WORKDIR /app

COPY package.json bun.lock ./

RUN bun install

COPY . .

RUN bun run build

FROM oven/bun:1.1.34-alpine AS runner

WORKDIR /app

COPY package.json bun.lock ./

COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/dist ./dist

CMD ["bun", "run", "start:prod"]
