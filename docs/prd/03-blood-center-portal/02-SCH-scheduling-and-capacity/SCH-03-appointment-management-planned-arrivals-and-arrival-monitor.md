# SCH-03 — Appointment management, planned arrivals and arrival monitor

| Field | Value |
|---|---|
| Feature ID | SCH-03 |
| Portal | Blood Center Portal |
| Area | Scheduling and Capacity (SCH) |
| Priority | MVP |
| Status | Draft |
| Depends on | SCH-01 |
| Related | APT-07, SCH-04, DNR-01, RPT-01, RPT-05 and, from V1, SCH-06 depend on this feature. Interacts with ONB-02, ONB-03, ONB-04, ONB-05, APT-01, APT-02, APT-03, APT-04, RSP-03, RSP-04, MOD-02, MOD-03, MOD-06, REQ-05, SHD-03, SHD-06, RUL-02, DNR-02, DNR-03, DNR-04, DNR-07, DNR-09, OUT-02, NTF-01, NTF-03, LOC-01, LOC-02, ACC-05, ACC-07, CTR-05, CFG-03, CFG-06, CFG-07, PRV-01, PRV-03; from V1 APT-05, APT-08, SCH-05, SCH-07, DRV-04, DRV-05, DRV-08, SAF-04, CTR-03 |

## 1. Summary

SCH-03 is the desk's picture of who is expected at a site and who is already inside. For one site [00 §2.7 Site] and one date it lists the planned arrivals [00 §2.6 Planned arrivals]: appointments booked by donors in APT-02 or by staff, walk-in intents declared in APT-07 or by staff, and pledge visits expected without either (RSP-04), each with its request, replacement-case or (V1) event link, its confirmation and reminder status, and its check-in status as DNR-01 to DNR-04 record it. From the same screens a `centre_registrar` creates staff-created bookings and intents [00 §2.6 Staff-created booking] for donors who phone or stand at the desk, answers appointment requests that need centre approval (SCH-01 BR-18), moves or cancels plans at the person's request and marks no-shows [00 §2.6 No-show] once a slot has clearly passed. The arrival monitor [00 §2.6 Arrival monitor] shows live who has arrived and where each person is in the visit, suggests a serving order that keeps appointment holders ahead of walk-ins [02 §6.3 inv. 4], and gives the desk fair options when the site's daily walk-in cap is reached (ONB-05 BR-15). SCH-03 serves [00 P6], who answers the phone, runs the queue and prepares the close-out; [00 P7], who needs to know who is waiting; [00 P8], who plans staff from the coming days' arrivals; and donors and families [00 P1, P2, P3] whose plans the desk must honour. Reference practice: NHSBT and Lifeblood run appointment sessions, where walk-ins are probably handled as same-day staff-created bookings (inferred in the research), and NHSBT tracks short-notice centre cancellations; HSA gives appointment holders priority in the queue; Haemonetics Donor360's in-centre monitor lists donors who completed the questionnaire but have not arrived; the American Red Cross drive portal lets staff schedule, move and cancel for donors and print the schedule, and the Red Cross started from a 50% no-show rate in 2014 (research center-operations §2.1, §2.2; national-services §1, §2.6; american-red-cross §1, §2.16). Uzbek stations are walk-in today and keep paper registers [03 §2], so SCH-03 works at a walk-in site with a few intents as well as at a "Slots" site, and every step has a paper route (section 8).

## 2. Goals and non-goals

- **Goals:**
  - G1: every plan committed in any channel appears in the site's day view and monitor within 30 seconds, and a screen that is not up to date says so (BR-23) (proposed).
  - G2: a staff-created plan for a donor the desk can find takes a median under 60 seconds from opening S4 to the commit (proposed).
  - G3: on at least 90% of site-days with appointments, appointment holders who arrived on time wait for screening no longer, in median, than people served in arrival order (BR-24) (proposed).
  - G4: at least 95% of requested appointments are answered before they lapse (BR-19) (proposed).
  - G5: fewer than 2% of staff-marked no-shows are undone the same day by the person's check-in (BR-22), showing that marking is not premature (proposed).
  - G6: no health detail on any SCH-03 screen or printout (automated check of the rendered fields against BR-6, BR-23 and BR-26).
  - G7: after every close-out, no plan of that site-day is left open [02 §6.3 inv. 6].
- **Non-goals** (owner in brackets): donors' own booking, moving and cancelling (APT-02, APT-03); intents on the donor side, their QR and reminders (APT-07, APT-04); slots, capacity, pools and chair assignment (SCH-01); walk-in policy, caps, booking window, intake hours and donor texts (ONB-05); finding, identifying and checking in a person and creating desk records (DNR-01); screening, outcomes and donation recording (DNR-02, DNR-03, DNR-04); the staff donor record, flags and contact log (DNR-09); calls and the in-app dialler (OUT-02); cancelling and rebooking for the centre's reasons (SCH-04); pledge lists, crediting and pledge no-shows (MOD-03, RSP-04); replacement cases (MOD-02, MOD-06); the close-out and statutory registers (RPT-05); KPI dashboards (RPT-01); queue tickets, queue boards and wait estimates (SCH-06, APT-08, V1); mobile-session days and offline rosters (SCH-05, SCH-07, V1); the home questionnaire (APT-05, V1); reliability scoring (SAF-04, V1).

## 3. Users and roles

| Actor | In SCH-03 | Rights |
|---|---|---|
| `centre_registrar` [00 P6] | Works the day view and the monitor of the sites in scope; creates plans for callers and people at the desk; answers appointment requests; moves and cancels plans at the person's request; marks no-shows; records walk-ins turned away; prints | [00 §4.6 M31] full; staff planning for donors runs here (M06 note); the check-in itself is DNR-01's (M14) |
| `centre_admin` [00 P8] | The same for every site of the centre, and the 14-day strip for staffing | M31 full |
| `centre_nurse`, `centre_physician` [00 P7] | Read the day view and the monitor to see who waits and who is next; open the staff donor record within their own rows | M31 read; M15 |
| `centre_moderator`, `centre_coordinator`, `centre_lab`, `centre_inventory` | No SCH-03 screen; pledges and cases are in MOD-02 and MOD-03. A person who also holds `centre_registrar`, like [00 P6], uses SCH-03 under that role | M31 none (Q-11) |
| `regional_coordinator` (V1), `support_agent` and the other platform roles | No SCH-03 screen; `support_agent` cancels at a donor's request in APT-03 (M06 note) | M31 none |
| Donors, requesters and families [00 P1, P2, P3, P4] | Ask the desk for a plan, a change or a cancellation by phone or in person; receive a confirmation or a plan slip | — |
| `system` | Moves today's new intents to "expected today", lapses unanswered requests, releases no-show notices after the close-out, erases unused "No record yet" fields | [02 §1.3] |

## 4. User stories

1. As a registrar [00 P6], I want today's planned arrivals for my site in one list, timed bookings in order and "any time" intents beside them, so that I know who to expect before the doors open.
2. As a registrar, I want to book a caller into a free time in under a minute, including a place kept for walk-ins when the time is today, so that phone callers are served as well as online bookers.
3. As a registrar at an intent site, I want to record a "Kelaman" plan for an elderly man who phoned, linked to his grandson's replacement case, so that we expect him and the case gets its credit.
4. As a registrar, I want to see whether each donor confirmed and whether our reminders reached them, so that I phone only those who did not answer.
5. As a physician [00 P7], I want to see who is waiting and in what order, so that donors with appointments are not left behind walk-ins.
6. As a registrar, I want to know when the walk-in cap is reached and have fair options for the next walk-in, so that the physician is not overloaded and nobody leaves without an alternative.
7. As a station director [00 P8], I want the next 14 days of planned arrivals against capacity, so that I can plan staff.
8. As a registrar, I want to accept or decline platelet appointment requests with alternatives, so that donors are not left waiting for an answer.
9. As a regular donor [00 P2] who prefers to phone, I want the registrar to move or cancel my booking, so that I do not need the app.
10. As the relative of a patient [00 P3] without a smartphone, I want the desk to give me a slip with my time, code and documents to bring, so that I come at the right time with the right papers.
11. Unhappy: as a registrar, I want to mark clear no-shows during the day and have a mark undone when the donor turns up after all, so that a late donor is not treated as absent.
12. Unhappy: as a registrar whose connection drops, I want this morning's printed list and a way to enter phone plans later, so that the desk keeps working.
13. Unhappy: as a registrar, I want a plan refused for a donor who cannot donate on that date, without seeing why, so that no medical detail reaches the desk and no place is wasted.
14. Unhappy: as a centre administrator, I want every staff-made plan to show who made it, how and at whose request, so that invented bookings and self-dealing are visible.

## 5. How it works

### 5.1 Entry points

- "Visits" (Tashriflar / Визиты) in the Blood Center Portal menu, with "Day view", "Arrival monitor" and "Requests to answer (N)". "Day view" opens on today at the user's first site in scope and is the default landing page of `centre_registrar`.
- Links from SCH-01 S5 ("Day view"), from DNR-01 after a check-in ("Back to today's list"), from RPT-05's close-out checklist ("Open plans", filtered), from SCH-04's result screen, and from DNR-09's contact entry "Agreed to come", which opens S4 pre-filled (DNR-09 BR-28).
- Tasks: a new appointment request (BR-19).

### 5.2 Main flow

1. In the morning the registrar opens S1 for her site and today: header counts, the "Any time today" band of intents and expected arrivals, the timed list of bookings, the requests to answer and the walk-in places by type (SCH-01). She prints the planned-arrivals sheet as the day's paper fallback (BR-26 (a)).
2. A donor phones. The registrar finds the person with S4's holder search, which is DNR-01's search, or, for a caller with no account and no record, types the name, number and language (BR-18). The walk-in policy of the visit date decides whether S4 makes a booking or an intent (BR-10); she picks the type and the date and, for a booking, a slot with free places from SCH-01.
3. SCH-03 checks the type, the date, the place, the person's next-eligible dates and other plans (BR-13, BR-14), records links (BR-15) and commits. The donor receives the confirmation through APT-04, or the registrar reads out or prints the plan slip (BR-17, BR-26 (c)).
4. Through the day she answers requested appointments in S5 (BR-19) and moves or cancels plans when donors ask (BR-20).
5. A planned donor arrives. "Check in" on the row, or the donor card scanned in DNR-01, opens DNR-01, which verifies the identity document and attaches the plan; the row and the monitor then show "Arrived" and the visit stage (`appointment.checked_in`, `walk_in_intent.arrived`, `pledge.arrived`).
6. Walk-ins are checked in through DNR-01 as unplanned visits; the monitor counts them against the walk-in cap (BR-25).
7. Nurses and physicians watch S2: who is waiting, in the suggested serving order (BR-24), who is in the visit and who has finished.
8. Once a slot is clearly past, the registrar marks absent appointment holders as no-shows (BR-21); intents simply wait.
9. At the end of the day RPT-05's close-out marks the remaining no-shows and lapses the remaining intents [02 §6.3 inv. 6]; the day becomes read-only in SCH-03 and the no-show notices go out (BR-22).

### 5.3 Alternative flows

