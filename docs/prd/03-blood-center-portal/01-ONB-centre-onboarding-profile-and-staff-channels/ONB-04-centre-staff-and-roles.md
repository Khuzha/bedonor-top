# ONB-04 — Centre staff and roles

| Field | Value |
|---|---|
| Feature ID | ONB-04 |
| Portal | Blood Center Portal |
| Area | Centre Onboarding, Profile and Staff Channels (ONB) |
| Priority | MVP |
| Status | Draft |
| Depends on | ACC-08, ONB-01 |
| Related | ONB-06, MOD-01 and OUT-01 depend on this feature; ACC-01, ACC-02, ACC-03, ACC-05, ACC-06, ACC-07, PRA-03, CTR-02, CTR-05, ONB-03, MOD-07, RPT-05, DNR-04, SHD-05, DNR-09, LCY-01, LOC-02, LOC-03, SAF-03, SAF-05, CFG-03, CFG-05, CFG-07, NTF-01, NTF-03, OPS-02, PRV-03, USR-02, USR-04, USR-06; from V1 PRA-06, CTR-03, CTR-04, DRV-07, DNR-05, DEF-03 |

## 1. Summary

ONB-04 is the Blood Center Portal screen where a centre administrator builds and keeps the centre's team on Bedonor. The administrator invites people by mobile number and gives each the centre roles of [00 §4.3], scoped to the whole centre or to some of its sites. The same screen covers end dates, changes of role, suspension and ending of access, the designations whose setter is the grantor (second approver, outreach approver and a proposed medical lead [00 §4.4]) and membership of the on-call rota that MOD-07 schedules. A per-site coverage view shows whether the desk, screening decisions and four-eyes corrections are staffed, and shift notes carry operational handover messages between the staff of one site. ONB-04 serves [00 P8] (delegating without losing oversight) and [00 P6, P7] (one account for several duties). It feeds ONB-01's checklist item CL-8, ONB-03's site activation warnings, the staff bot (ONB-06), the moderation inbox (MOD-01) and the outreach composer (OUT-01). The lifecycle of each assignment belongs to ACC-08 [02 §10.3] and every access decision to ACC-07; ONB-04 adds the centre's rules around them. Reference platforms do similar things: DonorUA built separate cabinets for administrators, regional coordinators, blood centres and doctors; the NHSBT donation record takes a separate staff signature for registration, screening, venepuncture and reconciliation; WellSky Blood Centers assigns staff to drives; Vitalant opens its Coordinator Portal only after a confidentiality agreement; Russia's АИСТ splits registry, physician, laboratory, collection and storage modules.

## 2. Goals and non-goals

- **Goals:**
  - Every site in `site.active` whose capabilities include recording donations has at least one usable `centre_registrar` and one usable `centre_physician` on 100% of its open days, unless CL-8 was waived (ONB-01 BR-11).
  - Median time from invitation to `role_assignment.active` of 2 days or less; at least 85% of invitations accepted within `role_assignment.invitation_valid_days`.
  - Zero assignments activated after a name mismatch without an administrator's confirmation (BR-6).
  - Zero actions committed through an assignment after its suspension or revocation (monthly audit check, shared with ACC-07).
  - No onboarding or active centre without a usable whole-centre `centre_admin` for more than 2 working days once it has had one (BR-12, BR-13).
  - Every new `centre_admin` announced to the centre's other administrators and its authorised signatory at activation (BR-12 (c)).
  - Within 30 days of go-live, at least 90% of recording sites covered by two or more second approvers (BR-17).
  - Zero shift notes stored with a PINFL, document or payment-card number (BR-19).
- **Non-goals** (owner in brackets): invitation delivery, acceptance, undertakings, the per-role onboarding checklist, assignment timers and the `role_assignment` machine (ACC-08, ACC-05, PRA-03); the access decision, the matrix and refusal wording (ACC-07); platform roles and break-glass (USR-03); the on-call schedule, moderation hours and escalation (MOD-07); the physician-in-charge designation (RPT-05); the authorised signatory and the agreements (ONB-01 BR-17, PRA-03); quarterly recertification and anomaly alerts (PRA-06, V1); hospital department users (HOS-02, V1); event volunteers and partner recorders (DRV-08, DRV-07, V1); organisation leads (ACC-09, V1); acting on a centre's behalf (CTR-03, V1); staff work schedules other than the on-call rota; bulk upload of staff lists; notes about a donor (DNR-09).

## 3. Users and roles

| Actor | Who | Does in ONB-04 |
|---|---|---|
| `centre_admin` | Director or deputy [00 P8]; a site-limited administrator such as the head of a hospital blood department (A3) | Invites, confirms identities (BR-6), grants, edits scope, end dates and roles, sets BR-15 designations and BR-16 rota membership, suspends, restores, revokes; full staff view and coverage; deletes shift notes [00 §4.6 M38] |
| Other centre roles | `centre_registrar`, `centre_nurse`, `centre_physician`, `centre_lab`, `centre_inventory`, `centre_moderator`, `centre_coordinator` [00 P6, P7] | Reduced staff view and coverage (M38 read); write and read shift notes for sites in scope; ask to be removed |
| Invited person | Holder of an invited number | Accepts or declines through ACC-08; passes the name check (BR-6) |
| `platform_admin` [00 P9] | Platform operator | Identity confirmation for first and recovery administrators (BR-6 (c)), protective suspension and restoration when the centre has no other administrator (BR-10 (d), (e)), last-administrator revocation (BR-12), recovery invitation (BR-13), designations of a sole administrator (BR-15 (c)), revocation in a suspended centre (BR-21 (d)); never at a centre where it holds a centre role (BR-1 (d)); full view in the Admin Portal |
| `super_admin` | Platform operator | Suspends or revokes any assignment ([02 §10.3.1]); reads |
| `compliance_officer` | Platform operator | Reviews recovery invitations; asks for suspensions |
| `support_agent` [00 P10] | Platform operator | Reads staff states in the support console to answer access tickets (M38 read, USR-06) |
| `regional_coordinator` (V1) | One region | Reduced view and coverage of the region's centres (CTR-04) |
| `system` | Rules and timers | Coverage, cascades, Tasks, scope edits on site closure |

`centre_nurse`, `centre_lab`, `centre_inventory` and `centre_coordinator` have no persona; this PRD works from their definitions in [00 §4.3] [00 §3.1].

## 4. User stories

1. As a station director [00 P8], I want to invite my registrars, nurses and physicians by phone and limit each to the sites where they work, so that nobody sees more donors than their job needs.
2. As a registrar who also moderates requests [00 P6], I want both roles on my one account, so that I never switch accounts at the desk.
3. As a physician [00 P7] who also covers a district collection point, I want my access to cover both sites, so that I can screen donors wherever I am on duty.
4. As a centre administrator, I want to see per site whether the desk, screening decisions and corrections after the close-out are covered, so that I fix gaps before donors arrive.
5. As a centre administrator, I want a stranger who received an invitation meant for my nurse to be stopped, so that a typo in a phone number never opens donor records.
6. As a centre administrator, I want to end a dismissed employee's access at once, so that their personal phone stops receiving staff messages.
7. As a nurse going on maternity leave, I want my access paused rather than expired, so that I come back without a new invitation.
8. As a morning-shift registrar, I want to leave the afternoon shift a note that the haemoglobin analyser at desk 2 is broken, so that donors do not wait in vain.
9. As a platform administrator [00 P9], I want a strict route to give a centre a new administrator when the only one has gone, so that nobody takes over a station by phoning support.
10. Unhappy: as a centre moderator taken off the on-call rota, I want to be told and my future night slots handed back, so that urgent requests never reach someone off duty.
11. Unhappy: as a staff member leaving the centre, I want to ask to be removed, so that I stop receiving staff messages without waiting for dormancy.
12. As a station director, I want to be told the moment another administrator is added at my centre, so that a hijacked account cannot quietly give itself accomplices.
13. As a nurse back from a year of maternity leave, I want my restored access to work at once, so that the months away do not count as dormancy.
14. Unhappy: as a station director whose deputy turned against the centre and suspended everyone, I want the platform to stop the deputy and restore my colleagues on proof from the facility, so that the station is not locked out.

## 5. How it works

### 5.1 Entry points

- "Staff and roles" (Xodimlar va rollar / Сотрудники и роли) in the Blood Center Portal menu, in the working context of one centre (ACC-07 BR-12): S1.
- ONB-01's checklist item CL-8 and ONB-03's activation warnings link to S4 for the site.
- Tasks "Confirm identity" (BR-6), "Coverage gap" (BR-17), "Removal requested" (BR-14), "Restore access?" (BR-10), "End date passed" (BR-8), "Change of role not completed" (BR-9) and "No medical lead" (BR-15) open S7, S4 or S3.
- "Shift notes" (Smena eslatmalari / Заметки смены) on the portal home and the site's day view: S5.
- Admin Portal "Centres › CENTRE › Staff" for platform roles: S8.
- The invitation link sent by ACC-08, for the invited person.

### 5.2 Main flow

Inviting a registrar:

1. A `centre_admin` opens S1 and taps "Invite staff".
2. In S2 they enter the mobile number, the expected surname and given name, optionally the patronymic and position, and the invitation language; pick one or more roles; pick "Whole centre" or sites for each; optionally set an end date, the designations and rota membership the roles allow; and tick the professional declaration for a medical role (BR-3 (d)).
3. S2 shows the coverage warnings the grant changes (BR-18 (c)).
4. "Send invitation" asks for step-up confirmation; the BR-5 checks run at commit; one `role_assignment.invited` is created per role [02 §10.3.1]; ACC-08 sends one invitation listing every role.
5. The invited person opens the link with the invited number, signs in or registers (ACC-01) and reaches `identity_level.level_1` (ACC-03).
6. The name check runs (BR-6). On a match the person continues; on a mismatch a `centre_admin` (a `platform_admin` for a first or recovery administrator) confirms in S7 or withdraws the invitation.
7. The person enrols the second factor (ACC-05) and accepts each role's undertaking (PRA-03); ACC-08 runs `role_assignment: invited → active` per role and tells the person and the inviter.
8. S1 and S4 update, CL-8 recomputes (BR-17), the staff bot starts serving the person once their Telegram chat is linked (ONB-06) and, when the role is `centre_admin`, the other administrators are told (BR-12 (c)).

### 5.3 Alternative flows

- **A1 Adding a role to a current staff member** (BR-7): "Add role" in S3; no invitation; the assignment starts in `role_assignment.active` or `role_assignment.blocked`.
- **A2 Change of role** (BR-9): for example a nurse who qualifies as an examining physician.
- **A3 Hospital blood department.** The station's `centre_admin` invites the department head as a `centre_admin` limited to the department site; the head then invites department staff within that site (BR-1 (b)). Which agreement covers hospital employees is Q-12.
- **A4 Leaving** (BR-14, BR-11): the holder asks to be removed and an administrator revokes with `holder_left_centre`, now or at the end of the day.
- **A5 Long leave** (BR-10): suspension with the proposed `on_leave` reason and a planned return date, then restoration.
- **A6 Site closure** (ONB-03 BR-13 (c); BR-21 (f)): the scheduling commit decides "Move to SITE" or "End" for staff scoped only to the closing site; ONB-04 applies it when `site: → closed` runs.
- **A7 No administrator** (BR-12, BR-13): a `platform_admin` invites a replacement under the recovery route.
- **A8 Before go-live.** In `centre.onboarding` everything in ONB-04 works; staff prepare only what the checklist needs (ONB-01 BR-15; ACC-07 BR-17).
- **A9 Centre withdrawn, suspended or closed** (BR-21 (d), (e), (h)).
- **A10 From V1.** PRA-06 runs quarterly recertification on S1; CTR-03 lets a `platform_admin` act on a centre's behalf in S1 to S5 under audit; CTR-04 gives the region's `regional_coordinator` the reduced view; DRV-07 BR-3 partner recorders receive an event-scoped `centre_nurse` from S2, with scope "one event" and an end date at the last session end, while its CFG-06 flag is on; their declaration names the partner organisation instead of the centre.
- **A11 Administrator misuse** (BR-10 (d), (e), BR-12 (c)). Colleagues and the signatory learn of every new administrator; when an administrator abuses access, the facility's head or authorised signatory asks support with the BR-13 (a) evidence, and a `platform_admin` suspends that administrator and restores the colleagues.

### 5.4 States and transitions

ONB-04 uses the `role_assignment` machine of ACC-08 [02 §10.3] without new states or transitions [00 §5.5] RF-3. Reason codes for people's decisions come from the CFG-07 family `account_access`; cascade transitions carry the CFG-07 `shared_system` codes `account_cascade`, `account_closed`, `duplicate_merged` or `centre_unavailable` ([02 §15.1] CS-7). A shift note (BR-19) has no machine: it shows from its first to its last day and is then deleted.

