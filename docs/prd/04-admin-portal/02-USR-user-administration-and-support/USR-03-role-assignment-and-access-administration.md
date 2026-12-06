# USR-03 — Role assignment and access administration

| Field | Value |
|---|---|
| Feature ID | USR-03 |
| Portal | Admin Portal |
| Area | User Administration and Support (USR) |
| Priority | MVP |
| Status | Draft |
| Depends on | ACC-07 |
| Related | PRA-06 (V1) depends on this feature; ACC-03, ACC-05, ACC-08, ONB-01, ONB-04, PRA-03, PRV-03, CFG-03, CFG-06, CFG-07, SHD-01, MOD-07, USR-01, USR-02, USR-04, USR-06, NTF-01, LOC-02, LOC-03; V1: ACC-04, CTR-04, HOS-02, ACC-09, USR-05, DRV-08, OPS-01, PRA-04, PRA-05 |

## 1. Summary

USR-03 is the Admin Portal console where the platform operator controls access above the centre level. Super administrators and platform administrators grant, change, suspend, restore and revoke the platform roles of [00 §4.3] (`super_admin`, `platform_admin`, `platform_moderator`, `support_agent`, `compliance_officer`; `platform_analyst` from V1) and, from V1, the region-scoped `regional_coordinator`, and every standing grant needs a second person. Super administrators alone grant break-glass access, which is time-boxed, flagged on every action and reviewed afterwards by the compliance officer. A read-only directory lists every role assignment on the platform, whether scoped to a centre, a region, an organisation or a hospital department, and links to the features that own those grants, including the first and recovery centre administrators that platform administrators issue through ONB-01 and ONB-04. A coverage view warns before the platform runs short of super administrators, second approvers, platform moderators or support agents. USR-03 applies the role model, grant authority and safeguards of ACC-07 and the `role_assignment` lifecycle of ACC-08 [02 §10.3] without changing them, for [00 P9] and the compliance officer. Comparable practice: DonorUA built separate cabinets for administrators and regional coordinators; Vitalant opens its Coordinator Portal only after a confidentiality agreement; the NHSBT donation record keeps a separate staff signature per step; Russia's ЕИБД, run by the FMBA, administers access for every connected organisation from one national operator.

## 2. Goals and non-goals

- **Goals:**
  - 100% of standing grants of platform roles and of `regional_coordinator` approved by a second person; zero self-approvals (monthly audit check).
  - Usable super administrators below `role_assignment.super_admin_min_count` on no more than one working day a year.
  - 100% of break-glass assignments reviewed on time; at most two break-glass grants a month from the fourth month of operation (more signals a missing standing role).
  - Median time from proposal to decision of one working day or less.
  - Every platform assignment of a person leaving the operator revoked by their last working day.
  - Zero actions committed through a suspended, revoked or expired platform assignment (shared with ACC-07).
- **Non-goals** (owner): the access decision, matrix, safeguards and refusal wording (ACC-07); invitation delivery, acceptance steps, timers and transitions of assignments (ACC-08); centre staff and the first and recovery centre administrators (ONB-04, ONB-01, CTR-02); hospital department users, organisation leads and event volunteers (HOS-02, ACC-09, USR-05, DRV-08; V1); what a regional coordinator sees (CTR-04, V1); undertakings and standing (PRA-03); second factor, step-up and sessions (ACC-05); account sanctions (USR-04); identity review and merges (USR-02); the user directory (USR-01) and support console (USR-06); designations, which NTF-05, GMA-08, MOD-07 and, from V1, PRA-04 set; quarterly recertification and anomaly alerts (PRA-06, V1); audit storage and search (PRV-03; OPS-01, V1).

## 3. Users and roles

| Actor | Does in USR-03 |
|---|---|
| `super_admin` (no persona, [00 §3.1]) | Makes and checks, as two different people, grants of `super_admin`, `platform_admin` and `compliance_officer`; checks grants that no second `platform_admin` can; suspends, restores, contains and revokes any assignment; grants and ends break-glass |
| `platform_admin` [00 P9] | Makes and checks, as two different people, grants of `platform_moderator`, `support_agent` and, from V1, `platform_analyst` and `regional_coordinator`; suspends, restores and revokes them; contains any holder other than a super administrator or the compliance officer, peers included; reads the directory and coverage |
| `compliance_officer` (no persona) | Reads everything ([00 §4.6 M49] read); under the access-review capability (M58 full) reviews break-glass and recovery-release grants, requests suspensions or revocations and exports the access list |
| Invitee or holder of a platform role, for example [00 P10] | Accepts through ACC-08; sees own assignments in ACC-07 "My access"; asks to be removed; sends "I'm done" from a break-glass assignment |
| `support_agent` | Reads assignment states in the USR-06 console only (M42) |
| Donors, requesters, guests; centre, hospital, organisation and regional roles | No access (M49 none) |
| `system` | Ends proposals and break-glass, runs cascades, recomputes coverage, sends Tasks |

## 4. User stories

1. As a platform administrator [00 P9], I want to give a new support agent access with a colleague confirming, so that the support inbox is staffed without one person holding the keys.
2. As a super administrator, I want every new platform administrator, compliance officer or super administrator to need a second super administrator, so that one compromised account cannot take over the platform.
3. As a super administrator called at night, I want to give the on-duty platform moderator [00 P10] platform-administrator rights for a few hours with a written reason, so that a kill switch can be used now and the decision is checked later.
4. As the compliance officer, I want each break-glass session with everything done under it, so that I can say whether it was justified.
5. As a platform administrator, I want one directory of every assignment, so that I can answer "who can open donor records at this station?" without asking the centre.
6. As a platform administrator, I want a warning before we run out of second approvers, platform moderators, support agents or super administrators, so that four-eyes items and after-hours escalation never stall.
7. As a platform administrator who sees a colleague's account behave oddly at night, I want to pause that access at once and wake the super administrators, so that damage stops first.
8. As a staff member leaving the operator, I want my access to end on my last day, so that my phone stops receiving staff alerts.
9. As a checker, I want to reject a weakly justified grant with a reason, so that access is never granted "just in case".
10. (V1) As a platform administrator, I want to give an RBTC-nominated regional coordinator exactly one region, so that they see that region's centres and nothing else.

## 5. How it works

### 5.1 Entry points

- Admin Portal menu "Access" (Kirish huquqlari / Доступ): S1 Platform team, S2 Access directory, S5 Coverage, S6 Break-glass; shown to M49 holders only.
- The USR-03 launcher on a user record in USR-01 (USR-01 BR-29) opens S3 for that account with the purpose "role administration".
- Tasks: "Approve a grant", "Confirm identity", "Review break-glass", "End break-glass", "Suspension requested", "Removal requested", "Coverage gap" and, from V1, "Re-scope" (SHD-01 BR-31).
- "No second approver available" Tasks of CFG-02, CFG-03, CFG-05, CNT-01, CTR-01 and SHD-01 open S4 pre-filled with `platform_admin`.
- The ACC-08 invitation link (invitees) and ACC-07 "My access" (holders).

