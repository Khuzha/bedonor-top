# OPS-02 — Notification delivery monitoring

| Field | Value |
|---|---|
| Feature ID | OPS-02 |
| Portal | Admin Portal |
| Area | Operations, Integrations and Audit (OPS) |
| Priority | MVP |
| Status | Draft |
| Depends on | NTF-01 |
| Related | ACC-01, ACC-02, ACC-05, NTF-02, NTF-03, NTF-05, SHD-08, CFG-03, CFG-05, CFG-06, USR-06, OUT-01, ONB-05, CNT-02, PRV-03; from V1 NTF-04, OPS-03, OPS-05, PRA-05, PRV-04, ANA-02; V2 NTF-07 |

## 1. Summary

OPS-02 is the Admin Portal console in which the platform operator sees whether Bedonor's messages reach people, what they cost, and what to do when they do not. It reads the delivery log [00 §2.16 Delivery log] that NTF-01, and ACC-01 for one-time codes, write for every attempt on every channel. From it OPS-02 provides:

- delivery and failure rates per channel, gateway, template, language and alphabet;
- channel health with outage detection, out-of-band alerts and automatic protection: failing gateways are skipped and broadcasts pause, as [02 §14.3] expects of OPS-02;
- SMS cost in whole so'm per encoding (GSM-7 or UCS-2), gateway, traffic type and budget line, with each centre's usage, forecast and a monthly reconciliation against gateway invoices;
- bounce handling: a catalogue that classifies every provider error, and what follows a permanent failure (a broken Telegram link, an SMS hold, a support Task for a suspected reissue);
- read-only lists of numbers marked foreign, dormant and held [00 §2.13 Number marked foreign], and of unknown operator codes (ACC-01 BR-3);
- bulk resend of transactional messages that failed during an outage.

It serves platform administrators [00 P9] and, read-only, support agents [00 P10]. Local facts shape it: Telegram is primary and SMS the fallback [03 §6]; the official characters ʻ and ʼ of Uzbek Latin and all Cyrillic letters push an SMS into UCS-2, cutting a segment from 160 to 70 characters [03 §5]; gateways price by traffic type and pre-approve senders and texts ([03 §5], [03 U6]); numbers are reissued after inactivity [03 U5]; and under Health Law 265-I Art. 45 operators must not learn who received a health-related message.

Reference platforms: the American Red Cross separates transactional from promotional texts with STOP and HELP keywords, yet a deferred donor kept receiving its promotional texts, a failure that per-template monitoring of suppressions exposes. Local gateways such as Eskiz and PlayMobile report delivery by status polling or callbacks, and OPS-02 relies on those receipts.

## 2. Goals and non-goals

**Goals**

- G1: A channel or gateway outage is detected within `delivery.outage_window_minutes` of its start (at low traffic, after `delivery.outage_consecutive_failures_count` failures in a row), and every active `platform_admin` is told on a channel other than the failing one.
- G2: Every SMS segment, Telegram Gateway code and missed call carries a cost and a budget line; each month's totals match the gateway invoices within `delivery.reconciliation_variance_percent`.
- G3: At least 99% of SMS segments to people whose `sms_letters` is `latin` leave in GSM-7 (the CFG-05 goal, measured here); every unexpected UCS-2 send is traced to its template and variable the same day.
- G4: Transactional messages reach at least 98% of the people they are not suppressed for, on some channel; 95% of first one-time codes are delivered within 30 seconds (the ACC-01 goal, measured here).
- G5: No SMS other than a one-time code goes to a number after it reaches `delivery.sms_hard_bounce_threshold_count` permanent failures.
- G6: No operator role can learn from OPS-02 which person received a `health`-class message.

**Non-goals** (owners in brackets)

- Sending, the cascade, retries, deduplication, suppression, each message's send-by time and the delivery log itself (NTF-01).
- One person's delivery log, rendered texts and single resends, codes included (USR-06; ACC-01 BR-23).
- Texts, senders, channel switches, caps, quiet hours, top-ups and SMS-budget warnings (CFG-05); counting and enforcing caps (SHD-08).
- Transitions of `phone_verification` and `telegram_link` (ACC-05, ACC-02).
- Preferences and STOP (NTF-02); broadcast composition and per-broadcast reports (NTF-05, OUT-01).
- Gateway contracts and credentials, and health checks of other integrations (deployment configuration until OPS-03, V1).
- The status page and incident banners (OPS-05, V1); breach records (PRA-05, V1); funnels (ANA-02, V1).

## 3. Users and roles

Access follows [00 §4.6 M60].

| Role | Persona | In OPS-02 |
|---|---|---|
| `platform_admin` | [00 P9] | Full: every view; acknowledges and resolves alerts; overrides health; runs bulk resends; keeps prices, invoice entries and settings; receives alerts |
| `support_agent` | [00 P10] | Read: views, lists and alerts, to answer "my code did not come"; works bounce Tasks and acts on numbers only in the support console (USR-06, [00 §4.6 M42]) |
| `super_admin` | — | Read; told when a critical alert stays unacknowledged |
| `compliance_officer` | — | No access; receives possible-misdirection notices (BR-19) |
| `centre_admin` | [00 P8] | No access; sees the centre's SMS usage, cost and forecast computed here in ONB-05 ([00 §4.6 M38]) and CFG-05's budget warnings |
| `centre_coordinator` | — | No access; sees per-broadcast delivery counts in OUT-01 (NTF-05) |
| Every other role | — | None |

## 4. User stories

1. As a platform administrator [00 P9], I want an alert by SMS when Telegram stops delivering and by Telegram when SMS does, so that codes and reminders never fail unnoticed.
2. As a platform administrator, I want non-urgent broadcasts to pause during an outage and resume after it, so that a recall does not spend the SMS budget on a dead channel.
3. As a platform administrator, I want SMS cost by encoding and template, so that I can find a Latin text that silently went out in UCS-2.
4. As a platform administrator, I want each centre's usage, cost and forecast and a monthly reconciliation, so that a station director gets a predictable SMS bill [00 P8].
5. As a support agent [00 P10], I want to see that a gateway is down, so that I can tell a caller the delay is ours, not theirs.
6. As a support agent, I want a Task when a donor's number bounces as out of service, so that I check for a reissue before personal messages reach a stranger.
7. As a platform administrator, I want to resend the booking confirmations that failed during an outage, so that donors still have them.

Unhappy paths: low night traffic must not look like an outage; late receipts must not show as failures; an administrator who filters attempts by a deferral template is refused; an alert about Telegram is never sent only by Telegram.

## 5. How it works

### 5.1 Entry points

- Admin Portal › Operations › "Delivery" (Yetkazish / Доставка), with the tabs of section 5.5.
- Alert notices on Telegram and SMS, each with a deep link to the alert.
- Links from CFG-05 (template review and the "SMS budgets" tab), USR-06 (channel banner and bounce Tasks), NTF-05 and OUT-01 (the reason a broadcast paused) and ONB-05 (centre usage).

### 5.2 Main flow

