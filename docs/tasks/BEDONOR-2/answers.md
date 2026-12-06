# BEDONOR-2 (ENG-01): grill answers

No PRD exists for this task, so there are no §14 questions. No OD-nn row applies. All answers are tech decisions, recorded in [ADR-001](../../architecture/adr-001-repo-and-submodule-layout.md).

## 1. Workspace tooling

Question: npm workspaces, pnpm, Turborepo, or independent packages?
Answer: replaced by the user's own layout. Each app is its own repo, added as a submodule of the top-level repo. No JS workspace tooling at the root.

## 2. Repos, hosting and history

Answer: four private GitHub repos under the user's account: `bedonor-backend` (`backend/`), `bedonor-web` (`web/`), `bedonor-admin-web` (`admin-web/`), `bedonor-dev-center` (`dev-center/`). History is kept for `backend/` and `dev-center/`. The web repos start empty.

## 3. Root tooling and independence

Answer: each repo is independent and deployable on its own, with everything scoped inside it. Only AI features stay at the top level (root CLAUDE.md, skills, `.mcp.json`). Each repo gets its own CLAUDE.md, taking the parts that concern it from the root CLAUDE.md. The root CLAUDE.md is updated with the rules for updating and keeping submodules current.

## 4. Where docs/ and tools/ live

Answer: they stay in the top-level repo.

## 5. How the dev-center finds docs and apps

Answer: configurable `BEDONOR_ROOT` env var, validated at startup, defaulting to the parent checkout.

## 6. Submodule directories and pointer updates

Answer: short dirs `backend/`, `web/`, `admin-web/`, `dev-center/`, tracking `main`. Routine: `git pull --recurse-submodules` at session start; work on a branch in the submodule; after merge, `git submodule update --remote --merge` and commit `chore: bump submodules`; `git submodule status` clean before finishing.

## 7. Initial content of the web repos

Answer: placeholder only: README with scope, CLAUDE.md stub (stack pending ENG-03), `.gitignore`, no license file, no package.json.

## 8. dev-center/data/

Answer: commit all of `data/` in the dev-center repo, as the user chose. Recommendation was to ignore it; the risk is that run logs may carry sensitive output, so no secrets go in.