| State | ONB-04 meaning | Allowed transitions | Who or what triggers | ONB-04 behaviour |
|---|---|---|---|---|
| `role_assignment.invited` | Invitation sent, not yet accepted | → `active` (acceptance, after BR-6); → `expired` after `role_assignment.invitation_valid_days`; → `cancelled` with `invitation_withdrawn` or `invitation_declined` | Invited person, `centre_admin`, `platform_admin` (BR-6 (c), BR-13), `system` | "Invited, expires DATE", delivery and name-check status; Resend, Edit, Withdraw (BR-5) |
| `role_assignment.active` | In force | → `blocked`; → `suspended` (BR-10); → `expired` (end date, or `role_assignment.dormant_days` counted as BR-8 (e) sets out); → `revoked` (BR-11) | `system`, `centre_admin`, `platform_admin`, `super_admin` | Counted in coverage while usable; scope, end date, designations and rota editable |
| `role_assignment.blocked` | A precondition is missing (undertaking version, second factor, account restriction, from V1 recertification); also the start state of a direct grant | → `active` (precondition restored); → `suspended`, `expired`, `revoked` | `system`, holder, `centre_admin`, `platform_admin` | Shows which precondition, never a sanction reason; not counted; Suspend, Revoke |
| `role_assignment.suspended` | Paused by a person or by the centre cascade | → `active` or `blocked` (restoration, BR-10 (d)); → `revoked` | The suspending authority; `system` for the cascade | Reason category, suspended by, planned return date; no dormancy expiry; a passing end date changes nothing (BR-8 (d)) |
| `role_assignment.expired` | Ended by time | None (terminal) | `system` | History; "Grant again" |
| `role_assignment.revoked` | Taken back | None (terminal) | `centre_admin`, `platform_admin`, `super_admin`, `system` (cascades) | History with the reason label |
| `role_assignment.cancelled` | Invitation never accepted | None (terminal) | `centre_admin`, `platform_admin`, invited person; in a centre withdrawal or closure, recorded as by the person whose commit caused it (BR-21 (e), (h)) | History |

Also read: `centre` states [02 §9.1] (BR-21); `site` states [02 §9.2.1] (BR-4, BR-21); `account` states [02 §10.1], `phone_verification` [02 §10.2] and `identity_level.under_review` [02 §8.4] (BR-17, BR-22).

### 5.5 Screens and key UI elements

- **S1 Staff and roles.** Search by name in either script (LOC-02), and by phone in the full view; filters for role, site, state, designation and rota membership. One row per person: name, position, role chips with state and sites, designation and rota chips. The full view adds end dates, last activity here, second factor, staff bot link, undertaking versions, ACC-08 onboarding checklist progress and dormancy date. Banners: coverage gaps, identity confirmations waiting, removal requests. Actions: "Invite staff", "Coverage", "Shift notes"; on the holder's own row "Ask to be removed". Empty: "No staff yet. Invite your desk registrar and physician first." Error: "The list could not be loaded; nothing has changed."
- **S2 Invite staff / Add role.** Number, expected name, position, invitation language (uz-Latn by default; uz-Cyrl, ru or en). Role picker grouped as Desk and screening; Laboratory and stock; Requests and outreach; Administration. Each role shows its [00 §4.3] definition and "What can this role do?" (ACC-07 S4); unavailable roles are disabled with the reason (BR-3). Scope chooser (BR-4 (c)), end date, designations, rota membership, declarations and the BR-18 warnings with "I understand". "Send invitation" or "Add role" asks for step-up. Errors: "Not sent, try again" [00 §5.3 DP-1], "You can invite more people tomorrow", field messages.
- **S3 Person.** Name, position and, in the full view, phone and identity level. Per assignment: role, scope, state with its cause, end date, designations, undertaking version, granted by and when. Actions: Edit scope, Set end date, Change role, Designations, Suspend, Restore, Revoke, Remove from centre, Resend, Withdraw. History of grants, edits and state changes with actor and reason label.
- **S4 Site coverage.** One column per site in `site.draft` (labelled "Open at go-live" where marked), `site.active` or `site.temporarily_closed`; rows for the BR-17 checks with the number of distinct people and a status (covered, warning, gap); CL-8 status; centre-level rows; last computed time.
- **S5 Shift notes.** Notes per site and day with author, time, period and read count; "Add note" with "Notify staff" (now or at the start of the day, BR-19 (b)), "Mark as read", "Edit", "Delete"; the BR-19 refusal and tick messages. Empty: "No notes for today."
- **S6 End or pause access.** Suspend (reason, note, planned return date), Revoke (reason, note, "End now" or, for an active or blocked assignment, "End at the end of today") or Remove from centre; the BR-11 (b) preview; "Confirm".
- **S7 Confirm identity.** Expected and declared names in both scripts, identity level, position, roles, scope and invitation date; "This is our staff member" (step-up) or "Withdraw invitation". Opened by the Task's recipient: a `centre_admin`, or a `platform_admin` in S8 for a first or recovery administrator (BR-6 (c)).
- **S8 Admin Portal staff view.** S1 to S4 read-only, plus "Invite a recovery administrator" (BR-13), "Revoke last administrator" (BR-12), "Suspend" (BR-10 (e)), "Restore" (BR-10 (d)), "Confirm identity" (BR-6 (c)) and "Set designation" (BR-15 (c)).

## 6. Business rules

In this PRD a **usable** assignment has ACC-07's meaning: `role_assignment.active`, the role's current undertaking accepted, the second factor enrolled, the identity level met and the account in `account.active` without an identity review (ACC-07 BR-6, BR-13, BR-14). For counting only (BR-12, BR-17), an account in a temporary `account.locked` lockout [02 §10.1] still counts as usable, so that a short lockout raises no gap. An assignment **covers a site** when it is whole-centre for the site's centre or its site list names the site. An administrator **may act on** an assignment when BR-1 (a) and (b) allow it.

**BR-1 Who manages staff.**
- (a) A `centre_admin` with a usable assignment, working in the centre's context (ACC-07 BR-12), invites, grants, edits, suspends, restores and revokes the centre's assignments and sets the BR-15 designations and the BR-16 rota membership [00 §4.6 M38].
- (b) A site-limited `centre_admin` acts only on assignments whose sites all lie inside its own list. It never grants or edits a whole-centre assignment, never acts on another site and never grants `centre_admin` beyond its own list (ACC-07 BR-25).
- (c) Nobody grants, edits, suspends, restores or revokes their own assignments or designations (ACC-07 BR-19 (d)); BR-14 is the holder's route.
- (d) At MVP a `platform_admin` acts in ONB-04 only under BR-6 (c), BR-10 (d) and (e), BR-12, BR-13, BR-15 (c) and BR-21 (d) ([00 §4.6 M49]; [02 §10.3]); from V1 also on a centre's behalf under CTR-03. A `super_admin` may suspend and revoke any assignment [02 §10.3.1]. A platform role never takes these actions at a centre where it also holds a centre role: "Someone else must do this" (extending ACC-07 BR-19, proposed, Q-8).
- (e) Other centre roles read the reduced view (BR-20) and work shift notes (BR-19).

**BR-2 One person per account.** An invitation names one person by mobile number and expected name. ONB-04 creates no generic or shared staff account (for example "Registratura"), because the audit and the per-action safeguards identify the person [00 §2.13 Account] [00 §4.7 SG-2, SG-13].

**BR-3 Roles offered.**
- (a) At MVP S2 offers `centre_registrar`, `centre_nurse` (confirmed by ACC-07 BR-5), `centre_physician`, `centre_lab`, `centre_inventory`, `centre_moderator`, `centre_coordinator` and `centre_admin` [00 §4.3].
- (b) Not offered: roles of later releases and partner, hospital, regional and platform roles (ACC-07 BR-4, BR-25). A role to which the capability policy leaves no capability at this centre is disabled with "No capabilities at this facility type" (ACC-07 BR-16; CTR-05), for example `centre_moderator` at a private plasma centre under the `OD-04` default.
- (c) `centre_lab` shows "Most laboratory functions arrive with V1" (ACC-07 BR-4). At a centre whose stance is engagement layer (`OD-13` default, ONB-01 BR-10 (c)), `centre_lab` and `centre_inventory` show "Your centre keeps laboratory and stock work in its own system; grant only for the Bedonor tasks of this role".
- (d) Granting `centre_physician` requires the administrator to tick "NAME is a physician of this centre authorised to examine donors" (Ministry of Health Regulation 2556 (registered 15.01.2014, amended 2016 and 2022) Art. 21); granting `centre_nurse` requires "NAME is a nurse or other medical worker of this centre". The declaration is stored with the grant. Bedonor does not check medical licences at MVP (Q-10).
- (e) A role whose undertaking has no version in force is disabled with "No undertaking in force for this role", and an invitation or grant sent for it is refused (PRA-03 BR-3).

**BR-4 Scope.**
- (a) Every assignment names the centre and either "Whole centre" (every current and future site) or a list of one or more of its sites in `site.draft`, `site.active` or `site.temporarily_closed` [02 §9.2.1]; from V1 a `centre_nurse` may instead be scoped to one event (A10; ACC-07 BR-7). Closed and archived sites are never offered. A person holds at most one assignment per role at a centre; covering more or fewer sites is a scope edit (BR-8).
- (b) Site-level capabilities check the list and centre-level ones the centre (ACC-07 BR-7, BR-8). A site-limited assignment covers a new site only once the site is added to it (ONB-03 BR-3).
- (c) At a centre with no site yet only "Whole centre" is offered, and at a centre with one site it is preselected; at a centre with several sites nothing is preselected and the administrator must choose, which narrows ACC-07 BR-7's "all sites by default" for this screen (Q-13).

**BR-5 Invitation.**
- (a) Fields are those of section 7: mobile number, expected surname and given name (patronymic optional), optional position, the invitation language, one or more roles, scope per role (the same for all by default), optional end date, and the designations and rota membership the roles allow.
- (b) The number follows ACC-01 (E.164, mobile; landline area codes refused [03 §5]).
- (c) Refused at commit, naming the reason, when:
  - the number or account is the administrator's own (BR-1 (c));
  - the person already holds that role at the centre in `role_assignment.invited`, `active`, `blocked` or `suspended` ("An invitation is pending" or "Already on your staff", with a link to S3);
  - the scope is outside the administrator's (BR-1 (b)) or the role is excluded by BR-3 (b);
  - the centre is not in `centre.onboarding` or `centre.active` (BR-21);
  - a declaration of BR-3 (d) is missing, or the role has no undertaking in force (BR-3 (e));
  - the number answered "This is not me" to an earlier invitation of this centre and the BR-5 (g) confirmation is missing;
  - `role_assignment.invitations_per_centre_per_day_max_count` (proposed) invitations were already created at the centre that calendar day (Asia/Tashkent); one S2 commit is one invitation whatever the number of roles, and BR-7 grants do not count.
- (d) "Send invitation" asks for step-up confirmation [00 §2.13 Step-up confirmation]. One commit creates one `role_assignment.invited` per role [02 §10.3.1]; ACC-08 sends one invitation listing every role, valid for `role_assignment.invitation_valid_days` [02 §16.8] and usable only by the invited number.
- (e) The invitation, in the language chosen in S2, names the centre's short name, the roles, "all sites" or the site names, the inviter's given name and position, and the expiry. It never names the invited person, since the number is not yet verified as theirs, and carries no free text [00 §5.1 MS-7]. It goes to the invited number as [00 §5.1] MS-5 allows one-time codes and guest claim links to go to a number being verified (proposed extension of MS-5, Q-5).
- (f) Before acceptance an administrator may:
  - resend, up to `role_assignment.invitation_resends_per_day_max_count` (proposed) times per invitation per calendar day, without restarting the validity;
  - edit scope, end date, expected name (not while the name check waits, BR-6 (d)), designations and rota membership; the person sees the current terms when accepting. The number and the roles are never edited: a further role is a new invitation, and a corrected number needs withdrawal and a new invitation;
  - withdraw: `role_assignment: invited → cancelled` with `invitation_withdrawn`.
- (g) A decline or a "This is not me" answer (ACC-08) runs `role_assignment: invited → cancelled` with `invitation_declined` and shows as "Declined" or "Declined: wrong number". Inviting the same number again is a new invitation that counts toward the daily limit; after "This is not me" it also needs the tick "I have checked this number with the person" and step-up, and SAF-03 is told, so that a stranger's number is not pestered.

**BR-6 Name check at acceptance.**
- (a) Acceptance is ACC-08's: sign in or register with the invited number, reach `identity_level.level_1` (ACC-03), enrol the second factor (ACC-05) and accept each role's current undertaking (PRA-03).
- (b) Once the account is at level 1, its declared surname and given name are compared with the expected ones, ignoring case, script, apostrophe variants and the difference between legacy and revised Latin spellings (LOC-02; [03 §8], [03 U9]); the patronymic is never compared. Any other difference is a mismatch, including the vowel shifts of Russian spellings (Шахрух for Shohruh, [03 §8]).
- (c) On a match acceptance continues. On a mismatch acceptance waits and the assignment stays `role_assignment.invited`. The person sees "Your centre administrator will confirm your details", and every `centre_admin` who may act on the assignment gets a "Confirm identity" Task (S7) showing both names, the identity level and the position, never the PINFL or document number. For a first administrator (ONB-01 BR-10 (f)), a recovery administrator (BR-13), or whenever no usable `centre_admin` may act on it, the Task goes to `platform_admin` instead.
- (d) The Task's recipient, never the person themselves, either confirms "This is our staff member" with step-up, after which acceptance continues, or withdraws the invitation. While the check waits the expected name cannot be edited, so a mismatch is always decided here.
- (e) The validity keeps running; an invitation that expires while waiting needs a new one.
- (f) An account in `identity_level.under_review` cannot accept until the review ends [00 §4.2].
- (g) An invitation whose end date (BR-8 (b)) has passed cannot be accepted ("This access period has ended"); it stays `role_assignment.invited` until its validity ends.

**BR-7 Adding a role to a current staff member.** For a person with at least one assignment at the centre in `role_assignment.active` or `blocked` and none in `suspended`, "Add role" creates the new assignment without an invitation: in `role_assignment.active` when the person already accepted the current undertaking version of that role, otherwise in `role_assignment.blocked` until it is accepted [02 §10.3.1]. BR-3, BR-4 and BR-5 (c) apply, with step-up; ACC-08 tells the holder; the name check does not run again. "Add role" is refused while the person's account is outside `account.active` and `account.locked` ("Not possible while this account is restricted").

