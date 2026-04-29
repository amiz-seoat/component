# Minimal Ride-Share Style Monorepo

This project is a simplified clone of the `ride-share` monorepo architecture:

- `apps/web`: Next.js app
- `packages/ui`: shared UI and global Tailwind styles
- `packages/api`: Express API
- `packages/db`: Drizzle ORM + SQLite
- `packages/eslint-config`: shared ESLint flat configs
- `packages/typescript-config`: shared TypeScript configs

## Prerequisites

- Node.js 18+
- Corepack enabled for pnpm (`corepack enable`)

## Setup

```bash
corepack prepare pnpm@9.0.0 --activate
corepack pnpm install
```

## Development

Run web app and API in separate terminals:

```bash
corepack pnpm --filter @repo/api dev
corepack pnpm --filter @repo/web dev
```

Set app API URL (optional default is `http://localhost:3005`):

```bash
# apps/web/.env.local
NEXT_PUBLIC_API_URL=http://localhost:3005
```

## Workspace Commands

```bash
corepack pnpm dev
corepack pnpm build
corepack pnpm lint
corepack pnpm check-types
```