- **A1 Walk-in-only site.** No staff-created plans (BR-10); S1 lists expected pledge visits only, and S2 works as usual.
- **A2 Intent site.** Staff create intents, which sit in "Any time today"; the daily intent cap never refuses them (BR-13).
- **A3 Caller with no account and no record.** A "No record yet" plan with name, number and language; no messages; the slip is read out or printed (BR-18).
- **A4 From the contact log.** DNR-09's "Agreed to come" opens S4 pre-filled, and the plan records the contact-log channel (BR-12).
- **A5 Walk-in cap reached.** The desk offers waiting, another day or "Turned away" (BR-25).
- **A6 Late arrival after a no-show mark.** DNR-01's same-day check-in attaches the appointment and undoes the mark (BR-22).
- **A7 Requested appointment.** Accepted into its slot or declined with alternatives in S5 (BR-19).
- **A8 Changes asked by the donor.** Moved, cancelled or converted from S3 (BR-20).
- **A9 The centre must cancel.** "Cancel for the centre" opens SCH-04; SCH-03 never cancels for the centre's reasons.
- **A10 Connection lost.** The paper route of section 8.
- **A11 V1.** Event-code days, the home questionnaire, queue tickets and mobile sessions (BR-28).

### 5.4 States and transitions

SCH-03 owns no [02] machine and adds no state or transition [00 §5.5 RF-3]. It commits these transitions of the `appointment` and `walk_in_intent` machines (owners APT-02 and APT-07) under their trigger columns, with the readings that Q-2 to Q-4 ask the owner of `02-lifecycles` to confirm:

| Transition | Meaning in SCH-03 | Who or what triggers | Rule | Side effects |
|---|---|---|---|---|
| `appointment: → booked` | Staff-created booking | `centre_registrar`, `centre_admin` | BR-10 to BR-17 | Place, pool and chair from SCH-01; APT-04 journey for account holders [personal, T] |
| `appointment: requested → booked` | Request accepted into its slot | `centre_registrar`, `centre_admin` | BR-19 | Pool decided then (SCH-01 BR-15); Notify donor [personal, T] |
| `appointment: requested → cancelled_by_centre` | Declined (`centre_cancellation.request_declined`) or lapsed (`centre_cancellation.request_lapsed`) | `centre_registrar`, `centre_admin`; `system` | BR-19 | Notify donor with alternatives [personal, T] |
| `appointment: booked, reminded or confirmed → rescheduled` | Moved at the person's request, `initiated_by` donor | `centre_registrar`, `centre_admin` | BR-20 | Successor appointment; links move; the old place is released (SCH-01 BR-17); Notify donor [personal, T] |
| `appointment: booked, reminded or confirmed → cancelled_by_donor` | Cancelled at the person's request (actor proposed, Q-2) | `centre_registrar`, `centre_admin` | BR-20 | Place released; late flag (ONB-05 BR-13); linked pledge visit → `pledge.withdrawn` [02 §6.1]; Notify donor [personal, T] |
| `appointment: booked, reminded or confirmed → no_show` | Marked by staff | `centre_registrar`, `centre_admin` | BR-21 | Notice after the close-out (BR-22); the linked pledge visit follows its own grace |
| `walk_in_intent: → declared`, then `declared → expected_today` at once when the date is today | Staff-created intent | `centre_registrar`, `centre_admin`; `system` | BR-10 to BR-17 | APT-04 reminders for account holders [personal, T] |
| `walk_in_intent: declared or expected_today → cancelled` | Cancelled at the person's request | `centre_registrar`, `centre_admin` | BR-20 | Leaves the planned arrivals |
| `walk_in_intent: declared → converted` | Turned into a booking at the person's request (actor proposed, Q-2) | `centre_registrar`, `centre_admin` | BR-20 | Links move to the new booking |

States read and how SCH-03 shows them:

| States read | Shown in SCH-03 as | Owner of the transitions |
|---|---|---|
| `appointment.booked`, `.reminded`, `.confirmed`; `walk_in_intent.declared`, `.expected_today`; `pledge.pledged`, `.confirmed` | Expected, with the BR-7 labels | APT-02, APT-04, APT-07, RSP-03 |
| `appointment.requested` | "Requested — no place held", in S5 only | APT-02, SCH-01 BR-18 |
| `appointment.checked_in`, `walk_in_intent.arrived`, `pledge.arrived` | Arrived, with the visit stage; a pledge visit that arrived at another connected centre shows "Arrived at another centre" | DNR-01, RSP-04 |
| `attendance.checked_in`, `.in_screening`, `.accepted`, `.in_collection` | "Waiting", "Screening", "Waiting for collection", "Collecting" | DNR-01 to DNR-04 |
| `attendance.completed`, `.under_collected` | "Finished — donation recorded" | DNR-04 |
| `attendance.aborted`, `.samples_only`, `.deferred_at_screening`, `.left_without_donating` | "Finished — no donation today"; a check-in recorded in error (`checked_in_in_error`) leaves every count | DNR-04 |
| `appointment.completed`, `pledge.credited` | Finished, as the attendance; "Credited" on the pledge row | [02 §6.1], MOD-03 |
| `appointment.no_show`, `walk_in_intent.lapsed`, `pledge.no_show` | "Did not come" | SCH-03, RPT-05, MOD-03 |
| `appointment.cancelled_by_donor`, `.cancelled_by_centre`, `walk_in_intent.cancelled`, `pledge.withdrawn`, `pledge.released` | "Cancelled", with by whom and the code's text, under a history filter | APT-03, SCH-04, RSP-03, `system` |
| `appointment.rescheduled`, `walk_in_intent.converted` | "Moved to DD.MM.YYYY HH:MM" | APT-03, APT-07, SCH-03 |
| `centre.onboarding`, `.active`, `.suspended`; `site.active`, `.temporarily_closed`, `.closed`; `account.suspended`, `.banned`, `.pending_deletion` | Caps on actions (BR-3, BR-11) | ONB-01, ONB-03, USR-04, ACC-06 |

Computed labels, not [02] states:

| Label | Meaning | Rule |
|---|---|---|
| "Confirmed", "Not confirmed", "Not asked yet" | Whether the holder has confirmed the plan | BR-7 |
| "Late", "No-show can be marked" | Past the on-time limit; past the no-show threshold | BR-7, BR-21 |
| "Appointments due", "In order of arrival" | The two bands of the serving order | BR-24 |
| "Walk-in cap reached" | The ONB-05 BR-15 cap is reached today | BR-25 |
| "No record yet" | A plan holder known only by a typed name and number | BR-18 |

### 5.5 Screens and key UI elements

- **S1 Day view.** Site picker (sites in scope), date picker with "Today" and "Tomorrow", and the 14-day strip (BR-9). Header counts (BR-5), one search box (BR-8) and filters. Sections: "Requests to answer (N)" (link to S5), "Any time today" (intents and expected arrivals), the timed list, "Still attachable" and, under a filter, cancelled, moved and finished plans. Row actions by role: "Check in" (opens DNR-01 with the plan selected), "Open" (S3), "Call" (OUT-02 in-app dialler, purpose `own_commitment`), "Move", "Cancel at the person's request", "Mark no-show", "Print slip". Page actions: "New plan" (S4), "Mark no-shows", "Print" (S6) and "Cancel for the centre" (opens SCH-04 for the roles that hold it). Empty: "No plans for this day. Walk-ins are always welcome." Error: "Plans could not be loaded; nothing has changed", with the last loaded time.
- **S2 Arrival monitor.** Today at one site: "Walk-ins today: N of CAP" and counts of waiting, in the visit, finished and expected; four columns, "Waiting" (bands "Appointments due" and "In order of arrival", BR-24), "In the visit", "Finished" and "Expected, not arrived", each row with time, name, type, plan badge and time in stage; a type filter; "Turned away" (BR-25); the banner "Not live — last updated HH:MM:SS" (BR-23). No phone numbers. A row opens the staff donor record (DNR-09) within the viewer's rows.
- **S3 Plan panel.** Everything BR-6 lists; the transition history with actor, role, channel and time; NTF-01's delivery labels for each message about the plan; actions "Move", "Cancel at the person's request", "Convert to a booking", "Mark no-show", "Running late until HH:MM", "First plasma donation" (PL bookings at chair sites), "Link to an account" ("No record yet" plans) and "Print slip".
- **S4 New plan.** Holder: a search that runs DNR-01's search (donor card QR, phone, donor number, document or name in either script), or the "No record yet" fields (BR-18). Plan kind from the policy (BR-10); type; date (the 14-day strip and a calendar); for bookings the slots with free places per pool from SCH-01, today's walk-in places marked "Kept for walk-ins (today only)"; links (BR-15); the eligibility answer (BR-14); channel ("By phone", "At the desk"). "Save" shows "Booked for DD.MM.YYYY at HH:MM" or "Planned for DD.MM.YYYY" with "Print slip" and the slip text to read out, or "Not saved, try again".
- **S5 Requests to answer.** Requested appointments of the sites in scope with slot, type, links, holder line and "Answer by HH:MM"; "Accept" (unavailable without a free place, saying why) and "Decline" (alternatives offered, BR-19).
- **S6 Print.** Kind (planned arrivals, contact sheet, plan slip), date (today or tomorrow) and, for the contact sheet, a purpose and a step-up confirmation (BR-26).

## 6. Business rules

**Scope**

- **BR-1 Who and where.** SCH-03 works on one site and one date at a time, for the sites in the user's role scope [00 §4.7 SG-6]: `centre_registrar` and `centre_admin` hold [00 §4.6 M31] full, `centre_nurse` and `centre_physician` read; other roles have no SCH-03 screen. Role and scope are checked at every action. SCH-03 is served in the Blood Center Portal on a desk computer, tablet or phone browser, never in the donor bot, the mini app or the staff bot (ACC-07 BR-29; Q-9).
- **BR-2 What SCH-03 decides.** SCH-03 decides the day view, the planned-arrivals list, the arrival monitor and its serving order, staff-created bookings and intents, decisions on requested appointments, changes made at the person's request, staff no-show marks and the desk's handling of the walk-in cap. It reads and never edits capacity, slots, pools and chair assignments (SCH-01); walk-in policy, caps, booking window, intake hours and donor texts (ONB-05); hours (ONB-02, SCH-01 BR-19); offered types (SHD-03 BR-6); next-eligible dates (RUL-02); pledges (RSP-03, MOD-03); cases (SHD-06); attendance states (DNR-01 to DNR-04); person flags (DNR-09). It never identifies or checks in a person (DNR-01), records screening or outcomes (DNR-02 to DNR-04), cancels for the centre (SCH-04), sends reminders (APT-04) or closes a day (RPT-05).
- **BR-3 Centre, site and switch states** (ACC-07 BR-17). In `centre.onboarding` the day view is empty and plans are refused with "Not available until your centre goes live". In `centre.suspended` SCH-03 is read-only: no plan, decision, change or no-show mark; plans stay valid for `centre.suspension_grace_days` and SCH-04 then cancels them [02 §15.4]. While `site.temporarily_closed` covers a date, no plan is made for it and DNR-01 checks nobody in. A `site.closed` site shows its history only. The capability policy (CTR-05) and CFG-06 switches cap every action [00 §4.7 SG-7] and never move a plan [02 R-7]; at MVP no CFG-06 switch covers staff-created plans.

**Planned arrivals**

