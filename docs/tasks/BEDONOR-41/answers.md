# BEDONOR-41 (ENG-04): grill answers

No PRD exists for this task, so there are no §14 questions. OD-14 (processors) and the new OD-15 (Telegram messaging basis) apply. All other answers are tech decisions, recorded in [ADR-004](../../architecture/adr-004-telegram-bot-runtime.md).

## 1. Bot placement

Question: where do the donor and staff bots run?
Answer: inside the backend as an adapter module in each bounded context. (Recommendation was a separate `bot/` repo; the user chose in-backend.)

## 2. Bot framework

Question: which Telegram framework?
Answer: grammY, wrapped in thin Nest providers, behind a port in each context's infrastructure layer.

## 3. Update delivery

Question: webhook or long polling?
Answer: long polling in every environment, with a single dedicated poller per bot. (Recommendation was webhook in production; the user chose polling everywhere.)

## 4. Poller process

Question: how is the single poller instance run?
Answer: one worker deployment per bot (donor-bot worker, staff-bot worker). (Recommendation was one worker process for both bots.)

## 5. Outbound messages

Question: how do bot sends from notifications and broadcasts get queued and throttled?
Answer: domain events through a transactional outbox, then a queue consumed by each bot worker, with grammY throttler and auto-retry.

## 6. Staff identity

Question: how are staff users authenticated in the staff bot?
Answer: one-time link code issued in the web/centre portal, binding the Telegram user ID to the staff account; RBAC re-checked on each action.

## 7. Donor identity and consent

Question: how are donors linked, and when may the bot message them?
Answer: `/start` with a one-time link code from the donor portal or app; the bot stores the binding and an explicit opt-in to notifications; per-channel opt-out is honoured by the outbox consumer. (Policy aspects go to OD-15.)

## 8. Language

Question: which language do bot messages use?
Answer: stored preferred language on the account, defaulting from Telegram `language_code` at link time, with a picker in `/start` and `/settings`.

## 9. Queue technology

Question: which queue carries outbox sends to the bot workers?
Answer: BullMQ on Redis. (Recommendation was a Postgres-backed queue; the user chose BullMQ.) Redis hosting goes into the infrastructure decision.

## Follow-ups

- Infrastructure decision (ENG hosting task): host Redis, run one replica per bot worker, and cover the outbox relay.
- ACC PRDs: describe the shared one-time link-code mechanism for staff and donors.
- OD-15: legal review of Telegram messaging basis and retention of Telegram user IDs.
- ADR-002 context map: note the bot-adapter pattern.
