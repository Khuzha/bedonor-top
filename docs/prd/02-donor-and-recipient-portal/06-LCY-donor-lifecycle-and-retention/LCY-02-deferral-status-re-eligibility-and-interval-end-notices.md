# LCY-02 — Deferral status, re-eligibility and interval-end notices

| Field | Value |
|---|---|
| Feature ID | LCY-02 |
| Portal | Donor and Recipient Portal |
| Area | Donor Lifecycle and Retention (LCY) |
| Priority | MVP |
| Status | Draft |
| Depends on | DEF-01, RUL-02, NTF-03 |
| Related | LCY-03 (V1, builds on it); DPR-02, LCY-01, ELG-01, APT-01, APT-02, APT-07, RSP-03, RSP-05, RSP-06, NTF-01, NTF-02, NTF-05, SHD-08, OUT-02, GAM-07, DNR-09, CFG-02, CFG-05, CNT-01, BOT-02, BOT-04; V1: OUT-04, ELG-05, NTF-04, DPR-09 |

## 1. Summary

LCY-02 tells a donor, within medical secrecy, whether and when they can donate again, and keeps Bedonor quiet while they cannot. "My donation status" shows the next date of each type the donor is willing to give and, behind step-up, a told deferral's category, end date and next step in the wording its confidentiality class allows ([01 §5.4], [00 §5.1]). During a centre deferral nothing budgeted reaches the donor; a reminder precedes the end of a dated class A or B deferral and "eligible again" follows it; after a waiting period the interval-end notice offers a pre-filled walk-in intent or booking within the contact budget (SHD-08). NHS Give Blood puts the next date on its home screen, DonorSearch and DonorUA keep interval calendars, and the Japanese Red Cross notifies the next eligible date; the American Red Cross kept promoting to a deferred donor. Deferral-end notices doubled return attempts, best a week before the end and non-emotive (gamification research §4.3).

## 2. Goals and non-goals

**Goals**
- G1: no budgeted message reaches a donor in a centre-deferral state (monthly delivery-log audit; target 0).
- G2: no bot, SMS or email body carries a reason, code or medical term (target 0).
- G3: 90-day attendance after a dated class A or B deferral ends is at least 1.5 times that of donors with reminders off.
- G4: at least 25% of interval-end notices lead to a plan or attendance within 14 days.
- G5: under 3% of recipients turn "reminders" off (NTF-02) within 7 days.

**Non-goals:** recording and ending deferrals, the notice at recording and class C contact Tasks (DEF-01, DNR-09); dates (RUL-02); `donor_status` and the home layout (DPR-02); self-deferrals (ELG-01); cancelling plans inside a deferral ([02 §6.3] invariant 7); matching, audiences, caps, template keys (RSP-01, NTF-05, SHD-08, NTF-03); regular-donor nudges (GAM-07); V1 journeys, recall and plasma return (LCY-03, OUT-04, ELG-05).

## 3. Users and roles

| Role | In this feature |
|---|---|
| `donor` | Own status, dates, told deferrals and messages ([00 §4.6 M08], M06, M07); identity level 0 suffices |
| `centre_physician` | No screen: DEF-01 decisions ([00 §4.6 M21]) and class C contact entries (DNR-09 BR-29) decide what the donor sees; issuing physicians see notice and first-view times in DNR-09 (BR-10 there) |
| `centre_registrar`, `centre_coordinator` | See status and hard dates only in DNR-09 ([00 §4.6 M15]); the registrar may create an intent (SCH-03); outreach never reaches deferred donors (BR-9) |
| `support_agent` | Delivery metadata only ([00 §4.6 M42]) |
| `platform_admin`, `compliance_officer` | Templates, timers, budgets in CFG-05 ([00 §4.6 M51]); health-text review; audit (M58) |
| `guest`, `requester` | Never see a donor's status ([02 §8.1.2] invariant 7) |

## 4. User stories

1. As a student sent home with a cold [00 P1], I want "not today", the date and the next step.
2. As a regular donor [00 P2], I want one message when my waiting period ends, my usual centre pre-filled, and silence meanwhile.
3. As a deferred mother managing her child's request [00 P4], I want request updates but no asks to donate.
4. As a donor on a shared phone, I want nothing medical readable in chat or SMS.
5. As a centre physician [00 P7], I want nothing automated to reach a donor before I have spoken to them.

## 5. How it works

### 5.1 Entry points

"My donation status" (S1) opens from DPR-02's status card; LCY-01's "See My donation status" (LCY-01 BR-10); LCY-02 messages (BOT-02, BOT-04 deep links, SMS links; inbox from V1, NTF-04); DEF-01's deferral notice; "Why?" on a planning refusal; the bot menu (handoff to the mini app).

### 5.2 Main flow