- **BR-4 What a day holds.** For site S and date D: (a) appointments of S on D in `appointment.booked`, `appointment.reminded` or `appointment.confirmed`, and their later states as history; (b) `appointment.requested` of S on D, in S5 only, labelled "Requested — no place held" [02 §6.1]; (c) walk-in intents of S on D in `walk_in_intent.declared` or `walk_in_intent.expected_today`, and their later states as history; (d) expected arrivals: pledge visits planned at S on D in `pledge.pledged` or `pledge.confirmed` that no appointment or intent serves, as at walk-in-only sites (ONB-05 BR-9), and their later states; (e) "Still attachable": intents of S that lapsed no more than `walk_in_intent.attach_window_days` before D and pledge visits of S still inside `pledge.arrival_grace_days`, which DNR-01 may still attach. Unplanned walk-ins appear only on the monitor, from check-in. Plans of other sites never appear, even of the same centre (ONB-03 BR-8).
- **BR-5 Order and counts.** Timed rows sort by slot start: the arrival window at simple sites, the start time at chair sites (SCH-01 BR-8, BR-11). Intents and expected arrivals sit in "Any time today", intents with `donor_confirmed` first [02 §6.2], then by declaration time. Header counts: planned per kind, confirmed, arrived, not yet arrived, did not come, cancelled today, walk-ins and the cap (BR-25), turned away and, from SCH-01, free places by type and pool, walk-in places, walk-in bands and slots "Over capacity by N" (SCH-01 BR-20, BR-27). Filters: kind, state group, type, pool, link kind, confirmation label, flag and source.
- **BR-6 What a row shows.** Only what the desk needs [00 §4.7 SG-8]: time or "Any time"; the holder's name in the script of the staff language (LOC-02 BR-10), as initials for public figures and staff (DNR-09 BR-26); donor number, "Centre record" or "No record yet"; the phone masked as DNR-09 BR-12 sets; donation type; plan kind and plan code; state; the confirmation label (BR-7); the flags "Verify at desk", "First plasma donation", DNR-09's interpreter or "Needs assistance at the desk" marker (DNR-09 BR-25), "Running late until HH:MM" and "Checked in at another site today"; links as codes (request, case, and event from V1), with "Request ended" or "Request rejected" when that happened (SCH-01 E-19); the pool and, at chair sites, the assigned chair, for staff only (SCH-01 BR-12); source and channel; NTF-01's delivery label of the last message about the plan; the visit stage once checked in (BR-23). Rows never show blood group, eligibility or deferral detail, reasons, results, reliability (SAF-04), anything about the patient of a linked request, or DNR-09 notes.
- **BR-7 Confirmation and lateness labels.** "Confirmed": `appointment.confirmed`, an intent with `donor_confirmed`, `pledge.confirmed`. "Not confirmed": `appointment.reminded`, which [02 §6.1] shows on the monitor as unconfirmed. "Not asked yet": `appointment.booked` before the confirmation request. "Late": the on-time limit passed without a check-in, the on-time limit being the end of the arrival window at simple sites and in SCH-01 own-places time, and the start time plus `appointment.late_arrival_grace_minutes` at chair sites. "No-show can be marked": BR-21's threshold has passed. Intents and expected arrivals are never "Late".
- **BR-8 Search.** One box searches the plans of the selected site from today minus `arrivals.search_history_days` to the end of SCH-01's generation horizon, by plan code, request code, case code, event code (V1), donor number, full phone number in any accepted format compared in E.164 [03 §5], or name compared on whole name parts across scripts and spelling variants (LOC-02 BR-14, BR-17). Results group by date. There is no prefix search and no search of other sites or of the registry, which belong to DNR-01 and OUT-02. Because a search reads only the site's own plans it shows no purpose prompt; it is audited (BR-27).
- **BR-9 14-day strip.** For each of the next 14 dates: the reception hours or "Closed"; appointments per type and pool against places; intents against `walk_in_intent.daily_cap_count`; expected arrivals; requests waiting; slots over capacity. Counts only, never names.

**Staff-created plans**

- **BR-10 Which plan the policy allows.** The walk-in policy in force on the visit date (ONB-05 BR-3 (e), BR-9) decides: "Slots", a staff-created booking; "Walk-in intent plus walk-in", a staff-created intent; "Walk-in only", none, and S4 shows the reception hours and "Walk-ins are always welcome". Staff never create an intent for a "Slots" date or a booking for an intent date.
- **BR-11 The holder.** A plan belongs to (a) an account holder found by DNR-01's search or the donor card QR (DPR-03); (b) a centre record without an account: a desk record (DNR-01) or a record this centre imported (DNR-07), claimed or not; or (c) "No record yet" (BR-18). Refused with "This person can still walk in" [02 §10.1.2 inv. 4]: an account in `account.suspended`, `account.banned` or `account.pending_deletion` [02 §15.2] and, from V2, a pre-member account (LCY-05). Refused with "A death report is open for this person": a person whose DNR-09 death report is "Reported" or "Verified" (DNR-09 BR-21). Refused with "Plan your own visit in the donor portal": the acting staff member's own account or record (proposed extension of [00 §4.7 SG-2], Q-12). A cooling-off sanction does not block a staff-created plan (SAF-04 BR-18), and identity level 0 is enough [00 §4.2].
- **BR-12 Only at the person's request.** Staff create, move or cancel a plan only when the person asked, by phone or at the desk, or after DNR-09's "Agreed to come" (DNR-09 BR-28), never speculatively. Each records the staff account, role and scope, the channel (`staff_phone`, `staff_desk` or `staff_contact_log`) and "at the person's request", as acting on behalf [00 §4.7 SG-9]. Nobody records a pledge, a consent or a confirmation for the person (SG-9; Q-3).
- **BR-13 Type, date and place.** The type must pass SHD-03 BR-6 at S on D and is never AUT; GRN and MCA are planned by staff only (SHD-03 BR-8). D must have reception hours (SCH-01 BR-19); otherwise S4 offers the next three reception days. A booking needs a generated, bookable slot of the type whose start has not passed (SCH-01 BR-16, BR-23), on any date of the generation horizon, bound neither by the booking window and lead time (ONB-05 BR-12) nor by "Online booking paused" (SCH-01 BR-20 (e)); for today it may take a place withheld for walk-ins, for a later date it may not (SCH-01 BR-16); it needs no approval (SCH-01 BR-18) and never uses a walk-in band or a slot over capacity (SCH-01 BR-20, BR-27), except a paper back-entry (section 8). An intent needs D from today to `walk_in_intent.planning_horizon_days` as the centre sets it (ONB-05 BR-35); it is accepted above `walk_in_intent.daily_cap_count` and counted (ONB-05 BR-14).
- **BR-14 Eligibility and other plans.** For holders (a) and (b), RUL-02 gives the hard and soft dates of the type, counting the person's other open plans and pledge visits as provisional donations ([02 §8.2]; [02 §6.3 inv. 1]). A date before the hard date is refused with "Not eligible for TYPE on DD.MM.YYYY; earliest DD.MM.YYYY", or with "Deferred: the issuing centre can explain" for an undated deferral or another centre's deferral under the `OD-05` default; no reason is ever shown (Health Law 265-I Art. 45; PRV-02). A date between the hard and soft dates is accepted with "Verify at desk" ([01 §1.5] R-OVR-03). A second open intent on one date, or a second open appointment in one time slot, is refused naming the existing plan, with "Move it instead" (BR-20) [02 §6.3 inv. 1]. Holders (c) are not checked and carry "Verify at desk".
- **BR-15 Links and pool.** A plan carries at most one link of each kind [02 §6.3 inv. 3]: an open pledge visit of the holder planned at S, whose planned date the plan takes (RSP-03 owns changes to that date); a replacement case by its case code (SHD-06, MOD-02), for any holder; from V1 a centre event code of S (SHD-07). Staff never create a pledge or an invitation pledge for the person (BR-12). A plan with a request or case link outside the site's intake hours (ONB-05 BR-30) is accepted with a warning. SCH-01 BR-15 decides the pool at the commit, and the plan never changes pool afterwards.
- **BR-16 First plasma donation.** On a PL booking at a chair site the mark starts as SCH-01 BR-12 derives it from the ledger. A `centre_registrar` or `centre_admin` may set or clear it, for example when the donor shows proof of plasma donations at a centre not on Bedonor (SCH-01 Q-9); the change is audited, and SCH-01 BR-12 changes the chair hold at once, re-assigning chairs or leaving the slot over capacity (SCH-01 BR-24, BR-27).
- **BR-17 Commit, first state and messages.** The plan and every check commit together or not at all ("Not saved, try again", [00 §5.3 DP-1]); a repeated submission of the same form creates one plan. A booking enters `appointment.booked`, never `appointment.confirmed`, because a fresh booking counts as confirmation only when the holder makes it (proposed reading of [02 §6.1], Q-3); APT-04 then sends the booking confirmation and, inside `appointment.confirm_request_hours_before`, the confirmation request with it (`appointment: booked → reminded`). An intent enters `walk_in_intent.declared` and, for today, `walk_in_intent.expected_today` at once. Holders (a) receive the confirmation in their language [personal, T]; holders (b) and (c) receive no message, because a number that staff typed never receives a `personal` message (NTF-01 BR-11; Q-6), and S4 offers the plan slip (BR-26 (c)).
- **BR-18 "No record yet" plans.** For a caller with no account and no centre record, staff type the given name and surname (1-60 characters each, any script, normalised by LOC-02), a phone number (+998 mobile or landline, or a foreign number, stored in E.164 [03 §5]) and the language the person reads (uz-Latn, uz-Cyrl, ru or en); no PINFL, document, date of birth or health data. The plan shows "No record yet — no messages". A phone number holds at most `arrivals.unlinked_plans_per_phone_max_count` open "No record yet" plans at the centre, and one name, number and date at most one plan, so relatives sharing a household phone keep separate plans [03 U5]. "Link to an account" moves the plan to an account before the visit when the account's verified number equals the typed number and the names match at `spelling_variant` or better (LOC-02 BR-13); APT-04's journey then starts and the typed fields are dropped. At check-in DNR-01 attaches the plan to the person record it finds or creates with consent, and the typed fields are dropped (proposed to DNR-01, Q-5). Calls about the plan and SCH-04's cancellations reach the holder by phone only (Q-8). If the plan ends without an attendance, its typed fields are erased `arrivals.unlinked_holder_retention_days` after it ends; counts remain.

**Requests and changes at the person's request**

- **BR-19 Requested appointments.** S5 lists the `appointment.requested` of the sites in scope with "Answer by", the earlier of the request time plus `appointment.request_response_hours` and the slot start (proposed, Q-4). "Accept" books the requested slot when SCH-01 BR-16 allows, the pool being decided then (SCH-01 BR-15), and the donor is told [personal, T]; without a free place "Accept" is unavailable and says why. "Decline" needs a code: `centre_cancellation.request_declined`, whose CFG-07 explanation the donor reads, or, from V1 for SCH-02's group caps, `centre_cancellation.blood_group_prioritisation`; it offers up to three free times of the type at S or at another active site of the centre as one-tap alternatives [personal, T]. Declining for blood group without an explanation is impossible [00 §4.6 note M31]. At "Answer by" `system` lapses the request with `centre_cancellation.request_lapsed` and alternatives [personal, T]. Each new request gives the site's `centre_registrar`s a Task.
- **BR-20 Changes at the person's request.** At the holder's request a `centre_registrar` or `centre_admin` may: (a) move an appointment to another slot of S chosen under BR-13 and BR-14 (`appointment: → rescheduled`, `initiated_by` donor; the successor starts in `appointment.booked`, or in `appointment.confirmed` inside the confirmation window, and takes the links and event code [02 §6.1]); a move is never a late cancellation; (b) cancel an appointment (`appointment: → cancelled_by_donor`) with a `donor_cancellation` code chosen with the person, `not_stated` by default; it is late inside the notice (ONB-05 BR-13); a linked pledge visit becomes `pledge.withdrawn`, and a person who wants to keep the pledge is moved under (a) instead [02 §6.1]; (c) cancel an intent (`walk_in_intent: → cancelled`) with a `donor_cancellation` code, a linked pledge visit following RSP-03's rule for a cancelled plan; a new date is a new intent carrying the same links; (d) convert a declared intent into a booking when S publishes slots on its date (`walk_in_intent: declared → converted`), the links moving to the booking. (b) and (d) are allowed by [00 §4.7 SG-9] and the M06 note, while [02 §6.1] and [02 §6.2] list only the donor, `support_agent` and `system` as their triggers (Q-2). A move to another site is a cancellation and a new plan there, within the user's scope. Account holders receive APT-03's change confirmation [personal, T]. Changes for the centre's reasons belong to SCH-04.