### 5.2 Main flow: granting a platform role

Aziza [00 P9] gives Timur [00 P10], already a support agent, the role `platform_moderator`.

1. Aziza opens S1 and taps "Grant role".
2. In S4 she enters Timur's mobile number; S4 shows that an account exists, with its declared name, identity level and assignments, so that she confirms the person before going on. She enters the expected surname and given name, his position at the operator, the role, an optional end date and a justification, and ticks the employment declaration (BR-4).
3. The checks of BR-3 run. "Submit for approval" asks for step-up confirmation (ACC-05) and creates a grant proposal in `pending_approval`; each eligible checker gets a Task (BR-5).
4. Another `platform_admin` opens it, reviews the details and Timur's other assignments, and taps "Approve" with step-up; the checks run again.
5. In the same commit the assignment is created (BR-6). Timur holds a usable staff-tier assignment and his standing on `undertaking_platform_staff` is current, so it starts in `role_assignment.active` (PRA-03 BR-18). A person without a staff-tier assignment would instead receive an ACC-08 invitation and accept it at identity level 1 with the name check (BR-7), a second factor and the undertaking (`role_assignment: invited → active`).
6. Maker, checker and holder are told; S1, S5 and Timur's "My access" update.

### 5.3 Alternative flows

- **A1 Top roles.** For `super_admin`, `platform_admin` and `compliance_officer`, maker and checker are two `super_admin`s; on activation every `super_admin` and the `compliance_officer` are told.
- **A2 Containment.** "Contain now" suspends all of a person's platform and regional assignments at once (BR-11); S3 also carries end dates, changes of role, single suspensions and revocations (BR-8 to BR-12).
- **A3 Break-glass.** At 01:30 a fraud wave hits pledging and no `platform_admin` answers ([00 §4.6] note M51). A `super_admin` grants the on-duty platform moderator break-glass `platform_admin` with a justification (BR-16); the platform moderator turns on the pledging kill switch (CFG-06) and sends "I'm done"; the super administrator ends the access; the compliance officer reviews it (BR-17).
- **A4 Launch and recovery.** The first super administrators and the first compliance officer come from ACC-07's recovery release (ACC-07 BR-27) and accept the undertaking at first sign-in (PRA-03 BR-27). S1 marks them "Created by recovery release" with the authorisation reference, and the compliance officer reviews each in S6. Every later grant goes through USR-03.
- **A5 Assignments owned elsewhere.** S2 lists centre, organisation and department assignments and links to ONB-04's Admin Portal view (first and recovery administrators, protective suspension) and, from V1, to HOS-02, ACC-09 and DRV-08. From USR-03 only a `super_admin` suspends or revokes them (BR-12 (d)).
- **A6 Compliance request.** The `compliance_officer` taps "Request suspension" or "Request revocation" on S3 with a note; the BR-1 authority gets a Task and decides.
- **A7 Regional coordinator (V1).** As 5.2, with one region as scope, the nomination of BR-4 (c) and `undertaking_regional` (PRA-03); the regional coordinator then works in CTR-04.

### 5.4 States and transitions

USR-03 adds no states or transitions to `role_assignment` [02 §10.3] ([00 §5.5] RF-3).

| State | USR-03 shows | USR-03 actions |
|---|---|---|
| `role_assignment.invited` | Expiry, delivery and name-check status | Resend (ACC-08); withdraw (`invited → cancelled`, `invitation_withdrawn`) |
| `role_assignment.active` | Usable, or the missing precondition (ACC-07 S3) | End date, change of role, suspend, contain, revoke |
| `role_assignment.blocked` | The precondition to restore, never a sanction reason | Suspend, contain, revoke |
| `role_assignment.suspended` | Reason category, who suspended, planned return | Restore, revoke |
| `role_assignment.expired`, `role_assignment.revoked`, `role_assignment.cancelled` | History with reason label | "Grant again" opens a new proposal |

A **grant proposal** is the four-eyes item of ACC-07 BR-21 that precedes every standing grant made in USR-03; no assignment exists before approval. Its statuses use the shared vocabulary of [02 §1.2]; they are not a [02] machine (OQ-4).

| Status | Meaning | Allowed transitions | Who or what triggers | Side effects |
|---|---|---|---|---|
| `pending_approval` ("Waiting for a second approver") | Submitted; editable only by the maker (BR-5 (b)) | → `approved`, `rejected`, `withdrawn`, `expired` | Checker; maker; `system` | Task to eligible checkers [personal, T], repeated each working day |
| `approved` | A checker approved the version shown | None (terminal) | Checker | Assignment created (BR-6); Notify maker [personal, T] |
| `rejected` | A checker refused, with code and note | None | Checker | Notify maker [personal, T] |
| `withdrawn` | The maker withdrew it, or `system` did under BR-5 (e) | None | Maker, `system` | Tasks close; Notify maker [personal, T] |
| `expired` | Undecided after `role_assignment.grant_approval_valid_days` | None | `system` | Tasks close; Notify maker [personal, T] |

A break-glass assignment is an ordinary assignment created directly in `role_assignment.active` [02 §10.3.1]; it ends `active → expired` at its end time or `active → revoked` earlier.

### 5.5 Screens and key UI elements

- **S1 Platform team.** One row per national assignment (from V1 also `regional_coordinator`): name in the reader's script, position, role, scope, state, end date, granted and approved by, last sign-in, dormancy date, identity level, second factor, undertaking standing, flags "Break-glass" and "Created by recovery release"; open proposals on top; "Grant role". Empty: "No platform team yet. The launch release creates the first super administrators." Error: "The list could not be loaded; nothing has changed."
- **S2 Access directory.** Every assignment on the platform, filtered by role, scope type, centre, site, region, organisation, department, state, grantor, flag and end-date or dormancy range; search by name in either script (LOC-02) or by a complete phone number; counts; rows open S3 or the owning screen; "Export" for the `compliance_officer`. Empty: "No assignments match."
- **S3 Person access.** Name, position, identity level and phone; every assignment of the person with state, cause, scope, dates, designations (read-only), undertaking version, grantor and approver; break-glass history; open proposals; history with actor and reason label. Actions under BR-1: "Edit end date", "Change role", "Suspend", "Restore", "Contain now", "Revoke", "Resend", "Withdraw invitation"; "Request suspension" and "Request revocation" for the `compliance_officer`.
- **S4 Grant role and review.** The form of BR-3 and BR-4 with the role's definition and "What can this role do?" (ACC-07 S4); inline refusals ("Incompatible with ROLE held by this person", "No undertaking in force for this role", "Already holds this role", "A proposal is waiting"). Review mode adds the version, the edit history, "Approve" (step-up) and "Reject" (code and note), hidden from the maker and the subject, and the four-eyes states of ACC-07 S6.
- **S5 Coverage.** The checks of BR-14 with counts and status (covered, warning, gap), the next dormancy expiries and, once ACC-04 is live, super administrators at level 2.
- **S6 Break-glass.** "Grant break-glass" (BR-16); assignments in force with a countdown, "End now" and the "I'm done" note; history; the review form (BR-17) with the timeline and the flagged decision records. Empty: "No break-glass access in force."
- **All screens.** Lists show "As of HH:MM" with "Reload"; a failed load shows "Not loaded — retry", never an empty list; a save the platform has not confirmed shows "Not saved" and is never shown as done; a commit refused because access changed shows ACC-07's "Your access changed".

