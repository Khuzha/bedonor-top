# Dev Center: architecture plan and full context

Handoff document for another model to implement. Nothing here has been built yet. The only change already made is the "Grill format (mandatory)" bullet in `/Users/st/projects/bedonor/CLAUDE.md` (ask grill questions one at a time with `AskUserQuestion`).

## 1. What the user asked for (verbatim intent)

Use the `dithered` npm package to create a website that shows the development progress of Bedonor.

- 100% = MVP implemented. Later stages (V1, V2) are shown but collapsed until MVP is done.
- Simple site, comprehensive UI and UX.
- The next tasks are on the site: what will be done, and Claude integration. The user opens the UI, sees the next implementation task, is asked all the questions (via /grill-me and other needed skills), the responses are collected and handed to Claude Code to implement.
- Docker (and a DB) may be used if needed.
- The site becomes the user's centre of development: everything is decided, tracked and implemented through it.
- It must show per task: Jira issue link, GitHub PR link, test coverage (including success/fail percentages), suggested design, and backend contracts.
- CLAUDE.md must say that on every task's implementation the progress UI is updated.
- Grill questions are asked one by one in interactive mode (already written to CLAUDE.md).

## 2. Decisions (all confirmed by the user in the grill)

| # | Decision |
|---|---|
| D1 | App lives in `/Users/st/projects/bedonor/dev-center/`. The user cloned a template there and installed MUI. **Keep Next.js as-is** (user overrode the earlier Vite suggestion): use the template's Next.js app, MUI, layout and theme. |
| D2 | UI is built with MUI components. Visual hero uses `dithered` (see 5.1): a dithered blood-drop silhouette whose fill density rises with MVP %. Look: cream "printed paper" background, blood-red dithered accents, one serif + one mono font. |
| D3 | Storage: **Markdown/JSON files in the repo, no database**. Answers/contracts/design under `docs/tasks/BEDONOR-<n>/`; run logs and snapshots under `dev-center/data/`. Chosen because Claude Code reads and edits files natively, they diff in PRs. |
| D4 | 100% = share of **Done** tasks in releases P-ENG..P4 (169 tasks, equal weight, decision tasks included). Per-release bars. P5 (V1, 88 tasks) and P6 (V2, 18 tasks) are locked, collapsed cards until MVP = 100%, with a "peek anyway" toggle. |
| D5 | Jira is the source of truth for status. Console reads and updates Jira via REST with an API token in gitignored `dev-center/.env`. Results cached to `data/`. |
| D6 | GitHub: the user will `git init`, create the GitHub repo and `gh auth login` (not done yet). One branch `BEDONOR-<n>-<slug>` and one PR per task, PR opened by Claude. Console finds the PR with `gh pr list --head <branch>`. |
| D7 | Grill runs through the UI: server runs headless Claude (Agent SDK, user's Claude login) in the repo with the `grilling` skill. Questions are emitted as JSON, rendered **one at a time** with a recommended option, answers go back into the resumed session, final step is a "Confirm shared understanding" button. |
| D8 | Answers recorded as CLAUDE.md requires: product answers in the PRD (§14 marked resolved), policy answers in `docs/foundations/04-open-decisions-register.md`, tech answers as ADR `docs/architecture/adr-NNN-<slug>.md`, plus a Jira comment summarising the decisions and linking the edits. |
| D9 | "Implement" starts an **autonomous** headless Claude run on the task branch: TDD, lint, tests, coverage recorded, push, open PR, move Jira task. Edits limited to the repo, Bash limited to npm/prisma/docker/git/gh (allowlist), live log stream, Stop button. Server binds to `127.0.0.1`, no login. |
| D10 | Tests: store backend Jest pass/fail/skipped counts and pass %, line/branch/function coverage from `coverage-summary.json`, per task with trend, plus repo totals. **80% line coverage is enforced as a gate** (task cannot be marked Done below it). Frontend/bot results added when those apps exist. |
| D11 | Before each grill, a "prepare" step has Claude draft from the PRD: (a) a self-contained HTML wireframe shown in an iframe (neutral style until ENG-03 is decided), (b) backend contracts: OpenAPI YAML fragment, aggregate/value-object sketch, domain events. Shown next to the questions, saved under `docs/tasks/BEDONOR-<n>/` after confirmation. Tasks without UI skip the design. |
| D12 | Next task: highest-ranked To Do Jira task whose "Depends on" keys are all Done. Blocked tasks are listed with what blocks them. User may manually pick any unblocked task. |
| D13 | CLAUDE.md gets (not yet applied, apply during implementation): the pre-task gate runs through the dev-center UI (terminal `/grill-me` stays as fallback); on finishing **every** task Claude runs the console's record step (sync Jira status, store test+coverage snapshot, PR link, design/contracts) so the UI is current; a dev-center section documenting commands and layout. |
| D14 | Failed or stopped runs keep their logs and Claude session id in `data/runs/` and can be resumed from the task page. |

## 3. Facts found in the environment

- Product: Bedonor, a national blood-donation platform for Uzbekistan. Repo is docs-first; backend in `backend/` (NestJS + Prisma, DDD + Clean Architecture). `frontend/` is empty. Product frontend stack is an open decision (task ENG-03), so the dev-center must not pre-empt it.
- **Not a git repo.** No `.git` anywhere. `gh auth status` reports the stored login for github.com account `Khuzha` as failed. `docker`, `gh`, `claude` are installed (`/usr/local/bin/docker`, `/opt/homebrew/bin/gh`, `/opt/homebrew/bin/claude`).
- Plan data: `tools/plan/implementation-plan.json` (generated by `tools/plan/plan.js`) holds site `https://sardorkhuja.atlassian.net`, cloudId `25c53f6f-cb82-4081-bb21-7ab952ff5b84`, project `BEDONOR`, 8 releases, epics with keys, and the tasks (312). `docs/implementation-plan.md` is the human-readable form. Changing plan shape goes through Jira and `tools/plan/`.
- Releases and task counts: P-ENG 36, P0 42, P1 34, P2 38, P3 11, P4 8 ("MVP complete"), P5 88, P6 18. **MVP = P-ENG..P4 = 169 tasks.** Jira release ids: P-ENG 10001, P0 10002, P1 10003, P2 10004, P3 10005, P4 10006, P5 10007, P6 10008. Task key format `BEDONOR-<n>`; browse URL `https://sardorkhuja.atlassian.net/browse/BEDONOR-<n>`.
- Task fields in the plan: id like `ENG-01`, summary, key, kind (`horizontal`, `decision`, feature...), release, surfaces, PRD path, depends-on. Tasks with label `prd-missing` need a PRD written from `docs/PRD-TEMPLATE.md` before grilling. `decision` tasks produce an ADR, not code.
- Jira status and rank live only in Jira. The Atlassian MCP is OAuth via Claude Code, so a server cannot reuse it; hence the REST API token.
- `dithered` npm package: v0.1.0, "An animated ordered-dither renderer for SVG silhouettes, with a framework-agnostic core and an optional React wrapper."
- Template: `dev-center/Modernize-Nextjs-Free/` containing `package/` (Next.js ^16.0.3, React 19.2, MUI ^7.3.5, `@mui/lab`, `@tabler/icons-react`, ApexCharts 5.3.6 + `react-apexcharts`, `react-mui-sidebar`, `react-syntax-highlighter`, TypeScript 5.9.3, ESLint 9; scripts `dev|build|start|lint`; `src/app`, `src/utils`), `landingpage/`, `docs.html`, `LICENSE.md`. `dev-center/package.json` separately lists `@mui/material ^9.6.0` and emotion; reconcile to one MUI major (use the template's MUI 7 inside `package/`, or upgrade the template deliberately).
- Backend: `backend/` has `npm run test:cov` (`jest --coverage`), no coverage threshold configured, `docker-compose.yml` (Postgres 17 + app on host port 3001). Backend rules: commands run from `backend/`; ESLint strict; Jest specs co-located.
- CLAUDE.md pre-task gate (existing): next task = highest-ranked open task by JQL `project = BEDONOR AND issuetype = Task AND statusCategory = "To Do" ORDER BY Rank`, must pass /grill-me before any code.
- User global rules to respect: immutability, small files (<800 lines), TDD with 80% coverage, web design-quality rules (no template-looking UI, intentional hierarchy/typography/depth), compositor-friendly animation only, semantic HTML, CSP and no `innerHTML` with unsanitised content, no secrets in code. Respect `prefers-reduced-motion` for the dither animation.

## 4. Architecture

```
dev-center/                      (Next.js app, from the template)
├── .env                         JIRA_BASE_URL, JIRA_EMAIL, JIRA_API_TOKEN  (gitignored)
├── .env.example
├── data/                        committed JSON, written by the server
│   ├── jira-cache.json          tasks + status + rank, last sync time
│   ├── snapshots/BEDONOR-n.json test + coverage snapshots (array, newest last)
│   └── runs/<runId>.json        run meta: taskKey, phase, sessionId, status, startedAt, endedAt
│       runs/<runId>.log         raw event stream (NDJSON)
├── src/app/
│   ├── page.tsx                 Overview (progress)
│   ├── tasks/[key]/page.tsx     Task page (tabs: Brief, Grill, Design, Contracts, Tests, Run)
│   ├── next/page.tsx            redirects to the next task
│   └── api/                     route handlers (server only)
│       ├── tasks/route.ts               GET list+progress
│       ├── tasks/[key]/route.ts         GET detail
│       ├── sync/route.ts                POST sync Jira
│       ├── tasks/[key]/prepare/route.ts POST start prepare run (design+contracts)
│       ├── tasks/[key]/grill/route.ts   POST start grill / POST answer / POST confirm
│       ├── tasks/[key]/implement/route.ts POST start / DELETE stop / POST resume
│       ├── runs/[id]/events/route.ts    GET SSE log stream
│       └── record/route.ts              POST record step (also callable as CLI)
├── src/lib/
│   ├── plan.ts        load tools/plan/implementation-plan.json, compute MVP set
│   ├── jira.ts        REST client: search, transition, comment (fetch, no SDK)
│   ├── progress.ts    pure functions: percent, per-release, next task, blockers
│   ├── claude.ts      Agent SDK wrapper: start/resume session, stream events, allowlist
│   ├── store.ts       read/write data/ and docs/tasks/ files (atomic write, never mutate in place)
│   ├── gh.ts          `gh pr list --head`, `gh pr checks` via execFile
│   ├── coverage.ts    parse Jest json + coverage-summary.json into a snapshot
│   └── schemas.ts     zod schemas for every file and API payload
└── scripts/record.ts  `npm run record -- BEDONOR-n`  (the "update the UI" step)
```

Repo-level files written per task (committed with the task's PR): `docs/tasks/BEDONOR-<n>/{answers.md, design.html, contracts.md, openapi.yaml}`.

### 4.1 Data flow

1. **Sync**: `jira.ts` fetches all BEDONOR tasks (status, rank, dependencies from the plan JSON). Written to `data/jira-cache.json`. UI reads the cache; "Sync" button and a 60 s focus-refetch refresh it.
2. **Progress**: `progress.ts` is pure. MVP set = tasks whose release is P-ENG..P4. `percent = done(MVP) / 169`. Per-release done/total. V1/V2 locked when percent < 100.
3. **Next task**: first by Jira rank with status category To Do and all dependency keys Done; blocked tasks returned with their blockers.
4. **Prepare** (D11): headless Claude reads the PRD and cited foundation sections and writes `design.html`, `contracts.md`, `openapi.yaml` as drafts into `docs/tasks/BEDONOR-<n>/`.
5. **Grill** (D7): Claude runs the `grilling` skill but, via a system-prompt addition, must output exactly one JSON object per turn: `{type:"question", id, title, body, options:[{label, description, recommended}], allowOther:true}` or `{type:"done", summary}`. The server validates with zod, stores it, streams it to the UI. UI shows one question; the answer is sent as the next user message into the same session id. On "done" the user confirms; the server then asks Claude to write answers into the PRD §14, register or ADR as D8 says, post the Jira comment, and save `answers.md`.
6. **Implement** (D9): server creates branch `BEDONOR-<n>-<slug>`, starts a headless Claude session with the frozen `answers.md`, contracts and PRD. Allowed tools: Read/Edit/Write/Glob/Grep, Bash restricted to `npm`, `npx prisma`, `docker`, `git`, `gh`. cwd = repo root; Edit/Write denied outside the repo. The run follows TDD, runs `npm run lint` and `npm run test:cov` in `backend/`, then calls the record step.
7. **Record** (`scripts/record.ts`, D13): sync Jira, parse test + coverage into a snapshot, look up the PR via `gh`, transition the Jira task, refresh caches. Fails (non-zero) if line coverage < 80% (D10), so the task is not marked Done.
8. **Gate in CLAUDE.md**: every task completion must run `npm run record -- BEDONOR-<n>` from `dev-center/`.

### 4.2 Key types (zod)

- `Task { key, id, summary, release, epic, kind, status, statusCategory, rank, dependsOn[], prdPath?, labels[], jiraUrl, prUrl?, branch? }`
- `Snapshot { takenAt, tests:{passed,failed,skipped,total,passPct}, coverage:{lines,branches,functions,statements}, commit }`
- `Run { id, taskKey, phase:"prepare"|"grill"|"implement", sessionId, status:"running"|"stopped"|"failed"|"done", startedAt, endedAt? }`
- `Question { id, title, body, options[], allowOther }`

### 4.3 Security

- Bind `next dev/start` to `127.0.0.1` (`-H 127.0.0.1`); reject requests whose `Host`/`Origin` is not localhost (blocks DNS rebinding and CSRF on endpoints that run commands).
- Never log or return `.env` values; the allowlist must deny reading `.env`.
- Spawn with `execFile`, argument arrays only; validate task keys against `^BEDONOR-\d+$` and branch names against `^[A-Za-z0-9._/-]+$`.
- Render design HTML in `<iframe sandbox>` without `allow-scripts` and `allow-same-origin`. Render Markdown with a sanitising renderer; no `dangerouslySetInnerHTML` with raw content.
- Set a CSP and security headers in `next.config.js`.

## 5. UI / UX

### 5.1 Overview page (`/`)

- **Hero**: large `dithered` blood-drop SVG silhouette, fill density = MVP %. Beside it the big percentage, "X of 169 MVP tasks done", the next task card, and last sync time with a Sync button. Respect `prefers-reduced-motion` (static dither).
- **Release ladder**: P-ENG, P0, P1, P2, P3, P4 as rows with a progress bar each (done/total), expandable to list tasks (status chip, kind chip, Jira link).
- **Locked stages**: V1 (P5) and V2 (P6) collapsed cards with counts and a lock icon; unlock automatically at 100% and show a "peek anyway" switch before that.
- **Health strip**: repo-wide tests pass %, line coverage vs the 80% marker, open PRs.
- If the Jira token is missing, show a setup card with the exact `.env` keys; do not crash.

### 5.2 Task page (`/tasks/BEDONOR-<n>`)

Header: key, summary, status chip, release/epic, links (Jira, PR, branch, PRD). Tabs:

1. **Brief**: what will be done (PRD summary, acceptance criteria, business rules, dependencies with status).
2. **Grill**: one question at a time, recommended option first and labelled, free-text "other", back/skip, progress through answered questions, and finally the "Confirm shared understanding" button. Previously answered questions listed in a collapsible history.
3. **Design**: iframe preview of the suggested wireframe plus source view.
4. **Contracts**: OpenAPI YAML (syntax highlighted via `react-syntax-highlighter`), aggregate sketch, domain events.
5. **Tests**: pass/fail/skipped donut and pass %, coverage bars with the 80% marker, trend sparkline from `snapshots/`.
6. **Run**: Implement / Stop / Resume buttons, live log (SSE), phase stepper (prepare, grill, implement, record).

States to design for: loading skeletons, empty, error with retry, blocked task (lists blockers, Implement disabled), Jira offline (use cache with a stale banner), run failed (resume).

### 5.3 Style

Follow the user's design-quality rules: pick the "printed paper, dithered" direction (cream surface, blood-red accent, deep ink text), real type pairing (serif display + mono data), scale contrast, layered cards with texture/grain, designed hover/focus/active states, WCAG-AA contrast, keyboard navigation, `prefers-reduced-motion`. Use MUI theme tokens for palette and spacing, override the template's default look so it does not read as a stock Modernize dashboard.

## 6. Implementation order (for the implementing model)

1. Reconcile deps in `dev-center/` (one MUI major, add `dithered`, `zod`, Agent SDK package, Jest/Vitest for lib tests). Run the template and strip unneeded demo pages.
2. `schemas.ts`, `plan.ts`, `progress.ts` with unit tests first (percent, per-release, next task, blockers, locking) at 80%+ coverage.
3. `jira.ts` + `/api/sync` + cache; mock Jira in tests.
4. Overview page with hero, ladder, locked stages.
5. Task page tabs Brief/Tests/Design/Contracts reading from files.
6. `claude.ts` + prepare + grill flow (JSON question protocol) + SSE.
7. Implement run, stop/resume, `gh.ts`, `coverage.ts`, `scripts/record.ts` with the 80% gate.
8. Update CLAUDE.md (D13) and add `.env.example`, `.gitignore` entries, `dev-center/README.md`.
9. Verify: lint, tests, build, then run in the browser at 320/768/1024/1440 and with reduced motion.

## 7. Open items and risks

- **GitHub**: user must run `git init`, create the repo, `gh auth login` before PR links and per-task branches work. Until then the PR slot is empty.
- **Jira token**: user must create an Atlassian API token and fill `.env`. Dependencies from the plan JSON are used for blocking; the Jira "Depends on" description text is the fallback.
- **Agent SDK in Next route handlers**: long-running sessions need the Node runtime (not Edge) and a process-level run registry; dev-mode hot reload can drop in-memory runs, so persist run meta and session id in `data/runs/` (D14) and resume from there.
- **Autonomous run risk (D9)**: runs edit the repo and push. The allowlist and localhost binding are the only guards, and there is no auth. Do not expose the port.
- **Existing backend gaps** (from CLAUDE.md) affect task work, not the console: Unit of Work is not atomic, passwords are stored unhashed, no coverage threshold yet.
- **Coverage gate (D10)** will block tasks whose area has no tests yet; the first tasks (ENG) are mostly decisions and tooling, so the gate must apply only to tasks that change code under `backend/` (decision tasks are exempt).
- **MUI version mismatch** between `dev-center/package.json` (9.6) and the template (7.3) must be settled first.
