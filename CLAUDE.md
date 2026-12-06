# Bedonor

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project overview

Bedonor is a planned national blood-donation platform for Uzbekistan: a Donor and Recipient Portal (web, mobile, Telegram bot and mini app), a Blood Center Portal (transfusion centres, regional stations, hospital blood departments) and an Admin Portal for the platform operator. Users are donors, recipients and relatives, hospital staff, centre staff, and platform admins, moderators and support agents.

The repo is docs-first. The product is defined as 226 features in 36 areas across 4 portals, prioritised MVP / V1 / V2; 92 of the PRDs are written, and the rest are written when their Jira task comes up (label `prd-missing`). The docs deliberately contain no architecture, data-model or technology choices ("architecture is a separate task"). The architecture rules below come from this file, not from the docs. The backend service in `backend/` is the first code in the repo and is the **Bedonor backend**; its `user` slice is the reference implementation that new aggregates mirror. The code has no bounded-context level yet (the layout is flat by aggregate), so raise any new bounded context with the user instead of inventing a folder scheme. The docs name no bounded contexts: do not assume the docs' feature-area codes (ACC, REQ, ...) are bounded contexts.

## Repository layout

```
bedonor/
├── backend/             # NestJS + Prisma service (DDD + Clean Architecture) — see below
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
└── .mcp.json            # MCP config (confluence server; credentials come from the shell environment)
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

## Dev center (`dev-center/`)

A Next.js + MUI console, the centre of development: MVP progress (`dithered` hero), next task, grill, design and contract drafts, headless Claude implementation runs, tests and coverage per task. Jira is the source of truth for status; the console caches it in `dev-center/data/`. Run it with `cd dev-center && npm run dev` (127.0.0.1:3000). Its commands and layout are in `dev-center/README.md`, its design in `docs/architecture/dev-center-architecture.md`. Backend code rules below do not apply to it, except: no secrets in code, small files, tests for `src/lib`.

---

## Backend (`backend/`)

**Every section from here to the end of this file describes the backend.** Every backend command (npm scripts, Prisma, Docker) runs from `backend/`, never from the repo root, and every `src/...` path below is relative to `backend/` unless prefixed.

### Commands

```bash
cd backend                   # all commands below run from here
npm install                  # Install dependencies
npm test                     # Run tests (Jest, all *.spec.ts)
npm run build                # Build (nest build)
npx prisma generate          # Generate Prisma client from schema
npx prisma migrate dev       # Run database migrations
npx prisma studio            # Open Prisma GUI
```

The Prisma schema path is set in `package.json` (`src/infrastructure/database/orm/schema.prisma`), so bare `npx prisma ...` works. Equivalent npm scripts: `prisma:generate`, `prisma:migrate:dev`, `prisma:migrate:deploy`, `prisma:studio`. Other scripts: `start`, `start:dev`, `start:debug`, `start:prod`, `test:watch`, `test:cov`, `lint`, `lint:fix`. `docker compose up --build` starts Postgres and the app (host port 3001); the container entrypoint runs `prisma migrate deploy` before starting.

Local runs need `.env` copied from `.env.example` (`DATABASE_URL`, `PORT`, `NODE_ENV`); these are validated at startup by `src/infrastructure/configs/env.validation.ts`.

## Architecture

The Bedonor backend is a **NestJS + Prisma** TypeScript service with two explicit architectural commitments:

- **Domain-Driven Design** — the tactical patterns as implemented here: Entity, Value Object, Aggregate Root (with collect-then-dispatch Domain Events), Domain Service, Factory and Repository (interface), with ubiquitous language in names. Base types live in `src/domain/common/`.
- **Clean Architecture** — the Dependency Rule: source-code dependencies point inward only (infrastructure → application → domain). Ports (repository, identifier factory and Unit of Work interfaces) are defined in the inner layers; adapters implementing them live in `src/infrastructure/`.

```
src/
├── main.ts              # Bootstrap: helmet, CORS, global ValidationPipe/filter/interceptor, Swagger (non-production)
├── domain/              # Core business logic — no framework dependencies
│   ├── common/          # Base classes: Entity, Aggregate, ValueObject, Identifier, IdentifierFactory, EntityFactory, DomainEvent
│   └── user/            # User aggregate root, value objects (email, password), repository interface
├── application/         # Orchestration layer
│   ├── usecases/        # One file per use case (e.g., create-user.usecase.ts)
│   └── transaction/     # Unit of Work abstraction
└── infrastructure/      # Framework + I/O concerns
    ├── configs/          # App config, env validation, DI tokens
    ├── database/
    │   ├── orm/          # Prisma service + schema + migrations
    │   ├── models/       # Persistence model types
    │   └── repositories/ # Concrete repository implementations (Prisma)
    ├── framework/
    │   ├── app.module.ts # Root module
    │   ├── controllers/  # NestJS REST controllers + presenters + DTOs ({aggregates}/ subfolders)
    │   ├── di/modules/   # NestJS modules wiring DI
    │   ├── filters/      # Global exception filter
    │   └── interceptors/ # Global interceptors
    ├── identifier/       # ID generation factory
    ├── mappers/          # Domain ↔ persistence model mappers
    └── units-of-work/    # Concrete Unit of Work (Prisma transactions)
