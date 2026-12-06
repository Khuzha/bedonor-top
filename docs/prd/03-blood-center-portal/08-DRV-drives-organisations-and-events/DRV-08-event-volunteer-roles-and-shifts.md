# DRV-08 — Event volunteer roles and shifts

| Field | Value |
|---|---|
| Feature ID | DRV-08 |
| Portal | Blood Center Portal |
| Area | Drives, Organisations and Events (DRV) |
| Priority | V1 |
| Status | Draft |
| Depends on | SHD-07, ACC-09, GAM-03 |
| Related | ACC-01, ACC-03, ACC-05, ACC-06, ACC-07, ACC-08, ANA-02, APT-02, APT-07, BOT-01, BOT-02, BOT-04, CFG-03, CFG-04, CFG-06, CFG-07, CTR-03, CTR-05, DNR-09, DRV-01, DRV-02, DRV-04, DRV-05, DRV-07, GMA-01, GMA-03, GRW-01, GRW-05, GRW-07, GRW-08, LCY-05, LOC-02, LOC-03, LOC-04, NTF-01, NTF-02, NTF-03, NTF-04, ONB-02, ONB-05, PRA-01, PRA-02, PRA-03, PRA-05, PRA-06, PRV-01, PRV-03, PRV-04, PUB-10, SAF-01, SAF-02, SAF-03, SAF-04, SAF-05, SCH-03, SCH-04, SCH-05, SHD-08, TRS-01, TRS-03, USR-02, USR-04, USR-05, USR-09 |

## 1. Summary

DRV-08 lets a centre staff its mobile sessions, drives, awareness and typing events ([02 §11.2]) with event volunteers [00 §2.1 Event volunteer] for non-medical work: registration desk, navigation, refreshments, photo and Telegram outreach. The centre publishes volunteer shifts [00 §2.10 Volunteer shift] on an event (SHD-07); adults with an account sign up from the event page (GRW-05), a link, the bot, an invitation or a walk-up QR; a shift supervisor accepts, records presence and approves hours; volunteers get a verifiable certificate (PUB-10) and volunteer badges (GAM-03); verified organisations (ACC-09) such as Red Crescent branches and Yuksalish keep volunteer pools. Today helpers are recruited by phone and Telegram, hours go unrecorded and nobody controls what a desk helper sees (research report uzbekistan-context); Donortop.uz, the only volunteer-matching project, has stopped [03 §12]. Similar: DonorUA event volunteers and American Red Cross drives, where hosts staff registration and refreshments (research report drives-and-organizations §2.6, §2.11, §2.12). No persona covers the role; students such as [00 P1] are the main group, beside the registrar [00 P6].

## 2. Goals and non-goals

- **Goals** (measured in section 12): at least 70% of on-site places taken 24 hours before the start and 85% of taken places present; at least 80% of hours approved by a person; a certificate for every eligible volunteer at `event.reported`; no opening of "Today's list" outside BR-15 in the audit sample (PRV-03) and no DRV-08 view showing donor status; people who cannot donate help without saying why.
- **Non-goals:** events, sessions and their changes (SHD-07, SCH-05, SCH-04, DRV-01) and staffing checklists (DRV-02); organisations and the "manage volunteers" permission (ACC-09, USR-05); the lead's donor roster (DRV-04), the host report (DRV-05), event pages and registrations (GRW-05) and referral links (GRW-01); badge definitions (GMA-01); ambassadors (GRW-07, V2); volunteers under 18 (LCY-05, V2); medical, identity, record-keeping or money tasks, contracts, insurance and expenses (R-BEN-01 [01 §13]); waiting lists, offline presence recording (paper only) and calls between leads and volunteers (Q-10).

## 3. Users and roles

| Who | Role key | Rights in this feature |
|---|---|---|
| Visitor | `guest` | Sees open shifts of public events (BR-8); registers (ACC-01) to sign up |
| Volunteer | Any account holder, with or without a donor profile, acting as `event_volunteer` through the `donor` column ([00 §4.6] note M12) | Signs up, confirms, withdraws, records presence, reports "Done", uploads photos, keeps history and certificates, joins pools; a desk volunteer reads "Today's list" |
| Organisation lead | `org_lead` of the host or of a pool's organisation | Host-staffed shifts and the pool under BR-2, BR-3 and BR-25 ([00 §4.6 M12] own) |
| Centre coordinator and administrator | `centre_coordinator`, `centre_admin` of the event centre | Every shift, photo approval and corrections until archiving ([00 §4.6 M33] full) |
| Registrar, nurse, physician | `centre_registrar`, `centre_nurse`, `centre_physician` at the event's site | See the day's shifts and sign-ups; show the code and walk-up QR (M33 read) |
| Platform staff | `platform_admin`; `platform_moderator`; `support_agent` | Catalogues, parameters, switches and pool reads (M12 read), never shift lists; reports and fraud cases only (SAF-02, TRS-01, TRS-03); withdrawal at the volunteer's request ([00 §4.7 SG-9]) |
| Compliance officer | `compliance_officer` | Volunteer rules, consent texts and the undertaking (PRA-01, PRA-03); audit review |

**Shift supervisor** (proposed term, Q-2): the event centre's `centre_coordinator` and `centre_admin` for every shift and, for host-staffed shifts, also the host's `org_lead`s who meet BR-3.

## 4. User stories

1. As a student ([00 P1]), I want a navigation shift at my university's donor day from Telegram, so that I can help without phone calls.
2. As someone who cannot donate, I want to volunteer without anyone asking or learning why.
3. As a centre coordinator, I want shifts with capacities and automatic acceptance, so that sessions are staffed without phoning around.
4. As a registrar ([00 P6]), I want volunteers to record their own presence and the desk volunteer to see only who is expected, so that my queue stays for donors.
5. As a Red Crescent organisation lead, I want my pool members' approved hours, so that I can report on them and thank them.
6. Unhappy paths: as a volunteer, I want a cancelled or moved shift announced with alternatives and a penalty-free withdrawal; as a centre coordinator, I want to remove a rule-breaker without hours; as a registrant, I want my name shown only to a desk volunteer at my own session who promised confidentiality.

## 5. How it works

### 5.1 Entry points

- **Volunteer:** the event page and its "Volunteers needed" filter (GRW-05); a shift link or walk-up QR on the web or through a bot start code (proposed for BOT-01); invitations; "My shifts" and the pass (web, mini app); bot buttons (BOT-02); the pool opt-in in the organisation's member area (ACC-09).
- **Staff and leads:** the event's "Volunteers" tab in the Blood Center Portal (SHD-07) and Tasks; "Volunteer pool" and host events in the organisation workspace (ACC-09).

### 5.2 Main flow

