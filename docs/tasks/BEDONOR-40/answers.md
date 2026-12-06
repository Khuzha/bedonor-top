# BEDONOR-40 (ENG-03): grill answers

No PRD exists for this task, so there are no §14 questions. No OD-nn row applies. All answers are tech decisions, recorded in [ADR-003](../../architecture/adr-003-frontend-stack-and-app-split.md).

## 1. App split

Question: how to split the frontends into deployable apps?
Answer: three apps proposed (web with mini app, centre-web, admin-web); superseded by answer 5, which makes the final split four apps: `web`, `mini-app`, `centre-web`, `admin-web`.

## 2. Framework

Answer: React + Vite SPA in all apps, no SSR for now.

## 3. Code sharing

Answer: no sharing; each app owns its code. The recommendation was OpenAPI-generated clients with no shared UI package; the user chose no sharing, and the OpenAPI-generated client in answer 4b keeps types in step.

## 4. Styling and components

Answer: MUI in all apps. The recommendation was Tailwind + Radix; the user chose MUI. Custom theme and tokens still required.

### 4b. Data, routing, i18n

Answer: React Router, TanStack Query, react-i18next, client generated from OpenAPI in each app.

## 5. Mini app relation to donor web

Answer: separate repo (`bedonor-mini-app`). The recommendation was one build with runtime Telegram detection. This makes four frontend apps.

## 6. Mini app scope

Answer: focused donor subset: Telegram sign-in, eligibility, find a centre, book a donation, respond to urgent requests, notifications. Heavier flows link to web.

## 7. Session

Answer: JWT bearer tokens in httpOnly cookies (user's wording), with CSRF protection. Mini app signs in via initData.

## 8. Hosting shape

Answer: each app proxies `/api` to the backend (same origin per app). The recommendation was sibling subdomains under one domain. Verify cookie behaviour in Telegram WebViews.

## 9. Testing and quality

Answer: Vitest + Testing Library + MSW; Playwright E2E with axe; ESLint, Prettier, tsc in CI; 80% coverage gate.

## Follow-ups

- Update root CLAUDE.md layout and submodule table for `centre-web/` and `mini-app/`.
- Create the two repos and submodules; check whether scaffold tasks are needed in Jira and `tools/plan/`.
- Backend must publish an OpenAPI document.