1. For every attempt NTF-01 writes a record with the fields of section 7; ACC-01 writes its code attempts to the same log.
2. Each provider response and receipt is classified with the bounce catalogue (BR-6); NTF-01 uses the class to retry, fall back or stop.
3. Health per channel and per gateway is recomputed at least once a minute (BR-3).
4. On `degraded` or `down` an alert opens (BR-12) and notices go out of band (BR-13). On `down`, NTF-01 skips the gateway and NTF-05 pauses broadcasts (BR-4).
5. Probes measure the `down` channel until it recovers (BR-3); the alert then resolves itself, broadcasts paused for the outage resume (BR-5), and the administrator reviews the "Resend" tab (BR-17).
6. Each attempt is costed (BR-8), and line totals and forecasts update (BR-9).
7. Permanent destination failures trigger the bounce consequences (BR-7).
8. At 00:30 each night the previous day's figures are fixed, marked "Provisional" until `delivery.receipt_wait_hours` has passed, and the template, encoding, cost and unknown-code checks run (BR-11, BR-18).
9. When a gateway invoice arrives, the administrator enters it and closes the month (BR-10).

### 5.3 Alternative flows

- **Planned maintenance or false alarm.** An administrator sets a gateway `down` for a period, or overrides a false `down` (BR-14).
- **Only one SMS gateway.** While it is `down`, SMS waits in NTF-01 retries until it recovers or each message's send-by time passes; codes go by Telegram Gateway (ACC-01 BR-6).
- **Telegram outage.** The cascade sends transactional messages by SMS; budgeted messages fall back only where `sms.budgeted_fallback.<budget class>` is on (CFG-05 BR-21). The expected SMS surge does not raise a cost-spike warning (BR-11).
- **Telling users.** From an alert that affects codes, "Draft announcement" opens a CNT-02 `warning` announcement prefilled from a seeded outage text, under CNT-02's own language and approval rules; from V1, OPS-05 incident banners take over.
- **V1 and V2.** OPS-03 configures gateways and shows OPS-02 health next to its own checks; NTF-04 adds inbox read rates; PRA-05 receives misdirection cases; PRV-04 confirms retention; ANA-02 reads delivery aggregates. At V2, NTF-07 adds voice under the same rules.

### 5.4 States and transitions

OPS-02 adds no machine, state or transition ([00 §5.5 RF-3]). It triggers or feeds these:

| Transition | What OPS-02 contributes | Owner |
|---|---|---|
| `broadcast: sending → paused` (`system`) | A channel the broadcast uses is `down`, or a stage crossed the failure threshold (BR-4) | NTF-05 [02 §14.3] |
| `broadcast: paused → sending` (`system`) | The outage that paused it has resolved (BR-5) | NTF-05 |
| `broadcast: scheduled → expired` | A broadcast held by an outage past `broadcast.latest_send_hours` | NTF-05 |
| `telegram_link: linked → broken` (`system`) | A permanent destination failure on the chat (BR-7) | ACC-02 [02 §10.2.2] |
| `phone_verification: verified → dormant` | Recorded only by `support_agent` in USR-06, as a suspected reissue, after a bounce Task (BR-7) | ACC-05 [02 §10.2.1] |

OPS-02's own records carry attribute values, not [02] states (OQ-3):

| Record | Value | Meaning | Changes to | Who or what | Side effects |
|---|---|---|---|---|---|
| Health of a channel or gateway | `unknown` | Too few attempts to judge; routes like `healthy` | Any other value under BR-3 | `system` | None |
| | `healthy` | Within thresholds | `degraded`, `down`, `unknown` | `system`; `platform_admin` override (BR-14) | Open alert resolves |
| | `degraded` | Failures or receipt lag above the warning line | `healthy`, `down`, `unknown` | `system` | Warning alert |
| | `down` | Not delivering | `healthy` only on recovery (BR-3) | `system`; override | Critical alert; failover; probes; broadcast pause (BR-4) |
| Alert | `open` | Raised | `acknowledged`, `resolved` | `system` | Notices (BR-13) |
| | `acknowledged` | A named administrator owns it | `resolved` | `platform_admin` | Reminders stop |
| | `resolved` | Condition cleared, or closed with a note | `open` again if the same condition returns within `delivery.alert_reopen_minutes` | `system`; `platform_admin` | Resolution notice |
| SMS hold on a number | `held` | No SMS except one-time codes (BR-7) | `released` | `system` | Support Task |
| | `released` | Hold ended, with its cause | None | `system`, on a code, a Task outcome or a binding change | Task closed |

The attempt statuses and message outcomes that NTF-01 writes are listed in section 7 (OQ-1).

### 5.5 Screens and key UI elements

Web only. Every screen states its window in Asia/Tashkent time and marks provisional figures; while loading, figures read "Updating"; the empty state reads "No traffic in this period"; a failed load keeps the last figures under "Data as of TIME". Actions are hidden from read-only roles.

- **S1 Overview:** a health tile per channel and gateway (Telegram bot, Telegram Gateway, each SMS gateway, missed call and email when switched on); open alerts by severity; 24-hour message-level delivery and fallback rates; share of first codes delivered within 30 seconds; today's SMS cost against the trailing average; lines above `sms_budget.warning_percent`; accounts reachable in-app only.
- **S2 Channels:** per channel and gateway: attempts, statuses, error classes, receipt lag, throttling and the split by two-digit mobile code (BR-2); override controls for `platform_admin`.
- **S3 Templates:** per template key, version, language, alphabet and channel: attempts, delivered, failed, unconfirmed, suppressed by reason, segments per SMS, UCS-2 share, bot blocks and opt-outs after budgeted sends, and cost, with a link to the key in CFG-05. `health` keys show aggregates only (BR-15).
- **S4 SMS cost:** by month, gateway, encoding, traffic type, budget class and line; per line the cap, top-ups, usage, over-cap use, forecast and projected cap date; the price table; invoice entry and reconciliation; CSV export of aggregates.
- **S5 Bounces:** held numbers, masked, with first and last failure, error class, Task status and due date; error codes awaiting classification, with "Map to class" (BR-16).
- **S6 Numbers:** numbers marked foreign and dormant, and unknown operator codes (BR-18), with "Open in support console" for support agents.
- **S7 Alerts:** list and timeline with kind, scope, severity, owner, notes and correlated alerts; "Acknowledge", "Resolve with note" and "Draft announcement".
- **S8 Resend:** "New batch" (window, channel or gateway, timing), preview, "Request approval" or "Run", and results by reason (BR-17).
- **S9 Settings:** the values of section 6, the bounce catalogue with its mappings (BR-16) and the change history.

## 6. Business rules

**Measurement**

- **BR-1 Source and definitions.** OPS-02 measures only from the delivery log.
  - Attempted: every attempt whose status is neither `queued` nor `suppressed`.
  - Delivery rate: `delivered` ÷ attempted, per channel. A Telegram bot message accepted by Telegram counts as `delivered`, because Telegram gives bots no handset receipt; SMS, Telegram Gateway codes and missed calls need the provider's receipt.
  - Failure rate: `failed_permanent` plus `failed_temporary` after NTF-01's last retry, ÷ attempted.
  - `unconfirmed`: accepted with no receipt within `delivery.receipt_wait_hours`; shown on its own and counted as neither delivered nor failed.
  - Message-level delivery: messages `delivered` on any channel ÷ messages not `suppressed`. Fallback rate: messages that used SMS after a Telegram attempt ÷ messages with a Telegram attempt. Time to delivery: from request to the first `delivered`, as median and 90th percentile.
  - A multipart SMS is `delivered` only when every part is; its cost follows the charged parts (BR-8).
  - Suppressions are counted by reason and are never failures.
  - A late receipt updates its attempt and its day; a day stays "Provisional" until `delivery.receipt_wait_hours` after its end.