**BR-8 Scope and end-date changes.**
- (a) A scope change edits the assignment in place, keeps its state and is audited with before and after values [02 R-2]. Adding sites or switching to "Whole centre" needs step-up and applies from the holder's next action; removing sites applies at once (ACC-07 BR-13).
- (b) An end date is optional and is today or later. The assignment is usable until 23:59 Asia/Tashkent that day and `system` runs `role_assignment: active → expired` (or `blocked → expired`) at 00:00 the next day [02 §10.3.1]. ACC-08 reminds the holder and the granting administrator `role_assignment.end_reminder_days` before. An end date may be set on an invitation; BR-6 (g) applies if it passes first.
- (c) Setting or bringing forward an end date is an edit without step-up; moving it later or removing it needs step-up. An expired or revoked assignment is never edited back; "Grant again" opens S2 pre-filled (BR-5 or BR-7).
- (d) An end date that passes while the assignment is `role_assignment.suspended` changes nothing by itself, since [02 §10.3.1] has no `suspended → expired`: restoration is refused, and at 00:00 the next day every `centre_admin` who may act on it gets the Task "End date passed" to revoke it or grant again.
- (e) Dormancy (`role_assignment.dormant_days`, ACC-08) counts from the later of the holder's last sign-in and the assignment's last entry into `role_assignment.active`, so that an assignment restored after a long suspension, or accepted by someone who had not signed in for months, never expires at once (proposed to ACC-08, Q-6). S1 shows each assignment's dormancy date.

**BR-9 Change of role.** "Change role" creates the new assignment under BR-7 and, in the same commit, marks the old one to end. The old assignment is revoked with `role_changed`, recorded as triggered by the administrator who made the change, when the new one becomes `role_assignment.active`, or at once if the administrator chooses "End the old role now". Designations and rota membership never carry over; the administrator sets them again where the new role allows (Q-11). When the new assignment is not active within `role_assignment.invitation_valid_days`, the administrator who made the change gets the Task "Change of role not completed"; when it ends without becoming active, the old one stays as it was and is no longer marked to end.

**BR-10 Suspension and restoration.**
- (a) A `centre_admin` suspends an assignment in `role_assignment.active` or `blocked` with a CFG-07 `account_access` reason: `staff_matter` (internal-only), `access_anomaly_investigation` (internal-only) or `on_leave` (proposed, Q-3). A staff note of up to 500 characters and a planned return date (tomorrow or later) are optional.
- (b) The effects are those of [02 §10.3.1]: `role_assignment: active → suspended` (or `blocked → suspended`) at once; sessions in the scope end; open work items return to their queues; future on-call slots are freed with MOD-07's Task. The holder sees only the reason category (CFG-07 BR-8).
- (c) A suspended assignment does not expire through dormancy [02 §10.3.1]. On the planned return date every `centre_admin` who may act on it gets the Task "Restore access for NAME?".
- (d) Restoration runs `suspended → active`, or `suspended → blocked` when a precondition lapsed meanwhile, with step-up and only by the suspending authority. A `centre_admin` restores what a `centre_admin` suspended. An assignment suspended by `platform_admin`, by `super_admin` or at the `compliance_officer`'s request is restored only by `platform_admin` or `super_admin`. One suspended by the centre cascade returns with the centre (BR-21 (d)). When no usable whole-centre `centre_admin` remains other than the one who suspended it, a `platform_admin` may restore an assignment that a `centre_admin` suspended, on the evidence of BR-13 (a).
- (e) Protective suspension: a `platform_admin` suspends a centre assignment on a support ticket (USR-06) from a usable `centre_admin` of the centre, confirmed by a call back to that administrator's verified number; on the BR-13 (a) evidence from the facility's head or authorised signatory, when the assignment is a `centre_admin` one and no other usable whole-centre `centre_admin` remains; or at the `compliance_officer`'s request. The ticket or request reference is recorded and every `centre_admin` of the centre is told.

**BR-11 Revocation and removal.**
- (a) A `centre_admin` revokes an assignment in `role_assignment.active`, `blocked` or `suspended` with `holder_left_centre`, `role_changed`, `undertaking_breached` or `site_closed` (proposed, Q-3) and an optional staff note of up to 500 characters, choosing:
  - "End now": `→ revoked` at once;
  - "End at the end of today", offered only for `active` and `blocked` assignments because an end date never ends a suspended one (BR-8 (d)): today becomes the end date (BR-8 (b)) and the reason and note are recorded with the edit.
- (b) Before the commit S6 previews:
  - open items, by kind and count only, that return to their queues;
  - future on-call slots (MOD-07) and designations that lapse;
  - an authorised-signatory designation (ONB-01 BR-17) or a physician-in-charge designation for today or later (RPT-05);
  - the coverage gaps the revocation creates (BR-17).
- (c) "Remove from centre" ends every assignment and pending invitation of the person at the centre in one commit; it is offered only to an administrator who may act on all of them.
- (d) Sessions in the scope end and the staff bot stops serving it at once (ONB-06); actions already committed stand [02 §10.3.2 inv. 6].
- (e) Suspension and revocation never ask for step-up: removing access is never slowed down.

**BR-12 The last usable administrator.**
- (a) A centre in `centre.onboarding` or `centre.active` always keeps at least one usable whole-centre `centre_admin` ([02 §10.3.2 inv. 7]; [02 §9.1.2 inv. 6]); a site-limited administrator does not count, because it cannot act on whole-centre assignments (BR-1 (b); Q-14). Only a `platform_admin` or `super_admin` suspends or revokes the last one.
- (b) Whenever such a centre has no usable whole-centre `centre_admin`, for any cause, including a reinstatement or a re-opening that finds none, two things happen at once:
  - a Task goes to `platform_admin` (the [02 §9.1.2 inv. 6] Task, raised once even when ACC-08 also sees the assignment end);
  - a notice goes to every holder of a `centre_admin` assignment of the centre in `role_assignment.active`, `blocked` or `suspended`, including the authorised signatory.

  The Task closes itself when a whole-centre `centre_admin` assignment becomes usable again. Nothing is raised while the first administrator's invitation is still pending (ONB-01 CL-3 and E-31 apply), nor in `centre.suspended` or `centre.closed`, where the cascade explains the count.
- (c) When a `centre_admin` assignment becomes `role_assignment.active`, other than through the restoration that follows a centre's reinstatement (BR-21 (d)), or its scope widens, every other holder of a usable whole-centre `centre_admin` assignment and the authorised signatory are told at once (section 9), so that an unexpected administrator is noticed.

**BR-13 Administrator recovery.**
- (a) For a centre in `centre.onboarding` or `centre.active` without a usable whole-centre `centre_admin` (BR-12 (a)), a `platform_admin` invites a whole-centre `centre_admin` only with both of:
  - a written request signed by the facility's head or authorised signatory and uploaded as a scan, or the authorised signatory's in-app confirmation with a one-time code;
  - a recorded call to the facility's official number taken from an independent source (CTR-01 entry, Ministry of Health list or public directory), as in ONB-01 BR-8 (d).
- (b) The invited person is not the inviting `platform_admin`. The invitation needs step-up and is flagged "Recovery". A `compliance_officer` review Task opens, and the authorised signatory and the facility's official email, if any, are told.
- (c) No new evidence is needed to re-invite the first administrator named in the approved application (ONB-01 BR-10 (f), E-31) or, after a closure in error is reversed, a person who held a whole-centre `centre_admin` assignment when the centre closed (BR-21 (e)). While no `centre_admin` has yet been usable in `centre.onboarding`, another person needs only the authorised signatory's in-app confirmation, since the signatory's authority was checked at approval (ONB-01 BR-8 (d), E-31). Any other person needs (a).

**BR-14 Asking to be removed.** Any holder may ask to be removed from one role or from the centre, with an optional note of up to 200 characters, on their own row in S1 or from "My access" (ACC-07 S3). The Task goes to the centre's `centre_admin`s. When the holder is the last usable whole-centre `centre_admin`, the form first prompts them to invite a successor, who can then revoke them; without one the Task goes to `platform_admin`. Nothing changes until an administrator acts under BR-11 with `holder_left_centre`, and the holder may cancel the request. This is an own-account right [00 §4.1] rule 9.

**BR-15 Designations set in ONB-04.**
- (a) ONB-04 sets three designations:
  - Second approver, on `centre_admin` or `centre_physician` [00 §4.4], used by SHD-05 and DNR-04.
  - Outreach approver, on a whole-centre `centre_admin` assignment [00 §4.4], because the outreach it approves is centre-wide; used by OUT-01 and NTF-05.
  - Medical lead (tibbiy rahbar / медицинский руководитель, proposed, Q-1), on a whole-centre `centre_physician` assignment, at most one per centre. It is read where [01 §14.4] R-ADV-03 (`adverse.serious_notify_lead_hours`), [02 §7.3.3], [02 §7.4.2 inv. 7], [02 §7.4.3] and [02 §8.3.3] name "the centre's medical lead" (LCY-01 OQ-4). Setting a new medical lead removes the previous one in the same commit.
- (b) A `centre_admin` other than the holder sets and removes them (ACC-07 BR-19 (d), ACC-07 BR-24), with step-up for setting. A designation covers its assignment's scope and works only while the assignment is usable (ACC-07 BR-24). Designations chosen at invitation take effect on activation.
- (c) When no other usable `centre_admin` may act on the holder's assignment, for example for a sole administrator, a `platform_admin` sets designations on it at the holder's request ("Request designation" Task), as grantor of the first centre administrator ([02 §10.3]; Q-8).
- (d) Shown read-only because others set them: on-call moderator (MOD-07), physician in charge (RPT-05), authorised signatory (ONB-01 BR-17, PRA-03), first centre administrator (ONB-01) and, from V1, mobile team member (SCH-05).
- (e) A designation ends with its assignment and never carries over (BR-9). Narrowing a whole-centre assignment to a site list removes its medical lead and outreach approver designations in the same commit, after S3 warns. When the medical lead's assignment stops being usable or loses the designation, every `centre_admin` gets a "No medical lead" Task, and readers fall back to the physician in charge of the site concerned, then to the `centre_admin` (LCY-01 OQ-4).

**BR-16 On-call rota membership.**
- (a) A `centre_admin` other than the holder marks `centre_moderator` assignments as members of the on-call rota [00 §2.7 On-call rota]. MOD-07 schedules members only and sets the on-call designation per slot (ACC-07 BR-24), along the `OD-06` default chain.
- (b) Offered only when the centre's capabilities include request moderation (CTR-05) and only on usable `centre_moderator` assignments. A member whose assignment stops being usable stays a member, but MOD-07 skips it and raises its empty-slot Task.
- (c) A member without a linked staff bot chat shows "Not reachable in Telegram" (ONB-01 CL-12; ONB-06).
- (d) Removing a member frees their future slots with MOD-07's Task, and the holder is told.

**BR-17 Site coverage.**
- (a) For each site in S4, ONB-04 counts the distinct people with a usable assignment covering it, by role: registrars, nurses, physicians and second approvers. For the centre it counts `centre_admin`s, `centre_moderator`s and rota members (when the centre moderates), `centre_coordinator`s, outreach approvers and the medical lead. Counts recompute at every change of an assignment, designation, site, account or identity state.
- (b) Where CL-8 applies (ONB-01 BR-11), it is "Done" when each site marked "Open at go-live" has at least one usable `centre_registrar` and one usable `centre_physician`; it is waivable as ONB-01 sets out.
- (c) Advisory warnings, never blocking. Desk, Recording, Decisions and Corrections apply only at sites whose capabilities include recording donations, read per site as ONB-03 BR-4 (f) sets out (CTR-05); On call only where the centre moderates requests; Outreach approval only where it may send outreach; Medical lead only where it records donations:

| Check | Warning when | Why |
|---|---|---|
| Desk | Fewer than 2 registrars | A registrar's own donation needs a colleague to check them in (ACC-07 BR-19 (a)) |
| Recording | Fewer than 2 people holding `centre_nurse` or `centre_physician` | Same, for outcomes and donation records |
| Decisions | No physician | Only `centre_physician` records medical decisions [00 §4.7 SG-1] |
| Corrections after close-out | Fewer than 2 second approvers | The checker is never the maker [00 §4.7 SG-3]; ACC-07 BR-21 |
| On call | The centre moderates and no rota member is reachable in Telegram | ONB-01 CL-12, MOD-07 |
| Outreach approval | No outreach approver | OUT-01 items needing approval wait |
| Medical lead | None set | BR-15 (e) fallback applies |
| Administration | Fewer than 2 usable whole-centre `centre_admin`s | If the only one leaves, only the BR-13 recovery route restores access |

- (d) The same counts feed ONB-03 BR-7's activation warning. When a site in `site.active` whose capabilities include recording donations loses its last usable registrar or physician, every `centre_admin` covering it gets a "Coverage gap" Task at once and a notice: at once when a person's action caused it; when a `system` transition caused it inside the CFG-05 quiet-hours window, one notice per centre listing every affected site at `quiet_hours.end_time` (section 9).

**BR-18 Segregation of duties at grant time.**
- (a) ONB-04 refuses only the grants ACC-07 refuses: self-grants and self-designations (ACC-07 BR-19 (d)), grants outside the grantor's scope (ACC-07 BR-25), roles without capabilities (ACC-07 BR-16) and roles of later releases (ACC-07 BR-4). The incompatible pairs of ACC-07 BR-26 involve no centre role, so one person may hold every centre role at a small site.
- (b) The per-action safeguards stay with the owner features through ACC-07: medical authority (ACC-07 BR-18), self-dealing (ACC-07 BR-19) and four eyes (ACC-07 BR-21). They read assignments at action time [02 §10.3.2 inv. 5] (Q-2).
- (c) When a grant or designation would leave one person as the only holder of both sides of a safeguard at a site (only registrar and only recorder; only physician and only second approver), S2 or S3 shows the matching BR-17 warning and the administrator acknowledges it. The acknowledgement is audited.

