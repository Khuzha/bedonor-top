# ACC-07 — Role model and permission matrix

| Field | Value |
|---|---|
| Feature ID | ACC-07 |
| Portal | Platform (cross-cutting) |
| Area | Accounts, Identity and Access |
| Priority | MVP |
| Status | Draft |
| Depends on | ACC-01 |
| Related | ACC-03, ACC-05, ACC-08, ACC-09, CFG-06, CTR-03, CTR-04, CTR-05, DNR-09, HOS-02, MOD-07, ONB-01, ONB-04, ONB-05, ONB-06, PRA-03, PRA-06, PRV-02, PRV-03, SAF-04, SCH-07, USR-02, USR-03, USR-04, USR-06, USR-09 |

## 1. Summary

ACC-07 is the authorisation layer of Bedonor. It turns the role catalogue [00 §4.3], the designations [00 §4.4], the permission matrix [00 §4.6] and the segregation-of-duties safeguards [00 §4.7] into one access decision that every portal, both Telegram bots and every background job take at the moment of each action: who the person is, which roles they hold in which scope, which object they act on, what the release, the feature flags, the centre's state and the facility-type capability policy allow, and which safeguard stops them. One account may hold several roles: a registrar who is also the on-call centre moderator [00 P6], a physician who works at two stations, a staff member who also donates or posts a request for a relative. ACC-07 grants nothing itself (invitations and the `role_assignment` lifecycle belong to ACC-08, the grant screens to ONB-04 and USR-03) and does not decide which fields a role sees inside a capability (PRV-02). It confirms or rejects the role proposals of [00 §6.2] and of the PRDs written so far, numbers new matrix rows and owns change control of the matrix (section 14). Reference platforms: the American Red Cross drive portal separates sponsor roles (Blood Program Leader, Account Manager, "Switch Sponsor Group") and requires donor-confidentiality terms before roster access; DonorUA designed separate cabinets for administrators, regional coordinators, blood centres and doctors; the NHSBT donation record carries a separate staff signature for each step; Russia's АИСТ splits registry, physician, laboratory, collection, quarantine, storage and issue modules (inferred in the research); Damu-Sasa lets only licensed professionals place orders.

## 2. Goals and non-goals

- **Goals:**
  - Every action, screen, list, print, export and message send in the three portals, the donor bot, the mini app and the staff bot passes one access decision; before each release every matrix row has an allow test and a refuse test for every role column.
  - Zero actions committed through an assignment that was not usable at commit, and zero self-dealing actions (BR-19), in the monthly audit sample.
  - 100% of audited actions record the role and scope used [00 §4.7 SG-13].
  - Zero centres going live without an eligible second approver covering each opening recording site (with ONB-01, position P-21).
  - Fewer than 3 "cannot access" support tickets per 100 active staff accounts per month from the third month after a region goes live.
  - Every proposal addressed to ACC-07 answered with a position within one release.
- **Non-goals** (owner in brackets): invitations, acceptance, the onboarding checklist and the `role_assignment` lifecycle (ACC-08); the centre staff screen (ONB-04); platform-role administration and the break-glass grant (USR-03); second factor, step-up and sessions (ACC-05); identity levels and their gating matrix (ACC-03, ACC-04); the fields a role sees inside a capability (PRV-02); audit storage and search (PRV-03, OPS-01); undertaking texts and acceptance records (PRA-03); quarterly recertification and anomaly alerts (PRA-06, V1); facility-type caps (CTR-05); feature flags and kill switches (CFG-06); sanctions (SAF-04, USR-04); the on-call rota and escalation timers (MOD-07); organisations (ACC-09), hospital departments (HOS-02) and regional views (CTR-04).

## 3. Users and roles

| Actor | What they do in ACC-07 |
|---|---|
| Every account holder | Receives access decisions; manages their own account under [00 §4.1] rule 9 without any matrix row |
| `guest` [00 role guest] | Public rows only: M01 read, M02 and M03 own, and the read cells of M05, M09, M11 and M41 [00 §4.6] |
| Contextual roles: `donor`, `requester`, `family_proxy` (V1), `team_champion` (V1) | Act on the objects they own or manage (BR-9, BR-10); hold no assignment and accept no undertaking |
| Partner tier: `org_lead`, `event_volunteer` (V1) | Roster access under BR-6 |
| Staff tier: every BCP role, `hospital_dept_user` (V1), `regional_coordinator` (V1), every ADM role | Choose a working context (BR-12); see "My access" (S3) and the reference (S4); declare conflicts (BR-20) |
| `centre_physician` [00 role centre_physician] | The only role that records medical decisions (BR-18) |
| `centre_admin` [00 role centre_admin] | Reads the reference when granting in ONB-04; receives the "No second approver", "No eligible colleague", paused-access and empty-role Tasks |
| `platform_admin` [00 role platform_admin] | Grants the platform roles of BR-25 through USR-03 and the first administrator of each centre |
| `platform_moderator` [00 role platform_moderator] | Acts for a centre only at the platform escalation step (BR-23) |
| `super_admin` [00 role super_admin] | Grants `platform_admin`, `compliance_officer` and `super_admin` with a second super administrator, and break-glass (BR-25, BR-27, BR-28); receives minimum-holder alerts |
| `compliance_officer` [00 role compliance_officer] | Co-approves access configuration versions (BR-31); reads decision records and conflict declarations [00 §4.6 M58]; reviews break-glass and recovery releases |
| `support_agent` [00 role support_agent] | Reads a user's roles and assignment states in the console [00 §4.6 M42]; changes nothing here |
| `system` | Takes every decision |

Personas: [00 P6] (two roles at one site), [00 P7] (medical authority), [00 P8] (delegating without losing oversight), [00 P9] (role juggling at small centres), [00 P10] (night approvals for a centre, acting on behalf). The roles without a persona work from their definitions in [00 §4.3] ([00 §3.1]).

## 4. User stories

1. As a registrar who is also a centre moderator [00 P6], I want one sign-in for both jobs at my site, so that I never switch accounts at the desk.
2. As a station director [00 P8], I want to see what each role may do before I grant it, so that I delegate without losing oversight.
3. As a physician who works at two stations, I want to choose the centre I am working for, so that my work never lands on the other centre by mistake.
4. As a staff member who also donates, I want colleagues to handle my donation, so that nobody can question my record.
5. As a centre moderator who recognises the family behind a request, I want to step aside in one tap, so that someone neutral decides.
6. As the only centre moderator of a small station whose brother posted a request, I want the request to reach someone else automatically, so that the family is not left waiting.
7. As a platform moderator at night [00 P10], I want to approve an urgent request for a closed centre only at the escalation step, recorded as acting for that centre.
8. As a compliance officer, I want every action to name the role and scope used and every matrix change to show before and after, so that I can answer an auditor.
9. As a staff member whose access is paused, I want to see why and what to do, so that I am back at work in a minute.
10. As a super administrator, I want platform-role grants to need two of us, so that one compromised account cannot take over the platform.
11. As the administrator of a one-physician hospital blood department, I want to be told when no second approver exists, so that I appoint one instead of being blocked silently.
12. As a donor, I never want to see staff screens or staff wording, so that the service stays simple and my data stays with the people who need it.

## 5. How it works

### 5.1 Entry points

- Every action in every channel: the decision runs before a screen, list, export, print, bot button or message send is served, and again at commit.
- "Working as" at sign-in to the Blood Center Portal or the staff bot for a person with staff-tier assignments at more than one centre; afterwards in the portal header and the staff bot's menu.
- "My access" in the account menu of the Blood Center Portal and the Admin Portal and, for partner-tier holders (V1), of the web portal.
- "Roles and permissions", linked from the staff screens of ONB-04 ("What can this role do?") and USR-03 and from "My access".
- "Declare a conflict" on moderation, crediting, verification, screening and record items, and on appeals against decisions.

### 5.2 Main flow

One access decision. Example: Nodira [00 P6] holds `centre_registrar` for site A and `centre_moderator` for her station, and approves an urgent request from the staff bot.

1. The action names one matrix row and one object (BR-2); a person who is not signed in reaches public rows only.
2. Release and switches: the row's release is live and no CFG-06 flag or kill switch covers the action for the object's region or centre (BR-4, BR-16).
3. Session and account: a signed-in session on an `account.active` account; actions blocked by a sanction are refused (BR-15).
4. Candidate rights: the person's contextual roles on the object (BR-10) and their usable assignments: `role_assignment.active`, the current undertaking accepted, the identity level met and, for the staff tier, a session confirmed by the second factor (BR-6, BR-13, BR-14).
5. Scope: only candidates whose scope contains the object's home scope remain (BR-8) and, for the staff tier, only those in the working context (BR-12); an `own` cell needs an ownership relation (BR-9).
6. Cell: the highest remaining cell decides; `none` refuses; `read` shows without change controls (BR-3).
7. Caps: the centre's and the site's state and the facility-type capability policy may lower the cell (BR-16, BR-17).
8. Safeguards: medical authority, self-dealing and declared conflicts, four eyes, protective actions, acting on behalf and designations (BR-18 to BR-24).
9. Step-up: when ACC-05 marks the action sensitive, a fresh confirmation is asked.
10. Result: allow, naming the assignment used (BR-11), or refuse with one reason (BR-32). The owning feature commits; the decision is repeated at commit (BR-13); PRV-03 records the assignment used with the action.
11. PRV-02 decides which fields of the allowed object are shown.

### 5.3 Alternative flows

- **A. Several roles at one site.** Rights are the union (BR-11); Nodira moderates and works the desk in one session.
- **B. Assignments at several centres.** The chooser opens at sign-in; queues, lists and searches show the chosen centre; a deep link to the other centre asks to switch first (BR-12).
- **C. Contextual roles.** A person becomes `requester` by submitting or claiming a request or accepting a delegation, `family_proxy` by creating a dependant profile (V1) and `team_champion` by creating a team (V1); the right lasts while the relation does (BR-10).
- **D. After-hours urgent requests.** Under the `OD-06` default the on-call centre moderator acts first, then from V1 the `regional_coordinator`, then a `platform_moderator` acting for the centre with the centre notified ([00 §4.6 M29] note; MOD-07 timers; BR-23).
- **E. Acting on behalf.** `support_agent`, `platform_admin` under CTR-03 (V1) and `org_lead` bookings (DRV-04, V1) act only inside the capabilities that define it (BR-23).
- **F. Break-glass.** A time-boxed platform assignment granted by `super_admin` through USR-03 (BR-28).
- **G. Four-eyes items.** The maker submits; an eligible checker approves; with no eligible checker the item waits (BR-21).
- **H. Centre or site not working normally.** Onboarding, suspended, closed and temporarily closed states cap staff work (BR-17).
- **I. Account restrictions.** Suspension, ban and a deletion request block assignments; deletion, death and merge revoke them ([02 §15.2]); an identity review pauses staff-tier and partner-tier use (BR-14).
- **J. Offline mobile session (V1) and paper.** Decisions on the device use the assignments downloaded with the session and are re-checked at sync; paper steps are back-entered under BR-30.
- **K. No eligible actor.** When the safeguards bar every holder in scope, the item waits marked "No eligible colleague", the granting administrator gets a Task and the owner's escalation path applies (BR-33).
- **L. Staff member as donor or requester.** Own-account and contextual rights work as for anyone; staff rights never reach the person's own records, requests or cases (BR-19).

