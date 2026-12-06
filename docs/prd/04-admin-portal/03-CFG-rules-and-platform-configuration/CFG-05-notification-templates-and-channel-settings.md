# CFG-05 — Notification templates and channel settings

| Field | Value |
|---|---|
| Feature ID | CFG-05 |
| Portal | Admin Portal |
| Area | Rules and Platform Configuration (CFG) |
| Priority | MVP |
| Status | Draft |
| Depends on | NTF-03, NTF-05 |
| Related | SHD-08, NTF-01, NTF-02, OUT-01, ONB-05, ONB-06, OPS-02, ACC-01, BOT-01, BOT-02, LOC-01, LOC-02, CNT-02, PRA-01, SAF-01, CFG-03, CFG-06, CTR-05, PRV-03, LCY-01, LCY-02, DRV-07; from V1 NTF-04, NTF-06, CFG-04, LOC-04, OPS-03, PRA-05; V2 NTF-07 |

## 1. Summary

CFG-05 is the Admin Portal console where platform administrators [00 P9] decide what Bedonor's automated messages say and how its message channels behave. Under maker and checker it edits:

- **Templates:** the versioned texts of every template defined in `NTF-03`, in every language and channel, each with a GSM-7 Latin SMS text and one sensitivity class [00 §2.11 Message template].
- **Telegram:** the bot profiles and the footer layout.
- **Senders and channels:** the SMS sender register, gateway approvals of SMS texts, and the fallback and code-channel switches.
- **Contact-budget values:** class caps, an all-classes ceiling, quiet hours, digest schedules, and monthly SMS caps for each centre and for the platform. `SHD-08` applies these values ([00 §2.11 Contact budget], [02 §16.12]).

Three local facts drive the design:

- Uzbek apostrophe letters and Cyrillic fall outside GSM-7, which cuts an SMS segment from 160 to 70 characters [03 §5].
- Gateways pre-approve senders and texts [03 U6].
- Medical secrecy (Health Law 265-I Art. 45) keeps health content out of bot, SMS and email bodies [00 §5.1].

Reference platforms: NHS Give Blood makes cancellation notices non-optional; the American Red Cross separates transactional from promotional messages, yet a deferred donor kept receiving its promotions; BloodConnect caps emergency calls at two a month; DonorUA posts regional needs as a weekly list.

## 2. Goals and non-goals

**Goals**

- After launch, every outbound message renders from an approved, active version; no wording ships in code.
- Every active SMS text passes the encoding and segment checks; at least 99% of segments to people whose `sms_letters` is `latin` leave in GSM-7 (OPS-02).
- No health content in any bot, SMS or email body.
- Median submission-to-activation under one working day, gateway waits excluded; a rollback live within five minutes.
- No centre reaches its SMS cap unwarned ([00 P8]: "a predictable SMS bill").

**Non-goals** (owners in brackets)

- Keys, variables, floors, rendering and language fallback (NTF-03, LOC-01).
- Delivery and suppression (NTF-01).
- Counting, exemptions, digest content, cap-exhausted routing and the emergency override [00 §4.7 SG-12] (SHD-08, OUT-02, CNT-05).
- Audiences, broadcast approval and the seed list (NTF-05, OUT-01).
- Preferences and `sms_letters` (NTF-02, LOC-01).
- Interface strings and bot dialogue (LOC-01, CFG-04).
- The official-handle list (CNT-02).
- Legal and scam-warning texts (PRA-01).
- Deferral copy (CFG-02).
- Kill switches (CFG-06).
- Cost monitoring (OPS-02).
- Gateway credentials (deployment configuration until OPS-03, V1).

## 3. Users and roles

| Role | Persona | In CFG-05 |
|---|---|---|
| `platform_admin` | [00 P9] | Full [00 §4.6 M51]: maker, and checker of others' changes; rollback, test sends, senders, gateway decisions, values, caps, top-ups |
| `super_admin` | — | Read (M51); told when no second administrator can approve; assigns one (USR-03) |
| `compliance_officer` | — | Read (M51); gives the BR-7 reviews, which the maker records; owns the scam warning [00 §4.6 M56] |
| `platform_moderator` | [00 P10] | Read (M51), to see what a complainant was sent (TRS-01) |
| `centre_admin` | [00 P8] | No access (M51). In ONB-05 sees the centre's cap, usage and sender, picks an assigned sender and requests a cap change [00 §4.6 M38]. Receives budget warnings |
| `centre_coordinator` | — | Uses active templates in OUT-01 [00 §4.6 M35]; told when the centre's SMS budget is spent |
| `donor`, `requester`, `guest` | [00 P1, P2, P3, P4] | Receive messages only |

`support_agent` has no access; support reads rendered messages in the delivery log (USR-06, OPS-02).

## 4. User stories

1. As a platform administrator, I want SMS texts checked at the longest variable values, so that nothing is cut off or silently costs double.
2. As the checker, I want a per-language, per-channel diff with every check already run, so that I approve only what I have read.
3. As the administrator on duty at night, I want to restore the previous version of a wrong text at once, so that harm stops before a second person is reachable.
4. As a centre administrator [00 P8], I want a warning before the SMS budget runs out, so that shortage appeals do not silently stop.
5. As a donor reading Cyrillic [00 P2], I want SMS in my chosen letters and no budgeted messages at night.

Unhappy paths:

- Health wording in an SMS is refused, with the reason.
- A change by a lone administrator waits while `super_admin` is told.
- A gateway rejection cancels a change, and the old text keeps working.

## 5. How it works

### 5.1 Entry points