**A. Interval end**
1. At 00:00 the donor leaves `donor_status.waiting_period` for `eligible` or `prospective` as a willing type's soft date arrives [02 §8.2]; LCY-02 creates one notice (BR-14).
2. At `quiet_hours.end_time` it re-checks (BR-17) and sends it through NTF-01 with a suggested site, type and date (BR-16, BR-19, BR-22).
3. "Plan a visit" opens APT-07 or APT-02 pre-filled; one "Confirm" creates the plan (BR-23).

**B. Deferral**
1. DEF-01 records a deferral; budgeted messages stop at once, told or not (BR-9).
2. Once `deferral.donor_informed` is set, S1 shows the deferral after step-up (BR-3 to BR-7).
3. A told, dated class A or B deferral gets a reminder before its end (BR-12).
4. On entry into `eligible` or `prospective` at the end, "eligible again" goes (BR-11); a remaining waiting period leads to flow A.

### 5.3 Alternative flows

Undated, untold, class C, permanent, type-limited, self-declared and cancelled records: BR-3 to BR-15. Held plans and own changes: BR-14, BR-17. From V1, LCY-03 wording (BR-24) and proxies (BR-20).

### 5.4 States and transitions

LCY-02 owns no machine: it reads `donor_status` [02 §8.1] and `deferral` [02 §8.3] and adds screens, wording and messages only ([00 §5.5] RF-3).

| State or transition read | Meaning | Allowed transitions | Who/what triggers | LCY-02 side effects |
|---|---|---|---|---|
| `donor_status.waiting_period` | Intervals or caps hold every willing type | As [02 §8.1.1] | `system` | Dates (BR-2); on exit to `eligible` or `prospective`, interval-end notice [personal, B] (BR-14) |
| `donor_status.temporarily_deferred`, `.deferred_pending_review` | A dated or undated centre deferral blocks every willing type | As [02 §8.1.1] | `system` | BR-9; block (BR-3); reminder [health, B] if dated (BR-12); on exit to `eligible` or `prospective`, eligible again [health, B] (BR-11) |
| `donor_status.permanently_deferred`; `donor_status.self_deferred` | Always class C; advisory pause | As [02 §8.1.1] | `system` | BR-9 and BR-15; BR-13 |
| `deferral: active → ended`, `deferral: active → reinstated`, `deferral: active → cancelled`; flag `deferral.donor_informed` | End, early end, error; donor told | Terminal | `system`, `centre_physician`, `centre_lab`; DEF-01 sets the flag | BR-5, BR-11, BR-12, BR-15 |

### 5.5 Screens and key UI elements

- **S1 My donation status** (web, mini app): headline (section 11); a line per willing type (RSP-06; whole blood if none) with date and "Waiting period", the soft-date label or "See details"; "The centre physician decides on the day". After step-up, a block per told record (BR-3, BR-4) with "Other ways to help" (CNT-01) for classes A and B. Actions: "Plan a visit", "Message settings" (NTF-02). Error: "Status unavailable. Try again"; nothing yet: "You can make your first donation".
- **S2 Status card content** for DPR-02: "Next donation from DATE" or "You can donate"; in deferral states "Open your donation status" (OQ-1).
- **S3 Message landing:** an opaque deep link opens S1 after sign-in and step-up; another account sees only "This message is for another account".
- **S4 Refusal line** inside APT-02, APT-07 and RSP-03 (BR-8).

Channel matrix at MVP [00 §5.2]:

| Step | Web | Telegram bot | Telegram mini app | SMS | Desk |
|---|---|---|---|---|---|
| Entry: open S1 | Complete | Handoff → mini app; dates in chat from V1 (BOT-03) | Complete | Notify (links) | Assisted (DNR-09 dates) |
| Identification | One-time code or Login Widget, then step-up (ACC-05) | Linked chat (BOT-01 BR-5) | Launch data (BOT-04), then step-up | Verified number, outbound only | Document, QR card, or name and date of birth (DNR-01) |
| See dates | Complete | Partial: in the interval-end notice | Complete | Partial: in the interval-end SMS | Assisted |
| See deferral details | Complete after step-up | None | Complete after step-up | None | Assisted: physician explains; class C in person or by phone ([01 §8.3] N-02) |
| Reminder, eligible again, correction | Partial: on S1; inbox from V1 | Notify: neutral line, "Open" | Partial: as web | Notify: neutral line, link | None |
| Plan from the notice | Complete | Notify, then Handoff → mini app; in chat from V1 | Complete | Notify: date, link | Assisted (SCH-03 intent) |
| Contact the issuing centre | Complete | Handoff → mini app | Complete | None | Complete |
| Turn messages off | Complete (NTF-02) | Handoff → mini app | Complete | Partial: STOP | None |
| Recovery: stale message, failure | Complete ([02 R-4]) | Complete ("this is no longer possible", BOT-02) | Complete | Notify | Assisted |

## 6. Business rules