- **BR-2 Dimensions.** Figures split by channel, gateway, sender, template key and version, class, T or B with budget class, language, alphabet, encoding, budget line, region of the person messaged (SHD-01, from the profile; "None" for guests and staff) and two-digit mobile code. The code carries the CFG-03 operator name as an indication only, never used for routing or price ([03 §5], [03 U5], CFG-03 BR-26); numbers outside +998 group as "Outside +998". Time is Asia/Tashkent (R-DATE-01 [01 §1.4]); a day runs from 00:00 to 23:59.

**Health, outages and automatic effects**

- **BR-3 Health.** Per channel and per gateway. Qualifying attempts exclude `destination_permanent` and `content` failures, sender errors and throttling (BR-6), which say nothing about the channel.
  - `down`: in the last `delivery.outage_window_minutes`, at least `delivery.outage_min_attempts_count` qualifying attempts with a failure rate of `delivery.outage_failure_percent` or more; or `delivery.outage_consecutive_failures_count` qualifying failures in a row, whatever the volume; or a balance or authentication error, at its first occurrence.
  - `degraded`: in the same window, the minimum attempts with a failure rate of `delivery.degraded_failure_percent` or more, or a median receipt lag of `delivery.receipt_lag_degraded_minutes` or more.
  - `unknown`: too few qualifying attempts to judge, the normal case at night. It routes like `healthy`.
  - `healthy`: otherwise.
  - Recovery: `down` ends only after `delivery.recovery_window_minutes` without a qualifying failure and with at least `delivery.recovery_min_successes_count` deliveries; `degraded` ends when a full window is clear of its condition.
  - Probes: while a channel or gateway is `down`, NTF-01 still tries it first for one message in every `delivery.probe_one_in_count`, falling back at once on failure; when no message is due for `delivery.probe_interval_minutes`, it sends a system test message, prefixed "TEST", to the NTF-05 seed list through it, outside the contact budget and on the platform line.
  - A sender rejected or suspended by a gateway raises a sender alert (BR-12) without changing the gateway's health.
- **BR-4 Effects of `down`.**
  - Apart from probes, NTF-01 skips a `down` SMS gateway and uses the next contracted gateway in the deployment order; with none left, SMS waits in NTF-01 retries until each message's send-by time. While the Telegram bot is `down`, NTF-01 applies its fallback rules without waiting for each Telegram attempt to fail, and while Telegram Gateway is `down`, ACC-01 sends codes by SMS at once (ACC-01 BR-6).
  - Broadcasts of purpose `shortage_appeal`, `recall` or `campaign` in `broadcast.sending` pause before their next stage when the Telegram bot or every SMS gateway is `down`; those reaching their send time meanwhile stay `broadcast.scheduled` [02 §14.3]. Broadcasts of purpose `request_alert` keep sending through the remaining channel and pause only when both are `down`, because urgent requests cannot wait.
  - After any stage, a broadcast whose stage failure rate reached `delivery.broadcast_pause_failure_percent`, with at least `delivery.broadcast_pause_min_attempts_count` attempts, pauses with the reason "Failure threshold" and a breakdown by error class.
  - Messages already handed to NTF-01 follow its retries; nothing is sent twice.
- **BR-5 Resume.** A broadcast paused for an outage resumes when the channel is `healthy` again before its `broadcast.latest_send_hours` passes; otherwise it expires [02 §14.3]. A broadcast paused at the failure threshold resumes only when its author or approver resumes it. NTF-05 tells the author and approver of each pause and resume.

**Bounce handling**

- **BR-6 Bounce catalogue.** Every error and receipt code of every provider (Telegram Bot API, Telegram Gateway, each SMS gateway, and the missed-call and email providers when switched on) maps to one class:
  - `temporary`: timeout, network busy, handset off or absent, throttling. NTF-01 retries.
  - `destination_permanent`: Telegram bot blocked, chat not found or account deleted; SMS unknown subscriber, number out of service, invalid or barred; email mailbox missing. No retry on that channel; BR-7 applies.
  - `content`: text too long, sender or text not approved [03 U6], encoding refused. No retry; template alert (BR-11).
  - `provider`: authentication, balance, service unavailable, sender unregistered or suspended. Opens an alert (BR-12) and counts toward health, except sender errors (BR-3).
  - `unclassified`: an unknown code, retried once as `temporary` and then treated as `provider`, and listed in S5 until an administrator maps it.

  The catalogue is seeded at integration from each provider's documentation (OQ-6) and changes under BR-16.
- **BR-7 Consequences of permanent destination failures.** OPS-02 never changes a binding or a link itself.
  - Telegram: NTF-01 passes the failure to ACC-02, which records `telegram_link: linked → broken`; that makes the binding `phone_verification.dormant` [02 §10.2.2], and messages fall back to SMS.
  - SMS: when a number reaches `delivery.sms_hard_bounce_threshold_count` `destination_permanent` failures within `delivery.hard_bounce_window_days`, with no SMS delivered in between, it is `held`. NTF-01 then sends it no SMS except one-time codes, which always go to the number being verified ([00 §5.1 MS-5]); the bot and in-app delivery continue. A Task "Number may be out of service" enters the `support_agent` queue in USR-06, due in `delivery.bounce_task_due_working_days`.
  - Support records one outcome in USR-06: "Suspected reissue" (`phone_verification: verified → dormant`, after which ACC-05 challenges the holder), "Number in use" (the holder confirmed it through another channel) or "Cannot tell".
  - A hold is `released` when a one-time code is verified on the number, when support records "Suspected reissue" or "Number in use", or when the binding becomes `phone_verification.detached`. "Cannot tell" keeps it.
  - Email, when switched on: the address is no longer used, and NTF-02 asks the holder in the app to correct it.
  - An account whose only routes are a held number and no linked chat counts as "In-app only" in S1.

**Cost and budgets**

- **BR-8 Cost.** An SMS attempt costs its charged segments × the price per segment of its gateway and traffic type on the send date. Telegram Gateway codes, missed calls and emails cost per unit; Telegram bot messages cost nothing.
  - Prices are whole so'm per unit with an effective date. For a provider pricing in another currency the administrator enters a so'm price; OPS-02 keeps no exchange rates.
  - Each gateway's charge basis, submitted or delivered units, is a contract setting.
  - The traffic type is the one under which the sender and text are registered with the gateway (transactional, promotional or untyped [03 §5]; CFG-05 BR-20), never derived from the mobile operator.
  - For each UCS-2 send NTF-03 records the segments the GSM-7 Latin text would have needed; the difference is the "encoding premium", shown per language and `sms_letters` choice as input to LOC-01 OQ-6.
  - An attempt without a price shows "Unpriced" and opens an alert; entering the price recosts every month not yet closed.