## 6. Business rules

**Authority**

- **BR-1 Who does what.** This confirms ACC-07 BR-25 and note M49 (OQ-1). Nobody acts on their own assignments or on proposals about themselves (ACC-07 BR-19 (d)); a checker is never the maker, the subject or anyone who edited the proposal.

| Assignment | Maker | Checker | Suspends, restores, revokes |
|---|---|---|---|
| `super_admin`, `platform_admin`, `compliance_officer` | `super_admin` | Another `super_admin` | `super_admin` |
| `platform_moderator`, `support_agent`; V1: `platform_analyst`, `regional_coordinator` | `platform_admin` | Another `platform_admin`, or a `super_admin` | `platform_admin`, `super_admin` |
| Break-glass | `super_admin` | None (BR-16) | `super_admin` ends it |
| Centre roles; first and recovery centre administrators | ONB-04; ONB-01 | As there | As there; any `super_admin` (BR-12 (d)) |
| V1: `hospital_dept_user`, `org_lead`, `event_volunteer` | HOS-02, ACC-09, DRV-08 | As there | As there; any `super_admin` (BR-12 (d)) |

- **BR-2 Scope.** National roles have national scope. A `regional_coordinator` assignment covers exactly one region of [03 §3] by its SHD-01 code; two regions need two assignments. Scope is never edited: another region is a change of role (BR-9). Geography changes follow SHD-01 BR-31.

**Grants**

- **BR-3 Checks**, run at submit, at approval and at creation, each failure named:
  - (a) the role is grantable in the live release (ACC-07 BR-4);
  - (b) the role's undertaking has a version in force (PRA-03 BR-3) and the launch gate is passed (PRA-03 BR-27);
  - (c) no incompatible pair of ACC-07 BR-26 with the subject's assignments in `invited`, `active`, `blocked` or `suspended` or with their pending proposals;
  - (d) no such assignment or pending proposal for the same role and scope;
  - (e) the number is a mobile number valid under ACC-01, never a landline [03 §5], and not the maker's;
  - (f) an existing subject account is `account.active`, not in `identity_level.under_review`, with a phone binding neither dormant nor marked foreign (ACC-05), and at the role's minimum identity level [00 §4.3]; for an invitation the level is checked at acceptance.
- **BR-4 Declarations.**
  - (a) Every grant carries a justification of 20-1,000 characters.
  - (b) National roles: the maker ticks "NAME works for the platform operator as POSITION", because only the operator's people hold them [00 §4.3]; a contract or order reference is optional.
  - (c) `regional_coordinator` (V1): nominating body (the RBTC by default, OQ-7), letter number and date, and a scan.
  - (d) Free text anywhere in USR-03 is refused when it contains a 14-digit number, two Latin letters followed by seven digits [03 §4] or a SAF-05 payment-card pattern: "Do not enter personal identifiers here."