**Display**
- **BR-1 Read only.** LCY-02 changes no deferral, status input or plan; it reads `donor_status`, `deferral` and RUL-02 dates when it renders or sends ([02 R-10], [00 §4.7 SG-1]).
- **BR-2 Dates as the donor sees them.** Per willing type, the soft next-eligible date [02 §8.2] without untold records (BR-5), labelled "Based on what you told us; the centre checks on the day" under `donor_status.soft_dates`. Waiting periods read "Next donation from DATE", never a deferral word [00 §2.17]; every view says the centre physician decides on the day ([02 R-11]).
- **BR-3 Wording by class**, from the class stored on the record (CFG-02 BR-10; CNF-33): class A, category, end date and the personal reason text (CFG-02 BR-15); class B, "Not able to donate until DATE; your centre can explain", or "until your centre's decision" if undated; told class C, "Please contact your centre"; told permanent, "Not able to donate. Please contact your centre" [01 §6.1]. With several told records the latest end heads ([01 §5.1] R-DEF-01), a class C or permanent record shows alone, and a class B record beside class A ones reads "Another reason your centre can explain". Category: "Temporary" if dated, else "Until your centre's decision".
- **BR-4 Next step and contacts.** Class A by duration type [01 §5.1]: fixed, "You can plan a visit from DATE"; until normalised, "From DATE the centre checks again at your visit"; undated, "Your centre will tell you when you can donate again"; class B, the generic line. Each told record shows the issuing centre's name, primary phone (ONB-02 BR-8) and Telegram handle (ONB-02), or the Republican Blood Transfusion Center's (CTR-01) while it is `centre.suspended` or `centre.closed` (OQ-7); class A adds "Learn more" (CNT-01 BR-23).
- **BR-5 Untold records.** Until `deferral.donor_informed` is set [02 §8.3], a centre deferral is absent from S1, S2 and LCY-02 messages, which show the status computed without it and never mention its end or cancellation ([02 §8.1.2] invariant 5); BR-9 still applies, silently. Other status lines follow suit (APT-01 BR-19, RSP-02, RSP-03; proposed).
- **BR-6 Type-limited records** ([01 §5.1] R-DEF-02, for example TS-07) not driving the headline show "See details" on their types and stop asks for those types only, through RUL-02 dates.
- **BR-7 Health protection.** Deferral details and `health` content open only on web and the mini app after sign-in and step-up ([00 §2.13 Step-up confirmation]; [01 §5.4]), never cached offline; before step-up, deferral states read "Open your donation status". A failure shows "Status unavailable", never `eligible`; a class A text missing in the donor's language falls back to class B wording. The first opening of each told record is recorded for DNR-09 BR-10 (OQ-8).
- **BR-8 Refusal line.** When APT-02, APT-07 or RSP-03 refuse a date inside a centre deferral: told, dated class A or B, "You can plan from DATE" with "Why?"; told, undated, "Your centre will tell you when you can donate again"; class C, permanent or untold, only "Please contact your centre" with the issuing centre's contacts.

