# Sukū — Claude Code Instructions

This file configures Claude Code for the Sukū frontend service. It includes all
project context from `AGENTS.md`.

@AGENTS.md

## Claude-Specific Instructions

### Before Writing Any Code

1. Read `AGENTS.md` fully — do not skip this step.
2. Check whether the file or pattern you're about to create already exists in the
   project (especially for dashboard domains under `components/modules/dashboard/`,
   which all follow the same shape — copy the closest existing domain rather than
   inventing a new structure).

### Code Style

- 4-space indentation.
- Prefer `function` declarations for React components; use `"use client"` at the very
  top of client components only.
- Prefer `interface` over `type` for object shapes.
- Use the `@/` path alias for imports; group imports external → internal → styles/types.
- Barrel exports from `index.ts` at directory level.

### TypeScript Rules

- `strict: true` in `tsconfig.json` — respect it strictly.
- No `any` types — use `unknown` and narrow.
- Landing-page copy lives in typed objects in `components/modules/home/content.ts`,
  not inline JSX strings.

### PR & Commit Rules

- Branch naming: `suku-{number}-{slug}` (e.g. `suku-1-landing-page-redesign`).
- Squash merge only into `develop`.
- Conventional Commits: `<type>(<scope>): <description>`, with `Refs: GM-<number>`
  when a ticket exists.
- **Never** include AI authorship traces in any artifact (commit messages, PR
  descriptions, code comments, file headers).

### When Stuck

- If a requirement is ambiguous or content is missing (e.g. a section has no source
  copy), stop and ask rather than inventing product claims.
- If you're unsure whether a change affects the dashboard's shared UI primitives
  (`components/ui/`), check every consumer before editing — those files are shared
  across all three role dashboards.