- **BR-5 Four eyes** (ACC-07 BR-21).
  - (a) "Submit for approval" needs step-up and creates a proposal in `pending_approval`; eligible checkers get a Task, repeated each working day.
  - (b) The maker may edit until a decision; each edit is a new version, and an approval covers exactly the version approved.
  - (c) The checker approves with step-up or rejects with a code and a note of 10-500 characters (OQ-5); of two concurrent decisions the first committed wins ([02 R-4]).
  - (d) Without an eligible checker the proposal waits with "No second approver available" and every `super_admin` gets a Task; when the maker is the only usable `super_admin`, ACC-07 BR-27 applies.
  - (e) `system` withdraws a proposal when the maker's assignment stops being usable (`maker_lost_access`) or the subject's account leaves `account.active` (the cascade's reason group, [02 §15.1] CS-7), and expires it after `role_assignment.grant_approval_valid_days` (`approval_period_passed`); the maker is told.
- **BR-6 Creation.** In the approval commit, a subject holding a usable staff-tier assignment (ACC-07 BR-6) gets a direct grant, starting in `role_assignment.active` when their standing on the role's undertaking is current and in `role_assignment.blocked` otherwise (PRA-03 BR-18). Anyone else gets an ACC-08 invitation, valid for `role_assignment.invitation_valid_days` and usable only with the invited number.
- **BR-7 Name check.** At acceptance the comparison of ONB-04 BR-6 (b) applies. On a mismatch the assignment stays `invited`; the maker and the other holders of the maker's role get "Confirm identity", and one of them other than the invitee confirms with step-up or withdraws the invitation.
- **BR-8 End dates.** Optional, today or later; the assignment is usable until 23:59 Asia/Tashkent on that day (ACC-07 BR-13), and ACC-08 reminds `role_assignment.end_reminder_days` before. Setting an end date or bringing it forward needs neither step-up nor a checker; moving it later or removing it is a new proposal.
- **BR-9 Change of role.** A new proposal; when the new assignment becomes `active`, the old one is revoked with `role_changed`, or at approval if the maker chose "End the old role now".

**Suspension, containment, revocation**

- **BR-10 Suspension and restoration.** The BR-1 authority suspends an assignment in `active` or `blocked` with a CFG-07 `account_access` reason (`staff_matter` or `access_anomaly_investigation`, both internal-only, or `on_leave`, proposed in ONB-04 Q-3), an optional note of up to 500 characters and an optional planned return date. The [02 §10.3.1] effects apply: sessions in scope end, open work items return to their queues and the holder sees only the reason category. Suspension asks no step-up, because removing access is never slowed down. Restoration needs step-up by the suspending authority or a `super_admin`; after `access_anomaly_investigation` it also needs a checker: another `super_admin` or the `compliance_officer` for the roles of the first row of BR-1, otherwise as for a grant (OQ-6).
- **BR-11 Containment.** "Contain now" suspends with `access_anomaly_investigation` every assignment of national or regional scope that one person holds and revokes their break-glass; centre-scoped assignments are listed with a link for BR-12 (d). A `super_admin` may contain anyone; a `platform_admin` anyone except a `super_admin` or the `compliance_officer`, including a peer `platform_admin` (OQ-6). Every `super_admin` and the `compliance_officer` are told at once, and only a `super_admin` restores, under BR-10. Containment is never refused for the super administrator minimum; ACC-07 BR-27 alerts and recovery apply.
- **BR-12 Revocation.**
  - (a) Reasons: `holder_left_operator` (proposed), `role_changed`, `undertaking_breached`, `nomination_withdrawn` (proposed, V1) and, for break-glass, `break_glass_ended` (proposed). Until CFG-07 adds the proposed codes, `staff_matter` with a note is used (OQ-5).
  - (b) "End now", or "End at the end of today", which sets today as the end date.
  - (c) S3 first previews the open work items that return to queues (kind and count), the designations that lapse and the coverage warnings caused. Nothing blocks a revocation, not even the super administrator minimum (ACC-07 BR-27), and no step-up is asked.
  - (d) A `super_admin` may suspend or revoke any assignment on the platform with a reason; the administrators of its scope are told, and restoration follows ONB-04 BR-10 (d).
- **BR-13 Removal request.** A holder asks to be removed from "My access", with an optional note of up to 200 characters; the holders of the granting role get a Task and nothing changes until one of them revokes. A `super_admin` whose removal would leave usable super administrators below `role_assignment.super_admin_min_count` is told so first.

**Coverage and dormancy**

- **BR-14 Coverage.** S5 recomputes at every assignment, account or identity change and warns, without blocking, when:
  - usable `super_admin`s are below `role_assignment.super_admin_min_count`, or will be within `role_assignment.dormancy_warning_days` through dormancy or end dates;
  - once ACC-04 is live, fewer than `role_assignment.super_admin_min_count` super administrators are at `identity_level.level_2` ("Not ready", OQ-8);
  - fewer than two `platform_admin`s are usable, so the four-eyes items of CFG-02, CFG-03, CFG-05, CNT-01, CTR-01 and SHD-01 cannot be checked;
  - no `compliance_officer`, `support_agent` or `platform_moderator` is usable, the last being the final after-hours step under `OD-06`;
  - (V1) a region has a centre in `centre.active` and no usable `regional_coordinator`.

  Each warning gives the holders of the granting role a "Coverage gap" Task, which closes itself with the gap.
- **BR-15 Dormancy.** `role_assignment.dormant_days` (ACC-08) applies to every platform assignment except break-glass. The holder and the holders of the granting role are told `role_assignment.dormancy_warning_days` before expiry. Suspended assignments do not expire through dormancy [02 §10.3.1].

**Break-glass** ([00 §4.7 SG-10]; ACC-07 BR-28)

- **BR-16 Grant.**
  - (a) Only a `super_admin`, with step-up, never to themselves.
  - (b) The break-glass holder already holds a usable `platform_admin`, `platform_moderator` or `support_agent` assignment (`platform_analyst` from V1), so identity level, second factor and undertaking are in place (OQ-9).
  - (c) The elevated role is a national role other than `super_admin` and `compliance_officer`, not already held usable and not incompatible with the holder's roles (ACC-07 BR-26).
  - (d) A justification of 30-1,000 characters and an optional incident or ticket reference (BR-4 (d) applies).
  - (e) One break-glass per person at a time. It is `active` at once and ends at the grant time plus `role_assignment.break_glass_hours`; it is never extended, and a further need is a new grant.
  - (f) Every action under it is flagged "break-glass". It never gives medical rows (ACC-07 BR-18) or the M49 row, so nobody makes, checks, contains, suspends or revokes in USR-03 through break-glass (OQ-1); kill switches and the capability policy still apply (ACC-07 BR-16).
- **BR-17 End and review.**
  - (a) `system` runs `active → expired` at the end time; any `super_admin` may "End now" (`active → revoked`, `break_glass_ended`). The holder's "I'm done" saves a note of up to 500 characters and gives the granting super administrator an "End break-glass" Task; the holder cannot end it alone (ACC-07 BR-19 (d); OQ-3). When the base assignment is suspended or revoked, `system` revokes the break-glass in the same commit; other lapses block it like any assignment ([02 §15.2]).
  - (b) At the end a review Task goes to the `compliance_officer`, due `role_assignment.break_glass_review_working_days` working days later by the CFG-03 calendar; with no usable compliance officer, to a `super_admin` other than the grantor.
  - (c) The review shows the justification, the timeline, the "I'm done" note and every decision record flagged break-glass (PRV-03), and records "Justified", "Justified, follow-up needed" or "Not justified", the last two with a note of 10-1,000 characters. "Not justified" gives every `super_admin` a Task to consider BR-10 and, from V1, opens a PRA-05 incident.
  - (d) An overdue review reminds the reviewer and every `super_admin` each working day. The same form records the review of recovery-release grants (ACC-07 BR-27); from V1 the reviews feed PRA-06.

**Visibility, export, audit, channels and accounts**

- **BR-18 Visibility.** Only M49 holders open S1 to S6. No screen shows a PINFL, a document number or a staff member's donor, requester or health data. Phone numbers appear only in S3 and S4, and search accepts only a complete number; each S3 opening and each phone search is audited.
- **BR-19 Export.** Only the `compliance_officer` exports the access list (CSV), after choosing a purpose from PRA-03 BR-25; the file holds names, roles, scopes, states, dates, grantors and approvers, never phone, PINFL or document numbers, and carries a watermark with exporter, time and purpose.
- **BR-20 Audit.** Every proposal event, grant, name confirmation, end-date change, suspension, restoration, containment, revocation, removal request, break-glass event and review, S3 opening, phone search and export is audited with actor, role and scope used, reason code, before and after values and time (PRV-03; [02 R-2]; [00 §4.7 SG-13]).
- **BR-21 Channels.** USR-03 acts only in the Admin Portal (ACC-07 BR-29); its messages carry links, never actions.
- **BR-22 Account events.** The [02 §15.2] cascades apply: suspension, ban and a deletion request block assignments; deletion, death (V1) and merge revoke them. S1 shows "Account restricted", "Account closed" or "Account merged", never a sanction reason; after a merge "Grant again" proposes the role for the surviving account.

| Parameter | Default | Who can change | Used in |
|---|---|---|---|
| `role_assignment.break_glass_hours` | 4 hours [02 §16.8], confirmed here | Access configuration release (ACC-07 BR-31) | BR-16 |
| `role_assignment.break_glass_review_working_days` | 2 working days [02 §16.8], confirmed here | Access configuration release | BR-17 |
| `role_assignment.super_admin_min_count` (proposed in ACC-07) | 2 | Access configuration release | BR-11, BR-13, BR-14 |
| `role_assignment.grant_approval_valid_days` (proposed here for [02 §16.8]) | 7 days | Access configuration release | BR-5 |
| `role_assignment.dormancy_warning_days` (proposed here for [02 §16.8]) | 14 days | ACC-08 | BR-14, BR-15 |
| `role_assignment.invitation_valid_days`; `role_assignment.end_reminder_days`; `role_assignment.dormant_days` | 7 days; 7 days; 90 days [02 §16.8] | ACC-08 (dormancy with PRA-06) | BR-6, BR-8, BR-15 |

All are seeded configuration without an in-product editor [00 §2.15 Seeded configuration].

## 7. Data

| Field | Type | Required | Validation / allowed values | Notes (PII? visible to whom?) |
|---|---|---|---|---|
| Proposal reference | Text "AG-" plus 8 digits (proposed) | System | Unique | M49 readers |
| Subject mobile number | Phone, E.164 | Yes | BR-3 (e) | Personal; S3 and S4 only |
| Subject account | Account reference | When one exists | BR-3 (f) | Personal |
| Expected surname, given name; patronymic | Text, Latin or Cyrillic | Yes; patronymic no | 1-60 characters each | Personal; name check (BR-7) |
| Position at the operator | Text | Yes for national roles | 2-100 characters | Personal |
| Role; scope | Role key; `national` or a region code (SHD-01) | Yes | BR-1 to BR-3 | — |
| End date | Date | No | Today or later | — |
| Employment declaration; reference | Boolean; text up to 50 characters | Declaration yes for national roles | BR-4 (b) | — |
| Nomination (V1) | Body (RBTC, Ministry of Health, other with text); letter number up to 30 characters; letter date not in the future; scan PDF, JPG or PNG up to 10 MB | Yes for `regional_coordinator` | BR-4 (c) | Personal |
| Justification | Text | Yes | 20-1,000 characters; BR-4 (d) | Personal |
| Proposal status; version | Enum `pending_approval`, `approved`, `rejected`, `withdrawn`, `expired`; integer | System | Section 5.4 | — |
| Maker; checker | Account with the role and scope used | System | BR-1 | Personal |
| Decision code; note | CFG-07 code; text | On rejection and system endings | Note 10-500 characters | — |
| Suspension | Reason code; note up to 500 characters; planned return date, tomorrow or later | Code yes | BR-10 | Holder sees the category only |
| Revocation | Reason code; "now" or "end of today"; note up to 500 characters | Code yes | BR-12 | — |
| Break-glass | Holder; base assignment; elevated role; justification (30-1,000); reference (up to 50); start and end date-time; ended early at, by and why; "I'm done" note (up to 500) | Yes, except reference, early end and notes | BR-16, BR-17 | Personal |
| Break-glass review | Reviewer; due date; outcome `justified`, `justified_follow_up`, `not_justified`; note (10-1,000, required unless justified); completed at | Yes | BR-17 | Personal |
| Coverage | Per check: count, status, next dormancy dates | Computed | BR-14 | M49 readers |
| Export record | Purpose; filters; row count; exporter; time | Yes | BR-19 | Audit |

All times are Asia/Tashkent. Reference data: role catalogue and incompatible pairs (ACC-07), undertaking mapping (PRA-03), regions (SHD-01), reason codes (CFG-07), holiday calendar (CFG-03).

## 8. Edge cases and error handling

| # | Scenario | Expected behaviour / business handling |
|---|---|---|
| E-1 | Two checkers approve one proposal at once | The first commit wins; the other sees "Decided by someone else" ([02 R-4]) |
| E-2 | The maker or the subject opens the proposal | No "Approve" control; a crafted request is refused (BR-1) |
| E-3 | `compliance_officer` proposed for a `platform_admin`, or another platform role for a `super_admin` | Refused as incompatible (BR-3 (c)) |
| E-4 | A second proposal for the same person, role and scope | "A proposal is waiting" (BR-3 (d)) |
| E-5 | The subject's account is suspended while the proposal waits | `system` withdraws the proposal; an approval attempt is refused with "Account restricted" (BR-5 (e)) |
| E-6 | The maker's assignment is revoked while the proposal waits | Withdrawn with `maker_lost_access`; Tasks close (BR-5 (e)) |
| E-7 | Only one usable `platform_admin` | Its proposals wait; any `super_admin` may check them; S5 shows the gap (BR-5 (d), BR-14) |
| E-8 | Only one usable `super_admin` | Top-role proposals wait; ACC-07 BR-27 alerts; only the recovery release adds a super administrator |
| E-9 | An invitation reaches the wrong person, who accepts | The name mismatch keeps it `invited`; the maker's side withdraws it (BR-7) |
| E-10 | Invitation not accepted in time | `role_assignment.expired`; "Grant again" is a new proposal |
| E-11 | A new `undertaking_platform_staff` version takes effect | Holders are `blocked` until they accept (PRA-03); S5 counts them as not usable; break-glass holders too (PRA-03 E-9) |
| E-12 | A super administrator's dormancy date approaches | Warning to them and the other super administrators; a sign-in clears it (BR-15) |
| E-13 | ACC-04 goes live while super administrators are at level 1 | S5 shows "Not ready"; ACC-07 waits before requiring level 2 (BR-14, OQ-8) |
| E-14 | Break-glass for oneself, for a `compliance_officer`, for a person without a platform role, or a second one at once | Refused (BR-16) |
| E-15 | Break-glass ends during an action | The commit is refused (ACC-07 EC-24); the review Task exists |
| E-16 | A kill switch is on during break-glass | The switch still blocks (BR-16 (f)) |
| E-17 | The base assignment is contained during break-glass | Break-glass revoked in the same commit (BR-11, BR-17 (a)) |
| E-18 | Review overdue, or no compliance officer | Daily reminders; a `super_admin` other than the grantor reviews (BR-17) |
| E-19 | A compromised `platform_admin` acts at night | A peer uses "Contain now"; super administrators are woken by Telegram and SMS (BR-11) |
| E-20 | A `super_admin` contains the only other super administrator | Not refused; the `compliance_officer` gets ACC-07 BR-27's alert and may act as checker of the restoration (BR-10); otherwise the recovery release |
| E-21 | A super administrator goes on long leave | Suspended with `on_leave`, no dormancy expiry; if usable super administrators fall below the minimum, ACC-07 BR-27 alerts and top-role grants wait, so S5 advises appointing a third before planned leave |
| E-22 | Platform staff member who holds centre roles; regional coordinator (V1) who is a `centre_admin` in the region | Allowed (ACC-07 BR-26); S4 notes "Also holds roles at CENTRE"; deciding an appeal against a decision of that centre is barred (ACC-07 BR-19 (f)) |
| E-23 | The coordinator's region is merged or renamed (V1) | SHD-01 BR-31 applies; "Re-scope" Task to the `platform_admin`s |
| E-24 | The subject's account is merged | Revoked by the cascade; "Grant again" for the surviving account (BR-22) |
| E-25 | Phone search with part of a number | "Enter the complete number" (BR-18) |
| E-26 | One of only two usable super administrators asks to be removed | Shown the minimum first; the Task still goes out; revocation is never refused (BR-13) |
| E-27 | The Admin Portal is unavailable | No access change is possible and there is no paper route, but nobody can act through any assignment either; a dismissal decided meanwhile is entered first on return, with the original time in the note |

## 9. Notifications and integrations

All messages are `personal` class and transactional, outside the contact budget [00 §5.1]; they go only to verified destinations (MS-5) and carry no PINFL, document number or health data. Telegram goes through NTF-01 as a notice with a link (BR-21); SMS, where marked, carries no names.

| Message | Trigger | Recipient | Class | T or B | Channels | Notes |
|---|---|---|---|---|---|---|
| Approval needed | Proposal `pending_approval`; each working day after | Eligible checkers | `personal` | T | Task, Telegram | Role and scope, never the subject's phone |
| Proposal decided | `approved`, `rejected`, `withdrawn`, `expired` | Maker | `personal` | T | Task, Telegram | Code and note |
| Top role granted | A `super_admin`, `platform_admin` or `compliance_officer` assignment becomes `active` | Every `super_admin`; `compliance_officer` | `personal` | T | Task, Telegram, email | Name, role, maker, checker |
| Confirm identity | Name mismatch (BR-7) | Maker; holders of the maker's role | `personal` | T | Task | Both names, no identifiers |
| Break-glass granted | BR-16 | Holder; every other `super_admin`; `compliance_officer` | `personal` | T | Task, Telegram, SMS fallback | At once; SMS: "Break-glass access granted. Open the Admin Portal." |
| End break-glass | "I'm done" (BR-17 (a)) | Granting `super_admin` | `personal` | T | Task, Telegram | With the note |
| Break-glass ended; review due | `expired` or `revoked` | Holder; granting `super_admin`; reviewer (Task) | `personal` | T | Task, Telegram | Due date |
| Review overdue; "Not justified" | BR-17 (c), (d) | Reviewer and every `super_admin` | `personal` | T | Task, Telegram, email | Daily until done |
| Containment | BR-11 | Every `super_admin`; `compliance_officer` | `personal` | T | Task, Telegram, SMS fallback | At once; the contained holder gets ACC-08's suspension notice with the category only |
| Suspension or revocation requested | A6 | BR-1 authority | `personal` | T | Task | With the compliance officer's note |
| Removal requested | BR-13 | Holders of the granting role | `personal` | T | Task | With the note |
| Coverage gap; dormancy soon | BR-14, BR-15 | Holders of the granting role; the holder for dormancy | `personal` | T | Task, Telegram | Once per gap |
| Assignment changed by a super administrator | BR-12 (d) | Administrators of the scope | `personal` | T | Portal Task | Role, person and reason label |

The holder's own transition notices and end-date reminders belong to ACC-08 [02 §10.3.1]; "No second approver available" and the below-minimum alert belong to ACC-07 BR-21 and ACC-07 BR-27.

- **Calls:** ACC-07 (grant checks, incompatible pairs, refusals, minimums), ACC-08 (invitations, transitions, timers), ACC-05 (step-up), ACC-03 (identity level), PRA-03 (undertaking mapping and standing), PRV-03 (audit and decision records), CFG-07 (reason codes), CFG-03 (calendar), SHD-01 (regions), LOC-02 (names), NTF-01 (messages); from V1 CTR-04 and PRA-05.
- **Called by:** USR-01 (its USR-03 launcher, USR-01 BR-29; the searches and opens it flags under break-glass feed the review); the "No second approver available" Tasks of CFG-02, CFG-03, CFG-05, CNT-01, CTR-01 and SHD-01; MOD-07 and ONB-04 (links from S2); from V1 PRA-06 (assignment lists, break-glass reviews) and OPS-01.

## 10. Permissions and privacy

- **Matrix.** [00 §4.6 M49]: `super_admin` and `platform_admin` full, narrowed by BR-1; `compliance_officer` read; every other role none. Reviews, requests and the export are the compliance officer's access-review rights (M58 full). `support_agent` reads assignment states only in USR-06 (M42).
- **Data.** USR-03 holds staff identities, phone numbers, positions, declarations, nominations, justifications, notes, break-glass records and reviews: personal data, never health data. It decides who may read health data, which is special data under the Personal Data Law ZRU-547 (2019) Art. 25 and covered by medical secrecy under Health Law 265-I Art. 45; this is why every widening needs two people and every break-glass a review.
- **Legal basis and operator** ([00 §5.4] LC-8):

| Data flow | Legal basis | Operator | Processors |
|---|---|---|---|
| Platform staff identities, assignments, proposals, break-glass records | The employment or service contract with the platform operator and `undertaking_platform_staff` (PRA-03); the ZRU-547 article to be named by legal in the PRV-04 register (unverified, ACC-07 OQ-8) | Platform operator (`OD-14` default: accounts) | Telegram and SMS gateways for notices (`OD-14` default) |
| Regional coordinator nominations (V1) | The nominating body's letter and `undertaking_regional` (PRA-03) | Platform operator | As above |
| Decision records made under break-glass | The duty to protect special data (ZRU-547 Art. 25; Health Law 265-I Art. 45) | Platform operator; centres for entries about their records (`OD-14`) | None |

- **Retention.** Proposals, assignment history, break-glass records, reviews and export records follow the audit retention of PRV-03 and PRV-04 and are never kept shorter than the audit entries they explain; nomination scans follow their assignment, then the same retention.
- **Audit.** BR-20.

## 11. Localization and regional notes

- The Admin Portal works in uz-Latn, uz-Cyrl, ru and en from MVP [03 §8]; role names, reason labels and statuses come from LOC-03; role keys are never translated.
- Names are stored and shown in both scripts (LOC-02); the name check ignores script, case and apostrophe variants (o', g', oʻ, gʻ) [03 §8]. S3 shows Familiya Ism Otasining ismi; messages use the given name [03 §8]. Foreign staff without a PINFL reach level 1 with a document number (ACC-03).
- Phones display as +998 90 123 45 67 and are stored in E.164 [03 §5].
- Dates DD.MM.YYYY and 24-hour times in Asia/Tashkent [03 §9]; break-glass end times show hours and minutes; working days follow the CFG-03 calendar.
- Regions use the [03 §3] names in the reader's script (V1).
- Working terms for LOC-03 and CFG-04 review: Access (Kirish huquqlari / Доступ); Platform team (Platforma jamoasi / Команда платформы); Access directory (Kirish huquqlari reyestri / Реестр доступа); Grant role (Rol berish / Назначить роль); Waiting for a second approver (Ikkinchi tasdiqlovchi kutilmoqda / Ожидает второго подтверждения); Contain now (Darhol to'xtatish / Немедленно приостановить); I'm done (Ish tugadi / Работа завершена); Break-glass access (favqulodda kirish / экстренный доступ) [00 §2.13].

## 12. Analytics and success metrics

Events: `grant_proposed` (role), `grant_decided` (outcome, hours to decision), `grant_expired`, `assignment_suspended` (reason), `assignment_contained`, `assignment_revoked` (reason), `break_glass_granted` (elevated role), `break_glass_ended` (expired, ended early, after "I'm done"), `break_glass_reviewed` (outcome, working days late), `coverage_warning` (check, hours open), `dormancy_expiry` (role), `access_export`.

KPIs: the targets of section 2; break-glass grants per month and the share ended early; coverage gaps open longer than one working day; platform assignments expired through dormancy (zero for `super_admin`); the share of proposals rejected, where a rising share signals unclear grant criteria.

## 13. Acceptance criteria

```
AC-1 (BR-1, BR-6) Given platform_admin A proposes support_agent for a number with no account, when platform_admin B approves with step-up, then an ACC-08 invitation is sent and the assignment is role_assignment.invited.
AC-2 (BR-1, E-2) Given A's proposal, when A or its subject tries to approve it, then no control is shown and a crafted request is refused.
AC-3 (BR-1, A1) Given super_admin S1 proposes platform_admin, when platform_admin B tries to approve, then it is refused; when super_admin S2 approves, then the grant is created and every super_admin and the compliance_officer are told on activation.
AC-4 (BR-1) Given a platform_admin opening S4, then super_admin, platform_admin and compliance_officer are not offered and a crafted proposal for them is refused.
AC-5 (BR-2, V1) Given a regional_coordinator proposal naming two regions, then it is refused; naming one region, it is accepted.
AC-6 (BR-3 (a)) Given the MVP release, then platform_analyst and regional_coordinator are not offered.
AC-7 (BR-3 (b)) Given a role with no undertaking version in force, then its proposal is refused with "No undertaking in force for this role".
AC-8 (BR-3 (c), E-3) Given a person holding platform_admin, when a super_admin proposes compliance_officer for them, then it is refused as incompatible.
AC-9 (BR-3 (d), E-4) Given a pending proposal for a person, role and scope, when another is submitted, then it is refused with "A proposal is waiting".
AC-10 (BR-3 (e), (f)) Given a landline number, the maker's own number or an account in identity_level.under_review, then the proposal is refused with the reason.
AC-11 (BR-4) Given a justification containing a 14-digit number, or a national-role proposal without the employment declaration, then submission is refused.
AC-12 (BR-5 (b)) Given a proposal edited after the checker opened it, when the checker approves the earlier version, then the approval is refused and the current version is shown.
AC-13 (BR-5 (c), E-1) Given two checkers approving at the same moment, then one approval is recorded and the other sees "Decided by someone else".
AC-14 (BR-5 (d), E-7) Given one usable platform_admin, when it submits a proposal, then "No second approver available" shows, every super_admin gets a Task and a super_admin may approve.
AC-15 (BR-5 (e), E-6) Given a pending proposal whose maker is revoked, then it becomes withdrawn with maker_lost_access and the checkers' Tasks close.
AC-16 (BR-5 (e)) Given a proposal undecided for role_assignment.grant_approval_valid_days, then it becomes expired and the maker is told.
AC-17 (BR-6) Given a support_agent with current standing on undertaking_platform_staff, when platform_moderator is approved, then it starts role_assignment.active; with standing not current, role_assignment.blocked.
AC-18 (BR-7, E-9) Given an invitee whose declared name differs from the expected name beyond script, case and apostrophes, then the assignment stays invited and the maker gets "Confirm identity".
AC-19 (BR-8) Given an end date of 31.10.2026, then the assignment works at 23:59 Asia/Tashkent that day and is refused from 00:00 on 01.11.2026; moving the date later creates a proposal.
AC-20 (BR-9) Given a change from support_agent to platform_moderator, when the new assignment becomes active, then the old one is revoked with role_changed.
AC-21 (BR-10) Given a platform_moderator suspended with on_leave, then sessions end at once without step-up and the holder sees only the category; restoration asks for step-up.
AC-22 (BR-10, E-20) Given a platform_admin suspended with access_anomaly_investigation, when a super_admin restores it, then it stays suspended until another super_admin or the compliance_officer approves.
AC-23 (BR-11, E-19) Given platform_admin A contains platform_admin B, then B's national assignments are suspended at once, every super_admin and the compliance_officer are told, and A cannot restore them.
AC-24 (BR-11) Given a platform_admin, when they try to contain a super_admin or the compliance_officer, then it is refused; containing a support_agent succeeds and only a super_admin can restore it.
AC-25 (BR-12 (b), (c)) Given "End at the end of today", then the preview lists returning work items by kind and count and the assignment ends at 23:59.
AC-26 (BR-12 (d)) Given a super_admin revoking a centre_registrar assignment, then it ends and the centre's centre_admins are told.
AC-27 (BR-13, E-26) Given one of two usable super administrators asking to be removed, then they see the minimum warning and the other gets the Task.
AC-28 (BR-14, BR-15, E-12) Given usable super administrators at the minimum and one dormancy expiry within role_assignment.dormancy_warning_days, then S5 warns, a Coverage gap Task opens and the holder is told.
AC-29 (BR-14) Given no usable platform_moderator, then S5 shows a gap; when one becomes usable, the Task closes itself.
AC-30 (BR-15) Given a suspended assignment with no sign-in for role_assignment.dormant_days, then it does not expire.
AC-31 (BR-16, E-14) Given a super_admin, when they grant break-glass to themselves, to a compliance_officer, to an account without a platform role, or a second one to the same person, then each is refused.
AC-32 (BR-16 (e)) Given break-glass platform_admin granted at 01:40, then it is active at once, expires at 01:40 plus role_assignment.break_glass_hours, and no control extends it.
AC-33 (BR-16 (f), E-16) Given break-glass platform_admin with the pledging kill switch on, then actions the switch covers stay refused, no medical row is available, and opening S1 to S6 is refused.
AC-34 (BR-17 (a)) Given the holder sends "I'm done", then the granting super_admin gets "End break-glass" and the assignment stays active until a super_admin ends it or it expires.
AC-35 (BR-17 (a), E-17) Given the holder's base assignment is contained, then the break-glass is revoked in the same commit.
AC-36 (BR-17 (b)-(d), E-18) Given break-glass ending on a Friday, then the review is due role_assignment.break_glass_review_working_days working days later by the CFG-03 calendar; overdue reviews remind the reviewer and every super_admin daily; "Not justified" gives every super_admin a Task.
AC-37 (BR-18, E-25) Given a phone search with seven digits, then it is refused; with a complete number, the result opens and the search is audited.
AC-38 (BR-19) Given a platform_admin, then no export control exists; given the compliance_officer exporting without a purpose, then it is refused; with one, the file has no phone, PINFL or document numbers and is watermarked.
AC-39 (BR-20) Given any action listed in BR-20, then an audit entry records actor, role and scope used, reason code, before and after values and time.
AC-40 (BR-21) Given a holder of a platform role in a Telegram bot, then no USR-03 action is offered and USR-03 messages carry links only.
AC-41 (BR-22, E-24) Given an account merged under USR-02, then its platform assignments are revoked, S1 shows "Account merged", and "Grant again" opens a proposal for the surviving account.
AC-42 (BR-5 (e), E-5) Given a pending proposal whose subject's account becomes account.suspended, then system withdraws it, the maker is told, and an approval attempt shows "Account restricted".
AC-43 (BR-5 (d), E-8) Given exactly one usable super_admin, when they propose platform_admin, then the proposal waits with "No second approver available" and no USR-03 action can add a super administrator.
AC-44 (E-10) Given an invitation not accepted within role_assignment.invitation_valid_days, then the assignment is role_assignment.expired and "Grant again" opens a new proposal that needs a checker.
AC-45 (E-11) Given a new undertaking_platform_staff version in effect, then holders who have not accepted it are role_assignment.blocked and S5 counts them as not usable until they accept.
AC-46 (BR-14, E-13) Given ACC-04 live, role_assignment.super_admin_min_count of 2 and one super administrator at level 2, then S5 shows "Not ready".
AC-47 (E-15) Given a break-glass assignment that expires while its holder has a change open, when they save, then the commit is refused and the review Task exists.
AC-48 (E-21) Given two usable super administrators, when one is suspended with on_leave, then ACC-07's below-minimum alert fires, top-role proposals wait, and the suspended assignment does not expire through dormancy.
AC-49 (E-22) Given a subject who also holds centre_registrar at centre X, when S4 is opened for them, then "Also holds roles at X" is shown and the grant may proceed.
AC-50 (BR-2, E-23, V1) Given a regional_coordinator whose region is merged into another unit, then the assignment keeps its scope and the platform_admins get a "Re-scope" Task.
AC-51 (E-27) Given the Admin Portal is unavailable, then no grant, change or break-glass can be made; a revocation entered on return records the original decision time in its note.
```

## 14. Open questions

Positions on items addressed to USR-03:

| # | Item | USR-03 position |
|---|---|---|
| P-1 | [00 §6.2] PR-3: `super_admin` created by two super administrators | Confirmed and extended to `platform_admin` and `compliance_officer` (BR-1) |
| P-2 | [00 §6.2] PR-8: note M49 | Confirmed with the wording of OQ-1 |
| P-3 | [02 §17 OI-12]: break-glass timers | `role_assignment.break_glass_hours` and `role_assignment.break_glass_review_working_days` confirmed at their [02 §16.8] defaults |

| # | Question | Recommended default | Owner |
|---|---|---|---|
| OQ-1 | New wording of note M49 | "`super_admin` grants `super_admin`, `platform_admin` and `compliance_officer` with a second `super_admin`, and break-glass; `platform_admin` grants `platform_moderator`, `support_agent`, `platform_analyst` and `regional_coordinator` with a second `platform_admin` or a `super_admin`, plus the grants of ONB-01, ONB-04 and HOS-02; `compliance_officer` reads and reviews under M58; break-glass never carries this row" (the last clause narrows ACC-07 BR-28) | Lead product manager with the ACC-07 owner |
| OQ-2 | Add `role_assignment.grant_approval_valid_days` and `role_assignment.dormancy_warning_days` to [02 §16.8], keeping dormancy for super administrators rather than exempting them | Adopt at 7 and 14 days | Lead product manager; ACC-08 |
| OQ-3 | May a break-glass holder end their own access? | No at MVP: "I'm done" asks a super administrator; revisit as a narrow exception to ACC-07 BR-19 (d) | ACC-07 owner |
| OQ-4 | Is the grant proposal a [02] machine or a four-eyes item? | A four-eyes item with the statuses of section 5.4; a machine only if other features must read it | Lead product manager |
| OQ-5 | CFG-07 codes | Add to `account_access`: `holder_left_operator`, `break_glass_ended`, `nomination_withdrawn` (V1); use the `config_change_decision` codes for proposal rejections and withdrawals, adding `maker_lost_access` and `approval_period_passed` | CFG-07 owner |
| OQ-6 | Peer containment by `platform_admin`, and a checker for restoration after an anomaly suspension | Yes to both (BR-10, BR-11) | Product with the `compliance_officer` |
| OQ-7 | Who nominates regional coordinators ([00 §6.1] UV-10; ACC-07 OQ-9)? | The RBTC by letter; a Ministry of Health letter is also accepted | RBTC with the Ministry of Health, settled in CTR-04 |
| OQ-8 | When to require level 2 for `super_admin` once ACC-04 is live | Only after S5 shows at least `role_assignment.super_admin_min_count` super administrators at level 2 | ACC-07 owner |
| OQ-9 | Break-glass only for existing platform staff? | Yes (BR-16 (b)) | Product with the `compliance_officer` |
| OQ-10 | Evidence of employment for platform roles | Declaration plus optional reference at MVP, no document upload | Legal with the platform operator |

Rows this PRD depends on ([00 §5.5] RF-5):

| Row | Behaviour that depends on it | Default assumed | Owner | How the PRD stays changeable |
|---|---|---|---|---|
| `OD-06` | Coverage of the after-hours chain (BR-14) | On-call centre moderator, then regional coordinator, then a platform moderator with the centre notified | RBTC with each centre | Coverage checks per role; MOD-07 timers |
| `OD-14` | Operator of staff and decision data (section 10) | Platform operates accounts, requests, pledges, recognition; centres operate medical records, deferrals, results; Telegram, SMS gateways, maps and OneID/MyID are processors | Legal | PRV-04 register |
| [00 §6.1] UV-10 | Nominating body of regional coordinators (BR-4 (c)) | The RBTC (ACC-07 OQ-9) | RBTC with the Ministry of Health | The body is a field |
| [02 §17 OI-12] | Break-glass and dormancy timers | [02 §16.8] | ACC-08, PRA-06, USR-03 | Parameters |