**Suppression**
- **BR-9 Nothing budgeted while deferred.** In `donor_status.temporarily_deferred`, `.deferred_pending_review` and `.permanently_deferred`, told or not, no budgeted message of any owner is delivered (request alerts, shortage appeals, recall, promotional; GAM-07's included), nor asks the contact budget exempts: saved or subscribed requests, family invitations to pledge, the own-group shortage opt-in, rare-donor call-ups (DEF-08, V1). Only BR-12's reminder is excepted; transactional messages and non-asking updates on the donor's own or invited requests continue.
- **BR-10 Mechanics.** Checked at every send and broadcast stage, not only at audience build; dropped, never queued; logged without reason or class. Neither the SHD-08 emergency override ([00 §4.7 SG-12]) nor emergency mode (CNT-05, V1) lifts it ([00 §5.1] MS-8); OUT-02 call lists show "Not available" (proposed). Self-deferrals suppress through ELG-01 BR-15.

**Messages**
- **BR-11 Eligible again** [health, B (recall)]: on entry into `eligible` or `prospective` directly from `temporarily_deferred` or `deferred_pending_review` (or `self_deferred`, BR-13) when every record ending in that step was told and of class A or B. Not after a cancellation (BR-15), the donor's own action, or an end recorded during an open attendance (`attendance.checked_in`, `.in_screening`, `.accepted`, `.in_collection`); never when a waiting period follows ([02 §8.1.2] invariant 6).
- **BR-12 Deferral-end reminder** [health, B (recall)]: the morning `donor_status.deferral_end_reminder_days` before the headline end of a told, dated class A or B deferral, if the donor is projected to become `eligible` or `prospective` that day and was told before that morning; never for class C, permanent, undated or self-declared records (ELG-01 BR-17). Lengthening the same code's end re-arms one reminder; supersession or reinstatement drops a pending one.
- **BR-13 Self-deferral endings** (ELG-01): basis "produced" counts as told class A for BR-11; basis "default" gets ELG-01's prompt instead (ELG-01 BR-17); `cleared_at_visit`, `superseded` and `withdrawn` (ELG-01 BR-16) send nothing.
- **BR-14 Interval-end notice** [personal, B (recall)]: on entry into `eligible` or `prospective` directly from `waiting_period`, with BR-22 and BR-23. Not after the donor's own change (willing types, availability, removing a self-deferral), a data correction or a merge; an RSP-06 "unavailable until" date postpones it to that morning. A date moved earlier (reversal, rejected duplicate self-report, or from V1 sex verification or a CFG-01 rule change) triggers it only if the new date has arrived ([02 §8.2] rule 7), never beside CFG-01's own message.
- **BR-15 Correction** [health, T] on `deferral: active → cancelled` of a told record: classes A and B, a neutral notice whose in-app text says an earlier note was entered in error, with the current status and "Plan a visit"; class C and permanent, only "Please contact your centre", the cancellation being the staff decision [01 §8.3] N-02 requires (OQ-3). Cancelled plans stay cancelled [02 §8.3]; no eligible again follows; untold cancellations send nothing.
- **BR-16 Content.** Non-emotive ([00 §5.6] WR-10), in the donor's language and SMS alphabet (LOC-01 BR-3), with BOT-01 BR-2's footer and deep-link variables only (CFG-05 BR-5); health bodies are NTF-03's fixed neutral notice with "Open" (CFG-05 BR-6). The interval-end notice holds types, dates, site and action by bot, only the date and a link by SMS (GSM-7 Latin unless Cyrillic was chosen, CFG-05 BR-8); under `regular_donor_status.expiring` [02 §12.3] it adds GAM-07's line "Your regular-donor status runs until E" and GAM-07 sends no nudge that day (GAM-07 BR-15). No message names a reason, code or result.

**Timing and delivery**
- **BR-17 Once and still true.** (a) One notice per donor and trigger key (record and end date; entry date; cancelled record), whatever the recomputations, retries or duplicates. (b) Status, `donor_informed`, open attendances, plans, preferences and account conditions are re-checked just before hand-over to NTF-01; a failure skips with a reason ([02 R-4]). (c) No budgeted LCY-02 message while a plan is dated on or after the announced date: `appointment.requested`, `.booked`, `.reminded`, `.confirmed`; `walk_in_intent.declared`, `.expected_today`; a dated `pledge.pledged` or `.confirmed` visit.
- **BR-18 Timing.** Date-driven messages leave at `quiet_hours.end_time` on their date, Ramadan exception included; eligible again after a daytime decision leaves at once outside quiet hours; the correction is never held; times are Asia/Tashkent ([01 §1.4] R-DATE-01).
- **BR-19 Budget.** The budgeted messages count in the recall class (`contact_budget.recall.*`) and in `contact_budget.all_classes.*` once SHD-08 adopts it (OQ-6). A capped notice waits for the first allowed morning, is re-checked and re-suggested; a reminder lapses at its end date; no digests or staff-list routing.
- **BR-20 Preferences and destinations.** Budgeted messages follow NTF-02's "reminders" purpose (OQ-2), channels and STOP; S1 shows everything regardless. Linked bot first, then SMS while `sms.budgeted_fallback.recall` is on, within the CFG-05 segment limits; the correction always falls back. Only `phone_verification.verified` numbers and `telegram_link.linked` chats ([00 §5.1] MS-5), numbers abroad only on `channel.sms_international_allowlist`; SMS on the platform line (CFG-05 BR-25). From V1 a `family_proxy` gets only the interval-end notice (OQ-5).
- **BR-21 Account conditions.** No budgeted message under `donor_status.contact_restricted` or to `account.suspended`, `account.banned` or `account.pending_deletion`, and no correction to suspended or banned accounts (their own-data screens show it); nothing to `account.deleted`, `account.deceased` (V1) or `account.merged`, the survivor being evaluated afresh without replay ([02 §10.1.2] invariant 6, [02 §15.2]); `account.locked` receives messages that open after unlock.

**Planning**
- **BR-22 Suggestion**, computed at send among `site.active` sites of `centre.active` centres receiving donors for the type (ONB-03, ONB-05): the first favourite (APT-01 BR-24), else the last donation's site, else the nearest to the current, then home location (RSP-06, SHD-02). Type: the possible willing type given most recently, else the first. Date: the first day on or after both today and the eligible date when the site receives donors (ONB-05, CFG-03 calendar). No qualifying site, or planning off for the region (CFG-06): "Find a venue" (APT-01).
- **BR-23 Plan a visit** opens in the mini app (in chat from V1, BOT-03) the flow the walk-in policy gives (APT-01 BR-18): APT-07 "I plan to come" or APT-02 "Book a time", pre-filled, or hours and "Directions" for walk-in only. One "Confirm" creates the plan under its owner's rules ([02 §6.3] invariant 1); "Another centre or date" opens it empty; the plan reference is stored on the notice.

**Coordination**
- **BR-24 One message per entry.** LCY-02 alone sends these messages. From V1, LCY-03 may word BR-14 for first-time and lapsed donors but adds none, OUT-04 skips donors who got BR-11 or BR-14 for the entry, and a same-morning ELG-05 plasma-return reminder replaces BR-14 (proposed to those owners).

**Configurable parameters.** Timers are CFG-05 registered settings (CFG-05 BR-28). MVP assumes seeded data: the RUL-01 seed of [01 §3] until CFG-01 (V1); CFG-02's catalogue with the classes of [01 §5.2], [01 §5.3], [01 §6]; CFG-05's budgets and quiet hours; CNT-01 articles for class A codes (none: no "Learn more").

| Parameter | Default | Who can change |
|---|---|---|
| `donor_status.deferral_end_reminder_days` | As [02 §16.6] (OI-08) | `platform_admin`, CFG-05 maker and checker |
| `quiet_hours.*` with the Ramadan exception; `contact_budget.recall.*`; `contact_budget.all_classes.*` (proposed to SHD-08); `sms.budgeted_fallback.recall`; `sms.max_segments.*`; `channel.sms_international_allowlist` | As CFG-05 | Same |
| In-app texts of the four templates (keys from NTF-03) | uz-Latn, uz-Cyrl, ru with RBTC sign-off | Same, with CFG-05 BR-7 reviews |
| Read only: `interval.*`, `cap.*` [01 §3.3, §3.4]; deferral durations and classes | RUL-01, RUL-03 | CFG-01 (V1), CFG-02 |

## 7. Data

Status, dates and deferral blocks are derived at render (BR-2 to BR-4); LCY-02 stores:

| Field | Type | Required | Validation / allowed values | Notes (PII, visible to whom) |
|---|---|---|---|---|
| Notice | ID; donor account; type `deferral_end_reminder`, `eligible_again`, `interval_end`, `correction`; trigger key | Yes | Trigger key unique (BR-17) | Personal; health for three types |
| Timing | Due date; scheduled, sent, delivered times | Yes | Asia/Tashkent | Shown in DNR-09 |
| Delivery | Template key and version, class, budget class, channels tried, NTF-01 reference | When sent | — | Support, without content |
| Outcome | `scheduled`, `held_quiet_hours`, `held_budget`, `sent`, `skipped` with reason `status_changed`, `untold_record`, `plan_exists`, `own_action`, `attendance_open`, `preference_off`, `account_condition`, `unreachable`, `lapsed`, `replaced` | Yes | Internal only | Not a machine |
| Response | Opened time; suggestion (site, type, date, action); plan reference | No | Plans owned by APT-02, APT-07 | Section 12 |
| First view | First opening of a told record | No | Set once | Health metadata; DNR-09 |
| Suppression entry | Message or stage, purpose, donor, time | Per drop | — | Audit only |

Reference data: deferral catalogue (RUL-03, CFG-02); CNT-01 code map; NTF-03 templates; ONB-02 contacts; CTR-01; ONB-03 and ONB-05 sites, walk-in policy, hours; CFG-03 calendar; RSP-06 types, availability, locations; APT-01 favourites.

## 8. Edge cases and error handling

| # | Scenario | Expected behaviour / business handling |
|---|---|---|
| 1 | Recomputation twice; duplicate events; retries | One notice per trigger key (BR-17) |
| 2 | Deferral ends inside a waiting period | No eligible again; interval-end notice on the soft date (BR-11, BR-14) |
| 3 | Untold record: laboratory-driven class B awaiting the physician, an imported record (DNR-07), class C before contact | Invisible; asks stop silently; plans get "Please contact your centre"; no message (BR-5, BR-8); an untold class C keeps the status off `eligible` while DEF-01's Task runs on `result.positive_contact_task_due_working_days` [02 §8.3.3] |
| 4 | Told records of several classes; several ending together, one class C | Strictest wording; no eligible again (BR-3, BR-11) |
| 5 | End lengthened after the reminder; deferral shorter than the lead or told inside it; superseded; reinstated during a visit | New reminder; none; dropped; no eligible again (BR-11, BR-12) |
| 6 | Check-in, deferral or plan before sending; "unavailable until"; own change; date moved earlier | Skipped; postponed; none; once if the date has arrived (BR-14, BR-17) |
| 7 | Told class A or B cancelled; told class C or permanent cancelled; untold cancelled | Correction; "Please contact your centre"; nothing (BR-15) |
| 8 | Recall cap or all-classes ceiling reached | Held and re-checked; reminder lapses (BR-19) |
| 9 | Reminders off; STOP; no reachable channel; number abroad not allow-listed; `phone_verification.dormant` or `.marked_foreign`; `telegram_link.broken` | Nothing sent; S1 complete (BR-20; [02 §10.2.4] invariant 1) |
| 10 | Suspended, banned, pending deletion, deleted, deceased, merged or locked account | BR-21 |
| 11 | Link under another account; opened after the status changed; status or text unavailable | S3 refusal; current status, stale actions refused ([02 R-4]); BR-7 fallbacks |
| 12 | Issuing centre suspended or closed; suggested site closed or on a holiday; no site; planning off | RBTC contacts, never suggested; next open day; "Find a venue" (BR-4, BR-22) |
| 13 | Health-data consent withdrawn (PRV-01) | Suppression continues; no health message; own view stays (OQ-4) |
| 14 | Deferral only on paper where Bedonor is not the record system (`OD-13`); recorded offline (SCH-07, V1) | S1 shows what the platform holds; offline records act after sync ([02 R-8]); the physician decides ([02 R-11]) |
| 15 | Deferred donor is a requester or invitee; emergency mode (V1) or SHD-08 override | Request updates continue; asks stay suppressed (BR-9, BR-10) |
| 16 | Look-alike bot or SMS imitating "eligible again", asking for transport money | Footer and official handle; deep links only (BR-16); SAF-01 warning; SAF-02 report |
| 17 | Catalogue changes a code's class; plan taps from bot and web at once | Stored class applies (CFG-02 BR-10); one open intent per date ([02 §6.3] invariant 1) |
| 18 | Donor abroad; Ramadan; `donor_status.age_limit_reached`; under 18 | Asia/Tashkent; Ramadan quiet hours, no fasting advice ([03 §13]); nothing from LCY-02; no donor status ([02 §8.1.2] invariant 9) |
| 19 | One-day TS-02 deferral at screening | No reminder; eligible again next morning if no waiting period runs (BR-11, BR-12) |

**Offline and low-literacy** [00 §5.2]
- **OL-1 No connection:** S1 caches nothing (BR-7); the QR card works offline (DPR-03) and the desk reads dates in DNR-09; from V1 the deferred-attendance document (DNR-06) carries the date.
- **OL-2 No smartphone:** the interval-end SMS reads on any phone and walk-ins need no plan; deferral details come at the desk or by phone.
- **OL-3 Shared phone:** bodies carry nothing medical; details need step-up and the PIN lock (ACC-05); the notice reveals only that the person donates [03 U5].
- **OL-4 Low literacy:** one action per message, icons with words, plain class A texts (CFG-02 BR-15); plain language from V1 (PUB-06), voice from V2 (NTF-07).
- **OL-5 Language and script:** uz-Latn, uz-Cyrl, ru at MVP; Karakalpak and donor English from V1 (LOC-04); SMS in GSM-7 Latin unless Cyrillic was chosen.
- **OL-6 Data cost:** S1 is text only; reduced-data mode from V1 (PUB-06).

## 9. Notifications and integrations

| Message | Trigger | Recipient | Class | T or B (budget class) | Channels | Notes |
|---|---|---|---|---|---|---|
| Deferral-end reminder | BR-12 | Donor | `health` | B (recall) | Bot or SMS neutral notice, "Open"; content on S1, inbox from V1 | Once per record and end date |
| Eligible again | BR-11, BR-13 | Donor | `health` | B (recall) | As above | Morning of the date, or at once after a daytime decision |
| Interval-end notice | BR-14 | Donor; proxy from V1 | `personal` | B (recall) | Bot with "Plan a visit" (BOT-02); SMS date and link | Morning of the first eligible date |
| Correction | BR-15 | Donor | `health` | T | Neutral notice, "Open"; content on S1 | At once |

Nothing goes to third parties ([00 §5.1] MS-3). The notice at recording (DEF-01), plan and pledge cancellations (APT-03, SCH-04, RSP-03), ELG-01's prompt and the age-limit thanks (DPR-02) are their owners'.

**Calls:** NTF-01, NTF-02, NTF-03, SHD-08, BOT-02, BOT-04, APT-02, APT-07; reads DEF-01, RUL-02, RUL-03, DPR-02, RSP-06, ONB-02, ONB-03, ONB-05, CTR-01, CFG-03, GAM-07, APT-01, CNT-01. **Called by:** DPR-02, LCY-01 (S1, S2); APT-01, APT-02, APT-07, RSP-02, RSP-03 (BR-5, BR-8); RSP-05, NTF-05, OUT-01, OUT-02 (BR-9, BR-10); DNR-09; GAM-07 (BR-2, BR-16); from V1 LCY-03, OUT-04, ELG-05 (BR-24), ANA-02.

## 10. Permissions and privacy

- **Rights:** donors see only their own status ([00 §4.6 M08]); staff see deferrals in DNR-09, never here ([00 §4.6 M15], M21); nobody sends or edits an LCY-02 message on a donor's behalf ([00 §4.7 SG-9]).
- **Data classes:** deferral details, health-message content and first-view times are special data under Personal Data Law ZRU-547 (2019) Art. 25 and medical secrecy under Health Law 265-I Art. 45; dates and the interval-end notice are ordinary personal data.
- **Legal basis and operator** ([00 §5.4] LC-8), (unverified) until `OD-09` and `OD-14` are settled:

| Data flow | Legal basis | Operator (`OD-14` default) |
|---|---|---|
| Told deferral on S1; health messages; first views to issuing physicians | Health-data consent at the centre (PRV-01, form per `OD-09`); the donor's right of access (ZRU-547 Art. 31); wording per [01 §5.4] (CNF-33) | Issuing centre; platform as processor |
| Suppression during a deferral | The same consent, for the donor's safety; the state only, never the reason | Issuing centre; platform as processor |
| Dates, interval-end notice, planning | Ordinary-data consent and the "reminders" choice (PRV-01, NTF-02) | Platform operator |
| Bot and SMS delivery | No health content in bodies (BR-16) | Telegram and SMS gateways as processors |

- **Retention:** notice records follow the NTF-01 delivery log, leave with the account (ACC-06), PRV-04 periods from V1; analytics use anonymised aggregates only.
- **Audit (PRV-03):** notices created, held, sent or skipped with the reason; suppressed sends; step-ups and first views on S1.

## 11. Localization and regional notes

- Locales as OL-5; Uzbek Latin accepts the 2026 alphabet and legacy spellings (LOC-01, [03 U9]); Cyrillic comes through LOC-02.
- Working wordings, final through LOC-03 and CFG-04: "You can donate again" (Yana qon topshirishingiz mumkin / Вы снова можете сдать кровь); "Please contact your centre" (Iltimos, markazingizga murojaat qiling / Пожалуйста, свяжитесь с вашим центром). "chetlatish" and "отвод" mean deferral only; a waiting period is "kutish davri" / "период ожидания между донациями" [00 §2.5].
- Dates DD.MM.YYYY and 24-hour Asia/Tashkent times ([00 §5.6] WR-7, [03 §9]); the given name in messages [03 §8]; holidays from CFG-03 [03 §10]; estimated Ramadan dates [03 U12] only move quiet hours.
- Some donors prefer contact through family or female staff and phones are shared ([03 U15], [03 U5]), so health content never travels in message bodies.

## 12. Analytics and success metrics

Events, never with a reason, code or class: `lcy_status_viewed`; `lcy_notice_created`, `lcy_notice_sent`, `lcy_notice_skipped` (type, reason); `lcy_notice_opened`; `lcy_plan_from_notice` (type, days after the eligible date); `lcy_refusal_shown`; `lcy_send_suppressed` (purpose).

KPIs: G1 to G5; median days from the first eligible date to the next attendance; skip reasons; delivery rates (OPS-02); "Status unavailable" under 0.5% of S1 views.

## 13. Acceptance criteria

1. (BR-1, BR-2) Given `donor_status.soft_dates`, when S1 opens, then the soft date shows with its label and the physician line, no deferral word appears and no status input or plan changes.
2. (BR-3, edge 4) Given told TD-04a and TD-20, when S1 opens after step-up, then TD-04a's reason and date, "Another reason your centre can explain" and the later end show; a told class C record added leaves only "Please contact your centre".
3. (BR-3, BR-5, edge 3) Given a permanent deferral with its contact Task open, or an untold class C deferral past the soft date, then S1 omits it and no message goes; once told, S1 shows "Not able to donate. Please contact your centre".
4. (BR-4, BR-8, edge 12) Given told TS-01, then S1 shows "From DATE the centre checks again at your visit" with the issuing centre's contacts, or the RBTC's for a `centre.closed` issuer; booking inside it shows "You can plan from DATE", inside an untold record only "Please contact your centre".
5. (BR-6) Given told TS-07 and willing types whole blood and platelets, then the headline stays `eligible`, platelets show "See details" and no platelet alert arrives.
6. (BR-7, edge 11) Given a deferral state, then before step-up S1 shows only "Open your donation status"; after step-up the first view is recorded once; a failure shows "Status unavailable" without actions; a missing class A text gives class B wording; another account's link shows only "This message is for another account"; a stale action is refused with the current status.
7. (BR-9, BR-10, edge 15) Given a centre deferral, told or not, when a later stage of an earlier audience, an own-group appeal, a GAM-07 note or an emergency broadcast targets the donor, then nothing is delivered or queued and each drop is logged, while own-request updates arrive.
8. (BR-11, edges 2, 4, 5) Given a told class B deferral ending inside a waiting period, class A and C records ending together, or a reinstatement during `attendance.in_screening`, then no eligible again goes.
9. (BR-11, BR-18) Given a pending-review deferral ended outside a visit at 14:00, then eligible again goes at once; at 23:00, at `quiet_hours.end_time`.
10. (BR-12, edge 5) Given a told class A deferral ending 20.11.2026, then one reminder goes `donor_status.deferral_end_reminder_days` before; a lengthening yields one for the new end; records told inside the lead, class C, undated or self-declared get none.
11. (BR-13) Given a "produced" self-declared record ending as the donor becomes eligible, then eligible again goes; "default" gets only ELG-01's prompt; a withdrawn record, nothing.
12. (BR-14, edge 6) Given an entry caused by changing willing types, then no notice; "unavailable until 01.12.2026" yields one that morning; a reversal whose new date has passed yields one next morning.
13. (BR-15, edge 7) Given a told class B record cancelled in error, then one correction goes, no eligible again, and cancelled plans stay cancelled; a told class C cancellation sends only "Please contact your centre"; an untold one, nothing.
14. (BR-16, edge 16) Given `regular_donor_status.expiring`, then the interval-end notice carries GAM-07's line and GAM-07 sends no nudge that day; its SMS holds only the date and a deep link in GSM-7 Latin; every bot message ends with the footer; no body names a reason or code.
15. (BR-17, edges 1, 6) Given two recomputations and a retry, then one notice and one delivery exist; a check-in, or an intent on or after the announced date, before sending skips it.
16. (BR-18, BR-19, edges 8, 18) Given a notice due in Ramadan, then it leaves at the Ramadan `quiet_hours.end_time`, in Asia/Tashkent time even for a donor abroad; with the recall cap exhausted, on the first allowed morning with a fresh suggestion; a held reminder lapses at the deferral's end.
17. (BR-20, BR-21, edges 9, 10) Given "reminders" off, a `phone_verification.dormant` binding or `account.suspended`, then no LCY-02 message goes and S1 or the own-data screen shows the content; `account.locked` gets the neutral notice.
18. (BR-22, BR-23, edges 12, 17) Given a favourite intent-plus-walk-in site closed on the eligible date, then the notice offers its next open day and "Plan a visit" opens APT-07 pre-filled; simultaneous taps create one intent, stored on the notice; no site gives "Find a venue"; a closed issuing centre is never suggested.
19. (BR-24) Given LCY-03 (V1) and an OUT-04 recall for the same entry, then one message goes, in LCY-03's wording.
20. (Edges 13, 14, 17, 19) Given withdrawn health-data consent, then suppression continues and no health message goes; an offline deferral acts after sync; a class change leaves stored classes; a TS-02 deferral gets eligible again next morning and no reminder; `donor_status.age_limit_reached` gets no LCY-02 message.

## 14. Open questions

| Row | Behaviour that depends on it | Default assumed | Owner | How the PRD stays changeable |
|---|---|---|---|---|
| CNF-33 | Class of every code: wording and messages | As in [01 §5.2], [01 §5.3], [01 §5.4] | RBTC + legal | Class read per record; CFG-02 |
| `OD-09` | Consent behind S1 and health messages | Tiered consent: ordinary data before the first visit, written or e-signed health-data consent at the desk or via OneID | Legal / State Personalization Center | Reads PRV-01 consent state |
| `OD-13` | Whether a centre's deferrals reach the platform | Record system for stations without a BECS and for hospital blood departments; engagement layer elsewhere | RBTC with each centre | Nothing to configure |
| `OD-14` | Operators (section 10) | Platform operates accounts, requests, pledges, recognition; centres operate medical records, deferrals, results; Telegram, SMS gateways, maps and OneID/MyID are processors | Legal | Section 10 table |
| CNF-39 | Cancelling a permanent deferral (BR-15) | Physician with written reason and second approval | RBTC | DEF-01 |
| OI-08 | Reminder lead | [02 §16.6] | DPR-02, LCY-02, DEF-01, ELG-01, ACC-03 | Parameter |

1. **OQ-1** Home card neutral in deferral states until step-up? Recommended: yes. Owner: product with DPR-02.
2. **OQ-2** Budgeted LCY-02 messages under NTF-02's "reminders" purpose? Recommended: yes. Owner: NTF-02.
3. **OQ-3** Only "Please contact your centre" after a told class C or permanent record is cancelled in error, the centre explaining? Recommended: yes ([02 §8.3], [01 §8.3] N-02). Owner: RBTC + legal (CNF-33, CNF-39).
4. **OQ-4** With health-data consent withdrawn, keep suppression and the donor's own view but send no health message? Recommended: yes. Owner: legal (`OD-09`) with PRV-01.
5. **OQ-5** From V1, only the interval-end notice for a proxy? Recommended: yes until DPR-09 decides. Owner: product.
6. **OQ-6** Recall class and all-classes ceiling for LCY-02's budgeted messages? Recommended: yes. Owner: SHD-08 (CFG-05 OQ-6).
7. **OQ-7** RBTC contacts for a suspended or closed issuing centre's deferrals? Recommended: yes, as DNR-09 edge 19 proposes. Owner: RBTC.
8. **OQ-8** Send, delivery and first-view times shown to issuing physicians without content? Settled: yes, by DNR-09 BR-10 (BR-7 here).
9. **OQ-9** A second interval-end notice when a preferred type becomes possible later? Recommended: no at MVP ([02 §8.1.2] invariant 6). Owner: product.