```

### Key patterns

- **Domain layer** depends on nothing outside itself. Entities extend base `Entity`/`Aggregate` classes. Value objects (e.g., `UserEmail`, `UserPassword`) validate invariants on construction.
- **Application layer** depends only on the domain layer (aggregates, value objects, ports) and its own ports. Use cases receive repository/UoW interfaces via constructor injection — never ORM directly.
- **Infrastructure layer** implements domain interfaces using ORM (Prisma) and exposes HTTP API via NestJS controllers.
- **Mappers** (`src/infrastructure/mappers/`) translate between domain entities and Prisma models — Prisma models must never leak into the domain or application layers.
- **Presenters** (`user.presenter.ts`) shape HTTP responses from domain entities — response shaping belongs here, not in controllers.
- **Unit of Work** wraps Prisma transactions. Use cases that need transactional consistency should receive a UoW factory, not individual repositories. Current limitation: `PrismaUnitOfWork.execute` calls `$transaction` but ignores the transaction client, and repositories use the root `PrismaService`, so work done inside it is **not** actually atomic yet. Thread the transaction client through the repositories before relying on it. No use case uses it today.

### Call stack

Every request must follow this path — no layer may be skipped:

```
Controller → Use Case / Domain Service → Repository / Gateway
```

- **Controller** extracts input from the HTTP request and calls a use case. It never calls a repository directly.
- **Use Case / Domain Service** orchestrates domain logic and delegates persistence to a repository or external gateway.
- **Repository / Gateway** performs the actual I/O (database query, external API call, etc.).

---

## Clean Architecture Layers

This project implements Robert C. Martin's Clean Architecture as four concentric layers. Each layer has a distinct role; the innermost layer is the most stable and abstract, the outermost is the most volatile and concrete.

```
┌──────────────────────────────────────────────┐
│  Infrastructure / Frameworks & Drivers       │  ← outermost
├──────────────────────────────────────────────┤
│  Interface Adapters (Presentation)           │
├──────────────────────────────────────────────┤
│  Application (Use Cases)                     │
├──────────────────────────────────────────────┤
│  Domain (Entities)                           │  ← innermost
└──────────────────────────────────────────────┘
```

### Domain (innermost) — `src/domain/`

Pure business logic with **zero framework dependencies**. Contains:
- Aggregate roots, entities, and value objects — the core business model
- Repository interfaces — persistence contracts (no implementation)
- Domain services — stateless cross-entity business logic
- Domain events — immutable records of what happened in the domain

This layer is the reason the system exists. It changes only when the business rules change.

### Application — `src/application/`

Orchestrates domain objects to fulfil system use cases. Contains:
- **Use cases** — one class per operation, coordinates aggregates and repositories
- **Unit of Work abstraction** — transactional boundary interface
- Input DTOs / command objects (when needed) — in the user slice these are exported interfaces in the use case file (e.g. `CreateUserInput`)

This layer has no business rules of its own. It tells domain objects *what to do*, not *how*.

### Interface Adapters (Presentation) — `src/infrastructure/framework/`

Converts data between the format the use cases need and the format the external world needs. Contains:
- **Controllers** — receive HTTP requests, call use cases
- **Presenters** — shape domain entities into HTTP response format
- **DTOs** — request/response validation schemas
- **NestJS modules** — wire dependency injection bindings

> In this project, Interface Adapters live under `infrastructure/framework/` rather than a separate top-level folder. The logical separation still applies: controllers and presenters are adapters, not infrastructure.

### Infrastructure (outermost) — `src/infrastructure/`

Everything that touches the outside world: databases, frameworks, external services. Contains:
- **ORM service** (`database/orm/`) — Prisma client wrapper
- **Persistence models** (`database/models/`) — ORM-specific types
- **Repository implementations** (`database/repositories/`) — concrete persistence
- **Mappers** (`mappers/`) — domain ↔ persistence model translation
- **Unit of Work implementations** (`units-of-work/`) — Prisma transaction wrapper
- **ID generation** (`identifier/`) — UUID factory
- **Config** (`configs/`) — application config, environment validation and DI tokens (not a DI container)

---

## The Dependency Rule

**Dependencies point inward only.** Nothing in an inner layer may know anything about an outer layer.

### Boundary rules

| From ↓ \ To → | Domain | Application | Infra / Presentation |
|----------------|--------|-------------|----------------------|
| **Domain**     | self   | **NO**      | **NO**               |
| **Application**| YES (entities, value objects, ports) | self | **NO**      |
| **Infra / Presentation** | YES | YES | self            |

### Concrete import restrictions

- `src/domain/` must **never** import from `application/`, `infrastructure/`, NestJS, or Prisma.
- `src/application/` must **never** import from `infrastructure/`. It receives infrastructure capabilities through ports (interfaces) defined in the domain (repositories, `IdentifierFactory`) or in the application layer itself (`UnitOfWork`), injected at runtime.
- `src/infrastructure/` may import from all layers — it is the wiring layer.

ESLint does not enforce these restrictions (no restricted-paths or boundaries rule is configured), so no tool will catch violations. Check every import you add against this table. At present `src/domain/` imports only other domain files and `src/application/` imports only domain files.

### Dependency Inversion Principle

When an inner layer needs to trigger outer-layer behaviour (e.g., persist data), it does not call the outer layer directly. Instead:
1. The **inner layer defines an interface** (port) — e.g., `UserRepository` in `src/domain/user/`
2. The **outer layer implements it** (adapter) — e.g., `UsersPrismaRepository` in `src/infrastructure/database/repositories/`
3. A DI container binds the interface to the implementation at startup

Control flow goes outward; source-code dependencies point inward.

In NestJS this binding is done per feature module in `src/infrastructure/framework/di/modules/` (e.g. `user.module.ts`):
- Repository and other TypeScript `interface` ports have no runtime token, so each gets a `Symbol` in `src/infrastructure/configs/di-tokens.ts` (`DI_TOKENS.USER_REPOSITORY`, `DI_TOKENS.IDENTIFIER_FACTORY`, `DI_TOKENS.UNIT_OF_WORK_FACTORY`) and is bound with `{ provide: DI_TOKENS.X, useClass: Adapter }`.
- Use cases are plain classes with no NestJS decorators. They are provided with `{ provide: SomeUseCase, useFactory: (...deps) => new SomeUseCase(...deps), inject: [DI_TOKENS...] }`, and controllers inject the use case class directly.
- Abstract-class ports (`IdentifierFactory`) can serve as their own token, but are still bound through `DI_TOKENS` for consistency.

### Data crossing boundaries

Data that crosses layer boundaries must be simple structures — primitives, plain objects, or DTOs. Never pass ORM models, framework request objects, or database rows into the domain or application layers. Mappers at the infrastructure boundary handle all translation.

In the user slice, the controller converts DTO primitives into domain value objects (`UserEmail.create(dto.email)`, `UserPassword.create(dto.password)`) and passes them in the use case input interface; `execute` returns the domain aggregate, and the presenter shapes it into the response. Operations that need only an id (get, delete) take a raw `string`.

---

## DDD Building Blocks

### Entity

An object defined by a **thread of continuity and identity**, not by its attributes.

- Has a **unique identifier** (ID) that persists throughout its lifecycle
- **Equality by identity**: two entities with the same ID are the same entity, regardless of other attribute values
- **Mutable** within the aggregate boundary — state can change over time
- Has a **lifecycle** — creation, state transitions, possible deletion
- Encapsulates business logic that governs its own state transitions

Example in this project: `User` (`src/domain/user/user.entity.ts`)

Base type (`src/domain/common/entity.ts`): `Entity<T extends object>` holds an `Identifier` (`id`), copies props onto itself with `Object.assign`, and requires subclasses to implement `validate()`. The constructor does **not** call `validate()`. `equals()` compares identity only. Subclasses declare their state fields with `public declare`.

### Value Object

An object with **no conceptual identity**, defined entirely by its attributes.

- **Immutable** — once created, it never changes. To "modify" a value object, create a new one
- **Equality by value**: two VOs with identical attributes are considered equal
- **Self-validating** — validates invariants on construction and rejects invalid state
- **Side-effect free** — methods return new values without modifying existing state
- No lifecycle, no history, no ID
- Lightweight and freely shareable (no aliasing risk because immutable)

Examples in this project: `UserEmail` (`src/domain/user/value-objects/user-email.vo.ts`), `UserPassword` (`src/domain/user/value-objects/user-password.vo.ts`)

Base type (`src/domain/common/value-object.ts`): `ValueObject<T extends object>` has a **protected** constructor that assigns props, calls the abstract `validate()` (which throws on an invariant violation), then deep-freezes the instance. Subclasses expose a `public static create(...)` that calls `new X({...})`. `equals()` is false across different classes (a `UserId` never equals an `Identifier` with the same value) and compares nested value objects, dates and arrays by value. `unpack()` returns a frozen plain copy. Single-value VOs declare `public declare readonly value: string`.

### Aggregate Root

An Entity that serves as the **single entry point** to a cluster of related Entities and Value Objects (the "aggregate").

- Defines the **consistency boundary** — all invariants within the aggregate are enforced by the root
- Defines the **transactional boundary** — one transaction modifies one aggregate
- **External objects may only hold references to the aggregate root**, never to internal entities or value objects
- **One repository per aggregate root** — internal entities are loaded and persisted only through the root
- Responsible for coordinating changes to all members of the aggregate
- A single command should modify only one aggregate

Example in this project: `User` is the aggregate root that owns `UserEmail` and `UserPassword`. External code references the `User`, never the VOs directly for persistence.

#### Vaughn Vernon's Four Rules of Aggregate Design

1. **Model true invariants in consistency boundaries** — an invariant is a business rule that must always be consistent. A properly designed aggregate can be modified entirely within one transaction.
2. **Design small aggregates** — limit the aggregate to just the root entity and a minimal number of value-typed properties. Favour value objects over child entities. Large aggregates cause performance problems and optimistic concurrency conflicts.
3. **Reference other aggregates by identity only** — store `productId: Identifier`, not `product: Product`. This prevents loading related aggregates unnecessarily and keeps aggregates small.
4. **Use eventual consistency outside the boundary** — when a single command affects multiple aggregates, use domain events and asynchronous subscribers rather than trying to modify multiple aggregates in one transaction.

#### Aggregate Root Anti-Patterns

| Anti-pattern | Why it's harmful |
|--------------|-----------------|
| **Bloated aggregate** | Performance degradation, frequent concurrency conflicts, memory pressure |
| **Anemic domain model** | Aggregate becomes a data bag with getters/setters; all logic leaks to services |
| **Cross-aggregate transactions** | Modifying multiple aggregates in one transaction violates transactional boundaries |
| **Public setters** | Bypasses invariant enforcement — use domain methods with ubiquitous language instead |
| **Exposing mutable collections** | External code mutates child collections, bypassing the root's invariant checks |
| **Database-driven boundaries** | Aggregate boundaries must follow business rules, not table schemas |
| **Using aggregates as read models** | Inflates aggregate boundaries to serve query needs — use CQRS instead (no query-side pattern exists in the backend yet, so propose one to the user before adding it) |

Because aggregate state fields are declared `public declare` on the subclass (as in `User`), TypeScript will not stop outside code assigning them. Change state only through domain methods such as `User.changeEmail()` and `User.changePassword()`, never by assigning fields from a use case or controller.

#### Domain Events and the Collect-Then-Dispatch Pattern

Aggregate roots collect domain events internally during state changes via the protected `addDomainEvent()` method. The infrastructure layer (repository or Unit of Work) pulls events after successful persistence via `pullDomainEvents()`, then dispatches them. This ensures:
- Events are only dispatched when the aggregate is successfully persisted
- The domain layer stays free of dispatching concerns (no static dispatchers)
- Events are consumed exactly once per persist cycle

`pullDomainEvents()` returns a copy and clears the queue. The `DomainEvent` interface (`src/domain/common/domain-event.ts`) requires `occurredOn: Date` and `eventName: string`. No concrete events and no dispatcher exist yet: `UsersPrismaRepository.save` only upserts and never calls `pullDomainEvents()`. The first feature that raises events must add the pull-and-dispatch step in the repository or Unit of Work.

### Domain Event

An **immutable record** of something meaningful that happened in the domain.

- Named in **past tense** using ubiquitous language (e.g., `UserRegistered`, `OrderPlaced`)
- Enables **loose coupling** between aggregates — aggregates publish events rather than calling each other
- Contains the data needed by consumers to react to the event
- Collected inside aggregates, dispatched by infrastructure after persistence
- Supports audit trails and event-sourcing patterns
- Business-focused, not technical
- **Domain events vs integration events**: domain events are in-process (within a bounded context); integration events propagate across microservice/bounded context boundaries via a message bus

### Domain Service

A **stateless** operation that involves domain logic but does not naturally belong to a single Entity or Value Object.

- **Stateless** — no instance state; operates only on input parameters
- Named using **ubiquitous language** (e.g., `TransferFunds`, `CalculateShippingCost`)
- Used when an operation spans multiple aggregates or when forcing the logic into one entity would distort its responsibility
- Lives in the **domain layer**, not the application layer — it contains business rules

### Factory

Encapsulates **complex construction** of aggregates or entities.

- Ensures objects are always created in a **valid state**
- Hides construction complexity from calling code
- Useful for aggregate roots that require multiple VOs and validation on creation
- Can be a static factory method on the aggregate root or a standalone factory class

Building blocks in `src/domain/common/`:
- `EntityFactory<TEntity, TInput>` — abstract class; `create(input)` generates an id via `IdentifierFactory`, calls your `build(id, input)`, calls `entity.validate()`, and returns the entity. Extend it for new aggregates.
- `IdentifierFactory` — abstract class with `generate(): Identifier`. The implementation is `UuidIdentifierFactory` (UUIDv7) in `src/infrastructure/identifier/`.
- `User.reconstitute(id, fields)` is a static method that **bypasses validation** (its comment: data is already valid when stored). `UserMapper` uses it to rehydrate an aggregate from persistence data. No concrete factory exists yet: `CreateUserUseCase` builds a new `User` with `reconstitute` and then calls `user.validate()` itself. For new aggregates, do not copy that shortcut; create them through an `EntityFactory` subclass or a static factory method so that `validate()` always runs.

### Repository (Interface)

A **collection-like abstraction** for persisting and retrieving aggregate roots.

- Interface lives in the **domain layer** — it is part of the domain contract
- Implementation lives in the **infrastructure layer** — it is a persistence detail
- **One repository per aggregate root** — never for internal entities
- Methods use **domain language** (`findByEmail`, not `selectWhereEmailEquals`)
- Returns **fully constituted aggregates** — mappers reconstruct domain objects from raw persistence data
- Behaves like an in-memory collection: add, remove, find

---

## Decision Guide: Entity vs Value Object vs Aggregate Root

When modelling a new concept, follow this decision flow:

```
1. Does it need a UNIQUE IDENTITY tracked across time?
   ├── NO  → Value Object
   └── YES → Entity
              │
              2. Is it the GATEWAY to a cluster of related objects
                 that must stay consistent together?
                 ├── NO  → Entity (within an existing aggregate)
                 └── YES → Aggregate Root (gets its own repository)