**BR-19 Shift notes.**
- (a) A shift note (smena eslatmasi / заметка смены) is an operational message for the staff of one site: equipment faults, supplies, expected groups, rota changes, building issues. It is not a statutory record, since the Regulation 2556 registers stay the record of the day [00 §5.3 DP-5]. It is never a place for donor or patient information, which belongs in DNR-09 [00 §4.6 M16].
- (b) Any holder of a usable assignment covering the site writes one: text of 1-1,000 characters, a first day from today to `shift_note.visible_period_max_days` (proposed) days ahead, a last day such that the note shows on at most that many days, and an optional "Notify staff", available at most `shift_note.notify_per_author_per_day_max_count` (proposed) times per author and site per calendar day. Inside the CFG-05 quiet-hours window "Notify staff" defaults to "At the start of the day" (`quiet_hours.end_time`), with "Now" as the alternative.
- (c) Before saving, the text is checked:
  - refused when it contains a 14-digit number (PINFL), two Latin letters followed by seven digits (passport or ID card, [03 §4]) or a SAF-05 payment-card pattern, with "Shift notes cannot contain personal identifiers. Use the donor record for anything about a donor.";
  - saved only after the tick "This note names no donor or patient" when it contains a SAF-05 phone pattern or health term.
- (d) Readers are the holders of usable assignments covering the site; each may "Mark as read". The author edits or deletes until 23:59 of the note's first day; edits keep the earlier text in the audit. A `centre_admin` deletes any note with a reason of 10-200 characters.
- (e) A note leaves the list after its last day and is deleted `shift_note.retention_days` (proposed) after it.
- (f) Platform roles do not read note texts; the audit records authorship, edits and deletions.

**BR-20 Staff views.**
- (a) The full view shows phone, identity level, end dates, last activity here, second factor, staff bot link, undertaking versions, onboarding progress, dormancy date and history. It is open to `centre_admin` within its scope and, read-only, to `platform_admin` and `super_admin` (S8) and `support_agent` (console). Each opening by a platform role is audited.
- (b) The reduced view shows name, position, roles, sites, designations, rota membership and "Active" or "Not active" without the cause. It is open to the other centre roles and, from V1, the region's `regional_coordinator`.
- (c) "Last activity here" is the latest action in this centre's working context, never activity at another centre (ACC-07 BR-12). No view shows another centre's assignments of the same person.
- (d) No view shows a staff member's donor or requester information; their records are protected under DNR-09 BR-1 and BR-26.

**BR-21 Centre and site states.**
- (a) `centre.listed`, `centre.pending_verification`, `centre.needs_changes`: no staff; S1 is not offered and invitations are refused (BR-5 (c)); the first administrators are invited by ONB-01 at approval (ONB-01 BR-10 (f)).
- (b) `centre.onboarding` and `centre.active`: ONB-04 works fully; until go-live staff only prepare (ACC-07 BR-17).
- (c) Whatever the centre state, closed and archived sites are never in scope (BR-4).
- (d) `centre.suspended`: the cascade suspends every assignment in scope [02 §15.4]. ONB-04 and shift notes are read-only for centre staff, and a `platform_admin` may revoke an assignment (for example someone who left). On reinstatement `system` restores the assignments the cascade suspended; those suspended by a person stay suspended. Pending invitations cannot be accepted meanwhile ("Your centre is not working on Bedonor at the moment"); their validity keeps running.
- (e) `centre.closed`: the cascade revokes every assignment and cancels invitations with `centre_unavailable` [02 §15.4], the cancellations recorded as by the `platform_admin` who closed the centre because [02 §10.3.1] names no `system` trigger for `cancelled`; the staff list becomes read-only history for platform roles. A re-opening within `centre.reopen_window_days` brings none of them back ([02 §15.1] CS-4); BR-12 (b) then fires and BR-13 (c) applies.
- (f) `site.closed` (ONB-03 BR-13), applied when `site: → closed` runs, which may be after the effective date because the closure waits for open attendances and close-outs (ONB-03 BR-13 (b)); until then scopes are unchanged, so staff can sign the remaining close-outs:
  - site-limited assignments that name other sites lose the closed site through an audited `system` scope edit;
  - for an assignment whose only site it is, the decision of the scheduling commit applies: "Move to SITE" replaces the list, and "End" revokes with `site_closed`, recorded as triggered by the `centre_admin` who scheduled the closure;
  - the site's shift notes end;
  - a re-opening within `site.reopen_window_days` restores no scope (ONB-03 BR-14): S4 shows the gaps and the administrator adds the site again.
- (g) `site.temporarily_closed` changes no scope.
- (h) `centre: onboarding → listed` (withdrawal or abandonment, ONB-01 BR-16): the same commit revokes assignments in `active`, `blocked` or `suspended` and cancels invitations, recorded as by the person who withdrew; S1 becomes read-only history for platform roles.

**BR-22 Account events.** Suspension, ban and a deletion request block assignments; deletion, death (V1) and merge revoke them [02 §15.2]. S3 shows only "Account restricted", "Account closed" or "Account merged", never a sanction reason. After a revocation caused by a merge, the centre's administrators are told and "Grant again" is offered for the surviving account. An identity review pauses use without changing the state (ACC-07 BR-14), and coverage counts the person as not usable. When a holder's sign-in number changes (ACC-05), the assignments stay with the account and every `centre_admin` who may act on them is told, without either number (section 9), because a takeover of a staff account opens donor records. A holder who declines an updated undertaking stays `role_assignment.blocked`; S3 shows "Undertaking declined" and the granting administrator gets PRA-03 BR-18's Task.

**BR-23 Audit.** The following are audited with actor, role and scope used, channel, reason code, before and after values and time (PRV-03; [02 R-2]; [00 §4.7 SG-13]):
- invitation, resend, edit, withdrawal and a re-invitation after "This is not me";
- grant, change of scope or end date, change of role, suspension, restoration (by whom), revocation and removal request;
- designation and rota membership changes, identity confirmation (by whom), recovery steps and coverage acknowledgements;
- shift-note creation, edit and deletion;
- every opening of the full view by a platform role.

| Parameter | Default | Who can change |
|---|---|---|
| `role_assignment.invitation_valid_days` | 7 days [02 §16.8] | Read here; owner ACC-08 |
| `role_assignment.end_reminder_days` | 7 days before the end date [02 §16.8] | Read here; owner ACC-08 |
| `role_assignment.dormant_days` | 90 days without sign-in [02 §16.8] | Read here; owner ACC-08 with PRA-06 |
| `role_assignment.recertification_days` (V1) | 14 days to confirm, each quarter [02 §16.8] | Read here; owner PRA-06 |
| `role_assignment.invitations_per_centre_per_day_max_count` (proposed) | 50 | `platform_admin` through CFG-03, audited |
| `role_assignment.invitation_resends_per_day_max_count` (proposed) | 3 per invitation | `platform_admin` through CFG-03, audited |
| `shift_note.visible_period_max_days` (proposed) | 7 days | `platform_admin` through CFG-03, audited |
| `shift_note.retention_days` (proposed) | 90 days after the last day | `platform_admin` through CFG-03 after legal review, audited |
| `shift_note.notify_per_author_per_day_max_count` (proposed) | 3 per author and site | `platform_admin` through CFG-03, audited |
| `quiet_hours.start_time`, `quiet_hours.end_time` | As CFG-05 BR-23 sets them | Read here; owner CFG-05 |

Proposed names are offered for [02 §16.8] and a new `shift_note` family under [00 §5.5] RF-2 (Q-9).

## 7. Data

Visibility: **F** full view (BR-20 (a)); **R** reduced view (BR-20 (b)); **H** the holder. Other centres see nothing.

| Field | Type | Required | Validation / allowed values | Notes (personal data? visible to whom?) |
|---|---|---|---|---|
| Invited mobile number | E.164 | Yes, for an invitation | ACC-01 rules; mobile only | Personal; F, H |
| Expected name | Familiya and Ism 2-60 characters each; Otasining ismi 2-60, optional; any script | Familiya and Ism | Compared under BR-6 | Personal; F while invited |
| Invitation language | `uz-Latn` (default), `uz-Cyrl`, `ru`, `en` | Yes, for an invitation | LOC-01 | F |
| Account name | From ACC-01 and ACC-03, both scripts (LOC-02) | System | — | Personal; F, R, H |
| Position | Text 2-100 | No | Edited by `centre_admin` | Personal (work); F, R, H |
| Identity level | `identity_level.level_0`, `level_1`, `level_2`, `under_review` | System | Level 1 or above for every centre role [00 §4.3] | Personal; F |
| Role | One of the eight keys of BR-3 (a) | Yes | BR-3 | F, R, H |
| Scope | "Whole centre" or a list of 1-n site numbers of the centre; from V1 one event (A10) | Yes | BR-4; at most one assignment per role per centre | F, R, H |
| End date | Date, DD.MM.YYYY | No | Today or later | F, H |
| Granted by, granted at, accepted at | Person and role key; date and time | System | — | F, H |
| Professional declaration | Text of the tick, administrator, time | For `centre_physician`, `centre_nurse` | BR-3 (d) | F |
| State, reason, note | [02 §10.3.1] state; CFG-07 `account_access` code, or `shared_system` for cascades; staff note up to 500 characters on suspension and revocation | State always; reason on suspension, revocation, withdrawal and decline | Internal-only codes show the holder the generic text (CFG-07 BR-8) | F; H sees the category; R sees "Active" or "Not active" |
| Suspended by; planned return date | Role key and person; date | Return date optional | BR-10 | F |
| Marked to end | On the old assignment of a change of role: the new assignment and the change date | System | BR-9 | F |
| Designations | Second approver, outreach approver, medical lead (proposed); read-only chips of BR-15 (d) | No | BR-15 | F, R, H |
| On-call rota member | Yes or no, on `centre_moderator` | No | BR-16 | F, R, H |
| Name check | Not run, match, waiting, confirmed (by whom, role, time), withdrawn | System | BR-6 | F |
| Invitation delivery and answer | Sent, delivered, failed (OPS-02); resends today; declined or "This is not me"; re-invitation confirmation (by, time) | System | BR-5 (f), (g) | Personal; F |
| Last activity here | Date and time | System | Working-context actions only | Personal; F |
| Dormancy date | Date | System | BR-8 (e) | F |
| Second factor; staff bot link | Yes or no (ACC-05; ONB-06) | System | — | F, H |
| Undertaking per role | Version, acceptance date (PRA-03) | System | — | F, H |
| Onboarding checklist progress | n of m (ACC-08) | System | — | F, H |
| Removal request | Role or centre; note up to 200 characters; time; open, cancelled or done | — | BR-14 | F, H |
| Coverage | Per site and check: count, status, CL-8 status, computed at; acknowledgements (who, warning, time) | System | BR-17, BR-18 | Counts only; F, R |
| Recovery record | Centre; number and expected name; evidence (scan or signatory confirmation); call (number source, date and time, person reached, outcome); inviting `platform_admin`; review Task | Yes, for BR-13 | BR-13 | Personal; `platform_admin`, `super_admin`, `compliance_officer` |
| Shift note | Site; first and last day; text 1-1,000; notify choice (none, now or start of the day); author; created and edited; read marks; deletion (by, reason 10-200) | Site, days, text | BR-19 | Operational; holders covering the site |

**Reference data and seeds.** Role catalogue, designations and matrix from access configuration version 1 (ACC-07 BR-1); capability policy (CTR-05) and centre stance (ONB-01); sites and their states (ONB-03); the CFG-07 `account_access` and `shared_system` codes, including the Q-3 additions; undertaking versions in force per role (PRA-03); SAF-05 patterns and health-term list; the CFG-05 quiet-hours window; role, designation and screen names (LOC-03); the CFG-03 calendar and the parameters above. Two of these are seeded at MVP without an editor: the access configuration (ACC-07 OQ-5) and the four-language display names, which LOC-03 holds as content and CFG-04 edits from V1. The others have MVP editors.

## 8. Edge cases and error handling