**No-shows**

- **BR-21 Marking no-shows.** From the later of the slot start plus `appointment.no_show_after_minutes` and the end of the arrival window where there is one, a `centre_registrar` or `centre_admin` may mark an appointment in `appointment.booked`, `appointment.reminded` or `appointment.confirmed` as `appointment.no_show`, one by one or with "Mark no-shows", which lists the eligible rows by name for one confirmation. The bulk list leaves out rows "Running late until HH:MM" before that time and rows "Checked in at another site today", which can still be marked one by one. No code is recorded (CFG-07 BR-1). Intents are never marked; they lapse at the close-out [02 §6.2]. Pledge visits without a plan are MOD-03's and RPT-05's. RPT-05's close-out marks the remaining appointments [02 §6.3 inv. 6], and a linked pledge visit follows its own grace [02 §6.1].
- **BR-22 Corrections and the notice.** Before the close-out is signed, a no-show is undone only by the person's check-in in DNR-01 that day, which attaches the appointment (`appointment: no_show → checked_in`), whether the person was at the site unattached, arrives late or is back-entered from paper (proposed reading of [02 §6.1], Q-2). After the close-out the mark is final: a visit proven later is back-entered under DNR-04's correction rules with a second approver [00 §4.4 Second approver], the appointment stays `appointment.no_show`, and from V1 SAF-04 voids its reliability event (SAF-04 BR-9). The no-show notice [personal, T] (a neutral "We missed you" with a rebooking link, its key flagged `hold_in_quiet_hours`) is released at the close-out signature or, if the day is still open, with the next-day repetition of the close-out reminder (`attendance.closeout_reminder_hours`), for staff and close-out marks alike; NTF-01 drops it if the appointment has left `appointment.no_show` (NTF-01 BR-27). Holders (b) and (c) receive none.

**Arrival monitor**

- **BR-23 Monitor.** For S today, kept up to date, with "Not live — last updated HH:MM:SS" when no update has arrived for `arrivals.monitor_stale_seconds`: (a) "Waiting": attendances in `attendance.checked_in`, in BR-24's order, with the time since check-in; (b) "In the visit": "Screening" (`attendance.in_screening`), "Waiting for collection" (`attendance.accepted`, by acceptance time, with the type) and "Collecting" (`attendance.in_collection`), with time in stage; (c) "Finished": "Donation recorded" for `attendance.completed` and `attendance.under_collected`, "No donation today" for `attendance.aborted`, `attendance.samples_only`, `attendance.deferred_at_screening` and `attendance.left_without_donating`, never the outcome itself, a reason or a deferral (Health Law 265-I Art. 45; [02 R-12]); a check-in recorded in error leaves every count; (d) "Expected, not arrived": today's planned arrivals not yet checked in, with the BR-7 labels and, from V1, "Questionnaire done" (APT-05). The monitor is a staff screen and is never shown on a public display; queue boards are SCH-06's (V1).
- **BR-24 Serving order.** "Waiting" has two bands, a suggestion that staff may depart from because the physician and the free chairs decide who is called: "Appointments due", appointment holders whose slot has started and who checked in by the on-time limit (BR-7), by slot start and then check-in time; and "In order of arrival", everyone else by check-in time: intent holders, pledge and case donors, unplanned walk-ins, appointment holders whose slot has not started yet, and appointment holders who checked in after the on-time limit, marked "Late". An early appointment holder moves into "Appointments due" when the slot starts. "Next" is the first of "Appointments due", else the first of "In order of arrival". No band ever depends on blood group, sex, paid basis, reliability or public-figure status.
- **BR-25 Walk-in cap.** S2 shows "Walk-ins today: N" and, when `site.walk_in_daily_cap_count` is set, "of CAP", counting as ONB-05 BR-15 defines. At the cap the desk sees "Walk-in cap reached", and for each further person with no plan, request code or case code the registrar agrees with the person on one of: (1) check in anyway (DNR-01), joining "In order of arrival" after being told how many are waiting ahead; (2) a staff-created plan for another day (BR-10); (3) "Turned away", which records an anonymous count (site, date, time, reason `walk_in_cap_reached` or `after_last_arrival`, optional type) and checks nobody in [02 §7.1]. `after_last_arrival` serves people who come after the day's last arrival time (ONB-02), cap or not. Nobody is refused automatically; people with a plan or code are never counted or turned away under the cap; a person under a platform restriction is a walk-in like anyone ([02 §15.1] CS-6).

**Printouts, audit and V1**

- **BR-26 Printouts.** Each is audited and carries no health data, eligibility or deferral detail, blood group or notes [00 §5.3 DP-5]. (a) "Planned arrivals" for today or tomorrow: time, name, donor number or "No record yet", type, plan kind and code, link codes, flags and the masked phone, with an empty column for the paper check-in time and blank "Phone plans", "Changes by phone" and "Turned away" sections for the paper route (section 8); watermarked with the printing person's name and time and printed in their staff language (LOC-01 BR-13). (b) "Contact sheet" for today or tomorrow: as (a) with full phone numbers, offered only to `centre_registrar` and `centre_admin` after a purpose ("Phone donors about a closure or delay" or "Paper fallback") and a step-up confirmation [00 §2.13 Step-up confirmation], printed with "Destroy after the close-out of DD.MM.YYYY"; it is the paper route that ONB-02, ONB-03 and SCH-01 assume and is proposed as an exception to DNR-09 BR-12 (Q-7); until that is accepted, (b) prints masked numbers. (c) "Plan slip" for one holder, in the holder's language: plan code and its QR, site name, address and landmark, date, time or "any time during reception hours", type, what to bring (ONB-05 BR-17), the centre's published phone and "Walk-ins are always welcome".
- **BR-27 Concurrency, audit and the close-out.** Each action is checked against the plan's state at its commit [02 R-4]: if the plan moved, "This plan changed: STATE at HH:MM" appears and the row refreshes; the first committed booking takes a last place (SCH-01 BR-16). Audited with actor, role, scope, channel and time (PRV-03; [00 §4.7 SG-13]): opening a site-day, searches (counts, never the query text), opening a plan, every transition this PRD commits, links to accounts, first-plasma marks, "Running late" notes, turned-away records and printouts (kind, dates, purpose). Plans are never deleted; history is kept as transitions [02 R-2]. Once RPT-05's close-out of S on D is signed, that day is read-only in SCH-03.
- **BR-28 V1 hooks.** (a) Event codes: a filter and counts per code; DRV-05's host counter and DRV-08's "Today's list" read SCH-03's registrants, and organisation-lead bookings (DRV-04) show the source `org_lead`. (b) APT-05: "Questionnaire done" on expected arrivals. (c) SCH-06 and APT-08: queue tickets and wait estimates replace BR-24's suggestion with the ticket order, still serving appointment holders first. (d) SCH-05 and SCH-07: a mobile session has its own day view under its designated site, and its offline roster is taken from its planned arrivals. (e) SAF-04 reads the no-show marks with actor and time; SCH-03 never shows reliability.

**Configurable parameters.** `appointment.late_arrival_grace_minutes` is proposed for [02 §16.4] and the `arrivals.*` parameters for a new [02 §16] subsection (Q-1). They are seeded; once CFG-03 open question 11 is settled, a `platform_admin` changes them through CFG-03 within these ranges, audited.

| Parameter or setting | Default | Who can change (range) |
|---|---|---|
| `appointment.late_arrival_grace_minutes` (proposed) | 15 minutes | `platform_admin` (0-60) |
| `arrivals.unlinked_plans_per_phone_max_count` (proposed) | 3 | `platform_admin` (1-10) |
| `arrivals.unlinked_holder_retention_days` (proposed) | 30 days | `platform_admin` (7-90) |
| `arrivals.search_history_days` (proposed) | 31 days | `platform_admin` (7-92) |
| `arrivals.monitor_stale_seconds` (proposed) | 60 seconds | `platform_admin` (30-300) |
| Read only: `appointment.no_show_after_minutes`, `appointment.request_response_hours`, `appointment.confirm_request_hours_before`, `appointment.short_notice_hours`, `walk_in_intent.attach_window_days`, `walk_in_intent.planning_horizon_days` [02 §16.4]; `appointment.cancellation_notice_hours` (centre setting, ONB-05 BR-13); `pledge.arrival_grace_days` [02 §16.2]; `attendance.closeout_reminder_hours` [02 §16.5]; `centre.suspension_grace_days` [02 §16.7]; `walk_in_intent.daily_cap_count`, `site.walk_in_daily_cap_count`, `appointment.booking_window_days`, `appointment.min_lead_hours` (ONB-05, proposed); `capacity.generation_horizon_days` (SCH-01, proposed) | As their owners set | — |

## 7. Data

Visibility: **D** the desk roles (`centre_registrar`, `centre_admin`) of the site; **M** the medical roles (`centre_nurse`, `centre_physician`), read only; **H** the holder, through their own plan in APT-02 and APT-07 or the slip.

