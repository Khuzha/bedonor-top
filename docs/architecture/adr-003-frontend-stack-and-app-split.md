# ADR-003: Frontend stack and app split

- Status: Accepted
- Task: BEDONOR-40 (ENG-03)
- Date: 2026-12-06

## Context

ADR-001 created `web/` and `admin-web/` as placeholders and left the frontend stack, the centre portal and the Telegram mini app to ENG-03. Surfaces: donor web, centre web, admin web, mini app. Donors are mostly on mid-range phones with variable connectivity; centre and admin are authenticated, data-heavy tools. The backend is NestJS + TypeScript.

## Decision

1. **App split: four independent apps**, each its own private GitHub repo and git submodule tracking `main` (ADR-001 rules apply):

   | Directory | Repo | Scope |
   |-----------|------|-------|
   | `web/` | `bedonor-web` | Donor and recipient portal |
   | `mini-app/` | `bedonor-mini-app` | Telegram mini app (new) |
   | `centre-web/` | `bedonor-centre-web` | Blood Center Portal (new) |
   | `admin-web/` | `bedonor-admin-web` | Admin Portal |

2. **Framework**: React + Vite SPA, TypeScript, in all four apps. No SSR for now; public SEO pages can be added later as a static or SSR piece.
3. **Code sharing: none.** Each app owns its code; no shared packages, no workspaces. Each app generates its API client and types from the backend OpenAPI spec, which keeps types in step with the backend. Cost accepted: duplication and drift of UI conventions.
4. **UI**: MUI in all four apps, with a custom theme and design tokens (no default MUI look). Watch the donor and mini-app bundle size against the JS budget.
5. **Data, routing, i18n**: React Router; TanStack Query for server state (URL search params for filter and tab state); react-i18next for uz, ru and en; OpenAPI-generated client.
6. **Mini app scope**: a focused donor subset: Telegram sign-in (initData), eligibility, find a centre, book a donation, respond to urgent requests, notifications. Heavier flows link out to `web`. It has its own Telegram shell (back and main buttons, theme sync).
7. **Session**: JWT bearer tokens carried in httpOnly cookies, with CSRF protection. The mini app obtains the same kind of session from Telegram initData. The detailed auth flow stays with the ACC PRDs and the backend auth design.
8. **Hosting shape**: each app proxies `/api` to the backend, so every app is same-origin with its API (no CORS, no third-party cookies). Hosting provider and proxy tooling belong to the infra decision. Risk to verify: cookie handling in Telegram WebViews, especially iOS.
9. **Quality baseline for every repo**: Vitest + Testing Library + MSW (mocked from OpenAPI) for unit and integration tests; Playwright E2E with axe accessibility checks at 320/768/1024/1440; ESLint, Prettier and tsc in CI; 80% coverage gate.

## Consequences

- Root CLAUDE.md layout and submodule table gain `centre-web/` and `mini-app/`; ADR-001's table is extended by this ADR.
- Two new repos and submodules must be created; the plan (Jira, `tools/plan/`) may need scaffold tasks for them.
- The backend must publish an OpenAPI document that the apps can generate from.
- The mini app re-implements any donor screen it offers; the limited scope keeps this small.
- The all-MUI choice and no-sharing rule mean consistency comes from convention and a copied token file, not code.
