<!-- BEGIN:suku-project-context -->
# Sukū — Frontend Service (AI Agent Instructions)

## Project Overview

Sukū is an academic records and grade management platform for African universities:
teacher grade entry, admin validation, GPA/mention calculation, and signed,
tamper-resistant PDF transcript generation. This is the frontend service, built with
Next.js (App Router), TypeScript, and Tailwind CSS. It communicates with a Spring
Boot backend API.

## Tech Stack

| Technology | Version | Notes |
|---|---|---|
| **Next.js** | 15.3.3 | App Router with route groups + parallel routes |
| **React** | 19 | Server Components by default |
| **TypeScript** | ^5 | Strict mode enabled |
| **Tailwind CSS** | ^4 | PostCSS configuration, shadcn/ui "new-york" style |
| **NextAuth** | v5 (beta) | JWT session, httpOnly cookies |
| **npm** | — | Preferred package manager (package-lock.json is the source of truth) |

## Route Structure (App Router)

Routes are organized by auth state, with role-based rendering inside the dashboard via
parallel routes:

```
app/
├── page.tsx                    → public landing page ("/")
├── privacy/, terms/            → public legal pages
├── (auth)/login/               → "/login"
├── (protected)/dashboard/      → "/dashboard" (role-gated)
│   ├── layout.tsx              → resolves the signed-in user's role
│   ├── @admin/                 → parallel slot rendered for ADMIN
│   ├── @teacher/                → parallel slot rendered for TEACHER
│   └── @student/                → parallel slot rendered for STUDENT
├── unauthorized/                → "/unauthorized"
├── api/auth/[...nextauth]/      → NextAuth route handler
├── sitemap.ts, robots.ts, manifest.ts, icon.tsx, apple-icon.tsx, opengraph-image.tsx
└── globals.css
```

**Key rules:**
- Parallel routes (`@admin`, `@teacher`, `@student`) render side by side under
  `(protected)/dashboard/layout.tsx`, which decides which slot is active based on the
  authenticated user's role — never branch on role inside a shared component when a
  parallel-route slot can do it instead.
- Route groups (parentheses syntax) do not affect the URL path.
- Every route under `(protected)` must stay out of the sitemap and must be disallowed
  in `app/robots.ts` / `next.config.ts` headers (see SEO rules below).

## Component Layers

```
components/
├── global/           # App-wide primitives: Logo, ModeToggle, SubmitButton, empty/loading/error states
├── layout/            # Dashboard chrome: Navbar, AppSidebar, UserNav
├── ui/                # shadcn/ui primitives (generated — do not hand-edit; re-run the shadcn CLI instead)
└── modules/
    ├── home/          # Public landing page sections (flat, one file per section)
    │   ├── content.ts # Single source of truth for landing copy — components read from here, never inline strings
    │   ├── json-ld.tsx
    │   └── Home*.tsx  # HomeNav, HomeHero, HomeStats, HomeFeatures, ...
    ├── auth/          # Login form
    └── dashboard/
        ├── shared/    # Cross-role dashboard components (e.g. HomeCard)
        └── <role>/<domain>/  # admin|teacher|student, then courses|grades|levels|majors|...
            # Each domain folder follows: columns.tsx, data-table.tsx, <Domain>Form.tsx,
            # <Domain>Details.tsx, <Domain>s.tsx, <Domain>sHeader.tsx, <Domain>sLoading.tsx, index.ts
```

**Boundary rule:** import a module through its `index.ts` barrel; do not deep-import a
sibling module's internal file. Landing-page sections (`components/modules/home/`)
must not import dashboard modules, and vice versa.

**Data flow for dashboard domains:** `hooks/use<Domain>.ts` (TanStack Query) →
`services/<domain>Service.ts` (Axios, the only layer that touches HTTP directly) →
`types/<domain>.ts` (shared interfaces). Components call hooks, never `axios`/`fetch`
directly.

## Styling & Theming

