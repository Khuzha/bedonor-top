# BEDONOR-3 (ENG-02): grill answers

No PRD exists for this task, so there are no §14 questions. No OD-nn row applies. All answers are tech decisions, recorded in [ADR-002](../../architecture/adr-002-bounded-contexts-and-backend-folder-scheme.md).

## 1. Folder scheme

Question: context-first modular monolith, layer-first with context subfolders, or separate deployables?
Answer: layer-first with context subfolders (`domain/<context>/`, `application/<context>/`, `infrastructure/.../<context>/`). The recommendation was the context-first modular monolith; the user chose otherwise.

## 2. Bounded-context map

Answer: accepted as proposed. Eight contexts: identity-access (ACC, SAF, PRV sessions), donor (DPR, ELG, LCY, GAM, DNR), centre-network (HOS, ONB, SCH, STK, DRV), request-response (REQ, RSP, MOD, OUT), appointment (APT), clinical-screening (DEF, lab, haemovigilance), eligibility-rules (RUL), communication (NTF, BOT, LOC content). Shared kernel: SHD reference data, audit and consent (PRV), base types, identifier factory, Unit of Work; no business behaviour. Refined per context when its PRDs are grilled.

## 3. Cross-context communication and enforcement

Answer: ports plus events plus lint-enforced boundaries. Id-only references; caller-owned ports exposed through a `<context>.public.ts` entry (not a barrel); domain events with eventual consistency via the ENG-18 outbox; `eslint-plugin-boundaries` (or `import/no-restricted-paths`) for layer direction and no cross-context imports except shared kernel and public entries.

## 4. Existing `user` slice and persistence

Answer: move `user` into `identity-access`. Keep a single `schema.prisma` grouped by context (with context-prefixed table names and no cross-context foreign keys, per the ADR). The recommendation was a multi-file Prisma schema per context; the user chose the single schema.

## 5. Read side

Answer: light CQRS per context. Queries in `application/<context>/queries/` as `<verb>-<noun>.query.ts`, application-defined read ports implemented in infrastructure, plain read DTOs, cross-context views built by the context that owns the screen.

## 6. Where the migration happens

Answer: a new horizontal task right after ENG-02, "Apply context folder scheme: move `user` to identity-access, add boundary lint, update backend/CLAUDE.md". ENG-16, ENG-17 and ENG-20 depend on it. The plan change goes through Jira and `tools/plan/` (JSON and `docs/implementation-plan.md`).
