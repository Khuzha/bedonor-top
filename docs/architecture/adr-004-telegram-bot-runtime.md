# ADR-004: Telegram bot framework and runtime model

- Status: Accepted
- Task: BEDONOR-41 (ENG-04)
- Date: 2026-12-06

## Context

The platform has two Telegram bots: a donor bot (reminders, eligibility, booking, urgent-request responses, notifications) and a staff bot (centre and hospital staff actions). ADR-002 puts the backend in bounded contexts with Clean Architecture; ADR-003 keeps the mini app as a separate frontend. The bots need a framework, a way to receive updates, a way to send messages at Telegram's rate limits, identity binding for both audiences, and language handling.

## Decision

1. **Placement: inside the backend.** Each bounded context that needs bot behaviour gets an adapter module for it. The bots are not a separate repo. The application layer calls the same use cases as the HTTP API; no HTTP hop and no bypass of domain rules.
2. **Framework: grammY**, wrapped in thin NestJS providers. The grammY `Bot` and its plugins live only in each context's infrastructure (adapter) layer, behind a port. Application and domain code never import grammY.
3. **Update delivery: long polling in every environment.** Each bot has one dedicated poller process. There is no public webhook endpoint and no webhook secret. Telegram's update queue (up to 24 h) covers restarts.
4. **Runtime: two worker deployments**, `donor-bot` and `staff-bot`. Both run from the backend image in a worker mode selected by an environment flag. API replicas run with bots disabled. Each worker runs exactly one replica for its bot.
5. **Outbound messages: transactional outbox, then a BullMQ queue on Redis.** A context writes a notification intent to the outbox in the same transaction as the domain change. A relay enqueues it on the bot's queue. Each bot worker consumes its queue and sends through grammY `throttler` and `auto-retry`, honouring Telegram's 429 `retry_after`. A failed send never rolls back the domain action. The donor-bot consumer checks the per-channel opt-out at send time.
6. **Staff identity: link code.** A staff user requests a one-time link code in the centre or web portal. They send it to the staff bot, which binds the Telegram user ID to the staff account. Each command re-checks RBAC through the same authorization services as the web API. The bot grants no extra rights, and the binding can be revoked.
7. **Donor identity and consent: link code, then opt-in.** The donor sends `/start` with a one-time code from the donor portal or app, which binds the Telegram user ID to the account. Notifications require an explicit, timestamped opt-in stored as a consent event. Per-channel opt-out is honoured by the outbox consumer. Unlinked or opted-out users receive no notifications. Anonymous use (for example general eligibility questions) involves no personal data.
8. **Language: stored preference.** The account stores a preferred language (uz, ru or en). It defaults from Telegram `language_code` at link time and can be changed through a picker in `/start` and `/settings`. Notifications use the stored value.
9. **Redis** is introduced for BullMQ. Its hosting is part of the infrastructure decision and is not fixed here.

## Consequences

- Bot adapters add `telegram` infrastructure to each bot-facing bounded context, and the context map in ADR-002 gains a bot-adapter note.
- Two worker deployments and one Redis service must be hosted and monitored. The infrastructure decision (ENG hosting task) must cover Redis, worker scaling (1 replica each) and the outbox relay.
- Polling means a single poller per bot. Scaling a bot beyond one process is not supported without a new ADR (for example, moving to webhooks).
- The outbox relay and the queue consumer must be idempotent (dedupe key per outbox row) because BullMQ retries are at-least-once.
- Telegram is a processor of personal data (OD-14). The consent model in decision 7 is the basis for donor notifications (see OD-15).
- The staff and donor link-code flows share one mechanism (single-use, short-lived codes) that the ACC PRDs must describe.