| Field | Type | Required | Validation / allowed values | Notes (PII? visible to whom?) |
|---|---|---|---|---|
| Site and date | ONB-03 site; date | Yes | Sites in scope (BR-1); dates of BR-8 | D, M |
| Plan kind | `appointment`, `walk_in_intent`, `expected_arrival` (proposed keys) | System | BR-4 | D, M |
| Plan code | The owner's code and QR (APT-02, APT-07; RSP-03 for expected arrivals) | System | Searchable (BR-8) | D, M, H |
| Time | Slot start and end, or "Any time" | System | SCH-01 slots; Tashkent time | D, M, H |
| Donation type | SHD-03 code | Yes | BR-13; never AUT | D, M, H |
| State | `machine.state` | System | [02 §6], [02 §4] | D, M, H |
| Confirmation and lateness labels | Derived | System | BR-7 | D, M |
| Holder kind | `account`, `centre_record`, `no_record_yet` (proposed keys) | System | BR-11 | D, M |
| Holder name | `person_name_dual` for kinds (a) and (b); typed given name and surname for kind (c) | Yes | 1-60 characters per part, LOC-02 normalisation | Personal; D, M; initials for public figures and staff (DNR-09 BR-26) |
| Donor number | DPR-03 | Kind (a) | — | Personal; D, M |
| Phone | E.164 | Typed for kind (c); otherwise from the person's binding or record | +998 mobile or landline, or a foreign number [03 §5] | Personal; D, masked (DNR-09 BR-12); in full only on the contact sheet (BR-26 (b)) |
| Language | `uz-Latn`, `uz-Cyrl`, `ru`, `en` | Kind (c) | LOC-01 | Slip language |
| Flags | "Verify at desk" (derived); "First plasma donation" (yes or no, PL); DNR-09 marker; "Running late until" (HH:MM, not after the day's last reception time); "Checked in at another site today" (derived) | As applicable | BR-6, BR-14, BR-16, BR-21 | D, M; the DNR-09 marker only as DNR-09 BR-25 allows |
| Links | Pledge visit (request code); case code; event code (V1) | 0..1 each | BR-15 | D, M; codes only |
| Pool and chair | SCH-01 BR-15 pool; chair C01-C60 | System | SCH-01 BR-12 | D; the chair never to H |
| Source | Actor role; channel `web`, `donor_bot`, `mini_app`, `staff_phone`, `staff_desk`, `staff_contact_log`, `org_lead` (V1), `sms_ussd` (V2) | System | BR-12 | D |
| At the person's request | Yes, with the staff actor | Staff actions | BR-12 | D; audit |
| Change reason | `donor_cancellation` code (BR-20); `centre_cancellation.request_declined`, `request_lapsed` or, from V1, `blood_group_prioritisation` (BR-19) | For those transitions | CFG-07 | D; H reads the code's text |
| Decline alternatives | Up to three slot references | Optional | Free and bookable at the commit | H |
| No-show mark | Actor, time, single or bulk | System | BR-21 | D; SAF-04 (V1) |
| Visit stage | Derived from `attendance` | System | BR-23 | D, M |
| Last message status | NTF-01 delivery label | System | — | D |
| Turned-away record | Site, date, time, reason (`walk_in_cap_reached`, `after_last_arrival`), optional type, recorder | Yes | BR-25 | Not personal; D; RPT-01 |
| Printout record | Kind, site, dates, purpose, printer, time | System | BR-26 | Audit |

**Reference data:** SHD-03 types, flags and BR-6; SCH-01 slots, places, pools, walk-in bands and chairs; ONB-05 policy, caps, intake hours and donor texts; ONB-02 hours and last arrival time; ONB-03 sites and states; the CFG-07 families `donor_cancellation` and `centre_cancellation`; DNR-09 flags; LOC-02 tables; NTF-01 delivery labels.

**Seeded data at MVP:** the CFG-07 seed with the codes above; the five proposed parameters with the defaults of section 6; the two turned-away reasons (proposed, Q-10). Every SCH-03 screen ships at MVP.

## 8. Edge cases and error handling

| # | Scenario | Expected behaviour / business handling |
|---|---|---|
| E-1 | Two registrars book the last place of a slot at once | The first commit wins; the other sees "This time has just been taken" and the next free times (SCH-01 BR-16) |
| E-2 | A registrar moves a booking that the donor cancelled in the bot a moment before | Refused with "This plan changed: Cancelled by donor at HH:MM" (BR-27) |
| E-3 | "Save" pressed twice | One plan (BR-17) |
| E-4 | A donor booked at site A checks in at site B of the same centre | B's check-in is unplanned apart from pledge and case links (DNR-01); A shows "Checked in at another site today" and leaves the row out of bulk marking; at the close-out it becomes `appointment.no_show`, exempt as `attended_elsewhere` from V1 (SAF-04) |
| E-5 | A donor with tomorrow's booking walks in today and donates | Served as a walk-in (DNR-01); after the recorded donation `system` cancels tomorrow's booking with `not_eligible_on_date` [02 §6.3 inv. 7] |
| E-6 | An intent holder comes a day late | Listed under "Still attachable"; DNR-01 attaches the intent (`walk_in_intent: lapsed → arrived`) inside `walk_in_intent.attach_window_days` |
| E-7 | A donor arrives after being marked a no-show that day | DNR-01 attaches the appointment (`no_show → checked_in`); no notice is sent (BR-22) |
| E-8 | A donor proves a visit after the close-out was signed | The appointment stays `appointment.no_show`; DNR-04's correction with a second approver; SAF-04 voids the event from V1 (BR-22) |
| E-9 | An appointment holder arrives long before the slot | "In order of arrival" until the slot starts, then "Appointments due" (BR-24) |
| E-10 | An appointment holder arrives after the on-time limit | Attached (`appointment.checked_in`), never a no-show, served "In order of arrival" and marked "Late" (BR-24) |
| E-11 | The walk-in cap is reached and more walk-ins arrive | The three options of BR-25; never an automatic refusal |
| E-12 | A person with a case or request code arrives after the cap | Checked in normally and not counted as a walk-in (ONB-05 BR-15) |
| E-13 | No cap is set | Count only, no banner (BR-25) |
| E-14 | A caller is not eligible on the date asked | Refused with the earliest date and no reason; the registrar can plan that date (BR-14) |
| E-15 | The later date comes from a self-reported donation | Accepted with "Verify at desk" (BR-14) |
| E-16 | Another centre's undated deferral | "Deferred: the issuing centre can explain" (`OD-05` default) |
| E-17 | The person already holds an intent that day or a booking in that slot | Refused naming the plan, with "Move it instead" (BR-14) |
| E-18 | The account is suspended, banned or pending deletion, or a death report is open | Refused; "This person can still walk in" except for the death report (BR-11) |
| E-19 | A registrar tries to plan their own visit | Refused (BR-11) |
| E-20 | A caller with no account and no record | A "No record yet" plan; no messages; the slip is read out (BR-18) |
| E-21 | Two relatives share one phone and come together | Two "No record yet" plans with different names on one number, within the per-phone limit (BR-18) |
| E-22 | A "No record yet" caller registers before the visit | "Link to an account" when number and name match; otherwise DNR-01 attaches the plan at check-in (BR-18) |
| E-23 | A walk-in-only site | No "New plan"; hours shown; expected pledge visits listed (BR-10, A1) |
| E-24 | The site moves from intents to "Slots" while staff-made intents exist on later dates | The intents stay valid (ONB-05 BR-10); the donor converts in APT-07 or asks the desk (BR-20 (d)) |
| E-25 | The date is a day off, closed or beyond the planning horizon | Refused with the next reception days (BR-13) |
| E-26 | GRN, MCA or AUT | GRN and MCA are planned by staff only; AUT is never planned (BR-13) |
| E-27 | "Online booking paused" on the date | Staff can still book (BR-13) |
| E-28 | A slot is over capacity | "Over capacity by N"; S4 does not offer it; only a paper back-entry may add to it (BR-13; SCH-01 BR-27) |
| E-29 | A staff booking for tomorrow looks for a place kept for walk-ins | Not offered; walk-in places are for today only (BR-13) |
| E-30 | A requested slot fills before acceptance | "Accept" unavailable; decline with alternatives or let it lapse (BR-19) |
| E-31 | A requested slot starts before anyone answers | The request lapses at the slot start with alternatives (BR-19; Q-4) |
| E-32 | A pledge's request ends while its visit is expected | The visit is released [02 §15.3] and leaves the expected arrivals; a plan linked to it stays as an ordinary visit |
| E-33 | Invitees booked replacement places and the request is then rejected | The plans stay in the replacement pool; rows show "Request rejected" (SCH-01 E-19) |
| E-34 | A family member arrives with a request code but no case is open yet | DNR-01 checks the person in; MOD-02 opens or links the case; SCH-03 never creates a pledge for them (BR-15) |
| E-35 | Public figure, staff member, or a person who needs sign language | Initials; "Needs assistance at the desk" only (DNR-09 BR-25, BR-26) |
| E-36 | The account is merged or deleted while plans exist | [02 §15.2] moves or ends the plans and the rows update; nothing ended is restored later ([02 §15.1] CS-4) |
| E-37 | The donor's number is dormant or marked foreign | The plan is allowed; NTF-01 holds messages; the row shows "Waiting for the person to confirm their number" |
| E-38 | Centre suspended or site temporarily closed | Read-only, or no plan on the closed dates (BR-3) |
| E-39 | The registrar's scope is removed during the shift | The next action is refused and the site leaves the picker [00 §4.7 SG-6] |
| E-40 | The close-out is signed while staff mark no-shows | Refused with "The day is closed out" (BR-27) |
| E-41 | A name typed in Cyrillic for a record held in Latin; a partial name | Found under "Other script"; a prefix finds nothing and S1 suggests the phone or a code (BR-8) |
| E-42 | The device clock is in another time zone | Every time is Tashkent time and labelled so [02 R-5] |
| E-43 | A Ramadan evening session | Its slots appear in the evening part of the timed list and staff may book them (SCH-01 BR-22) |
| E-44 | A date becomes a CFG-03 day off with bookings | The bookings stay listed with "N bookings on a day off" until the centre acts (SCH-01 BR-26); no new plan that date |
| E-45 | A non-public hospital blood department site on "Slots" | Staff plans work as anywhere; donors reach its slots only through request contexts (ONB-03 BR-5) |
| E-46 | A private plasma centre under the `OD-04` default | Its sites are walk-in only, so no plans; the monitor works (ONB-05 BR-8) |
| E-47 | A staff member enters many invented phone plans | Each records actor and channel (BR-12); the per-phone limit caps "No record yet" plans (BR-18); the source filter and RPT-01 show staff-made plans and their show rate per staff member for the `centre_admin` |
| E-48 | The monitor stops receiving updates | "Not live — last updated HH:MM:SS"; the desk reloads or falls back to paper (BR-23) |

**Degraded connection and paper fallback** [00 §5.3]

| Step | Degraded | Offline or platform unavailable | Paper fallback | Back-entry and reconciliation |
|---|---|---|---|---|
| See today's planned arrivals | Last loaded list with its time; an action shows as done only once confirmed (DP-1) | No list | The morning's "Planned arrivals" printout (BR-26 (a)); every arrival in the Ministry of Health Regulation 2556 (registered 15.01.2014, amended 2016 and 2022) daily donor log (DP-5) | Check-ins entered in DNR-01 with the paper reference and original time (DP-6, DP-9); plans attached then |
| Staff-created plan by phone | "Not saved, try again" until confirmed | Not possible; walk-ins are always accepted | Name, number, type and time written in the printout's "Phone plans" section | Entered as staff-created plans with the paper reference before the close-out; a place taken meanwhile leaves the slot over capacity, kept (SCH-01 BR-16, BR-27); a plan whose time has passed is not entered, and any visit is back-entered in DNR-01 |
| Check-in of a planned arrival | The donor card QR is read from its signed payload (DNR-01) | DNR-01's paper route | The printout's check-in column and the daily donor log | DNR-01's back-entry attaches the plan, including `no_show → checked_in` before the close-out (BR-22) |
| Monitor and serving order | "Not live" banner | None | Arrival order in the daily donor log; appointment holders called first by their printed times | Only the check-ins are back-entered; back-entered visits leave the wait KPIs |
| Walk-in cap and turned away | Counts may lag | Tally on the printout | The printout's "Turned away" section | Entered with the original date and time before the close-out |
| Requested appointments | Decisions saved only once confirmed | Requests wait; while the platform itself is down, lapses run on its return in time order | None | Answered on return; donors whose request lapsed receive alternatives |
| Change or cancellation by phone | Saved only once confirmed | Not possible | The call time and the request in the printout's "Changes by phone" section | Entered with the time of the call, "entered from paper" (DP-6, DP-9), before the close-out; lateness counts from the call time (ONB-05 BR-13) |
| Mark no-shows | Saved only once confirmed | Not done | None: no-shows are never decided from paper | Marked after the paper check-ins are entered, or left to RPT-05's close-out, which waits for back-entry (DP-6); a mark made too early is undone by the back-entered check-in (BR-22) |
| Printouts | Printed from the last loaded list, labelled with its time | None | — | — |
| Second channel | The portal works in a phone browser over mobile data; the staff bot has no SCH-03 action at MVP (DP-4; Q-9) | — | — | — |

## 9. Notifications and integrations

Donor messages go through NTF-01 with NTF-03 templates in the holder's language, by bot with SMS fallback in GSM-7 Latin unless the holder chose Cyrillic [00 §5.1 MS-4]; staff messages by portal Task and staff bot (NTF-01 BR-12). Cascades override all of them [00 §5.1 MS-6]. Holders without an account receive nothing (NTF-01 BR-11).

| Message | Trigger | Recipient | Class | T or B | Channels | Notes |
|---|---|---|---|---|---|---|
| Booking or intent confirmation | Staff-created plan (BR-17) | Account holder | `personal` | T | Bot, SMS fallback | APT-04's keys: site, date, time or "any time", type, plan code and QR, what to bring; says the centre made it at the person's request |
| Confirmation request | Staff booking inside `appointment.confirm_request_hours_before` (BR-17) | Account holder | `personal` | T | Bot with "Confirm" and "Reschedule"; SMS fallback | APT-04's key, sent with the confirmation |
| Plan moved, cancelled or converted at your request | BR-20 | Account holder | `personal` | T | Bot, SMS fallback | APT-03's and APT-07's keys; no reason beyond the person's own choice |
| Appointment request accepted | BR-19 | Donor | `personal` | T | Bot, SMS fallback | As the booking confirmation |
| Appointment request declined or lapsed | BR-19 | Donor | `personal` | T | Bot, SMS fallback | The code's CFG-07 explanation and up to three one-tap alternatives; cannot be switched off (NTF-02; [02 §6.1]) |
| We missed you | `appointment: → no_show` (BR-22) | Account holder | `personal` | T | Bot, SMS fallback | Released after the close-out; `hold_in_quiet_hours`; dropped if the state changed (NTF-01 BR-27); neutral, with a rebooking link; never mentions reliability |
| New appointment request | BR-19 | The site's `centre_registrar`s | `personal` | T | Portal Task, staff bot | Type, date and "Answer by"; the staff-bot text names nobody |

Not sent by SCH-03: reminders (APT-04); centre cancellations (SCH-04); requester notices about pledges (RSP-03); the thank-you and aftercare (LCY-01).

**Calls:** SCH-01 (slots, places, pools, booking check, chairs, first-plasma hold), ONB-05 (policy, caps, booking window, intake hours, texts), ONB-02 (hours, last arrival time), ONB-03 (site states), SHD-03 (BR-6, BR-8), RUL-02 (hard and soft dates), DNR-01 (search, check-in), DNR-09 (flags, record view, contact entries), APT-02, APT-03 and APT-07 (plan objects and transitions), APT-04 (journey), RSP-03 and MOD-03 (pledge visits), SHD-06 (cases), OUT-02 (dialler), NTF-01 (messages, delivery labels), CFG-07 (codes), LOC-01, LOC-02, ACC-05 (step-up), PRV-03. **Read by:** DNR-01 (plans to attach), RPT-05 (open plans and marks), RPT-01 (show rate, no-shows, staff-made plans, walk-ins, turned away, waits), SCH-04 (plans to cancel and whether their holders can be messaged, Q-8), APT-07 (staff intents), CFG-03 (preview counts), ONB-02 and ONB-03 (printouts), DNR-09 (pre-filled plans); from V1 SCH-06, APT-08, SCH-07, DRV-05, DRV-08, SAF-04, CTR-03.

## 10. Permissions and privacy

- **Rights** as section 3 sets out, from [00 §4.6] M31, with the M06 note routing staff planning through SCH-03. Safeguards: a second factor [00 §4.7 SG-4], the role's undertaking (SG-5), scope at every action (SG-6), the capability policy and switches above every role (SG-7), minimum disclosure (SG-8), acting on behalf recorded (SG-9) and no planning of one's own visit (BR-11).

| Action | `centre_registrar` | `centre_admin` | `centre_nurse`, `centre_physician` |
|---|---|---|---|
| Day view, search, 14-day strip, monitor | Sites in scope | Every site of the centre | Read, sites in scope |
| Staff-created plans; changes at the person's request; first-plasma mark; "Running late"; link to an account | Yes | Yes | No |
| Answer requested appointments; mark no-shows; record turned away | Yes | Yes | No |
| Print planned arrivals and plan slips | Yes | Yes | No |
| Print the contact sheet | With a purpose and step-up | With a purpose and step-up | No |

- **Data, legal basis and operators** [00 §5.4 LC-8], under `OD-14`:

| Data | Class | Legal basis | Operator | Retention |
|---|---|---|---|---|
| Plans of account holders: time, type, links, state, source | Personal, ordinary | Performance of the visit the person asked for under the platform terms, a contract ground of Personal Data Law ZRU-547 (2019) Art. 18 as the research reports it (unverified; owner legal) | Platform, as for pledges (proposed reading of `OD-14`) | With the appointment or intent (APT-02, APT-07); PRV-04 from V1 |
| Plans of centre records; "No record yet" fields | Personal, ordinary | The person's own request to the centre (the same ground) | Centre | Typed fields erased under BR-18; plans kept with the centre's records |
| Visit stage and "donation recorded" or "no donation today" | Special (health) data, ZRU-547 Art. 25 | The centre's records under Regulation 2556 Art. 17 and the health-data consent of the first visit (PRV-01, `OD-09`) | Centre, as operator of medical records | Not stored by SCH-03; read from DNR-04 |
| The eligibility answer at planning (a date or "Deferred") | Special (health) data | As above; a date only, never a reason | The recording centre; other centres under `OD-05` | Not stored by SCH-03 |
| Turned-away counts | Not personal | — | Centre | With the RPT-01 aggregates |
| Printouts | Personal | As the plans; minimum data and watermark | Centre | Contact sheets destroyed after the close-out; other printouts under the centre's records rules (DP-5) |
| Audit entries | Personal (staff and subjects) | Platform agreement and staff undertaking (PRA-03) | Platform | PRV-03 |

- **Medical secrecy.** Under Health Law 265-I Art. 45 SCH-03 shows no diagnosis, deferral, reason or result: an ineligible date gives only the earliest date, the monitor only neutral stages and "No donation today", and printouts none of these. Nurses and physicians see details in DNR-02 to DNR-04 under their own rows (M17 to M19), never through SCH-03.
- **Consent.** Plans need no new consent because they serve a visit the person asked for; the consent for a new desk record is DNR-01's, taken at check-in.
- **Audit.** BR-27.

## 11. Localization and regional notes

- Working labels (final strings through LOC-03 and, from V1, CFG-04): day view (kunlik jadval / расписание дня); planned arrivals (kutilayotgan tashriflar / ожидаемые явки); arrival monitor (kelganlar monitori / монитор прибытия); staff-created booking (xodim yaratgan yozuv / запись, созданная сотрудником); no-show (kelmaslik / неявка); walk-in (yozilmasdan kelish / приход без записи (живая очередь)); "Walk-in cap reached" (yozilmasdan qabul chegarasi to'ldi / лимит приёма без записи исчерпан); "No record yet" (hali ro'yxatda yo'q / ещё не зарегистрирован); "Verify at desk" (ro'yxatga olishda tekshirilsin / проверить при регистрации); plan slip (tashrif varaqasi / талон визита). The forms of the day view and the last four are proposed (unverified).
- Names show in the script of the staff language (LOC-02 BR-10), surname first as on documents [03 §8], and search works across scripts, apostrophe forms and the 2026 alphabet (LOC-02 BR-2, BR-17; [03 U9]); patronymics are optional and never searched [03 U10]. Messages use the given name.
- Phones display as +998 90 123 45 67 and are stored in E.164; landlines are allowed for "No record yet" plans because those numbers are only called [03 §5]. Shared and reissued numbers [03 U5] are why a phone search may return several people and why typed numbers are never messaged.
- Times are Asia/Tashkent on the 24-hour clock, dates DD.MM.YYYY and weeks Monday-first [03 §9]; screens say "Tashkent time". Saturday hours, CFG-03 days off and Ramadan evening sessions [03 §10] shape the day view through SCH-01.
- Staff screens and staff printouts use the user's staff language (LOC-01 BR-13); slips use the holder's language; Karakalpak slips for the Nukus station arrive with LOC-04 (V1) [03 §3].

## 12. Analytics and success metrics

- **Events** (no names, numbers or query text): `arrivals_day_opened` (site, date offset, role); `arrivals_searched` (result count, key kind); `staff_plan_created` (kind, holder kind, channel, type, days ahead, pool, walk-in place used, "Verify at desk"); `staff_plan_refused` (policy, type, date, no place, not eligible, conflict, holder state, own visit); `staff_plan_changed` (moved, cancelled or converted; late); `unlinked_plan_linked`; `unlinked_plan_erased`; `appointment_request_answered` (accepted or declined, minutes to answer); `appointment_request_lapsed`; `no_show_marked` (minutes after slot start, single or bulk); `no_show_undone_by_checkin`; `walk_in_cap_reached` (time); `walk_in_turned_away` (reason, type); `arrival_waited` (minutes from check-in to screening, band, plan kind); `served_out_of_band` (someone "In order of arrival" entered screening while "Appointments due" was not empty); `monitor_not_live` (seconds); `printout_made` (kind).
- **KPIs:** G1 to G7; show rate per plan kind (checked in ÷ planned, with lapsed intents counted as no-shows in reports and never as reliability events [00 §2.6 No-show]); appointment no-show rate; confirmation rate before the day; median wait to screening per band; requests answered in time; staff-made plans per channel and their show rate; walk-ins against the cap and turned away per site-day; the share of plans whose holder cannot be messaged.

## 13. Acceptance criteria

| # | Covers | Given | When | Then |
|---|---|---|---|---|
| AC-1 | BR-1, E-39 | Registrar R scoped to site S1 of a centre with sites S1 and S2; nurse N on S1; a `centre_moderator` M without M31 | Each opens "Visits"; then R's scope to S1 is removed | R's picker shows S1 only; N sees S1 without "New plan", "Mark no-shows" or change actions; M has no "Visits" menu; R's next action is refused and S1 leaves the picker |
| AC-2 | BR-3, E-38 | The centre is `centre.suspended` on 12.11.2026 with 20 bookings at S1; site S2 is `site.temporarily_closed` from 16.11 to 20.11.2026 | R presses "New plan" and "Mark no-shows" at S1, and plans at S2 for 18.11 | S1 lists the 20 bookings read-only and both actions are refused; S2 refuses 18.11 and offers reception days from 21.11 |
| AC-3 | BR-3 | A centre in `centre.onboarding` | R presses "New plan" | "Not available until your centre goes live" |
| AC-4 | BR-4 | On 12.11.2026 site S ("Slots") has 30 bookings and 2 requested appointments; walk-in-only site W has 3 pledge visits planned for 12.11 and served by no plan | R opens S and then W | S shows 30 timed rows and "Requests to answer (2)", with no requested appointment in the timed list; W shows 3 expected arrivals under "Any time today"; neither shows the other's plans |
| AC-5 | BR-4 (e), E-6 | An intent at S for 11.11.2026 lapsed at that day's close-out; `walk_in_intent.attach_window_days` is 1 | The donor arrives on 12.11 | S1 of 12.11 lists the intent under "Still attachable"; DNR-01 attaches it and it shows "Arrived"; S1 of 13.11 no longer lists it |
| AC-6 | BR-5 | On 12.11, intent I1 declared at 08:00 without `donor_confirmed` and intent I2 declared at 09:00 with it; bookings at 10:00 and 09:00 | R opens S1 | "Any time today" lists I2 before I1; the timed list shows 09:00 before 10:00; the header counts 2 intents and 2 bookings |
| AC-7 | BR-6, E-35 | A booking of a public figure and a booking of a person whose DNR-09 interpreter need is sign language | R views S1 and the physician views S2 | The first shows initials; the second shows "Needs assistance at the desk"; no row shows a blood group, deferral detail or a full phone number |
| AC-8 | BR-7, E-42 | A simple site booking in `appointment.reminded` for the arrival window 09:00-10:00; a chair-site booking starting 09:20; `appointment.late_arrival_grace_minutes` 15, `appointment.no_show_after_minutes` 60; a device clock set to UTC+3 | Neither donor checks in; S1 is viewed at 09:40, 10:01 and 10:21 Tashkent time | At 09:40 the first row shows "Not confirmed" and the second "Late"; at 10:01 the first shows "Late" and "No-show can be marked"; at 10:21 the second shows "No-show can be marked"; all times read "Tashkent time" |
| AC-9 | BR-8, E-41 | A plan of "Karimova Dilnoza" (Latin) at S on 20.11.2026; a plan of another person at S2 | R searches "Каримова Дилноза", "Kar", "90 123 45 67" (her number) and the S2 person's name | The first search finds her under "Other script"; "Kar" finds nothing and suggests a phone or code; the number finds her plan; the S2 person is not found; each search is audited without its text |
| AC-10 | BR-9 | On Monday 16.11.2026, Sunday 22.11 has no reception hours | R opens the 14-day strip | Each date shows its hours or "Closed", appointments per type and pool against places, intents against the intent cap, expected arrivals and waiting requests, and no names |
| AC-11 | BR-10, E-23 | On 16.11.2026 site S is on "Slots", site I on "Walk-in intent plus walk-in", site W on "Walk-in only" | R opens S4 at each | S offers a booking, I an intent, W no plan, with its hours and "Walk-ins are always welcome" |
| AC-12 | BR-11, E-18, E-19 | Account A suspended; account B under a cooling-off; account D pending deletion; person E with an open death report; R's own account | R tries a plan for each | A and D are refused with "This person can still walk in"; B is planned; E is refused; R's own is refused with "Plan your own visit in the donor portal" |
| AC-13 | BR-12 | A DNR-09 contact entry "Agreed to come" for donor F | R saves the pre-filled plan | It records channel `staff_contact_log`, R as actor and "at the person's request", and the audit holds the entry |
| AC-14 | BR-13, E-27, E-29 | A WB slot at 15:00 today whose only free place is withheld for walk-ins; the same tomorrow; a WB date beyond the site's booking window but inside the generation horizon; "Online booking paused" for WB on 25.11.2026 | R books each | Today's 15:00 is booked from the walk-in place; tomorrow's 15:00 is not offered; the far date and 25.11 are booked |
| AC-15 | BR-13, E-26 | GRN and MCA enabled at S; AUT enabled at a hospital blood department site | R opens S4 at each | GRN and MCA are offered to R; AUT is never offered |
| AC-16 | BR-13, E-25 | Intent site I with `walk_in_intent.daily_cap_count` 20 and 20 intents on 18.11.2026; a planning horizon of 30 days; Sunday 22.11 without hours | R plans intents for 18.11, for a date 31 days ahead and for 22.11 | 18.11 is accepted as the 21st intent and counted; the far date is refused; 22.11 is refused with the next three reception days |
| AC-17 | BR-14, E-14, E-15, E-16 | Donor G with a WB hard date of 20.11.2026 from a centre deferral; donor H with a hard date of 10.11 and a soft date of 25.11 from a self-reported donation; donor J with an undated deferral at another centre | R plans WB for G on 18.11, H on 22.11 and J on 16.11 | G is refused with "Not eligible for WB on 18.11.2026; earliest 20.11.2026"; H is planned with "Verify at desk"; J is refused with "Deferred: the issuing centre can explain"; no reason appears anywhere |
| AC-18 | BR-14, E-17 | Donor K holds an intent at site I2 for 18.11 and a booking at S at 09:00 on 19.11 | R plans an intent for K at I on 18.11 and a booking at 09:00 on 19.11 | Both are refused naming the existing plan, with "Move it instead" |
| AC-19 | BR-15 | Donor L holds an open pledge visit planned at S for 19.11 on request code 7K2Q; replacement case C-45 is open; S's intake hours end at 12:00 | R plans for L with the pledge link and then adds a second pledge link; R plans 14:00 for M with case C-45 | L's plan takes 19.11 and counts in the pledge pool; the second pledge link is refused; M's plan is accepted with an intake-hours warning and counts in the replacement pool |
| AC-20 | BR-16 | A PL booking at 09:00 at chair site S for a donor with no centre-recorded plasma donation, holding device C04 until 10:30 | R clears "First plasma donation" after the donor shows a certificate from a centre not on Bedonor | The hold ends at 10:15, C04's 10:15 chair-time becomes free and the change is audited |
| AC-21 | BR-17, E-3 | Account holder N; a slot 30 hours ahead; `appointment.confirm_request_hours_before` 48 | R presses "Save" twice | One booking in `appointment.booked`, which becomes `appointment.reminded` as APT-04 sends the confirmation with the confirmation request; it is never `appointment.confirmed` without N's own tap |
| AC-22 | BR-17, BR-18, E-20 | Desk record O without an account; caller P with no account and no record | R plans for both | Neither receives a message; P's plan shows "No record yet — no messages" with the typed name, number and language; S4 offers the slip for both |
| AC-23 | BR-18, E-21 | `arrivals.unlinked_plans_per_phone_max_count` 3; two open "No record yet" plans on +998901234567, one of them "Rustamov Aziz" on 20.11.2026 | R adds "Rustamov Aziz" on 20.11 on that number, then "Rustamova Laylo" on 20.11, then a fourth name | The duplicate is refused; Laylo's plan is accepted as the third; the fourth is refused |
| AC-24 | BR-18, E-22 | Laylo's "No record yet" plan; she then registers an account with that verified number and the name "Rustamova Laylo" | R uses "Link to an account" | The plan moves to her account, APT-04's journey starts and the typed fields are dropped; with an account on another number the link is refused |
| AC-25 | BR-18 | A "No record yet" plan ended `appointment.no_show` on 12.11.2026; `arrivals.unlinked_holder_retention_days` 30 | 12.12.2026 arrives | The typed name, number and language are erased; counts and the audit remain |
| AC-26 | BR-19, E-30 | PLT needs approval at S; request X for 14.11.2026 at 10:00 with a free place; request Y for 12:00 whose place was booked meanwhile | R accepts X and opens Y | X becomes `appointment.booked` with its pool decided then and the donor is told; Y's "Accept" is unavailable with "No free place at 12:00"; "Decline" records `centre_cancellation.request_declined` and offers three free PLT times as one-tap options |
| AC-27 | BR-19, E-31 | A request made at 20:00 on 13.11 for 08:00 on 14.11; `appointment.request_response_hours` 24 | Nobody answers | At 08:00 on 14.11 it becomes `appointment.cancelled_by_centre` with `centre_cancellation.request_lapsed`, and the donor receives alternatives |
| AC-28 | BR-19 | A requested appointment in S5 | R presses "Decline" without a code | Refused; with `request_declined` the donor reads that code's CFG-07 explanation and never an unexplained decline |
| AC-29 | BR-20 | A booking at 09:00 on 19.11 linked to pledge visit V; the centre's notice is 24 hours | At 07:30 on 19.11 the donor phones to cancel | `appointment.cancelled_by_donor` with `not_stated`, marked late; the place returns to its pool; V becomes `pledge.withdrawn`; the donor gets the confirmation; the audit says "at the person's request" |
| AC-30 | BR-20 | A booking at 09:00 on 19.11 linked to case C-45; `appointment.confirm_request_hours_before` 48 | On 18.11 the donor phones to move it to 14:00 on 19.11 | The old booking is `appointment.rescheduled` (`initiated_by` donor) and not late; the successor at 14:00 starts in `appointment.confirmed` and carries C-45 |
| AC-31 | BR-20, E-24 | An intent at I for 25.11 in `walk_in_intent.declared`; I moves to "Slots" from 20.11 | The donor phones to turn it into a booking at 10:00 on 25.11 | `walk_in_intent: declared → converted` and a booking at 10:00 carrying the intent's links |
| AC-32 | BR-21, E-4 | Bookings at 09:00 for Q1 (no note), Q2 ("Running late until 10:30") and Q3 (checked in at site B today); intents for today | At 10:05 R uses "Mark no-shows" | The list offers Q1 only; Q2 and Q3 can be marked one by one; no intent is offered; the marks carry no code |
| AC-33 | BR-22, E-7 | Q1 marked `appointment.no_show` at 10:05 | Q1 checks in at 11:20 | DNR-01 attaches the booking (`no_show → checked_in`); no notice is sent |
| AC-34 | BR-22, E-8, E-40 | Account holder Q4 and desk-record holder Q5 marked no-shows; the close-out is signed at 17:30 | 17:30 passes; at 18:00 R tries to mark another booking; Q4 later proves a visit | Q4 receives "We missed you" after 17:30 and Q5 nothing; the 18:00 mark is refused with "The day is closed out"; Q4's proof goes through DNR-04 and the booking stays `appointment.no_show` |
| AC-35 | BR-22 | The close-out of 12.11 is still unsigned at 09:00 on 13.11, with 3 staff-marked no-shows | 09:00 on 13.11 passes | The 3 notices are released with the close-out reminder |
| AC-36 | BR-23 | Today at S: attendances in `attendance.checked_in`, `in_screening`, `accepted`, `in_collection`, `completed` and `deferred_at_screening`, and one `left_without_donating` recorded as `checked_in_in_error` | The physician views S2 | "Waiting" 1, "In the visit" 3, "Finished" 2 with "Donation recorded" and "No donation today"; the error check-in is in no count; no outcome name, reason or deferral is shown |
| AC-37 | BR-23, E-48 | `arrivals.monitor_stale_seconds` 60 | No update reaches S2 for 61 seconds | "Not live — last updated HH:MM:SS" appears and clears at the next update |
| AC-38 | BR-24, E-9, E-10 | A chair site with a grace of 15 minutes: walk-in W1 checked in at 08:50; booking A for 09:00 checked in at 08:55; walk-in W2 at 08:58; booking B for 09:00 checked in at 09:20 | S2 is viewed at 08:59, 09:00 and 09:21, nobody having been called | 08:59: "In order of arrival" W1, A, W2; 09:00: "Appointments due" A, then W1, W2; 09:21: A, then W1, W2 and B marked "Late" |
| AC-39 | BR-24 | Two waiting walk-ins, one a public figure | S2 orders them | By check-in time only; no band reads blood group, sex, paid basis, reliability or public-figure status |
| AC-40 | BR-25, E-11, E-12 | `site.walk_in_daily_cap_count` 40 with 40 unplanned walk-ins checked in | Walk-in Z arrives, then family member Y with a case code, then person V under a cooling-off | "Walk-in cap reached"; Z is offered waiting, another day or "Turned away", and "Turned away" records an anonymous count with `walk_in_cap_reached` and checks nobody in; Y is checked in and not counted; V is handled as Z |
| AC-41 | BR-25, E-13 | No cap set; 55 walk-ins checked in | S2 is viewed | "Walk-ins today: 55" and no banner |
| AC-42 | BR-26 | R works in Russian; holder N reads Uzbek Cyrillic | R prints "Planned arrivals" for tomorrow and N's slip | The list is in Russian, watermarked with R's name and time, with masked phones, no blood group or deferral detail and the blank paper sections; the slip is in Uzbek Cyrillic with the plan code, QR, address and landmark, what to bring and "Walk-ins are always welcome" |
| AC-43 | BR-26 | R asks for a contact sheet for 30.11.2026, a week ahead, and then for today | — | Only today and tomorrow are offered; today's needs a purpose and a step-up code; until Q-7 is accepted the numbers print masked; the print is audited with its purpose |
| AC-44 | BR-27, E-1, E-2 | One free place at 11:00; a booking the donor cancelled at 09:41:05 | R1 and R2 book 11:00 within one second; at 09:41:10 R opens "Move" on the cancelled booking | One booking wins and the other registrar sees "This time has just been taken"; the move is refused with "This plan changed: Cancelled by donor at 09:41" |
| AC-45 | BR-27 | — | R opens S1 for 12.11, searches twice, opens one plan and prints | Five audit entries with actor, role, scope and time; the search entries hold counts, not text |
| AC-46 | BR-28 (V1) | A centre drive event code E-77 at S on 03.03.2027 with 25 bookings, 10 of them with "Questionnaire done" | R filters by E-77 | 25 rows with counts per state; 10 show "Questionnaire done"; DRV-08's "Today's list" reads the same registrants |
| AC-47 | E-5 | Donor T holds a WB booking for 13.11; on 12.11 T walks in and donates | DNR-04 records the donation | `system` cancels the 13.11 booking with `not_eligible_on_date`, and S1 of 13.11 shows it cancelled |
| AC-48 | E-28 | The 10:00 slot is "Over capacity by 1" | R opens S4; later a paper phone plan for 10:00 is back-entered with its paper reference | 10:00 is not offered; the back-entry is accepted and the slot shows "Over capacity by 2" |
| AC-49 | E-37 | Donor U's number is `phone_verification.dormant` | R books U | Booked; the row shows "Waiting for the person to confirm their number" until U re-confirms it (ACC-05) |
| AC-50 | E-43 | A Ramadan evening session 19:00-22:00 on 15.02.2027 | R books 20:00 | The booking appears in the evening part of the list as an ordinary staff-created booking |
| AC-51 | E-46 | A private plasma centre under the `OD-04` default | R opens S1 and S2 | No "New plan"; S2 shows walk-ins and their stages |
| AC-52 | Degraded: phone plan | Offline from 10:00 to 12:00; R wrote a 15:00 booking for a caller on the printout; meanwhile the last 15:00 place was booked online | At 12:10 R enters it with the paper reference | Accepted, marked "entered from paper"; 15:00 shows "Over capacity by 1" |
| AC-53 | Degraded: early marks | Offline from 09:00 to 11:00 with 6 paper check-ins of booked donors; at 11:05 R marks 2 of them as no-shows before entering the paper | The 6 check-ins are back-entered before the close-out | Both marked appointments become `appointment.checked_in` and no notice is sent |
| AC-54 | Degraded: change by phone | A booking at 09:00 on 19.11; the centre's notice is 24 hours; offline on 18.11 when the donor phones at 07:30 to cancel | R enters the cancellation at 10:00 on 18.11 with the call time 07:30 | `appointment.cancelled_by_donor`, "entered from paper", not late, because lateness counts from the call |
| AC-55 | Degraded: platform down | The platform is unavailable from 02:00 to 06:00 on 14.11 and a request is due at 03:00 | The platform returns at 06:00 | The lapse runs at 06:00 in time order and the donor receives alternatives |
| AC-56 | E-32 | A pledge visit expected at W on 20.11; its request is fulfilled on 19.11 | 19.11 passes | The pledge visit is released and is no longer an expected arrival on 20.11 |
| AC-57 | BR-2 | A booking at S for 09:00 | R presses "Check in" on the row | DNR-01 opens with the booking selected; SCH-03 changes nothing until DNR-01 commits the check-in |
| AC-58 | E-33, E-34 | Invitee bookings of a request that is then rejected; a family member arrives with a request code and no case is open yet | R views S1; DNR-01 checks the family member in | The invitee rows show "Request rejected" and stay in the replacement pool; S4 offers no way to create a pledge for the family member; MOD-02 opens or links the case |
| AC-59 | E-36 | Donor AB with two future bookings is merged into account AC; the deletion of donor AD with one future booking is executed | The cascades run | AB's bookings move to AC, or are cancelled with `duplicate_merged` if they conflict there; AD's booking becomes `appointment.cancelled_by_donor` with `account_closed` and is not late; the rows update |
| AC-60 | E-44 | CFG-03 makes 30.12.2026 a day off at a site closed on public holidays, with 9 bookings | R views S1 for 30.12 and opens S4 | The 9 bookings stay listed with "9 bookings on a day off"; S4 offers no plan on 30.12 |
| AC-61 | E-45, E-47 | A non-public hospital blood department site H on "Slots"; R makes 12 phone plans within an hour | R and the `centre_admin` view H's day | The 12 staff plans work as elsewhere; each records R, `staff_phone` and "at the person's request"; the source filter lists them by staff member |

## 14. Open questions

Rows this PRD depends on [00 §5.5 RF-5]:

| Row | Behaviour that depends on it | Default assumed | Owner | How the PRD stays changeable |
|---|---|---|---|---|
| `OD-01` | Pledge visits of requests held by another connected centre appear when planned at this site, and DNR-01 attaches them (BR-4) | Allowed with hospital consent; crediting centre recorded on the ledger; case centre notified | Ministry of Health / Republican Blood Transfusion Center | RSP-04 and DNR-01 rules; SCH-03 lists what is planned at the site |
| `OD-04` | Private plasma centres have no plans (E-46) | Profile only; no request moderation, public need indicator, appeals or donor recruitment unless licensed for it | Ministry / RBTC | CTR-05 policy, read at every action |
| `OD-05` | What the desk sees when another centre's deferral blocks a date (BR-14) | Existence, class and end date only; reason stays with the issuing centre; until settled, 'deferred, contact issuing centre' | Ministry / State Personalization Center | RUL-02's answer; SCH-03 shows only a date or "Deferred" |
| `OD-09` | Basis for showing visit stages (section 10) | Tiered consent: ordinary data before the first visit, written or e-signed health-data consent at the desk or via OneID | Legal / State Personalization Center | PRV-01 |
| `OD-13` | At engagement-layer centres the monitor shows only the stages the centre records in Bedonor (BR-23) | Record system for stations without a BECS and for hospital blood departments; engagement layer elsewhere | RBTC with each centre | Stages appear when DNR-01 to DNR-04 record them |
| `OD-14` | Operators in section 10 | Platform operates accounts, requests, pledges, recognition; centres operate medical records, deferrals, results; Telegram, SMS gateways, maps and OneID/MyID are processors | Legal | PRA-03 terms |
| [02 §17 OI-04] | Appointment and intent timers read (section 6) | [02 §16.4] | APT-02, APT-03, APT-04, APT-07, SCH-03, SCH-04 | Parameters |
| [03 U5] | Shared and reissued numbers (BR-8, BR-18) | Typed numbers are never messaged; a number may find several people | Not assigned in [03 §14] | NTF-01 BR-11 and `arrivals.unlinked_plans_per_phone_max_count` |

Feature questions:

| # | Question | Recommended default | Owner |
|---|---|---|---|
| Q-1 | Adopt `appointment.late_arrival_grace_minutes` in [02 §16.4] and the four `arrivals.*` parameters in a new [02 §16] subsection, the plan-kind and holder-kind keys, and the glossary terms "Day view", "Serving order", "Plan slip" and "No record yet plan" [00 §1.5]? | Yes, as sections 6 and 7 define them | Lead product manager |
| Q-2 | [02 §6.1] and [02 §6.2] list only the donor and `support_agent` for `→ cancelled_by_donor`, and the donor and `system` for `declared → converted`, and describe `no_show → checked_in` for a donor present but not attached. Add `centre_registrar` and `centre_admin` acting at the person's request (SG-9, the M06 note), and read the correction as covering a late arrival the same day? | Yes to both | Owner of 02-lifecycles with the APT-03 and APT-07 authors |
| Q-3 | Does a staff-created booking inside the confirmation window start in `appointment.booked`, with the confirmation request sent at once, rather than `appointment.confirmed`, and do staff never record a confirmation given by phone? | Yes: only the holder confirms, as SAF-04's `not_confirmed_by_holder` exemption already assumes | Owner of 02-lifecycles; APT-04 author |
| Q-4 | Should an unanswered requested appointment lapse at its slot start when that comes before `appointment.request_response_hours`? | Yes, because it can no longer be accepted | Owner of 02-lifecycles; APT-02 author |
| Q-5 | Should DNR-01 attach a "No record yet" plan at check-in to the record it finds or creates, and drop the typed fields? | Yes | DNR-01 author |
| Q-6 | Should holders without an account receive a plan SMS carrying only the venue, the date and a registration link, as NTF-01 BR-11 (b) proposes for DRV-07? | Not at MVP: the slip and a call suffice; revisit with NTF-01's open question 2 | NTF-01 author with legal |
| Q-7 | Allow full numbers on the today-and-tomorrow contact sheet (BR-26 (b)) as an exception to DNR-09 BR-12, since ONB-02, ONB-03 and SCH-01 rely on phoning donors from an SCH-03 printout? | Yes, with a purpose, step-up, watermark, audit and destruction after the close-out; masked numbers until then | DNR-09 author with the compliance officer |
| Q-8 | Should OUT-02's dialler call the typed number of a "No record yet" plan, and SCH-04 list plans whose holders cannot be messaged as calls for the desk when it cancels? | Yes to both | OUT-02 and SCH-04 authors |
| Q-9 | Should the staff bot (ONB-06) show today's counts and next arrivals as a second channel ([00 §5.3 DP-4])? | Not at MVP: the portal works in a phone browser | ONB-06 author |
| Q-10 | Keep the turned-away reasons as an SCH-03 list rather than a CFG-07 family, since they bind no transition? | Yes | CFG-07 owner |
| Q-11 | Should `centre_moderator` read the day view to follow case donors? | No: MOD-02 and MOD-03 serve that, and staff who hold both roles see both | ACC-07 owner |
| Q-12 | Extend [00 §4.7 SG-2] so that staff never create, move or mark their own plans as staff (BR-11)? | Yes | ACC-07 owner |