| # | Scenario | Expected behaviour / business handling |
|---|---|---|
| E-1 | Administrator enters their own number, or adds a role to their own entry | Refused: "Someone else must do this" (BR-1 (c)) |
| E-2 | Landline, malformed or unknown-operator number | ACC-01 rules: landline refused, an unknown operator code confirmed once (BR-5 (b)) |
| E-3 | A typo sends the invitation to a stranger | The stranger answers "This is not me" (ACC-08), shown as "Declined: wrong number"; if they try to accept, the name check holds it (BR-6); no access ever exists |
| E-4 | Declared name in Cyrillic, expected in Latin; apostrophes differ; legacy against revised Latin spelling | Treated as a match (BR-6 (b)) |
| E-5 | Surname changed after marriage, a short form of the given name, or a Russian spelling with shifted vowels (Шахрух for Shohruh) | Mismatch; an administrator confirms in S7 (BR-6 (c), (d)) |
| E-6 | Invited person at level 0, or under identity review | Reaches level 1 through ACC-03 while accepting; under review cannot accept until it ends (BR-6 (f)) |
| E-7 | Number belongs to a suspended, banned or pending-deletion account | Cannot be accepted and expires; the administrator sees "Not accepted" without the cause |
| E-8 | Invitation not delivered | "Not delivered" with the OPS-02 status; resend within the limit; after expiry a new invitation (BR-5 (f)) |
| E-9 | Same person and role already pending or held | Refused with a link to S3 (BR-5 (c)) |
| E-10 | Two administrators invite one number for one role, or edit one assignment, at the same moment | First commit wins; the other sees "This changed; reload" [02 R-4] |
| E-11 | Several roles in one invitation; one undertaking accepted, the other not | Each assignment progresses alone; the other stays `role_assignment.invited` and may expire |
| E-12 | Mass onboarding at a large centre reaches the daily limit | "You can invite more people tomorrow"; a `platform_admin` may raise the parameter through CFG-03 on a support request |
| E-13 | Site-limited administrator grants whole-centre scope, another site, or a wider `centre_admin` | Refused (BR-1 (b)) |
| E-14 | Role without capabilities at the facility type | Disabled with "No capabilities at this facility type" (BR-3 (b)) |
| E-15 | `centre_physician` chosen without the declaration | "Send invitation" disabled until ticked (BR-3 (d)) |
| E-16 | Physician employed at two centres | One assignment per centre; each centre sees only its own; "Last activity here" per centre (BR-20 (c)) |
| E-17 | Staff member is also a donor or requester at the centre | Allowed; per-action protections (ACC-07 BR-19; DNR-09 BR-1, BR-26); desk and recording warnings when they are the only holder (BR-17 (c)) |
| E-18 | New staff start work before accepting | They work on paper; their steps are back-entered only if an assignment covered the site at the original time, otherwise flagged to the `centre_admin` (ACC-07 BR-30); S2 reminds to invite before the first shift |
| E-19 | Revoking the only physician of a site with donors checked in | S6 warns; "End at the end of today" offered; decisions go to paper meanwhile [00 §5.3 DP-2] |
| E-20 | Revoking today's physician in charge | S6 warns; RPT-05 asks for another |
| E-21 | Revoking the `centre_admin` assignment that carries the authorised-signatory designation | S6 warns; the designation lapses; ONB-01 BR-17 governs the new signatory and the agreement stays in force (ONB-01 E-30) |
| E-22 | Rota member removed, suspended or revoked with future slots | Slots freed; MOD-07 Task; holder told (BR-16 (d)) |
| E-23 | Revocation while the holder is mid-action | "Your access changed"; committed actions stand (ACC-07 BR-13) |
| E-24 | The last usable whole-centre `centre_admin` becomes blocked, suspended, expired or restricted | `platform_admin` Task and notices at once; the Task closes when one is usable again (BR-12 (b)) |
| E-25 | The only `centre_admin` leaves | The removal request prompts them to invite a successor, who then revokes them; without one, the request reaches `platform_admin`, who revokes at that request and then runs BR-13 (BR-12, BR-14) |
| E-26 | A caller to support claims to be the new director | No recovery without the written request or signatory confirmation and the independent call (BR-13 (a)) |
| E-27 | A seasonal mobile-team physician does not sign in for `role_assignment.dormant_days` | `→ expired` (ACC-08); S1 shows the date beforehand; a planned absence is a suspension with `on_leave` (BR-10), after which dormancy counts from the restoration (BR-8 (e)) |
| E-28 | End date passes while suspended | Nothing changes; restoration refused; revoke or grant again (BR-8 (d)) |
| E-29 | Staff phone lost or stolen | Administrator suspends at once (BR-10); the holder or support signs out sessions (ACC-05, USR-06); restoration after the account is secured |
| E-30 | Dismissal when the centre cannot reach the portal | Support route of BR-10 (e) while Bedonor is up; the revocation is committed when the centre is back |
| E-31 | A new undertaking version blocks every assignment at midnight | `role_assignment.blocked` until accepted (ACC-08; PRA-03 BR-17); coverage Tasks appear at once and one notice per centre listing the sites goes at `quiet_hours.end_time` (BR-17 (d)) |
| E-32 | Second factor reset, or identity under review | Not usable; coverage drops; ACC-08 tells the holder what to restore; for an identity review the granting administrator also gets ACC-07 BR-14's Task |
| E-33 | Staff account merged, deleted or, from V1, deceased | Assignments `revoked` [02 §15.2]; administrators told neutrally; "Grant again" for a surviving account (BR-22) |
| E-34 | Centre suspended mid-shift, then reinstated | Finish-the-day set (ACC-07 BR-17); S1 read-only; cascade suspensions restored by `system`, personal ones kept (BR-21 (d)) |
| E-35 | Site closed with staff scoped only to it, including a rota member | The scheduling commit's move or end applies when `site: → closed` runs; MOD-07 Task for freed slots (BR-21 (f)) |
| E-36 | New site added | Whole-centre assignments cover it; site-limited ones once added; S4 shows its gaps (BR-4 (b)) |
| E-37 | Capability policy narrowed after grants | Assignments stay with "No capabilities at this facility type"; rota membership hidden; Task to the `centre_admin` (ACC-07 BR-16) |
| E-38 | Shift note with a PINFL, document or card number; or with a phone number or health term | Refused; or saved only after the tick (BR-19 (c)) |
| E-39 | Shift note edited the next day, or written for a site outside scope | Refused; a `centre_admin` may delete with a reason (BR-19 (b), (d)) |
| E-40 | Sole administrator wants a designation | "Request designation" Task to `platform_admin` (BR-15 (c)) |
| E-41 | The medical lead's assignment ends | Designation lapses; "No medical lead" Task; readers fall back (BR-15 (e)) |
| E-42 | Hospital blood department staff employed by the hospital | Invited as centre staff scoped to the department site (A3, Q-12) |
| E-43 | Foreign staff member | Level 1 on a foreign document (ACC-03); a non-+998 number only where ACC-01 accepts it |
| E-44 | Two staff share one desk computer | Each signs in with their own account and second factor; no shared account (BR-2) |
| E-45 | A role's undertaking has no version in force, for example before launch | Disabled with "No undertaking in force for this role"; nothing is sent (BR-3 (e); PRA-03 BR-3, BR-27) |
| E-46 | The invitee opens the link but signs in with another number, or changed numbers after the invitation | "This invitation was sent to another number"; the administrator withdraws it and invites the right number, since a number is never edited (BR-5 (f)) |
| E-47 | The invited number belongs to an account whose binding is dormant or marked foreign | Not delivered there [00 §5.1 MS-5] (ACC-05); S1 shows "Not delivered"; the person signs in to the Blood Center Portal with that number, re-verifies through ACC-05 and finds the pending invitation (ACC-01 flow G); the name check guards against a reissued number (BR-6) |
| E-48 | The same number is invited again after "This is not me" | Only with "I have checked this number with the person" and step-up; SAF-03 is told (BR-5 (g)) |
| E-49 | Name mismatch for a first administrator, a recovery administrator, or a person no usable `centre_admin` may act on | The Task goes to `platform_admin`, who confirms in S8 or withdraws (BR-6 (c), (d)) |
| E-50 | The inviter edits the expected name to match while the check waits | Refused; S7 decides (BR-6 (d)) |
| E-51 | An invitation's end date passes before acceptance | "This access period has ended"; it expires when its validity ends (BR-6 (g)) |
| E-52 | "Add role" for a person whose account is suspended, banned or pending deletion | Refused with "Not possible while this account is restricted" (BR-7) |
| E-53 | A suspended assignment's end date passes | No transition; restoration refused; "End date passed" Task at 00:00 (BR-8 (d)) |
| E-54 | A nurse is restored after a year of leave | `suspended → active`; dormancy counts from the restoration, so it does not expire at once (BR-8 (e)) |
| E-55 | The new assignment of a change of role is never accepted | "Change of role not completed" Task after `role_assignment.invitation_valid_days`; if it ends, the old one stays and is no longer marked (BR-9) |
| E-56 | A rogue or hijacked `centre_admin` suspends every colleague and invites strangers | Colleagues and the signatory are told of each new administrator (BR-12 (c)); on the BR-13 (a) evidence from the facility's head or signatory a `platform_admin` suspends that administrator and restores the colleagues, who withdraw the invitations (BR-10 (d), (e)); the audit shows every step |
| E-57 | "End at the end of today" wanted for a suspended assignment | Not offered; "End now" only (BR-11 (a)) |
| E-58 | The only usable administrator is site-limited, such as a department head | Counts as none: `platform_admin` Task and notices (BR-12) |
| E-59 | Centre approved; the first administrator has not accepted yet | No BR-12 Task; ONB-01 CL-3 and E-31 apply (BR-12 (b)) |
| E-60 | A `platform_admin` who also holds a centre role at that centre is asked to suspend, recover or confirm there | Refused with "Someone else must do this"; another `platform_admin` acts (BR-1 (d)) |
| E-61 | The invited person is under 18 | Registration through a staff invitation asks for the adult tick (ACC-01 BR-13); without it no account is created and the invitation expires; the administrator's employment check remains the safeguard |
| E-62 | A holder declines an updated undertaking | Stays `role_assignment.blocked`; S3 shows "Undertaking declined"; PRA-03 BR-18 Task to the granting administrator; counted as not usable (BR-22) |
| E-63 | A staff member changes their sign-in number | Assignments unchanged; every `centre_admin` who may act on them is told without the numbers (BR-22) |
| E-64 | The centre withdraws during onboarding | Assignments revoked and invitations cancelled in the withdrawal commit; S1 read-only (BR-21 (h)) |
| E-65 | An invitation is opened while the centre is suspended | Acceptance refused; validity keeps running (BR-21 (d)) |
| E-66 | A centre or site closed in error is re-opened | Nothing the closure ended returns; for a centre BR-12 (b) fires and former whole-centre administrators are re-invited without new evidence (BR-13 (c)); for a site the administrator adds it to scopes again (BR-21 (e), (f)) |
| E-67 | A site closure is scheduled with close-outs still unsigned | Scopes stay until `site: → closed` runs; staff sign meanwhile (BR-21 (f)) |
| E-68 | Inviting before the centre has any site | Only "Whole centre" (BR-4 (c)) |
| E-69 | The medical lead's or an outreach approver's assignment is narrowed to some sites | S3 warns; the designation goes in the same commit; "No medical lead" Task where it applies (BR-15 (e)) |
| E-70 | Many notified shift notes from one author | Beyond `shift_note.notify_per_author_per_day_max_count` the note saves without notification and the author is told why (BR-19 (b)) |
| E-71 | A shift note written at 23:00 with "Notify staff" | Defaults to "At the start of the day"; "Now" sends at once (BR-19 (b)) |
| E-72 | A department site's capabilities differ from the station's | Its coverage rows follow its own capabilities (BR-17 (c); ONB-03 BR-4 (f)) |
| E-73 | Two `centre_admin`s suspend each other at the same moment | The first commit wins; the other is refused with "Your access changed" because its actor is no longer usable [02 R-4] (ACC-07 BR-13) |

**Degraded connection and paper fallback** [00 §5.3]

| Step | Degraded | Offline or platform unavailable | Paper fallback | Back-entry and reconciliation |
|---|---|---|---|---|
| Invite, add role, change scope, set designations, confirm identity | Shown only when confirmed; "Not sent, try again" (DP-1) | Not possible: access is never granted on paper | New staff work on the Regulation 2556 records, signing each step with name and role (DP-5) | Back-entered under ACC-07 BR-30: accepted only if an assignment covered the site at the original time, otherwise flagged to the `centre_admin` |
| Acceptance by the invited person | ACC-08 steps resume where they stopped | Waits; the validity runs | None | A new invitation after expiry |
| Suspend, revoke, remove | Shown done only when confirmed; the holder's sessions end at the commit | Support route of BR-10 (e) while Bedonor is up; ACC-05 remote sign-out | The centre's written order for its personnel file; a removal request is made to the administrator in person | The administrator commits it when back, with the order's date in the note; access ends at the commit, never retroactively, and actions in between stand and show in S3's history for review |
| Coverage and CL-8 | Last computed time shown | Not available | The centre's paper duty list | Recomputed at the next change |
| Rota membership | As for grants | MOD-07 timers keep running; the platform moderator remains the last step (DP-10) | The centre's phone list of on-call moderators | MOD-07 reconciles |
| Shift notes | "Not saved" until confirmed | Not available | The site's paper handover book | Optional; notes are not records |

ONB-04 actions are not in the staff bot, so DP-4 does not apply; the bot only delivers ONB-04's notices.

## 9. Notifications and integrations

All ONB-04 messages are `personal`, transactional (T), use NTF-01 and NTF-03 templates and never mention a donor, a patient or health information. SMS uses the GSM-7 Latin variant unless the person chose Cyrillic [00 §5.1 MS-4]. Staff messages go through the staff bot (ONB-06) with the portal notice or Task; those marked "SMS fallback" use SMS when the bot is not linked. Transactional messages are never held by quiet hours (CFG-05 BR-23), so every message goes at once except where the table names a time of ONB-04's own: coverage notices caused by a `system` transition inside the quiet-hours window, and shift-note notifications the author schedules. Tasks appear at once. Cascades override everything (MS-6).