- Design tokens live in `app/globals.css` as OKLCH CSS variables, mapped through
  `@theme inline` for both `:root` (light) and `.dark`. **Light is the default theme**
  (`providers/app.provider.tsx` sets `defaultTheme="light"`); dark mode remains fully
  supported and user-selectable via `ModeToggle`. Never hardcode a color that only
  works in one theme — use the semantic tokens (`bg-background`, `text-foreground`,
  `border-border`, `bg-primary`, etc.), not raw Tailwind palette colors.
- The public landing page (`components/modules/home/`) uses `rounded-full` buttons and
  an airier, marketing-page type scale (`text-4xl font-medium tracking-tight` headings,
  `py-16 md:py-20` section rhythm) as a deliberate visual distinction from the
  dashboard's denser, `rounded-md` shadcn defaults. Keep that distinction — do not
  change `components/ui/button.tsx` or `components/ui/card.tsx` (dashboard-wide
  primitives) to chase the landing page's look; override with `className` on the
  landing-page instance instead.

## Environment Variables

- Public (browser) vars: prefix with `NEXT_PUBLIC_`.
- Server-only vars: no prefix, only accessible in Server Components/Actions/Route
  Handlers.
- Every variable must be documented in `env.template`.
- `NEXT_PUBLIC_SITE_URL` drives `metadataBase`, `sitemap.ts`, `robots.ts`, and all
  landing-page JSON-LD — keep it in sync with the deployed domain
  (`https://suku.mrvin100.de` in production).

## SEO Rules (Hard Requirements)

1. Any new public marketing page must export `metadata` (or `generateMetadata`) with
   at minimum a `title` and `description`; rely on the root layout's `title.template`
   for consistent branding.
2. Any new authenticated or tenant-scoped route must be added to `app/robots.ts`'s
   `disallow` list and to the `noindexRoute(...)` calls in `next.config.ts`.
3. New public routes belong in `app/sitemap.ts`.
4. Landing-page copy changes go in `components/modules/home/content.ts` first, so the
   JSON-LD in `json-ld.tsx` and the rendered sections never drift apart.

## Engineering Rules (Hard Requirements)

1. **No AI authorship trace** — No commit message, PR description, code comment, or
   file header may reference "AI", "Claude", "Copilot", "ChatGPT", "generated by", or
   any equivalent. Write everything as a human engineer would. This is non-negotiable.
2. **Conventional Commits** — Format: `<type>(<scope>): <description>`, optionally
   with a `Refs: GM-<number>` trailer when the change maps to a tracked ticket. Types:
   `feat`, `fix`, `refactor`, `test`, `docs`, `chore`, `perf`, `build`.
3. **No hardcoded config** — URLs, API keys, and feature flags come from env vars.
   Never literals in source code.
4. **No duplicated logic** — extract shared formatting/validation into `lib/` or
   `components/global/`. Never copy-paste across role-scoped dashboard modules.
5. **Server Components first** — default to a Server Component. Mark `"use client"`
   only for interactivity, browser APIs, or client-side state.
6. **No direct cross-module access** — a module never imports another module's
   internal files; consume its `index.ts` barrel instead.

## Branching & PRs

- **Branch naming:** `suku-{number}-{slug}` (e.g. `suku-1-landing-page-redesign`).
  Earlier branches used `feat/GM-{number}-{slug}` / `feature/GM-{number}` — the
  `suku-`prefixed pattern is preferred going forward for consistency with sibling
  services under the same organization.
- **Squash merge only** into `develop`; `develop` merges into `main` for releases.
- PRs should describe what changed and why, and link the tracked ticket (`GM-<number>`)
  when one exists.

## Deployment

| Service | Notes |
|---|---|
| Frontend | Next.js app, deployable as SaaS, on-premise, or hybrid (see `HomeDeployment` on the landing page) |
| Domain | `https://suku.mrvin100.de` |

## Key Reference Files

- `web/CLAUDE.md` — Claude Code instructions (includes this file)
- `web/README.md` — Functional and technical documentation
- `web/env.template` — Required environment variables
- `.github/workflows/ci.yml` — Lint + build gate on PRs to `develop`/`main`
<!-- END:suku-project-context -->
