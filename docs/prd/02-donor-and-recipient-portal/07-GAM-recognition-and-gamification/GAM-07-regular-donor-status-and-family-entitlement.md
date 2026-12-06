# GAM-07 — Regular donor status and family entitlement

| Field | Value |
|---|---|
| Feature ID | GAM-07 |
| Portal | Donor & Recipient Portal |
| Area | Recognition and Gamification |
| Priority | MVP |
| Status | Draft |
| Depends on | SHD-05, CFG-03 |
| Related | DPR-02, DPR-04, DNR-09, LCY-02, REQ-03, REQ-04, PUB-02, PUB-10, CNT-01, APT-02, APT-07, RSP-06, RUL-02, NTF-01, NTF-02, NTF-03, SHD-08, CFG-05, ELG-01, USR-01, USR-02, USR-06, ACC-06, GAM-01, GAM-02, GAM-06, DNR-08, GMA-08, BOT-02, BOT-04; V1: DNR-06, DPR-06, DPR-09, REQ-08, NTF-04, USR-09, BOT-03, LOC-04; V2: NTF-07 |

## 1. Summary

GAM-07 derives, shows and explains the regular-donor status [00 §2.1 Regular donor] of Presidential Resolution PP-348 (09.08.2022) item 4(в): a donor with at least `recognition.regular_donor.min_donations_count` counted free donations in the counting window `recognition.regular_donor.window` [01 §12.1] is a regular donor, and during inpatient treatment the donor and the close relatives of `recognition.regular_donor.relatives` receive blood free of charge [00 §2.9 Family entitlement]. From the verified donation ledger (SHD-05) it runs the `regular_donor_status` machine [02 §12.3], shows each donor which donations hold the status and its end date (written E below), sends a renewal nudge only when a donation on or before E is possible, and explains the entitlement to families on request pages and in the knowledge base as the long-term alternative to bringing replacement donors [03 §11]. It serves [00 P2] (never lose the status by accident), [00 P4] (free blood for a chronically transfused child) and [00 P3] (a family meeting the blood service for the first time). Hospitals honour the entitlement; how they verify it is for the Ministry of Health to decide (CNF-53); the dedicated proof arrives with DNR-06 (V1); Bedonor never promises what a hospital will do. Reference models: Magen David Adom's blood insurance for the donor, spouse and children, valid for a year and renewed by donating again (research national-services §2.4), and DonorSearch's calendar-year "Active donor" status (research donorsearch).

## 2. Goals and non-goals

**Goals**
- G-1 Correctness: state, E and counted records match [01 §12.1], [01 §12.4] and [02 §7.5] in 100% of a monthly audit sample of recomputations; no correction request (ACC-06) is caused by GAM-07 logic.
- G-2 Continuity: at least 40% of statuses that enter `regular_donor_status.expiring` while the donor is in time (BR-13) are renewed before E (proposed).
- G-3 Timeliness: 99% of date-driven transitions are recorded at 00:00 Asia/Tashkent and 99% of ledger-driven ones within 5 minutes of the ledger change (proposed).
- G-4 Privacy: zero cases of a donor's status reaching anyone but the donor, their proxy (V1) or authorised staff.
- G-5 Family reach: the teaser shows on every request page (REQ-04 BR-8) and every GAM-07 message links to the article.

**Non-goals** (owner in brackets): recording, verifying, correcting and reversing donations (DNR-04, GAM-01, DNR-08, GMA-08, SHD-05); next-eligible dates (RUL-02); interval-end and deferral notices (LCY-02); creating plans (APT-02, APT-07); the proof document and its issue (DPR-06, DNR-06; V1) and the verification page (PUB-10); how hospitals verify and grant the entitlement (Ministry of Health, CNF-53); money and benefits ([01 §13] R-BEN-01; DPR-06); tiers (GAM-02); Faxriy progress (GAM-06); conversion journeys (LCY-03, REQ-08; V1).

## 3. Users and roles

| Role | In GAM-07 |
|---|---|
| `donor` [00 P1, P2, P4] | Own status, lists, family section and messages; plans a visit; reports a problem ([00 §4.6 M09] own). No identity-level gate (BR-7). |
| `requester` [00 P3, P4], `guest`, invitee (not a role) | Teaser and article (S3; M01, M09 read); a signed-in requester sees only their own line (BR-11), never anyone else's status (BR-10). |
| `family_proxy` (V1) | The dependant's status and messages (DPR-09; [02 §7.5] C-11). |
| `centre_registrar`, `centre_nurse`, `centre_physician`, `centre_lab`, `centre_moderator`, `centre_coordinator`, `centre_admin` [00 P6, P7, P8] | Read the status in DNR-09 for donors of a related centre ([00 §4.6 M15]; BR-19) and tell the donor their E; change inputs only through ledger actions ([00 §4.6 M20]) and never for their own records ([00 §4.7 SG-2]). `centre_inventory`: no access. |
| `support_agent` [00 P10] | Reads donor-visible values, reasons and the message log in USR-01 and USR-06 (M09, M42); resends one transactional message (BR-25); never edits a status. |
| `platform_admin` [00 P9] | Edits `recognition.regular_donor.*` in CFG-03 as maker or checker with the act (M50); timers and templates in CFG-05 (M51); teaser and article in CNT-01 (M55). |
| `compliance_officer` | Reads GAM-07 audit entries (M58). |
| `platform_moderator`; `hospital_dept_user`, `org_lead`, `regional_coordinator` (V1); `platform_analyst` (V1) | No GAM-07 screen; evidence decisions (GMA-08) change counts only through the ledger; nobody here sees a donor's status (BR-10); analysts see aggregates only ([00 §4.7 SG-11]). |
| `system` | Recomputes, moves states, raises and re-checks messages. |

## 4. User stories

1. As a regular donor [00 P2], I want to see until when my status runs and which donations hold it, so that I never lose it by accident.
2. As a regular donor, I want one timely reminder with a date on which I may really donate, and silence once I have planned a visit.
3. As a donor who cannot donate before my end date, I want one neutral note, not pressure.
4. As the mother of a transfused child [00 P4], I want to understand how regular donation by me or my husband can give my son free blood and what the hospital may ask for.
5. As a relative on a request page [00 P3], I want the entitlement explained without anyone's personal data.
6. As a donor whose status changed after a correction, I want to see what changed and how to report a mistake.
7. As a donor with a pending self-reported donation, I want to know when it will be decided and whether it would keep my status.
8. As a donor deferred by my centre, I want no message that asks me to donate and none that hints at the reason.
9. As a registrar [00 P6], I want to tell an elderly donor without a smartphone until when their family is covered.
10. As a support agent [00 P10], I want to see why a donor's status ended, without being able to change it.
11. As a platform administrator [00 P9], I want to apply the Ministry's decision on the counting rules and see beforehand how many donors it affects.

## 5. How it works

### 5.1 Entry points
- Donors: "Recognition › Regular donor" (Doimiy donor / Регулярный донор, working terms, Q-5) on the web and in the mini app (BOT-04); the DPR-02 home card (S2); deep links in GAM-07 messages and in LCY-02's interval-end notice (BOT-02); per-record chips in DPR-04; the bot status command from V1 (BOT-03).
- Families and guests: the teaser on request pages (REQ-04 BR-8) and in the requester dashboard (REQ-03); the article in PUB-02.
- Staff: the S4 chip and recognition section of DNR-09 after a lookup (DNR-01). Support: USR-01, USR-06. Platform administrators: CFG-03, CFG-05, CNT-01.

### 5.2 Main flow
1. A centre records a free whole-blood donation (DNR-04); SHD-05 creates a `donation.verified` record with collection date C.
2. GAM-07 recomputes (BR-4): the record passes BR-1, the count in the window reaches the minimum, and E is set (BR-2).
3. `regular_donor_status: not_regular → regular` (or on to `expiring`, BR-4); a period opens (BR-22); `includes_replacement` is set or cleared (BR-5).
4. At the recording site's close-out (RPT-05), or at 23:59 at the latest, GAM-07 re-checks and sends the full entry notice (BR-12): E, the covered relatives, the hospital line, "Open" and the article link.
5. The donor opens S1: the chip "Regular", "Regular donor until E", the counted donations with their "counts until" dates and confirmations, other donations with reasons (BR-8), the family and proof sections.
6. Later counted donations extend E silently while the state is `regular`; S1 and S2 update.
7. At 00:00 on E minus `regular_donor_status.renewal_notice_days`, `regular → expiring`. At `quiet_hours.end_time` GAM-07 applies BR-15 and BR-13 and sends the renewal nudge (E, next possible date, site, type, "Plan a visit") or the neutral note (BR-14).
8. "Plan a visit" opens LCY-02 BR-23's flow; one "Confirm" creates a walk-in intent (APT-07) or a booking (APT-02); the plan suppresses further reminders (BR-15).
9. The donor donates on or before E; E moves beyond the notice period; `expiring → regular`; the short entry notice "Your regular-donor status now runs until E" goes (BR-12).
10. Without a plan or donation, the second nudge goes at E minus `regular_donor_status.second_nudge_days` if the donor is still in time; at 00:00 after E, `expiring → lapsed` and the lapse notice goes (BR-16).
11. A relative opens a replacement request (REQ-04), reads the teaser and opens the article (S3): who qualifies, what PP-348 item 4(в) gives, who is covered, that the hospital decides and that treatment never waits for donors (BR-9).

