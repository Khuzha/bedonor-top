# ADR-002: Bounded-context map and backend folder scheme

- Status: Accepted
- Task: BEDONOR-3 (ENG-02)
- Date: 2026-12-06

## Context

The backend (`backend/`) is layer-first and flat by aggregate: `domain/user`, `application/usecases`, `infrastructure/...`. It has no bounded-context level. The docs name no bounded contexts and their feature-area codes (ACC, REQ, ...) are not contexts. ENG-16 (typed errors), ENG-17 (Unit of Work) and ENG-20 (hashing port) and every later slice build on the scheme chosen here. `backend/CLAUDE.md` also notes that no tool enforces the Dependency Rule and that no query-side pattern exists.

## Decision

### 1. Folder scheme: layer-first with a context subfolder in each layer

The layer trees stay at the top and each gets a `<context>/` folder:

```
src/
├── domain/<context>/...                 (aggregates, value objects, repository ports, events)
├── application/<context>/usecases/      (one use case per file)
├── application/<context>/queries/       (read side, see 4)
└── infrastructure/
    ├── database/{models,repositories}/<context>/
    ├── mappers/<context>/
    └── framework/{controllers,di/modules}/<context>/
```

`domain/common/` and the other cross-cutting code form the shared kernel. The shared kernel holds the base types, the identifier factory, the Unit of Work, config and reference data (SHD), audit and consent (PRV). It contains no business behaviour.

The alternative of a context-first modular monolith (`src/<context>/{domain,application,infrastructure}`) was recommended but not chosen. Its stronger boundaries are replaced by lint enforcement (see 3).

### 2. Bounded-context map

This is a starting point. A context can be split when its PRDs are grilled. A new aggregate that fits none of these is raised with the user.

| Context | Covers |
|---------|--------|
| `identity-access` | ACC, SAF, sessions part of PRV (users, credentials, roles, abuse prevention) |
| `donor` | DPR, ELG, LCY, GAM, DNR (profile, eligibility state, donation history, recognition) |
| `centre-network` | HOS, ONB, SCH, STK, DRV (hospitals, blood centres, staff, schedule and capacity, stock, drives) |
| `request-response` | REQ, RSP, MOD, OUT (blood requests, donor responses, moderation, replacement cases, outreach) |
| `appointment` | APT (booking, walk-in intent, visit loop) |
| `clinical-screening` | DEF, laboratory, haemovigilance (deferrals, lab results, adverse events) |
| `eligibility-rules` | RUL (configurable rules engine; parameters from `01-domain-rules`) |
| `communication` | NTF, BOT, LOC content (notifications, messaging, bot channels, localization) |

### 3. Cross-context rules and enforcement

- Contexts reference each other by identifier only (Vernon rule 3).
- A context calls another through a port defined by the caller in its own application layer; the other context's infrastructure adapter implements it, exposed through a `<context>.public.ts` entry (a named file, not a barrel).
- Contexts react to each other through domain events with eventual consistency; dispatch uses the outbox of ENG-18.
- No cross-context imports except the shared kernel and public entries.
- Lint enforces layer direction and these import rules with `eslint-plugin-boundaries` (or `import/no-restricted-paths`). Today no tool enforces the Dependency Rule.

### 4. Read side: light CQRS per context

- Commands go through aggregates and repositories as today.
- Queries live in `application/<context>/queries/` as `<verb>-<noun>.query.ts` and use read ports defined by the application layer. Infrastructure implements them with Prisma and they return plain read DTOs, never aggregates.
- A cross-context view is built by the context that owns the screen, joining on ids in infrastructure.

### 5. Persistence and wiring

- A single `schema.prisma` and one migration history, grouped and commented by context, with context-prefixed table names (e.g. `identity_users`).
- No cross-context foreign keys (id-only references).
- One Nest module per context under `framework/di/modules/<context>/`.

### 6. Migration of the existing slice

The `user` slice moves into `identity-access` (`domain/identity-access/user/...`, `application/identity-access/...`) as a pure move with no behaviour change. It is done in a new horizontal task, created right after ENG-02: "Apply context folder scheme: move `user` to identity-access, add boundary lint, update backend/CLAUDE.md". ENG-16, ENG-17 and ENG-20 depend on it. The plan change goes through Jira and `tools/plan/` (JSON and `docs/implementation-plan.md`).

## Consequences

- Layer-first keeps one context's code spread over three trees, so boundaries rely on lint. Without the lint task landing, they are only conventions.
- The existing "no barrel files" convention gains one exception: the named `<context>.public.ts` entry.
- `backend/CLAUDE.md` (architecture tree, "Adding a new aggregate", file locations) must be rewritten in the move task.
- A single schema and migration history keep tooling simple but allow accidental coupling at the database level; the prefix and no-FK rules are the guard.
- Out of scope: the move itself, the lint configuration and the plan edits (the new task), and any concrete aggregate design.
