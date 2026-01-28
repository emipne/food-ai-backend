# Copilot / AI Agent Instructions — food-ai-backend

This short guide gives actionable, repository-specific instructions to help an AI agent be immediately productive.

1) Big picture
- Small TypeScript Express backend. Entry: `src/server.ts` — mounts routes and uses `dotenv`.
- Auth area is centralized under `src/auth/*` (routes, controller, middleware).
- Database access is expected via `src/db.ts` (the project imports `pool` from `../db` in `auth.controller.ts`).

2) Key files and components
- `src/server.ts`: sets up Express, JSON body parsing, health endpoint, and mounts `/auth` routes.
- `src/auth/auth.routes.ts`: routes for `/register`, `/login`, and authenticated `/me`.
- `src/auth/auth.controller.ts`: user registration and login logic; uses `bcrypt`, `jsonwebtoken`, and `pool` for DB queries.
- `src/auth/auth.middleware.ts`: `requireAuth` reads `Authorization: Bearer <token>` and sets `req.userId` after verifying `JWT_SECRET`.
- `src/db.ts`: expected to export `pool` (a `pg` Pool). This file is currently empty and is the correct place to implement DB connection logic.

3) Environment & run commands (discoverable defaults)
- Environment: uses `dotenv` in `src/server.ts`. Important env vars: `JWT_SECRET`, `DATABASE_URL` (or individual DB vars), and optional `PORT`.
- No `start`/`dev` scripts are present in `package.json`. Use these observed dev approaches:
  - Run once with `npx ts-node src/server.ts`.
  - Watch mode with nodemon: `npx nodemon --watch src --exec "npx ts-node" src/server.ts`.

4) Code patterns & conventions (project-specific)
- CommonJS/ES interop: `tsconfig.json` uses `module: CommonJS` and `esModuleInterop: true` — prefer default imports (e.g. `import express from "express"`).
- DB usage: controllers call `pool.query(sql, params)` directly (see `auth.controller.ts`). When adding queries, follow the same parameterized `$1, $2` pattern.
- Error handling is simple and endpoint-specific (status codes and small JSON errors). Do not introduce global error-handling unless coordinated.
- Authentication: JWTs carry `{ userId }`. Middleware assigns `req.userId` (untyped) — be conservative when changing request shapes.

5) Tests & scripts
- There are no tests or test scripts. Avoid adding test frameworks without discussing with the maintainer.

6) Integration points & dependencies
- PostgreSQL via `pg` package; `src/db.ts` should create and export a `Pool` instance named `pool`.
- `bcrypt`, `jsonwebtoken`, `uuid` are used in `auth.controller.ts`.

7) Suggested safe tasks for an AI agent
- Implement `src/db.ts` by exporting a `Pool` using `process.env.DATABASE_URL` and reuse `pool` in controllers.
- Add a minimal `npm run dev` script if asked, but prefer a PR describing the change.
- Add input validation only within the existing controller boundaries (e.g. check `email`/`password` in `register`).

8) When you need maintainer guidance
- Confirm desired DB connection pattern (single `pool` export vs per-module connections).
- Confirm acceptance for adding scripts, CI, or tests.

References (examples):
- `src/server.ts`
- `src/auth/auth.routes.ts`
- `src/auth/auth.controller.ts`
- `src/auth/auth.middleware.ts`
- `src/db.ts` (placeholder for DB pool)

If any section is unclear or you'd like the instructions tuned toward tests, CI, or expanding scope, tell me which area to refine.