| Message | Trigger | Recipient | Class | T or B | Channels | Timing and throttling | Content |
|---|---|---|---|---|---|---|---|
| Access changed | Scope widened or narrowed; end date set, moved or removed (BR-8) | Holder | `personal` | T | Staff bot, SMS fallback, portal notice | At once | Centre, role, sites now covered, end date |
| Designation or rota change | BR-15, BR-16 | Holder | `personal` | T | Staff bot, portal notice | At once | Centre, designation or rota, scope |
| Confirm identity | Name mismatch (BR-6) | Every `centre_admin` who may act on the assignment, or `platform_admin` (BR-6 (c)) (Task) | `personal` | T | Portal Task, staff bot | At once | Expected and declared names, roles; never PINFL or document |
| Identity confirmed or invitation withdrawn | BR-6 (d) | Invited person | `personal` | T | Bot if linked, else SMS | At once | "Continue setting up", or "The invitation was withdrawn" |
| Coverage gap | A site in `site.active` loses its last usable registrar or physician (BR-17 (d)) | Every `centre_admin` covering the site (Task) | `personal` | T | Portal Task, staff bot | Task at once; notice at once when a person caused it, or at `quiet_hours.end_time` for a `system` transition inside quiet hours; one per centre per triggering event, listing the sites | Site, missing role, link to S4 |
| No usable administrator | BR-12 (b) | `platform_admin` (Task); every holder of a `centre_admin` assignment in `active`, `blocked` or `suspended`, including the authorised signatory | `personal` | T | Admin Portal Task; staff bot, SMS fallback | At once | Centre and what to do |
| Recovery invitation | BR-13 | `compliance_officer` (review Task); authorised signatory; the facility's official email | `personal` | T | Admin Portal Task; bot, SMS fallback; email | At once | Centre, invited person's given name, inviting administrator |
| Removal requested | BR-14 | Every `centre_admin` (Task), or `platform_admin` | `personal` | T | Portal Task, staff bot | At once | Name, role or centre, note |
| Planned return date | BR-10 (c) | Every `centre_admin` who may act on it (Task) | `personal` | T | Portal Task | Morning of the date | Name, role; restore or extend |
| Access ended by an account event | Revocation by merge, deletion or death [02 §15.2] | Every `centre_admin` | `personal` | T | Portal notice | At once | Name, role, "account closed" or "account merged" |
| No medical lead | BR-15 (e) | Every `centre_admin` (Task) | `personal` | T | Portal Task, staff bot | At once | Set a medical lead |
| Shift note | Saved with "Notify staff" (BR-19 (b)) | Holders of usable assignments covering the site, except the author | `personal` | T | Staff bot, portal notice | At once, or at `quiet_hours.end_time` when the author keeps that default inside quiet hours; at most `shift_note.notify_per_author_per_day_max_count` per author and site per day | Site, period, author's given name, text |
| New administrator | A `centre_admin` assignment becomes active or its scope widens (BR-12 (c)) | Every other holder of a usable whole-centre `centre_admin` assignment; the authorised signatory | `personal` | T | Staff bot, SMS fallback, portal notice | At once | Name, scope, granted by; "Not expected? Contact support" |
| Protective suspension or platform restoration | BR-10 (d), (e) | Every `centre_admin` of the centre | `personal` | T | Staff bot, portal notice | At once | Name, role, "by the platform", ticket or request reference |
| Sign-in number changed | ACC-05 phone change of a holder (BR-22) | Every `centre_admin` who may act on the holder's assignments | `personal` | T | Staff bot, portal notice | At once | Name and date; never either number |
| End date passed | BR-8 (d) | Every `centre_admin` who may act on it (Task) | `personal` | T | Portal Task | 00:00 after the end date | Name, role; revoke or grant again |
| Change of role not completed | BR-9 | The administrator who made the change (Task) | `personal` | T | Portal Task, staff bot | When the validity passes or the new assignment ends | Name, old and new role |

ACC-08 sends the invitation and every notice of the holder's own transitions (activated, blocked, suspended, expired, revoked), with the reason's text unless it is internal-only; ONB-04 supplies the centre, roles, sites and reason.

- **Calls:** ACC-08 (invitations, acceptance, transitions, notices), ACC-07 (grant checks, reference S4, refusals), ACC-01 (number rules), ACC-03 (levels), ACC-05 (second factor, step-up, sessions, phone changes), PRA-03 (undertaking versions in force, declines), CTR-05 (capabilities), ONB-01 (centre state, stance, checklist), ONB-03 (sites, closure decisions), MOD-07 (rota), RPT-05 (physician in charge, read), LOC-02 (name match, search), LOC-03 (role names), SAF-05 (patterns), CFG-07 (codes), CFG-03 (parameters, calendar), NTF-01, NTF-03, OPS-02 (delivery status), ONB-06 (bot link status), SAF-03 (wrong-number re-invitations), CFG-05 (quiet-hours window), PRV-03.
- **Called by:** ACC-07 (assignments, scopes and designations for every decision), ONB-01 (CL-8, BR-16 withdrawal), ONB-03 (BR-7 warnings, BR-13 closure decisions), CTR-02 (centre suspension, closure and re-opening), ONB-06 (whom to serve), MOD-01 and MOD-07 (centre moderators, rota members), OUT-01 (centre coordinators, outreach approvers), SHD-05 and DNR-04 (second approvers), RPT-05 (physicians covering a site), DNR-09 (staff protection), LCY-01 and, from V1, DNR-05 and DEF-03 (medical lead), USR-06 (console); from V1 PRA-06, CTR-03, CTR-04 and DRV-07.

## 10. Permissions and privacy

| Capability | Who | Source |
|---|---|---|
| Invite, confirm identities, add or change roles, edit scope and end dates, set BR-15 designations and rota membership, suspend, restore, revoke | `centre_admin` within its scope (BR-1) | [00 §4.6 M38] full |
| Full staff view | `centre_admin`; `platform_admin` and `super_admin` (S8, read); `support_agent` (console, read) | M38 |
| Reduced view and coverage | Other centre roles; `regional_coordinator` (V1, own region) | M38 read |
| Identity confirmation for first and recovery administrators, protective suspension and restoration without a centre administrator, last-administrator revocation, recovery invitation, designations of a sole administrator | `platform_admin`, never at a centre where it holds a centre role | M49; [02 §10.3]; BR-1 (d), BR-6 (c), BR-10 (d), (e), BR-12, BR-13, BR-15 (c) |
| Suspend or revoke any assignment | `super_admin` | [02 §10.3.1] |
| Review recovery invitations | `compliance_officer` | M49 read |
| Write and read shift notes | Holders of usable assignments covering the site | Proposed row (Q-4) |
| Ask to be removed | Any holder, for their own assignments | [00 §4.1] rule 9 |