- **BR-9 Lines and forecasts.** OPS-02 reads the budget line written at send (CFG-05 BR-25) and never re-attributes it. Per line and month it shows segments by T and B and budget class, over-cap transactional segments, top-ups (CFG-05 BR-27), cost, and a forecast: month-to-date segments plus the average daily segments of the last seven days × the remaining days, with the date on which the cap would be reached. CFG-05's "SMS budgets" tab and ONB-05 show these figures next to SHD-08's enforcement count. When a day is no longer provisional and OPS-02's segment count for a line differs from SHD-08's, a `count_mismatch` warning opens.
- **BR-10 Reconciliation and balances.** Per gateway and month the administrator enters the invoice's units and amount. Within `delivery.reconciliation_variance_percent` of OPS-02's figures the month closes; above it, a `reconciliation` warning opens and closing needs a note. A closed month changes only through a reasoned adjustment entry. Where a gateway reports its prepaid balance, S4 shows the days left at the last seven days' spend; fewer than `delivery.gateway_balance_warning_days` opens a warning.

**Templates, alerts and notices**

- **BR-11 Template and cost checks.**
  - A template version whose failure rate (with BR-3's exclusions) reaches `delivery.template_failure_alert_percent` over the last 24 hours, with at least `delivery.template_min_attempts_count` attempts, or that receives any `content` error, opens a template alert linked to the key in CFG-05.
  - Unexpected UCS-2: an SMS rendered from a GSM-7 Latin text that left in UCS-2, or with more segments than its `sms.max_segments.*` limit (CFG-05 BR-9), opens an alert naming the template, the language and the variable whose value carried the character, by variable name and character class, never the value. UCS-2 sends to people who chose Cyrillic are expected and only costed.
  - Negative reactions: bot blocks and opt-outs (NTF-02) within `delivery.block_attribution_hours` of a budgeted template's delivery, above `delivery.block_rate_alert_percent` of its deliveries, raise an information alert.
  - Cost spike: a day's SMS cost on a line above its trailing seven-day daily average by `delivery.cost_spike_percent` opens a warning, downgraded to information while a Telegram outage is open.
  - While a channel or gateway is `down`, the template and cost alerts its failures would raise are not opened separately; they are listed under the outage alert.
- **BR-12 Alerts.** Severity by kind: critical for `channel_down`, `provider_error` (balance or authentication) and `possible_misdirection`; warning for `channel_degraded`, `sender_rejected`, `template`, `unexpected_ucs2`, `cost_spike`, `balance_low`, `unpriced`, `count_mismatch`, `reconciliation` and `bounce_backlog` (overdue Tasks); information for `negative_reactions`, `unclassified_error` and `unknown_operator_code`. One alert is open per kind and scope (channel, gateway, sender, template version or line); a repeated trigger updates it. An unacknowledged critical alert is notified again every `delivery.alert_renotify_minutes`, and `super_admin` is told after `delivery.alert_escalation_minutes`. Alerts whose condition can clear (health, balance, backlog) resolve themselves; the others are resolved by a `platform_admin` with a note.
- **BR-13 Notices out of band.** Notices go to every `platform_admin` whose assignment is `role_assignment.active` [02 §10.3]: critical alerts by Telegram, SMS and the Admin Portal; warnings by Telegram and the portal; information in the portal and in the daily summary at `delivery.daily_summary_time`.
  - A notice about a channel never relies on that channel alone: Telegram alerts go by SMS, SMS alerts by Telegram, and with both down the portal banner remains.
  - Notices are transactional, never held by quiet hours, outside the contact budget and on the platform line ([00 §5.1 MS-2]; CFG-05 BR-25), and go only to verified destinations (MS-5).
  - While a channel that carries codes or transactional messages is `degraded` or `down`, USR-06 shows support agents a banner with the start time and a suggested reply.
- **BR-14 Overrides.** A `platform_admin`, with a reason and step-up confirmation ([00 §4.7 SG-4]), may set a channel or gateway `down` for planned maintenance, or set a `down` channel `healthy` as a false alarm, each for at most `delivery.override_max_hours`. The other administrators are told. A `healthy` override stops failover and pausing but not measurement, and the alert stays visible. An override ends at its end time or when cleared.

**Privacy**

- **BR-15 Minimum disclosure** ([00 §4.7 SG-8]; PRV-02).
  - Destinations are masked as ACC-01 BR-2 sets; a Telegram chat shows as "Telegram chat", without an ID. No full number is shown or exported.
  - Attempt lists show key, version, class, channel, status, error class and code, times and line, never the rendered text; support reads one person's texts in USR-06.
  - `health`-class attempts appear in lists only as "Health notice", without key, linked object or account link, and filtering attempts by a `health` key is refused. Template figures for `health` keys filtered by region, line or mobile code show counts below `delivery.min_cell_count` as "fewer than N".
  - The account link is shown to `support_agent` and `platform_admin` only; opening it asks for a purpose and is audited (PRV-03).
  - Exports contain aggregates only.
- **BR-16 Change control.** Prices, invoice entries and the values marked "one administrator" in the table below change on save with a reason. The values marked "two administrators", which drive automatic effects (BR-3, BR-4, BR-7), and the bounce catalogue change only after a second `platform_admin`, who neither made nor edited the change, approves with step-up ([00 §4.7 SG-3] as extended for configuration, [00 §6.2] PR-9). Without a second administrator the screen says "No second approver available" and `super_admin` is told; overrides (BR-14) still work.

**Resend**

- **BR-17 Bulk resend.**
  - Scope: transactional messages whose outcome is `undelivered`, with at least one failure in a chosen window on a chosen channel or gateway. Never one-time codes (people request a new one, ACC-01 BR-8), never budgeted messages (BR-5 covers broadcasts), and never a message already resent.
  - The preview shows counts by template and line, estimated segments and cost, and the expected skips.
  - At execution NTF-01 checks each message as if new: account and binding states and the cascades ([00 §5.1 MS-6]), preferences, the triggering object's current state and the send-by time. Messages that no longer apply are skipped with the reason `no_longer_relevant`; a message delivered meanwhile, by a late receipt, is skipped.
  - NTF-03 renders from the active version (CFG-05 BR-2); each resend links to its original and counts on the original's line.
  - Timing: "Now", or "When quiet hours end", which is preselected inside quiet hours (CFG-05 BR-23).
  - A batch of more than `delivery.resend_approval_threshold_count` messages needs a second `platform_admin`.

**Numbers, misdirection and audit**

- **BR-18 Numbers lists.** Read-only; actions on a number happen only in USR-06, under ACC-05's rules.
  - Marked foreign: masked number, date, reason group (wrong-person signal, a new holder's declaration, support record, failed challenge), the detach date computed from `phone_verification.detach_grace_days` [02 §16.8], whether the holder has another verified route and whether the "confirm or replace" notice was delivered [02 §10.2.1]; sorted by detach date.
  - Dormant: weekly counts by cause (inactivity over `phone_verification.dormancy_months`, a broken Telegram link, a suspected reissue); the list itself for support agents.
  - Held: BR-7.
  - Unknown operator codes (ACC-01 BR-3, CFG-03 BR-26): the two-digit code, first and last seen, the numbers and verified codes on it; resolved once CFG-03's list includes the code.
- **BR-19 Possible misdirection.** A critical `possible_misdirection` alert opens and `compliance_officer` is notified when:
  - a `personal` or `health` message was delivered to a number whose binding was `phone_verification.dormant` or `phone_verification.marked_foreign` at send time, or to an account in `account.deleted`, `account.deceased` or `account.merged` (a breach of [02 §10.2.4] invariant 1 or [02 §10.1.2] invariant 6); or
  - a wrong-person signal (ACC-05) arrives within `delivery.misdirection_signal_hours` after a `personal` or `health` message was delivered to that number.

  The notice carries the masked destination, time, class, key and binding state. From V1 the case is recorded in PRA-05 [00 §2.12 Personal-data breach].
- **BR-20 Audit.** Every override, acknowledgement, resolution, resend batch and approval, price, invoice and settings change, catalogue mapping and opening of an account link is audited with actor, role, reason and before and after values ([02 R-2], PRV-03, [00 §4.7 SG-13]).

**Configurable values.** These are OPS-02 configuration, not rule-profile parameters or lifecycle timers ([00 §5.5 RF-2]); the names are proposed for [00 §7] and the defaults are product proposals (OQ-5). At MVP they are seeded configuration [00 §2.15 Seeded configuration] edited in S9 under BR-16.

| Value | Default | Who can change |
|---|---|---|
| `delivery.outage_window_minutes`; `.outage_min_attempts_count`; `.outage_failure_percent`; `.outage_consecutive_failures_count` | 10; 20; 50; 5 | `platform_admin`, two administrators |
| `delivery.degraded_failure_percent`; `.receipt_lag_degraded_minutes` | 15; 5 | Same |
| `delivery.recovery_window_minutes`; `.recovery_min_successes_count` | 15; 3 | Same |
| `delivery.probe_one_in_count`; `.probe_interval_minutes` | 20; 10 | Same |
| `delivery.broadcast_pause_failure_percent`; `.broadcast_pause_min_attempts_count` | 20; 50 | Same |
| `delivery.sms_hard_bounce_threshold_count`; `.hard_bounce_window_days` | 2; 30 | Same |
| `delivery.override_max_hours` | 24 | Same |
| `delivery.receipt_wait_hours` | 24 | `platform_admin`, one administrator |
| `delivery.template_failure_alert_percent`; `.template_min_attempts_count` | 10; 100 | Same |
| `delivery.block_attribution_hours`; `.block_rate_alert_percent` | 24; 1 | Same |
| `delivery.cost_spike_percent` | 50 | Same |
| `delivery.reconciliation_variance_percent` | 2 | Same |
| `delivery.gateway_balance_warning_days` | 7 | Same |
| `delivery.alert_renotify_minutes`; `.alert_escalation_minutes`; `.alert_reopen_minutes` | 30; 60; 60 | Same |
| `delivery.daily_summary_time` | 09:00 | Same |
| `delivery.bounce_task_due_working_days` | 5 (working days per CFG-03) | Same |
| `delivery.resend_approval_threshold_count` | 500 | Same |
| `delivery.misdirection_signal_hours` | 24 | Same |
| `delivery.min_cell_count` | 5 | Same, after a `compliance_officer` review |
| `delivery.log_retention_days` | 90, the ACC-01 seed | PRV-04 from V1; a configuration release until then |

OPS-02 also reads `phone_verification.detach_grace_days` and `phone_verification.dormancy_months` [02 §16.8], `broadcast.latest_send_hours` and `broadcast.archive_after_days` [02 §16.12], and CFG-05's `sms.max_segments.*`, `sms.budgeted_fallback.<budget class>` and `sms_budget.warning_percent`.

## 7. Data

| Field | Type | Required | Validation / allowed values | Notes |
|---|---|---|---|---|
| Attempt (read from NTF-01 and ACC-01) | Message ID; attempt number; template key and version; class; T or B and budget class; broadcast ID and purpose; channel; gateway; sender; traffic type; language; alphabet; encoding; segments; Latin-equivalent segments; budget line; masked destination; account reference; requested, accepted and receipt times; status; provider code; error class; resend-of link | Yes | Status `queued`, `accepted`, `delivered`, `failed_temporary`, `failed_permanent`, `unconfirmed` or `suppressed`; suppression reasons `account_state`, `binding_state`, `preference`, `contact_budget`, `sms_budget_cap`, `switch_off`, `sms_hold`, `no_destination` (proposed to NTF-01, OQ-1) | Personal data of the person messaged; `health` rows restricted (BR-15) |
| Message outcome | `in_delivery`, `delivered`, `undelivered` or `suppressed` | Yes | Derived from the attempts | As above |
| Health | Channel or gateway, value, since, figures; override with reason, actor and end | Yes | Section 5.4 | Not personal data |
| Alert | ID, kind, severity, scope, status, times, acknowledged by, resolved by or `system`, notes (10 to 500 characters), correlated alerts | Yes | BR-12 | Staff personal data in actor fields |
| Bounce catalogue entry | Provider, code or text pattern, class, note, version | Yes | One class per code | Seeded |
| SMS hold | Masked number, account reference, failures with times, Task reference, value, release cause | Yes | BR-7 | Personal data |
| Price | Provider, unit (segment, code, call or email), traffic type, so'm per unit, charge basis, effective from | Yes | Whole so'm, 0 or more; no overlapping periods | Not personal data |
| Invoice entry | Gateway, month, units, amount in so'm, document reference up to 64 characters, note | Yes | Whole numbers | Not personal data |
| Resend batch | Filters, counts, estimate, timing, maker, approver, results by reason | Yes | BR-17 | Staff personal data |
| Unknown code | Two-digit code, first and last seen, counts | Yes | Digits only | No numbers kept |

**Reference data and seeds:** NTF-03 keys, classes and line rules; CFG-05 senders, traffic types, caps, top-ups and switches; CFG-03 mobile codes with operator names; SHD-01 regions; CTR-01 centres and their states; SHD-08 line counts; NTF-05 broadcasts; ACC-02 and ACC-05 states. Seeds: the bounce catalogue, the price table from the gateway contracts and the values of section 6.

## 8. Edge cases and error handling

| # | Scenario | Expected behaviour / business handling |
|---|---|---|
| E-1 | A night with a handful of SMS | Health `unknown`, no alert, unless failures come in a row or a balance or authentication error occurs (BR-3) |
| E-2 | A gateway sends no receipts, or loses them | Its attempts become `unconfirmed`; S2 shows "Receipts missing" and its delivery rate "Not measurable"; health uses submission errors |
| E-3 | Duplicate or late receipts | The first final receipt per part counts; a late one updates its day (BR-1) |
| E-4 | A receipt for an unknown message | Counted as orphaned in S2; no attempt changes |
| E-5 | The receipt says delivered; the person says not | USR-06 shows the receipt and time; no automatic action; repeated reports reach the administrator through USR-06 |
| E-6 | The only SMS gateway is down | SMS waits in retries; codes go by Telegram Gateway; with both down ACC-01 shows "We could not send a code" (ACC-01 EC-9) |
| E-7 | Telegram is down | Transactional messages fall back to SMS; non-urgent broadcasts pause; request alerts continue by SMS; cost spike downgraded (BR-4, BR-11) |
| E-8 | Every channel is down | Portal banner only; support informs callers by phone; a CNT-02 announcement reaches web visitors only |
| E-9 | A prepaid gateway balance runs out | First balance error: gateway `down`, critical alert, failover (BR-3, BR-4) |
| E-10 | A gateway suspends a sender | `sender_rejected` alert linked to the CFG-05 sender register, where recording the suspension moves centres to the default sender (CFG-05 BR-20) |
| E-11 | A text is not approved at the gateway | `content` error and template alert; CFG-05 BR-16 applies |
| E-12 | One part of a multipart SMS fails | The attempt fails; charged parts are costed (BR-1, BR-8) |
| E-13 | Messages to deleted, deceased or merged accounts | `suppressed`; never failures, alerts or resend candidates |
| E-14 | Fan-out kill switch (CFG-06), quiet hours, a cap reached | No attempt while the switch blocks the fan-out ([02 R-7]); otherwise `suppressed` or `queued` with the reason; never failures; no alert |
| E-15 | A reissued number receives the old holder's reminder | Wrong-person signal to ACC-05; `possible_misdirection` (BR-19) |
| E-16 | The holder of a held number verifies a code | The code is sent (MS-5) and the hold is `released` (BR-7) |
| E-17 | A price changes mid-month | Costs split at the effective date; closed months unchanged (BR-10) |
| E-18 | A new gateway has no price | "Unpriced" and an alert; recosted on entry (BR-8) |
| E-19 | A false-alarm override while really down | Measurement continues and the alert stays; the override ends after `delivery.override_max_hours` (BR-14) |
| E-20 | Two administrators acknowledge at once | The first committed action wins; the other sees the owner ([02 R-4]) |
| E-21 | An outage outlasts a paused broadcast's latest send time | `broadcast.expired`; NTF-05 tells the author |
| E-22 | An administrator filters by a deferral notice key | Refused; aggregates only (BR-15) |
| E-23 | Numbers outside +998 | No SMS unless allowlisted (CFG-05); grouped "Outside +998" (BR-2) |
| E-24 | New error codes after a gateway update | `unclassified`, one retry, then `provider`; information alert (BR-6) |
| E-25 | A gateway stamps receipts in UTC | Converted to Asia/Tashkent; days cut at 00:00 local time |
| E-26 | A centre is `centre.suspended` or `centre.closed` | Its line is read-only but reported; cascade notices count on the platform line (CFG-05 BR-25) |
| E-27 | A request moves to another centre between alert stages | Each stage stays on the line written at send (BR-9) |
| E-28 | Only one active administrator | "No second approver available", `super_admin` told; overrides still work (BR-16) |
| E-29 | An administrator's own number is `phone_verification.dormant` | No SMS notice to it; Telegram if linked, and the portal (BR-13) |
| E-30 | The Admin Portal is unavailable | Notices still go by Telegram and SMS; figures catch up from the log when it returns |
| E-31 | A variable carries a letter of the revised Latin alphabet, or Karakalpak from V1 | Unexpected-UCS-2 alert naming the variable (BR-11; [03 U9]) |
| E-32 | A skipped gateway recovers at night, with no traffic | Seed-list probes measure it; it returns to `healthy` under the recovery rule (BR-3) |

## 9. Notifications and integrations

OPS-02 messages staff only and never includes donor details beyond a masked number. Every message is transactional, outside the contact budget and on the platform line, in each addressee's staff language (LOC-01).

| Message | Trigger | Recipient | Class | T or B | Channels | Notes |
|---|---|---|---|---|---|---|
| Critical alert; reminder | BR-12 | Active `platform_admin` holders | `personal` | T | Admin Portal; Telegram; SMS (BR-13) | Kind, scope, start, figures; repeats every `delivery.alert_renotify_minutes` |
| Escalation | BR-12 | `super_admin` | `personal` | T | Same | Unacknowledged critical alert |
| Warning alert | BR-12 | Active `platform_admin` holders | `personal` | T | Admin Portal; Telegram, or SMS when Telegram is failing | Once per alert |
| Daily summary | `delivery.daily_summary_time` | Same | `personal` | T | Telegram; Admin Portal | Information alerts and yesterday's figures |
| Alert resolved; override set or ended | BR-12, BR-14 | Same | `personal` | T | Telegram; Admin Portal | Duration, actor |
| Possible misdirection | BR-19 | `compliance_officer`; `platform_admin` holders | `personal` | T | Admin Portal Task; Telegram | Masked destination, time, class, key, binding state |
| Resend approval needed | BR-17 | Other `platform_admin` holders | `personal` | T | Admin Portal Task; Telegram | Counts and estimate |
| Bounce Task | BR-7 | `support_agent` queue | — | — | USR-06 Task | Not a message |

**Integrations**

- **Reads:** NTF-01 and ACC-01 (attempts); NTF-03 (keys, classes); CFG-05 (senders, traffic types, caps, top-ups, switches); SHD-08 (line counts); NTF-05 (broadcast states); ACC-02 and ACC-05 (link and binding states, wrong-person signals); NTF-02 (opt-outs); USR-06 (Task outcomes); CFG-03 (mobile codes); SHD-01; CTR-01.
- **Read by:** NTF-01 (error classes, health, holds); NTF-05 (pause and resume); CFG-05 (30-day template figures for reviews; cost and forecast per line); ONB-05 (centre figures); USR-06 (banner, Tasks); CNT-02 (prefilled announcement); ACC-01, BOT-01, LCY-01 and LCY-02 (their delivery KPIs); from V1 OPS-03, OPS-05, PRA-05 and ANA-02.

## 10. Permissions and privacy

- Access follows section 3 and [00 §4.6 M60]. Every staff role needs a second factor and an accepted undertaking ([00 §4.7 SG-4, SG-5]); scope is checked at each action (SG-6); the capability policy and kill switches override grants (SG-7).
- OPS-02 holds no health data. The fact that a person received a `health`-class message implies their medical status, so it is treated as health data (Personal Data Law ZRU-547 (2019) Art. 25; Health Law 265-I Art. 45), and BR-15 keeps it out of attempt-level views.

| Data | Personal? | Legal basis under ZRU-547; operator; processors | Retention |
|---|---|---|---|
| Attempt records and outcomes | Personal data of the person messaged: masked number, account reference, message metadata | Delivering the messages the person agreed to or must receive: ordinary-data consent and the terms of use (ZRU-547 Art. 21; PRV-01); platform operator; Telegram and SMS gateways as processors (`OD-14` default); a missed-call provider once contracted and listed (ACC-01 OQ-4) | `delivery.log_retention_days`, then aggregates only; recipient-level broadcast records also follow `broadcast.archive_after_days` [02 §16.12] |
| SMS holds, numbers lists, misdirection checks | Personal data of the person messaged | The operator's duty to protect personal data (ZRU-547 Art. 31) and the terms of use; legal to confirm the article in the PRV-04 register (unverified); platform operator | Holds: until released, then `delivery.log_retention_days`; lists are live views of ACC-05 data |
| Alerts, health, prices, invoices, aggregates | No; actor fields are staff data | Not personal data; staff data under the staff contract and undertaking (ACC-08, PRA-03) | While the platform runs |
| Audit entries | References to staff and to the people messaged | Operator duty; PRV-03 | PRV-03 periods |

- **Localisation:** whether numbers in the delivery log are telecom-user data that must stay in Uzbekistan (ZRU-547 Art. 27-1, [03 §1]) is for legal to decide (OQ-4; ACC-01 OQ-5).
- **Deletion:** when an account reaches `account.deleted`, its account reference is removed from attempts and holds; masked numbers stay only for the retention period, and aggregates are unaffected (ACC-06).
- **Audit:** BR-20.

## 11. Localization and regional notes

- **Languages.** Screens and notices are in uz-Latn, ru and en, the platform-staff languages (CFG-05 BR-4; LOC-01); provider error texts are shown as received, with the class name translated.
- **Encoding.** The characters ʻ (U+02BB) and ʼ (U+02BC) and every Cyrillic letter fall outside GSM-7 ([03 §5], [03 §8]). The revised Latin alphabet [03 U9] and Karakalpak letters (LOC-04, V1) may add more; BR-11 catches them.
- **Numbers.** Masked display per ACC-01 BR-2 and E.164 for matching ([00 §5.6 WR-6]); landlines never receive SMS [03 §5].
- **Money.** Whole so'm with spaces between thousands: "so'm" in Uzbek, "сум" in Russian [03 §9].
- **Time.** Asia/Tashkent, DD.MM.YYYY, the 24-hour clock and weeks from Monday ([00 §5.6 WR-7]).
- **Operators and regions.** CFG-03 operator names are indications only [03 U5]; regions use SHD-01 names [03 §3].
- **Traffic patterns.** Ramadan evenings and holidays shift traffic [03 §10]; health counts attempts, not hours, so quiet periods read `unknown`, never `down`.

## 12. Analytics and success metrics

**Events:** `delivery_health_changed`, `delivery_alert_opened`, `delivery_alert_acknowledged`, `delivery_alert_resolved`, `broadcast_auto_paused`, `broadcast_auto_resumed`, `sms_hold_set`, `sms_hold_released`, `resend_batch_run`, `reconciliation_closed`, `override_set`, `catalogue_mapped`. No numbers, chat IDs or texts are recorded in events.

**KPIs:**

- G1 to G6;
- median time to acknowledge a critical alert, under 15 minutes;
- message-level delivery by channel, class and region;
- the bot's share of delivered messages (BOT-01 G3);
- SMS cost per active donor per month (BOT-01) and cost per verified number by channel (ACC-01);
- GSM-7 share and encoding premium by language (CFG-05; LOC-01);
- `unconfirmed` share per gateway, under 2%;
- bounce Tasks closed on time; reconciliation variance;
- numbers marked foreign resolved before their detach date.

## 13. Acceptance criteria

```
AC-1 (BR-1, E-2) Given a bot message accepted by Telegram and an SMS with no receipt after delivery.receipt_wait_hours, then the first is delivered and the second unconfirmed, counted in neither the delivered nor the failed rate; a gateway without receipts shows "Not measurable".
AC-2 (BR-1, E-3, E-12) Given a three-part SMS with one failed part, then the attempt is failed and its charged parts are costed; a duplicate receipt changes nothing; a receipt arriving the next morning updates the previous day, which stays "Provisional".
AC-3 (BR-2, E-23, E-25) Given attempts to +998 90 and +7 numbers, then S2 groups them under code 90, with the CFG-03 operator name marked as an indication, and under "Outside +998"; a receipt stamped 19:30 UTC falls on the next day at 00:30 Asia/Tashkent.
AC-4 (BR-3, E-1) Given 8 SMS attempts in 10 minutes with 4 failures, never 5 in a row, then health stays unknown with no alert; given 5 failures in a row at night, then the gateway is down; given 30 attempts with 16 failures, then it is down.
AC-5 (BR-3, E-9) Given one balance error, then the gateway is down at once whatever the volume, and a critical alert opens.
AC-6 (BR-3) Given 60 attempts whose only failures are 20 destination_permanent ones, then health is healthy.
AC-7 (BR-3, BR-12, E-32) Given gateway A down and B healthy, then one SMS in 20 tries A first and falls back to B at once on failure, and with no message due for 10 minutes a seed-list probe goes through A; after 15 minutes without a qualifying failure and with 3 deliveries, A is healthy and its alert resolves itself; if A fails again within delivery.alert_reopen_minutes, then the same alert reopens.
AC-8 (BR-4, E-6) Given two contracted gateways with the first down, then new SMS go through the second; given one gateway, then SMS wait in NTF-01 retries and codes go by Telegram Gateway.
AC-9 (BR-4, E-7) Given the Telegram bot down and broadcasts of purpose recall and request_alert in broadcast.sending, then the recall broadcast pauses before its next stage and the request alert continues by SMS; with every SMS gateway also down, the request alert pauses.
AC-10 (BR-4, BR-5) Given a stage with 60 attempts and 15 failures, then the broadcast pauses with "Failure threshold" and stays paused after the channel recovers until its author resumes it.
AC-11 (BR-5, E-21) Given a broadcast of purpose campaign paused for an outage, when the channel recovers before broadcast.latest_send_hours, then it resumes by itself; when the outage outlasts that time, then it becomes broadcast.expired.
AC-12 (BR-6, E-24) Given an error code missing from the catalogue, then the message is retried once, then treated as provider, listed in S5, and an information alert opens.
AC-13 (BR-6, BR-7) Given Telegram reports the bot blocked for a linked chat, then Telegram is not retried, the message falls back to SMS and ACC-02 records telegram_link: linked → broken.
AC-14 (BR-7) Given two unknown-subscriber failures on a verified number within 30 days with no delivery between, then the number is held, a Task due in 5 working days enters USR-06, a booking reminder goes by bot and in-app but not by SMS, and a one-time code to the number is still sent.
AC-15 (BR-7, E-16) Given a held number, when its holder verifies a code, then the hold is released; when support records "Cannot tell", then it stays held; when support records "Suspected reissue", then the binding becomes dormant and the hold is released.
AC-16 (BR-8, E-17, E-18) Given a two-segment SMS on a gateway charging delivered segments at P so'm for its traffic type, then it costs 2 x P; given a gateway without a price, then attempts show "Unpriced" and an alert opens, and entering the price recosts open months but not closed ones.
AC-17 (BR-8, BR-11) Given a reader whose sms_letters is cyrillic receiving a two-segment UCS-2 SMS whose Latin text needs one, then the encoding premium records one segment and no unexpected-UCS-2 alert opens.
AC-18 (BR-9, E-27) Given a centre line with 6,000 segments on day 15 of a 30-day month and 300 a day over the last seven days, then the forecast is 10,500 and the cap of 10,000 is projected for the 29th; after a request transfer, earlier stages stay on the first centre's line.
AC-19 (BR-9) Given a day no longer provisional on which OPS-02 counts 1,000 segments for a line and SHD-08 counts 990, then a count_mismatch warning opens.
AC-20 (BR-10) Given an invoice of 101,000 segments against 100,000 counted, then the month closes; given 104,000, then a reconciliation warning opens and closing needs a note; a closed month changes only by an adjustment entry.
AC-21 (BR-10) Given a gateway balance that covers 5 days of the last seven days' spend, then a balance_low warning opens.
AC-22 (BR-11, E-11) Given a content error on a template version, then a template alert opens at once with a link to the key in CFG-05.
AC-23 (BR-11, E-31) Given an SMS from a GSM-7 Latin text whose name variable carried U+02BB, then an unexpected-UCS-2 alert names the template, language, variable and character class, never the value.
AC-24 (BR-11) Given an SMS gateway down, then template alerts caused by its failures are listed under the outage alert and not opened separately; given Telegram down, then a cost spike is information only.
AC-25 (BR-12, E-20) Given a critical alert left unacknowledged, then it is notified again every 30 minutes and super_admin is told at 60 minutes; given two simultaneous acknowledgements, then the first is kept.
AC-26 (BR-13, E-29) Given Telegram down, then the critical alert reaches administrators by SMS and the portal; an administrator whose number is dormant gets no SMS; support agents see the banner in USR-06.
AC-27 (BR-14, E-19) Given a healthy override on a failing gateway, then failover and pausing stop while measurement continues, the alert stays visible, the other administrators are told and the override ends after delivery.override_max_hours.
AC-28 (BR-15, E-22) Given an administrator filtering attempts by a deferral notice key, then the filter is refused; the attempts appear as "Health notice" without key or account link; a template figure of 3 in one region shows "fewer than 5"; no export contains a number.
AC-29 (BR-16, E-28) Given a change to delivery.outage_failure_percent made by A, then it takes effect only when B approves with step-up; a change to delivery.cost_spike_percent takes effect on save with a reason; with one active administrator, "No second approver available" shows and super_admin is told.
AC-30 (BR-17) Given 800 undelivered messages in an outage window including 50 codes and 100 budgeted messages, then the preview lists 650 candidates and needs a second administrator; at execution 30 whose appointments have passed are skipped as no_longer_relevant, one delivered by a late receipt is skipped, and each resend links to its original and counts on its line.
AC-31 (BR-17) Given a batch prepared at 23:30, then "When quiet hours end" is preselected.
AC-32 (BR-18) Given a number marked foreign by a new holder's declaration, then S6 lists it masked with the detach date computed from phone_verification.detach_grace_days and whether the holder has a linked chat, and offers only "Open in support console".
AC-33 (BR-18) Given registrations with unknown code 21, then S6 lists code 21 with counts and no numbers, and the entry resolves when CFG-03 adds the code.
AC-34 (BR-19, E-15) Given a reminder delivered to a number and a wrong-person signal three hours later, then a possible_misdirection alert opens and compliance_officer is notified with the masked destination and class.
AC-35 (BR-20) Given an override, an acknowledgement, a resend approval or a price change, then its audit entry holds actor, role, reason and before and after values.
AC-36 (E-13, E-14) Given messages suppressed for a deceased account or waiting for quiet hours to end, and request alerts blocked by a fan-out kill switch, then none counts as a failure, opens an alert or becomes a resend candidate.
AC-37 (E-10) Given a gateway rejecting one sender, then a sender_rejected alert opens linked to the CFG-05 sender register and the gateway's health is unchanged.
AC-38 (BR-4) Given Telegram Gateway down, then ACC-01 sends codes by SMS at once; given the Telegram bot down, then a transactional reminder goes to SMS without waiting for a Telegram failure.
AC-39 (BR-11, BR-12) Given a line's daily SMS cost 60% above its trailing seven-day average and no outage, then one cost_spike warning opens and a spike the next day updates it; given bot blocks after a budgeted template above 1% of its deliveries, then an information alert appears in the daily summary.
AC-40 (BR-15) Given a support agent opening the account link of a held number, then a purpose is asked and the opening is audited.
AC-41 (E-4, E-5) Given a receipt for an unknown message, then it is counted as orphaned and no attempt changes; given a delivered receipt that a caller disputes, then nothing changes automatically.
AC-42 (E-8, E-30) Given every channel down, then the Admin Portal shows the critical alert banner; given the Admin Portal unavailable, then notices still go by Telegram and SMS and the figures catch up from the log.
AC-43 (E-26) Given a centre in centre.suspended, then its line is read-only in S4 and cascade notices about it count on the platform line.
```

## 14. Open questions

| # | Question | Recommended default | Owner |
|---|---|---|---|
| OQ-1 | NTF-01's PRD does not exist yet. Should NTF-01 adopt the attempt statuses, message outcomes, suppression reasons (including `sms_hold`) and send-by time of section 7 and skip `down` channels (BR-4), and NTF-03 record Latin-equivalent segments (BR-8)? | Yes, as written here | Lead product manager, with the NTF-01 and NTF-03 authors |
| OQ-2 | Should `system` move a binding to `phone_verification.dormant` after repeated hard bounces? | No: [02 §10.2.1] makes a suspected reissue a support record, so support decides through the Task (BR-7) | Lead product manager, owner of `02-lifecycles` |
| OQ-3 | Should health, alert and hold values become a machine in `02-lifecycles`? | No: feature-local attribute values (section 5.4) | Lead product manager |
| OQ-4 | Are numbers in the delivery log telecom-user data under ZRU-547 Art. 27-1, and is 90 days the right retention? | Treat them as personal data hosted where legal places account data; 90 days | Legal, through PRV-04 |
| OQ-5 | Are the seeded thresholds and prices right? | Section 6, reviewed after three months of data | Product with finance |
| OQ-6 | Which gateways launch, and do they provide receipts, balances and error documentation? Does Telegram Gateway report code delivery (ACC-01 OQ-5)? | One gateway with receipts as primary and a second contracted for failover before national rollout; Telegram Gateway codes count as delivered only on its report | Product with legal and finance [03 U6] |
| OQ-7 | Should ONB-05 show centres their cost in so'm, or segments only? | Both, since a predictable bill is the director's need [00 P8]; funding stays with CFG-05's open question on who pays | Product with the RBTC |
| OQ-8 | Should `compliance_officer` get read access to OPS-02 ([00 §4.6 M60] says none)? | No at MVP: notices only (BR-19); revisit with PRA-05 | Product, through ACC-07 |

Rows this PRD depends on ([00 §5.5 RF-5]):

| Row | Behaviour that depends on it | Default assumed | Owner | How the PRD stays changeable |
|---|---|---|---|---|
| `OD-14` | Operator and processors of delivery data (section 10) | "Platform operates accounts, requests, pledges, recognition; centres operate medical records, deferrals, results; Telegram, SMS gateways, maps and OneID/MyID are processors" | Legal | Section 10 table; OQ-4 |
| [03 U5] | Operator names on mobile codes; reissued numbers (BR-2, BR-7) | Names as indications only; reissue judged by support through a Task | Product | CFG-03 lists; `delivery.sms_hard_bounce_threshold_count` |
| [03 U6] | Sender and text approval behind `content` errors (BR-6) | Pre-approval required (`gateway.requires_template_preapproval`, CFG-05) | Legal | Bounce catalogue mapping |
| [00 §6.2] PR-9 | Maker and checker for values that drive automatic effects (BR-16) | Two administrators | Product, through ACC-07 | The BR-16 list of values |