```

### Additional heuristics

| Signal | Likely type |
|--------|-------------|
| Two instances with identical attributes should be **equal** | Value Object |
| You need to **track changes** over its lifetime | Entity |
| It can be **replaced wholesale** without side effects | Value Object |
| External objects need to **reference it directly** by ID | Aggregate Root |
| It is always **created, loaded, and saved together** with a parent | Entity within an aggregate |
| It **validates invariants on construction** and is then immutable | Value Object |
| It defines a **transactional boundary** — changes must be atomic | Aggregate Root |

### Examples

| Concept | Type | Reasoning |
|---------|------|-----------|
| User | Aggregate Root | Has identity, owns email/password VOs, external reference target, gets own repository |
| UserEmail | Value Object | No identity, immutable, equal by value, self-validates format |
| UserPassword | Value Object | No identity, immutable, self-validates length (minimum 8 characters) |
| Order | Aggregate Root | Has identity, owns line items, transactional boundary |
| OrderLineItem | Entity | Has identity within the order, but accessed only through Order aggregate |
| Money | Value Object | No identity, immutable, equal by amount+currency |
| Address | Value Object | No identity, immutable, equal by all fields |

(`Order`, `OrderLineItem`, `Money` and `Address` are illustrations of the decision flow, not Bedonor code.)

---

## Repository Encapsulation

### Interface in domain, implementation in infrastructure

```
src/domain/user/user.repository.ts          ← interface (port)
src/infrastructure/database/repositories/
  users-repository.prisma.ts                 ← implementation (adapter)