- **Safeguards.** [00 §4.7 SG-2] (nothing on one's own assignments), SG-4 (second factor for every staff role; step-up for actions that add access), SG-5 (no access before the undertaking), SG-6 (scope checked at every action), SG-7 (capability policy above roles), SG-9 (nobody accepts an invitation, undertaking or name check for another person) and SG-13 (every grant audited).
- **Personal data.** Staff names, mobile numbers, positions, identity level, activity dates, second-factor and bot status, undertaking acceptances, reason codes and staff notes, designations, recovery evidence (signed letters and call records), shift-note authorship and texts. ONB-04 holds no health data and no donor data; the BR-19 checks keep identifiers out of shift notes.
- **Legal basis and operator** [00 §5.4 LC-8]. Staff data is processed to perform the agreement between the platform operator and the centre and the staff member's undertaking (PRA-03) under Personal Data Law ZRU-547 (2019) Art. 18 (unverified: the reading ONB-01 section 10 uses; legal names the article in the PRV-04 register, ACC-07 OQ-8). No consent beyond the account's ordinary-data consent is asked (PRV-01). Operator: the platform operator, as for account data under the `OD-14` default; Telegram and SMS gateways are processors. Roles granted here open special data (ZRU-547 Art. 25) and medical secrecy (Health Law 265-I Art. 45), which is why a multi-site centre chooses each scope explicitly (BR-4 (c)) and medical roles need the BR-3 (d) declaration.
- **Retention.** Assignment history, including the expected names, numbers and declarations of cancelled and expired invitations, follows ACC-08 and the audit (PRV-03) because it explains past access to medical records; at MVP none of it is deleted until PRV-04 (V1) sets the schedule. An ACC-06 deletion revokes the assignments but keeps their history as that evidence, and ACC-06 tells the person. Recovery evidence is kept with the centre record as ONB-01 section 10 sets out. Shift notes are deleted under BR-19 (e). Removal requests and name-check results live in the audit.
- **Audit.** The BR-23 events.

## 11. Localization and regional notes

- Staff screens in uz-Latn (default), uz-Cyrl, ru and en (staff English at MVP [03 §8]); Karakalpak with LOC-04 (V1).
- The invitation goes in the language chosen in S2 (uz-Latn by default; English is offered on staff invitations at MVP, ACC-01), with the GSM-7 Latin SMS variant unless Cyrillic is chosen; once the person has an account their own language applies (LOC-01).
- Role and designation names are LOC-03 content starting from the working names of [00 §4.3] and [00 §4.4] ([00 §6.1] UV-1). Russian keeps the service terms регистратор, врач-терапевт and медицинская сестра; role keys are never translated.
- New working terms for LOC-03 and CFG-04: Staff and roles (Xodimlar va rollar / Сотрудники и роли); Invite staff (Xodimni taklif qilish / Пригласить сотрудника); Site coverage (Filiallar qamrovi / Покрытие площадок); Shift notes (Smena eslatmalari / Заметки смены); Confirm identity (Shaxsni tasdiqlash / Подтвердить личность); Ask to be removed (Rolni olib tashlashni so'rash / Попросить отозвать доступ); On leave (Ta'tilda / В отпуске); Medical lead (Tibbiy rahbar / Медицинский руководитель, proposed).
- Names in any script, matched across scripts, apostrophe variants and legacy and revised Latin spellings, but not across the vowel shifts of Russian spellings (LOC-02, [03 §8], [03 U9], [03 U10]); shown as Familiya Ism Otasining ismi; messages use the given name.
- Numbers shown as +998 90 123 45 67 and stored in E.164; landlines refused for invitations [03 §5].
- Dates DD.MM.YYYY; end dates, invitation limits, shift-note days and the quiet-hours window computed in Asia/Tashkent, usable until 23:59 [03 §9].
- Shift notes are shown as written, in the author's language and script, without transliteration.
- Stations often list personal mobiles and email and have low digital maturity [03 §2], and Telegram is the main channel for staff [03 §6], so the staff bot will mostly run on staff members' own phones (inference). Hence immediate revocation (BR-11 (e)), the support route (BR-10 (e)), notices of new administrators and number changes (BR-12 (c), BR-22) and grants that allow every role on one person at a small station (BR-18 (a)).

## 12. Analytics and success metrics

- **Events:** `staff_invited` (roles, scope type, facility type, region), `staff_invitation_resent`, `staff_invitation_withdrawn`, `staff_name_check` (match, waiting, confirmed, withdrawn), `staff_role_added`, `staff_role_changed`, `staff_scope_changed` (widened, narrowed, by system), `staff_end_date_set`, `staff_suspended` (reason, by), `staff_restored`, `staff_revoked` (reason, now or end of day), `staff_removal_requested`, `staff_designation_changed` (type), `staff_rota_membership_changed`, `site_coverage_gap_opened` and `site_coverage_gap_closed` (site, check, duration), `centre_without_admin_started` and `centre_without_admin_ended`, `staff_recovery_invited`, `shift_note_created` (site, notify), `shift_note_refused` (pattern), `shift_note_deleted`, `staff_reinvited_after_wrong_number`, `staff_admin_activation_notified`, `staff_restored_by_platform`, `staff_role_change_not_completed`, `staff_number_change_notified`.
- **KPIs:**
  - the goals of section 2;
  - median days from invitation to active, by facility type;
  - share of invitations accepted within validity;
  - name-mismatch rate (above 5% suggests wrong numbers) and the share confirmed;
  - daily share of active recording sites with full desk and decision coverage;
  - median coverage-gap duration;
  - share of recording sites with two or more second approvers;
  - hours without a usable whole-centre `centre_admin`;
  - median time from removal request to revocation (1 working day or less);
  - dormancy expiries per month (a spike signals weak adoption);
  - shift notes refused for identifiers (should fall after the first month);
  - assignments expired by dormancy within 30 days of a restoration or acceptance (target zero, BR-8 (e));
  - new administrators reported to support as unexpected after the BR-12 (c) notice (target zero; each one is a security incident).

## 13. Acceptance criteria

| # | Covers | Given | When | Then |
|---|---|---|---|---|
| AC-1 | BR-1 (a), BR-5 (d), (e), section 5.2 | A usable `centre_admin`; a new number; `centre_registrar` for site 01 | "Send invitation" with step-up | One `role_assignment.invited`; one ACC-08 invitation naming the centre, role, site, inviter and expiry, without the invited person's name or free text |
| AC-2 | BR-1 (c), E-1 | A `centre_admin` | Invites their own number; adds a role to their own entry | Both refused with "Someone else must do this" |
| AC-3 | BR-1 (b), E-13 | A `centre_admin` limited to site 02 | Grants "Whole centre"; grants site 01; grants `centre_admin` for site 02 | The first two refused; the third created |
| AC-4 | BR-2, BR-5 (a) | S2 | An invitation without a mobile number or without an expected surname and given name | Cannot be sent; no shared or generic account can be created |
| AC-5 | BR-3 (a), (b) | MVP release, a regional station | S2 opened | The eight centre roles offered; `org_lead`, `hospital_dept_user`, `regional_coordinator` and platform roles absent |
| AC-6 | BR-3 (b), BR-16 (b), E-14 | A private plasma centre under the `OD-04` default | S2 opened | `centre_moderator` disabled with "No capabilities at this facility type"; rota membership absent |
| AC-7 | BR-3 (c) | A centre whose stance is engagement layer | `centre_lab` selected | The V1 note and the stance hint shown |
| AC-8 | BR-3 (d), E-15 | `centre_physician` selected | No declaration ticked; then ticked | "Send invitation" disabled; then sent, with the declaration stored with administrator and time |
| AC-9 | BR-4 (a), (c), BR-21 (c) | A centre with sites 01, 02 and a closed 03 | S2 scope chooser opened | Site 03 not offered; no default; at a one-site centre "Whole centre" is preselected |
| AC-10 | BR-4 (b), E-36 | A whole-centre registrar and a registrar limited to site 01 | Site 04 is created | The first covers site 04 at once; the second only after it is added |
| AC-11 | BR-5 (c), E-9 | A person with an active `centre_nurse` assignment | Invited again as `centre_nurse` | Refused with "Already on your staff" and a link to S3 |
| AC-12 | BR-5 (c), E-12 | The daily invitation limit at 50, reached today, one of them a three-role invitation counted once | A 51st invitation; then an "Add role" grant | The invitation refused with "You can invite more people tomorrow" and nothing created; the grant allowed |
| AC-13 | BR-5 (f), E-8 | An invitation resent 3 times today | Resent again | Refused until the next day; expiry unchanged |
| AC-14 | BR-5 (f) | A pending invitation | Withdrawn | `role_assignment: invited → cancelled` with `invitation_withdrawn`; the link stops working |
| AC-15 | BR-5 (g), E-3 | An invitation to a mistyped number | The person at that number answers "This is not me" | Shown as "Declined: wrong number"; a corrected invitation counts toward the daily limit |
| AC-16 | E-11 | One invitation for `centre_registrar` and `centre_moderator` | Only the registrar undertaking is accepted | Registrar `active`; the `centre_moderator` assignment stays `invited` and expires after `role_assignment.invitation_valid_days` |
| AC-17 | BR-6 (b), E-4 | Expected "Karimova Nodira"; declared "Каримова Нодира" | Level 1 reached | Match; acceptance continues |
| AC-18 | BR-6 (c), E-3 | Expected "Karimova Nodira"; declared "Tursunov Jasur" | Level 1 reached | Assignment stays `invited`; the person sees "Your centre administrator will confirm your details"; S7 Task without PINFL or document number |
| AC-19 | BR-6 (a), (d), E-5 | An open "Confirm identity" Task | A `centre_admin` confirms with step-up; in a second case withdraws | Acceptance continues to second factor and undertaking; in the second case `cancelled` and the person told |
| AC-20 | BR-6 (e) | Confirmation still waiting | The validity ends | `role_assignment.expired`; the Task closes; "Invite again" offered |
| AC-21 | BR-6 (f), E-6 | Invited person in `identity_level.under_review` | Opens the link | Acceptance blocked until the review ends |
| AC-22 | BR-7 | A person with an active registrar assignment who accepted the current `centre_moderator` undertaking earlier | "Add role" `centre_moderator` | Created `role_assignment.active` without an invitation; holder told |
| AC-23 | BR-7 | The same person without that undertaking; another person with a suspended assignment | "Add role" for each | The first created `role_assignment.blocked` until accepted; the second refused |
| AC-24 | BR-8 (a) | A registrar limited to site 01 | Site 02 added with step-up | Usable at site 02 from the next action; audit with before and after; holder told |
| AC-25 | BR-8 (a), E-23 | A registrar covering sites 01 and 02 with site 02's day view open | Site 02 removed | The next action at site 02 refused with "Your access changed" |
| AC-26 | BR-8 (b) | End date 31.10.2026 | Time passes | Usable at 23:59 on 31.10.2026; at 00:00 on 01.11.2026 `system` runs `active → expired` |
| AC-27 | BR-8 (c) | An end date set | Brought forward; then removed | Brought forward without step-up; removal asks for step-up |
| AC-28 | BR-8 (d), E-28 | A suspended assignment whose end date has passed | Restore | Refused; revoke and "Grant again" offered |
| AC-29 | BR-9 | A nurse; a physician who is a second approver | The nurse's role changed to `centre_physician` with the declaration; the physician's to `centre_admin` | Physician assignment created `blocked`; the nurse assignment stays until it becomes `active`, then `revoked` with `role_changed` recorded as by that administrator; the new `centre_admin` assignment carries no second-approver designation |
| AC-30 | BR-9 | The same | "End the old role now" | Nurse assignment `revoked` at once |
| AC-31 | BR-10 (a), (b), E-22 | A rota member with two future on-call slots | Suspended with `on_leave` and a return date | `active → suspended`; sessions end; slots freed with MOD-07's Task; holder sees "On leave" |
| AC-32 | BR-10 (c), E-27 | Suspended for 120 days with `role_assignment.dormant_days` at 90 | Day 91; then the return date | Not expired; on the return date a "Restore access?" Task |
| AC-33 | BR-10 (d) | An assignment suspended by `platform_admin` | A `centre_admin` restores it; then a `platform_admin` | Refused; then restored |
| AC-34 | BR-10 (d) | Suspended by a `centre_admin`; a new undertaking version took effect meanwhile | Restored with step-up | `suspended → blocked`; holder told what to accept |
| AC-35 | BR-10 (e) | A support ticket from a usable `centre_admin` with the call-back recorded | A `platform_admin` suspends a registrar | Suspended with the ticket reference; every `centre_admin` told |
| AC-36 | BR-11 (a), (d), (e) | An active registrar | Revoked with `holder_left_centre`, "End now" | No step-up asked; `revoked`; sessions end; the staff bot stops serving the scope |
| AC-37 | BR-11 (a) | An active registrar | "End at the end of today" | End date today with the reason recorded; usable until 23:59; then `expired` |
| AC-38 | BR-11 (b), E-19, E-20 | The only physician of site 01, with donors checked in and physician in charge today | S6 opened | Preview shows the site 01 decision gap, the RPT-05 designation and open-item counts; confirmation still possible |
| AC-39 | BR-11 (b), E-21 | The `centre_admin` assignment carrying the authorised-signatory designation | Revoked | Warning naming ONB-01 BR-17 before confirming; the designation lapses |
| AC-40 | BR-11 (c) | A person with three roles and a pending invitation | "Remove from centre" | Three `revoked` and one `cancelled` in one commit |
| AC-41 | BR-12 (a), (b), E-24 | `centre_admin` A is the only usable one | A tries to revoke themselves; a `platform_admin` revokes A | A refused; the revocation succeeds; "No usable administrator" Task and notices at once |
| AC-42 | BR-12 (b), E-32 | Two `centre_admin`s, one revoked | The other's second factor is reset | `platform_admin` Task at once; it closes when the second factor is enrolled again |
| AC-43 | BR-13 (a), (b), E-26 | A centre with no usable `centre_admin` | A `platform_admin` invites without evidence; then with a signed letter scan and a recorded call | First refused naming the missing evidence; second creates a whole-centre invitation flagged "Recovery", a `compliance_officer` Task and notices to the signatory and official email |
| AC-44 | BR-13 (b), (c) | A first administrator's invitation expired during onboarding | A `platform_admin` re-invites that person; invites themselves | Re-invitation allowed without new evidence; self-invitation refused |
| AC-45 | BR-14, E-25 | A registrar; the only usable `centre_admin` | Each asks to be removed | The registrar's Task goes to the `centre_admin`s; the administrator is first prompted to invite a successor and, declining, their Task goes to `platform_admin`; no state changes; each can cancel; a later revocation uses `holder_left_centre` |
| AC-46 | BR-15 (a), (b) | `centre_admin` A and physician P | A sets "Second approver" on P with step-up | Set; P told; P counted in S4 |
| AC-47 | BR-15 (b), (c), E-40 | Sole usable `centre_admin` A | A sets "Outreach approver" on themselves; then requests it | Refused; "Request designation" Task to `platform_admin`, who sets it |
| AC-48 | BR-15 (a) | Medical lead P1; physician P2 with a whole-centre assignment; physician P3 limited to site 01 | Medical lead set on P2; then attempted on P3 | P1's designation removed in the same commit and both told; P3 not offered |
| AC-49 | BR-15 (e), E-41 | Medical lead P1 | P1's assignment revoked | Designation lapses; "No medical lead" Task to every `centre_admin` |
| AC-50 | BR-16 (a), (c) | A moderating centre; a usable `centre_moderator` without a staff bot link | Marked rota member | Member; "Not reachable in Telegram" shown; MOD-07 can schedule them |
| AC-51 | BR-16 (d), E-22 | A rota member with future slots | Membership removed | Slots freed with MOD-07's Task; holder told |
| AC-52 | BR-17 (a), (b) | Site 01 "Open at go-live"; one usable registrar; the only physician `blocked` on the undertaking | S4 opened; then the physician accepts | CL-8 not "Done" with a decisions gap; then "Done" |
| AC-53 | BR-17 (a), E-32 | The only physician of a site under identity review | Coverage computed | Not counted; decisions gap shown |
| AC-54 | BR-17 (c) | A site with one registrar and one second approver | S4 opened | "Desk" and "Corrections after close-out" warnings; nothing blocked |
| AC-55 | BR-17 (d), E-31 | Active sites 01 and 02 each with one usable registrar; quiet hours 22:00-08:00 | Both blocked by a new undertaking version at 00:00 | Coverage Tasks at 00:00; one notice listing both sites at 08:00; ONB-03 warnings reflect it; a gap caused by a person's revocation at 23:00 is notified at once |
| AC-56 | BR-18 (a) | One account | Granted all eight centre roles | All accepted; no incompatibility refusal |
| AC-57 | BR-18 (c) | P is the site's only physician and no second approver exists | "Second approver" set on P | The warning shows; the acknowledgement is audited |
| AC-58 | BR-19 (a), (c), E-38 | A registrar at site 01 | Writes a note with "12345678901234"; then one with "+998 90 123 45 67" | First refused with the identifier message; second saved only after the tick |
| AC-59 | BR-19 (b), (d), E-39 | A note written yesterday; a registrar limited to site 01 | The author edits it; a `centre_admin` deletes it without a reason, then with one; the registrar writes for site 02 | Edit refused; deletion refused, then done and audited; site 02 refused |
| AC-60 | BR-19 (e) | A note with last day 25.10.2026 and retention 90 days | Days pass | Off the list from 26.10.2026; deleted on 23.01.2027 |
| AC-61 | BR-19 (f), BR-20 (a) | A `support_agent` | Opens the centre's staff in the console | Full view without shift-note texts; the opening audited |
| AC-62 | BR-1 (e), BR-20 (b), (c), E-16 | A nurse at centre A; a physician with roles at centres A and B | The nurse opens S1; A's administrator opens the physician | Nurse sees the reduced view without phones or causes; the administrator sees only A's assignments and A's last activity |
| AC-63 | BR-21 (b) | A centre in `centre.onboarding` | A physician is invited | Allowed; capabilities that publish or take bookings stay refused until go-live |
| AC-64 | BR-21 (d), E-34 | An active centre; one assignment suspended earlier by its administrator | `centre: active → suspended`, then reinstated | All assignments suspended; S1 read-only; a `platform_admin` can revoke a leaver; on reinstatement only the cascade's suspensions return to `active` |
| AC-65 | BR-21 (f), E-35, E-67 | Site 02 closing from 01.11.2026 with the 31.10.2026 close-out unsigned; registrar R only at 02; nurse N at 01 and 02 | Closure scheduled with "Move to site 01" for R; the close-out signed on 02.11.2026 | Scopes unchanged until then; when `site: → closed` runs, R's list becomes site 01 and N loses site 02 through a `system` edit; both audited |
| AC-66 | BR-21 (f) | The same with "End" for R | `site: → closed` runs | R `revoked` with `site_closed`, recorded as by the scheduling `centre_admin` |
| AC-67 | BR-22, E-33 | A staff account merged into another | The merge executes | Assignment `revoked`; administrators told "account merged"; "Grant again" offered for the surviving account |
| AC-68 | BR-23 | Any ONB-04 action | Committed | Audit entry with actor, role and scope used, channel, reason, before and after values and time |
| AC-69 | DP-1, section 8 | Connection lost during "Send invitation" | No confirmation | "Not sent, try again"; nothing shown as sent |
| AC-70 | BR-19 (b) | `shift_note.visible_period_max_days` at 7 | A note gets a first day 10 days ahead; another a period covering 9 days | Both refused naming the limit; a note starting 7 days ahead and covering 7 days is saved |
| AC-71 | BR-5 (b), E-2 | S2 | A landline number +998 71 123 45 67; then a mobile number with an unknown operator code | Landline refused; the unknown code is confirmed once, then accepted |
| AC-72 | E-7 | An invitation to a number whose account is `account.banned` | The validity passes | `role_assignment.expired`; S3 shows "Not accepted" without the cause |
| AC-73 | E-10 | Two `centre_admin`s | Both invite the same number for the same role at the same moment; later both edit one assignment's scope | One invitation created and the other refused with the current state; the second edit refused with "This changed; reload" |
| AC-74 | BR-18 (b), E-17 | The only registrar of site 01, who is also a donor there | They scan their own donor card; S4 opened | Check-in refused with "Someone else must do this"; S4 shows the Desk warning for site 01 |
| AC-75 | E-18 | A nurse who worked on paper on 30.10.2026 and accepted the invitation on 01.11.2026 | Their paper steps are back-entered | Each entry flagged to the `centre_admin`, none accepted silently |
| AC-76 | E-29 | A registrar reports a lost phone | A `centre_admin` suspends with `staff_matter` | Suspended at once without step-up; sessions in the scope end; the later restoration asks for step-up |
| AC-77 | BR-10 (e), E-30 | A centre without a working connection; its `centre_admin` phones support from the verified number | A `platform_admin` suspends a dismissed registrar with the ticket reference | Suspended at once; when the centre is back, its administrator revokes with the order's date in the note |
| AC-78 | E-37 | A centre with `centre_moderator` assignments | CTR-05 removes moderation for its facility type | Assignments keep their state with "No capabilities at this facility type"; rota membership hidden; Task to the `centre_admin` |
| AC-79 | E-42, A3 | A station with a hospital blood department site 03 | The station's `centre_admin` makes the department head `centre_admin` for site 03; the head invites a nurse for site 03, then tries site 01 | Head and nurse invitations created; site 01 refused |
| AC-80 | E-43 | A foreign physician keyed on a passport, with a number ACC-01 accepts | Invited and accepts | Level 1 on the document; the name check runs as for anyone else |
| AC-81 | BR-2, E-44 | Two nurses sharing one desk computer | Each signs in and works in turn | Each action is audited to the person signed in; S1 lists two people, never a shared entry |
| AC-82 | BR-3 (e), BR-5 (c), E-45 | `centre_coordinator`'s undertaking has no version in force | S2 opened; an invitation for it sent without the control | The role disabled with "No undertaking in force for this role"; the invitation refused |
| AC-83 | BR-5 (f), E-46 | An invitation to +998 90 111 22 33 | The invitee signs in with +998 93 444 55 66; the administrator looks for a number edit | "This invitation was sent to another number"; no number edit; after withdrawal a new invitation to the new number can be accepted |
| AC-84 | E-47 | The invited number's binding is `phone_verification.dormant` | Invitation sent; the person then signs in at the Blood Center Portal with that number | S1 shows "Not delivered"; after ACC-05 re-verification the pending invitation opens |
| AC-85 | BR-5 (g), E-48 | A number answered "This is not me" | Invited again without the tick; then with the tick and step-up | First refused; second sent and SAF-03 told |
| AC-86 | BR-6 (c), (d), E-49 | The first administrator of an application prepared on behalf declares a different name | Level 1 reached | "Confirm identity" Task to `platform_admin` only; confirmed in S8 with step-up; acceptance continues |
| AC-87 | BR-6 (d), E-50 | A name check waiting | The inviter edits the expected name | Refused; the Task stays open |
| AC-88 | BR-6 (g), E-51 | An invitation of 26.10.2026 with end date 28.10.2026 | The person tries to accept on 30.10.2026 | "This access period has ended"; `role_assignment.expired` when the validity ends on 02.11.2026 |
| AC-89 | BR-6 (b), E-4, E-5 | Expected "Jo'rayev Shohruh" | Declared "Жўраев Шоҳруҳ"; in another case "Джураев Шахрух" | First a match; second a mismatch with an S7 Task |
| AC-90 | BR-7, E-52 | A registrar whose account is `account.suspended` | "Add role" `centre_moderator` | Refused with "Not possible while this account is restricted" |
| AC-91 | BR-8 (d), E-53 | A suspended assignment with end date 31.10.2026 | 00:00 on 01.11.2026 | Still `suspended`; "End date passed" Task; restoration refused |
| AC-92 | BR-8 (e), E-54 | Suspended on 01.11.2026 after a sign-in that day; `role_assignment.dormant_days` at 90 | Restored on 01.11.2027 | `suspended → active`, not expired; dormancy date 30.01.2028 |
| AC-93 | BR-9, E-55 | A change of role from `centre_nurse` to `centre_physician` on 01.11.2026; the physician undertaking not accepted; validity 7 days | 08.11.2026; later the physician assignment is revoked | "Change of role not completed" Task on 08.11.2026; after the revocation the nurse assignment is usable and no longer marked |
| AC-94 | BR-10 (d), (e), E-56 | `centre_admin` X suspended both colleagues and is the only usable whole-centre administrator | The signatory's signed letter and the independent call are recorded; a `platform_admin` suspends X, then restores the colleagues | All three committed with the references; every `centre_admin` told; without the evidence each action is refused |
| AC-95 | BR-11 (a), E-57 | A suspended registrar | S6 opened; revoked with a note | Only "End now" offered; reason and note stored |
| AC-96 | BR-11 (c) | A `centre_admin` limited to site 02; a person with a whole-centre registrar assignment | S3 opened | "Remove from centre" absent |
| AC-97 | BR-12 (a), (b), E-58 | Whole-centre administrator W and site-limited department head H | A `platform_admin` revokes W | "No usable administrator" Task and notices at once, although H is usable |
| AC-98 | BR-12 (b), E-59 | Centre A approved with its first administrator invited; centre B suspended | Counts computed | No BR-12 Task for either; at B's reinstatement the check runs again |
| AC-99 | BR-12 (c) | Whole-centre administrators A and B; signatory S | A invites C as `centre_admin`; C accepts | B and S told at C's activation with C's name, scope and "granted by A" |
| AC-100 | BR-13 (c), BR-21 (e), E-66 | A centre closed in error: assignments `revoked` and invitations `cancelled` with `centre_unavailable` | Re-opened; a `platform_admin` re-invites the former whole-centre administrator, then another person | Nothing returns and BR-12 (b) fires; the first invitation allowed without new evidence and flagged "Recovery"; the second refused without the BR-13 (a) evidence |
| AC-101 | BR-13 (c) | `centre.onboarding`; the first administrator never accepted | A `platform_admin` invites another person with the signatory's in-app confirmation | Allowed without a recorded call |
| AC-102 | BR-15 (a), (e), E-69 | Medical lead P on a whole-centre assignment; `centre_admin` D limited to site 01 | P's scope narrowed to site 01; "Outreach approver" sought for D | S3 warns, the medical lead goes in the same commit and "No medical lead" opens; "Outreach approver" not offered for D |
| AC-103 | BR-17 (c), E-72 | One usable whole-centre `centre_admin`; a site whose capabilities, read per site, exclude recording donations | S4 opened | "Administration" warning; no Desk, Recording, Decisions or Corrections rows for that site |
| AC-104 | BR-19 (b), E-70, E-71 | `shift_note.notify_per_author_per_day_max_count` at 3; quiet hours 22:00-08:00 | A registrar saves a notified note at 23:00 with the default; on another day a fourth notified note | First notified at 08:00 ("Now" would send at once); the fourth saved without notification and the author told why |
| AC-105 | BR-21 (h), E-64 | A centre in onboarding with two active staff and one invitation | Withdrawal committed (ONB-01 BR-16) | Two `revoked` and one `cancelled` in that commit; S1 read-only |
| AC-106 | BR-21 (d), E-65 | A suspended centre; an invitation sent before the suspension | The invitee opens it | "Your centre is not working on Bedonor at the moment"; still `invited`; expires on schedule |
| AC-107 | BR-22, E-63 | A physician with a usable assignment | Changes their sign-in number through ACC-05 | Assignments unchanged; every `centre_admin` who may act on them told without either number |
| AC-108 | BR-1 (d), E-60 | A `platform_admin` who is also `centre_physician` at centre K | Asked to suspend a registrar at K under BR-10 (e) | Refused with "Someone else must do this" |
| AC-109 | E-61 | An invitation to a 17-year-old | They cannot give the adult tick | No account; the invitation expires |
| AC-110 | BR-22, E-62 | A registrar declines the updated undertaking | Decline recorded in PRA-03 | Assignment stays `blocked`; S3 "Undertaking declined"; the granting administrator's Task; S4 counts them as not usable |
| AC-111 | BR-21 (a) | A centre in `centre.pending_verification` | An invitation is attempted | No "Staff and roles" entry; the invitation refused (BR-5 (c)) |
| AC-112 | BR-4 (c), E-68 | A centre in onboarding without sites | S2 opened | Only "Whole centre", preselected |
| AC-113 | BR-21 (f), E-66 | Site 03 closed with registrar R moved to site 01 | Site 03 re-opened within `site.reopen_window_days` | R's list stays site 01; S4 shows site 03's gaps |
| AC-114 | BR-21 (g) | A registrar limited to site 02 | Site 02 becomes `site.temporarily_closed`, then reopens | Scope unchanged throughout; no coverage-gap notice while closed |
| AC-115 | E-73 | `centre_admin`s A and B | Each suspends the other at the same moment | One suspension committed; the other refused with "Your access changed" |
| AC-116 | Section 6 (usable) | The only physician of site 01 is in `account.locked` for 30 minutes | Coverage computed | Still counted; no coverage-gap Task or notice |
| AC-117 | BR-15 (d) | Today's physician in charge (RPT-05) and an on-call moderator (MOD-07) | A `centre_admin` opens S3 for each | Both designations shown as read-only chips naming the feature that sets them; no edit control |
| AC-118 | BR-20 (d) | A registrar who is also a donor with a deferral at the centre | A `centre_admin` opens the registrar's S3 | No donor, deferral or requester information shown; the donor record stays under DNR-09 BR-26 |

## 14. Open questions

Rows this PRD depends on [00 §5.5] RF-5:

| Row | Behaviour that depends on it | Default assumed | Owner | How the PRD stays changeable |
|---|---|---|---|---|
| `OD-04` | Roles offered at private plasma centres (BR-3 (b)) | Profile only; no request moderation, public need indicator, appeals or donor recruitment unless licensed for it | Ministry / RBTC | CTR-05 policy and override |
| `OD-06` | Rota membership feeds the first escalation step (BR-16) | On-call centre moderator, then regional coordinator, then a platform moderator with the centre notified | RBTC with each centre | MOD-07 rota and timers; roles `centre_moderator`, `regional_coordinator`, `platform_moderator` |
| `OD-13` | Stance hint on `centre_lab` and `centre_inventory` (BR-3 (c)) | Record system for stations without a BECS and for hospital blood departments; engagement layer elsewhere | RBTC with each centre | Centre attribute (ONB-01 BR-10 (c)); roles stay grantable |
| `OD-14` | Operator of staff data (section 10) | Platform operates accounts, requests, pledges, recognition; centres operate medical records, deferrals, results; Telegram, SMS gateways, maps and OneID/MyID are processors | Legal | PRV-04 register |
| [02 §17 OI-12] | Invitation validity, end reminder, dormancy, recertification | [02 §16.8] | ACC-08, PRA-06, USR-03 | Parameters |
| [00 §6.1] UV-1 | Role display names | Working names of [00 §4.3] | Native-speaker and legal review (LOC-03, CFG-04) | Display names are content |
| [00 §6.2] PR-2 | `centre_nurse` offered (BR-3 (a)) | Confirmed by ACC-07 BR-5 | ACC-07 | Access configuration |

Feature questions:

| # | Question | Recommended default | Owner |
|---|---|---|---|
| Q-1 | [01 §14.4] and [02 §7.3.3, §7.4.2, §7.4.3, §8.3.3] name "the centre's medical lead", which [00 §4.4] does not define (LCY-01 OQ-4) | Add the designation Medical lead on a whole-centre `centre_physician` assignment, one per centre, set in ONB-04 (BR-15); fallback to the physician in charge, then the `centre_admin` | Lead product manager with RBTC |
| Q-2 | [02 §10.3.2 inv. 5] says ONB-04 refuses grants that break segregation of duties, while ACC-07 BR-26 allows every centre-role combination | Align inv. 5 with ACC-07: per-action checks only, with the BR-17 and BR-18 (c) warnings at grant time | Lead product manager (owner of 02) with ACC-07 |
| Q-3 | CFG-07 `account_access` lacks a code for long leave and for ending an assignment whose only site closed | Add `on_leave` (per) and `site_closed` (scp); until the change set is approved use `staff_matter` and `holder_left_centre` with a staff note | `platform_admin` through a CFG-07 change set; lead product manager |
| Q-4 | Shift notes need a matrix row [00 §4.6] | New row "Shift notes (ONB-04)": `full` for every centre role within site scope, own edits only, `centre_admin` deletes any; `none` for every other role; ACC-07 assigns the number | ACC-07 |
| Q-5 | Is the name check (BR-6) an ACC-08 acceptance step; does ACC-08 offer "Decline" and "This is not me" on staff invitations (BR-5 (g)); and may the invitation go to the invited number as a [00 §5.1] MS-5 exception like guest claim links (BR-5 (e))? | Yes to all three for centre roles at MVP, with the Task routed to `platform_admin` for first and recovery administrators; ACC-08 may extend the check to `hospital_dept_user` and regional roles; the MS-5 wording is proposed under [00 §1.5] | ACC-08; lead product manager |
| Q-6 | Dormancy counts account sign-ins [02 §10.3.1]: an unused assignment at a second centre never lapses, and one restored after a long suspension would lapse at once | Count from the later of the last sign-in and the last entry into `role_assignment.active` (BR-8 (e)); from V1 also per centre working context (last action there); until ACC-08 decides, S1 shows both dates | ACC-08 with PRA-06 |
| Q-7 | ACC-07's KPIs expect zero centres without an eligible second approver at go-live, but CL-8 does not check it | Extend CL-8 with "one second approver covering each opening site", waivable as CL-8 is | ONB-01 owner with ACC-07 |
| Q-8 | ACC-07 BR-25 names `platform_admin` as grantor of the first centre administrator only. May it also invite a recovery administrator (BR-13), set designations for a sole `centre_admin` (BR-15 (c)) and restore what a `centre_admin` suspended when no other administrator remains (BR-10 (d)); should recovery need a second `platform_admin`; and is a platform role barred from these actions at a centre where it holds a centre role (BR-1 (d))? | Yes to the first three, read as acts of the first-administrator grantor; no second approver for recovery, but a mandatory `compliance_officer` review; yes to the bar | ACC-07 with the `compliance_officer` |
| Q-9 | Foundation additions: the proposed parameters of section 6, including `shift_note.notify_per_author_per_day_max_count`; glossary terms "Shift note", "Site coverage", "On-call rota membership" and "Professional declaration" [00 §1.5] | Adopt as written | Lead product manager |
| Q-10 | Should Bedonor check physicians' and nurses' licences instead of the administrator's declaration (BR-3 (d))? | Declaration at MVP; revisit when a Ministry of Health licence registry can be queried (OPS-03) | Ministry of Health with RBTC |
| Q-11 | When the role changes (BR-9), should the old role stay until the new one is active? | Yes, with "End the old role now" as an option | ACC-08 |
| Q-12 | Hospital blood department staff employed by a hospital that is a separate legal entity: whose agreement and undertaking cover them (A3)? | The station's agreement with the role's undertaking, as ONB-01 Q-2 reads it | Legal with RBTC |
| Q-13 | ACC-07 BR-7 gives a centre-role assignment all sites by default, while S2 preselects nothing at a centre with several sites (BR-4 (c)) | Keep the explicit choice on the grant screen to minimise access to special data (ZRU-547 Art. 25); ACC-07 reads its default as the shape of an assignment, not a screen default | ACC-07 owner |
| Q-14 | [02 §10.3.2 inv. 7] and [02 §9.1.2 inv. 6] count any active `centre_admin`, although a site-limited one cannot act on whole-centre staff | Count usable whole-centre administrators only, and only in `centre.onboarding` once the first was usable and in `centre.active` (BR-12) | Lead product manager (owner of 02) with ACC-08 |