### 5.4 States and transitions

ACC-07 adds no states and no transitions ([00 §5.5] RF-3). It reads the machines below and changes only the decision.

| State | Effect on the access decision |
|---|---|
| `role_assignment.active` [02 §10.3] | Usable when BR-6 and BR-14 also hold |
| `role_assignment.invited` | Not usable; the invitee sees the invitation (ACC-08) |
| `role_assignment.blocked` | Not usable; "My access" names the precondition to restore |
| `role_assignment.suspended` | Not usable, except the finish-the-day set when the cause is `centre.suspended` (BR-17) |
| `role_assignment.expired`, `role_assignment.revoked`, `role_assignment.cancelled` | Not usable; terminal |
| `account.active` with the flag `restricted` [02 §10.1] | The actions the sanction lists are refused (BR-15) |
| `account.locked` | No sign-in, so no decision is reached (ACC-05) |
| `account.suspended`, `account.banned`, `account.pending_deletion` | Restricted screens per [02 §10.1]; assignments `blocked` by the cascade [02 §15.2] |
| `account.deleted`, `account.deceased` (V1), `account.merged` | No access; assignments `revoked` [02 §15.2] |
| `identity_level.level_0`, `identity_level.level_1`, `identity_level.level_2` [02 §8.4] | Compared with the role and capability minimums (BR-14) |
| `identity_level.under_review` | Counts as level 0 [00 §4.2]; staff-tier and partner-tier assignments unusable (BR-14) |
| `centre.listed`, `centre.pending_verification`, `centre.needs_changes` [02 §9.1] | No centre-role assignment exists; the applicant works only on their own application (row M61, section 14) |
| `centre.onboarding` | Donor-facing and public-facing capabilities refused (BR-17) |
| `centre.active` | No cap |
| `centre.suspended` | Finish-the-day set only (BR-17) |
| `centre.closed`, `centre.archived` | No access; assignments `revoked` [02 §15.4] |
| `site.draft` [02 §9.2] | Preparation only; nothing donor-facing (BR-17) |
| `site.active` | No cap |
| `site.temporarily_closed` | No check-in or new plan; open attendances, close-outs and back-entry continue (BR-17) |
| `site.closed`, `site.archived` | Reading the site's history; while `site.closed`, close-outs of the days up to the closure (BR-17) |

### 5.5 Screens and key UI elements

- **S1 Refusal patterns.** `none`: the control or menu item is absent. Object outside scope, or not existing: one neutral page, "Not found or not available to you", identical in both cases. A signed-in account without staff-tier assignments opening a staff portal: "No access yet", with how to get an invitation (ACC-01). Temporary precondition: the control is disabled or an interstitial gives the fix: "Confirm with your second factor", "Accept the updated undertaking", "Switch to CENTRE to do this", "Waiting for a second approver", "Someone else must do this", "Only a centre physician can record this decision", "Not available until your centre goes live", "This site is temporarily closed", "Not escalated to the platform", "Not available here yet". Staff-tier refusals show a short decision reference for support.
- **S2 Working as.** The centres (and sites) where the person holds usable assignments, with the roles in each; a centre whose assignments the centre cascade suspended is marked "Read only". The choice shows in the portal header and on every staff-bot message; switching is one tap, confirmed when items are open.
- **S3 My access.** Per assignment: role display name, scope, state, end date, designations, accepted undertaking version, second-factor status and, when not usable, what blocks it and how to clear it; the access configuration version in force. Nothing about other people.
- **S4 Roles and permissions.** The version in force and its effective date; the role catalogue (definition, tier, widest scope, minimum identity level, grantor, release); the matrix filterable by role or row, with notes; designations; safeguards; version history with plain-language change summaries. Read-only.
- **S5 Declare a conflict.** Category ("Relative", "Acquaintance", "My own case", "Other"), an optional note of up to 200 characters with a reminder that no medical detail belongs there, and "Step aside", confirmed with "This item is now with your colleagues".
- **S6 Waiting states.** "Waiting for a second approver", naming the eligible roles, never people; "No second approver available. Your administrator has been told"; "No eligible colleague. Your administrator has been told" (BR-33); "Decided by someone else" after a concurrent decision.

S2, S3 and S4 are own-account rights of holders of staff-tier and partner-tier assignments ([00 §4.1] rule 9) and need no matrix row. Empty, loading and error states: S3 and S4 load from the access configuration in force; when it cannot load, S1 shows "Access information is not available, try again" and no action is allowed (BR-13).

Where the decision runs:

| Channel | Rows served | Notes |
|---|---|---|
| Web portal (donor and requester side) | DON rows of `guest`, contextual and partner roles | Never staff rows (BR-29) |
| Donor Telegram bot and mini app | The DON rows their owning PRDs list (BOT-01 to BOT-05) | Same decision as the web |
| Blood Center Portal | BCP rows, and the cells of centre roles in ADM rows where the owning PRD shows them there | Working context required (BR-12) |
| Staff bot (ONB-06) | Only the actions ONB-06 lists | Same audited operation; stops at once when a role ends |
| Admin Portal | ADM rows; regional views from V1 | No working context except the region (BR-12) |
| SMS keywords (V2, BOT-06) | Own-account and donor rows only | Never a staff action |
| Desk and paper | Staff act for the person under their own roles | Back-entry under BR-30 |

## 6. Business rules

**Configuration**

- **BR-1 One access configuration.** The role catalogue, designations, matrix rows and notes, and safeguards of [00 §4], as amended by the positions of section 14, form one versioned access configuration with an effective date and time (Asia/Tashkent). Every portal, bot and background job reads the version in force; no feature keeps its own role list or permission check. At MVP it is seeded configuration [00 §2.15 Seeded configuration] without an in-product editor (OQ-5) and changes only under BR-31.
- **BR-2 A row for every action; default refusal.** Every user-facing action, screen, list, print, export, message send and bot button belongs to exactly one matrix row, named by its owning PRD. An action without a row is refused for everyone, platform roles included, and recorded as a configuration defect. Hiding a control never replaces the decision: an action sent without its control is refused exactly as if the control were shown. Own-account rights ([00 §4.1] rule 9) and reference data read through a picker inside an allowed capability need no row of their own.
- **BR-3 Cells and notes.** `full`, `own`, `read` and `none` mean what [00 §4.6] says; `read` shows the object in the form PRV-02 allows the role, without change controls. A note qualifies its row in one of two ways only: it narrows a cell, or it grants a named sub-action to a role whose cell is lower (for example the M37 milestone handover by `centre_registrar`, or the M35 shortage draft by `centre_inventory`). Such a grant covers only the sub-action the note names; in every other respect the narrower of note and cell applies.
- **BR-4 Releases.** A row marked V1 or V2 is `none` for everyone until its release ships and CFG-06 enables it. A role is available only from its release: `org_lead`, `event_volunteer`, `family_proxy`, `team_champion`, `hospital_dept_user`, `regional_coordinator` and `platform_analyst` from V1, the others from MVP. `centre_lab` is grantable at MVP and uses only its MVP cells (M15, M34) until V1.

**Roles, tiers and scopes**

