# Bedonor

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project overview

Bedonor is a planned national blood-donation platform for Uzbekistan: a Donor and Recipient Portal (web, mobile, Telegram bot and mini app), a Blood Center Portal (transfusion centres, regional stations, hospital blood departments) and an Admin Portal for the platform operator. Users are donors, recipients and relatives, hospital staff, centre staff, and platform admins, moderators and support agents.

The repo is docs-first. The product is defined as 226 features in 36 areas across 4 portals, prioritised MVP / V1 / V2; 92 of the PRDs are written, and the rest are written when their Jira task comes up (label `prd-missing`). The docs deliberately contain no architecture, data-model or technology choices ("architecture is a separate task"). The architecture rules come from `backend/CLAUDE.md`, not from the docs. The backend service in `backend/` is the first code and is the **Bedonor backend**; its `user` slice is the reference implementation that new aggregates mirror. Raise any new bounded context with the user instead of inventing a folder scheme, and do not assume the docs' feature-area codes (ACC, REQ, ...) are bounded contexts.

## Repository layout

```
bedonor/
├── backend/             # submodule bedonor-backend: NestJS + Prisma service (DDD + Clean Architecture)
├── dev-center/          # submodule bedonor-dev-center: progress, grill and implementation console
├── web/                 # submodule bedonor-web: donor and recipient portal UI (placeholder until ENG-03)
├── admin-web/           # submodule bedonor-admin-web: admin portal UI (placeholder until ENG-03)
├── docs/                # PRD workspace, mirrored 1:1 with a Confluence space
│   ├── README.md        # Landing page: conventions, PRD anatomy, "Implementing a feature with Claude Code"
│   ├── PRD-TEMPLATE.md  # PRD template (metadata table + numbered sections)
│   ├── foundations/     # Glossary and roles, domain rules, lifecycles, Uzbekistan context, open decisions, feature inventory
│   ├── prd/             # plan.json + 4 portal folders (01-platform [PLT], 02-donor-and-recipient-portal [DON], 03-blood-center-portal [BCP], 04-admin-portal [ADM]); each holds one folder per area (e.g. 01-ACC-accounts-identity-and-access/) with README.md and <ID>-<slug>.md feature files
│   ├── research/        # Competitive and domain research reports
│   └── implementation-plan.md  # Epics and tasks with their Jira keys (generated; see "Implementation plan and the pre-task gate")
├── tools/plan/          # plan.js + implementation-plan.json: the generator and record of the Jira plan
├── tools/publish/       # Node scripts that convert docs Markdown to Confluence HTML and republish
├── graphify-out/        # graphify knowledge-graph output
├── .mcp.json            # MCP config (confluence server; credentials come from the shell environment)
└── .gitmodules          # the four submodules, each tracking main
```

- Feature IDs (`AREA-NN`, e.g. `REQ-01`) are stable. The PRDs are the source of truth for behaviour: business rules `BR-n` and Given/When/Then acceptance criteria are written to become tests.
- To implement a feature: read its PRD, its dependencies and the foundation sections it cites (`[02 §7.1]` = document 02, section 7.1; lifecycle states are cited as `machine.state`). The foundation documents are very large: read only the cited sections, or the extracts in `tools/publish/ctx/`.
- Rule values are dotted parameter names defined in `docs/foundations/01-domain-rules.md` and are configuration, not constants. Open decisions are `OD-nn`; record resolutions in `docs/foundations/04-open-decisions-register.md`.
- Never commit `.env` files; `.env.example` is the template. Do not read `.env` files.

## Implementation plan and the pre-task gate

The work is planned in the Jira project `BEDONOR` (site `sardorkhuja.atlassian.net`, reached through the Atlassian MCP): one epic per feature area plus `ENG` for engineering work with no PRD, one task per PRD feature or engineering item, and one release per build phase (`P-ENG`, then `P0`..`P6`). Conventions, labels and every task's key are in `docs/implementation-plan.md`, generated with `tools/plan/implementation-plan.json` by `tools/plan/plan.js`. Jira holds the status.

