# SAF-04 — Reliability scoring and sanction ladder

| Field | Value |
|---|---|
| Feature ID | SAF-04 |
| Portal | Platform (cross-cutting) |
| Area | Trust, Safety and Abuse Prevention |
| Priority | V1 |
| Status | Draft |
| Depends on | RSP-03, APT-02, USR-04 |
| Related | APT-03, APT-04, APT-07, RSP-01, RSP-04, RSP-05, MOD-01, MOD-03, MOD-06, SCH-03, SCH-07, RPT-05, DNR-04, SHD-04, REQ-03, ELG-01, DEF-01, DPR-02, DPR-09, GAM-01, DRV-04, DRV-08, ACC-05, ACC-07, TRS-01, TRS-02, TRS-03, CTR-04, SAF-01, SAF-02, SAF-03, USR-02, USR-06, USR-07, USR-09, CFG-03, CFG-06, CFG-07, CNT-05, OPS-05, PRV-01, PRV-02, PRV-03, PRV-04 |

## 1. Summary

SAF-04 does two jobs. It records each broken firm commitment (a pledge or appointment no-show, a late pledge withdrawal or appointment cancellation, a request left stale) as a reliability event [00 §2.14 Reliability event], shows each person their own reliability standing and answers repetition with the sanction ladder [00 §2.14 Sanction ladder]: a warning, then a cooling-off on the misused actions, then a suspension that only a platform moderator can put in force. And it defines the single sanction model and the single route for appeals against decisions ([02 §13.2], [02 §13.3]) that USR-04, TRS-01 and TRS-02 apply. It protects requesters ([00 P3], [00 P4]) and centre staff ([00 P6]) from donors who pledge or book and never come, and guarantees donors ([00 P1], [00 P2]) that a centre's change, a deferral, or an illness or pregnancy they declare never counts, and that no sanction stops them donating at a centre. Roktoshare suspends profiles after repeated no-shows "after investigation" (matching-platforms); NHS Give Blood and the American Red Cross use only reminders and one-tap Confirm or Reschedule, the NHS WhatsApp pilot cutting no-shows among Black heritage donors from 25% to 15% (nhs-give-blood). SAF-04 therefore puts prevention and notice first, restricts only what was misused and leaves every suspension to human review. "Appeal" here always means an appeal against a decision (`appeal`), never a shortage appeal ([00 §5.6] WR-11).

## 2. Goals and non-goals

**Goals** (each region against its own shadow period, BR-30):
- Pledge and appointment no-show rates fall by at least 20% within six months of a region going live.
- At least 60% of broken commitments are cancelled before the late threshold.
- At most 2% of donors with a commitment in the last 12 months are in a cooling-off at any time.
- Warned donors give again within 12 months at no less than 90% of the rate of comparable unwarned donors.
- 95% of suspension proposals decided within `sanction.review_sla_working_days` and 95% of dispute Tasks answered within `sanction.dispute_task_working_days`; under 15% of appeals against ladder sanctions upheld.
- Zero reliability data shown to requesters, hosts, organisations, hospitals, centre staff (beyond the account state of [02 §10.1]) or the public in quarterly audit samples (OPS-01).

**Non-goals:**
- Recording the source transitions (APT-03, RSP-03, MOD-03, SCH-03, RPT-05, SHD-04) and reminders (APT-04).
- Suspension and ban screens and account cascades (USR-04, [02 §15.2]); report triage and content actions (TRS-01); fraud cases and blocklists (TRS-03); rate limits (SAF-03), kill switches and regional enablement (CFG-06), medical rules (RUL-01) and the capability policy (CTR-05), which refuse actions but are not sanctions.
- Appeals of medical decisions, which stay with the issuing centre ([02 R-11]); service complaints (USR-07); volunteer shift attendance (DRV-08 BR-17); staff performance; rewards or public "reliable donor" labels.

## 3. Users and roles

| Role | What it does in SAF-04 |
|---|---|
| `donor` ([00 P1], [00 P2]) | Holds commitments-track events; sees own standing; disputes events; appeals against decisions. Acting as `family_proxy` (V1) makes no event (BR-6) |
| `requester` ([00 P3], [00 P4]) | Holds requests-track events for stale requests they act for; same rights |
| Any account holder | Holds conduct-track findings (BR-16); same rights |
| `centre_registrar`, `centre_moderator` ([00 P6]), `centre_nurse`, `centre_physician` ([00 P7]) | Record the attendances, outcomes, deferrals and close-outs SAF-04 reads (the physician in charge signs the close-out, [00 §4.4]); registrars answer dispute Tasks (BR-23); see no reliability data |
| `centre_admin` ([00 P8]) | Sets the cancellation notice (ONB-05); sees overdue dispute Tasks of its sites; sees no reliability data |
| `platform_moderator` ([00 P10]) | Full rights of [00 §4.6 M45] with the amnesty note (ACC-07 P-16): decides proposals, applies, lifts and second-reviews sanctions, voids events and findings, declares amnesties, decides escalated disputes and non-request appeals |
| `support_agent` ([00 P10]) | Reads standings (M45 read); lodges disputes and appeals and cancels plans at the person's request ([00 §4.7 SG-9], [02 §4.1], [02 §6.1]); never sees protected reasons |
| `platform_admin` ([00 P9]) | Reads standings; sets the parameters (CFG-03) and the regional mode (CFG-06, [00 §4.6 M51]); receives SLA breaches, amnesty notices and evaluation failures |
| `regional_coordinator` (V1) | Decides appeals against request decisions of centres in their viloyat ([00 §4.6 M40]) |
| `compliance_officer`; `platform_analyst` (V1) | Audit entries (OPS-01) and data-subject requests ([00 §4.6 M57]); suppressed aggregates only ([00 §4.7 SG-11]) |
| `guest`, `org_lead`, `hospital_dept_user`, `event_volunteer` | Make no events in these roles (BR-6; DRV-08 BR-17) |

## 4. User stories

1. As a donor, I want to see which missed or late-cancelled visits count, until when and what comes next, so that I can change course before anything is restricted.
2. As a donor who fell ill, became pregnant or whose visit the centre moved, I want nothing to count, so that I never come to the centre unwell.
3. As a donor about to cancel late, I want a reschedule offered and the consequence shown before I confirm.
4. As a donor whose pledging is paused, I want to walk in with the request code so that my donation still counts for that request.
5. As a requester at a bedside, I want a late "still needed?" answer forgiven, and nothing counted after my patient died.
6. As a donor who came but was not attached to my booking, I want the no-show removed without arguing with anyone.
7. As a donor without a smartphone, I want support to explain my standing and lodge my dispute by phone.
8. As a registrar, I want a dispute check to ask only whether a visit happened, so that I never handle anyone's reliability record.
9. As a platform moderator, I want each proposal's events, exemptions and disputes on one screen, and to stop a harasser's relay messages at once while a second platform moderator reviews the ban.
10. As a regional coordinator, I want appeals against my centres' request rejections with the centre's note, so that no centre judges its own decision.

## 5. How it works

### 5.1 Entry points