1. A `centre_coordinator` adds a shift to an event in `event.draft`, `event.published` or `event.in_progress`: role, session date, start and end (remote: allotted hours), capacity, meeting point, notes, staffing, acceptance and pool-only. BR-1 to BR-6 are checked; the code and walk-up QR are issued (BR-7).
2. Once the event is `event.published` without `event.on_hold`, the shift is listed (BR-8).
3. A signed-in person opens the sign-up sheet: tasks and limits (BR-4), who will see the sign-up and history counts (BR-11, BR-17), the volunteer rules (BR-10), the daily allowance (BR-12) and an optional organisation. They submit.
4. After BR-9, BR-12 and BR-13 the sign-up is `booked` (automatic shift) or `pending_acceptance` (manual); the volunteer and, for manual shifts, the supervisors are told.
5. A supervisor accepts or rejects with a code; undecided applications expire (BR-13). Accepting a desk sign-up grants the shift-scoped assignment (BR-14).
6. At `volunteer_signup.eve_reminder_time` the day before an on-site shift, a `booked` volunteer gets "Confirm" and "Can't come".
7. On the day the volunteer enters the code on the pass, or a supervisor scans or marks them: → `present` (BR-16). A desk volunteer opens "Today's list" after a step-up (BR-15).
8. "Finish shift", or the shift end, fixes the proposed hours; a supervisor approves singly or in bulk: → `completed`, read at once by GAM-03; unapproved hours complete when the window closes (BR-18, BR-28).
9. At `event.reported` each volunteer at identity level 1 with approved hours gets one certificate (BR-27); DRV-05 receives counts by role, total approved hours and approved photos, never names.

### 5.3 Alternative flows

- **Remote outreach** (BR-23): no code; the volunteer shares the event's official link, taps "Done" and a supervisor approves the allotted hours.
- **Host-staffed, manual or pool-only shifts** (BR-2, BR-3, BR-6): qualifying host leads decide and supervise; centre roles can always act.
- **Invitation or walk-up QR** (BR-13, BR-26): books a free place even after self sign-up closed; on a manual shift a walk-up is decided on the spot.
- **No account:** the shift link opens ACC-01 registration with purpose `other` (adult tick, no donor profile) and returns to the sheet.
- **Desk volunteer at level 0:** accepted, but the assignment and list wait for level 1 and the undertaking (section 9).
- **Changes, removal and event endings:** BR-19 to BR-22. **Paper:** section 8.

### 5.4 States and transitions

`02-lifecycles` has no volunteer machine, so this PRD proposes `volunteer_signup` (owner DRV-08) as a new section 11.3 of `02-lifecycles`, with timers in [02 §16.9] and a cascade row in [02 §15.2] (Q-1). It uses the shared words of [02 §1.2] plus `present`, because `checked_in` implies a donor attendance. Ending transitions carry a CFG-07 code ([02 R-3]); every transition is audited ([02 R-2]).

