# ADR-001: Repository and submodule layout

- Status: Accepted
- Task: BEDONOR-2 (ENG-01)
- Date: 2026-12-06

## Context

The repo was a single git repository with `backend/` and `dev-center/` inside it, plus `docs/` and `tools/`. More apps are coming (donor web, admin web, and, after ENG-03, centre web and mini app). Each app has to be developed and deployed on its own.

## Decision

1. The top-level repo `bedonor` stays and carries four git submodules, each a private GitHub repo under the owner's account, using HTTPS URLs:

   | Directory | Repo | Scope |
   |-----------|------|-------|
   | `backend/` | `bedonor-backend` | NestJS + Prisma service |
   | `web/` | `bedonor-web` | Donor and recipient portal web UI |
   | `admin-web/` | `bedonor-admin-web` | Admin portal web UI |
   | `dev-center/` | `bedonor-dev-center` | Dev-center console |

2. `.gitmodules` sets `branch = main` for every submodule.
3. `backend/` and `dev-center/` are split out of the root repo with their history kept (`git filter-repo` or `git subtree split`). `web/` and `admin-web/` start as placeholders: README with scope, a CLAUDE.md stub saying the stack is pending ENG-03 (BEDONOR-40), and a `.gitignore`. They contain no package.json or framework code. The centre-web and mini-app repos are raised in ENG-03.
4. The top-level repo keeps only the AI and project-wide assets: root `CLAUDE.md`, skills, `.mcp.json`, `graphify-out/`, plus `docs/` and `tools/` (plan, publish). It holds no app code and has no JS workspace tooling (no npm workspaces, no Turborepo).
5. Every repo is independent: it builds, tests and deploys alone, and everything it needs lives inside it. Each repo has its own `CLAUDE.md` with only the parts that concern it. The backend sections of the root CLAUDE.md move to `backend/CLAUDE.md` (commands run from that repo's root); the dev-center section moves to `dev-center/CLAUDE.md`. The root CLAUDE.md keeps the overview, layout, plan and gate, grill format and the submodule rules, and points to the per-repo files.
6. The dev-center finds `docs/`, `tools/` and the app repos through the `BEDONOR_ROOT` environment variable. It is validated at startup, listed in `.env.example`, and defaults to the parent checkout (`..`). It still starts alone.
7. `dev-center/data/` (Jira cache, grill answers, run logs) is committed in the dev-center repo. No secrets or `.env` files go in it.

## Submodule routine (goes into the root CLAUDE.md)

- Start of a session: `git pull --recurse-submodules` and `git submodule update --init --recursive`.
- Work on a feature branch inside the submodule and open the PR in that repo.
- After the PR merges, run `git submodule update --remote --merge` at the top level and commit the pointer bumps as `chore: bump submodules`.
- Before finishing a task, `git submodule status` shows no `+` or `-` entries.

## Consequences

- A commit in a submodule changes nothing at the top level until the pointer is bumped, so the bump step is part of every task.
- `backend/.husky` installs now, because git is rooted in `bedonor-backend`.
- Commands such as `npm run record` and the backend commands in the docs are updated to the new locations.
- The dev-center deploy does not carry `docs/`; it needs a checkout at `BEDONOR_ROOT` or shows an empty state.
- Out of scope: CI (ENG-11), deployment (ENG-12), frontend stack (ENG-03), bounded-context folders (ENG-02).