### 5.3 Alternative flows
- **A1 Late verification or claim** (DNR-08, GMA-08, DNR-07): counts by collection date ([02 §7.5] C-2); may start, extend or restore the status; entry notice at once (BR-12).
- **A2 Correction:** recomputed at once; E moves, or the status ends (`→ lapsed` with BR-16's correction wording, or `→ not_regular` silently) or starts; S1 shows the change line except under BR-21.
- **A3 Not in time:** one neutral note; S1 shows the next possible date (BR-13, BR-14).
- **A4 Plan dropped before E:** suppression ends; the second nudge may follow (BR-15).
- **A5 Deferred, self-deferred or at the age limit:** budgeted messages dropped; S1 current (BR-15).
- **A6 Rule change:** preview for the checker (BR-27); recomputation from the effective date, past dates included; one rule-change notice (BR-6, BR-24).
- **A7 Account conditions:** suspension, ban, pending deletion, death report and merge follow BR-18.
- **A8 Desk and desk-only persons:** the registrar finds the person (DNR-01), reads S4 and tells them their E, also when they have no account (BR-7); wrong records are fixed only through M20 ledger actions.
- **A9 Support:** the agent reads donor-visible values and reasons, routes a record problem to the recording centre or the verification queue and may resend one transactional message (BR-25).
- **A10 Proxy (V1):** a `family_proxy` sees the dependant's S1 and receives its messages, naming the dependant by given name (DPR-09).
- **A11 Calendar year:** if CNF-53 confirms it, BR-3 replaces BR-2 and BR-13 checks every donation still needed in the year.

### 5.4 States and transitions

GAM-07 owns `regular_donor_status` [02 §12.3] and uses its states and transitions unchanged ([00 §5.5] RF-3). Every person enters it in `not_regular`. The state is visible to the person, to centre staff (DNR-09) and to platform roles; from V1 PUB-10 shows a proof's validity.

| State | Meaning | Allowed transitions | Who/what triggers | Side effects |
|---|---|---|---|---|
| `regular_donor_status.not_regular` ("Not regular") | Fewer counted donations in the window than the minimum, and never regular before (or the only period was removed by a correction) | → `regular`: the count reaches the minimum | `system` | S2 progress (BR-26); no message |
| `regular_donor_status.regular` ("Regular") | The count meets the minimum and E lies beyond the renewal-notice period | → `expiring`: E comes within `regular_donor_status.renewal_notice_days`. → `lapsed`: a reversal drops the count below the minimum. → `not_regular`: a correction shows the status never held | `system` | On entry: Notify donor with the entitlement explainer [personal, T] (BR-12); flag `includes_replacement` (BR-5); from V1 a proof on request stating E (DPR-06, DNR-06) |
| `regular_donor_status.expiring` ("Expiring") | Still regular; E is inside the renewal-notice period | → `regular`: a new counted donation moves E beyond the period. → `lapsed`: E passes, or a reversal drops the count | `system` | Notify donor: renewal nudge with the next possible date and one-tap planning, or one neutral note when no date before E is possible; second nudge [personal, B (recall)] (BR-13, BR-14) |
| `regular_donor_status.lapsed` ("Lapsed") | Was regular; fewer than the minimum remain in the window; no blame | → `regular`: the count reaches the minimum again | `system` | Notify donor that the status ended and how to regain it [personal, B (recall)] (BR-16); from V1 PUB-10 shows a proof as "ended" |

**Causes the trigger cells do not name** (interim until Q-2 is settled): a rule-profile change or an upward correction (a record made countable) uses the existing transitions (`not_regular → regular`, `lapsed → regular`, `expiring → regular`, `regular → lapsed`, `expiring → lapsed`) as derived recomputation ([02 R-10]; [02 §7.5] C-7). A correction that removes every period moves `regular → not_regular` as the lifecycle allows; from `expiring` it moves `expiring → lapsed`, and in `lapsed` the state stays; in these two interim cases S1 says "No regular-donor period remains after a change to your donation records" and, as for `not_regular`, no message goes.

### 5.5 Screens and key UI elements

- **S1 Regular donor** (web and mini app).
  - Header by state: `regular`: chip, "Regular donor until E", "since DATE"; `expiring`: the same with "N days left" (today and E included; "Last day today" on E) and one of: the next possible date with site, type and "Plan a visit"; "Your planned visit on DATE keeps your status"; "Your next possible donation date is after E"; `lapsed`: "Ended on DATE"; every state: "N of M counted donations in the last 12 months", worded from `recognition.regular_donor.window`, and in `not_regular` and `lapsed` the BR-26 hint.
  - "Counted donations": date, type, centre or session, "counts until DATE", "Confirmation" (DPR-04).
  - "Other donations in this period": each with one reason (BR-8).
  - "What it gives your family": the relatives of `recognition.regular_donor.relatives`; "Ask the hospital how it confirms the entitlement"; "Treatment never waits for this status"; "Read more" (S3); the BR-5 line when flagged.
  - "Proof for a hospital": at MVP "This screen is not a document, and Bedonor does not issue a status document yet. Anyone can check your donation confirmations on the verification page" with the DPR-04 links (PUB-10); from V1 "Get a proof" (DPR-06).
  - "Rules": the current rule in plain words and any scheduled change as "From DATE: …" (CFG-03 BR-10).
  - Actions: "Add a donation" (GAM-01), "Report a problem" (BR-25).
  - Empty: "Your first counted donation starts the count." Lag: "Updating since TIME" over the last good values. Error: "We could not load your status. Your records are safe. Try again." Change: "Updated on DATE after a change to your donation records" while the last transition or period change was caused by a correction (never under BR-21). Suspended or banned holder: read-only, no "Plan a visit".
- **S2 Home card** (placed by DPR-02): `not_regular` shows "N of M" once a counted donation exists, else a one-line link to the article; `regular` "Regular donor until E"; `expiring` "N days left" with "Plan a visit" or the planned date; `lapsed` "Regular-donor status ended on DATE" with "How to regain it".
- **S3 Teaser and article** (CNT-01 content, BR-9): the teaser block `regular-donor-teaser` (proposed key) on every request page (REQ-04 BR-8) and in REQ-03; the article `regular-donor-and-family-entitlement` (proposed slug) in the PUB-02 category `rights-and-recognition`.
- **S4 Staff chip and section** (DNR-09 BR-16, BR-20): "Regular donor until DATE" in `regular` and `expiring`, and the BR-19 fields.

Channel matrix ([00 §5.2]):

| Step | Web | Telegram bot | Telegram mini app | SMS | Desk |
|---|---|---|---|---|---|
| Entry: S1, S2, deep links | Complete | Handoff → mini app; Complete from V1 (BOT-03) | Complete | Notify (link) | Assisted (S4, DNR-09) |
| Identification | Complete (ACC-01, ACC-02) | Complete (linked chat, BOT-01) | Complete (launch data, BOT-04) | None | Assisted (document, QR card, or name and date of birth; DNR-01) |
| See status and lists | Complete | Handoff → mini app; Complete from V1 (BOT-03) | Complete | None | Assisted (staff tell state and E) |
| Read the teaser and article | Complete (REQ-04, PUB-02) | Handoff → mini app or web | Complete | None | Assisted (staff explain) |
| Receive messages | Partial: inbox from V1 (NTF-04) | Complete (buttons, BOT-02) | Partial: inbox from V1 | Notify (date and link) | None |
| Renew: plan a visit | Complete (APT-07, APT-02) | Handoff → mini app (LCY-02 BR-23); Complete from V1 (BOT-03) | Complete | None | Assisted (staff-created intent or booking, SCH-03) |
| Show to a hospital | Partial: S1 is information; DPR-04 confirmations checkable on PUB-10; Complete from V1 (DPR-06 proof) | None | Partial, as web | None | None; Assisted from V1 (DNR-06) |
| Recovery: values wrong or stale | Complete ("Report a problem", ACC-06; "Updating since") | Handoff → mini app | Complete | None | Assisted (M20 ledger fix; support by phone, USR-06) |

## 6. Business rules

**Derivation**
- **BR-1 Admission.** A ledger record counts only when [02 §7.5] and [01 §12.4] admit it: `donation.verified`; a full donation (not flagged `under_collected`); allogeneic (not flagged `autologous`); a type in `recognition.regular_donor.types`; free, or paid only while `recognition.regular_donor.counts_paid` is true; flagged `replacement` only while `recognition.regular_donor.counts_replacement` is true (`OD-02` default: true); not flagged `excluded_from_counts` (donor-facing views: BR-21). It counts at any facility, connected or not, whatever the facility's CTR-05 recognition setting, and abroad (CNF-54 default). Records flagged `bulk_claim` count at once, because the status is never public ([02 §7.5] C-6). Each counted record adds one, unweighted; a multicomponent or double red-cell procedure is one record (C-3). Test results and unit fate change nothing except under C-4.
- **BR-2 Rolling window and end date.** A record collected on C (the Asia/Tashkent date, never the verification date; C-2) "counts until" the day before C plus 12 months under [01 §1.4] R-DATE-03, so a 29 February record counts until 28 February. The status holds on day T when at least M records count on T, M being `recognition.regular_donor.min_donations_count` in force on T. E is the "counts until" date of the M-th most recent counted record, with M in force today; the status ends at 00:00 on the day after E [02 §12.3].
- **BR-3 Calendar year.** If the Ministry of Health confirms a calendar year (CNF-53; [00 §6.1] UV-2) and CFG-03 sets `recognition.regular_donor.window` to `calendar_year` (CFG-03 BR-11), the status holds from the day the minimum is reached within a calendar year until 31 December of the following year; E is 31 December of the year after the last year in which the minimum was reached (proposed, Q-1).
- **BR-4 States.** At each recomputation the target state is: `expiring` if the status holds today and today is on or after E minus `regular_donor_status.renewal_notice_days`; `regular` if it holds otherwise; `lapsed` if it does not hold and a period exists (BR-22); otherwise `not_regular`. The machine moves only along [02 §12.3] and the interim handling of section 5.4. GAM-07 recomputes at 00:00 Asia/Tashkent, which also applies a changed timer (BR-6), and at once on every ledger change, claim, merge (USR-02) and rule-version activation ([02 R-10]; [02 §7.5] C-7). One recomputation may pass through several transitions (for example `not_regular → regular → expiring`); each is audited and only the final result is messaged (BR-12, BR-23). No role can set a state or E.
- **BR-5 Replacement flag.** `includes_replacement` is set while fewer than M counted records lack the flag `replacement`. S1 then adds "Includes donations for a patient's replacement case, counted under a rule the Ministry of Health has yet to confirm" (`OD-02`).
- **BR-6 Rule changes.** A `recognition.regular_donor.*` version applies from 00:00 on its effective date; a legal version with a past date (CFG-03 BR-8) or a corrected version (CFG-03 BR-9) recomputes periods from that date. Donors whose state or E changes get one rule-change notice instead of entry, short or lapse notices (BR-24); nothing is sent about past days. A scheduled version shows on S1 and in the article as "From DATE: …" until it applies. A new `regular_donor_status.renewal_notice_days` applies from the next 00:00 to statuses entering the notice period, with the normal messages; statuses already `expiring` stay so until renewal or E.
- **BR-7 Nothing else counts.** Identity level (including `identity_level.under_review`), sanctions, reliability, regional rollout (CFG-06), tiers, badges and facility capability policies never change the status, and centres cannot tighten it (ACC-03 G-14; GAM-02 BR-19). GAM-07 derives a status for every person with counted records: each account with a donor profile, and each centre-only person record (DNR-01), whose status only staff see and which gets no messages. When the person registers and claims the records (DNR-01, DNR-07), the account is recomputed as for a ledger addition.

**Display**
- **BR-8 Lists.** For the current window S1 shows each counted record with its "counts until" date and confirmation link, and each other record with one reason: "Paid"; "Not a full donation"; "Autologous"; "Type not counted"; "Not counted under the current rule" (after an `OD-02` change); "Awaiting verification, expected by DATE" (`donation.verification_sla_working_days` [02 §7.2.3] after the evidence upload, on the CFG-03 calendar); "Add evidence so it can be verified" (`awaiting_evidence`); "Not accepted" (`donation.rejected`, with GAM-01's resubmission route). Withdrawn, reversed, archived and unclaimed records appear nowhere; an excluded record follows BR-21.
- **BR-9 Wording, teaser and article.** "Regular" and its Uzbek and Russian forms name only this status ([01 §12.3]; GMA-01 BR-20). Copy is non-emotive ([00 §5.6] WR-10), never suggests donating before the next eligible date ([02 §12.3.2] invariant 5) and never promises what a hospital will do (invariant 6); every number is a parameter token. The teaser (at most three sentences) and the article are CNT-01 content in the category `rights-and-recognition`, legally reviewed and free of personal data. Together they state: who qualifies; what PP-348 item 4(в) gives; who is covered, seen from the donor; that the hospital confirms the entitlement as the Ministry of Health sets (CNF-53); that treatment follows clinical need whatever the status; that donations for a patient count while `OD-02` stands; and how to become a regular donor.
- **BR-10 Never public.** State, counts, E, periods and the flag never reach public profiles, leaderboards, team pages, request cards, pledge lists, share cards, requesters, invitees, hosts, organisations, hospitals or centres outside DNR-09; DPR-08 has no toggle for it (Q-3). Staff and support never tell anyone but the donor a donor's status; families ask the donor.
- **BR-11 Own line.** A signed-in person in `regular` or `expiring` sees, about themselves only, "You are a regular donor until E. If the patient is one of your close relatives, ask the hospital about free blood." on S1, in REQ-04's requester layer (REQ-04 BR-11) and in the REQ-03 dashboard (proposed to REQ-03), never on a public, shared, printed or cached view.

**Messages**
- **BR-12 Entry notices** [personal, T]. (a) Full: on entry into `regular` (or through it to `expiring`) when the last told state (BR-23) is none, `not_regular` or `lapsed`: E (with "N days left" in `expiring`), the covered relatives, the hospital line, "Open" and the article link; from V1 "Get a proof". (b) Short, "Your regular-donor status now runs until E": when the last told state is `regular` or `expiring` and E has moved later through `expiring → regular`, an E extended within `expiring` (BR-14 (e)) or a return from `lapsed` before the lapse notice went. (c) A notice caused by a centre-recorded donation waits for the recording site's close-out (RPT-05) or 23:59, whichever is first, so that same-day corrections cancel it; other causes send at once; every notice is re-checked before sending. (d) None for a merge (BR-18), a rule change (BR-24), a held change (BR-21), or when state and E equal the last told values.
- **BR-13 In time.** On day T the donor is in time for E when BR-15 does not suppress and: (a) LCY-02 BR-22 suggests a site and type, restricted to types in `recognition.regular_donor.types` that the donor is willing and able to give ([02 §8.2] item 4; RSP-06; programme types only with a valid qualification from V1, DEF-06) and to sites that take free donations of that type (ONB-05); (b) a date D with T ≤ D ≤ E exists that is on or after the type's soft next-eligible date as the donor sees it (LCY-02 BR-2) and after any RSP-06 "unavailable until" date, and on which the site receives donors (ONB-05 hours, CFG-03 calendar); (c) RSP-06 availability is not off. The earliest such D is the next possible date. Where LCY-02 BR-22 finds no qualifying site or planning is off for the region (CFG-06), the site conditions are dropped and messages carry "Find a venue" (APT-01). Under BR-3, (b) must hold for each donation still needed in the current year, each date counted from the previous one at the RUL-02 interval.
- **BR-14 Renewal messages** [personal, B (recall)]. (a) On entry into `expiring` for an E: the renewal nudge when in time (E, next possible date, site, type, "Plan a visit" per LCY-02 BR-23), otherwise the neutral note "Your regular-donor status runs until E" with "Open" and no ask. (b) At 00:00 on E minus `regular_donor_status.second_nudge_days`: the second nudge, when in time and no neutral note went for that E. (c) At most one of each per account and E. (d) When the next possible date lies beyond the suggested site's planning horizon (`walk_in_intent.planning_horizon_days` [02 §16.4] or `appointment.booking_window_days`, ONB-05), the nudge says "You can plan this visit from DATE" and opens S1. (e) A counted donation that moves E later but still inside the notice period keeps `expiring`; the short notice goes (BR-12) and only the second nudge remains for the new E. (f) A correction that moves E earlier while `expiring` raises the first message for the new E.
- **BR-15 Suppression.** (a) No renewal nudge, second nudge or neutral note while the donor holds a plan dated on or before E: an appointment `requested`, `booked`, `reminded` or `confirmed`, a walk-in intent `declared` or `expected_today` [02 §6], or a dated pledge visit `pledged` or `confirmed` [02 §4]. A plan dated after E suppresses nothing; S1 shows "Your planned visit on DATE is after your status ends on E". (b) No GAM-07 budgeted message is delivered or queued while `donor_status` is `temporarily_deferred`, `deferred_pending_review` or `permanently_deferred`, told or not (LCY-02 BR-9), `self_deferred` (ELG-01 BR-15) or `age_limit_reached` ([02 §8.1.1]), or flagged `contact_restricted`. (c) While `donor_status.permanently_deferred` holds GAM-07 sends nothing at all, transactional notices included ([02 §8.1.1]; [01 §8.3] N-01). (d) LCY-02's interval-end notice carrying GAM-07's line (LCY-02 BR-16) replaces a renewal or second nudge due the same day and counts as it. Every drop is logged with its reason; no message hints at a deferral and dropped messages are never caught up.
- **BR-16 Lapse notice** [personal, B (recall)]. On entry into `lapsed`: "Your regular-donor status ended on DATE, and the family entitlement with it" (DATE = the last day it held); "N of M counted donations in the last 12 months"; "How to regain it" with the next possible date and "Plan a visit", or "Find a venue". It adds "after a change to your donation records" when a correction caused the lapse, and "A donation you added is awaiting verification" when a pending self-report collected in the window exists. Re-checked at send and cancelled if the status holds again. Not sent for rule-change exits (BR-24), held changes (BR-21) or corrections that remove every period (section 5.4).
- **BR-17 Delivery.** Through NTF-01 in the donor's language and script (LOC-01). Budgeted messages use NTF-02's purpose "reminders" (nudges, note) or "recognition" (lapse notice) (Q-10); transactional notices ignore purposes. Telegram first with the official-handle footer (BOT-01); SMS fallback with only the date and a link, in GSM-7 Latin unless the donor chose Cyrillic (`sms_letters`, LOC-01 BR-12), within `sms.max_segments.*`; budgeted SMS only while `sms.budgeted_fallback.recall` is on; numbers abroad only on `channel.sms_international_allowlist`. Only `phone_verification.verified` bindings and `telegram_link.linked` chats receive content ([00 §5.1] MS-5): while the binding is `dormant` or `marked_foreign`, messages wait (`binding_unverified`, NTF-01 BR-9). Budgeted messages wait out quiet hours (`quiet_hours.*`, Ramadan exception included) and a reached recall cap (`contact_budget.recall.*`; `contact_budget.all_classes.*` once SHD-08 adopts it) until the first allowed morning, where they are re-checked and re-suggested; transactional keys carry `hold_in_quiet_hours` (NTF-01 BR-15).
- **BR-18 Accounts** ([02 §15.2]; NTF-01 BR-7, BR-8). `account.suspended`, `account.banned`: the status keeps deriving and S1 stays readable among the holder's own data; budgeted messages are dropped and transactional ones are not delivered; on return to `account.active` GAM-07 applies BR-12 once against the last told values and never sends the dropped messages. `account.pending_deletion`: nothing is sent; a cancelled deletion is treated as a return to active. `account.deleted`: status, periods and message records go with the account; a new account starts `not_regular` and counts only records it claims. DNR-09's death report while "Reported" or "Verified" (MVP) and `account.deceased` (V1): nothing is sent, the status keeps deriving from the kept records ([02 §7.5] C-12) and staff see it; a report found in error triggers no catch-up. `account.merged`: the survivor is recomputed silently (USR-02 BR-26) with periods combined; later messages compare with the survivor's last told values. `account.locked`: no effect.

**Staff and proof**
- **BR-19 Staff view.** M15 roles of a related centre see in DNR-09, read-only and audited (PRV-03): state, E, current period start, count against the minimum, `includes_replacement`, per-record count status with BR-8 reasons, and the chip "Regular donor until DATE" in `regular` and `expiring` (DNR-09 BR-16, BR-20). They see true values; an excluded record shows as ordinary except to the testing centre's `centre_lab` and `centre_physician` (DNR-09 BR-11).
- **BR-20 Proof (V1).** DPR-06 offers and DNR-06 issues a proof only in `regular` or `expiring`, printing E (DPR-06 BR-14). PUB-10 shows it valid until the earlier of the printed E and the current E, "ended" after `lapsed`, and "revoked" when a correction shows the status did not hold on the issue date; renewal never extends a printed E ([02 §12.3.2] invariant 4). At MVP S1 issues nothing and links the DPR-04 confirmations of the counted records, each checkable on PUB-10.

**Integrity and support**
- **BR-21 Silent exclusion.** When a record gets `excluded_from_counts` ([02 §7.5] C-4), the true status changes at once for staff (BR-19), CFG-03 previews and analytics. S1, S2, the own line and support views (USR-01, USR-06) show donor-visible values, computed as if the record still counted, until DPR-02 shows `donor_status.permanently_deferred` to the donor (after `deferral.donor_informed`, LCY-02 BR-5); then the true values show without notice, change line or analytics event, and the record reads "Not counted. Your centre can explain." The hold is written only to the audit trail, as GAM-06 BR-19 and GAM-02 BR-9 hold their values. If the flag is removed (the deferral cancelled as an error), the hold ends silently.
- **BR-22 Periods.** A period is a run of consecutive days on which the status held. It opens when the machine enters `regular` from `not_regular` or `lapsed`, starting on the first day of the unbroken run of qualifying days that includes that day, and closes on the last qualifying day when the machine reaches `lapsed` or `not_regular`. A recomputation after a late record, correction, merge or rule change rewrites the start and end of existing periods from the ledger and the rule versions in force on each day, joins periods that now touch and removes periods with no qualifying day left. It never creates a period that lies wholly before the recomputation day: history that qualified only in the past moves no state.
- **BR-23 Message mechanics.** Each message is an NTF-01 request with its NTF-03 key, the account, `regular_donor_status` as triggering object with the states and E in which it still applies, a dedup key made of the message type and its key date (E, period date or rule version) and nothing personal, not-before and send-by (section 9). GAM-07 keeps the last told state and E: those of its last message that NTF-01 reports sent. At most one GAM-07 message per account per day: when two fall due, the transactional one goes and the other is raised for the next day at `quiet_hours.end_time` and re-checked.
- **BR-24 Rule-change notice** [personal, T]. When an activated version (BR-6) changes a donor's state or E, one notice per version: the date the new rule applies, the new state in plain words and, while the status holds, E; never an ask. Flagged `hold_in_quiet_hours` and `stops_at_sms_cap` (NTF-01 BR-22); not-before `quiet_hours.end_time` on the activation day. BR-15 (c) and BR-18 stop it.
- **BR-25 Problems and support.** "Report a problem" opens ACC-06's correction route with the category "donation records" and the records in question. GAM-07 has no edit control for anyone: staff fix records only through M20 ledger actions and the verification queues (DNR-08, GMA-08). `support_agent` sees the donor-visible values, BR-8 reasons and the message log (USR-01 BR-23, USR-06) and may resend one transactional GAM-07 message (NTF-01 BR-31).
- **BR-26 Progress hint.** In `not_regular` and `lapsed`, S1 and S2 show "N of M". When N is M minus one and the donor is in time (BR-13) for the "counts until" date G of the oldest counted record, S1 adds "One more counted donation on or before G makes you a regular donor" with the next possible date. No message is sent for it.
- **BR-27 Preview.** For a CFG-03 draft of `recognition.regular_donor.*` (CFG-03 BR-12), GAM-07 counts, without names, the donors who would enter or leave `regular` or `expiring` on the draft's effective date and the `includes_replacement` statuses that would end, from the ledger at the moment the checker opens the draft.

Configurable parameters:

| Parameter | Default | Who can change |
|---|---|---|
| `recognition.regular_donor.min_donations_count`, `.window`, `.types`, `.counts_paid`, `.counts_replacement`, `.relatives` | [01 §12.1] | `platform_admin` maker and checker in CFG-03 with the act (legal class, CFG-03 BR-6, BR-8) |
| `regular_donor_status.renewal_notice_days` | 60 days before E ([02 §16.10], proposed); range 30 to 120 days (proposed) | `platform_admin`, CFG-05 maker and checker, as a registered setting (CFG-05 BR-28) |
| `regular_donor_status.second_nudge_days` | 21 days before E ([02 §16.10], proposed); range 7 to 45 days and below `regular_donor_status.renewal_notice_days` (proposed) | Same |
| Read: `quiet_hours.*`, `contact_budget.recall.*`, `contact_budget.all_classes.*`, `sms.budgeted_fallback.recall`, `sms.max_segments.*`, `channel.sms_international_allowlist` | As CFG-05 | `platform_admin` in CFG-05 (M51) |
| Read: `walk_in_intent.planning_horizon_days` [02 §16.4], `appointment.booking_window_days` (ONB-05), `donation.verification_sla_working_days` [02 §16.5] | As their owners | Their owners |

Seeded at MVP: the [01 §12.1] values as RUL-01 version 1 (CFG-03 BR-25); both timers; the seven message types of section 9 in uz-Latn, uz-Cyrl and ru with GSM-7 Latin SMS variants (NTF-03, CFG-05); the teaser and article in the same languages after legal review (CNT-01); LOC-03 display names of the four states and of the relatives.

## 7. Data

**Status** (one per person in the ledger, account or centre-only record; derived, kept for audit and messaging)

| Field | Type | Required | Validation / allowed values | Notes |
|---|---|---|---|---|
| State | Enum | Yes | `not_regular`, `regular`, `expiring`, `lapsed` [02 §12.3] | Ordinary personal data; self, M15 roles, platform roles; never public (BR-10) |
| End date E | Date | In `regular`, `expiring` | On or after today; DD.MM.YYYY | As state |
| Counted records | Count; record references with "counts until" dates | Yes | BR-1, BR-2 | As state |
| Rule version | Reference | Yes | RUL-01 version in force today | Not personal |
| `includes_replacement` | Boolean | Yes | BR-5 | As state |
| Periods | List of start and end dates | After the first entry into `regular` | Start not after end; no overlaps; BR-22 | Self (S1), M15 roles, support |
| Last transition | From, to, cause (`ledger_added`, `correction`, `claim`, `merge`, `rule_change`, `timer`, `daily`), date-time | After the first transition | Asia/Tashkent | Audit; S1 change line |
| Recomputation | Last run date-time; status `ok`, `pending` or `failed` | Yes | — | S1 lag and error lines |
| Hold | Flag, start, donor-visible state, E and count | While BR-21 applies | — | Audit; donor-visible values feed S1, S2 and support views |
| Last told | State, E, date-time | After the first message sent | — | BR-12, BR-23; support |

**Per-record count status** (derived when shown, never stored by readers): record reference, counts (yes or no), "counts until" date, reason (`paid`, `not_full`, `autologous`, `type_not_counted`, `rule_excluded`, `pending_verification` with expected date, `awaiting_evidence`, `rejected`, `excluded` under BR-21). Self and M15 roles.

**Message record** (one per GAM-07 message)

| Field | Type | Required | Validation / allowed values | Notes |
|---|---|---|---|---|
| Type | Enum | Yes | `entry_full`, `entry_short`, `renewal_nudge`, `second_nudge`, `neutral_note`, `lapse`, `rule_change` | NTF-03 assigns the template keys |
| Key date | E, period date or rule version | Yes | — | Part of the dedup key |
| Dedup key | Text | Yes | Unique per account; no personal data (NTF-01 BR-4) | — |
| Cause | Enum | Yes | As "Last transition" | Audit, analytics |
| Not-before; send-by | Date-times | Not-before yes | Section 9 | Asia/Tashkent |
| Suggestion | Next possible date, site, type; plan reference | Nudges | LCY-02 BR-22, BR-23 | Plan reference stored when a plan is made from it |
| Outcome | Enum and reason | Yes | `waiting` (`close_out`, `quiet_hours`, `cap`, `binding_unverified`), `sent`, `delivered`, `undelivered`, `cancelled_at_send`, `dropped` (`deferral`, `self_deferral`, `age_limit`, `permanent_deferral`, `contact_restricted`, `account_state`, `preference_off`, `plan_exists`, `replaced_by_lcy02`) | Support, audit |

GAM-07 never asks for or stores relatives' details or any health data. Reference data: the RUL-01 profile with scheduled versions (CFG-03); the CFG-03 calendar; ONB-03 sites and ONB-05 hours, windows and walk-in policies; RSP-06 preferences; NTF-03 templates; the CNT-01 teaser and article; LOC-03 display names.

## 8. Edge cases and error handling

| # | Scenario | Expected behaviour / business handling |
|---|---|---|
| E-1 | Two verifications complete the minimum together | One transition, one notice ([02 R-4]; BR-23) |
| E-2 | Donation recorded at 23:50 on E from a device in another time zone | The Asia/Tashkent collection date counts ([01 §1.4] R-DATE-01); the status continues |
| E-3 | A donation collected by E syncs late (SCH-07, V1) or is verified after the lapse | `lapsed → regular`; an unsent lapse notice is cancelled; short notice, or the full one if the lapse notice went (BR-12) |
| E-4 | Record reversed, corrected to paid or another type, or found forged after a bulk claim (GMA-08) | Recomputed at once; `→ lapsed` with the correction wording (BR-16), `→ not_regular` silently, or E moved; PUB-10 per BR-20 (V1); SHD-05 tells the donor about the record |
| E-5 | Under-collected, autologous, samples-only, deferred-at-screening or aborted visit | Not counted; the first two listed with a reason; visits without a record not shown (BR-8) |
| E-6 | Self-report pending, with or without evidence | Not counted; expected date or "Add evidence" (BR-8); counts from its collection date once verified (A1) |
| E-7 | Verified free donation abroad, at a private plasma centre or at a facility whose CTR-05 policy excludes recognition | Counts (BR-1); hospital acceptance is Q-4 |
| E-8 | Multicomponent or double red-cell procedure; a duplicate record | One count per procedure (C-3); a duplicate is reversed by SHD-05 or USR-02 and recomputed |
| E-9 | Paid or immune-plasma programme donor (DEF-10, V1) | Paid records never count while `recognition.regular_donor.counts_paid` is false; nudges suggest only sites taking free donations (BR-13) |
| E-10 | `bulk_claim` records later rejected in anti-gaming review | Counted at once; a later reversal follows E-4 |
| E-11 | `excluded_from_counts` set before the donor is told; or removed because the deferral was cancelled as an error | BR-21 hold, no message, no change line; removal ends the hold silently |
| E-12 | Late verification would only create a period wholly in the past | No period, no state change (BR-22) |
| E-13 | Status first reached with E already inside the notice period | `not_regular → regular → expiring` in one recomputation; one full notice with the days left; the nudge or note follows the next day (BR-23) |
| E-14 | A correction removes every period while `expiring` or `lapsed` | Interim handling of section 5.4, no message (Q-2) |
| E-15 | Next possible date after E (stricter female intervals while sex is unverified, [01 §3.1] R-INT-08; "unavailable until" after E; no site open) | Neutral note; no second nudge (BR-14) |
| E-16 | Next possible date beyond the planning horizon at the first nudge | "You can plan this visit from DATE"; the second nudge carries "Plan a visit" (BR-14 (d)) |
| E-17 | A plan before E is cancelled, lapses, ends `no_show`, is cancelled by the centre (SCH-04) or released | Suppression ends; second nudge if due and in time; the first nudge is not caught up |
| E-18 | Plan dated after E | Suppresses nothing; S1 warning (BR-15 (a)) |
| E-19 | RSP-06 availability off | Neutral note instead of a nudge (BR-13 (c)) |
| E-20 | Centre deferral of any class (told or not), self-deferral, age limit or `contact_restricted` | Budgeted messages dropped, never queued or caught up; nothing hints at the reason (BR-15) |
| E-21 | Permanent deferral | No GAM-07 message of any type; S1 per BR-21 |
| E-22 | Recall cap reached; quiet hours, including Ramadan | Waits for the first allowed morning, re-checked and re-suggested; a first nudge lapses when the second falls due; the second nudge and the note lapse after E |
| E-23 | LCY-02 interval-end notice with GAM-07's line on a nudge day | Replaces the nudge (BR-15 (d)) |
| E-24 | Telegram not linked or link broken | SMS with only the date and a link; budgeted only while `sms.budgeted_fallback.recall` is on |
| E-25 | Binding `dormant` or `marked_foreign`; number abroad | Messages wait until re-verification (NTF-01 BR-9); nothing to a foreign-marked number; SMS abroad only on the allowlist |
| E-26 | "Reminders" or "recognition" off in NTF-02, or STOP by SMS | Matching budgeted messages not sent; transactional notices still go; S1 shows everything |
| E-27 | Recomputation fails or the ledger is unavailable | S1 "Updating since TIME" over the last good values; no message until success; retried |
| E-28 | The 00:00 run is late after an outage | Transitions take their due dates; each due message goes once after recovery, re-checked |
| E-29 | Old message link or button used after the status changed | S1 shows the current status ([02 R-4]); "Plan a visit" opens a fresh suggestion or "This is no longer possible" (LCY-02 BR-23) |
| E-30 | Threshold raised, window switched, or `OD-02` decided against | BR-6, BR-24; CFG-03 shows the preview (BR-27) |
| E-31 | Legal version with a past date, or a corrected version | Periods rewritten from that date; one rule-change notice about the present; nothing about past days |
| E-32 | Scheduled future version | "From DATE: …" on S1 and in the article; no message before it applies |
| E-33 | Rule change and ledger change on the same day | One message, the rule-change notice (BR-23, BR-24) |
| E-34 | `regular_donor_status.renewal_notice_days` changed | Only entries into `expiring` from the next 00:00 (BR-6) |
| E-35 | Account suspended or banned when the minimum is reached | Status derives; notice withheld and evaluated once on return to active (BR-18) |
| E-36 | Deletion requested, cancelled or executed | BR-18; a re-registered person starts `not_regular` and counts claimed records only |
| E-37 | Death reported (DNR-09 at MVP; `account.deceased` from V1) | Nothing sent; status keeps deriving until E; relatives after the donor's death: Q-4; no catch-up after an error |
| E-38 | Merge or merge reversal | Silent recomputation; periods combined or split (USR-02) |
| E-39 | Level-0 account, identity under review, a foreign citizen keyed on a document number, or region not launched (CFG-06) | Status unaffected (BR-7); "Find a venue" where planning is off (BR-13); hospital acceptance for non-citizens is Q-4 |
| E-40 | Person without an account or smartphone | Staff-only status in DNR-09, told at the desk; moves to the account on claim (BR-7) |
| E-41 | Requester is a regular donor; an invitee, relative or hospital asks staff about a donor's status | Own line only for the signed-in person (BR-11); staff and support never disclose a status to others (BR-10) |
| E-42 | S1 or a screenshot shown to a hospital | S1 says it is not a document; DPR-04 confirmations are checkable on PUB-10; proof from V1 (BR-20) |
| E-43 | Proxy-managed dependant (V1) | Own ledger and status (C-11); messages to the proxy |
| E-44 | Language or script changed | S1 and later messages follow the new choice; sent messages are not re-sent |

**Offline and low-literacy** ([00 §5.2])
- **OL-1 No connection:** S1 needs a connection; at the desk staff read S4 after a QR card (DPR-03) or document lookup (DNR-01).
- **OL-2 No smartphone:** staff tell the end date, also for centre-only persons (BR-7); messages reach a verified number by SMS; printed proof (DNR-06) and proxies (DPR-09) from V1.
- **OL-3 Shared phone:** messages are `personal` and never mention a deferral, result, patient or diagnosis; S1 sits behind sign-in and the PIN (ACC-05).
- **OL-4 Low literacy:** one action per message; dates, not only durations; plain words ("free blood for your family in hospital"); icons with words; desk help; plain-language variants from V1 (PUB-06); voice from V2 (NTF-07).
- **OL-5 Language and script:** uz-Latn, uz-Cyrl and ru at MVP; Karakalpak and donor English from V1 (LOC-04); SMS in GSM-7 Latin unless Cyrillic was chosen.
- **OL-6 Data cost:** text only, no images; lists limited to the current window; low-bandwidth mode from V1 (PUB-06).

## 9. Notifications and integrations

| Message | Trigger | Recipient | Class | T or B (budget class) | Channels | Timing and throttling | Notes |
|---|---|---|---|---|---|---|---|
| Entry, full | Entry into `regular` (or through it to `expiring`) with last told none, `not_regular` or `lapsed` (BR-12) | Donor; proxy (V1) | `personal` | T | Bot with "Open", SMS fallback, inbox from V1 | Centre-recorded cause: after the site's close-out or 23:59; other causes at once; `hold_in_quiet_hours`; dedup per period start | E, relatives, hospital line, article link; "Get a proof" from V1 |
| Entry, short | `expiring → regular`, E extended within `expiring`, or a return from `lapsed` before the lapse notice went, with last told `regular` or `expiring` (BR-12 (b)) | Donor; proxy (V1) | `personal` | T | As above | As above; dedup per E | "Now runs until E" |
| Renewal nudge | Entry into `expiring`, in time (BR-13, BR-14) | Donor; proxy (V1) | `personal` | B (recall) | Bot with "Plan a visit", SMS fallback | Not-before `quiet_hours.end_time` on the day; waits under the cap; lapses when the second nudge falls due; dedup per E | NTF-02 "reminders" |
| Second nudge | E minus `regular_donor_status.second_nudge_days`, in time, no note for E | Donor; proxy (V1) | `personal` | B (recall) | As above | As above; lapses after E | "reminders" |
| Neutral note | Entry into `expiring`, not in time | Donor; proxy (V1) | `personal` | B (recall) | Bot with "Open", SMS fallback | As the nudge; lapses after E | No ask; "reminders" |
| Lapse notice | Entry into `lapsed`, except BR-16's exclusions | Donor; proxy (V1) | `personal` | B (recall) | Bot with "Plan a visit", SMS fallback | Not-before `quiet_hours.end_time`; cancelled if the status holds again; dedup per period end | "recognition" |
| Rule-change notice | BR-24 | Donor; proxy (V1) | `personal` | T | Bot with "Open", SMS fallback, inbox from V1 | Not-before `quiet_hours.end_time` on the activation day; `hold_in_quiet_hours`; `stops_at_sms_cap`; dedup per version | No ask |

Every template follows [00 §5.1] MS-1 to MS-8, and account cascades override them (MS-6). GAM-07 messages go only to the donor or, from V1, their proxy; GAM-07 creates no staff Task.

**Calls:** SHD-05 (records and flags); RUL-01 and CFG-03 (versions, calendar); DPR-02 (`donor_status`); RSP-06; LCY-02 (BR-2 dates, BR-22 suggestion, BR-23 planning); APT-02, APT-07, RSP-03 (plans); ONB-03, ONB-05; NTF-01, NTF-02, NTF-03; SHD-08; CFG-05; CNT-01; LOC-01, LOC-03; PRV-01 (consent checks); PRV-03 (audit); DPR-04 (confirmation links). **Called by:** DPR-02 (S2); DPR-04 (record chips); DNR-09 (BR-16, BR-20); USR-01 (BR-23); USR-06; REQ-04 (BR-8, BR-11); REQ-03; PUB-02; LCY-02 (BR-16); CFG-03 (BR-12 preview); USR-02 (BR-26); ACC-03 (G-14); from V1 DPR-06, DNR-06, PUB-10, REQ-08, BOT-03, NTF-04, DPR-09, USR-09, ANA-01, ANA-02.

## 10. Permissions and privacy

- **Rights:** [00 §4.6] M01 and M09 (teaser, article, own status), M15 (staff read, BR-19), M20 (inputs only through ledger actions), M42 (support), M50, M51, M55 (configuration and content), M58 (audit); [00 §4.7] SG-2, SG-9 (support acts on behalf only under audit), SG-11, SG-13.
- **Legal basis** (Personal Data Law ZRU-547 (2019); [00 §5.4] LC-8):

| Data | Purpose (PRV-01) | Basis | Operator (`OD-14`) |
|---|---|---|---|
| Counted records, state, E, periods, flag | `recognition` | `consent.ordinary_data` (ZRU-547 Art. 21), on PRV-01 BR-7's reading that donation facts state no health status (proposed; legal confirms under `OD-09`) | Platform; the ledger records remain the recording centres' records |
| Willing types, availability, soft dates, self-deferral pause and age limit, for "in time" and suppression | `matching`; the self-deferral pause as a self-statement (PRV-01 BR-6) | `consent.ordinary_data` | Platform |
| Existence of an active centre deferral, for suppression (BR-15) | `safety_minimum`, GAM-07 proposed as a reader (Q-12) | No consent: PRV-01 BR-17 (c), proposed reading (PRV-01 OQ-4) | The issuing centre, the platform as processor (PRV-01 OQ-4, proposed) |
| Messages | `notifications`, within NTF-02 preferences | `consent.ordinary_data` | Platform; Telegram and SMS gateways are processors |
| Events and KPIs | `analytics` | `consent.ordinary_data`; aggregates under GMA-03 cell-size rules | Platform |

- **Consent changes:** withdrawing `consent.health_data` changes nothing in GAM-07 (PRV-01 S4); the ordinary-data consent ends only with the account (ACC-06).
- **Medical confidentiality** (Health Law 265-I Art. 45; PRV-02): GAM-07 holds no health data; no surface or message states or implies a deferral, a result or the reason a donor is not in time (BR-13, BR-15, BR-21).
- **Minimisation and retention:** no relatives' data; never public (BR-10); status, periods and message records live with the account and go at deletion ([02 §15.2]; PRV-04 schedule from V1); centres keep their statutory records (Ministry of Health Regulation 2556 (registered 15.01.2014, amended 2016 and 2022) Art. 17).
- **Audit** (PRV-03; [02 R-2]): every transition with cause, rule version and previous values; hold start and end (BR-21); every message request and outcome; every staff and support read; CFG-03 preview requests.

## 11. Localization and regional notes

- Labels: "Regular donor" (doimiy donor / регулярный донор) is a working term pending Q-5 ([00 §2.1]; [01 §1.6] writes "постоянный донор"). The display names "Not regular", "Regular", "Expiring" and "Lapsed" pass LOC-03 and, from V1, CFG-04 with legal review ([00 §6.1] UV-1); uz-Cyrl derives from uz-Latn (LOC-02).
- The donor-status flag `lapsed` (no donation for `eligibility.lapsed_after_months`) is a different idea; GAM-07 surfaces never call a person a "lapsed donor". The legal-status stems are reserved for this status (GMA-01 BR-20).
- Relatives come from `recognition.regular_donor.relatives` with LOC-03 names. Russian uses the neutral "родители супруга (супруги)" because "свёкор, свекровь" and "тесть, тёща" depend on the donor's sex; Uzbek uses "qaynota va qaynona" and "aka-uka va opa-singillar" (working terms, UV-1).
- Dates DD.MM.YYYY, long forms per [03 §9] ([03 U11]); "N days left" with locale plural rules (three Russian forms); every date and midnight in Asia/Tashkent, also for donors abroad ([01 §1.4] R-DATE-01).
- SMS: GSM-7 Latin variant with plain apostrophes (o', g') [03 §5]; Cyrillic only by choice; messages use the given name [03 §8].
- One act covers all 14 regions [03 §3]; Karakalpak arrives with LOC-04 (V1).
- Families mobilise relatives [03 §13]: the teaser and article address the whole family in an official, non-emotive voice and never suggest that care depends on donors or on payment [03 §11].

## 12. Analytics and success metrics

Events (pseudonymous; no names, phone numbers or record details): `regular_status_changed` (from, to, cause, rule version, `includes_replacement`); `regular_end_date_moved` (direction, cause); `regular_message_outcome` (type, outcome, reason, channel); `regular_plan_from_message` (type, plan kind); `regular_content_viewed` (surface: S1, S2, teaser in REQ-04 or REQ-03, article; signed in or not); `regular_problem_reported`. No event is written for a BR-21 hold.

| KPI | Target |
|---|---|
| Correction requests caused by GAM-07 logic | 0 |
| In-time `expiring` statuses renewed before E | At least 40% (proposed) |
| Renewal nudges followed by a plan within 7 days | At least 25% (proposed) |
| Donors with a counted donation in the last 12 months who hold the status | Rising each quarter (proposed) |
| Teaser and article views per replacement request; requesters who later register as donors | Tracked from MVP; targets with REQ-08 (V1) |
| Guardrail: status data on a public surface or in a message to a third party | 0 |
| Guardrail: low-haemoglobin deferrals and donations before the hard date among donors nudged in the previous 30 days | No rise against donors not nudged; aggregates only ([00 §4.7] SG-11) |
| Guardrail: "reminders" switched off within 7 days of a GAM-07 message | Under 3% |

## 13. Acceptance criteria

Examples use `recognition.regular_donor.min_donations_count` = 3, the rolling window and the proposed timers of [02 §16.10]; all times are Asia/Tashkent.

1. **AC-1 (BR-1, E-5, E-7, E-8)** Given verified free records in the window of whole blood, certificate-verified plasma, a replacement donation, plasma at a private plasma centre and one multicomponent procedure, plus a paid, an under-collected and an autologous record, when S1 opens, then the count is 5 and the other three show "Paid", "Not a full donation" and "Autologous".
2. **AC-2 (BR-1, BR-8, E-6)** Given a self-report with evidence uploaded and one without, when S1 opens, then neither counts, the first shows "Awaiting verification, expected by DATE" (`donation.verification_sla_working_days` working days after the upload, CFG-03 calendar) and the second "Add evidence so it can be verified".
3. **AC-3 (BR-2, BR-4)** Given counted donations collected on 10.01.2026, 15.04.2026 and 20.07.2026, when they are recorded, then on 20.07.2026 the state is `regular` with E = 09.01.2027, at 00:00 on 10.11.2026 it becomes `expiring` and at 00:00 on 10.01.2027 `lapsed`.
4. **AC-4 (BR-2)** Given a counted donation collected on 29.02.2028, when S1 opens, then it "counts until 28.02.2029".
5. **AC-5 (BR-3)** Given `calendar_year` and the third counted 2026 donation on 20.07.2026, then the status holds from that day with E = 31.12.2027; given fewer than three counted donations in 2027 by then, then at 00:00 on 01.11.2027 the state is `expiring`.
6. **AC-6 (BR-4)** Given any M15 role, `support_agent` or `platform_admin`, when they open a donor's status, then no control to set a state, E or period exists.
7. **AC-7 (BR-4, BR-12, BR-23, E-13)** Given a `not_regular` donor, when late verifications give an E 30 days away, then `not_regular → regular → expiring` is audited in one recomputation, one full entry notice with the days left goes, and the nudge or note is raised for the next day.
8. **AC-8 (BR-5)** Given a status that holds only with one replacement record, then the flag and its S1 line show; when a further non-replacement counted record is added, then both disappear.
9. **AC-9 (BR-6, BR-24, E-30)** Given flagged statuses and a version setting `recognition.regular_donor.counts_replacement` to false from 01.03.2027, when 00:00 on 01.03.2027 passes, then those that no longer hold become `lapsed`, each donor gets one rule-change notice at `quiet_hours.end_time` and no lapse notice goes.
10. **AC-10 (BR-6, E-31)** Given a legal version dated 30 days ago and approved today, when it activates, then periods are rewritten from its date, the state reflects today, each changed donor gets one rule-change notice and nothing is sent about past days.
11. **AC-11 (BR-6, E-34)** Given `regular_donor_status.renewal_notice_days` raised from 60 to 90, when the next 00:00 passes, then statuses with E 61 to 90 days ahead become `expiring` with the normal message; given it lowered to 30, then statuses already `expiring` stay so.
12. **AC-12 (BR-6, E-32)** Given a version scheduled for a future date, when S1 or the article opens, then "From DATE: …" shows, and no message goes before that date.
13. **AC-13 (BR-7, E-39)** Given an `identity_level.level_0` account in a region not launched (CFG-06) with three counted records, then the state is `regular`; when a suspension starts or the tier changes, then state and E do not change.
14. **AC-14 (BR-7, E-40)** Given a centre-only person record with three counted records, when an M15 role opens DNR-09, then S4 shows "Regular donor until DATE" and no message is attempted; when the person registers and claims the records, then the account is `regular` and the full entry notice goes.
15. **AC-15 (BR-8)** When S1 opens, then each counted record shows its "counts until" date and a DPR-04 confirmation link, and withdrawn, reversed, archived and unclaimed records do not appear.
16. **AC-16 (BR-9)** Given the teaser and the article, then every number renders from a `recognition.regular_donor.*` token, no person is named, and both say that the hospital confirms the entitlement and that treatment follows clinical need.
17. **AC-17 (BR-10)** Given a regular donor, when their public profile, a leaderboard, a team page, a request card, a pledge list, a share card or an invitee view renders, then no state, E, count or flag appears and DPR-08 offers no toggle for it.
18. **AC-18 (BR-11, E-41)** Given a signed-in requester in `regular` on their own request, then REQ-04's requester layer shows the own line; when an invitee or guest opens the same request, or staff are asked about the requester, then no status is shown or told.
19. **AC-19 (BR-12)** Given a donor never told of a status, when a donation recorded at 10:00 makes them regular and the site closes out at 17:00, then the full entry notice goes at 17:00; when the record is instead reversed at 11:00, then no message goes.
20. **AC-20 (BR-12, E-3)** Given `expiring → lapsed` at 00:00, when a donation collected before E is verified at 07:30, then the lapse notice is cancelled and the short notice goes; when the lapse notice had already been sent, then the full notice goes instead.
21. **AC-21 (BR-12, E-1)** Given two counted records, when two verifications commit together, then one transition and one full entry notice result.
22. **AC-22 (BR-13, BR-14, E-15)** Given entry into `expiring` with the whole-blood soft date 20 days before E and the suggested site open that day, then one nudge with that date, site and "Plan a visit" goes; given the soft date after E, then one neutral note goes and no second nudge.
23. **AC-23 (BR-13, E-19)** Given RSP-06 availability off, or "unavailable until" after E, when `expiring` begins, then the neutral note goes instead of a nudge.
24. **AC-24 (BR-13, E-9)** Given `recognition.regular_donor.types` limited to whole blood and a donor willing to give only plasma, when `expiring` begins, then the neutral note goes; given that the nearest site takes only paid plasma, then it is never suggested and the next site that takes free donations of a counting type is.
25. **AC-25 (BR-13, E-39)** Given planning off for the donor's region (CFG-06) and a soft date before E, when `expiring` begins, then the nudge carries "Find a venue" instead of "Plan a visit".
26. **AC-26 (BR-14, E-16)** Given a next possible date 45 days ahead and a 30-day planning horizon at the suggested site, then the nudge says "You can plan this visit from DATE" and opens S1, and the second nudge carries "Plan a visit".
27. **AC-27 (BR-14)** Given `expiring`, when a counted donation moves E later but still inside the notice period, then the state stays `expiring`, the short notice goes, no first nudge goes for the new E, and a second nudge may go at the new E minus `regular_donor_status.second_nudge_days`.
28. **AC-28 (BR-14, E-4)** Given `expiring` after a nudge, when a correction moves E 20 days earlier, then one nudge or note for the new E goes.
29. **AC-29 (BR-15, E-17, E-18)** Given a walk-in intent `declared` for a date before E, when `expiring` begins, then no nudge goes; when the intent becomes `cancelled` or `lapsed` and the donor is in time on the second-nudge day, then the second nudge goes; a plan dated after E suppresses nothing and S1 shows the warning.
30. **AC-30 (BR-15, E-20)** Given `donor_status.temporarily_deferred` (told or not), `self_deferred`, `age_limit_reached` or the flag `contact_restricted`, when a nudge, note or lapse notice falls due, then nothing is delivered or queued, the drop is logged and nothing follows when the condition ends.
31. **AC-31 (BR-15, E-21)** Given `donor_status.permanently_deferred`, when any GAM-07 message would fall due, entry and rule-change notices included, then none is sent and S1 still shows the status.
32. **AC-32 (BR-15, E-23)** Given LCY-02's interval-end notice with GAM-07's line on the day a nudge falls due, then no nudge goes that day or later for that E.
33. **AC-33 (BR-16)** Given `expiring → lapsed` at 00:00 and a pending self-report collected in the window, then at `quiet_hours.end_time` the lapse notice states the end date, "N of M", how to regain the status and the pending line.
34. **AC-34 (BR-16, E-4)** Given a reversal after close-out that drops a `regular` donor below the minimum while an earlier period remains, then `→ lapsed` with the correction wording; given a reversal that removes every period, then `→ not_regular` and no GAM-07 message.
35. **AC-35 (BR-17, E-22)** Given the recall cap reached, when a nudge falls due, then it waits for the first allowed morning, is re-checked and re-suggested, and lapses when the second nudge falls due.
36. **AC-36 (BR-17, E-24, E-25)** Given no linked chat, then the SMS holds only the date and a link in GSM-7 Latin, or Cyrillic when chosen; given a `phone_verification.dormant` binding, then no GAM-07 message is delivered on any channel until re-verification.
37. **AC-37 (BR-17, E-26)** Given "reminders" off in NTF-02, then no nudge or note goes, the lapse notice follows "recognition", and entry and rule-change notices still go.
38. **AC-38 (BR-18, E-35)** Given `account.suspended` when the minimum is reached, then no entry notice is delivered; when the account returns to `account.active` with the status held, then the full notice goes once and no dropped nudge is re-sent.
39. **AC-39 (BR-18, E-36)** Given `account.pending_deletion`, then no GAM-07 message goes; when the deletion is executed and the person registers again, then the new account is `not_regular` until it claims records.
40. **AC-40 (BR-18, E-37)** Given DNR-09's death report "Reported" (MVP) or `account.deceased` (V1), then no GAM-07 message goes and DNR-09 still shows the derived status.
41. **AC-41 (BR-18, E-38)** Given a merge, then the survivor's status is recomputed, periods are combined and no GAM-07 message goes.
42. **AC-42 (BR-19)** When an M15 role of a related centre opens DNR-09, then state, E, period start, count against the minimum, `includes_replacement`, per-record count status and, in `regular` or `expiring`, the chip show read-only, and the read is audited.
43. **AC-43 (BR-20, E-42)** Given V1 and `regular`, when the donor requests a proof (DPR-06), then it is offered and states E; when the status lapses, PUB-10 shows "ended"; when a correction shortens E, PUB-10 shows the earlier date; a renewal never changes a printed E. At MVP S1 offers no proof and links the DPR-04 confirmations.
44. **AC-44 (BR-21, E-11)** Given a counted record flagged `excluded_from_counts` that ends the true status, then DNR-09 shows the true state at once, S1, S2 and USR-01 keep the previous values without a change line, no message or analytics event is written, and after `deferral.donor_informed` S1 shows the true state and "Not counted. Your centre can explain." without notice.
45. **AC-45 (BR-22, E-12)** Given a `not_regular` donor whose self-reports would have qualified only in 2025, when they are verified in 2027, then no period is created and the state stays `not_regular`.
46. **AC-46 (BR-22, E-14)** Given `expiring` and a correction that removes every period, then the state becomes `lapsed`, S1 says "No regular-donor period remains after a change to your donation records" and no message goes.
47. **AC-47 (BR-23, E-33)** Given an entry notice and a nudge due the same day, then the entry notice goes and the nudge is raised for the next day at `quiet_hours.end_time`; repeated recomputations with the same type and key date produce one message.
48. **AC-48 (BR-24)** Given a rule-change notice due at 00:00, then it goes at `quiet_hours.end_time`, contains no ask, and its SMS stops when the platform SMS line is at its cap.
49. **AC-49 (BR-25)** Given a donor reporting a wrong status, when the support agent opens USR-01, then donor-visible values, BR-8 reasons and the message log show, no edit control exists, and one transactional GAM-07 message can be resent.
50. **AC-50 (BR-26)** Given two counted records, the older counting until G and a next possible date before G, then S1 shows "One more counted donation on or before G makes you a regular donor" with that date; given a next possible date after G, then nothing about G shows.
51. **AC-51 (BR-27)** Given a CFG-03 draft raising `recognition.regular_donor.min_donations_count`, when the checker opens it, then counts of donors entering and leaving `regular` and `expiring` show without names.
52. **AC-52 (E-2)** Given a donation recorded at 23:50 on E from a device set to another time zone, then its collection date is E and the status continues.
53. **AC-53 (E-27, E-28)** Given the 00:00 recomputation fails, then S1 shows "Updating since TIME" over the last good values and no message goes; on recovery the transitions take their due dates and each due message goes once.
54. **AC-54 (E-10, E-29)** Given a `bulk_claim` record, then it counts at once; given an old nudge used after the donor renewed, then S1 shows the current status and "Plan a visit" opens a fresh suggestion.
55. **AC-55 (E-43, E-44, section 11)** Given a V1 dependant, then the status uses the dependant's ledger and messages reach the proxy; given a Russian-speaking donor, then the relatives use the neutral in-law form and "N days left" uses the correct plural; given a script change, then later messages follow it.

## 14. Open questions

| Row | Behaviour that depends on it | Default assumed | Owner | How the PRD stays changeable |
|---|---|---|---|---|
| CNF-53 | BR-1 to BR-3, BR-20; teaser and article | Rolling 12 months; all free allogeneic types; paid and under-collected excluded; replacement counts; centre-issued proof | Ministry of Health | `recognition.regular_donor.*` in CFG-03; BR-3 |
| `OD-02` | BR-1, BR-5, BR-6, BR-24; teaser and article | They are free donations and count; flagged for review | Ministry / RBTC | `recognition.regular_donor.counts_replacement`; flag `includes_replacement` |
| CNF-54 | BR-1 (donations abroad) | Separate counters; cell apheresis counts as components; verified free donations abroad count; under-collected do not | Ministry of Health | Ledger records keep their place of collection; BR-1 |
| `OD-09` | Section 10 (donation facts as ordinary data) | Tiered consent: ordinary data before the first visit, written or e-signed health-data consent at the desk or via OneID | Legal / State Personalization Center | PRV-01 purpose catalogue |
| `OD-14` | Section 10 operators and processors | Platform operates accounts, requests, pledges, recognition; centres operate medical records, deferrals, results; Telegram, SMS gateways, maps and OneID/MyID are processors | Legal | Section 10 table |
| OI-14 [02 §17.1] | BR-4, BR-14 timers | [02 §16.10]: 60 and 21 days (proposed) | GAM-02 to GAM-07, GMA-01 to GMA-04, RPT-03 | CFG-05 registered settings |

1. **Q-1 Calendar year.** How is the status derived if PP-348's "a year" means a calendar year? Recommended: BR-3. Owner: Ministry of Health (CNF-53).
2. **Q-2 Lifecycle gaps.** [02 §12.3.1] names donations, reversals, corrections and the end date as triggers. GAM-07 also moves states for rule-profile changes and upward corrections, and has no transition when a correction removes every period from `expiring` or `lapsed`. Recommended: add those causes to the existing transitions' trigger cells and add `expiring → not_regular` and `lapsed → not_regular` ("a correction shows the status never held"); until then section 5.4 applies. Owner: lead product manager (02-lifecycles).
3. **Q-3 Public display.** May donors show the status publicly (DPR-08)? Recommended: no at MVP; revisit at V1 as an opt-in like the Faxriy title (GAM-06 BR-16). Owner: product with legal.
4. **Q-4 Scope of the entitlement.** Does it cover non-citizens, donations abroad and relatives after the donor's death (USR-09, V1)? Recommended: derive the status for everyone; the hospital decides. Owner: Ministry of Health (CNF-53).
5. **Q-5 Legal label.** [00 §2.1] writes "регулярный донор" and [01 §1.6] "постоянный донор"; the Uzbek is unverified. Recommended: the wording of PP-348 item 4(в). Owner: legal through CFG-04 ([00 §6.1] UV-1).
6. **Q-6 MVP evidence.** Should centres print a status confirmation before DNR-06 (V1)? Recommended: no; S1 links the DPR-04 confirmations, each checkable on PUB-10. Owner: product with the RBTC.
7. **Q-7 PUB-10 during a hold (V1).** Which values does PUB-10 show for a proof while BR-21 holds? Recommended: the donor-visible values until `deferral.donor_informed`, so that a hospital does not learn of an exclusion before the donor. Owner: PUB-10 with PRV-02 and the owner of [02], as GAM-06 Q-9.
8. **Q-8 Rule-change notice type.** GAM-06 sends its rule-change update as B (recall); GAM-07 uses T because [02 §12.3.2] invariant 3 requires affected donors to be told and B messages are dropped during deferrals. Recommended: keep T here and align GAM-06. Owner: lead product manager.
9. **Q-9 Timer ranges.** Add the ranges of BR-6's table to [02 §16.10] and register both timers in CFG-05 BR-28. Recommended: yes. Owner: lead product manager with CFG-05.
10. **Q-10 Message purposes.** Should nudges and the note use NTF-02's "reminders" and the lapse notice "recognition"? Recommended: yes, as LCY-02 OQ-2. Owner: NTF-02.
11. **Q-11 Age limit.** Donors at `donor_status.age_limit_reached` get no GAM-07 budgeted message, the lapse notice included. Should DPR-02's one-time thank-you add "Your regular-donor status runs until E"? Recommended: yes. Owner: DPR-02.
12. **Q-12 Safety-minimum reader.** Add GAM-07 to the readers of PRV-01's `safety_minimum` purpose for BR-15. Recommended: yes. Owner: PRV-01 with legal.