- **Person:** the reliability line in the owner's no-show or late-cancellation notice, or SAF-04's reliability update (BR-33); the stale-request grace message; sanction notices with "Details" and "Appeal" (the bot hands off to the mini app, BOT-04); My reliability (ishonchlilik ko'rsatkichi / показатель надёжности) in the account menu on web and mini app; the home banner during a cooling-off (DPR-02); the late-cancellation step in APT-03 and RSP-03; the blocked-action screen; "Appeal" on every appealable decision notice.
- **Staff:** TRS-01 items (proposals, escalated disputes, appeals); the Reliability tab of the user record (USR-01, USR-04); the site's dispute Tasks; the amnesty screen; CFG-03 parameters and the CFG-06 regional mode.

### 5.2 Main flow

1. A source transition of BR-1 commits; SAF-04 waits for its evaluation moment (BR-3).
2. It records at most one event for the responsible account (BR-5, BR-6) and tests the bases of BR-7 and BR-8; an event with a basis is kept as "Not counted".
3. For a counted event it recomputes the track's ladder count and level (BR-11, BR-12) and applies escalation (BR-13).
4. When a step is due, `system` creates a warning or cooling-off in `sanction.active`, or a suspension proposal in `sanction.pending_review` with a holding cooling-off (BR-15); the flags `account.restricted` [02 §10.1] and `donor_status.pledge_restricted` [02 §8.1] are recomputed and the notices of section 9 sent (BR-33).
5. The person sees the event in My reliability, with "Dispute" while it counts (BR-23).
6. Sanctions end at 00:00 Asia/Tashkent of their end date (`sanction: active → expired`); events stop counting at the end of the window, when cleared (BR-10) or when voided (BR-9).

### 5.3 Alternative flows

- **A1 Suspension review.** A TRS-01 item with the SLA `sanction.review_sla_working_days` shows counted and uncounted events with bases (`protected_reason` as "protected reason"), past sanctions, open disputes and appeals. A platform moderator confirms (`sanction: pending_review → active`; USR-04 runs the [02 §15.2] cascade; the track's cooling-off is lifted with `superseded`) or rejects (`→ cancelled`, `proposal_not_confirmed`; events keep counting; the holding cooling-off runs on unless lifted with `hardship_shown`). An item unanswered at the SLA alerts `platform_admin`.
- **A2 Late cancellation.** When a cancellation in APT-03 or RSP-03 would be late (BR-2), the late-cancellation step offers "Reschedule" first (no event). Donors with the PRV-01 health-data consent see the (h) reasons; others see "I am unwell or pregnant", which opens the self-check (ELG-01) so that a saved self-deferral protects the cancellation that follows (BR-8). "Cancel anyway" records the event at once.
- **A3 Stale request.** When SHD-04 sets `request.stale`, the acting requester gets the grace message with "Still needed" and "Close request". An answer, a closure or the request leaving its live states within `request.still_needed_interval_hours` leaves no event; otherwise a `stale_request` event is recorded when the grace ends.
- **A4 Conduct and serious findings** (BR-16, BR-17). **A5 Dispute** (BR-23). **A6 Corrections and voids** (BR-9, BR-20). **A7 Appeal against a decision** (BR-24 to BR-26). **A8 Amnesty** (BR-29). **A9 Regional go-live** (BR-30).
- **A10 Multi-visit pledge.** After a counted no-show on one visit, the donor gets a keep-or-withdraw prompt for the remaining visits (BR-6).

### 5.4 States and transitions

SAF-04 uses `sanction` [02 §13.2] and `appeal` [02 §13.3] without adding states or transitions; reliability events and conduct findings are records (section 7), not machines.

| State | Meaning in SAF-04 | Allowed transitions | Who or what triggers | Side effects SAF-04 adds |
|---|---|---|---|---|
| `sanction.pending_review` | A ladder (BR-15), conduct (BR-16), serious (BR-17) or re-registration (BR-32) proposal | `→ active`: a platform moderator other than the proposer confirms. `→ cancelled`: rejected (`proposal_not_confirmed`); TRS-01 flags for cancellation proposals a re-run no longer supports or whose holder died (BR-20, BR-31, OQ-9) | `system` or a `platform_moderator` proposes; another `platform_moderator` decides | TRS-01 item with SLA; holding or interim cooling-off; the person sees nothing of the proposal |
| `sanction.active` | Warning, cooling-off, suspension or ban in force | `→ expired` at 00:00 of the end date; `→ lifted` by a platform moderator (`superseded`, `hardship_shown`); `→ overturned` by `system` (`basis_corrected`) or the appeal reviewer (`appeal_upheld`) | `system` (ladder warnings and cooling-offs), `platform_moderator` | Notice (BR-33); flags; blocked-action screen; suspensions and bans run the USR-04 cascade |
| `sanction.expired`, `sanction.lifted` | Ended | None (terminal) | — | End notice except for warnings; cooling-offs, suspensions and bans keep their step (BR-12); `reversed_on_appeal` (BR-26) |
| `sanction.overturned`, `sanction.cancelled` | Unjustified, unsupported or rejected | None (terminal) | — | No step; notice for overturned except BR-8's silent case; cascaded objects stay ended ([02 §15.1] CS-4) |
| `appeal.*` | `pending_review → in_review → upheld` or `dismissed`, with `needs_info`, `cancelled`, `expired`, `archived` | As [02 §13.3.1] | Appellant, reviewer (BR-25), `system` | Single entry (BR-24); ladder effects (BR-26) |

SAF-04 reads, never writes: the `pledge` [02 §4.1], `appointment` and `walk_in_intent` [02 §6] and attendance [02 §7.1] states; the live request states and `request.stale` [02 §3.1]; `deferral.active` and `deferral.self_declared` [02 §8.3]; `report.actioned` and `report.dismissed` [02 §13.1]; centre and site states [02 §9.1], [02 §9.2]; `account.merged`, `account.deleted` and `account.deceased` [02 §10.1].

### 5.5 Screens and key UI elements

- **My reliability** (self only). Per track a header ("All good", "Warning until DD.MM.YYYY", "Pledging and booking paused until DD.MM.YYYY", "Posting requests paused until DD.MM.YYYY") and "What happens next". Events with date, "Missed visit", "Late cancellation" or "Request not confirmed", site or request code, "counts once" or "counts twice", "counts until DD.MM.YYYY" and "Dispute"; uncounted ones with their BR-7 label; cleared ones with "Cleared by your visit on DD.MM.YYYY". Sanctions with end, blocked actions and "Appeal"; disputes and appeals with status and due date. Empty: "Nothing here. Thank you for keeping your plans." Error: the last loaded view with its time. Shadow-region events are not shown.
- **Late-cancellation step** (A2): "Cancelling now counts as a late cancellation until DD.MM.YYYY" and any step it would trigger; "Reschedule", the `donor_cancellation` reasons, "Cancel anyway".
- **Blocked-action screen:** what is paused, until when and why (the code's explanation, never the events); what still works (BR-18), led by walking in with the request or case code so that the donation counts for that request ([02 §3.2]); "Plan a visit day", "My reliability", "Appeal". ACC-07 logs the refusal as `account_restricted`.
- **Dispute sheet:** the BR-23 grounds as buttons, 500 characters for "Other" with "Do not write medical details", then the outcome or "Under review, decision by DD.MM.YYYY". **Appeal form:** the decision pre-filled, a statement, up to three files, "Do not upload medical documents", then status, due date and reviewer questions.
- **Staff Reliability tab** (USR-01, USR-04, TRS-01): count, level and sanctions per track; events with weight, state and basis; disputes; appeals; the actions of section 10, each with a reason code and, for voids, a note.
- **Site dispute Task** (Blood Center Portal): "Did NAME attend SITE on DD.MM.YYYY?" with "Attended: attach the attendance" (DNR-04 correction rules) or "No record found"; no event, dispute or sanction wording.
- **Amnesty screen:** scope, dates, `amnesty_reason`, note and the counts affected; "End early" on future amnesties.

Channel matrix ([00 §5.2]):

| Step | Web | Telegram bot | Telegram mini app | SMS | Desk |
|---|---|---|---|---|---|
| Entry: notice of an event or sanction | Complete (inbox, NTF-04) | Notify; "Details", "Dispute", "Appeal" Handoff → mini app | Complete | Notify (link) | None: centre staff see no reliability data |
| Identify the person | Complete (ACC-01) | Complete (linked chat, BOT-01) | Complete (BOT-04) | None | None |
| See My reliability | Complete | Handoff → mini app | Complete | Notify (link) | Assisted (support by phone, USR-06) |
| Late-cancellation step | Complete | Partial: reschedule from reminder buttons (BOT-02); cancel in the mini app | Complete | None | Assisted (support cancels on request, timed from the request, BR-2) |
| Answer the stale-request grace message | Complete | Complete (buttons, BOT-02) | Complete | Notify (link) | Assisted (the centre moderator closes the request at the family's word, SHD-04) |
| Keep or withdraw remaining visits | Complete | Complete (buttons) | Complete | Notify (link) | Assisted (support withdraws on request, [02 §4.1]) |
| Blocked-action screen | Complete | Partial: refusal text with alternatives and a link | Complete | None | None: walk-ins are served whatever the sanction |
| Dispute an event; appeal against a decision | Complete | Handoff → mini app | Complete | None | Assisted (support on behalf, [00 §4.7 SG-9]) |
| Recovery: the action is no longer possible | Complete ([02 R-4]) | Complete ("this is no longer possible" with the status) | Complete | Notify | Assisted |

## 6. Business rules

**Events**

- **BR-1 Sources.** Only these transitions make reliability events; the weight is fixed when the event is recorded.

| Source | Event type | Weight | Occurs at |
|---|---|---|---|
| `appointment: → no_show` | `appointment_no_show` | `sanction.no_show_weight_count` | Slot start |
| `appointment: booked, reminded or confirmed → cancelled_by_donor`, late | `appointment_late_cancellation` | `sanction.late_cancellation_weight_count` | Commit |
| `pledge: pledged or confirmed → no_show` | `pledge_no_show` | `sanction.no_show_weight_count` | Slot start, or 00:00 of the planned date without a slot |
| `pledge: pledged or confirmed → withdrawn`, late | `pledge_late_withdrawal` | `sanction.late_cancellation_weight_count` | Commit |
| `request.stale` still set on a request in a live state `request.still_needed_interval_hours` after it was set (the grace) | `stale_request` | `sanction.stale_request_weight_count` | End of the grace |

- **BR-2 Late threshold.** An appointment cancellation is late when it commits less than N hours before the slot start, N being the shorter of the `appointment.cancellation_notice_hours` shown at booking (APT-02 stores it) and the value in force at cancellation (ONB-05). A pledge withdrawal is late when it commits less than `pledge.late_withdrawal_hours` before the slot start or, without a slot, before 00:00 of the planned date (SAF-04's reading of [02 §4.3]). A pledge visit served by an appointment takes the appointment's threshold and event type. Exactly N hours before is on time. A cancellation `support_agent` makes at the person's request is timed from the request (call, ticket or chat message).

- **BR-3 Evaluation moment.** Appointment no-shows are evaluated when the site's close-out of that date is signed (RPT-05), so a same-day correction `appointment: no_show → checked_in` leaves no event. Pledge no-shows are evaluated when `pledge: → no_show` commits, but not before `pledge.arrival_grace_days` has passed and, for a visit served by an appointment or intent, that site's close-out of the planned date is signed. Late cancellations and withdrawals are evaluated at once, stale requests when the grace ends. A close-out still unsigned `sanction.closeout_wait_days` after the date makes the event uncounted (`records_incomplete`). Offline sessions and paper back-entry delay the close-out, and so the evaluation, until sync and back-entry ([00 §5.3] DP-6, DP-8).

- **BR-4 Never events.** Lapsed or cancelled walk-in intents (a pledge visit an intent serves keeps its own `pledge.no_show`, [02 §6.2]); withdrawing a requested appointment (`appointment: requested → cancelled_by_donor`); leaving a waitlist; `pledge.released` visits; `appointment.cancelled_by_centre` and plans cancelled with `not_eligible_on_date` ([02 §6.3] invariant 7); `appointment.rescheduled` by either side, inside the notice period too ([02 §6.1]); a late cancellation after which the donor keeps the linked pledge visit with a new date; every attendance outcome, so a donor who came is never penalised ([02 §7.1.2] invariant 10); anything a cascade ends ([02 §15.1] CS-5); volunteer shifts; staff work.

- **BR-5 Responsible account.** Commitments events go to the holder of the pledge or appointment; conduct findings to the account whose content or behaviour was actioned. A stale event goes to the acting requester when the grace ends ([02 §3.4] invariant 10), but is uncounted (`nudges_not_delivered`) unless that account was sent one of the unanswered nudges or the grace message.

- **BR-6 No event, or one.** (a) No event for a dependant's plans (DPR-09); plans of a person without an account (desk records, DNR-01), even after they register; desk, department or organisation requests (MOD-06, HOS-03); an unclaimed guest request. (b) Commitments planned for the same date make at most one counted event per person, the heaviest; an appointment and the pledge visit it serves are one event, the appointment's. (c) After a counted no-show on a multi-visit pledge, its later visits make no event until the donor answers the keep-or-withdraw prompt, and withdrawing them in answer is never late. (d) A request makes at most one stale event, and stale events whose graces end on the same date count as one.

- **BR-7 Bases for not counting.** An event is kept uncounted when, at evaluation, a basis holds; the first in this order is recorded. Staff see the same labels, except "protected reason" for `protected_reason`.

| Basis | Applies when | The person sees |
|---|---|---|
| `region_shadow` | The event's region was not live (BR-30) | Nothing |
| `disruption` | An amnesty (BR-29), a CNT-05 emergency or an OPS-05 incident marked as affecting donor actions covers the place and date | "A disruption in your area" |
| `site_not_operating` | The site recorded no attendance that day, or on that date the centre was `centre.suspended` or `centre.closed` or the site `site.temporarily_closed` or `site.closed` ([02 §15.4]) | "The site was not working that day" |
| `records_incomplete` | The close-out was not signed in time (BR-3) | "The visit record was not completed" |
| `centre_change` | Since the person last confirmed, the centre changed the time, site or donation type, or the request was transferred ([02 §3.4] invariant 2) | "The centre changed your visit" |
| `request_not_live` | A pledge's request was not live at 00:00 of the planned date; or an appointment served a pledge visit released because its request ended ([02 §15.3]) and was not confirmed afterwards | "The request had ended or was paused" |
| `attended_elsewhere` | An attendance at any connected centre that day, other than `checked_in_in_error` | "You visited a centre that day" |
| `ineligible_on_date` | A verified donation made the planned type ineligible that day (RUL-02) | "You could not have donated that day" |
| `protected_reason` | BR-8 | "Not counted" |
| `not_confirmed_by_holder` | Staff (SCH-03), an organisation lead (DRV-04) or support made the booking and the person never confirmed it | "You did not confirm this booking" |
| `not_reminded` | The reminders scheduled after booking (APT-04) all failed to reach the person (NTF-01) for a reason outside their control: a gateway or platform failure, or a number marked dormant or foreign (ACC-05); messages the person switched off (NTF-02) count as delivered | "We could not reach you before the visit" |
| `nudges_not_delivered` | No "still needed?" nudge or grace message reached the acting requester, or an account condition or cascade suppressed them (BR-5) | "We could not reach you" |

- **BR-8 Protected reasons.** `protected_reason` applies when (a) a centre deferral (`deferral.active`, any class or centre) covers the planned date, whenever recorded; (b) a self-declared deferral (ELG-01) covers the date and was saved before the event occurred (slot start, the end of a slotless planned date, or the commit of the late cancellation), a self-deferral always starting on its check date (ELG-01 BR-13); or (c) the cancellation carried the (h) `donor_cancellation` code `declared_unwell` or `declared_pregnancy`, offered only with the PRV-01 health-data consent (CFG-07 BR-10). For (a) and (b) SAF-04 reads only a yes or no, never a code, class or reason (Health Law 265-I Art. 45; PRV-02), and it never records which of the three applied. Pregnancy is covered by TD-06a [01 §5.2], a self-deferral or `declared_pregnancy`, never asked separately. A void or overturn caused by (a) sends no message of any kind, so that a class C deferral not yet told is never revealed ([02 §8.3.2] invariant 5, [02 R-12]).

- **BR-9 Voids.** A counted event stops counting, with a `reliability_void` code, when (a) a basis of BR-7 or BR-8(a) becomes true later (a deferral recorded later with an earlier start, a self-report verified later, an attendance attached after close-out, a centre or site state corrected); (b) the visit is credited after all (`pledge: no_show → credited` or `pledge: withdrawn → credited` within `pledge.retro_claim_window_days`, or the pledge visit paired with a missed appointment reaches `pledge.credited`); (c) for a stale event, the request ends with `patient_died`, `withdrawn_patient_died` or `patient_withdrew_consent`, at any time and silently; (d) a dispute (BR-23) or appeal (BR-26) finds it invalid; (e) an amnesty covers it (BR-29); or (f) a platform moderator voids it with `moderator_correction` and a note. A finding is voided when its report becomes `report.dismissed` on appeal ([02 §13.1]) or a platform moderator voids it with a note. Re-evaluation only removes: a voided or uncounted event never counts again.

- **BR-10 Clearing.** Each attendance at a connected centre, except a check-in recorded in error, clears the oldest counted commitments event that occurred before it. Cleared events leave the count but stay visible; clearing never ends a sanction or lowers a level.

**Ladder**

- **BR-11 Tracks and count.** Tracks are `commitments` (pledges, appointments), `requests` (stale requests) and `conduct` (findings), each with its own level and sanctions. The ladder count of the first two is the sum of the weights of counted, uncleared events that occurred in the last `sanction.ladder_window_days`, recomputed on every change and daily at 00:00 ([02 R-5]); conduct has no count (BR-16). My reliability uses the same events and windows ([02 §13.2.2] invariant 7).

- **BR-12 Level.** A warning holds step 1 while `sanction.active`; a cooling-off holds step 2, and a suspension or ban step 3, for `sanction.ladder_window_days` from its start, whether active, expired or lifted. Overturned, cancelled and `reversed_on_appeal` sanctions hold nothing, nor do sanctions applied before SAF-04's release or, on the commitments and requests tracks, before the region went live. The level is the highest step held.

- **BR-13 Escalation.** On each counted commitments or requests event, the track moves exactly one step up when the count reaches the next threshold (`sanction.warning_threshold_count`, `sanction.cooling_off_threshold_count`, `sanction.suspension_proposal_threshold_count`) and the event occurred after the person was told (BR-14) of the sanction holding the current level; otherwise nothing changes. At level 2 or 3 (also after a rejected proposal, which the person never saw), each further counted event that keeps the count at or above `sanction.suspension_proposal_threshold_count` and occurred after the person's latest sanction notice on the track makes a new proposal, unless one is pending. The ladder never proposes a ban.

- **BR-14 Notice.** A person is told of a sanction when its notice is delivered on any channel (NTF-01) or it is displayed to them on web, mini app or inbox. An untold sanction appears as a sheet at the next sign-in and before the next pledge, booking or request; until then the track cannot pass that step.

- **BR-15 Steps.** Step 1: a warning that restricts nothing and ends `sanction.warning_memory_days` after its start. Step 2: a cooling-off on the track's actions (`pledge` and `book`; or `post_request`) for the code's default days (CFG-07 BR-17) or else `sanction.cooling_off_days`; an active warning runs on. Step 3: a suspension proposal for the code's default days or else `sanction.suspension_days`, plus a holding cooling-off as in step 2 when none is in force on the track. Codes: `repeated_no_shows` when no-show events carry at least half the count, otherwise `repeated_late_cancellations`; `stale_requests` on the requests track. Day counts follow [01 §1.4] R-DATE-02; ends fall at 00:00 Asia/Tashkent.

- **BR-16 Conduct track.** A finding is recorded when a platform moderator actions a report ([02 §13.1]) and marks the action as a finding with a non-serious `sanction_reason` (`fake_or_misleading`, `offensive_content`, `spam`, `repeated_unfounded_reports`, `personal_data_exposed`, `other_rule_breach`); other content actions, auto-holds and edits never are. A finding made after the person was told of the sanction holding the current conduct level proposes the next step; an earlier one is recorded without a step. The platform moderator applies that step or a lower one, never a higher one: warnings and cooling-offs take effect at once, a suspension waits for a second platform moderator with a holding cooling-off. A conduct cooling-off blocks the code's default actions (section 7) or the platform moderator's choice from the catalogue.

- **BR-17 Outside the ladder.** With a serious code (`fraud_or_scam`, `impersonation`, `ban_evasion`, `harassment_or_threats`; CFG-07 (x)) a platform moderator may propose a suspension or ban directly, which a second platform moderator must confirm ([02 §13.2.2] invariant 2). Meanwhile the proposer may apply an interim cooling-off on any catalogue actions; it is lifted with `superseded` on confirmation and overturned by `system` (`basis_corrected`) when the proposal is cancelled. These sanctions hold conduct step 3.

**Sanction model**

- **BR-18 One model.** Every restriction on an account is a `sanction` (section 7); medical rules, rate limits, kill switches, regional enablement and the capability policy are not. A cooling-off blocks only catalogue actions and never: cancelling, rescheduling or confirming own plans (a reschedule is not a new booking); walk-in intents (APT-07) and same-day queue tickets (APT-08); managing own requests and, on the requests track, urgent requests; requests, bookings and intents staff make for the person (MOD-06, SCH-03); personal blocks (SAF-02); support. No sanction, suspension and ban included, blocks walking in to donate with or without a request or case code ([02 §15.1] CS-6, [02 §10.1.2] invariant 4), own data, documents, consents, deletion and data rights, disputes or appeals; what suspensions and bans block beyond that is [02 §10.1] and USR-04.

- **BR-19 Cooling-off effects.** The account stays `account.active` with `account.restricted` listing the blocked actions and the end [02 §10.1], which ACC-07 refuses (ACC-07 BR-15). When `pledge` or `book` is blocked, `donor_status.pledge_restricted` is set [02 §8.1]: the donor leaves the request-alert fan-out (RSP-01, RSP-05) and OUT-02's proposed candidates (registry searches still find them, unmarked), and shortage appeals and recall offer walk-in and intent actions only. Existing pledges, appointments, intents, requests and teams are untouched. When a medical block and a sanction refuse the same action, only the medical wording of RUL-02 or DPR-02 shows.

- **BR-20 Re-run.** When an event or finding is voided, its track is replayed without it. A ladder sanction stands only if the count at its triggering event still reached its threshold and the sanction holding the step below still stands; a moderator's conduct sanction stands only if its finding stands. Others become `overturned` (`basis_corrected`); unsupported pending proposals are flagged in TRS-01 for cancellation (OQ-9). A re-run never creates, moves or lengthens a sanction.

- **BR-21 Overlaps.** At most one pending proposal per account and track, and one active sanction per type and track except after a merge (BR-31). A warning runs on under a cooling-off; a suspension or ban lifts the track's cooling-off (`superseded`), and a ban the track's suspension. Sanctions on other tracks run on; the account shows the most restrictive ([02 §10.1.2] invariant 2). A transition processed twice makes one event. Platform moderators may shorten a sanction or lift it with `hardship_shown` (for example a donor whose relative now needs blood), never lengthen it. A pending proposal is not a decision and cannot be appealed.

- **BR-22 Parameter changes.** New weights apply to events recorded later, new thresholds and durations to sanctions created later; no change issues, overturns or reshapes a sanction without a new event.

**Disputes and appeals against decisions**

- **BR-23 Disputes.** The person may dispute each counted event once while it counts; it counts until decided, and the dispute becomes moot if the event is voided or cleared meanwhile. Grounds (`reliability_void`):
  - `came_to_centre`: an attendance that day at any connected centre voids at once; otherwise the site's registrars get a Task (section 5.5).
  - `donated_elsewhere`: a verified donation voids; otherwise the self-report (GAM-01) is offered and its verification voids.
  - `site_closed_or_turned_away` (including a walk-in turned away at the same-day cap, which leaves no attendance, [02 §7.1]): a centre cancellation or `site_not_operating` voids; otherwise a Task to the site.
  - `cancelled_in_time`: a cancellation attempt logged before the threshold (a failed cancel, a support request) voids; otherwise a platform moderator decides, using the time of the person's Telegram message.
  - `did_not_book`: `not_confirmed_by_holder` voids; otherwise a platform moderator decides and may start an account-security check (ACC-05).
  - `private_reason` ("A private or health reason, no details needed"): accepted at once up to `sanction.private_reason_disputes_per_window_count` per ladder window and never shown to staff; beyond it, refused with the explanation that cancelling with a health reason never counts and a self-check link.
  - `other`: up to 500 characters; a platform moderator decides.

  A site Task unanswered after `sanction.dispute_task_working_days` goes to a platform moderator in TRS-01 and shows as overdue to the centre admin; when the site cannot show the person was absent, the event is voided. A dispute outcome is not appealable; the person appeals the sanction it supports.

- **BR-24 Single appeal entry.** Every appealable decision (a sanction, a content action on a report, a request rejection or removal as invalid, a recognition or leaderboard exclusion) carries one "Appeal" action and form, one appeal per decision ([02 §13.3.2] invariant 1), lodged within `appeal.request_window_days` for request decisions or `appeal.window_days` from the decision notice otherwise. Decisions come within `appeal.request_decision_hours` or `appeal.decision_working_days` (`OD-12` default), sanctions in force first. The decision stays in force meanwhile; resubmitting a rejected request cancels its appeal ([02 §13.3.2] invariants 2, 3). Medical notices carry no "Appeal" and name the issuing centre ([02 R-11]). From SAF-04's release every new appeal uses this entry; open ones finish with their reviewers.

- **BR-25 Reviewers.** Request decisions: the `regional_coordinator` of the centre's viloyat (V1, CTR-04), otherwise a platform moderator under TRS-02; everything else: a platform moderator in TRS-01. Never the appellant, the reporter, anyone who decided, proposed, applied, confirmed or second-reviewed the decision, or staff of a deciding centre ([02 §13.3.2] invariant 1, [02 §13.1.2] invariant 4).

- **BR-26 Outcomes.** Upheld (`decision_overturned`, `decision_changed`): an active sanction becomes `overturned` (`appeal_upheld`) or the reviewer replaces it with a lighter one with the same start; events or findings marked invalid are voided and the re-run follows (BR-20). An expired or lifted sanction cannot change state, so it is marked `reversed_on_appeal`, holds no step and shows "Overturned on appeal" (OQ-4). Dismissed (`decision_stands`): reasons and the complaint route (USR-07). An expired appeal (`information_not_received`) leaves the decision standing.

**Visibility, regions, accounts and messages**

- **BR-27 Visibility.** Events, standings, findings, disputes and sanctions are visible only to the person and the roles of section 10. Centre staff see only "Platform account suspended" or "banned" (DNR-09 BR-13); requesters, invitees, hosts, organisations, hospitals and the public see nothing ([02 §13.2.2] invariant 6, [00 §5.1] MS-3). Dispute Tasks name a visit, never an event or dispute.

- **BR-28 Matching input.** RSP-01 receives one yes or no per donor: whether the commitments track holds a counted, uncleared event. It may only order otherwise equal matches last, never filter or appear in an explanation, and is never shown to staff.

- **BR-29 Amnesty.** A platform moderator may declare an amnesty for the country, regions or sites and a past or future date range, with an `amnesty_reason` and a note; covered events become uncounted (`disruption`), the ladder re-runs and `platform_admin` is notified. A platform moderator or `platform_admin` may end a future amnesty early. A declared CNT-05 emergency or an OPS-05 incident marked as affecting donor actions acts the same without a declaration.

- **BR-30 Regional mode.** The commitments and requests tracks run per region under the CFG-06 mode `reliability_ladder` (proposed, OQ-6): off; shadow (events recorded as `region_shadow`, nothing shown, sent or applied, simulated steps reported to `platform_admin`); live. Only events occurring after go-live count; switching to off or shadow stops new events and sanctions while those in force run on ([02 R-7]); events of an earlier live period keep counting within the window. The region is the site's (SHD-01) or, for slotless pledge visits and requests, the responsible centre's. The conduct track and the appeal entry are national from release.

- **BR-31 Merge and death.** On a merge (USR-02), events, findings, open disputes and appeals move to the survivor and sanctions in force apply there ([02 §15.2]), running on even when two share a type and track; nothing escalates until a new event, and a merge reversal moves everything back. On death (USR-09) no new events arise, every message stops ([00 §5.1] MS-6), appeals in `appeal.pending_review` are cancelled ([02 §15.2]), sanctions in force run out silently and pending proposals are flagged in TRS-01 for cancellation (OQ-9).

- **BR-32 Re-registration.** When SAF-03 links a new account by PINFL or document number (never by phone alone, [03 §5]) to one deleted during a suspension, the ladder proposes a suspension (origin `carried_over`) from the linking day to the original end, decided as in A1 without a holding cooling-off; nothing once that end has passed. Warnings, cooling-offs and events are not carried over (OQ-5).

- **BR-33 Messages.** SAF-04 messages are `personal` and transactional, outside the contact budget (SHD-08), and cannot be switched off (NTF-02). A counted event is told inside the owner's no-show or late-cancellation notice when that is still to be sent, otherwise in one reliability update a day combining the day's events. Messages produced between `quiet_hours.start_time` and `quiet_hours.end_time` wait until `quiet_hours.end_time`, except replies to the person's own action. No message names a health reason, deferral, pregnancy or protected basis; no SMS carries reason text (CFG-07 BR-11); every sanction notice says that lifting a sanction never needs a payment, code or phone call and happens only in the app or through official support (SAF-01).

Parameters ("proposed": additions to [02 §16.11] under [02 §17] OI-16 and OQ-1). `platform_admin` edits the `sanction.*` and `appeal.*` values in CFG-03 within the range (CFG-03 BR-28); seeded values apply until then:

| Parameter | Default; range | Who can change |
|---|---|---|
| `sanction.no_show_weight_count`, `sanction.late_cancellation_weight_count`, `sanction.stale_request_weight_count` (proposed) | 2, 1, 1; 1-5, 0-5, 0-5 | `platform_admin` (CFG-03) |
| `sanction.warning_threshold_count`, `sanction.cooling_off_threshold_count`, `sanction.suspension_proposal_threshold_count` (proposed) | 3, 5, 7; 2-10, 3-15, 4-20, each below the next | `platform_admin` (CFG-03) |
| `sanction.private_reason_disputes_per_window_count` (proposed) | 1; 0-3 | `platform_admin` (CFG-03) |
| `sanction.dispute_task_working_days`, `sanction.closeout_wait_days` (proposed) | 2, 7; 1-5, 2-14 | `platform_admin` (CFG-03) |
| `sanction.ladder_window_days`, `sanction.warning_memory_days` | [02 §16.11]; 90-365, 30 up to the window | `platform_admin` (CFG-03) |
| `sanction.cooling_off_days`, `sanction.suspension_days`, `sanction.review_sla_working_days` | [02 §16.11]; 3-30, 7-90, 1-5; per-code days in CFG-07 | `platform_admin` (CFG-03; codes by CFG-07 change set) |
| `appeal.window_days`, `appeal.request_window_days`, `appeal.decision_working_days`, `appeal.request_decision_hours`, `appeal.needs_info_timeout_hours`, `appeal.archive_after_days` | [02 §16.11] | `platform_admin` (CFG-03), within `OD-12` |
| `pledge.late_withdrawal_hours`, `pledge.arrival_grace_days`, `pledge.retro_claim_window_days`; `request.still_needed_interval_hours`, `request.stale_after_unanswered_nudges`; `quiet_hours.start_time`, `quiet_hours.end_time` | [02 §16.2], [02 §16.1]; CFG-05 | Their owners (RSP-03, SHD-04, CFG-05); read here |
| `appointment.cancellation_notice_hours` | [02 §16.4], per centre | `centre_admin` (ONB-05) |
| CFG-06 regional mode `reliability_ladder` (proposed) | Off everywhere; shadow before live | `platform_admin` ([00 §4.6 M51]) |

## 7. Data

Reliability event (personal data; the person and the roles of section 10):

| Field | Type | Required | Validation / allowed values | Notes |
|---|---|---|---|---|
| Account; track | Reference; `commitments` or `requests` | Yes | BR-5 | — |
| Type | Enum | Yes | The five types of BR-1 | — |
| Source; paired source | References | Yes; no | Appointment, pledge visit or request; the pledge visit an appointment serves | BR-6 |
| Site or responsible centre; region | Reference; SHD-01 code | Yes | Code valid on the date | BR-30 |
| Occurred at; evaluated at | Date-time, Asia/Tashkent | Yes | BR-1, BR-3 | — |
| Notice period applied | Integer hours | Late types | BR-2 | — |
| Weight; counted | Integer 0-5; yes or no | Yes | Fixed at recording | — |
| Basis | `reliability_exemption` code | When uncounted | BR-7, BR-8 | `protected_reason` shown to staff as "protected reason"; no health code stored |
| Void: code, at, by, note | `reliability_void` code; date-time; actor; up to 500 characters | When voided | BR-9 | Note staff only |
| Cleared at; clearing attendance | Date-time; reference | No | BR-10 | — |
| Dispute: ground, text, opened, outcome, decided by, at | `reliability_void` ground; up to 500 characters; date-time; `voided`, `stands` or `moot`; actor; date-time | When disputed | BR-23 | `private_reason` seen by the person and `system` only; text never sent to centres |

Conduct finding (same class and visibility): account; report; `sanction_reason` code; actioned by and at; step proposed and applied; void code, actor and time. The reporter is never named to the person ([02 §13.1.2] invariant 1).

Sanction attributes added to [02 §13.2], with no new states: type (`warning`, `cooling_off`, `suspension`, `ban`); track; origin (`ladder`, `moderator`, `outside_ladder`, `interim`, `carried_over`); `sanction_reason` code within its allowed types (CFG-07 BR-17); blocked actions (cooling-offs, at least one); start; end (none for bans); triggering event and basis (events, findings or report); proposed by, decided by, second reviewer (never the proposer); notice delivered at (BR-14); `reversed_on_appeal`; staff note of 10-500 characters, never shown to the person (CFG-07 BR-8).

Appeal attributes added to [02 §13.3]: decision type and reference; statement of 20-2,000 characters; up to three JPEG, PNG or PDF files of up to 5 MB, location metadata removed; channel (web, mini app, support on behalf); `review_outcome` code; reasoned answer of up to 2,000 characters in the appellant's language and the tone of [00 §5.6] WR-10. Amnesty: scope (national, SHD-01 regions or sites), dates, `amnesty_reason`, note of up to 500 characters, declared and ended-early by and at, counts affected.

Reference data:
- **Blockable actions** (owned here, labels through LOC-03): `pledge` (new, invitation-link and waitlist pledges, RSP-03, REQ-05); `book` (new and requested appointments, intent conversions, APT-02); `post_request` (REQ-01, BOT-05); `relay_message` (SAF-01); `file_report` (SAF-02); `edit_public_profile` (DPR-08); `create_team_or_event` (GRW-02, GRW-04); `volunteer_sign_up` (DRV-08 BR-9); `submit_self_report` (GAM-01); from V2 `propose_feature` (PUB-09 BR-24). A feature adding a user action that must be blockable adds it here by a SAF-04 change before release.
- **Default actions per non-serious conduct code:** `fake_or_misleading` → `post_request`, `edit_public_profile`, `submit_self_report`; `offensive_content` → `edit_public_profile`, `relay_message`, `create_team_or_event`, `propose_feature` (V2); `spam` → `relay_message`, `post_request`, `file_report`, `create_team_or_event`, `propose_feature` (V2); `repeated_unfounded_reports` → `file_report`; `personal_data_exposed` → `post_request`, `relay_message`, `edit_public_profile`; `other_rule_breach` → the platform moderator's choice. Interim cooling-offs may block any action.
- **CFG-07 change set at V1** on the keys CFG-07 section 7.3 reserves (CFG-07 BR-19): `sanction_reason` codes `repeated_no_shows`, `repeated_late_cancellations`, `stale_requests`; (h) `donor_cancellation` codes `declared_unwell`, `declared_pregnancy`; and three families: `reliability_exemption` (the twelve bases of BR-7); `reliability_void` (person-selectable `came_to_centre`, `donated_elsewhere`, `site_closed_or_turned_away`, `cancelled_in_time`, `did_not_book`, `private_reason`, `other`; plus `exemption_found_later`, `credited_after_all`, `compassionate_closure`, `appeal_upheld`, `amnesty`, `moderator_correction` (n), `finding_reversed`); `amnesty_reason` (`natural_disaster`, `connectivity_outage`, `platform_incident`, `centre_wide_disruption`, `public_emergency`, `other` (n)). Existing codes used: `proposal_not_confirmed`, `superseded`, `hardship_shown`, `basis_corrected`, `appeal_upheld`; `decision_overturned`, `decision_changed`, `decision_stands`, `information_not_received`; `account_cascade`.
- **Seeded at launch:** that change set with texts under CFG-07 BR-5; per-code default days in `sanction_reason`; SHD-01 regions, all off in CFG-06; the CFG-03 holiday calendar; the NTF-03 templates of section 9.

## 8. Edge cases and error handling

| # | Scenario | Expected behaviour / business handling |
|---|---|---|
| 1 | Cancel while close-out marks the no-show; two platform moderators decide one proposal; a void and a "stands" land together | First committed transition wins ([02 R-4]); a void always takes effect (BR-9) |
| 2 | Appointment and its pledge visit missed; two commitments for one date; multi-visit pledge abandoned | One counted event (BR-6) |
| 3 | Notice period lengthened or shortened after booking | The shorter value applies (BR-2) |
| 4 | Cancellation sent before the threshold commits after it (weak network, Telegram delay, support queue) | Commit time decides, support cancellations from the request (BR-2); OPS-05 incidents cover platform delays; otherwise the `cancelled_in_time` dispute |
| 5 | Cancellation exactly at the threshold | On time (BR-2) |
| 6 | The donor came but was not attached, or gave elsewhere that day | No event before close-out; afterwards the attendance exempts or voids (BR-7, BR-9) |
| 7 | A deferral recorded later starts before the missed visit, including an untold class C deferral | Voided with no message; "Not counted"; staff see "protected reason" (BR-8) |
| 8 | A self-deferral saved after the missed slot, the same day | Does not protect (BR-8); the `private_reason` dispute remains |
| 9 | A pregnant donor without health-data consent must cancel late | Self-check first; a self-deferral saved before the cancellation protects it (A2, BR-8) |
| 10 | Bot blocked, SMS failed, dormant or foreign-marked number; warning never delivered | `not_reminded` only when outside the person's control; no escalation until seen (BR-7, BR-14) |
| 11 | Site closed after a power cut without cancelling; public holiday or government-shifted working day with uncancelled bookings ([03 §10]); suspended centre whose bookings stay valid in its grace ([02 §15.4]) | `site_not_operating` (BR-7) |
| 12 | Close-out never signed (paper-only day; centre where Bedonor is not the record system, `OD-13`) | `records_incomplete` after `sanction.closeout_wait_days` (BR-3) |
| 13 | Offline mobile session (SCH-07) or paper back-entry | Evaluation waits; later back-entries void (BR-3, BR-9) |
| 14 | Flood, earthquake, regional internet outage | Amnesty, CNT-05 emergency or OPS-05 incident (BR-29) |
| 15 | A family at a bedside answers "still needed?" late; the patient dies | An answer in the grace leaves no event; a compassionate or takedown ending voids silently (A3, BR-9) |
| 16 | A request ends while a pledged donor's appointment stays valid ([02 §15.3]) | `request_not_live` unless confirmed afterwards (BR-7) |
| 17 | A family's requests for two components go stale together | One counted event per grace-end date (BR-6) |
| 18 | Delegation changes, or a guest request is claimed, during the nudges | Counted only if the acting requester was sent a nudge or the grace message (BR-5) |
| 19 | A requester in a requests cooling-off marks requests urgent to get round it | Centre moderation checks urgency (MOD-01); misuse may become a `fake_or_misleading` finding, which blocks urgent online requests too (BR-16, BR-18) |
| 20 | Fake accounts pledge and never come | Events count; TRS-03 gets the "rapid pledge and no-show cycles" pattern; serious codes act outside the ladder (BR-17) |
| 21 | Repeated `declared_unwell` on late cancellations | Always protected; only suppressed aggregates (section 12) |
| 22 | Many voided disputes at one site | Void rate to CTR-03 and ANA-02; SAF-04 never sanctions staff |
| 23 | Serial unfounded disputes | Each decided; disputing is never blocked or sanctioned (BR-18) |
| 24 | A pledged walk-in turned away at the walk-in cap (no attendance) | `site_closed_or_turned_away`: Task to the site; voided unless the site shows absence (BR-23) |
| 25 | Late cancellation, then a visit on another day | Counts; the attendance clears it (BR-10) |
| 26 | Serial rescheduling inside the notice period | Never an event (BR-4); staff see only booking history |
| 27 | A donor in a cooling-off has a relative who now needs blood | Walk-in with the request code is credited; lift with `hardship_shown` (BR-18, BR-21) |
| 28 | Staff or an organisation lead book a donor in a cooling-off | Allowed, so the sanction stays invisible; uncounted unless confirmed (BR-7, BR-18) |
| 29 | A suspended or banned person walks in | Served on medical grounds; the donation enters the ledger ([02 §10.1.2] invariant 4) |
| 30 | Deletion during a suspension then re-registration; a reissued number reaching a new person | Linked by PINFL or document only (BR-32, [03 §5]) |
| 31 | Merge, then merge reversal | Everything moves and moves back; no escalation without a new event (BR-31) |
| 32 | Death with sanctions, proposals or appeals open | BR-31 |
| 33 | Telegram-only, SMS-only or no-smartphone person | Links in every notice; support reads the standing and lodges disputes and appeals; walk-ins served |
| 34 | Live-region donor books in a shadow region; slotless pledge visit | The site's region, else the responsible centre's (BR-30) |
| 35 | A staff member who is also a donor | Own commitments count; a cooling-off never touches role assignments (ACC-07 BR-15); a suspension blocks them ([02 §15.2]) |
| 36 | Under-18, pre-member (V2), permanently deferred or age-limited person | No commitments, or plans cancelled centre-side: no events (BR-4, [02 §8.1.2] invariant 9) |
| 37 | Thresholds changed mid-window; evaluation fails or runs twice | BR-22; idempotent retry; a failure unresolved at the next 00:00 run alerts `platform_admin` |
| 38 | A look-alike bot or channel demands payment to "unlock" an account ([03 §6]) | Every sanction notice says lifting never needs payment, codes or calls (BR-33); reports to SAF-02, TRS-03 |
| 39 | A person whose `file_report` is blocked is harassed | Personal block (SAF-02); support (USR-06) refers the case to TRS-01 with `staff_referral` |
| 40 | A platform moderator voids events or declares an amnesty to favour an acquaintance | Never on own account or decision; every void and amnesty is audited with its note and reported per moderator to PRA-06 |
| 41 | A medical block and a sanction refuse one action (untold class C deferral plus a cooling-off) | Only the medical neutral wording shows (BR-19) |
| 42 | Karakalpak or Uzbek Cyrillic reader; SMS fallback | Chosen language and script (LOC-04); SMS in GSM-7 Latin unless Cyrillic was chosen ([00 §5.1] MS-4) |

**Offline and low-literacy** ([00 §5.2] OL-1 to OL-6):
- **OL-1 No connection.** Nothing here is needed to donate; walk-ins are served whatever the standing. Disputes and appeals wait for a connection or go through support by phone; a dispute stays open while the event counts.
- **OL-2 No smartphone.** Plans made by staff or a proxy never count unless confirmed (BR-6, BR-7); support explains the standing after the USR-06 identity check and lodges disputes and appeals.
- **OL-3 Shared phone.** Notices say only what happened, what is paused and until when; protected reasons show only "Not counted", behind sign-in.
- **OL-4 Low literacy.** One action per message, plain words ("Missed visit", "Paused until"), icons with words, "Reschedule" before "Cancel anyway"; plain-language variants from V1 (PUB-06); voice from V2 (NTF-07).
- **OL-5 Language and script.** uz-Latn, uz-Cyrl, ru; Karakalpak and donor English from V1 (LOC-04); SMS in GSM-7 Latin.
- **OL-6 Data cost.** My reliability is text only and loads on demand; notices carry no images.

## 9. Notifications and integrations

| Message | Trigger | Recipient | Class | T or B | Channels | Notes |
|---|---|---|---|---|---|---|
| Reliability line | Event counted before the owner's notice goes | Person | `personal` | T | Inside the owner's no-show or late-cancellation notice (APT-03, RSP-03, SCH-03, RPT-05, MOD-03) | "Counts until DATE", "Dispute"; never a reason |
| Reliability update | Event counted after the owner's notice went | Person | `personal` | T | Bot with "Details" and "Dispute", SMS fallback with link, inbox | At most one a day |
| Stale-request grace message | `request.stale` set | Acting requester | `personal` | T | Bot with "Still needed" and "Close request", SMS fallback with link, inbox | Says when it would count; never after a compassionate closure |
| Keep or withdraw visits | Counted no-show on a multi-visit pledge | Donor | `personal` | T | Bot buttons, SMS fallback with link, inbox | BR-6 |
| Warning; cooling-off | Steps 1 and 2; holding, interim or conduct cooling-off | Person | `personal` | T | Bot with "Details" and "Appeal", SMS fallback with link, inbox | What counted, what is blocked until when, what still works, appeal route, no-payment line |
| Suspension; ban | `sanction.active` | Person | `personal` | T | As above | Sent by USR-04 with SAF-04's content |
| Ended; overturned | `→ expired`, `→ lifted` (not warnings), `→ overturned`, `reversed_on_appeal` | Person | `personal` | T | Bot, SMS fallback, inbox | Neutral; none when caused by a centre deferral (BR-8) |
| Dispute messages | Dispute opened, decided or moot | Person | `personal` | T | Bot, SMS fallback, inbox | Never echoes `private_reason` |
| Appeal messages | `appeal` transitions [02 §13.3.1] | Appellant; on `upheld` also the deciding centre or platform moderator | `personal` | T | Bot, SMS fallback, inbox; portal inbox for deciders | Expected decision time; questions with one reminder at half the timeout; reasons and, when dismissed, the complaint route (USR-07) |
| Region goes live | Regional mode set to live | Holders of open commitments or live requests there | `personal` | T | Bot, SMS fallback, inbox | Once per person and region; links the published rules |
| Tasks | Proposal, dispute check, SLA breach, amnesty, evaluation failure | `platform_moderator`; the site's `centre_registrar` and `centre_admin`; `platform_admin` | — | — | TRS-01, Blood Center Portal, Admin Portal | Not messages |

No SAF-04 message names a health reason, deferral, pregnancy or protected basis, so none needs the `health` class ([00 §5.1]). Messages go only to verified destinations (MS-5), carry the official-handle footer (MS-7), tell no third party of an event or sanction (MS-3) and yield to the cascades and the compassionate closure (MS-6); timing and throttling follow BR-33.

- **Reads:** RSP-03, RSP-04, MOD-03, APT-02, APT-03, APT-04, SCH-03, SCH-04, RPT-05, SHD-04, DNR-04, DEF-01, ELG-01, GAM-01, NTF-01, ONB-05, CTR-01, CNT-05, OPS-05, CFG-03, CFG-05, CFG-06, CFG-07.
- **Used by:** USR-04 and TRS-01 (apply the model); TRS-02 and CTR-04 (appeals); ACC-07 (refusals); RSP-01, RSP-05 and OUT-02 (BR-19, BR-28); the owners of blockable actions (section 7); DPR-02 (banner); TRS-03 (patterns); SAF-03 (BR-32); USR-02 (merge); PRA-02 (exports); ANA-02 (KPIs).

## 10. Permissions and privacy

| Capability | Who |
|---|---|
| View standing, events, sanctions | The person (own); `support_agent` (read, audited); `platform_moderator`, `platform_admin` (read); centre roles see only the account state (DNR-09 BR-13) |
| Dispute; appeal against a decision | The person; `support_agent` at the person's request, marked on behalf ([00 §4.7 SG-9]) |
| Answer a dispute Task | `centre_registrar` of the site, visit facts only |
| Void, amnesty; confirm, reject, cancel, apply, lift, second-review; decide escalated disputes and non-request appeals | `platform_moderator` ([00 §4.6 M45]), never on own account or own decision |
| Decide appeals against request decisions | `regional_coordinator` for its viloyat ([00 §4.6 M40]); otherwise `platform_moderator` under TRS-02 |
| Parameters (CFG-03) and regional mode (CFG-06) | `platform_admin` ([00 §4.6 M51]) |
| End a future amnesty early | `platform_moderator`, `platform_admin` |

`compliance_officer` reads SAF-04 audit entries (OPS-01) and handles data-subject requests (PRA-02); `platform_analyst` (V1) sees suppressed aggregates only; `protected_reason` and `private_reason` detail is seen by the person and `system` only; no other role has access.

Legal basis ([00 §5.4] LC-8):

| Data flow | Legal basis | Operator |
|---|---|---|
| Events, standings, findings, sanctions, disputes, appeals | Ordinary-data consent and the terms accepted at registration (PRV-01, PRA-01), which publish the ladder before a region goes live, under Personal Data Law ZRU-547 (2019); article to be named by legal in the PRV-04 register (unverified) | Platform (`OD-14` default) |
| `declared_unwell`, `declared_pregnancy` (held by APT-03 and RSP-03) | Health-data consent (ZRU-547 Art. 25; PRV-01; `OD-09` default) | Platform |
| Deferral cover as a yes or no | The consents under which centres record deferrals and donors save self-deferrals, read as donor status (DPR-02) reads them; never shown (Health Law 265-I Art. 45; PRV-02) | Centres for centre deferrals; platform for the rest |
| `private_reason` ground | Ordinary-data consent as a reason-free ground, an (unverified) reading under `OD-09` (OQ-10); if ruled health data, offered only with the health-data consent | Platform |
| Appeal statements and files | Ordinary-data consent; anything medical under [02 R-12] | Platform; the deciding centre for request appeals |

- **Retention (PRV-04):** an event is deleted when it leaves the window unless a sanction cites it (then `appeal.window_days` after that sanction ends), a dispute or appeal about it is open, or a legal hold applies; anonymised counts stay. Findings follow the same rule within the report's retention ([02 §13.1.3]). Warnings and cooling-offs are deleted `appeal.window_days` after the later of their end and the end of the window from their start; suspensions and bans are kept as fraud-prevention data, also after account deletion ([02 §15.2]). Appeals reach `appeal.archived` after `appeal.archive_after_days`. Access, correction (through a dispute) and export cover all SAF-04 records (ZRU-547 Art. 31; PRA-02).
- **Automated decisions:** only warnings and cooling-offs take effect without a person, and each can be disputed or appealed against; every suspension and ban is a platform moderator's decision.
- **Audit (PRV-03, [02 R-2]):** event recording, bases, voids with actor and note, clearing; sanction and appeal transitions; dispute Tasks and answers; staff views of standings and proposals; amnesties; parameter and regional-mode changes; support acting on behalf.

## 11. Localization and regional notes

- Terms of [00 §2.14]: Reliability event (ishonchlilik hodisasi / событие надёжности), Reliability standing (ishonchlilik ko'rsatkichi / показатель надёжности), Sanction ladder (sanksiyalar zinapoyasi / лестница санкций), Warning (ogohlantirish / предупреждение), Cooling-off (vaqtinchalik cheklov / временное ограничение), Suspension (hisobni vaqtincha to'xtatish / приостановка учётной записи), Ban (hisobni doimiy bloklash / бессрочная блокировка), Appeal against a decision (qarorga e'tiroz / обжалование решения); No-show (kelmaslik / неявка) [00 §2.6]. Strings through LOC-03, code texts through CFG-07 (button labels of up to 40 characters, CFG-07 BR-5), Uzbek Cyrillic derived by LOC-02, Karakalpak and donor English through LOC-04 from V1.
- Wording is factual, never accusatory ("We missed you", "Paused until"), gentlest towards families of patients in hospital [03 §13], with no guilt phrasing ([00 §5.6] WR-10).
- Asia/Tashkent for windows, ends and thresholds; DD.MM.YYYY and 24-hour times [03 §9]; working-day timers on the CFG-03 calendar with government-shifted days [03 §10]. Holidays and Ramadan bring no automatic exemption; a site closed on a holiday without cancelling is `site_not_operating`.
- Support confirms a caller by the registered +998 number and the USR-06 identity check before reading a standing; notices say nothing sensitive on shared or reissued numbers [03 §5].
- Regions go live one by one through CFG-06, Toshkent shahri (UZ-TK) first; in Qoraqalpog'iston Respublikasi (UZ-QR) notices are also offered in Karakalpak (LOC-04).

## 12. Analytics and success metrics

Events: event recorded (type, track, region, counted, basis); void (code) and clearing; late-cancellation step outcome (rescheduled, self-check opened, cancelled, abandoned); blocked-action screen and alternative chosen; sanction created (type, track, origin, code); proposal decided (outcome, time); dispute (ground, outcome, decider, time); appeal (decision type, outcome, reviewer role, time); amnesty (scope, events affected).

KPIs: the goals of section 2; no-show and late-cancellation rates per region and site, shadow against live; reschedule rate at the late step; donors in a cooling-off; 12-month return of warned donors; proposal and dispute-Task SLA compliance; dispute void and `records_incomplete` rates per site (to CTR-03); `private_reason` acceptance rate; appeal reversal rate by decision type; voids and amnesties per platform moderator (PRA-06); time from `request.stale` to answer. Figures on protected cancellations or `private_reason` are suppressed below the GMA-03 minimum cell size.

## 13. Acceptance criteria

1. **AC-1 (BR-1, BR-3)** Given a live region, when the signed close-out moves a booked appointment to `appointment.no_show`, then one `appointment_no_show` counts from the slot start with `sanction.no_show_weight_count`; given `appointment: no_show → checked_in` before close-out, then no event exists.
2. **AC-2 (BR-2, edges 3, 4, 5)** Given a notice period changed after booking, then lateness uses the shorter value; given a donor who phoned support before the threshold, when the agent cancels after it, then no event; a cancellation exactly at the threshold is on time.
3. **AC-3 (BR-2)** Given a slotless pledge visit, when the donor withdraws less than `pledge.late_withdrawal_hours` before 00:00 of the planned date, then a `pledge_late_withdrawal` counts; a visit served by an appointment takes the appointment's threshold and type.
4. **AC-4 (BR-4, edges 26, 36)** Given a lapsed intent, a withdrawn requested appointment, a released pledge, a centre cancellation, a `not_eligible_on_date` cancellation, reschedules inside the notice period, a late cancellation keeping the pledge visit with a new date and an attendance ending `attendance.deferred_at_screening`, then none makes an event.
5. **AC-5 (BR-5, BR-6, edges 2, 17, 18)** Given a stale desk request, a dependant's missed booking or a desk record without an account, then no event; given an appointment and its pledge visit missed, or two commitments for one date, then one event counts; given two stale graces ending the same day, then one counts; given a new delegate sent no nudge, then the stale event is uncounted (`nudges_not_delivered`).
6. **AC-6 (BR-6)** Given a counted no-show on a multi-visit pledge and an unanswered keep-or-withdraw prompt, when the next visit is missed, then no event; withdrawals in answer are never late.
7. **AC-7 (BR-7)** Given the centre moved the slot after the donor's last confirmation, when the donor misses it, then it is `centre_change`.
8. **AC-8 (BR-8, BR-9, edge 7)** Given a counted no-show, when a physician records a class C deferral starting earlier, then it stops counting, no message is sent, any sanction it supported is overturned silently, the person sees "Not counted" and staff "protected reason".
9. **AC-9 (BR-8, edges 8, 9, 21)** Given a self-deferral saved at 10:00 covering a 14:00 slot, then the miss is `protected_reason`; saved at 15:00 the same day, then it counts; with the health-data consent, late cancellations with `declared_unwell`, however many, never count; without it the (h) reasons are absent and the self-check is offered.
10. **AC-10 (BR-7, edges 6, 10, 28)** Given every reminder lost to a gateway failure, a staff-made booking never confirmed, or an attendance at another connected centre that day, then the miss is `not_reminded`, `not_confirmed_by_holder` or `attended_elsewhere`; given reminders the person switched off, then it counts.
11. **AC-11 (BR-7, edges 11, 16)** Given a site with no attendance that day, a holiday with uncancelled bookings, a `centre.suspended` centre or a `site.temporarily_closed` site, then a miss is `site_not_operating`; given an appointment whose pledge was released by fulfilment and not confirmed afterwards, then it is `request_not_live`.
12. **AC-12 (BR-3, edges 12, 13)** Given a close-out unsigned after `sanction.closeout_wait_days`, then the miss is `records_incomplete`; given an attendance back-entered from paper or synced after close-out, then the no-show is voided and the ladder re-runs.
13. **AC-13 (BR-9)** Given a counted pledge no-show credited by a retroactive claim within `pledge.retro_claim_window_days`, then it is voided and stays voided if the credit is later reversed.
14. **AC-14 (BR-1, BR-9, edge 15)** Given `request.stale`, when the requester answers within `request.still_needed_interval_hours`, then no event; given a counted stale event, when the request closes as `patient_died`, then it is voided and no message mentions it.
15. **AC-15 (BR-10, edge 25)** Given two counted commitments events, when the donor attends a connected centre, then the older is cleared and shown as cleared and sanctions are unchanged.
16. **AC-16 (BR-11, BR-13, BR-15)** Given level 0, when a counted event brings the count to `sanction.warning_threshold_count`, then a warning is active with `repeated_no_shows` if no-shows carry at least half the count, otherwise `repeated_late_cancellations`; events older than `sanction.ladder_window_days` no longer add.
17. **AC-17 (BR-13, BR-14, edge 10)** Given an unseen warning, when an event reaches `sanction.cooling_off_threshold_count`, then no cooling-off starts and the warning sheet shows at the next sign-in or pledge; the next qualifying event afterwards starts it.
18. **AC-18 (BR-15, BR-19)** Given a seen warning, when an event reaches `sanction.cooling_off_threshold_count`, then a cooling-off blocks `pledge` and `book`, the warning runs on, `donor_status.pledge_restricted` is set, alerts and OUT-02 proposals stop and shortage appeals offer only walk-in and intent actions.
19. **AC-19 (BR-18, edges 27, 29, 35)** Given a commitments cooling-off, then pledging and booking show the blocked-action screen while rescheduling, an intent and a walk-in with a request code succeed, the walk-in being credited to the request; a suspended walk-in is served and the donation enters the ledger; a staff member's assignments are untouched.
20. **AC-20 (BR-18, edge 19)** Given a requests cooling-off, when the person posts a standard request, an urgent request and a pledge, then only the standard request is refused, with the desk route shown; under a `fake_or_misleading` cooling-off the urgent request is refused too.
21. **AC-21 (BR-13, BR-15, BR-21)** Given a seen cooling-off in force, when an event reaches `sanction.suspension_proposal_threshold_count`, then one proposal exists without a second cooling-off, the person sees nothing of it, a further event adds no second proposal and no ban is proposed.
22. **AC-22 (A1, BR-12, BR-21)** Given a pending proposal, when confirmed, then the suspension is active, USR-04 runs the cascade and the cooling-off is lifted with `superseded`; when rejected, then it is `cancelled` (`proposal_not_confirmed`) and the holding cooling-off runs on; at the SLA `platform_admin` is alerted; a cooling-off lifted with `hardship_shown` ends at once and still holds step 2.
23. **AC-23 (BR-16)** Given conduct level 1, when a report is actioned with `spam` after the warning's notice, then a cooling-off on the code's default actions is proposed and no higher step is selectable; at level 2 a suspension waits for a second platform moderator; a content action marked as no finding leaves the ladder untouched.
24. **AC-24 (BR-17)** Given `harassment_or_threats`, when a platform moderator proposes a ban, then it stays pending until a different platform moderator confirms, an interim cooling-off may block `relay_message` at once, and cancelling the proposal overturns it (`basis_corrected`).
25. **AC-25 (BR-20)** Given a warning triggered by an event, when an earlier event is voided and the count at that event falls below the threshold, then the warning and any cooling-off above it are `overturned` (`basis_corrected`) and nothing is created; an unsupported pending proposal is flagged in TRS-01.
26. **AC-26 (BR-22, edge 37)** Given changed thresholds, then no sanction arises, ends or changes until a new event; a transition processed twice makes one event.
27. **AC-27 (BR-23, edges 22, 24)** Given a `came_to_centre` dispute with no attendance found, then the site's registrars get a Task naming only the visit; unanswered after `sanction.dispute_task_working_days`, it goes to TRS-01 and shows overdue to the centre admin, and without proof of absence the event is voided; the site's void rate rises with no sanction for staff.
28. **AC-28 (BR-23, edge 23)** Given the `private_reason` allowance used in the window, when another is chosen, then it is refused with the explanation and self-check link; an event already disputed offers no "Dispute"; an event voided while disputed closes the dispute as moot; repeated "stands" outcomes never restrict disputing.
29. **AC-29 (BR-24, BR-25)** Given a cooling-off appealed within `appeal.window_days`, then one appeal enters TRS-01 ahead of appeals about ended decisions, the cooling-off stays in force and its applier or confirmer cannot decide it; a late appeal is refused; a request-rejection appeal goes to that viloyat's `regional_coordinator` (else a platform moderator under TRS-02) within `appeal.request_decision_hours`, and resubmitting the request cancels it; deferral notices carry no "Appeal".
30. **AC-30 (BR-26)** Given a cooling-off that expired during its appeal, when upheld, then it is marked `reversed_on_appeal`, holds no step and shows "Overturned on appeal"; given an active cooling-off and `decision_changed`, then it is `overturned` and a warning with the same start replaces it.
31. **AC-31 (BR-27, BR-28)** Given a sanctioned donor, when a requester, registrar or guest views related screens, then nothing of reliability shows (centres see only a suspension or ban); in matching the donor ranks after an otherwise equal donor, unexplained.
32. **AC-32 (BR-29, edge 14)** Given events at sites in Samarqand viloyati (UZ-SA), when a platform moderator declares an amnesty for their dates, then they stop counting, unsupported sanctions are `overturned` and `platform_admin` is notified; a future amnesty can be ended early.
33. **AC-33 (BR-30, edge 34)** Given a region in shadow, when it goes live, then shadow events never count or show, holders of open commitments are told once, and events at its sites follow its mode whatever the donor's home region; a slotless pledge visit follows the responsible centre's region.
34. **AC-34 (BR-31, edges 31, 32)** Given merged accounts each with a commitments cooling-off, then both run on the survivor and nothing escalates until a new event; a merge reversal moves them back; on death, appeals in `appeal.pending_review` are cancelled, nothing is sent and pending proposals are flagged.
35. **AC-35 (BR-32, edge 30)** Given an account deleted during a suspension, when SAF-03 links a new account by PINFL before the original end, then a proposal for the remaining days awaits review without a holding cooling-off; a phone-only link proposes nothing.
36. **AC-36 (BR-33, edge 38)** Given a no-show counted at a close-out signed at 22:30, then the reliability update goes at `quiet_hours.end_time`, at most one that day; every sanction notice has the no-payment line and no SMS contains reason text.
37. **AC-37 (section 10, edge 33)** Given a support agent opening a standing and lodging an appeal at the person's request, then the view is read-only, protected and `private_reason` detail is hidden, the appeal is marked on behalf and both are audited.
38. **AC-38 (edge 1, [02 R-4])** Given a donor cancelling as close-out marks `appointment.no_show`, then only the first committed transition stands and exactly one event exists.
39. **AC-39 (edge 20)** Given counted pledge no-shows on accounts linked by SAF-03 signals, then they reach TRS-03's "rapid pledge and no-show cycles" detector and nobody outside section 10 sees them.
40. **AC-40 (BR-19, edge 41)** Given an untold class C deferral and a commitments cooling-off, when the donor tries to pledge, then only the neutral medical wording shows.
41. **AC-41 (BR-18, edges 39, 40)** Given a conduct cooling-off on `volunteer_sign_up` and `file_report`, then shift sign-ups and reports are refused while personal blocks and support work; every moderator void carries a note, is audited and appears in the per-moderator report.
42. **AC-42 (edge 42)** Given a person who chose uz-Cyrl, when a warning is sent, then bot and inbox use uz-Cyrl and an SMS fallback the GSM-7 Latin variant unless Cyrillic SMS was chosen.

## 14. Open questions

| # | Question | Recommended default | Owner |
|---|---|---|---|
| OQ-1 | Are the proposed weights, thresholds, allowance, timers and ranges right? | Adopt them into [02 §16.11]; keep each region in shadow for at least one calendar quarter and review the simulated steps before going live | Lead product manager (OI-16) |
| OQ-2 | Should no-show disputes for a private or health reason be limited? | Yes, by `sanction.private_reason_disputes_per_window_count`; protected cancellations stay unlimited | Product with RBTC and legal |
| OQ-3 | Should stale requests count against families? | Yes, at the lowest weight, with the grace, one event per date, compassionate voiding and the urgent and desk routes open | Product |
| OQ-4 | Add `sanction: expired → overturned` and `lifted → overturned` to [02 §13.2] for appeals upheld after the end? | Add them; until then `reversed_on_appeal` (BR-26) | Lead product manager (owner of `02-lifecycles`) |
| OQ-5 | May the remaining suspension pass to a re-registered account? | Yes, as a reviewed proposal only (BR-32), subject to legal's purpose-limitation check under ZRU-547 | Legal |
| OQ-6 | Adopt the three-position CFG-06 regional mode `reliability_ladder`? (CFG-07 section 7.3 already reserves SAF-04's families and keys) | Yes, as a V1 change with SAF-04 | CFG-06 owner |
| OQ-7 | Add ladder track, ladder count, conduct finding, event dispute, amnesty and shadow mode to [00 §2.14]? (Amnesty in M45 is accepted, ACC-07 P-16) | Adopt as written here | Lead product manager (owner of `00-glossary-and-roles`) |
| OQ-8 | Should RSP-01 use reliability beyond a tie-breaker? | No (BR-28) | Product with the RSP-01 author |
| OQ-9 | Add `system` as a trigger of `sanction: pending_review → cancelled` for proposals a re-run no longer supports or whose holder died? | Add it with `basis_corrected` and `account_cascade`; until then TRS-01 flags them and a platform moderator cancels with `proposal_not_confirmed` | Lead product manager (owner of `02-lifecycles`) |
| OQ-10 | Is the reason-free `private_reason` ground ordinary data under ZRU-547? | Yes, as ELG-01 reads a reason-free self-deferral (unverified); if not, offer it only with the health-data consent and route others to "Other" | Legal / State Personalization Center (`OD-09`) |

Rows this PRD depends on ([00 §5.5] RF-5):

| Row | Behaviour that depends on it | Default assumed | Owner | How the PRD stays changeable |
|---|---|---|---|---|
| `OD-12` | Appeal windows and decision terms | Configurable SLAs seeded with NHSBT-style values | Legal | `appeal.*` parameters |
| `OD-09` | (h) cancellation codes need the health-data consent; the reading of `private_reason` | Tiered consent: ordinary data before the first visit, written or e-signed health-data consent at the desk or via OneID | Legal / State Personalization Center | PRV-01 basis check; `private_reason` can be gated (OQ-10) |
| `OD-14` | The platform operates SAF-04 records; centres keep deferrals | Platform operates accounts, requests, pledges, recognition; centres operate medical records, deferrals, results; Telegram, SMS gateways, maps and OneID/MyID are processors | Legal | PRV-04 register |
| `OD-07` | Desk route for requesters in a cooling-off | Desk-authored requests approved on creation; department auto-approval is a per-centre setting | RBTC / product | MOD-06 setting |
| `OD-13` | Which centres record attendances and close-outs in Bedonor, and so can produce no-shows | Record system for stations without a BECS and for hospital blood departments; engagement layer elsewhere | RBTC with each centre | `site_not_operating` and `records_incomplete` (BR-3, BR-7) |
| [02 §17] OI-16 | Sanction timers and the parameters proposed here | [02 §16.11] and section 6 | TRS-01, SAF-04, USR-04, TRS-02 | Parameters in CFG-03 |
| [02 §17] OI-25 | Sanctions after a merge; plans during a suspension | As [02 §15.2] | USR-04 and SAF-04, ACC-06, GRW-02, USR-02 | BR-31 follows the cascade table |
| [02 §17] OI-02, OI-04 | Late thresholds and the arrival grace | [02 §16.2], [02 §16.4] | RSP-03, RSP-04, MOD-03; APT-02, APT-03, APT-04, APT-07, SCH-03, SCH-04 | Parameters |
