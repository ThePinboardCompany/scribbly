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

## Styling and Design Guidelines

### Visual direction

- Choose one clear aesthetic direction and execute it consistently (for example: minimal, editorial, technical, luxurious, playful, or industrial). Let the product and content drive the direction; avoid generic AI-generated visual defaults.
- If the request specifies a visual style, follow it precisely. If it does not, avoid defaulting to warm cream with a high-contrast serif and terracotta, near-black with a single acid accent, dense broadsheet layouts, or purple/violet gradients without a product-specific reason.
- Avoid overused gradient backgrounds, decorative gradients/orbs/blobs, decorative stats or icons that do not help users, generic “big number + small label” heroes, and numbered markers for content that is not a real sequence.
- Spend visual emphasis on one memorable signature element and keep the rest of the interface supportive. Remove details that are purely decorative and do not strengthen the design.
- Use images when they add meaningful context or improve the experience. Generate real assets rather than leaving placeholders. Never use emoji as icons. Use the project’s existing icon library and keep icon sizing consistent (typically 16, 20, or 24px).

### Color and typography

- Use exactly 3–5 colors total: one primary brand color, 2–3 neutrals, and at most 1–2 accents. Do not exceed five colors without explicit user permission.
- Define and use semantic color tokens in `app/globals.css`; avoid direct color utility classes such as `text-white`, `bg-white`, and `bg-black`. When changing a surface color, ensure its text color is also explicitly set for accessible contrast.
- Use no more than two font families: one for headings and one for body text. Avoid decorative body fonts and text smaller than 14px.
- Keep body copy line-height between 1.4 and 1.6 (`leading-relaxed` or `leading-6` in Tailwind).
- In Next.js, configure fonts in the root `app/layout.tsx` with `next/font` and keep `app/globals.css` theme declarations in sync. Use the `font-sans`, `font-serif`, and `font-mono` utility classes where appropriate; do not add extra font families beyond the two-family limit.
- Wrap titles and important copy in `text-balance` or `text-pretty` for readable line breaks.

### Layout and responsive behavior

- Design mobile-first, then add responsive enhancements with Tailwind breakpoints.
- Prefer Flexbox for most layouts. Use CSS Grid only for genuinely two-dimensional layouts. Avoid floats and absolute positioning unless the design requires them.
- Prefer Tailwind’s spacing scale (`p-4`, `gap-4`, etc.) over arbitrary pixel values. Use `gap-*` for layout spacing; do not combine margin/padding spacing with `gap` on the same element. Do not use `space-*` utilities.
- Use semantic HTML and accessible interaction patterns. Ensure visible keyboard focus, correct labels and ARIA attributes, and sufficient text/surface contrast.

### Tailwind and project theme

- Follow the installed Tailwind major version. Tailwind v4 uses `@import "tailwindcss"` and semantic tokens in `app/globals.css` under `@theme`; Tailwind v3 uses its existing `tailwind.config.*` theme and `@tailwind` directives. Do not migrate Tailwind versions as part of routine styling.
- Define all applicable design tokens in `app/globals.css` and use semantic classes such as `bg-background`, `text-foreground`, and `text-muted-foreground` rather than hard-coded colors.
- Add the background color class to the root `<html>` element in `app/layout.tsx` (for example, `className="bg-background"`). If no root layout exists, create one with the required `<html>` element.
- Keep shared tokens, resets, and reusable animations in `app/globals.css`; avoid one-off global selectors. Use component-level styles for local behavior.

### Motion and visual assets

- Use motion purposefully. Prefer one coherent entrance sequence with staggered reveals over many unrelated micro-interactions.
- Respect reduced-motion preferences when adding animation. Motion must not be required to understand or operate the interface.
- Do not generate abstract shapes (gradient circles, blurry squares, glowing orbs, or decorative blobs) as filler.
- Do not hand-draw complex illustrations or geographic maps as raw SVG paths. Use appropriate established libraries for geographic data and complex visualizations.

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