- **BR-5 Confirmed keys.** ACC-07 confirms `centre_nurse` ([00 §6.2] PR-2), `super_admin` (PR-3, with BR-26 and BR-27), `platform_analyst` (PR-4), `compliance_officer` (PR-5), identity level 1 for `team_champion` and level 2 for `super_admin` once ACC-04 is live (PR-1; level 1 is accepted until the access configuration version that switches the requirement on, published with its effective date). The PR-1 gates for pledging, certificates and Faxriy counting are confirmed jointly with ACC-03, which enforces them ([02 §17 OI-18]). The retired names and codes of [00 §2.17] and [00 §4.5] never appear in configuration, interfaces, exports or reports.
- **BR-6 Tiers and usable assignments.** Each role has one tier:
  - default: `guest`;
  - contextual: `donor`, `requester`, `family_proxy`, `team_champion`; no assignment and no undertaking;
  - partner: `org_lead` and `event_volunteer` (V1); before any roster access, identity level 1, the role's current undertaking (PRA-03), for `org_lead` the organisation's verification (USR-05), and a step-up confirmation (ACC-05) per roster session (per shift and device for a volunteer); no enrolled second factor and no PRA-06 recertification;
  - staff: every BCP role, `hospital_dept_user` (V1, also needing the department's verification, HOS-02), `regional_coordinator` (V1) and every ADM role; the catalogue's identity level, the current undertaking, an enrolled second factor with the session confirmed by it and, from V1, quarterly recertification ([00 §4.1] rule 8; [00 §4.7 SG-4, SG-5, SG-6]; [02 §10.3.2] invariants 1, 2).

  An assignment is **usable** when it is `role_assignment.active`, its current undertaking is accepted, the role's identity level is met, the account is `account.active` with an identity level other than `identity_level.under_review`, and its tier's other preconditions above hold. Statuses (prospective, first-time, lapsed, regular, Faxriy or rare donor, deferred, verified) and the ambassador designation change what a person sees and is offered and never grant a permission ([00 §4.1] rule 5).
- **BR-7 Assignment shape and scope.** One assignment gives one role in one scope ([02 §10.3]). Scope types: self; one object (event, shift, request, dependant, team); organisation; hospital department; sites of one centre; a whole centre; one region of [03 §3]; national. The catalogue scope of [00 §4.3] is the widest allowed. An assignment may be narrower, for example two of a centre's four sites, or one event of the centre for a centre role (the event-scoped `centre_nurse` of DRV-07 BR-3, V1), and is never wider. A centre-role assignment always names its centre and either "Whole centre", which covers every current and future site, or a list of its sites (ONB-04).
- **BR-8 Home scope of objects.** Each object has a home scope; site-level capabilities check the assignment's sites, centre-level ones its centre.

| Object | Home scope |
|---|---|
| Appointment, walk-in intent, queue ticket, attendance, screening, donation record, adverse reaction, slot template, stock and units, close-out | The site where it happens |
| Staff donor record | Each related centre (DNR-09 BR-2); site-bound sections follow the visit's site |
| Deferral | The issuing centre; other centres see only the `OD-05` view |
| Request | The responsible centre (a transfer changes it, TRS-02); a crediting centre for its own credits (`OD-01`) |
| Replacement case | The case centre; crediting centres for their own credits |
| Broadcast, call list, shortage declaration | The centre, or the region or the nation for regional and national ones ([02 §14.2], [02 §14.3]) |
| Event, mobile session (V1) | Its centre and site; the host organisation for the host's rows |
| Centre profile, sites, settings, staff, rota, shift notes, KPIs | The centre; shift notes the site |
| Regional dashboards and lists (V1) | The region where the centre is seated (CTR-01) |
| Hospital department (V1) | The department; its serving centre for centre cells |
| Users, sanctions, configuration, content, analytics | National |

- **BR-9 Ownership.** An `own` cell is met only by these relations, read live from the object.

| Object | Owner or manager |
|---|---|
| Own account, profile, history, documents, recognition | The holder |
| Request | Its requester: the author, the guest who claimed it, an accepted delegate; for organisation or department requests, each `org_lead` of the organisation or `hospital_dept_user` of the department |
| Pledge, appointment, intent, queue ticket | The donor holding it, or the `family_proxy` for a dependant |
| Dependant profile (V1) | The `family_proxy` who manages it |
| Team, virtual campaign, donor-created event (V1) | Its `team_champion` or creator; the requester for a "for a patient" team |
| Organisation, its drives and event rosters (V1) | Its `org_lead`s; members for their own membership and shifts |
| A shift's desk roster (V1) | That shift's `event_volunteer` while the shift runs (DRV-08 BR-15) |
| Hospital department, its requests and cases (V1) | Its `hospital_dept_user`s |
| Staff entry before the close-out | The staff member who made it (M20) |
| Recall task | The `centre_coordinator` it is assigned to, without the medical reason (M24) |
| Complaint about a centre (V1) | That centre's `centre_admin`s (M42) |
| Centre application | Its applicant (M61) |
| Shift note | The staff member who wrote it (M63) |

- **BR-10 Contextual roles.** They arise and end with the relations of BR-9 and need no assignment, except organisation leads invited by an existing lead and event volunteers with roster access, which are assignments ([02 §10.3]). When the relation ends (delegation withdrawn, team handed over, dependant claimed), the right ends at the next action.
- **BR-11 Union and the assignment used.** A person's rights are the union of their contextual roles and usable assignments. When several allow an action, the decision names one, in this order: inside the working context; the highest cell (`full`, then `own`, then `read`); the narrowest scope; the earliest grant. PRV-03 records that role and scope with the action.
- **BR-12 Working context.** A person with staff-tier assignments at more than one centre works for one centre, and optionally one site, at a time in the Blood Center Portal and the staff bot; in the Admin Portal a person with regional assignments for several regions chooses one region. Queues, lists, searches, counters and staff-bot messages show only the context. An action on an object of another centre is refused with "Switch to CENTRE to do this", even when another assignment covers it; a notification deep link switches after confirmation. A centre whose assignments the centre cascade suspended is offered as "Read only" with the BR-17 finish-the-day set. Each switch is audited. National platform roles have no context.
- **BR-13 Checked at every action.** The decision is repeated at commit against the state at that moment ([02 R-4]; [00 §4.7 SG-6]): an assignment revoked, expired, blocked or suspended after the page loaded refuses with "Your access changed", and committed actions stand ([02 §10.3.2] invariant 6). Menus and counters may be stale for display; commits never are. When an assignment stops being usable, sessions in its scope end and the staff bot stops serving it at once. An assignment with an end date is usable until 23:59 Asia/Tashkent on that date ([02 R-5]). When the access configuration cannot be read, nothing is allowed.
- **BR-14 Identity level.** The role's catalogue minimum and the capability's minimum (ACC-03) are checked at every action. `identity_level.under_review` counts as level 0 [00 §4.2], so the account's staff-tier and partner-tier assignments cannot be used while it lasts; the assignment state does not change. The holder sees "Your identity is being checked", the granting administrator of each affected scope gets a Task, and USR-02 treats the review as a priority within `identity_level.review_sla_working_days` [02 §8.4.3] (OQ-3). A foreigner keyed on a document number at level 1 (ACC-03) meets every level-1 minimum.
- **BR-15 Account state and sanctions.** Only an `account.active` account uses roles. The [02 §15.2] cascades block assignments on suspension, ban and a deletion request and revoke them on deletion, death and merge. The flag `restricted` refuses exactly the actions its sanction lists (SAF-04); these are donor and requester actions, so staff-tier work continues unless the assignment itself is suspended (ACC-08). A restriction never stops a person donating as an unplanned walk-in ([02 §15.1] CS-6).

**Caps and safeguards**

- **BR-16 Caps above roles.** Cells are lowered, never raised, by the release (BR-4), CFG-06 flags and kill switches, the centre's and the site's state (BR-17) and the facility-type capability policy with any per-facility override (CTR-05) [00 §4.7 SG-7]. Kill switches apply to platform roles too. A grant is refused when the policy leaves the role no capability at that centre, for example `centre_moderator` at a private plasma centre under the `OD-04` default; when a policy change does this to existing assignments, they stay, "My access" shows "No capabilities at this facility type" and the `centre_admin` gets a Task.
- **BR-17 Centre and site state.**
  - `centre.listed`, `centre.pending_verification` and `centre.needs_changes`: no centre-role assignment exists; the applicant works only on their own application (M61).
  - `centre.onboarding`: staff prepare what the ONB-01 checklist needs; capabilities that publish, message donors or the public, receive requests or take bookings are refused with "Not available until your centre goes live".
  - `centre.suspended`: the cascade suspends the assignments in scope ([02 §15.4]) and the decision allows only the finish-the-day set: reading the rows the role holds; until 23:59 on the suspension day, outcomes and donation recording for donors checked in before the suspension (M19) and that day's close-out (M36); contact-log entries for donors with plans at the centre (M16); and the authorised signatory's acceptance of a pending agreement version (PRA-03 BR-10; position P-27).
  - `centre.closed` and `centre.archived`: nothing; assignments are `revoked`.
  - `site.draft`: only the preparation rows that the ONB-01 checklist and ONB-03 name (settings, slot templates, staff scopes, stock baseline), for the roles that hold them, and `platform_admin` on the centre's behalf where ONB-01 or, from V1, CTR-03 allows it; nothing donor-facing or public.
  - `site.temporarily_closed`: attendances opened before the closure finish, the close-out runs and earlier days can be back-entered and read; no check-in or new plan at the site (ONB-03).
  - `site.closed`: reading its history and completing the close-outs of the days up to the closure; `site.archived`: reading only.
- **BR-18 Medical authority** [00 §4.7 SG-1]. Accepting, deferring, referring, overriding a rule, reinstating, deciding on positive results and qualifying donors for programmes are allowed only to a `centre_physician` with a usable assignment covering the visit's site, never through a designation, break-glass, acting on behalf or another person's back-entry. This follows Ministry of Health Regulation 2556 (registered 15.01.2014, amended 2016 and 2022) Art. 21, under which the examining physician decides suitability ([01 §1.6]); overrides record the physician, reason, date and rule ([01 §1.5] R-OVR-02). The rules engine and the donor's self-assessment stay advisory ([02 R-11]).
- **BR-19 No self-dealing** [00 §4.7 SG-2], confirmed and extended under [00 §6.2] PR-9. Whatever the role, the system refuses:
  - (a) check-in, screening, recording, correction, crediting, verification or document issue for the actor's own donor or ledger record, or for a dependant they manage;
  - (b) moderation, crediting, transfer, closure or case work on a request or replacement case where the actor is the requester, a delegate or the contact person (same phone number), holds a pledge on it, or was recorded for the case as a relative replacement donor;
  - (c) opening their own staff donor record (DNR-09 BR-1) or their own account in the support console (USR-06);
  - (d) granting, changing, suspending or revoking their own assignments or designations;
  - (e) approving, verifying or recording a review of anything they made, edited or recorded, including an application or go-live they prepared, applied for or signed (ONB-01 BR-8 (g), BR-13 (c)), content they edited (CNT-01 BR-11) and a death report they recorded (DNR-09 BR-21);
  - (f) deciding an appeal against a decision they took or that a centre where they hold a role took.

  Links use the account, the PINFL or document number and the phone, never a name alone. The item stays in the queue for others; the actor sees "Someone else must do this".
- **BR-20 Declaring a conflict.** On any item of a kind BR-19 covers, a staff-tier holder may "Declare a conflict" for a link the system cannot see (a cousin, a neighbour): the item leaves their queue, stays barred to them and returns to others, and the declaration is audited. It never counts against the person; the `centre_admin` sees only a monthly count per staff member (OQ-10).
- **BR-21 Four eyes** [00 §4.7 SG-3], confirmed and generalised under PR-9. Where an owning PRD requires a second person, the checker holds a usable assignment of the role that PRD names, is not the maker, did not edit that version, and confirms with step-up; the approval covers that exact version. The items are: reversals after the close-out (SHD-05, DNR-04); national and above-threshold broadcasts (NTF-05); disclosures (PRA-04, V1); changes to rule profiles, catalogues, templates, reference data, reason codes, badges, the centre registry and announcements; centre rule values, approved by a `centre_physician` of the centre (ONB-05, P-24); legal-text and undertaking versions, where a `super_admin` may be the checker (PRA-03, P-26); platform-role grants. With no eligible checker the item waits with "No second approver available" and a Task goes to the granting administrator of the scope (`centre_admin`; `super_admin` for platform items). The system never waives the second person; this replaces the single-administrator fallback of ONB-01 BR-8 (g). Of two concurrent decisions the first committed wins.
- **BR-22 Protective and emergency actions.** One person acts alone only where the owning PRD defines it: takedowns and closures of harmful content, kill switches (CFG-06), solo emergency announcements (CNT-02 BR-7), and the logged override of the contact budget by `platform_admin` for national scope or by `centre_admin` for the centre's own budget, with `super_admin` notified ([00 §4.7 SG-12], confirmed). Each needs step-up and a reason, is flagged and is reviewed afterwards as its owner specifies.
- **BR-23 Acting on behalf** [00 §4.7 SG-9]. Only through the capabilities that define it: the USR-06 console, the ONB-01 preparation, the `OD-06` platform step of MOD-07, and from V1 CTR-03 and DRV-04. A `platform_moderator` approves, rejects or asks for information on a centre's request only once MOD-07 or TRS-02 has escalated it to the platform, and the centre is notified; before that the M29 right is reading, and transfers follow TRS-02. The action is recorded "on behalf of" with the subject and a reason, and never records a consent, a medical decision, a new pledge, an undertaking or a role acceptance for another person; withdrawing a pledge or cancelling an appointment at the person's request is allowed ([02 §4.1], [02 §6.1]).
- **BR-24 Designations** [00 §4.4]. A designation is set by the grantor of its role in that scope unless the owning feature names another setter (MOD-07 rota, RPT-05 physician in charge, PRA-03 authorised signatory, NTF-05 broadcast co-approver, GMA-08 evidence reviewer). For a centre's only usable `centre_admin`, a `platform_admin` sets the designations on that assignment at the holder's request, as grantor of the first centre administrator (ONB-04, P-22). A designation works only while its assignment is usable and inside its scope, adds one duty check to its rows (close-out sign-off needs the physician-in-charge designation for that site and date) and grants nothing else. From V1 the authorised signatory also submits the centre's Faxriy nominations (RPT-03, position P-17). The proposed Medical lead (P-23) follows the same rules once [00 §4.4] adopts it.

**Granting**

- **BR-25 Grant authority.** Grants follow [00 §4.3] "Granted by" and [02 §10.3]: `centre_admin` for centre roles in its own centre (a site-limited `centre_admin` only inside its own sites, ONB-04) and, from V1, `hospital_dept_user` for departments its centre serves; `platform_admin` for the first centre administrator, `regional_coordinator`, `hospital_dept_user` without a serving centre, `platform_moderator`, `support_agent` and `platform_analyst`; `super_admin` for `platform_admin`, `compliance_officer` and `super_admin`, with a second `super_admin` approving (BR-21), and for break-glass; `org_lead` or `centre_coordinator` for event volunteers with roster access (V1). A grantor grants only inside their own scope and never to themselves. Grants stay valid when the grantor leaves and are listed in the next access review (PRA-06, V1).
- **BR-26 Incompatible roles.** Refused at grant: `compliance_officer` together with `super_admin` or `platform_admin`, because the compliance officer reviews administrators' access; `super_admin` together with any other platform role, because it carries no day-to-day duties (OQ-1). Every other combination is allowed and controlled per action by BR-18 to BR-21, so one person may hold every role at a small site; ONB-04 warns at grant time when one person would hold both sides of a safeguard at a site, without refusing (P-20).
- **BR-27 Minimum holders.** A centre keeps at least one usable `centre_admin`: only a `platform_admin` revokes the last one, and doing so opens a Task to restore an administrator ([02 §10.3.2] invariant 7). The platform keeps at least `role_assignment.super_admin_min_count` (proposed) usable super administrators. A revocation is never refused for this reason, but falling below the minimum alerts the remaining super administrators and the `compliance_officer`, and only the recovery procedure may then add one: a configuration release under the platform operator's written authorisation signed by its director, audited and reviewed by the `compliance_officer` (OQ-2). The first super administrators are created the same way at launch.
- **BR-28 Break-glass** [00 §4.7 SG-10]. Granted only by `super_admin` through USR-03 with a written justification; it gives the cells of one named platform role other than `super_admin` and `compliance_officer`, in national scope, for `role_assignment.break_glass_hours`, with a review Task for the `compliance_officer` due within `role_assignment.break_glass_review_working_days` ([02 §10.3]). Every action under it is flagged break-glass. It never gives medical rows (BR-18).

**Channels, offline, change control and gaps**

- **BR-29 Channel binding.** A row is served only in the channels its owning PRD lists. The donor bot, the mini app and SMS keywords (V2) never serve BCP or ADM rows; the staff bot serves only the actions ONB-06 lists; ADM rows are served in the Admin Portal.
- **BR-30 Offline and paper.** From V1 a mobile session downloads each team member's usable assignments for the session's site (SCH-07); offline actions are checked against them and re-checked at sync against the assignment's state at the recorded device time, and actions after a revocation, expiry or block go to the SCH-07 conflict queue for the `centre_admin`. A paper step entered later ([00 §5.3] DP-6) records the staff member who did it, as written on the paper, and the person entering it needs their own usable assignment. It is accepted at once only if the performer's assignment covered that site and role at the original time; otherwise it waits as "Performer not covered" until a `centre_admin` accepts it with a reason or rejects it. A medical decision is never accepted that way: a usable `centre_physician` of the site confirms the paper decision under their own assignment, naming the deciding physician as written (BR-18).
- **BR-31 Change control.** A PRD that needs a role, row, note or safeguard change proposes it [00 §1.5]; the ACC-07 owner records a position (section 14); the lead product manager updates [00 §4]; the new access configuration version is approved by the lead product manager and the `compliance_officer`, and by the RBTC for rows M17 to M25 (OQ-6), and is audited with before and after values (PRV-03). A version that narrows rights applies at publication; one that widens rights applies at its effective date. Holders of changed rows are told once per version (section 9).
- **BR-32 Refusals.** S1 applies. A refusal for an object outside scope is indistinguishable from "not found". Staff-tier refusals and refused object links are recorded (PRV-03); repeated refused links from one account feed SAF-03 and, from V1, the PRA-06 anomaly alerts. Donors and guests never see staff screens or staff wording.
- **BR-33 No eligible actor.** When medical authority, self-dealing, declared conflicts, four eyes or a required designation (BR-18 to BR-21, BR-24) leave no usable holder of the row in the item's scope, the item is never forced on a barred person and never waived. It stays in its queue marked "No eligible colleague", the granting administrator of the scope gets one Task per item kind and day, and the owning feature's path applies: a request follows the MOD-07 and TRS-02 escalation (for an urgent one, the `OD-06` steps); a four-eyes item waits under BR-21; a staff member's own donation waits for another usable `centre_physician` or happens at another site. The administrator resolves the gap by granting or designating another person (ONB-04, USR-03).
- **BR-34 Retiring, renaming or splitting a role.** A version that renames a role key moves every assignment to the new key in the same publication, without new acceptance unless PRA-03 issues a new undertaking version, and adds the old key to [00 §2.17]. A version that retires or splits a key (as the inventory's single physician role became `centre_physician` and `centre_nurse`) names the successor keys; granting administrators re-grant before the effective date, and assignments still holding the retired key are then `revoked` with a code of the CFG-07 `account_access` family and notices to the holder and the grantor (section 9). No assignment changes its rights silently.

Parameters. Existing parameters keep their values in their home sections ([00 §5.5] RF-2); the new one is proposed for [02 §16.8] (OQ-11) and is seeded configuration at MVP.

| Parameter | Default | Who can change | Used in |
|---|---|---|---|
| `role_assignment.super_admin_min_count` (proposed) | 2 | Access configuration release (BR-31) | BR-27 |
| `role_assignment.break_glass_hours`, `role_assignment.break_glass_review_working_days` [02 §16.8] | As [02 §16.8] | USR-03 | BR-28 |
| `role_assignment.dormant_days`, `role_assignment.end_reminder_days`, `role_assignment.invitation_valid_days` [02 §16.8] | As [02 §16.8] | ACC-08 (dormancy with PRA-06) | BR-13, section 5.4 |
| `role_assignment.recertification_days` [02 §16.8] | As [02 §16.8] (V1) | PRA-06 | BR-6 |
| `identity_level.review_sla_working_days` [02 §8.4.3] | As [02 §8.4.3] | ACC-03 with USR-02 | BR-14 |

| Setting (not a parameter) | MVP seed | Who can change |
|---|---|---|
| Access configuration version 1 | [00 §4] as amended by the positions of section 14 | Change control (BR-31) |
| Rows numbered by ACC-07 | M61 (MVP), M62 (V2), M63 (MVP), section 14 | Change control |
| Incompatible role pairs | As BR-26 | Change control |
| Rows needing the RBTC's co-approval | M17 to M25 | Change control |

## 7. Data

| Field | Type | Required | Validation / allowed values | Notes (PII? visible to whom?) |
|---|---|---|---|---|
| Role key | Text, snake_case | Yes | A key of [00 §4.3]; never a retired name [00 §2.17] | Not personal; S4 readers |
| Role display name | Text per locale: uz-Latn, uz-Cyrl, ru, en | Yes | LOC-03 content | S4 readers |
| Tier | Enum: `default`, `contextual`, `partner`, `staff` | Yes | BR-6 | S4 readers |
| Widest scope | Set of the scope types of BR-7 | Yes | From [00 §4.3] | S4 readers |
| Minimum identity level | Enum `0`, `1`, `2`, with the flag "2 once ACC-04 is live" | Yes | [00 §4.2] | S4 readers |
| Granted by | Set of role keys, or `contextual` | Yes | BR-25 | S4 readers |
| From release | Enum: MVP, V1, V2 | Yes | BR-4 | S4 readers |
| Incompatible with | Set of role keys | No | BR-26 | S4 readers |
| Successor keys | Set of role keys, for a retired or split key | When retired | BR-34 | S4 readers |
| Matrix row | ID `M` plus two digits; name; features; portal; object level (`account`, `object`, `site`, `centre`, `region`, `national`); release; channels | Yes | BR-2, BR-8, BR-29 | S4 readers |
| Matrix cell | Enum `full`, `own`, `read`, `none` per row and role | Yes | BR-3 | S4 readers |
| Row note | Text with rule references; kind `narrows` or `grants sub-action` | No | BR-3 | S4 readers |
| Access configuration version | Number; effective from (date and time, Asia/Tashkent); changes per row, role, note or safeguard; source proposals; approvers; published at | Yes | BR-31 | Platform roles; summaries in S4 |
| Assignment scope (on the ACC-08 `role_assignment` record) | Scope type; centre; "Whole centre" or site list; region code (SHD-01); organisation; department; object reference | Yes | BR-7; inside the grantor's scope (BR-25) | Personal (staff). Holder (S3); scope administrators (M38, M49); `support_agent` read (M42) |
| Working context | Per session: centre, optional site or region; chosen at | For multi-centre staff | Only where a usable or finish-the-day assignment exists | Personal. Holder; audit |
| Conflict declaration | Actor; row and object; category `relative`, `acquaintance`, `own_case`, `other`; note of up to 200 characters; time | Yes, note optional | The note is checked with the SAF-05 patterns for phone numbers and health terms | Personal. `compliance_officer` (details); `centre_admin` (monthly count) |
| Decision record | Actor; contextual role or assignment used; row; object reference; result; refusal reason; flags (on behalf of, with the subject; break-glass; recorded offline; entered from paper; performer not covered); channel; time; configuration version; decision reference | For audited actions, staff-tier refusals and refused object links | — | Personal. Readers of M58 |
| Refusal reason | Enum: `feature_unavailable`, `sign_in_required`, `account_restricted`, `identity_level`, `no_access`, `assignment_not_usable`, `undertaking_pending`, `second_factor_required`, `step_up_required`, `working_context`, `centre_state`, `site_state`, `capability_policy`, `medical_authority`, `segregation_of_duties`, `second_approver_required`, `not_escalated` | On refusal | The first failing step of 5.2 | Text per locale from LOC-03 |
| Decision reference | 8 characters, letters and digits | On staff-tier refusals | Unique per decision | Shown to the holder; support finds the record (M42) |
| Queue marker | Enum: `no_second_approver`, `no_eligible_colleague` | When BR-21 or BR-33 applies | Cleared when an eligible person exists | Holders of the row in scope; `centre_admin` |

Reference data: the role catalogue, designations, matrix and safeguards [00 §4]; facility types and the capability policy (CTR-05); flags and kill switches (CFG-06); regions (SHD-01, [03 §3]); centres, sites and their states (CTR-01, ONB-01, ONB-03); organisations (ACC-09, V1); hospital departments (HOS-01, HOS-02, V1); undertaking versions (PRA-03); the CFG-07 `account_access` reason codes.

## 8. Edge cases and error handling

| # | Scenario | Expected behaviour / business handling |
|---|---|---|
| EC-1 | Assignment revoked, expired, blocked or suspended between page load and save | Refused with "Your access changed"; nothing committed; the page reloads with current rights (BR-13) |
| EC-2 | Two centre moderators approve one request, or two checkers one change, at once | First committed wins; the other sees the current status ([02 R-4], BR-21) |
| EC-3 | Physician with assignments at two stations opens a deep link to the other station's item | Context switch confirmed first; declined means refused (BR-12) |
| EC-4 | Registrar scoped to site A asked to help at site B | "Not found or not available to you"; the `centre_admin` adds site B in ONB-04, effective at the next action (BR-7, BR-8) |
| EC-5 | Staff member donates at their own centre | Colleagues check in, screen, record and credit; the member's own attempts are refused (BR-19 (a)) |
| EC-6 | A centre moderator's cousin posts a request the system cannot link | The centre moderator declares a conflict (BR-20) |
| EC-7 | A centre moderator is the contact person of a request (same phone) | The request never reaches their queue; a direct link refuses (BR-19 (b)) |
| EC-8 | One-physician site needs a reversal after the close-out | "No second approver available"; Task to the `centre_admin`, who appoints a second approver; nothing is waived (BR-21) |
| EC-9 | Only one usable `platform_admin` when a change awaits a checker | The change waits; `super_admin` gets a Task (BR-21) |
| EC-10 | A staff member's account is suspended under a donor sanction | Assignments `blocked` by the cascade; donating as a walk-in still possible; back to `active` when the suspension ends if nothing else lapsed ([02 §15.2]) |
| EC-11 | A staff member has a cooling-off on pledging | Pledging refused on donor surfaces; desk work unaffected (BR-15) |
| EC-12 | Staff identity goes to `identity_level.under_review` mid-shift | Next staff action refused; Task to the granting administrator; the queue passes to colleagues (BR-14) |
| EC-13 | A new undertaking version takes effect mid-shift | Next action asks "Accept the updated undertaking"; open items go back to their queues meanwhile ([02 §10.3]) |
| EC-14 | Second factor reset | Every staff-tier assignment `blocked` until re-enrolled; partner-tier access continues with step-up (BR-6) |
| EC-15 | Centre suspended at 11:00 with donors in the chairs | Finish-the-day set until 23:59; no new check-ins, approvals or bookings (BR-17) |
| EC-16 | Centre closed | Every assignment revoked; the staff bot stops; documents stay verifiable (BR-17, [02 §15.4]) |
| EC-17 | Grant of `centre_moderator` at a private plasma centre under the `OD-04` default | Refused with "No capabilities at this facility type" (BR-16) |
| EC-18 | Capability policy lowered later for a facility type | Assignments stay with the empty-role notice; Task to the `centre_admin` (BR-16) |
| EC-19 | Kill switch turned on during an incident | Covered actions refused for every role, platform roles included; uncovered actions continue (BR-16) |
| EC-20 | `centre_admin` tries to grant a role at another centre, a platform role or a role to themselves | Refused (BR-25, BR-19 (d)) |
| EC-21 | The grantor leaves the centre | Their grants stay and appear in the next access review (BR-25) |
| EC-22 | `super_admin` tries to make a `platform_admin` the `compliance_officer` | Refused as incompatible (BR-26) |
| EC-23 | A super administrator leaves and one remains | Revocation succeeds; alerts go out; only the recovery procedure adds one (BR-27) |
| EC-24 | Break-glass ends during an action | Commit refused; the review Task is due (BR-28) |
| EC-25 | Last `centre_admin` of a centre leaves | Only `platform_admin` revokes; a Task to restore an administrator opens (BR-27) |
| EC-26 | Role of a later release (`org_lead` at MVP) in a grant form | Not offered; a direct request refused (BR-4) |
| EC-27 | A version narrows a right while drafts are open | Drafts kept; the next save refused with the reason; the holder told (BR-31) |
| EC-28 | Staff member opens a donor-record link of an unrelated centre, or a donor follows a staff link | The same page as for a non-existent object, without staff wording; refusal recorded (BR-32) |
| EC-29 | `platform_analyst` (V1) asks for a record-level list | Refused; aggregates only, with cell-size suppression ([00 §4.7 SG-11]) |
| EC-30 | A `regional_coordinator` who is also `centre_admin` of a station in the viloyat receives an appeal against a decision of that station (V1) | Barred for them; the appeal goes to the next reviewer its owner names (BR-19 (f)) |
| EC-31 | A partner recorder's event-scoped assignment ends at the last session (V1) | Further records refused; corrections by the owning centre's staff (DRV-07 BR-3) |
| EC-32 | A site enters `site.temporarily_closed` at 10:15 with three donors checked in | Their attendances finish and the close-out runs; new check-ins refused with "This site is temporarily closed"; staff scoped only to that site keep reading and back-entry (BR-17, ONB-03) |
| EC-33 | The only `centre_moderator` of a small station is the requester's brother | The request never reaches him; marked "No eligible colleague"; the `centre_admin` gets a Task; an urgent request follows the MOD-07 steps to the platform (BR-19 (b), BR-33) |
| EC-34 | The only physician of a site wants to donate there | Never self-screened; the visit waits for another physician or happens at another site (BR-18, BR-19 (a), BR-33) |
| EC-35 | Two `centre_admin`s revoke each other at the same moment | The first committed revocation stands; the other is refused with "Your access changed" (BR-13) |
| EC-36 | Foreign physician without a PINFL | Level 1 keyed on the foreign document number meets the role minimum (BR-14, ACC-03, [03 §4]) |
| EC-37 | A signed-in donor without staff roles opens the Blood Center Portal | "No access yet" with how to get an invitation; no staff wording; not a refused object link (BR-32) |
| EC-38 | A `platform_moderator` tries to approve an urgent request before MOD-07 escalated it to the platform | Refused with "Not escalated to the platform"; reading stays; transfers follow TRS-02 (BR-23) |
| EC-39 | Staff member with assignments at two centres, one of which is suspended | That centre shows "Read only" with the finish-the-day set; the other is unaffected (BR-12, BR-17) |
| EC-40 | Centre suspended because its agreement is not in force | The authorised signatory can still accept the pending agreement version (BR-17, PRA-03 BR-10) |
| EC-41 | A `support_agent` who is also a donor finds their own account in the console | Console actions on it refused with "Someone else must do this"; own-account self-service unchanged (BR-19 (c)) |
| EC-42 | A paper step was done by a nurse who has no Bedonor account | Back-entered naming the nurse as written; waits as "Performer not covered" until the `centre_admin` accepts it with a reason; ONB-04 prompts an invitation (BR-30) |
| EC-43 | A new version retires a role key that assignments still hold | Grantors told; at the effective date remaining assignments are revoked with notice; other roles of the holders are untouched (BR-34) |
| EC-44 | A `centre_admin` tries to accept an undertaking or an invitation for a colleague without a smartphone | Refused; acceptance happens only on the invitee's own account (BR-23, PRA-03 BR-10) |

**Degraded connection and paper fallback** ([00 §5.3]).

| Step | Degraded | Offline or platform unavailable | Paper fallback | Back-entry and reconciliation |
|---|---|---|---|---|
| Access decision for a desk or screening action | Decisions are taken online only; a slow one shows "Checking access", never an assumed allow (DP-1) | No decision possible; only the signed QR payload and printouts work (DP-3); mobile sessions use downloaded assignments from V1 (BR-30) | Staff work under their real roles on the Regulation 2556 records, signing each step with name and role (DP-5) | Entered by a staff member with a usable assignment, attributed to the person who did the step, accepted at once only if that person's assignment covered the site then (BR-30) |
| Staff bot as second channel | The same decision on mobile data (DP-4) | As above | — | — |
| Four-eyes approval | Waits until the connection returns | Waits | A paper countersignature at the centre is entered later as the second approver's own action | The second approver confirms in Bedonor with step-up (BR-21) |
| Working context | The chosen context is kept for the session | — | — | Back-entry uses the context of the paper record's site |

Donor surfaces show nothing of ACC-07 beyond refusals; the offline and low-literacy behaviour of each donor step is that of its owning DON PRD.

## 9. Notifications and integrations

| Message | Trigger | Recipient | Class | T or B | Channels | Notes |
|---|---|---|---|---|---|---|
| Access configuration changed | A version changing rows that the recipient's roles hold is published (BR-31) | Holders of the affected staff-tier and partner-tier roles; `centre_admin`s for their staff | `personal` | T | Staff bot or donor bot; portal notice; inbox from V1 (NTF-04) | Once per version; plain-language summary and effective date |
| No second approver available | A four-eyes item has no eligible checker (BR-21) | Granting administrator of the scope | `personal` | T | Portal Task; staff bot | Names the item kind and the role needed, never donor or patient data |
| No eligible colleague | Safeguards bar every holder of a row in scope (BR-33) | Granting administrator of the scope | `personal` | T | Portal Task; staff bot | One per item kind and day; names the row and site, never the person barred or why |
| Staff access paused | Holder's account enters `identity_level.under_review` (BR-14) | Granting administrator of each affected scope | `personal` | T | Portal Task | Says only "access paused: identity check in progress" |
| Role left without capabilities | A capability-policy change empties a role at a centre (BR-16) | `centre_admin` | `personal` | T | Portal Task | Lists the roles and staff affected |
| Role key retired | A published version retires or splits a key (BR-34) | Holders of the key; their granting administrators | `personal` | T | Staff bot; portal notice and Task | At publication and on the effective date; names the successor keys |
| Paper entry waiting | A back-entered step's performer was not covered (BR-30) | `centre_admin` of the site | `personal` | T | Portal Task | Names the record and step, never medical content |
| Super administrators below minimum | Usable super administrators fall below `role_assignment.super_admin_min_count` (BR-27) | Remaining `super_admin`s; `compliance_officer` | `personal` | T | Admin Portal Task; bot; email | At once, then daily until resolved |

Notices about an assignment's own transitions (invited, blocked, suspended, expired, revoked) belong to ACC-08 ([02 §10.3]); the identity-review notice to the holder belongs to ACC-03. Every message follows [00 §5.1] MS-5 and MS-6, and none is budgeted.

- **Calls:** ACC-03 (levels and gates), ACC-05 (second factor, step-up, sessions), ACC-08 (assignment states), PRA-03 (undertaking versions), CTR-05 (caps), CFG-06 (flags and switches), CTR-01, ONB-01 and ONB-03 (centres, sites and their states), SHD-01 (regions), SAF-04 and USR-04 (sanctions), MOD-07 and TRS-02 (escalation state), PRV-02 (field visibility), PRV-03 (audit), LOC-03 (names and texts), NTF-01 (Tasks and notices); from V1 ACC-09, HOS-02, CTR-04 and PRA-06.
- **Called by:** every feature before every action; in particular ONB-04 and USR-03 (grant checks, BR-25, BR-26), ONB-06 and BOT-01 to BOT-05 (channel binding), DNR-09 and PRV-02 (scope), PRV-03 (assignment used), RPT-05 (back-entry, BR-30), SCH-07 (V1, offline snapshot), PRA-06 (V1, refusal data).

## 10. Permissions and privacy

- **Who may see what.** S3 shows each holder only their own assignments. Staff lists follow [00 §4.6 M38] for centres and M49 for platform roles; `support_agent` reads assignment states in the console (M42). Decision records follow M58: `compliance_officer` full, `centre_admin` for its own centre, `platform_admin` and `super_admin` read. Conflict declarations: details for the `compliance_officer`, monthly counts for the `centre_admin` (BR-20). Donors and requesters never see staff identities through ACC-07. The privacy notice describes in plain words which roles see which data (PRA-01), derived from the matrix.
- **Personal and health data.** ACC-07 holds staff and partner role data, working contexts, decision records and conflict declarations. It stores no health data, but it gates every reading of health data, which is special data under Personal Data Law ZRU-547 (2019) Art. 25 and covered by medical secrecy under Health Law 265-I Art. 45; this is why medical rows need a staff-tier assignment and a second factor (BR-6) and why scope is checked at every action.
- **Legal basis and operator** ([00 §5.4] LC-8):

| Data flow | Legal basis | Operator | Processors |
|---|---|---|---|
| Staff and partner identities, assignments, scopes, designations, working contexts | The agreement between the platform operator and the centre or organisation, and the role's undertaking (PRA-03); the ZRU-547 article to be named by legal in the PRV-04 register (unverified, OQ-8) | Platform operator (`OD-14` default: accounts) | Telegram for the staff bot (`OD-14` default) |
| Decision records on reads and changes of medical records | The duty to protect special data and keep medical secrecy (ZRU-547 Art. 25; Health Law 265-I Art. 45) | Platform operator; the centre, as operator of its medical records (`OD-14`), receives the entries about its own records (M58) | None |
| Conflict declarations | The undertaking (PRA-03) | Platform operator | None |

- **Retention.** Access configuration versions are kept permanently, because they explain past access. Decision records, refusal records and conflict declarations follow the audit retention of PRV-03 and PRV-04 (V1). Assignment history follows ACC-08.
- **Audit** (PRV-03, [02 R-2]): the assignment used on every audited action; context switches; conflict declarations; staff-tier refusals and refused object links; self-dealing refusals; four-eyes waits, approvals and "no checker" Tasks; "No eligible colleague" markers; protective solo actions; incompatible-role refusals; break-glass actions; paper entries waiting and their acceptance; access configuration publications, retirements and renamings; minimum-holder alerts and recovery releases.

## 11. Localization and regional notes

- Role and designation display names are LOC-03 content in uz-Latn, uz-Cyrl, ru and en, starting from the working names of [00 §4.3] until the review of [00 §6.1] UV-1; Russian keeps the service terms (врач-терапевт, регистратор). Role keys are never translated.
- English is available on staff surfaces from MVP and on donor surfaces from V1 [03 §8] (LOC-04).
- New interface terms, working forms for LOC-03 and CFG-04 review: Working as (Ish joyi / Рабочее место); My access (Mening huquqlarim / Мои права доступа); Roles and permissions (Rollar va huquqlar / Роли и права); Declare a conflict (Manfaatlar to'qnashuvini bildirish / Заявить о конфликте интересов); Not found or not available to you (Topilmadi yoki sizga ochiq emas / Не найдено или недоступно); No eligible colleague (Vakolatli hamkasb yo'q / Нет сотрудника с допуском).
- Scope names: regions from SHD-01 in the reader's script [03 §3]; centres and sites by their four-language names (ONB-02, ONB-03); staff pickers search names in either script (LOC-02).
- Dates are DD.MM.YYYY; end dates and the finish-the-day limit are computed in Asia/Tashkent [03 §9].
- Regional stations have few staff and low digital maturity [03 §2]: BR-26 lets one person hold several roles, BR-21 and BR-33 tell the centre when a safeguard leaves nobody eligible, and BR-30 handles paper steps by staff without accounts. Staff use the staff bot on personal phones [03 §6], so BR-13 ends bot service at once when a role ends.

## 12. Analytics and success metrics

Events: `access_refused` (row, reason, tier, channel), `object_link_refused`, `working_context_switched`, `conflict_declared` (row), `self_dealing_refused` (row, clause of BR-19), `four_eyes_waiting` and `four_eyes_no_checker` (row), `no_eligible_actor` (row, cause), `protective_solo_action`, `role_grant_refused` (incompatible, scope, release, policy), `paper_entry_waiting` (step), `access_config_published` (version, rows changed), `role_key_retired`, `super_admin_below_minimum`.

KPIs: the targets of section 2; refusals by reason per 100 staff sessions, watched for spikes of `undertaking_pending` and `assignment_not_usable` after a version; median wait for a checker, and for an eligible colleague, per owning feature; centres without an eligible second approver for reversals (zero at go-live); paper entries waiting more than 2 working days (target zero); refused object links per staff account (input to PRA-06 from V1).

## 13. Acceptance criteria

```
AC-1 (BR-1, BR-2) Given an action with no matrix row, when any account, a platform role included, attempts it, then it is refused and a configuration defect is recorded.
AC-2 (BR-2) Given a client that sends an action whose control is hidden for the person, then it is refused exactly as when the control is shown.
AC-3 (BR-3) Given a centre_moderator opening the centre's staff list (M38 read), then the list shows without any change control.
AC-4 (BR-4, EC-26) Given the MVP release, when a centre_admin opens the grant form, then org_lead, hospital_dept_user, regional_coordinator and platform_analyst are not offered, and a direct grant request for them is refused.
AC-5 (BR-5) Given access configuration version 1, then no retired name or code of [00 §2.17] appears as a role key, label, export column or report heading.
AC-6 (BR-6) Given a staff-tier holder signed in without the second factor, when a Blood Center Portal screen is requested, then the second-factor step is asked and no centre data is shown before it.
AC-7 (BR-6) Given an event_volunteer (V1) with an active shift-scoped assignment and no enrolled second factor, when "Today's list" is opened after a step-up for this shift and device, then it opens; without that step-up it does not.
AC-8 (BR-7) Given a centre_admin granting centre_registrar, then a national scope is refused and a scope of two of the centre's four sites is accepted.
AC-9 (BR-7, EC-31) Given an event-scoped centre_nurse (V1), when they record a result at another event of the same site, then it is refused.
AC-10 (BR-8, EC-4) Given a centre_registrar scoped to site A, when they open the day view of site B, then "Not found or not available to you" is shown.
AC-11 (BR-9, BR-10) Given a relative who accepted a delegation, then they can manage that request as requester; when the delegation is withdrawn, their next action on it is refused.
AC-12 (BR-11) Given a person holding centre_registrar for site A and centre_moderator for the centre, when they approve a request, then the audit entry names centre_moderator with the centre scope.
AC-13 (BR-12) Given assignments at two centres, when the person signs in to the Blood Center Portal, then the "Working as" chooser opens, lists show only the chosen centre, and an action on the other centre's object is refused with "Switch to CENTRE to do this".
AC-14 (BR-12, EC-3) Given a notification deep link to an item of the other centre, then the context switch is confirmed before the item opens and the switch is audited.
AC-15 (BR-13, EC-1) Given a centre_moderator whose assignment is revoked after the request page loaded, when they tap "Approve", then the action is refused with "Your access changed" and the request keeps its state.
AC-16 (BR-13) Given an assignment that becomes role_assignment.revoked, then every session in its scope ends and the staff bot stops serving items of that scope at once.
AC-17 (BR-13) Given an assignment ending on 31.10.2026, then it is usable at 23:59 Asia/Tashkent that day and refused from 00:00 on 01.11.2026.
AC-18 (BR-14, EC-12) Given a registrar whose account enters identity_level.under_review, then staff actions are refused with "Your identity is being checked", the assignment stays role_assignment.active and the granting centre_admin receives a Task.
AC-19 (BR-15, EC-11) Given a registrar with a sanction cooling-off on pledging, then pledging is refused on donor surfaces and desk work in the Blood Center Portal is allowed.
AC-20 (BR-15, EC-10) Given an account that becomes account.suspended, then its assignments are role_assignment.blocked, and when the suspension ends with no other precondition lapsed they are role_assignment.active again.
AC-21 (BR-16, EC-17) Given a private plasma centre under the OD-04 default, when its centre_admin grants centre_moderator, then the grant is refused with "No capabilities at this facility type".
AC-22 (BR-16, EC-19) Given the pledging kill switch on for a region, then no role, platform roles included, can create a pledge there, and actions the switch does not cover continue.
AC-23 (BR-17, EC-15) Given a centre that enters centre.suspended at 11:00, then until 23:59 staff can record outcomes for donors checked in before 11:00 and complete that day's close-out, and new check-ins, approvals and bookings are refused; from the next day only reading, contact-log entries and the signatory's agreement acceptance remain.
AC-24 (BR-17) Given a centre in centre.onboarding, when its centre_admin publishes a need level, then it is refused with "Not available until your centre goes live", and slot templates can still be prepared.
AC-25 (BR-18) Given a centre_nurse, when they try to record "Accept" or a deferral, then it is refused with "Only a centre physician can record this decision"; given a break-glass assignment, no medical row is available.
AC-26 (BR-19, EC-5) Given a registrar whose own donor record is scanned at check-in, then their check-in is refused with "Someone else must do this" and a colleague at the site can check the donor in.
AC-27 (BR-19, EC-7) Given a centre_moderator who is the delegate or contact person of a request, then the request is absent from their moderation queue and a direct link to it refuses moderation.
AC-28 (BR-19, BR-21, EC-9) Given a platform_admin who prepared an on-behalf centre application, when they try to approve it, then it is refused; with no other eligible platform_admin, the item shows "No second approver available" and super_admin receives a Task.
AC-29 (BR-20, EC-6) Given a centre_moderator who declares a conflict on a request, then it leaves their queue, cannot be reopened by them, returns to the other centre moderators, and the declaration is audited.
AC-30 (BR-21) Given a change made by platform_admin A and edited by B, when B tries to approve it, then it is refused; C approves it with step-up and the approval covers that exact version.
AC-31 (BR-21, EC-8) Given a site whose only physician made a correction after the close-out, then the reversal waits with "No second approver available", the centre_admin receives a Task, and the reversal is never applied without a second person.
AC-32 (BR-21, EC-2) Given two checkers approving the same item at the same moment, then exactly one approval is recorded and the other sees "Decided by someone else".
AC-33 (BR-22) Given a platform_admin turning on a kill switch alone, then step-up and a reason are required, and the action is flagged for review.
AC-34 (BR-23) Given a support_agent withdrawing a pledge at the donor's request, then the audit records "on behalf of" the donor with a reason; when the agent tries to record a consent for the donor, then it is refused.
AC-35 (BR-24) Given a centre_physician without the physician-in-charge designation for site A today, when they try to sign that day's close-out, then it is refused.
AC-36 (BR-25, EC-20) Given a centre_admin, when they try to grant platform_moderator, a role at another centre or any role to themselves, then each grant is refused.
AC-37 (BR-25, EC-21) Given grantor G whose own assignment is revoked, then the assignments G granted stay role_assignment.active.
AC-38 (BR-26, EC-22) Given a platform_admin, when a super_admin grants them compliance_officer, then the grant is refused as incompatible.
AC-39 (BR-27, EC-23) Given exactly two usable super administrators, when one is revoked, then the revocation succeeds, the other and the compliance_officer are alerted, and a new super_admin can be added only by the recovery release.
AC-40 (BR-25, BR-27) Given super_admin A proposing a new super_admin, then it becomes usable only after super_admin B approves.
AC-41 (BR-28, EC-24) Given a break-glass assignment, when role_assignment.break_glass_hours pass during an action, then the commit is refused and the review Task exists.
AC-42 (BR-29) Given a staff member signed in to the donor bot, then no Blood Center Portal item is served there, and the staff bot serves only the actions ONB-06 lists.
AC-43 (BR-30, V1) Given an offline mobile session where a registrar's assignment is revoked at 12:00, when actions recorded offline at 11:30 and 12:30 sync, then the 11:30 action is accepted and the 12:30 action goes to the conflict queue for the centre_admin.
AC-44 (BR-30) Given a paper step back-entered for a nurse whose assignment did not cover that site at the original time, then the entry waits as "Performer not covered" and is not accepted until a centre_admin accepts it with a reason.
AC-45 (BR-31, EC-27) Given a published version that removes a right, then it applies at the next action; given one that adds a right, it applies from its effective date; holders of the changed rows receive one notice.
AC-46 (BR-32, EC-28) Given a staff member opening a donor-record link of an unrelated centre, then the page is identical to that of a non-existent record and the refusal is recorded.
AC-47 (EC-29) Given a platform_analyst (V1), when they request a record-level list, then it is refused and only aggregates with cell-size suppression are available.
AC-48 (BR-3) Given the M37 note on milestone handover, when a centre_registrar marks an item collected on their centre's list, then it is allowed, and every other M37 capability stays refused to them.
AC-49 (BR-6) Given a donor with regular-donor and Faxriy statuses and no assignment, then no Blood Center Portal or Admin Portal row is available to them.
AC-50 (BR-13, EC-13) Given a new undertaking version effective at 09:00, when a centre_moderator acts at 09:05, then "Accept the updated undertaking" is shown, their open items return to the queue, and work resumes after acceptance.
AC-51 (BR-6, EC-14) Given a second-factor reset, then every staff-tier assignment of the account is role_assignment.blocked until re-enrolment, while its V1 event_volunteer assignment still opens "Today's list" after the per-shift step-up.
AC-52 (BR-17, EC-16) Given a centre that enters centre.closed, then every assignment in its scope is role_assignment.revoked, the staff bot stops serving its items, and its documents still verify (PUB-10).
AC-53 (BR-16, EC-18) Given a capability-policy change that leaves a role no capability at a facility type, then existing assignments stay, "My access" shows "No capabilities at this facility type" and each affected centre_admin receives a Task.
AC-54 (BR-27, EC-25) Given a centre with one usable centre_admin who leaves, then that person cannot revoke their own assignment, a platform_admin can, and the revocation opens a Task to restore an administrator.
AC-55 (BR-19, EC-30) Given a regional_coordinator (V1) who is also centre_admin of a station in the viloyat, when an appeal against a rejection by that station arrives, then it is not offered to them and goes to the next reviewer its owner names.
AC-56 (BR-17, EC-32) Given site A entering site.temporarily_closed at 10:15 with three donors checked in, then their outcomes can be recorded and the close-out runs, and a check-in at 10:20 is refused with "This site is temporarily closed".
AC-57 (BR-33, EC-33) Given a station whose only centre_moderator is the requester's brother, then the request is not in his queue, it is marked "No eligible colleague", the centre_admin receives one Task, and an urgent request escalates on the MOD-07 timers.
AC-58 (BR-18, BR-33, EC-34) Given a site whose only centre_physician checks in as a donor, then no screening decision can be recorded by that physician for their own visit, and the visit waits for another usable physician.
AC-59 (BR-13, EC-35) Given centre_admins A and B revoking each other at the same moment, then exactly one revocation is committed and the other admin's action is refused with "Your access changed".
AC-60 (BR-14, EC-36) Given a physician at identity_level.level_1 keyed on a foreign passport number, when they are granted centre_physician and accept, then the assignment is usable like any other.
AC-61 (BR-32, EC-37) Given a signed-in donor without staff roles opening the Blood Center Portal, then "No access yet" is shown with the invitation route, no staff wording appears and no refused object link is recorded.
AC-62 (BR-23, EC-38) Given an urgent request that MOD-07 has not escalated to the platform, when a platform_moderator taps "Approve", then it is refused with "Not escalated to the platform"; after escalation the approval is recorded on behalf of the centre and the centre is notified.
AC-63 (BR-12, BR-17, EC-39) Given a staff member with assignments at centres X and Y when X enters centre.suspended, then the chooser shows X as "Read only" with the finish-the-day set and Y unchanged.
AC-64 (BR-17, EC-40) Given a centre in centre.suspended for an agreement not in force, when its authorised signatory accepts the pending agreement version, then the acceptance is recorded, and other change actions stay refused.
AC-65 (BR-19, EC-41) Given a support_agent who opens their own account in the USR-06 console, then every console action on it is refused with "Someone else must do this".
AC-66 (BR-30, EC-42) Given a paper screening decision back-entered for a physician without a Bedonor account, then a centre_admin cannot accept it, and it is accepted only when a usable centre_physician of the site confirms it, naming the deciding physician.
AC-67 (BR-34, EC-43) Given a published version that retires a role key with an effective date, then holders and grantors are told at publication, and on the effective date the remaining assignments of that key are role_assignment.revoked with an account_access code while the holders' other roles stay.
AC-68 (BR-23, EC-44) Given a centre_admin, when they try to accept an undertaking or a role invitation for a colleague, then it is refused.
AC-69 (BR-24) Given a centre whose only usable centre_admin requests the outreach-approver designation, then a platform_admin can set it, and the centre_admin cannot set it on their own assignment.
AC-70 (BR-21) Given a centre rule value proposed by centre_admin P who also holds centre_physician, then P cannot approve it, and another usable centre_physician of the centre approves it with step-up.
```

## 14. Open questions

Positions on proposals addressed to ACC-07. The lead product manager applies each to [00 §4] under [00 §1.5] (and to [02] where noted); until then PRDs assume them.

| # | Proposal (source) | ACC-07 position | Lands in |
|---|---|---|---|
| P-1 | PR-1 role parts and gates (ACC-03, ACC-07) | Confirmed (BR-5) | [00 §4.2], [00 §4.3]; ACC-03 |
| P-2 | PR-2 `centre_nurse` | Confirmed (BR-5); ONB-04 offers it | [00 §4.3], [00 §4.5] |
| P-3 | PR-3 `super_admin`, created by two super administrators | Confirmed with BR-26 and BR-27 | [00 §4.3]; USR-03 |
| P-4 | PR-4 `platform_analyst` | Confirmed; available from V1 (BR-4) | [00 §4.3]; ANA-01 |
| P-5 | PR-5 `compliance_officer` | Confirmed; incompatible with administrator roles (BR-26) | [00 §4.3]; PRA-03 |
| P-6 | PR-8 note M49 | Confirmed jointly with USR-03 (BR-25); notes M16 (confirmed by DNR-09 BR-17), M19 (DNR-04) and M51 (CFG-06) stay with their owners | [00 §4.6] |
| P-7 | PR-9: SG-2, SG-3, SG-12 | Confirmed and generalised (BR-19, BR-21, BR-22) | [00 §4.7] |
| P-8 | ONB-01 Q-8: row "Prepare and submit a centre application", SG-2 extensions | Row accepted as M61 (MVP): `own` for the applicant at identity level 1; `platform_admin` full; `compliance_officer`, `super_admin`, `support_agent`, `platform_moderator` read; `regional_coordinator` read for its region from V1. ONB-01 BR-8 (g) and BR-13 (c) accepted without the single-administrator fallback (BR-21) | [00 §4.6], [00 §4.7] |
| P-9 | ONB-02 Q-1: `centre_coordinator` manages centre notices | Accepted as a note to M38, notices only | [00 §4.6 M38] |
| P-10 | ONB-03 Q-2: `centre_coordinator` changes a mobile unit's service status | Accepted as a note to M38, matching [02 §9.2.2]; registration and decommissioning stay with `centre_admin` | [00 §4.6 M38] |
| P-11 | DRV-07 question 8 (V1): event-scoped `centre_nurse`; intake by registrars and mobile team members at typing events | Accepted (BR-7) and as a note to M14 | [00 §4.6 M14]; ACC-08 |
| P-12 | DRV-08 Q-4 (V1): per-shift step-up for desk volunteers | Accepted as the partner tier (BR-6) | [00 §4.1], [00 §4.7 SG-4] |
| P-13 | Four-eyes extensions: CFG-03 question 4, CFG-05 OQ-2, CFG-07 BR-14, GMA-01 BR-23, CTR-01 Q-4, CNT-01 question 3, CNT-02 OQ-4 | Accepted under BR-21; the CNT-01 single-person takedown and the CNT-02 solo emergency are BR-22 actions | [00 §4.7 SG-3] |
| P-14 | CFG-05 OQ-9, CFG-07 Q-5, OPS-02 OQ-8: further reads for `compliance_officer` and `platform_moderator` | Not at MVP; M50, M51 and M60 unchanged; revisit with PRA-05 (V1) | — |
| P-15 | SHD-01 Q3: picker reads need no row | Accepted as a general rule (BR-2) | [00 §4.6] notes |
| P-16 | SAF-04 OQ-7: amnesty among the M45 rights of `platform_moderator` | Accepted as a note to M45 | [00 §4.6 M45] |
| P-17 | RPT-03 former Q-2 and Q-3 (V1) | Q-2 accepted (BR-24); Q-3 accepted: the M37 note follows [02 §12.5], registrars record the donor's desk choice on behalf, and only `centre_coordinator` and `platform_admin` enter `mailed` | [00 §4.4], [00 §4.6 M37] |
| P-18 | PUB-09 OQ-6 (V2) | Accepted in principle as M62 "Feature proposals" (V2): `platform_moderator` and `platform_admin` full; `support_agent`, `platform_analyst`, `compliance_officer`, `super_admin` read; PUB-09 joins M01; proposing and voting are own-account rights; confirmed when PUB-09 is scheduled | [00 §4.6] |
| P-19 | ONB-04 Q-4: shift notes need a row | Accepted as M63 "Shift notes" (ONB-04, MVP): `full` for every centre role within site scope, each editing only their own notes and `centre_admin` deleting any; `none` for every other role | [00 §4.6] |
| P-20 | ONB-04 Q-2: [02 §10.3.2] invariant 5 refuses grants that break segregation of duties | Agreed: grants are refused only for the BR-26 pairs, scope and release; other safeguards are checked per action (BR-18 to BR-21) with ONB-04's grant-time warnings | [02 §10.3.2] (owner of `02-lifecycles`) |
| P-21 | ONB-04 Q-7: go-live without an eligible second approver | Supported: ONB-01's checklist item CL-8 checks one second approver covering each opening recording site, waivable as CL-8 is | ONB-01 |
| P-22 | ONB-04 Q-8: designations for a sole `centre_admin`; recovery invitations | `platform_admin` sets them as grantor (BR-24); a recovery invitation needs no second `platform_admin` but always gets a `compliance_officer` review | ONB-04, USR-03 |
| P-23 | ONB-04 Q-1: Medical lead | Accepted from ACC-07's side as a designation on a whole-centre `centre_physician` assignment, at most one per centre, granting nothing (BR-24) | [00 §4.4] (lead product manager with the RBTC) |
| P-24 | ONB-05 Q-2: a `centre_physician` approves centre rule values | Accepted as a note to M38 and a BR-21 item: a `centre_physician` of the centre who is not the proposer approves or rejects with step-up | [00 §4.6 M38], [00 §4.7 SG-1, SG-3] |
| P-25 | DNR-09 Q2: death reports at MVP | Accepted as a note to M48 for MVP: `support_agent` records reports made to support in the USR-06 ticket; another `support_agent` or a `platform_admin` decides them (BR-19 (e)); `account.deceased` starts at V1 (USR-09) | [00 §4.6 M48] |
| P-26 | PRA-03 Q-3: `super_admin` approves legal-text versions, cancellations and voids | Accepted as a note to M56: a `super_admin` may be the checker, never the maker; urgent versions need a `super_admin` checker (BR-21) | [00 §4.6 M56] |
| P-27 | PRA-03 Q-4: `centre_admin` copies and staff standing; signatory acceptance while suspended | Both accepted: a note to M56 and the BR-17 finish-the-day set | [00 §4.6 M56] |
| P-28 | CNT-01 question 2: medical reviewers working in the portal through a designation | Not at MVP: recorded sign-offs; revisit with CFG-04 at V1 | — |

| # | Question | Recommended default | Owner |
|---|---|---|---|
| OQ-1 | May a super administrator also hold another platform role? | No (BR-26); the operator appoints at least two people without daily duties, such as its director and its head of technology | Platform operator's director with the lead product manager |
| OQ-2 | Launch bootstrap and recovery when fewer than `role_assignment.super_admin_min_count` super administrators remain | Configuration release under the director's written authorisation, audited and reviewed by the `compliance_officer` (BR-27) | Legal with the platform operator |
| OQ-3 | Should staff access pause while the holder's identity is under review? | Yes (BR-14), with a priority review in USR-02 | Product with the USR-02 author |
| OQ-4 | Refuse actions outside the working context, or only warn? | Refuse (BR-12), as DNR-09 BR-1 does for records | Product with the ONB-06 and DNR-09 authors |
| OQ-5 | Will the access configuration ever get an in-product editor? | No at MVP and V1; revisit at V2 with PRA-06 data | Lead product manager with the `compliance_officer` |
| OQ-6 | Does the RBTC co-approve changes to rows M17 to M25? | Yes (BR-31) | RBTC with the lead product manager |
| OQ-7 | Partner tier for `org_lead` roster access (DRV-04, V1) | Step-up per roster session without an enrolled second factor (BR-6); revisit if rosters exceed a few hundred people | ACC-09 and DRV-04 authors |
| OQ-8 | Which ZRU-547 article covers processing staff role and access data? | Named in the PRV-04 register; the undertaking and the agreement meanwhile | Legal |
| OQ-9 | Who employs or nominates the regional coordinator ([00 §6.1] UV-10)? | Staff tier, nominated by the RBTC, granted by `platform_admin` (BR-25) | RBTC with the Ministry of Health (CTR-04) |
| OQ-10 | What does a `centre_admin` see of conflict declarations? | A monthly count per staff member; details for the `compliance_officer` only (BR-20) | Product with the `compliance_officer` |
| OQ-11 | Add `role_assignment.super_admin_min_count` to [02 §16.8], and the terms access configuration, usable assignment, working context, conflict declaration, staff tier and partner tier to [00 §2.13]? | Adopt as written | Lead product manager |
| OQ-12 | When the safeguards leave nobody eligible at a centre (BR-33), should non-urgent items be offered to staff of another centre? | No: they wait with a Task to the `centre_admin`; urgent requests follow MOD-07 under `OD-06` | RBTC with product |

Rows this PRD depends on ([00 §5.5] RF-5):

| Row | Behaviour that depends on it | Default assumed | Owner | How the PRD stays changeable |
|---|---|---|---|---|
| `OD-01` | Crediting centres as a home scope for their own credits (BR-8) | Allowed with hospital consent; crediting centre recorded on the ledger; case centre notified | Ministry of Health / Republican Blood Transfusion Center | BR-8 table; RSP-04 and MOD-03 rules |
| `OD-04` | Caps on private plasma centres (BR-16) | Profile only; no request moderation, public need indicator, appeals or donor recruitment unless licensed for it | Ministry / RBTC | CTR-05 policy entries |
| `OD-05` | Other centres' view of deferrals (BR-8) | Existence, class and end date only; reason stays with the issuing centre; until settled, 'deferred, contact issuing centre' | Ministry / State Personalization Center | PRV-02 rules |
| `OD-06` | Roles of the after-hours steps (5.3 D, BR-23, BR-33) | On-call centre moderator, then regional coordinator, then a platform moderator with the centre notified | RBTC with each centre | Note to M29; MOD-07 timers; roles `centre_moderator` (on-call), `regional_coordinator`, `platform_moderator` |
| `OD-07` | Desk requests approved on creation (M03 note) | Desk-authored requests approved on creation; department auto-approval is a per-centre setting | RBTC / product | MOD-06 and HOS-03 settings |
| `OD-13` | Whether a centre uses `centre_lab` and `centre_inventory` in practice | Record system for stations without a BECS and for hospital blood departments; engagement layer elsewhere | RBTC with each centre | Roles stay grantable; ONB-04 shows the stance |
| `OD-14` | Operators of role and decision data (section 10) | Platform operates accounts, requests, pledges, recognition; centres operate medical records, deferrals, results; Telegram, SMS gateways, maps and OneID/MyID are processors | Legal | PRV-04 register |
| [00 §6.1] UV-1 | Uzbek and Russian role names | Working names of [00 §4.3] | Native-speaker and legal review (LOC-03, CFG-04) | Display names are content |
| [00 §6.1] UV-10 | Who nominates the regional coordinator (OQ-9) | Nominated by the RBTC, granted by `platform_admin` | RBTC with the Ministry of Health | The grant stays with `platform_admin` whoever nominates |
| [02 §17 OI-12] | Role-assignment timers read by BR-6, BR-13 and BR-28 | Section 16.8 values | ACC-08, PRA-06, USR-03 | Parameters |
| [02 §17 OI-18] | Level 1 gates confirmed with ACC-03 (BR-5) | Level 1 | ACC-03, ACC-07 | The ACC-03 gating matrix |