| State (display / machine) | Meaning | Allowed transitions (trigger) | Side effects |
|---|---|---|---|
| Pending acceptance / `pending_acceptance` | Application to a manual shift; holds no place | → `booked` (supervisor; refused when full); → `rejected` (supervisor); → `withdrawn` (volunteer, `support_agent`); → `released` (`system`); → `expired` (`system` at the deadline; walk-ups at the shift end) | Notify volunteer and supervisors [personal, T] |
| Booked / `booked` | Place reserved | → `confirmed` ("Confirm", "Keep"); → `present` (code, scan, mark, back-entry); → `withdrawn`; → `released` (supervisor `no_longer_needed`, `system`); → `cancelled` (supervisor conduct code; `platform_moderator` via a report); → `completed` (remote, after "Done": approval, or `system` at the window end); → `no_show` (`system` at the end) | Pass; reminder planned; desk assignment (BR-14) |
| Confirmed / `confirmed` | Re-confirmed, or signed up after the eve reminder time | As `booked`; → `booked` (`system`, material change) | None |
| Present / `present` | Presence recorded | → `completed` (approval; `system` at the window end, `auto_approved`); → `no_show` (supervisor correction inside the window); → `cancelled` (conduct) | List may open; Notify volunteer with "Finish shift" [personal, T] |
| Completed / `completed` | Hours approved | → `cancelled` (the event centre's `centre_coordinator` or `centre_admin` until `event.archived`; `platform_moderator` via a report or TRS-03 case); → `archived` | GAM-03 input; certificate |
| No-show / `no_show` | No presence (remote: no "Done") by the end | → `present` (supervisor inside the window, with back-entry); → `completed` (the event centre's `centre_coordinator` or `centre_admin` until `event.archived`, with a paper reference); → `archived` | Notify volunteer [personal, T]; never a reliability event |
| Withdrawn / `withdrawn` | Taken back by the volunteer before the start | → `archived` | Place freed; `late_withdrawal` when late; assignment revoked |
| Rejected / `rejected`; Expired / `expired` | Declined; undecided at the deadline | → `archived` | None |
| Released / `released` | Ended without the volunteer's fault | → `archived`; never re-opened ([02 R-6]) | Assignment revoked; Notify volunteer [personal, T] |
| Cancelled / `cancelled` | Removed for conduct, or found invalid | → `archived` | No hours; certificate reissued or revoked; badges recomputed ([02 R-10]) |
| Archived / `archived` | Retention end at `event.archived` (cancelled events: `event.archive_after_days` after cancellation, proposed) | None | The event keeps counts; the volunteer keeps a history line |

Flags: `late_withdrawal`, `done_reported`, `auto_approved`, `entered_from_paper`, `walk_up`, `invited`. Shifts have no machine: they exist while the event is `event.draft`, `event.published` or `event.in_progress`, show the derived labels Open, Full, Closed and Ended, and end when removed or with the event's cancellation ([02 §11.2]). Also used: `event` [02 §11.2], `role_assignment` [02 §10.3], `badge_award` [02 §12.1], `identity_level` [02 §8.4], `account` [02 §10.1] and its cascades [02 §15.2].

### 5.5 Screens and key UI elements

- **Volunteers tab** (centre roles; leads see host-staffed shifts): shifts by date with role, times, places taken and capacity, pending count, staffing, acceptance and pool-only; add, edit, duplicate to another session date, remove. Empty: "No volunteer shifts yet".
- **Shift detail:** sign-ups by state with given name and surname, organisation named, BR-17 counts, flags and proposed hours; Accept, Reject, Mark present, Set finish time, Remove, Approve hours (single or bulk), Message, Invite, Print sign-in sheet, Show or regenerate code and QR. Read-only for registrars, nurses and physicians.
- **Photo review** (centre roles) and **Volunteer pool** (leads: members, interests, hours by period, counts, Invite, watermarked print).
- **Volunteer side** (web, mini app): sign-up sheet; "My shifts" with states and the daily allowance; the pass (QR, meeting point with landmark, supervising organisation, the centre's public phone from ONB-02, code entry, "Finish shift", "Done", photo upload); "Today's list"; certificates; pools.
- **States:** "Not saved" with retry and the paper route (DP-1 [00 §5.3]); "This is no longer possible" with the current state ([02 R-4]); "Full" with the event's other shifts; an unconfirmed save never shows as booked.
- **Volunteer channels** (terms of [00 §5.2]): web and mini app complete every step; the bot completes the "Confirm", "Can't come", "Keep" and "Finish shift" buttons, hands off to the mini app for the rest and never shows "Today's list"; SMS only notifies with links; at the desk nobody signs up for another person, and supervisors assist with presence by scan, name or paper.

## 6. Business rules

**Shifts**

- **BR-1 Eligible events.** Shifts exist only on `mobile_session`, `centre_drive`, `awareness` and `typing` events ([02 §11.2]) of centres whose facility type may run events (CTR-05; none at private plasma centres under the `OD-04` default), while the event is `event.draft`, `event.published` or `event.in_progress`.
- **BR-2 Managing shifts.** The event centre's `centre_coordinator` and `centre_admin` manage every shift and its staffing; a host `org_lead` meeting BR-3 manages host-staffed shifts except `registration_desk`. Only centre roles create desk shifts; a host-staffed desk shift is decided and supervised by the host's leads ([02 §10.3]). A shift may be created until its end; after its start it takes only walk-ups and invitations.
- **BR-3 Supervisors.** Supervisors act only while their role covers the event ([00 §4.7 SG-6]). An `org_lead` sees names and acts only at identity level 1, with the host holding the USR-05 "manage volunteers" permission and the current undertaking accepted (PRA-03, SG-5); otherwise counts only. Nobody acts on their own sign-up (extends SG-2, proposed); the `centre_admin` acts when nobody else may. A sign-up gives no route to the staff donor record (DNR-09).
- **BR-4 Roles.** Five catalogue roles (proposed CFG-03 reference data), each with four-language name, task text, default acceptance and requirements: `registration_desk` (manual; level 1 and the undertaking for the list), `navigation`, `refreshments` and `photo` (a camera phone) on site, `telegram_outreach` remote. Volunteers never check in, identify or register anyone, handle documents, donor cards or money, write records, ask health questions, take vitals, perform express typing, give first aid beyond calling staff, or take anyone's phone number or one-time code; at typing and awareness events they may show attendees how to register on their own phones (DRV-07).
- **BR-5 Times.** On-site shifts lie on one session date within its session hours widened by `volunteer_signup.shift_margin_hours` on each side, on quarter hours, lasting `volunteer_signup.min_shift_minutes` to `volunteer_signup.max_hours_per_day`. Remote shifts run until the last session ends, with allotted hours in the same bounds.
- **BR-6 Capacity and acceptance.** Capacity runs from 1 to `volunteer_signup.max_capacity_per_shift`, never below places taken (`booked`, `confirmed`, `present`); supervisors release named sign-ups first. Applications hold no place; accepting into a full shift is refused. Desk and pool-only shifts are manual, others automatic unless set manual; host staffing and pool-only need the USR-05 permission. No waiting list: a full shift shows "Full" with the event's other shifts.
- **BR-7 Code and QR.** Each on-site shift has a four-digit code unique among the event's shifts that date and a walk-up QR with a non-guessable token, valid only on the shift date: the code from `volunteer_signup.checkin_open_minutes` before the start to the end, the QR until the end. Regeneration keeps recorded presences.

**Visibility and sign-up**

- **BR-8 Visibility.** While the event is `event.published` or `event.in_progress` without `event.on_hold`, public events list shifts (role, date, times or allotted hours, meeting point, places left); private events only through their link or code; pool-only shifts only to signed-in pool members. Only supervisors and on-site staff see who signed up. Other event states list nothing; `event.on_hold` leaves sign-ups untouched.
- **BR-9 Who may sign up.** Any `account.active` holder at any identity level, with or without a donor profile (accounts are adult, [02 §10.1.2] invariant 9), except `account.pending_deletion` and accounts whose flag `account.restricted` lists volunteer sign-ups (SAF-04). Sign-up never reads the donor profile, `donor_status`, deferrals, the ledger or eligibility; no DRV-08 view, print, report or certificate shows whether a volunteer donates or may donate.
- **BR-10 Volunteer rules.** The first sign-up, and the first after each new version, requires accepting the volunteer rules (PRA-01 community rules, proposed): the BR-4 limits, confidentiality of anything seen or heard (Health Law 265-I Art. 45), BR-23, BR-24, no money or extra gifts (BR-28) and the report route (SAF-02).
- **BR-11 Organisation.** A sign-up may name one organisation whose pool holds the volunteer; only such sign-ups appear in that pool. On host-staffed shifts the host's leads see the sign-up regardless, as the sheet states.
- **BR-12 Limits.** One open sign-up (`pending_acceptance`, `booked`, `confirmed`, `present`) per person per shift; another after `withdrawn`, `expired` or `released`, never after `rejected` or `cancelled`. No overlapping on-site sign-ups; at most `volunteer_signup.max_open_per_person` in `pending_acceptance`, `booked` or `confirmed`; planned plus approved hours per date within `volunteer_signup.max_hours_per_day`, with the allowance shown.
- **BR-13 Deadlines.** Self sign-up closes `volunteer_signup.signup_close_hours` before an automatic shift starts (remote: before it ends) and `volunteer_signup.decision_deadline_hours` before a manual one starts, when undecided applications → `expired`. Invitations and walk-ups ignore these closes but not capacity or BR-12; a walk-up on a manual shift is decided on site and expires at the shift end.

**Desk shifts**

- **BR-14 Desk assignment.** Accepting a `registration_desk` sign-up grants a direct shift-scoped `event_volunteer` assignment from the accepting supervisor ([02 §10.3]) once the volunteer is at level 1: `role_assignment.blocked` until the current undertaking is accepted (PRA-03), else `active`; `expired` at the shift end; `revoked` (proposed `access_change.signup_ended`) at "Finish shift" or when the sign-up leaves `booked`, `confirmed` or `present`. It is not a staff assignment: no enrolled second factor, no PRA-06 recertification (proposed, Q-4).
- **BR-15 "Today's list".** It opens only while the desk sign-up is `present`, the assignment `active` and the account at `identity_level.level_1` or above and not `under_review`, after a step-up (ACC-05) for this shift and device. It shows registrants under the event code at the shift's site and date (appointments and intents, SCH-03; awareness and typing registrations, GRW-05): given name, surname, slot or "walk-in" and "arrived", searchable across scripts (LOC-02), nothing else. Registrants whose consent text does not name desk volunteers appear only as a count, public figures (DNR-09) as initials. It is read-only, with no print, export or copy, never kept on the device, watermarked with the volunteer's name and the time, open on one device at a time; it closes at "Finish shift", the shift end or when a condition fails, and each opening is audited (PRV-03).

**Presence and hours**

- **BR-16 Presence.** Recorded from `volunteer_signup.checkin_open_minutes` before the start to the end: by the code on the volunteer's pass (locked for `volunteer_signup.code_lock_minutes` after `volunteer_signup.code_max_attempts` wrong entries); by a supervisor's scan, which shows the name for comparison, or mark by name; or, until the approval window closes, by back-entry from the signed paper sheet (`entered_from_paper`, sheet reference, original times). No location data is used. Without presence (remote: "Done") by the end → `no_show`.
- **BR-17 No-shows.** Volunteer no-shows and late withdrawals are never reliability events or sanctions (SAF-04 takes events only from pledges, appointments and requests). Supervisors and pool leads see only the completed and no-show counts of the last `volunteer_signup.history_window_months`, as the volunteer does and as the sheet states.
- **BR-18 Hours.** Proposed on-site hours run from the later of presence and start to the earlier of "Finish shift" and end, to the nearest quarter hour; remote hours are the allotted hours after "Done". Supervisors may lower them or raise them to the shift length and approve singly or in bulk (bulk only for `present` or `done_reported`). Approved hours per person per date never exceed `volunteer_signup.max_hours_per_day`; beyond it approvals are refused and automatic ones cut. After `volunteer_signup.hours_approval_days` unapproved sign-ups complete with the proposed hours (`auto_approved`) and leads can no longer correct; the event centre's `centre_coordinator` and `centre_admin` may correct or cancel with a CFG-07 code until `event.archived`, and a correction after issue reissues the certificate (PUB-10), adds a DRV-05 correction line and recomputes badges ([02 R-10]).

**Changes and endings**

- **BR-19 Withdrawal.** Until the start (remote: until "Done"), one tap with an optional CFG-07 code; inside `volunteer_signup.late_withdrawal_hours` it sets the information-only flag `late_withdrawal` and tells supervisors; `support_agent` withdraws on request (SG-9). After the start only supervisors end sign-ups.
- **BR-20 Material changes.** A new date, start, end or meeting point, or a session's new date or venue (SCH-04), returns `confirmed` sign-ups to `booked` with "Keep" (→ `confirmed`) and "Can't come" (→ `withdrawn`, never late before the new start). Extending a running shift within BR-5 is not material and extends the desk assignment. Roles never change once signed up for; acceptance and pool-only changes affect new sign-ups; a change breaking BR-12 only warns the volunteer.
- **BR-21 Removal.** Supervisors end open sign-ups with a CFG-07 `volunteer_removal` code: `no_longer_needed` → `released`; conduct → `cancelled`, optionally with a SAF-02 report. A `present` volunteer is never released: the supervisor sets the finish time, or cancels for conduct without hours.
- **BR-22 Event effects.** Event or session cancelled (SCH-04) or shift removed: open sign-ups → `released` (`event_cancelled`, `session_cancelled`, `shift_removed`) and `present` ones finish then. Early end (`ended_early`): `present` ones finish then and unstarted shifts' sign-ups → `released` (`event_ended_early`). Back in `event.draft`: shifts hidden, sign-ups kept and told as a material change; a purge (`event.draft_retention_days`) or a shift start passing in draft → `released` (`event_unpublished`). Undoing a cancellation within `event.reopen_window_hours` restores shifts with free places and no sign-ups ([02 R-6]); released volunteers are invited again.
- **BR-23 Remote outreach.** Outreach volunteers share only the event's official link, code or share card (GRW-05, GRW-08): no request or patient details, money requests, staff impersonation, or channels, groups or bots in the centre's or Bedonor's name (SAF-01); outreach is not attributed per volunteer. "Done", with an optional note of up to 300 characters seen only by supervisors, sets `done_reported`; a supervisor approves or clears it.

**Photos, pools and messages**

- **BR-24 Photos.** Only `photo` volunteers upload, from presence until the approval window closes, up to `volunteer_signup.max_photos_per_signup`, each declaring that every identifiable person agreed; never screening or interview areas, a needle in an identifiable arm without agreement, documents, donor cards, QR codes, screens, lists or anyone who looks under 18. Location and device data are stripped. The event centre's `centre_coordinator` or `centre_admin` approves or deletes; approved photos go only to the DRV-05 report; unreviewed ones are deleted `volunteer_signup.photo_review_days` after the shift end; reported ones (SAF-02) are hidden at once and deleted if actioned.
- **BR-25 Pools.** A verified organisation with the "manage volunteers" permission has one pool, joined by its members (ACC-09) through a separate opt-in with optional interests. Leads meeting BR-3 see given name and surname, interests, sign-ups naming the organisation, approved hours by period and the BR-17 counts; never phones, PINFL, donor data or eligibility. Summaries print watermarked, with no file export; contact only under BR-26. Opting out or leaving the organisation releases pool-only sign-ups (`membership_ended`) and drops the attribution from the others.
- **BR-26 Invitations and messages.** Leads may invite pool members, and the event centre's `centre_coordinator` and `centre_admin` people who completed a shift at the centre's events within `volunteer_signup.history_window_months`, to a named open shift: only with the NTF-02 purpose "volunteering" on (proposed; "news" until then) and no block on the inviter; once per person per shift; promotional budget (SHD-08); never asking anyone to donate; acceptance books a free place. Supervisors may message a shift's open sign-ups up to `volunteer_signup.max_shift_messages_per_day` times a day; lead text passes SAF-05; messages wait out quiet hours (SHD-08) unless the shift starts sooner.

**Outcomes**

- **BR-27 Certificates.** At `event.reported`, or a later completion (cancelled events: when the last `present` sign-up completes), each volunteer with approved hours gets one certificate per event (proposed PUB-10 type): full name (Familiya Ism Otasining ismi), event, host, issuing centre, dates, roles, total hours, approval mode (centre, host or automatic) and "Confirms volunteering through Bedonor; not a state document". It needs identity level 1 ([00 §6.2] PR-1) and no review in progress ([02 §8.4]); level-0 volunteers get it on reaching level 1, even after archiving. A cancellation or correction revokes it and reissues it while approved hours remain; the public check shows only type, issuer, issue date and status.
- **BR-28 Recognition and incentives.** Completions feed GAM-03's volunteer family with approved hours at once ([02 §12.1.2] invariant 1), recomputed on change ([02 R-10]); never tiers, leaderboards, team tallies, regular-donor status, Faxriy progress ([02 §7.5]) or DRV-05 registrations; badges also reach accounts without a donor profile (proposed for GAM-03). Volunteers get only the approved gift every attendee gets ([02 §11.2.2] invariant 5); water, refreshments for everyone and returned working items are not gifts (proposed reading); no money, cash equivalents or recruiting rewards (SAF-01, R-BEN-01 [01 §13]).
- **BR-29 Host and account changes.** If the host loses verification or the permission (USR-05), its leads lose access at once, host-staffed shifts become centre-staffed with sign-ups kept, pool-only shifts stop taking sign-ups until edited, and the event's `centre_coordinator` gets a Task. Account cascades (proposed [02 §15.2] row): suspension and ban release open sign-ups (`account_cascade`) for good ([02 §15.1] CS-4); a deletion request blocks new ones only; executed deletion releases them (`account_closed`) and erases history and pool membership as ACC-06 sets; death releases them (`account_cascade`) and keeps completed ones for the family (USR-09); a merge moves them, releasing conflicts and cancelling a duplicate completed sign-up (`duplicate_merged`). `present` sign-ups finish at the trigger time; assignments follow [02 §15.2] and end with their sign-ups.
- **BR-30 Switches.** CFG-06 enables volunteer shifts per region and has a sign-up kill switch (proposed); switches block new shifts or sign-ups only ([02 R-7], [00 §4.7 SG-7]).

All parameters are proposed for [02 §16.9] and changed by `platform_admin`; capacity, acceptance, staffing, pool-only and meeting point are per-shift supervisor settings (BR-2), and the CFG-06 flag is off until a region's V1 rollout. Read, not owned: `event.reopen_window_hours`, `event.draft_retention_days`, `event.archive_after_days` [02 §16.9].

| Parameter | Default |
|---|---|
| `volunteer_signup.decision_deadline_hours` | 12 before the start |
| `volunteer_signup.signup_close_hours` | 2 before the start (remote: before the end) |
| `volunteer_signup.eve_reminder_time` | 18:00 on the day before |
| `volunteer_signup.late_withdrawal_hours` | 24 before the start |
| `volunteer_signup.checkin_open_minutes` | 60 before the start |
| `volunteer_signup.code_max_attempts`; `volunteer_signup.code_lock_minutes` | 5; 15 |
| `volunteer_signup.hours_approval_days` | 7 after the shift end |
| `volunteer_signup.max_hours_per_day` | 10 per person per date |
| `volunteer_signup.min_shift_minutes`; `volunteer_signup.shift_margin_hours` | 30; 2 |
| `volunteer_signup.max_capacity_per_shift`; `volunteer_signup.max_open_per_person` | 50; 5 |
| `volunteer_signup.history_window_months` | 12 |
| `volunteer_signup.photo_review_days`; `volunteer_signup.max_photos_per_signup` | 14 after the shift end; 100 |
| `volunteer_signup.max_shift_messages_per_day` | 3 per shift |

## 7. Data

| Field | Type | Required | Validation / allowed values | Notes (personal data; visible to whom) |
|---|---|---|---|---|
| Shift role | Code | Yes | Catalogue (BR-4); fixed once signed up for | Public when listed |
| Session date; start and end; allotted hours | Date; times; decimal | On site; remote | BR-5; quarter hours, Asia/Tashkent | Public when listed |
| Capacity | Integer | Yes | BR-6 | Public as places left |
| Meeting point; notes | Text up to 200; up to 500 characters | Meeting point on site | Plain text with a landmark; lead text held by SAF-05 | Meeting point public; notes to sign-ups |
| Staffing; acceptance; pool-only | `centre` or `host`; `automatic` or `manual`; yes/no | Yes | BR-2, BR-6 | Supervisors |
| Code; walk-up token | Four digits; token | System, on site | BR-7 | Supervisors and on-site staff |
| Sign-up: volunteer, state, flags, method, channel | Account; machine; enums | Yes | BR-9, BR-12; section 5.4 | Personal; supervisors see given name and surname only |
| Organisation named | Reference | No | BR-11 | Volunteer, supervisors, that organisation's leads |
| Rules and consent versions | References, date-time | Yes | Versions in force (PRA-01) | Audit |
| Reason | CFG-07 code; staff note up to 300 characters | On endings | Families below | The code's text unless internal-only |
| Presence, finish | Date-times; method (code, scan, mark, paper with reference) | When present | BR-16, BR-18 | Volunteer and supervisors |
| "Done" and note | Date-time; text up to 300 characters | Remote | Plain text | Supervisors only |
| Proposed and approved hours, approver, mode, corrections | Decimals; references; history | When completed | BR-18 | Volunteer, supervisors, the named organisation's leads |
| Pool membership | Organisation, opt-in time and text version, interests | Opt-in | Member of the organisation (ACC-09) | Its leads; consent log kept |
| Invitation; shift message | Shift, people, time, outcome; text up to 500 characters | Yes | BR-26 | Supervisors and the people concerned |
| Photo | JPEG or PNG up to 10 MB, declaration, review state | Declaration | BR-24 | Uploader and centre roles; approved ones to DRV-05 |
| Certificate; history line | PUB-10 document; event, date, roles, hours | Generated | BR-27 | Volunteer; the public check per BR-27 |

Also stored: the shift-scoped `role_assignment` (ACC-08, BR-14) and one audit entry per opening of "Today's list" (who, shift, device, times, step-up result); nothing from the list itself.

Reference data seeded before V1 (proposed, Q-2):

- The role catalogue in CFG-03 (BR-4).
- CFG-07 families, with CFG-07's markers: `volunteer_rejection` (`→ rejected`; supervisors): scp `enough_volunteers`, `requirements_not_met`, `not_in_pool`; cnd `conduct_concern` (i); oth `other`. `volunteer_removal` (supervisors and `system`; `→ released`, `→ cancelled`): ops `no_longer_needed`; cnd `conduct_breach`, `confidentiality_breach`, `money_or_gifts`, `impersonation_or_fake_channel`; frd `hours_not_worked` (i); err `recorded_in_error`; sys (s) `event_cancelled`, `session_cancelled`, `shift_removed`, `event_ended_early`, `event_unpublished`, `membership_ended`. `volunteer_withdrawal` (`→ withdrawn`; volunteer, `support_agent`): per `cannot_make_date`, `work_or_study`, `away_or_travelling`, `personal_reasons`; err `made_by_mistake`; oth `not_stated` (default). Cascades use `shared_system` codes; assignments add `access_change.signup_ended` (s).
- NTF-03 templates (section 9) and the NTF-02 purpose "volunteering"; PRA-01 volunteer rules, sign-up consent, pool opt-in, photo declaration and registration consent texts (GRW-05, APT-02, APT-07) naming desk volunteers; the PRA-03 `event_volunteer` undertaking; the PUB-10 document type; a BOT-01 start code for shift links and walk-up QR codes; the CFG-06 flag and switch.
- GMA-01 badge seeds, values owned by GMA-01: "First shift"; 10, 25, 50 and 100 approved hours; a yearly edition; no name uses "regular" or "honorary" ([01 §12.3]).

## 8. Edge cases and error handling

| # | Scenario | Expected behaviour / business handling |
|---|---|---|
| 1 | Two people take the last place, two supervisors decide one application, or a withdrawal meets an acceptance | The first committed action wins ([02 R-4]); the other sees the current state |
| 2 | A volunteer also books or walks in to donate at the event | Separate booking (APT-02, APT-07), never linked; only the volunteer sees an overlap warning, drawn from their own bookings, and the rest-of-day advice [01 §15]; supervisors see nothing; DRV-04's roster shows the booking like anyone's |
| 3 | Deferred person, or account without a donor profile (ACC-01 purpose `other`) | Signs up normally; nothing medical is read (BR-9); badges reach the account (BR-28) |
| 4 | The code reaches someone absent, is posted publicly or is used off site | Only a signed-in holder of a sign-up on that shift can use it; the supervisor regenerates it (BR-7) and sets `no_show` inside the window; repeats go to SAF-02 and TRS-03 |
| 5 | Wrong codes, or the volunteer's phone dead on site | Lock per BR-16; the supervisor scans, marks by name or uses the paper sheet |
| 6 | "Finish shift" forgotten, an early silent departure, or an overrunning session | Hours run to the shift end and the supervisor sets the real finish before approval; a running shift may be extended within BR-5 without notice (BR-20) |
| 7 | Daily cap reached across events or centres | Refused with the remaining allowance; approvals cut (BR-12, BR-18) |
| 8 | Desk volunteer at level 0, without the current undertaking, under identity review, or `account.locked` so step-up fails | List closed with the reason and, for level and undertaking, a fix route on the spot (ACC-03, PRA-03); supervisors see "list not ready"; the desk can be worked without it |
| 9 | The list is photographed or a registrant disclosed | The watermark identifies the source; → `cancelled` (`confidentiality_breach`), assignment revoked, SAF-02 report, PRA-05 incident |
| 10 | Registrant under an older consent text, a public figure, or no registrants under the code | A count, initials, or "No one registered with the event code yet" (BR-15) |
| 11 | No qualifying supervisor: host without leads meeting BR-3, a lead losing the role mid-event, or the supervisor's own sign-up | Centre roles act; rights end with the role ([00 §4.7 SG-6]); the `centre_admin` acts when nobody else may |
| 12 | A lead approves absent people or inflates hours | On-site hours need presence; centre roles correct or cancel (BR-18); the audit names the approver; patterns go to TRS-03 |
| 13 | Name change, level 0 or identity review around issue; event stuck in `event.finished` | Reissue with revocation; issue waits for level 1, the review or `event.reported`, and "My shifts" says why (BR-27); CTR-03 chases close-outs |
| 14 | Helper without an account or smartphone, or under 18 | Not recorded: nobody signs up for another person ([00 §4.7 SG-9]); LCY-05 is V2; they appear only on the paper sheet |
| 15 | Outreach with personal data, money wording, a fake channel or posing as staff | → `cancelled` and a SAF-02 report; look-alikes go to SAF-01 and TRS-03 (BR-23) |
| 16 | Personal block between volunteer and lead (SAF-02) | No invitations or messages from the lead; transactional notices and supervision continue; the centre may take over supervision on request |
| 17 | Restriction, deletion, suspension, ban, death, merge, membership or host changes | BR-9, BR-25 and BR-29; released sign-ups stay released ([02 §15.1] CS-4) |
| 18 | Session moved (SCH-04), event cancelled, cancellation undone, early end, back in draft, site closed or mobile unit out of service ([02 §15.4]) | BR-20 and BR-22; a moved shift that breaks BR-5 keeps its sign-ups and tasks the event's `centre_coordinator` |
| 19 | Centre suspended ([02 §15.4]) | Centre roles' assignments are suspended; host-staffed shifts continue under leads; unapproved hours auto-approve at the window end |
| 20 | Photo of a child, a document or someone who objects | Barred by the declaration and review; a report hides it at once (BR-24) |
| 21 | Device in another time zone | Times stay Asia/Tashkent, labelled "Tashkent time" ([02 R-5]) |
| 22 | CFG-06 switch off | New shifts and sign-ups refused with "Not available here now"; existing ones continue |
| 23 | Telegram not linked, a foreign or dormant number, or the centre's SMS budget spent | SMS only to a verified, active +998 number ([00 §5.1] MS-5) while the centre's budget lasts, otherwise bot and inbox; "My shifts" always shows the state |
| 24 | Staff member volunteering at their own centre's event | Allowed; no action on the own sign-up (BR-3) and no added access |
| 25 | Several shifts or days at one event | One certificate per event; the daily cap applies per date |
| 26 | "Done" without visible work | The supervisor clears it; no new "Done" by the end gives `no_show` (BR-23) |
| 27 | A lead's note or message held by SAF-05, or an invitation accepted after the shift filled or ended | Not shown until cleared, with "Held for review" for the author; "Full" or "This shift has ended" with other shifts |

**Degraded connection and paper fallback** ([00 §5.3]):

| Step | Degraded | Offline or platform unavailable | Paper fallback | Back-entry and reconciliation |
|---|---|---|---|---|
| Set-up and decisions | Saved only when confirmed (DP-1) | Not possible; deadlines still run | Supervisor's notes | Entered online; an expired applicant may walk up |
| Sign-up and walk-up | Retries; "Not saved" | Only once connected, before the shift end | None (SG-9) | None |
| Presence and finish | Code and scans retry | No code entry or scan | Watermarked sign-in sheet printed beforehand: event, shift, role, sign-ups' names, arrival, finish and signature columns (DP-5) | Back-entry with sheet reference and original times (`entered_from_paper`) inside the window (DP-6, DP-9) |
| "Today's list" | Last loaded list with its time | Closed; never stored on the device | None; the registrar keeps the arrival list (SCH-03) | None |
| Photos | Uploads retry | Kept on the phone | None | Uploaded inside the window |
| Hours, certificates, messages | Retried or queued | Nothing sent or counted from unconfirmed data (DP-8) | Signed sheet times prevail | Approved and issued online |

**Offline and low-literacy.** The bot's buttons cover confirming and finishing; the pass shows the meeting point, the supervising organisation and a large code field; supervisors can mark presence by name; voice messages do not exist at V1.

## 9. Notifications and integrations

| Message | Trigger | Recipient | Class | T or B | Channels | Timing and notes |
|---|---|---|---|---|---|---|
| Booked; application received | Sign-up → `booked`, `confirmed` or `pending_acceptance` | Volunteer | `personal` | T | Bot, SMS fallback, inbox | At once; pass, meeting point or decision deadline |
| New applications; withdrawal; hours waiting | → `pending_acceptance`; → `withdrawn`; half of `volunteer_signup.hours_approval_days` | Supervisors | `personal` | T | Bot and inbox for leads; Blood Center Portal notice for centre roles, a Task for hours waiting | Applications bundled hourly; late withdrawals at once, others daily |
| Accepted, rejected, expired, released, cancelled | Those transitions | Volunteer | `personal` | T | Bot, SMS fallback, inbox | Code text; other open shifts except after `cancelled` |
| Eve reminder; shift changed | `volunteer_signup.eve_reminder_time`; material change | Volunteer | `personal` | T | Bot buttons, SMS with link, inbox | "Confirm" or "Keep", "Can't come"; edits within 15 minutes bundled |
| Event back on | Cancellation undone | Volunteers it released | `personal` | T | Bot, SMS fallback, inbox | Once |
| Shift message | Supervisor | Open sign-ups | `personal` | T | Bot, SMS fallback, inbox | BR-26 cap, hold, quiet hours |
| Desk list not ready | Desk acceptance below level 1 or without the undertaking; again with the eve reminder | Volunteer | `personal` | T | Bot, inbox | Link to the missing step |
| Presence recorded; no-show; hours approved | → `present`; → `no_show`; → `completed` | Volunteer | `personal` | T | Bot, inbox | "Finish shift" button; correction route; one per event per day |
| Certificate ready, or "Add your PINFL to receive it" | BR-27 | Volunteer | `personal` | T | Bot, SMS fallback, inbox | Download link |
| Host lost verification | BR-29 | Event's `centre_coordinator` | — | Task | Blood Center Portal | At once |
| Shift invitation | Supervisor invites | Invitee | `personal` | B (promotional) | Bot, SMS fallback, inbox | SHD-08 budget, quiet hours; NTF-02 "volunteering" (proposed; "news" until then) |

No message is `health` class or mentions donations, eligibility, deferrals or outcomes ([00 §5.1] MS-3); badge messages belong to GAM-03; cascades suppress messages (MS-6); bot messages carry the official-handle footer (MS-7); SMS uses the GSM-7 Latin variant unless Cyrillic was chosen (MS-4) and is charged to the event centre's SMS budget (SHD-08, ONB-05).

Calls SHD-07, ACC-01, ACC-03, ACC-05, ACC-08, ACC-09, USR-05, CTR-05, CFG-03, CFG-06, CFG-07, PRA-01, PRA-03, SCH-03 and GRW-05 (registrants), NTF-01 to NTF-04, SHD-08, SAF-02, SAF-03, SAF-05, PUB-10, PRV-03, LOC-02, BOT-01, BOT-02 and BOT-04. Feeds GRW-05 (listings), GAM-03 (completions with hours), PUB-10, DRV-05 (counts, hours, photos), TRS-01, TRS-03 and ANA-02. Applies the cascades of USR-04, ACC-06, USR-09 and USR-02.

## 10. Permissions and privacy

- **Who sees what:** section 3 with BR-3, BR-8, BR-11, BR-15, BR-17 and BR-25. Volunteers never see other volunteers' names; nobody in DRV-08 sees a volunteer's phone, PINFL, document, age or donor data.
- **Personal data:** names, sign-ups, times, hours, organisation, pool membership and interests, photos and certificates; on "Today's list" registrants' names, slots and arrival. No health data is read or shown (BR-9).
- **Legal basis and operator** (Personal Data Law ZRU-547 (2019) Art. 21; LC-8 [00 §5.4]; the platform operator under the `OD-14` default): sign-up data to supervisors on the volunteer's consent at sign-up, whose screen says who sees what; pool data to the organisation's leads on a separate opt-in (Q-9); "Today's list" on each registrant's registration consent naming desk volunteers under the PRA-03 undertaking (Q-11); photos on the declared agreement of those shown, withdrawable by report; certificates issued in the event centre's name (PUB-10); counts to DRV-05 and analytics are not personal data.
- **Medical secrecy:** volunteers who see or overhear deferrals, reactions or results are bound by the volunteer rules and, at the desk, the undertaking (Health Law 265-I Art. 45); shifts never place them in screening or interview areas (BR-4).
- **Retention:** event-side sign-ups until `event.archived`, then counts; the volunteer's history line and certificates until account deletion (ACC-06; ZRU-547 Art. 31); pool memberships end at opt-out while the consent log keeps the opt-in and its withdrawal (PRV-01, PRV-04); photos per BR-24, approved ones with the DRV-05 report under PRV-04; paper sheets with the centre (DP-5) until PRV-04 sets a period.
- **Audit (PRV-03):** shift changes and code regeneration; every sign-up transition with channel and method ([02 R-2]); assignment grants and revocations; list openings and step-up results; pool views and prints; invitations and messages; hours approvals and corrections; photo decisions; certificate issue and revocation; actions on behalf (SG-9).

## 11. Localization and regional notes

- uz-Latn (default), uz-Cyrl, ru and en through LOC-03, Karakalpak with LOC-04; free text is shown with LOC-02 script conversion.
- Working terms (unverified until CFG-04): volunteer shift (ko'ngilli smenasi / смена волонтёра) and event volunteer (tadbir ko'ngillisi / волонтёр акции) [00 §2.10, §2.1]; proposed: volunteer pool (ko'ngillilar guruhi / пул волонтёров), shift supervisor (smena rahbari / руководитель смены), "Today's list" (bugungi ro'yxat / список на сегодня), volunteer-hours certificate (ko'ngillilik soatlari sertifikati / сертификат о волонтёрских часах).
- Certificates print Familiya Ism Otasining ismi (patronymic only when recorded) in the script of their language and can be downloaded in the other launch languages under one number; screens show names in the viewer's script (LOC-02); messages use the given name [03 §8].
- 24-hour Asia/Tashkent times, DD.MM.YYYY dates, weeks from Monday and hours with a decimal comma ("2,75 soat") [03 §9]; the centre's public phone shown as +998 71 123 45 67 [03 §5]; meeting points with a landmark (mo'ljal) [03 §7].
- In Ramadan, evening refreshments shifts assume nothing about who is fasting [03 §13]; mahalla committees may keep pools for neighbourhood sessions; contact only through the platform suits volunteers who prefer not to share numbers.

## 12. Analytics and success metrics

- **Events** (no names): `shift_created`, `shift_changed`, `shift_removed`, `code_regenerated`, `signup_transition` (from, to, method, channel, reason, automatic), `desk_list_opened` (duration), `step_up_failed`, `hours_corrected`, `photo_decided`, `certificate_issued`, `certificate_verified`, `pool_opt_in`, `pool_opt_out`, `invitation_sent`, `invitation_accepted`.
- **KPIs** (aggregates with GMA-03 cell-size suppression, by centre, region, role and host): fill rate 24 hours before the start (70%); show rate (85%); late withdrawals (at most 10%); median time to decision (at most 24 hours); auto-approved share (at most 20%); a second shift within six months (40%); certificates within a day of `event.reported` (100%); list openings outside BR-15 (zero); volunteers who later donate (aggregate only, ANA-02).

## 13. Acceptance criteria

1. **AC-1 (BR-1).** Given a `virtual_campaign` event or a centre whose facility type may not run events, when a shift is added, then it is refused; on a `typing` event in `event.in_progress`, a shift ending later that day is saved.
2. **AC-2 (BR-2).** Given a host-staffed event, when its lead adds a `registration_desk` shift, then it is refused while a navigation shift is saved; on a desk shift the centre made host-staffed, the lead's acceptance books the sign-up with the lead as granter.
3. **AC-3 (BR-3, edge 11).** Given a lead without the current undertaking, then host-staffed shifts show counts only; a supervisor's own sign-up offers them no action while the `centre_admin` can act; a lead whose role ended is refused.
4. **AC-4 (BR-4).** Given a new shift, then its role is one of the five catalogue codes; an `event_volunteer` assignment gives no check-in, record, typing or document action.
5. **AC-5 (BR-5).** Given a 09:00-13:00 session and default parameters, when shifts 06:30-08:00, 07:00-09:00, 13:00-15:00, 14:00-15:30 and 09:00-09:15 are saved, then only 07:00-09:00 and 13:00-15:00 are accepted.
6. **AC-6 (BR-6).** Given five places taken, when capacity is set to four, then it is refused until a named sign-up is released; accepting into a full shift shows "Full"; desk shifts cannot be automatic; host staffing and pool-only need the USR-05 permission.
7. **AC-7 (BR-7).** Given a regenerated code, then the old one fails and earlier presences stand; on a past shift date the walk-up QR shows "This shift has ended".
8. **AC-8 (BR-8).** Given a public event, then a guest sees role, date, times, meeting point and places left but no names; private, pool-only, `event.on_hold` and draft shifts are listed to nobody outside BR-8.
9. **AC-9 (BR-9, edges 2, 3, 17).** Given a deferred person who also books a donation at the event, when they volunteer, then no supervisor, pool, report or certificate view shows donor status or the booking; an account without a donor profile signs up; `account.pending_deletion` or a restriction listing volunteer sign-ups is refused.
10. **AC-10 (BR-10).** Given a new rules version, when a returning volunteer signs up, then acceptance comes first and is stored with its version.
11. **AC-11 (BR-11).** Given a volunteer in two pools, then a centre-staffed sign-up may name either or none; a host-staffed sheet states that the host's leads will see it; only sign-ups naming an organisation appear in its pool.
12. **AC-12 (BR-12, edge 7).** Given a rejected sign-up, then signing up again for that shift is refused, while after a withdrawal it is allowed; overlaps, more than `volunteer_signup.max_open_per_person` and hours beyond the daily cap are refused with the allowance shown.
13. **AC-13 (BR-13).** Given an application undecided at `volunteer_signup.decision_deadline_hours` before the start, then it → `expired` and the volunteer is told; inside `volunteer_signup.signup_close_hours` self sign-up is refused while an invitation or the walk-up QR books a free place; an undecided walk-up application expires at the shift end.
14. **AC-14 (BR-14).** Given an accepted desk sign-up at level 0, then no assignment exists until level 1; at level 1 without the undertaking it is `blocked`; "Finish shift" or withdrawal revokes it and the shift end expires it.
15. **AC-15 (BR-15, edges 8, 10).** Given a `present` level-1 desk volunteer with an active assignment, when step-up passes, then only the BR-15 fields show, watermarked, without print, export or copy, and the opening is audited; an older-consent registrant counts without a name and a public figure shows initials; with a review in progress, a blocked assignment or no presence the list stays closed with the reason.
16. **AC-16 (BR-16, edges 4, 5).** Given the right code before the opening time, then it is refused, and inside the window it gives `present`; after `volunteer_signup.code_max_attempts` wrong entries code entry locks for `volunteer_signup.code_lock_minutes` while scans work; back-entry without a sheet reference is refused; no presence by the end gives `no_show`.
17. **AC-17 (BR-17).** Given three volunteer no-shows, then no SAF-04 reliability event or sanction exists, and supervisors see the volunteer's own counts for `volunteer_signup.history_window_months` only.
18. **AC-18 (BR-18, edges 6, 12).** Given presence at 09:07 and "Finish shift" at 11:52 on a 09:00-12:00 shift, then 2.75 hours are proposed; a 13:00-15:00 clean-up shift after a 09:00-13:00 session, worked in full, gives 2 hours; after the approval window unapproved sign-ups complete with `auto_approved` and leads cannot correct; a centre correction after issue reissues the certificate, recomputes badges and adds a DRV-05 correction line.
19. **AC-19 (BR-19).** Given a start in 20 hours, when the volunteer withdraws, then `late_withdrawal` is set and supervisors are told; after the start the volunteer cannot withdraw; a `support_agent` withdrawal is recorded as on behalf with a reason.
20. **AC-20 (BR-20, edges 6, 18).** Given a `confirmed` sign-up, when the start moves, then it returns to `booked` with "Keep" and "Can't come", and "Can't come" is never late; extending a running shift sends no notice; a role change on a shift with sign-ups is refused; a moved shift outside BR-5 creates a Task.
21. **AC-21 (BR-21, edges 9, 15).** Given a booked volunteer removed as `no_longer_needed`, then `released`; given a present volunteer removed with `confidentiality_breach`, then `cancelled` without hours and the assignment revoked; "Release" is unavailable for present volunteers.
22. **AC-22 (BR-22, edge 18).** Given a cancelled event with two volunteers present and three booked, then the three → `released` and the two finish at the cancellation time; undoing it restores shifts with free places, none of the three, and invites them again; an early end releases later shifts; a draft whose shift start passes releases its sign-ups (`event_unpublished`).
23. **AC-23 (BR-23, edge 26).** Given a remote shift, when "Done" is tapped and approved, then `completed` with the allotted hours; a cleared "Done" with none by the end gives `no_show`.
24. **AC-24 (BR-24, edge 20).** Given an upload without the declaration or by someone not `present` on a photo shift, then it is refused; stored photos carry no location data; leads cannot approve; unreviewed photos are deleted after `volunteer_signup.photo_review_days`; reported ones are hidden at once.
25. **AC-25 (BR-25).** Given a pool, then a lead meeting BR-3 sees names, interests, attributed sign-ups, hours and counts but no phone or donor data, and prints are watermarked and audited; an opt-out releases pool-only sign-ups while the consent log keeps the opt-in and its withdrawal.
26. **AC-26 (BR-26, edges 16, 27).** Given an invitation already sent, then a second for that shift is refused; nobody who blocked the lead or has the purpose off is invited; invitations use the promotional budget; a lead's message with a phone number is held; messages beyond the daily cap are refused; a late acceptance shows "Full".
27. **AC-27 (BR-27, edges 13, 25).** Given `event.reported`, then each level-1 volunteer with approved hours has one certificate for the event, whose PUB-10 check shows only type, issuer, issue date and status; level 0 receives it on reaching level 1; a name correction reissues it; a review in progress or an event still in `event.finished` delays it.
28. **AC-28 (BR-28).** Given a completed sign-up, then GAM-03 receives its hours at once and no tier, leaderboard, team tally, regular-donor status, Faxriy counter or DRV-05 registration changes.
29. **AC-29 (BR-29, edge 17).** Given the host loses verification, then its leads lose access at once, shifts become centre-staffed with sign-ups kept, pool-only shifts stop taking sign-ups and a Task is created; a suspension releases open sign-ups (`account_cascade`) for good; a deletion request blocks only new sign-ups; a merge leaves one sign-up per shift.
30. **AC-30 (BR-30, edge 22).** Given the kill switch on, then new sign-ups are refused while existing ones reach presence, hours and certificates.
31. **AC-31 (edges 1, 21).** Given two supervisors acting on one application at once, then the first committed decision stands and the other sees the current state; on a device set to another time zone, times show in Asia/Tashkent labelled "Tashkent time".
32. **AC-32 (section 8).** Given an outage, when a supervisor back-enters a sheet line, then it needs an existing sign-up, the sheet reference and original times and is flagged `entered_from_paper`; messages and hours follow only the confirmed record; "Today's list" never opens offline.
33. **AC-33 (section 9, edge 23).** Given any DRV-08 template, then it is `personal` with a GSM-7 Latin SMS variant free of health terms; no SMS goes to a foreign or dormant number or beyond the centre's budget.
34. **AC-34 (edges 14, 19, 24).** Given a helper without an account, then nobody can sign them up; a registrar volunteering at their own centre gains no access and cannot act on their own sign-up; with the centre suspended, host leads still approve while centre-staffed hours auto-approve.

## 14. Open questions

| Row | Behaviour that depends on it | Default assumed | Owner | How the PRD stays changeable |
|---|---|---|---|---|
| `OD-04` | Private plasma centres running events (BR-1) | Profile only; no request moderation, public need indicator, appeals or donor recruitment unless licensed for it | Ministry / RBTC | CTR-05 capability entry |
| `OD-14` | Operator of volunteer data (section 10) | Platform operates accounts, requests, pledges, recognition; centres operate medical records, deferrals, results; Telegram, SMS gateways, maps and OneID/MyID are processors | Legal | Register of processing (PRV-04) |
| [02 §17 OI-13] | Event timers read here | [02 §16.9] | DRV-01, DRV-02, SHD-07, GRW-04, GRW-05 with PRV-04 | Parameters |
| PR-1 [00 §6.2] | Level 1 for certificates (BR-27) | Level 1 | ACC-03, ACC-07 | The ACC-03 gating matrix |
| Q-1 | `volunteer_signup` machine, timers and cascade row | Sections 5.4 and 6 | Lead product manager (owner of `02-lifecycles`) | Proposal to [02 §11], §15.2 and §16.9 before build |
| Q-2 | Shift supervisor, volunteer pool, volunteer-hours certificate and volunteer rules in [00 §2.10]; role catalogue (CFG-03); CFG-07 families; PUB-10 type; BOT-01 start code; NTF-02 purpose "volunteering" with the promotional budget (SHD-08); CFG-06 flag | Sections 6 and 7 | Lead product manager with those features' owners | Reference data |
| Q-3 | Recognition of certificates by universities, employers or the Youth Affairs Agency (unverified) | Facts only, "not a state document" | Youth Affairs Agency; Ministry of Higher Education | PUB-10 template |
| Q-4 | Securing "Today's list" | Per-shift step-up; no enrolled second factor or PRA-06 recertification | ACC-07 with ACC-05, ACC-08, PRA-06 | BR-14, BR-15 gates |
| Q-5 | Photo consent evidence (ZRU-547 Art. 21) | Declaration plus immediate takedown; written releases only for named portraits | Legal | PRA-01 declaration |
| Q-6 | Volunteers under 18 | None at V1; later navigation and refreshments with parental consent (LCY-05) | Product with legal | Role requirement |
| Q-7 | Uzbekistan's law on volunteer activity: written agreement, volunteer book or official hours record (unverified; not in [03]) | Bedonor records hours and issues its own certificate | Legal | PRA-01 rules and certificate template |
| Q-8 | Organisation types allowed pools; the Youth Affairs Agency has no ACC-09 type | Any verified organisation with the permission; state bodies wait for an ACC-09 type | ACC-09 with USR-05 | ACC-09 type list |
| Q-9 | Pool data to an organisation as a third-party transfer (ZRU-547 Art. 31) | The opt-in names the organisation; no separate transfer notice | Legal with PRA-02 | PRA-01 consent text |
| Q-10 | Calls between leads and volunteers | None at V1; platform messages only | Product | A later dialler for leads |
| Q-11 | Registration consent texts naming desk volunteers (GRW-05, APT-02, APT-07) | Until updated, registrants appear only as counts (BR-15) | `compliance_officer` (PRA-01) | Consent version check |