- **Messaging page:** Admin Portal › Configuration › "Messaging" (Xabarlar / Сообщения), with tabs "Templates", "Telegram bots", "Senders and channels", "Contact budget and timing", "SMS budgets", "Settings" and "Readiness".
- **Tasks:** shown in the Admin Portal and also sent to the administrator's Telegram.
- **Links from other features:** OPS-02 (a failing template), TRS-01 (a complaint), NTF-05 and OUT-01 (a broadcast's template), ONB-05 ("Request a cap change") and CFG-06 (readiness).

### 5.2 Main flow

1. The maker filters templates and opens a key. Its NTF-03 definition is read-only: trigger, audience, delivery type, floor, channels, variables and their limits, BOT-02 buttons, budget-line rule and flags.
2. "Edit" opens the key's open change, or a draft copied from the active version (BR-3).
3. The maker edits each language and channel while the checks run (BR-4 to BR-11). "Derive Cyrillic" (LOC-02) and "Make SMS-safe" (BR-8) produce texts marked "Not reviewed".
4. "Preview" renders every language, channel and alphabet with synthetic data at worst-case lengths. "Test send" follows BR-13.
5. "Submit" asks for a note, an effective time and the references required by BR-7: `config_change: draft → pending_approval`.
6. Another `platform_admin` reviews the diff, previews, checks, references and the last 30 days of sends (OPS-02). They approve with step-up or reject with a comment (BR-14).
7. The version becomes active at its effective time, or when the last required gateway approval arrives if that is later (BR-15, BR-16). The next message uses it (BR-2).

Profiles, footer, senders, switches, values and settings follow the same path. Drafts of budget values show an impact estimate: counts from SHD-08's last 30 days of messages per class that would have been held, capped or moved.

### 5.3 Alternative flows

- **Launch seed.** Version 1 of every object loads from versioned seed files [00 §2.15 Seeded configuration]. Two administrators approve the seed as one change; any gaps appear under "Readiness" (BR-29).
- **New key.** NTF-03 ships the key in a release with a seeded version 1 (BR-1).
- **Gateway wait.** The active version keeps rendering. To release other edits in the meantime, the maker cancels the change and resubmits it keeping the active SMS text.
- **Gateway rejection.** The rejection cancels the change. "Copy to new draft" keeps the work.
- **Protective actions.** A rollback (BR-17), a switch-off (BR-21) or a top-up (BR-27) is taken by one administrator and reviewed afterwards.
- **Cap request.** A request from ONB-05 becomes a Task. It is answered with a cap change, or with a reason the centre sees.
- **V1.** CFG-04 handles translation, LOC-04 adds Karakalpak and donor English, NTF-04 adds the inbox, and NTF-06 adds channel-post templates.
- **V2.** NTF-07 adds voice scripts.

### 5.4 States and transitions

`02-lifecycles` has no configuration machine. CFG-05 uses `config_change`, which CFG-03 proposes based on [02 §1.2]. Each object has one open change. CFG-05 adds three flags: `awaiting_gateway`, `base_changed` and `protective` (OQ-1).

| State | Meaning | Allowed transitions | Who or what triggers | Side effects |
|---|---|---|---|---|
| `draft` | Being edited | → `pending_approval` with no blocking error; discarded by the maker or after `messaging.draft_expiry_days` idle | Maker (`platform_admin`), `system` | Object locked; discard notice [personal, T] |
| `pending_approval` | Read-only; awaits a checker who neither made nor edited it | → `active` (effective now, no gateway wait); → `scheduled`; → `rejected` with a comment; → `withdrawn` | Checker, maker | Task; reminder after `messaging.approval_reminder_working_days` [personal, T] |
| `scheduled` | Approved; waits for its time and any gateway approvals | → `active` when both are met; → `cancelled` on a gateway rejection or a reasoned cancellation | `system`, `platform_admin` | Reminder every `messaging.gateway_wait_reminder_days` while flagged |
| `active` | In force; one per object | → `superseded` when another version activates | `system` | Readers switch at once; profiles sent (BR-18); Notify maker and checker [personal, T] |
| `superseded` | What was in force, and when | None | — | Kept as evidence |
| `rejected`, `withdrawn`, `cancelled` | Ended without effect | None; "Copy to new draft" | Checker; maker; `system` or `platform_admin` | Notify maker [personal, T] |

A protective action enters `active` directly, flagged `protective`, and opens a review Task. The reviewer confirms it or reverses it with a normal change.

### 5.5 Screens and key UI elements

- **Template list:** filters and cross-script search (LOC-02). Empty state: "No templates match these filters".
- **Template editor:** a panel per language and channel with live character, encoding and segment counters, non-GSM characters highlighted; read-only bodies for `health` keys; checks (errors block, warnings need acknowledgement); history. A failed save keeps the draft and shows "Not saved".
- **Review:** diff, previews, checks, impact and references; "Approve" (step-up) and "Reject" (comment), hidden from the maker and editors.
- **Other tabs:** bot profiles with Telegram status ("Applied", "Not applied, retrying"); the sender register, texts awaiting a gateway, switches and allowlist; caps, quiet hours and digests with impact estimates; one SMS-budget row per connected centre and for the platform (cap, top-up, usage, forecast, cost); registered settings (BR-28); readiness per region (BR-29), each failure linked to its fix.

## 6. Business rules

**Scope and rendering**

- **BR-1 Scope.** After launch only CFG-05 changes the objects of section 7. It never creates, renames or retires keys, variables, buttons, channels, classes or budget classes (NTF-03 and SHD-08 releases), never edits interface strings (LOC-01) and sends only test sends and the notices of section 9.
- **BR-2 Active version at send time.** NTF-03 renders each message when it is sent, scheduled messages included, from the active version in the recipient's language (LOC-01 BR-11).
  - A broadcast renders all its stages from the version that was active when it entered `broadcast.scheduled`, or `broadcast.sending` for a system request-alert stage. This guarantees it sends what its approver saw ([02 §14.3]; proposed to NTF-05, OQ-8).
- **BR-3 One open change.** Each object has at most one change that is `draft`, `pending_approval` or `scheduled`.
  - Other administrators may join a draft as editors; an editor cannot check it.
  - If the active version changes underneath an open change, that change is flagged `base_changed` and must be resubmitted.

**Template content**

- **BR-4 Languages.** A version needs text in every locale enabled on its audience's surfaces (`loc.enabled_locales.<surface>`, LOC-01 BR-1):
  - donors, requesters, guests and invitees: uz-Latn, uz-Cyrl and ru;
  - centre staff: the same three plus en;
  - platform staff: uz-Latn, ru and en.

  Uzbek Cyrillic derived through LOC-02 stays "Not reviewed" until someone records a review. A missing or unreviewed required text blocks submission. Uzbek Latin is stored in the 1995 spelling (LOC-01 BR-21).
- **BR-5 Variables and links.**
  - Only declared variables may be used, each counted at its maximum length. A variable more sensitive than the template's class is refused.
  - Variables marked "never in SMS", patient references among them, are refused in SMS texts ([00 §5.1 MS-4]).
  - Links must be deep-link variables. Typed links, phone numbers and handles are refused unless they are on `loc.contact_allowlist` (LOC-01), which includes CNT-02's official handles.
  - Every budgeted bot or SMS text must contain a deep link.
  - Free-text variables, such as OUT-01 compositions, pass BR-8 to BR-11 when they are filled in.
- **BR-6 Health templates.** In a `health` template, the bot, SMS and email bodies are NTF-03's fixed neutral notice with a deep link and an "Open" button; they cannot be edited here.
  - Only the in-app text is editable. It is shown behind sign-in, and from V1 in the inbox (NTF-04) ([00 §5.1]; [01 §8.3] N-08).
  - Human-contact-only content never appears in a template. After staff decide, the only automated message is the neutral "please contact your centre" ([01 §8.3] N-01, N-02).
- **BR-7 Classes and reviews.**
  - A class may be raised above NTF-03's floor but never set below it. Returning a raised class to the floor needs a compliance review.
  - Deferral notices take the class of their deferral reason from CFG-02 ([01 §5.4], CNF-33), and the class is read-only.
  - Changing a `health` in-app text needs a dated RBTC medical sign-off and a review by `compliance_officer`.
  - Fixed-wording keys change only with a compliance review and must keep their meaning. These are: the neutral notices to third parties ([00 §5.1 MS-3], [02 §4.2] invariant 6); the health notice and "please contact your centre"; code texts (ACC-01 BR-22); and the footer layout (BR-19).
  - The maker records each review as a reference, and the checker verifies it.
- **BR-8 SMS letters.** Every key that may use SMS has a GSM-7 Latin text in each required language:
  - Uzbek, with plain apostrophes and 1995 spellings; it also serves uz-Cyrl readers whose `sms_letters` is `latin`;
  - Russian, romanised by the seeded table;
  - English, as written, for staff.

  uz-Cyrl and ru also need a Cyrillic SMS text, which is sent only when `sms_letters` is `cyrillic` (LOC-01 BR-3, BR-12; [00 §5.1 MS-4]).
  - Any character outside the GSM-7 basic set and its extension table blocks a Latin text.
  - "Make SMS-safe" turns ʻ, ʼ, ’ and curly quotes into ', dashes into hyphens and non-breaking spaces into spaces, and romanises Russian. The result is marked "Not reviewed".
  - NTF-03 converts variable values to the text's alphabet at render time (LOC-02).
- **BR-9 Segments.** Segments are counted at worst-case length:
  - GSM-7: 160 characters for a single SMS, or 153 per part when split. The extension characters ^ { } \ [ ] ~ | € count twice.
  - UCS-2: 70 characters for a single SMS, or 67 per part.

  The limits are `sms.max_segments.budgeted_gsm7_count`, `.budgeted_ucs2_count`, `.transactional_gsm7_count` and `.transactional_ucs2_count`. NTF-03 may set a stricter limit on a key, for example one segment for codes (ACC-01 BR-22).
- **BR-10 Other channels.**
  - Telegram: the text plus the longest footer may not exceed 4,096 characters. Text is plain, with bold and line breaks only. Buttons come from BOT-02 actions with LOC-01 labels.
  - In-app: title up to 80 characters, body up to 2,000.
  - Email: subject up to 120 characters, body up to 5,000. Email exists only where NTF-03 allows it, and is sent only while `channel.email_enabled` is on.
  - Telegram writes its own Gateway code texts (ACC-01 BR-22).
- **BR-11 Term lists.** Matching works across scripts and apostrophe forms (LOC-02).
  - **Blocked** terms stop submission: health and test-result terms in any bot, SMS or email body, card-number patterns, and wording such as "transport money".
  - **Discouraged** terms need the maker's acknowledgement, which the checker sees: emotive phrases ([00 §5.6 WR-10]), other money wording, and the [00 §2.17] words to avoid with their local equivalents.
  - The lists are kept through LOC-01's file process until CFG-04 takes over (LOC-01 BR-22), and they change under BR-14.
- **BR-12 Previews.** Previews and test sends use synthetic data only, with invented given names [03 §8]. They never use real details of a person or a patient.
- **BR-13 Test sends.** Test sends go only to the administrator's own verified number or linked chat and to NTF-05 seed-list members whose number is `phone_verification.verified` or whose chat is `telegram_link.linked` [02 §10.2]. They are prefixed "TEST", sit outside the contact budget, count on the platform line and stop at `messaging.test_send_daily_limit_count` per administrator per day.

**Change control**

- **BR-14 Maker and checker.** A change takes effect only after a `platform_admin` who neither made nor edited it approves it with step-up ([00 §4.7 SG-3], extended under [00 §6.2 PR-9]; SG-4). Roles are checked at every action (SG-6): a maker whose assignment is not `role_assignment.active` cannot act, and when it is `expired` or `revoked` ([02 §10.3]) their drafts are discarded and pending changes withdrawn; approved changes stand. Only the protective actions of BR-17, BR-21 and BR-27 act before approval.
- **BR-15 Effective time.** A change takes effect "On approval" or at a future date and time, Asia/Tashkent ([02 R-5]). If approval comes after the chosen time, the change takes effect when approved. Nothing is retroactive [00 §2.15 Effective date].
- **BR-16 Gateway approval.** A changed SMS text becomes active only after every gateway with `gateway.requires_template_preapproval` has approved it, recorded with the date and the gateway's reference [03 U6]. A rejection cancels the change; unchanged texts need no new approval. At MVP texts are submitted in each gateway's own cabinet.
- **BR-17 Rollback.** One administrator, with a reason and step-up, may restore the latest superseded version as a new active version while the key's definition is unchanged and its SMS approvals stand. The other administrators and `compliance_officer` are told; another administrator reviews it within `messaging.protective_review_working_days`; authors of broadcasts still rendering the replaced version are told and may pause or cancel them [02 §14.3]. Older versions follow BR-14.

**Telegram texts**

- **BR-18 Bot profiles.** Each bot has a name (up to 64 characters), a description (up to 512) and a short description (up to 120) for each Telegram language code:
  - donor bot (BOT-01): "uz" (Uzbek Latin), "ru", and a default in both Uzbek Latin and Russian;
  - staff bot (ONB-06): "uz", "ru", "en", and a default in Uzbek Latin.

  On activation the texts are sent to Telegram. If sending fails, it is retried, the previous profile stays, and administrators are told. Command menus belong to BOT-01 and LOC-01.
- **BR-19 Footer and handles.** Every bot message ends with a fixed-wording footer kept here. It shows CNT-02's official handle (CNT-02 BR-20) and PRA-01's current short scam warning (SAF-01, BOT-01 BR-2, [00 §5.1 MS-7]).
  - CFG-05 never edits the handle or the warning; changes to either appear from the next message.
  - A layout that cannot render in every language cannot be submitted.

**Senders and channels**

- **BR-20 Senders.** A sender name is 3 to 11 Latin letters, digits, spaces, dots or hyphens, with at least one letter; it has an owner (the operator or a centre's legal entity), a status per gateway (requested, registered, rejected, suspended) and its traffic types ([03 §5], [03 U6]).
  - The platform sender is the default and always carries codes, account notices and platform messages; a centre's own sender is used only when registered, assigned here and chosen in ONB-05.
  - A suspended sender moves its centres to the default at once, and their `centre_admin` holders are told.
  - Without a usable default no SMS is sent: codes go by Telegram Gateway or missed call (ACC-01) and OPS-02 alerts.
- **BR-21 Switches.**
  - Transactional messages always fall back to SMS, with no switch [00 §2.11 Transactional message]. Budgeted messages fall back only while `sms.budgeted_fallback.<budget class>` is on.
  - The code channels (`channel.code_telegram_gateway_enabled`, `.code_sms_enabled`, `.code_missed_call_enabled`) and `channel.sms_international_allowlist` serve ACC-01 (ACC-01 BR-4, BR-24). A channel switched off is skipped at once.
  - SMS codes cannot be switched off while missed-call codes are off, because SMS is then the only route to +998 numbers that Telegram cannot reach.
  - Switching anything on, changing the allowlist and changing `channel.email_enabled` follow BR-14. Switching off is a protective action, reviewed as in BR-17.

**Contact budget and timing** (values only; SHD-08 applies them)

- **BR-22 Caps.** Each budget class has a cap: `contact_budget.<class>.max_count` messages per rolling `contact_budget.<class>.window_days`. The classes are urgent request alerts, shortage appeals, recall and promotional. A cap may be 0 to 20 messages over a window of 1 to 90 days.
  - `contact_budget.all_classes.*` caps all budgeted messages together (proposed to SHD-08, OQ-6).
  - Setting a cap to 0 requires typing the class name.
  - New values apply only to messages not yet sent.
- **BR-23 Quiet hours.** Budgeted messages wait from `quiet_hours.start_time` (between 20:00 and 23:59) to `quiet_hours.end_time` (between 06:00 and 09:00), Asia/Tashkent [00 §2.11 Quiet hours].
  - Transactional messages are never held, unless their owner feature chooses to hold them (LCY-01 BR-4).
  - Dated exceptions replace the window for a period. An exception may follow a CFG-03 observance period, and moves when estimated dates are announced (CFG-03 BR-20, BR-21). The seed contains one exception, for Ramadan ([03 §10], [03 U15]).
  - Messages that are waiting go out when the window in force ends.
- **BR-24 Digests.** Each digest is sent outside quiet hours. At launch there are two:
  - the requester's pledge digest, for pledges beyond `request.pledge_notice_daily_cap` [02 §16.1], sent daily at `digest.requester_pledges.send_time`;
  - SHD-08's donor needs digest, sent weekly at `digest.donor_needs.weekday` and `.send_time`.

  Dated exceptions may move a digest. The seed moves the pledge digest to after the fast-breaking hour during Ramadan [03 §13].

**SMS budgets**

- **BR-25 Lines and caps.** Each SMS segment counts on exactly one budget line, and NTF-03 records the line rule on each key.
  - **Centre line** when the triggering object belongs to the centre:
    - the site's centre, for appointments, intents, attendances and typing events;
    - the responsible centre at send time, for a request, its alerts and its pledges;
    - the author's centre, for its broadcasts;
    - the staff member's centre, for staff notices.
  - **Platform line** for everything else:
    - codes;
    - account, security and data-rights notices;
    - status and recognition notices, such as LCY-02's;
    - national and regional broadcasts;
    - test sends;
    - cascade notices with reason group `centre_unavailable` ([02 §15.1] CS-7).

  Caps reset monthly at 00:00 Asia/Tashkent on the 1st.
  - A connected centre (`centre.active` [02 §9.1]) gets `sms_budget.centre_default_monthly_segments_count`. Its budgeted cap is 0 while CTR-05 excludes donor outreach (`OD-04`).
  - The platform line gets `sms_budget.platform_monthly_segments_count`.
  - Rows for `centre.suspended` and `centre.closed` centres are read-only.
- **BR-26 At the cap.**
  - At `sms_budget.warning_percent` of a cap, the centre's `centre_admin` holders and the administrators are told, once per month.
  - At the cap, SHD-08 stops the line's budgeted SMS until the month ends, and the centre's `centre_coordinator` holders are told as well. Bot and in-app delivery continue [02 §14.3].
  - Transactional SMS still go out and count as over-cap use, except for keys that NTF-03 flags "stops at the SMS cap" at their owner's request (DRV-07 BR-11).
- **BR-27 Top-up.** Once per month, one administrator may give a reason and raise a line's cap by up to `sms_budget.topup_without_approval_percent`. This is reviewed as in BR-17 and ends with the month. Larger or lasting raises follow BR-14.

**Other**

- **BR-28 Registered settings.** Owner features may register messaging settings and timers here, each with a default, a range and an owner. CFG-05 edits them under BR-14, but each value's home stays with its owner ([00 §5.5 RF-2]). At MVP, registered settings are BOT-01's `bot.link_token_valid_minutes`, `bot.pending_code_hours`, `bot.onboarding_resume_hours` and `bot.max_input_retries`, plus LCY-02's notice timers.
- **BR-29 Readiness.** Per region CFG-05 checks that every transactional and `health` key is active in all required languages, reviewed and with gateway-approved SMS texts; the bot profiles are applied and the footer renders; the default sender is usable; every connected centre has a cap row; and quiet hours and digests are set. CFG-06 shows the report before enabling a region; enabling despite a failed template or sender check needs a second administrator (proposed to CFG-06).
- **BR-30 Audit.** Every save, submission, decision, activation, cancellation, rollback, protective action and review, top-up, test send, gateway decision, sender change and Telegram failure is audited. Each entry records before and after values, actor, role, checker, effective time and reason ([02 R-2], PRV-03, [00 §4.7 SG-13]).

**Configurable values.** These are CFG-05 configuration, not rule-profile parameters or lifecycle timers ([02 §16.12], [00 §5.5 RF-2]). The names are proposed for [00 §7] and the defaults are product proposals (OQ-4). Working days follow CFG-03 BR-22.

| Value | Default | Who can change |
|---|---|---|
| `contact_budget.urgent_request_alerts.max_count`, `.window_days` | 4 in 30 days | `platform_admin` (BR-14) |
| `contact_budget.shortage_appeals.*`, `.recall.*`, `.promotional.*` | 2 in 30 days each | Same |
| `contact_budget.all_classes.max_count`, `.window_days` | 3 in 7 days | Same |
| `quiet_hours.start_time`, `.end_time`; exception "Ramadan" | 22:00 to 08:00; until 09:00 in the CFG-03 Ramadan period | Same |
| `digest.requester_pledges.send_time`; `digest.donor_needs.weekday`, `.send_time` | 19:00 (20:30 in Ramadan); Monday 10:00 | Same |
| `sms.budgeted_fallback.<budget class>` | On, except promotional | Same; switch-off under BR-21 |
| `sms.max_segments.budgeted_gsm7_count`, `.budgeted_ucs2_count`, `.transactional_gsm7_count`, `.transactional_ucs2_count` | 1, 2, 2, 3 | Same |
| `sms_budget.centre_default_monthly_segments_count`; `.platform_monthly_segments_count` | 10,000; 50,000 | Same; top-up under BR-27 |
| `sms_budget.warning_percent`; `.topup_without_approval_percent` | 80; 20 | Same |
| `channel.code_telegram_gateway_enabled`, `.code_sms_enabled`, `.code_missed_call_enabled` | On, on, off until a provider is contracted (ACC-01 OQ-4) | Same; switch-off under BR-21 |
| `channel.sms_international_allowlist`; `channel.email_enabled` | Empty (ACC-01 OQ-1); off | Same |
| `gateway.requires_template_preapproval`, per gateway | Yes [03 U6] | Same |
| `messaging.draft_expiry_days`, `.approval_reminder_working_days`, `.gateway_wait_reminder_days`, `.protective_review_working_days`, `.test_send_daily_limit_count` | 30, 2, 7, 2, 20 | Same |

## 7. Data

| Field | Type | Required | Validation / allowed values | Notes |
|---|---|---|---|---|
| Change header (`config_change`) | ID, object, version, state, flags, maker, editors, checker, note, effective time | Yes | Checker is neither maker nor editor; note 10 to 500 characters | Staff personal data |
| Class | `public`, `personal` or `health` | Yes | Not below the floor (BR-7) | |
| Language texts | In-app title and body; Telegram text; SMS GSM-7 text; SMS Cyrillic text (uz-Cyrl, ru); email subject and body; "Not reviewed" flags | Per BR-4, BR-8 and the key's channels | BR-5 to BR-11 | Variables only, never personal values |
| References | Kind (medical sign-off, compliance review, language review), organisation, date, document or batch number | Per BR-4, BR-7 | Up to 100 characters | Names no reviewer |
| Gateway decision | Gateway, version, language, alphabet, decision, date, reference, recorder | Per BR-16 | Reference up to 64 characters | |
| Bot profile and footer | Bot, language code, the three texts, Telegram status; footer per language | Yes | BR-18, BR-19 | Public |
| Sender | Name, owner, gateway statuses and traffic types, reference, default flag, assigned centres, evidence (PDF or image, up to 10 MB) | Yes | BR-20 | Evidence may name a signatory |
| Switches and values | Setting, value, exceptions, reason, actor, time, impact snapshot | Yes | BR-21 to BR-24; ISO 3166-1 alpha-2 country codes | Aggregates only |
| Centre SMS budget | Centre, month, cap, top-up and reason, usage, warnings, requests | For connected centres | Whole segments, 0 or more | Not personal data |
| Term entry; test send | Language, list, term or pattern; key, version, channel, addressee, result | Yes | Terms up to 60 characters; BR-13 | Numbers masked |

**Reference data and seeds**

| Source | What CFG-05 reads or seeds |
|---|---|
| NTF-03 | Key definitions, line rules and the neutral notice; seeded version-1 texts in uz-Latn, uz-Cyrl and ru, plus en for staff keys |
| CNT-02 | Official handles |
| PRA-01 | The scam warning |
| Deployment configuration (until OPS-03, V1) | Gateways and their pre-approval flags |
| CTR-01, CTR-05 | Centres and the capability policy |
| CFG-03 | The calendar and the Ramadan observance period |
| LOC-01 | Locale and allowlist settings |
| NTF-05 | The seed list |
| Seed files | Term lists and the Russian romanisation table, from [00 §2.17] and [00 §5.6], under native-speaker review ([00 §6.1] UV-1) |

## 8. Edge cases and error handling

| # | Scenario | Expected behaviour / business handling |
|---|---|---|
| 1 | Two administrators edit the same object | There is one open change, and the second administrator joins it as an editor. Saving over newer content shows "Changed by another administrator since you opened it" ([02 R-4]). Neither editor may approve the change |
| 2 | Only one `platform_admin` is active | "No second approver available" is shown and `super_admin` is told (USR-03). Protective actions still work |
| 3 | The maker's assignment ends | BR-14 applies; approved changes stand |
| 4 | Approval comes after the effective time; the administrator is abroad | The change takes effect on approval (BR-15). Times are labelled Asia/Tashkent (UTC+5, no daylight saving) |
| 5 | A gateway takes weeks to decide | The old version keeps rendering and reminders are sent; the work can be split as in 5.3 |
| 6 | Zero-width characters, emoji or Cyrillic look-alikes are pasted | Invisible characters are removed. Look-alikes and emoji are flagged and block SMS texts (BR-8) |
| 7 | A value at send time exceeds its declared maximum | NTF-03 shortens it; the checks still use the declared maximum |
| 8 | A seeded key lacks a Cyrillic SMS text or a locale | Readiness flags it (BR-29). The Latin text is sent, or the whole message falls back (LOC-01) |
| 9 | A wrong text is live, or a message goes to the wrong person | Roll back (BR-17) and tell `compliance_officer`. From V1, record it in PRA-05 [00 §2.12 Personal-data breach] |
| 10 | A compromised administrator inserts a phishing link | BR-5 refuses it, a checker is still required (BR-14), and the attempt is audited (BR-30) |
| 11 | Telegram refuses a profile update | Status shows "Not applied, retrying"; the old profile stays and OPS-02 raises an alert |
| 12 | A cap is reached partway through a broadcast | Recipients reachable only by SMS are recorded as "Not sent: SMS budget" in NTF-05; bot delivery continues |
| 13 | A centre is `suspended` or `closed` | No broadcasts are sent [02 §9.1]; its row is read-only; cascade notices go on the platform line (BR-25) |
| 14 | A gateway suspends the default sender | BR-20 applies; codes go by Telegram Gateway or missed call |
| 15 | A seed-list number is `dormant` or `marked_foreign` | It is skipped, with the reason recorded ([02 §10.2.4] invariant 1) |
| 16 | Quiet hours change while messages are waiting | Messages go out when the current window ends. A digest time inside quiet hours is refused |
| 17 | Ramadan dates are announced [03 U12] | The exception follows the CFG-03 period without a new approval |
| 18 | A template changes during a broadcast | The broadcast keeps its version (BR-2); a rollback lists the affected broadcasts (BR-17) |
| 19 | A request moves to another centre between alert stages | Later stages count on the new centre's line (BR-25) |
| 20 | NTF-03 redefines a key that has an open change | The change is cancelled as "Definition changed"; "Copy to new draft" keeps the texts that still fit |
| 21 | Repeated top-ups are used to avoid approval | Only one top-up per line per month is allowed (BR-27); each is audited |
| 22 | The centre is a private plasma centre | Its budgeted cap is 0 unless CTR-05 allows outreach (`OD-04`); transactional SMS still go out |
| 23 | The connection drops while editing | "Not saved" stays visible until a save succeeds; nothing activates without submission |

## 9. Notifications and integrations

CFG-05 messages only staff, never with donor data. Every message is transactional and outside the contact budget [00 §5.1 MS-2], in the recipient's `staff_language` (LOC-01 BR-11).

| Message | Trigger | Recipient | Class | T or B | Channels | Notes |
|---|---|---|---|---|---|---|
| Approval needed; reminder | → `pending_approval`; timer | Other `platform_admin` holders | `personal` | T | Admin Portal task; Telegram | Object, maker, time |
| Change decided or ended | → `active`, `rejected` or `cancelled`; draft discarded | Maker; checker when active | `personal` | T | Same | Reason |
| Protective action | BR-17, BR-21, BR-27 | Other administrators; `compliance_officer` for rollbacks | `personal` | T | Same | Review Task |
| No second approver | Edge 2 | `super_admin` | `personal` | T | Same | |
| Gateway wait; Telegram failure | BR-16; BR-18 | Maker; administrators | `personal` | T | Same | Error |
| SMS budget warning or spent | BR-26 | `centre_admin` holders and administrators; `centre_coordinator` holders when spent | `personal` | T | Blood Center Portal; staff bot (ONB-06); Admin Portal | Usage, cap, ONB-05 link |
| Sender moved; cap request decided | BR-20; 5.3 | Affected `centre_admin` holders | `personal` | T | Same | Decision |
| Test send | BR-13 | Administrator; seed-list members | The template's class | T | Chosen channel | "TEST"; synthetic data |

**Integrations**

- **Reads:** NTF-03, NTF-05 (seed list), SHD-08 (usage), CTR-01, CTR-05, CFG-03, LOC-01, LOC-02, CNT-02 and PRA-01.
- **Read by:** NTF-03 (texts); NTF-01 (senders, switches); SHD-08 (values, caps); NTF-05 and OUT-01 (templates, checks); ONB-05 (cap, usage, senders); BOT-01 and ONB-06 (profiles, footer, settings); ACC-01 (code channels); CFG-06 (readiness); OPS-02 (caps, senders).
- **Sends:** bot profiles to Telegram.

## 10. Permissions and privacy

- Access follows section 3 [00 §4.6 M51].
- Staff screens need a second factor and an accepted undertaking ([00 §4.7 SG-4, SG-5]).
- The capability policy and kill switches override grants (SG-7).
- Nobody approves their own change (SG-3).
- CFG-05 holds no donor, patient or health data: templates hold variables, previews are synthetic and estimates are counts. Health Law 265-I Art. 45 and Personal Data Law ZRU-547 (2019) Art. 25 apply only to what templates let other features send, and BR-6, BR-8 and BR-11 restrict that.

| Data | Personal? | Legal basis under ZRU-547; operator | Retention |
|---|---|---|---|
| Templates, profiles, footer, values, caps, senders | No | Not personal data; platform operator | Every version, while the platform runs, as evidence of what was sent |
| Makers, editors and checkers on versions and in the audit | Staff personal data | Staff contract and undertaking (ACC-08, PRA-03); platform operator (`OD-14` default) | With the version and the audit trail (PRV-03) |
| Numbers and chats in the test history | Staff personal data | Staff contract; Telegram and SMS gateways act as processors (`OD-14` default) | 90 days, then counts only |
| Sender evidence that names a signatory | The signatory's personal data | Contract with the gateway or centre; platform operator | While the sender is registered, then per PRV-04 (V1) |

## 11. Localization and regional notes

- **Languages.** Uzbek Latin is the source; Uzbek Cyrillic is derived (LOC-02) and reviewed; Russian uses the terms of [00 §1.4]; English is for staff. LOC-04 (V1) adds Karakalpak and donor English, with an SMS-safe mapping for á, ó, ú, ı, ń and ǵ ([03 §8], [03 U9]).
- **SMS spelling.** GSM-7 Latin unless the recipient chose Cyrillic (LOC-01 BR-12), keeping 1995 spellings after the alphabet changes (LOC-01 BR-21).
- **Telegram codes.** "uz" means Uzbek Latin; Telegram has no code for Uzbek Cyrillic or Karakalpak, so those users see the "uz" or default profile until they choose at Start (BOT-01 BR-6).
- **Formats, time and tone.** DD.MM.YYYY, 24-hour times and whole so'm in the locale's format (LOC-01 BR-15, BR-16; [03 §9]); given names in greetings [03 §8]; Asia/Tashkent time ([01 §1.4] R-DATE-01) and CFG-03 Ramadan dates [03 §10]; an official, non-emotive tone ([03 §13], [00 §5.6 WR-10]).

## 12. Analytics and success metrics

**Events to track:**

- `config_change` transitions
- protective actions and their reviews
- test sends
- gateway decisions, with waiting time
- Telegram failures
- cap warnings, caps reached, top-ups and cap requests

**KPIs:**

- time from submission to activation, with and without gateway waits
- GSM-7 share of SMS segments, and segments per SMS (OPS-02)
- missing required languages (target: zero)
- rollbacks per month
- centres reaching their cap
- messages capped or delayed per class (SHD-08)
- opt-outs within 7 days of a cap or quiet-hours change (NTF-02)
- complaints about message frequency per 10,000 donors (TRS-01, USR-06)

## 13. Acceptance criteria

```
AC-1 (BR-1) Given a key open, then its variables, buttons, channels, floor and key cannot be added, renamed or removed.
AC-2 (BR-2, edge 18) Given v3 active and v4 scheduled for 10:00, then reminders at 09:59 and 10:01 render v3 and v4; a broadcast scheduled under v3 still renders v3 after 10:00.
AC-3 (BR-3, edge 1) Given an open draft, when a second administrator edits it, then they join as editor and cannot approve; a base_changed change cannot be approved until resubmitted.
AC-4 (BR-4) Given a donor key with derived, unreviewed uz-Cyrl text, then submission is refused naming uz-Cyrl; a platform-staff key without uz-Cyrl passes.
AC-5 (BR-5, edge 10) Given an undeclared placeholder, a "never in SMS" variable in SMS, a typed link or a number off loc.contact_allowlist, then saving is refused; a budgeted SMS without a deep link cannot be submitted.
AC-6 (BR-6) Given a health key, then its bot, SMS and email bodies show the neutral notice read-only and only the in-app text is editable.
AC-7 (BR-7) Given a floor of personal, then public is never offered; a health in-app edit lacking the RBTC sign-off or the compliance reference cannot be submitted; a deferral-notice key shows its CFG-02 class read-only.
AC-8 (BR-8, edge 6) Given uz-Latn SMS text with U+02BB and an em dash, when "Make SMS-safe" runs, then it is GSM-7 with a plain apostrophe and a hyphen and is "Not reviewed"; a Cyrillic "а" in a Latin word blocks submission; a ru key without a Cyrillic SMS text cannot be submitted.
AC-9 (BR-8) Given a uz-Cyrl reader with sms_letters latin, then the Uzbek GSM-7 text is sent; with cyrillic, the uz-Cyrl text.
AC-10 (BR-9) Given budgeted_gsm7_count = 1, then a budgeted text of 2 worst-case segments is refused with the count while the same text on a transactional key passes; "€" counts twice; a 2-segment code text fails its key limit.
AC-11 (BR-10) Given a Telegram text over 4,096 characters with the longest footer, then it is refused; with channel.email_enabled off, email panels are hidden.
AC-12 (BR-11) Given a blocked health term in a Russian SMS text, even in Latin letters, then submission is refused; a discouraged phrase needs acknowledgement, which the checker sees.
AC-13 (BR-12, BR-13, edge 15) Given a test send, then it uses synthetic data and starts with "TEST"; a dormant seed number is skipped; the 21st test of the day is refused.
AC-14 (BR-14, edges 2-3) Given A made and B edited a change, then neither can approve and C can, with step-up; with one active platform_admin, "No second approver available" shows and super_admin is told; a revoked maker's drafts are discarded and pending changes withdrawn.
AC-15 (BR-15, edge 4) Given an effective time of 10:00 and approval at 11:30, then the version is active from 11:30 Asia/Tashkent; a past time cannot be chosen.
AC-16 (BR-16, edge 5) Given a changed SMS text and two pre-approval gateways, when one approves, then the change stays scheduled with awaiting_gateway and the old text renders; when the other rejects, then it is cancelled and "Copy to new draft" keeps the edits.
AC-17 (BR-17, edge 9) Given v5 active, when one administrator restores v4 with a reason, then v6 with v4's content is active at once, flagged protective; others, compliance_officer and authors of broadcasts on v5 are told and a review Task opens; restoring v3 follows BR-14.
AC-18 (BR-18, edge 11) Given a Telegram client in Kazakh, then the donor bot shows the Uzbek Latin and Russian default; a 121-character short description is refused; a refused update shows "Not applied, retrying" and keeps the old profile.
AC-19 (BR-19) Given a new CNT-02 handle or PRA-01 warning in force, then the next bot footer carries it without a CFG-05 change; a layout that cannot render in ru cannot be submitted.
AC-20 (BR-20, edge 14) Given centres on sender S, when S is suspended, then their SMS use the default at once and their centre_admin holders are told; with no usable default no SMS goes out and codes go by Telegram Gateway; a 12-character name is refused.
AC-21 (BR-21) Given promotional fallback off, then an undeliverable promotional message sends no SMS while a transactional one falls back; with missed-call codes off, switching SMS codes off is refused; a switch-off is immediate with a review Task.
AC-22 (BR-22) Given a recall cap set to 0, then the class name must be typed and the impact shows; after approval only unsent messages are affected.
AC-23 (BR-23, edges 16-17) Given quiet hours 22:00-08:00 with messages waiting, when 23:00-07:00 activates at 06:00, then they leave at 07:00; a window starting at 19:00 is refused; transactional messages are never held; the Ramadan exception follows changed CFG-03 dates.
AC-24 (BR-24) Given a needs digest set to 23:00, then it is refused; in Ramadan the pledge digest uses its exception time.
AC-25 (BR-25, edges 13, 19, 22) Given a reminder for a site of centre X, then its SMS counts on X's line; codes and LCY-02 notices count on the platform line; after a transfer from X to Y, later alert stages count on Y; a private plasma centre without outreach has a budgeted cap of 0.
AC-26 (BR-26, edge 12) Given a 10,000-segment cap, then one warning goes at 8,000; at 10,000 budgeted SMS stop, centre coordinators are told, bot delivery continues and transactional SMS go as over-cap use, except DRV-07's claim SMS.
AC-27 (BR-27, edge 21) Given a cap reached in stage 2, when a 20% top-up is made with a reason, then stage 3 SMS go, stage 2 is not re-sent, a review Task opens and the top-up ends with the month; a second top-up that month needs approval.
AC-28 (BR-28) Given bot.max_input_retries changed from 3 to 5 and approved, then BOT-01 offers web registration after the fifth failure; a value outside the registered range is refused.
AC-29 (BR-29, edge 8) Given a transactional key without a gateway-approved SMS text, then readiness fails for the region naming the key; a key without a Cyrillic SMS text sends the Latin text to a person who chose Cyrillic.
AC-30 (BR-30, edges 20, 23) Given an approval, rollback, top-up or gateway decision, then the audit entry holds before and after values, actor, role, checker, time and reason; a lost connection submits nothing; a redefined key cancels its open change as "Definition changed".
```

## 14. Open questions

| # | Question | Recommended default | Owner |
|---|---|---|---|
| OQ-1 | Should one change machine cover CFG-02, CFG-03, CFG-05 and CFG-07, with protective entry? | Adopt CFG-03's `config_change` with the flags in 5.4 | Lead product manager (`02-lifecycles`) |
| OQ-2 | Should maker and checker apply to messaging? | Yes (BR-14), confirming PR-9 | Product, through ACC-07 |
| OQ-3 | What are the sender and text registration rules [03 U6]? | One platform sender before launch; centre senders after legal-entity registration; assume pre-approval everywhere | Legal, with the gateway contracts |
| OQ-4 | What should the seeded values in section 6 be? | As listed, reviewed after three months of SHD-08 and OPS-02 data | Product with the RBTC |
| OQ-5 | Who funds centre SMS? | The operator; OPS-02 reports cost per centre | Product and legal with the RBTC |
| OQ-6 | Should the all-classes ceiling be an SHD-08 rule? | Yes, as LCY-02 already assumes | Product, through SHD-08 |
| OQ-7 | Who owns the official-handle list? BOT-01 BR-1 says CFG-05; CNT-02 BR-20 and LOC-01 say CNT-02 | CNT-02; CFG-05 renders it (BR-19) | Lead product manager |
| OQ-8 | When is a broadcast's template version pinned (BR-2)? | At `broadcast.scheduled`, or at `broadcast.sending` for system stages | Product, through NTF-05 |
| OQ-9 | Should `compliance_officer` record reviews in CFG-05 (M51 is read-only)? | Not at MVP; revisit with PRA-05 (V1) | Product, through ACC-07 |
| OQ-10 | What Ramadan exception applies [03 U15]? | Quiet hours until 09:00; pledge digest at 20:30 | Product with the RBTC |

| Row | Behaviour that depends on it | Default assumed | Owner | How the PRD stays changeable |
|---|---|---|---|---|
| `OD-14` | Operators and processors (section 10) | "Platform operates accounts, requests, pledges, recognition; centres operate medical records, deferrals, results; Telegram, SMS gateways, maps and OneID/MyID are processors" | Legal | Section 10 table |
| `OD-04` | Budgeted SMS cap of private plasma centres (BR-25) | "Profile only; no request moderation, public need indicator, appeals or donor recruitment unless licensed for it" | Ministry / RBTC | Cap follows CTR-05 |
| CNF-33 | Class of deferral notices (BR-7) | As in [01 §5.2], [01 §5.3], [01 §5.4] | RBTC + legal | Read from CFG-02 |
| [03 U6] | Sender and text registration (BR-16, BR-20) | Pre-approval required; senders per legal entity | Legal | `gateway.requires_template_preapproval`; sender register |
| [03 U9] | Revised alphabet in SMS (BR-8) | 1995 spellings in GSM-7 texts | Product with LOC-01 | "Make SMS-safe" mapping |
| [03 U12], [03 U15] | Ramadan dates and contact preferences (BR-23, BR-24) | Estimated dates; OQ-10 | Not assigned (CFG-03); product for the exception | Dated exceptions on the CFG-03 period |
| PR-9 | Maker and checker (BR-14) | A second `platform_admin` approves | ACC-07 | Approval rule |
