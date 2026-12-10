# AGENTS.md

## Commands

- Install dependencies: `pnpm install`
- Run the development server: `pnpm dev`
- Build for production: `pnpm build`
- Run the production server after building: `pnpm start`
- Lint: `pnpm lint`
- Type-check: `pnpm exec tsc --noEmit`
- Tests: no test script or test suite is configured; do not invent a test command.

## Architecture

- This is a Next.js 16 App Router application. Route entrypoints live under `app/`; shared UI lives under `components/`.
- Route files and layouts are server components by default. Add `"use client"` only to components that need hooks, browser APIs, Clerk client hooks, or event handlers.
- Keep server-only auth checks in server components with `auth()` from `@clerk/nextjs/server`. `/dashboard` must redirect unauthenticated users with `redirectToSignIn()`.
- `proxy.ts` owns Clerk middleware and its matcher. Update it when adding protected/API route behavior; do not duplicate middleware logic in page components.
- `ClerkProvider` and `ThemeProvider` are installed once in `app/layout.tsx`. Do not nest additional global providers in individual routes.
- Client auth forms use Clerk hooks and finalize navigation through `next/navigation`; preserve `redirect_url` handling and the `/dashboard` fallback.
- Theme state is `light | dark`, initialized from `localStorage` or `prefers-color-scheme`, then persisted under the `theme` key. Use the CSS tokens in `app/globals.css` instead of hard-coded theme colors.
- Use the `@/*` alias for root-relative imports. Keep route segments lowercase; use PascalCase for React components/types and camelCase for functions, props, and local variables. Existing component filenames use lowercase kebab-case.
- Use Tailwind utility classes for component styling. Put shared tokens, global resets, and animations in `app/globals.css`; avoid adding one-off global selectors.

## Do Not Touch

- Do not commit or expose `.env*`, Clerk credentials, API keys, tokens, or files under `.clerk/`.
- Do not edit generated `.next/`, `out/`, `build/`, `next-env.d.ts`, or `*.tsbuildinfo` files.
- Do not edit `pnpm-lock.yaml` manually or switch package managers; update it only through the intended pnpm install/update operation.
- Do not remove the Clerk middleware matcher, provider setup, analytics, or speed-insights integration without replacing the behavior intentionally.
- Do not add dependencies or route-level state stores when an existing Next.js, Clerk, React, or provider pattern already covers the need.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