```

The domain layer **defines** what persistence operations are available. The infrastructure layer **decides how** to perform them (Prisma, SQL, in-memory, etc.). This is Dependency Inversion.

### Only for aggregate roots

Repositories exist **only for aggregate roots**. Internal entities of an aggregate are accessed, modified, and persisted exclusively through the aggregate root's repository.

Why: If you create repositories for internal entities, you bypass the aggregate root's invariant enforcement and can violate consistency guarantees.

### Fully constituted aggregates

Repositories never return raw data or partial objects. They use **mappers** (`src/infrastructure/mappers/`) to reconstruct complete domain aggregates from persistence models. Loading a `User` from the database must return a fully constructed `User` aggregate with valid `UserEmail` and `UserPassword` value objects — not a flat row.

### Domain language in method signatures

Repository methods use business terminology:
- `findByEmail(email: UserEmail)` — not `selectWhereEmailEquals`
- `save(user: User)` — not `upsertUserRecord`
- `findById(id: string)` — not `getByPrimaryKey`

`UserRepository` today is exactly `findById(id: string)`, `findByEmail(email: UserEmail)`, `save(user: User)` and `delete(id: string)`. Ids are passed as the raw `Identifier.value` string. `UserId` (`src/domain/user/user.id.ts`, `extends Identifier`) exists but is not used by `User`, the repository or the use cases, which all work with `Identifier` and `string`.

**Known gap:** `UserPassword` only checks length and `UserMapper.toPersistence` stores `password.value` unhashed; there is no hashing port. Do not copy this for any secret. Before real credentials are stored, define a hashing port in the domain (e.g. `PasswordHasher`), implement it in `src/infrastructure/`, and persist only the hash.

---

## Layer Decomposition

### Domain Layer (`src/domain/`)

| Component | Location | Responsibility |
|-----------|----------|----------------|
| Base classes | `common/` | `Entity`, `Aggregate`, `ValueObject` abstract base types with identity/equality semantics; also `Identifier`, `IdentifierFactory`, `EntityFactory`, `DomainEvent` |
| Aggregate roots | `{aggregate}/` | Core business rules, invariant enforcement, state transitions |
| Value objects | `{aggregate}/value-objects/` | Self-validating immutable values that describe characteristics |
| Repository interfaces | `{aggregate}/` | Persistence contract — what operations exist, not how they work |
| Domain services | `{aggregate}/` | Stateless cross-entity business logic using ubiquitous language |
| Domain events | `{aggregate}/events/` | Immutable records of domain-significant occurrences |

### Application Layer (`src/application/`)

| Component | Location | Responsibility |
|-----------|----------|----------------|
| Use cases | `usecases/` | One operation per class; orchestrates domain objects and repositories to fulfil a system task |
| UoW abstraction | `transaction/` | Transactional boundary interface; use cases that need atomicity receive a UoW factory |

Use case conventions (from the user slice):
- Plain class, no decorators, no `@nestjs` imports. Named `<Verb><Noun>UseCase` in `<verb>-<noun>.usecase.ts`.
- Dependencies come through the constructor as `private readonly` domain interfaces; one `public async execute(...)` method.
- Failures are thrown as `Error` with a message (`'User with this email already exists'`, `` `User with id "${id}" not found` ``). Update and delete throw when the aggregate is missing; `GetUserUseCase` returns `null` instead.

### Infrastructure Layer (`src/infrastructure/`)

| Component | Location | Responsibility |
|-----------|----------|----------------|
| ORM service | `database/orm/` | Prisma client wrapper; singleton database connection. Also holds `schema.prisma` and `migrations/` |
| Persistence models | `database/models/` | ORM-specific types representing database rows (hand-written interfaces such as `UserPersistenceModel`) — **never leak upward** |
| Repository impls | `database/repositories/` | Concrete persistence using Prisma + mappers; implements domain repository interfaces |
| Mappers | `mappers/` | Bidirectional translation: domain aggregate ↔ persistence model |
| UoW impls | `units-of-work/` | Prisma `$transaction()` wrapper; implements application UoW interface |
| ID generation | `identifier/` | UUID/ID factory injected into use cases |
| Config / DI | `configs/` | `appConfig` and its `AppConfig` type, `env.validation.ts`, and the `DI_TOKENS` symbols |
| Controllers | `framework/controllers/` | HTTP request handling; extracts input, calls use case, delegates response to presenter |
| Presenters | `framework/controllers/` | Shapes domain entities into HTTP response format; hides internal domain details (lives next to its controller, e.g. `controllers/users/user.presenter.ts`) |
| DTOs | `framework/controllers/{aggregates}/dto/` | Request validation schemas (input boundary); `class-validator` decorators, validated by the global `ValidationPipe` |
| NestJS modules | `framework/di/modules/` | Wires domain interfaces to infrastructure implementations via NestJS DI |
| Filters / interceptors | `framework/filters/`, `framework/interceptors/` | `GlobalExceptionFilter` (HTTP exceptions keep their status; anything else becomes a 500 `INTERNAL_SERVER_ERROR`) and `LoggingInterceptor`, both registered in `main.ts` |

HTTP error mapping: controllers catch use case errors and rethrow them as NestJS exceptions (`ConflictException` for "already exists", `NotFoundException` for "not found" or a `null` result). An unmapped `Error` reaches the filter as a 500. The mapping is by message substring (`message.includes('already exists')` gives 409; `'not found'` or a `null` result gives 404), so the wording of use case error messages is part of the contract: keep those phrases, or introduce typed domain errors and update every controller together.

---

## Adding a new aggregate or feature

Derived from the file layout of the `user` slice; mirror it, file for file, except `user.id.ts` (unused) and the `reconstitute` shortcut in `CreateUserUseCase`:

1. **Domain** — `src/domain/{aggregate}/`: `{aggregate}.entity.ts` (extends `Aggregate`, implements `validate()`), `value-objects/*.vo.ts` (extend `ValueObject`), `{aggregate}.repository.ts` (interface). Add a factory (`{aggregate}.factory.ts` extending `EntityFactory<{Aggregate}, {Aggregate}Input>`, whose constructor takes `IdentifierFactory`, or a static factory method) so new aggregates pass through `validate()`; reserve `reconstitute` for mappers. Do not add a `{aggregate}.id.ts`; use `Identifier`. Add `events/` or domain services only when needed.
2. **Application** — `src/application/usecases/{verb}-{aggregate}.usecase.ts`, one per operation, with an exported input interface in the same file. Create use cases inject the domain factory plus the repository (`CreateUserUseCase` injects `IdentifierFactory` instead, which is the shortcut described under Factory).
3. **Persistence** — add the model to `src/infrastructure/database/orm/schema.prisma` and create a migration (`npx prisma migrate dev`); add `database/models/{aggregate}.model.ts`, `mappers/{aggregate}.mapper.ts` and `database/repositories/{aggregates}-repository.prisma.ts` implementing the domain interface.
4. **HTTP** — `framework/controllers/{aggregates}/` with `{aggregate}.controller.ts`, `{aggregate}.presenter.ts` and `dto/*.dto.ts`. The controller builds value objects from DTO primitives, calls the use case, catches use case `Error`s and rethrows them as `ConflictException` / `NotFoundException`, and returns `{Aggregate}Presenter.toResponse(...)`.
5. **Wiring** — add a repository token to `configs/di-tokens.ts` and create `framework/di/modules/{aggregate}.module.ts` with: `controllers: [{Aggregate}Controller]`; `{ provide: DI_TOKENS.{AGGREGATE}_REPOSITORY, useClass: {Aggregates}PrismaRepository }`; a provider for the domain factory if you added one (`useFactory` injecting `DI_TOKENS.IDENTIFIER_FACTORY`); and one `useFactory` provider per use case. `PrismaService` needs no import because `DatabaseModule` is global. `UserModule` binds `IDENTIFIER_FACTORY` and `UNIT_OF_WORK_FACTORY` itself and exports only `USER_REPOSITORY`, so a new module must bind the ports it injects (`{ provide: DI_TOKENS.IDENTIFIER_FACTORY, useClass: UuidIdentifierFactory }`) or you move them to a shared module. Then import the module in `framework/app.module.ts`.
6. Add co-located `*.spec.ts` files (see Code conventions).

---

## Code conventions

- **Imports**: relative only; there are no path aliases and no barrel files. Order is enforced by ESLint: external packages, then local value imports, then a separate `import type { ... }` block, alphabetised, with a blank line between groups. Use `import type` for symbols used only as types.
- **Files**: kebab-case. Most files carry a role suffix — `.entity.ts`, `.vo.ts`, `.id.ts`, `.repository.ts`, `.usecase.ts`, `.model.ts`, `.mapper.ts`, `.controller.ts`, `.presenter.ts`, `.dto.ts`, `.module.ts`, `.filter.ts`, `.interceptor.ts`, `.factory.ts` (infrastructure), `.spec.ts`. Domain base files use plain kebab-case (`entity-factory.ts`, `identifier-factory.ts`, `domain-event.ts`). Adapter files carry a technology suffix (`users-repository.prisma.ts`, `unit-of-work.prisma.ts`).
- **Classes**: PascalCase; value objects prefixed with the aggregate (`UserEmail`); no `I` prefix on interfaces (lint error). Every class member has an explicit `public`/`private`/`protected` modifier.
- **ESLint (errors)**: explicit return types, no `any`, no non-null assertions, no floating promises, `consistent-type-imports`, 2-space indent, single quotes, semicolons, trailing commas on multiline, curly braces always. Warnings: lines over 120 columns, files over 800 lines, functions over 50 lines. Run `npm run lint` from `backend/` before finishing. `backend/.husky/pre-commit` runs `lint-staged` (`eslint --fix` then `eslint` on staged `src/**/*.ts`), but husky only installs it when `.git` is in the directory where `npm install` runs; with git rooted at the repo root and the hook living in `backend/`, it is not active unless wired up (for example `core.hooksPath`). Do not rely on it.
- **Tests**: Jest + ts-jest, `*.spec.ts` co-located next to the source, Jest globals (no imports), hand-written doubles built with `jest.fn` and no other mocking library. The `src/domain/common/` specs group their code under `// --- Test doubles ---`, `// --- Helpers ---` and `// --- Tests ---` comments; the controller specs build doubles in `beforeEach`, so that grouping is optional. Spec files get relaxed lint rules (`any`, unsafe access, `console`, function length). Specs exist for `src/domain/common/`, the identifier factory and the controllers; none yet for `User`, the value objects, use cases, mappers or repositories. No coverage threshold is configured.
- **Secrets and config**: never hardcode secrets; read configuration through `ConfigService` / `appConfig`, and validate new environment variables in `env.validation.ts`.