- **Next task**: the highest-ranked open task, `project = BEDONOR AND issuetype = Task AND statusCategory = "To Do" ORDER BY Rank`. Check that every key under "Depends on" in its description is Done.
- **Gate (mandatory, before writing any code for a task)**: run /grill-me with the user. The dev-center UI (`dev-center/`, see below) is the normal way to do this; the terminal `/grill-me` stays as the fallback. If the task has the `prd-missing` label, first write the PRD at the path in the task description from `docs/PRD-TEMPLATE.md`, then grill. The grill covers the PRD's §14 open questions, the `OD-nn` rows that apply, assumptions inherited from dependency PRDs, UX and screen choices, and any tech choice the task introduces, plus any other questions. Do not start implementing until the user confirms the shared understanding.
- **Grill format (mandatory)**: ask the grill questions one at a time in interactive mode with the `AskUserQuestion` tool, putting the recommended option first and labelled "(Recommended)". Wait for each answer before asking the next. Do not dump a numbered batch of questions as text. This overrides the grilling skill's "whole frontier in one round" format.
- **Record the answers**: product answers in the PRD (§14 marked resolved), policy answers in `docs/foundations/04-open-decisions-register.md`, tech answers as an ADR in `docs/architecture/adr-NNN-<slug>.md`; then add a comment to the Jira task summarising the decisions and linking those edits.
- **Update the progress UI (mandatory, every task)**: when you finish implementing any task, run `npm run record -- BEDONOR-<n>` from `dev-center/` (it syncs Jira, snapshots tests and coverage, finds the PR and moves the task to Done). Do not call a task finished until it exits 0. Runs started from the UI do this automatically.
- `decision` tasks produce an ADR, not code. Changing the plan's shape (new tasks, splits, merges) goes through Jira and `tools/plan/` so the JSON and `docs/implementation-plan.md` stay in step.

## Apps and submodules

Each app is its own private GitHub repo, added to this repo as a git submodule that tracks `main` (see `docs/architecture/adr-001-repo-and-submodule-layout.md`). Each repo is independent: it builds, tests and deploys alone, and carries its own `CLAUDE.md` with the rules that concern it. Read the app's `CLAUDE.md` before working in it:

| Directory | Repo | Rules |
|-----------|------|-------|
| `backend/` | `bedonor-backend` | `backend/CLAUDE.md`: NestJS + Prisma, DDD + Clean Architecture, all backend commands and conventions |
| `dev-center/` | `bedonor-dev-center` | `dev-center/CLAUDE.md`: the progress, grill and implementation console |
| `web/` | `bedonor-web` | Donor and recipient portal UI; placeholder until the frontend stack is decided (ENG-03, BEDONOR-40) |
| `admin-web/` | `bedonor-admin-web` | Admin portal UI; React + Vite + MUI per ADR-003 |

ADR-003 (`docs/architecture/adr-003-frontend-stack-and-app-split.md`) fixes the frontend stack (React + Vite SPA, MUI, no shared code) and adds two more apps, `centre-web/` (`bedonor-centre-web`, Blood Center Portal) and `mini-app/` (`bedonor-mini-app`, Telegram mini app). Their repos and submodules are not created yet.

Run the console with `cd dev-center && npm run dev` (127.0.0.1:3100). It finds this checkout through `BEDONOR_ROOT` (default: the parent of `dev-center/`).

### Submodule routine

- Start of a session: `git pull --recurse-submodules` and `git submodule update --init --recursive`.
- Work on a feature branch inside the submodule and open the PR in that repo. A commit in a submodule changes nothing here until the pointer is bumped.
- After the PR merges, run `git submodule update --remote --merge` here and commit the pointer bumps as `chore: bump submodules`.
- Before finishing a task, `git submodule status` shows no `+` or `-` entries.
- Do not add JS workspace tooling at this level (no npm workspaces, no Turborepo).
