#!/bin/sh
set -eu

echo "==> Bun version"
bun --version

echo "==> Node version"
node --version

echo "==> Install dependencies"
bun install

echo "==> Linting"
bun run lint

echo "==> Formatting check"
bun run format

echo "==> NestJS Build"
bun run build

echo "==> CI checks finished"
