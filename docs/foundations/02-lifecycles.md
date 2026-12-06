# Bedonor lifecycles: canonical state machines

| Field | Value |
|---|---|
| Document | 02 Lifecycles (foundation reference) |
| Status | Draft for the PRD phase |
| Date | 13 October 2026 |
| Applies to | Donor and Recipient Portal (DON), Blood Center Portal (BCP), Admin Portal (ADM), Platform (PLT) |
| Companion documents | 00-glossary-and-roles.md (terms, personas, roles, index of shared names), 01-domain-rules.md (medical and legal rule values), 03-uzbekistan-context.md, 04-open-decisions-register.md |
| Primary source | docs/research/00-feature-inventory.md (rows SHD-04..SHD-08, REQ, RSP, MOD, APT, SCH, DNR, DEF, GAM, GMA, TRS, SAF, USR, ACC, ONB, CTR, DRV, OUT, STK, CNT) and the ten research reports |

## How to use this document

Every PRD that shows, changes or reacts to the status of a shared object cites the state machine defined here instead of restating it. Cite a state as `machine.state` (for example `request.pending_moderation`, `pledge.no_show`, `donation.verified`) and a transition as `machine: from → to`. A PRD may add screens, copy, channel behaviour and feature-specific business rules, but it may not add, rename, merge or skip states, and it may not add transitions: if a feature needs a change, this document is changed first, and the index of shared names in 00-glossary-and-roles.md is updated with it. Display names are English working labels; their Uzbek (Latin and Cyrillic) and Russian forms come from the glossary and the translation catalogue (LOC-03). Timers are configurable parameters with proposed defaults collected in section 16; a value marked (unverified) or "proposed" needs confirmation by the owner named in section 17, and where an open-decisions row (OD-xx) applies, its default is used exactly as the register states it. Architecture is out of scope: "state" means the business status that users and staff see and act on, not a storage design.

## 1. Conventions shared by all lifecycles

### 1.1 Naming and citation

| Element | Rule | Example |
|---|---|---|
| Machine name | snake_case singular noun, unique across the platform | `request`, `pledge`, `replacement_case`, `walk_in_intent` |
| State machine name | snake_case, unique inside its machine; the same name is reused in another machine only when it means the same thing (see 1.2) | `appointment.checked_in` and `attendance.checked_in` name the same moment |
| Display name | Short sentence-case label used in all three portals and both bots; never replaced by a portal-specific synonym | "Pending moderation", not "Under review" in one portal and "Waiting" in another |
| Citation | `machine.state` for a state, `machine: from → to` for a transition | `request: covered → fulfilled` |
| Reason codes | Transitions into rejected, cancelled, closed, released, withdrawn, suspended and similar states carry a coded reason from the CFG-07 catalogue; this document names the reason groups, CFG-07 owns the codes and their four-language text | `request.closed` with reason `covered_from_stock` |
| Parameters | Dotted names `machine.parameter_unit`, values in section 16 | `request.search_until_max_days = 30` |
| Flags | A flag is a yes/no attribute shown next to a state; it changes allowed transitions only where this document says so | `request.on_hold`, `walk_in_intent.donor_confirmed` |
| Derived state | A state the system computes from counts or dates; people change the inputs (credit a donation, mark a no-show), never the state itself | `request.partially_covered`, `donor_status.waiting_period`, `tier.veteran` |

### 1.2 Shared state vocabulary

These words mean the same thing in every machine. A PRD that needs a different meaning must use a different word.

| Word | Meaning everywhere |
|---|---|
| `draft` | Being prepared by its author; not submitted; visible only to the author (and the author's centre for staff-created drafts) |
| `pending_*` | Waiting for a named actor's decision, with an SLA timer |
| `booked` | A capacity slot is reserved for a named person |
| `confirmed` | The donor explicitly re-confirmed that they will come (one tap, reply or fresh booking) |
| `checked_in` | The desk identified the person at a site and attached the visit; an attendance exists from this moment |
| `active` | Live and usable for its purpose (a request recruiting donors, an account that can be used, a centre that can work, a sanction in force) |
| `completed` | The planned activity happened (for an appointment: the visit took place and has an outcome, whatever the medical result) |
| `cancelled` | Stopped by a person (or by the platform for invalidity) before it achieved its purpose |
| `expired` | Stopped by time: a deadline passed with nothing more happening |
| `closed` | Ended by a person after it went live, for a coded reason |
| `lapsed` | A soft plan or status that passed without action and without blame (no sanction, no reliability event) |
| `no_show` | A firm commitment (appointment or pledge) passed without arrival; may feed reliability scoring (SAF-04) unless exempt |
| `withdrawn` | The committed person took their own commitment back |
| `released` | Ended by the system or a centre without fault of the person; never feeds reliability scoring |
| `revoked` | A granted artefact (badge, document, role) was taken back because its basis no longer holds |
| `archived` | Retention end state: anonymised or read-only, out of every working list, kept only as aggregates and audit (PRV-04) |

Two words are deliberately split because the inventory uses them in two senses: an **appeal against a decision** is the `appeal` machine (section 13.3); a **shortage appeal** to donors is a `broadcast` with purpose `shortage_appeal` (section 14.3). A PRD must never write "appeal" without saying which one.

### 1.3 Actors used in the "Who or what triggers" columns

Actors are written as the role keys of 00-glossary-and-roles.md §4.3, which also holds the permission matrix (§4.6) and the segregation-of-duties safeguards (§4.7); the short actor codes of earlier drafts (`registrar`, `physician`, `moderator`, `trust_moderator` and others) are retired and mapped in 00-glossary-and-roles.md §4.5 and §2.17. Two actors are not roles: `invitee` and `system`. Plain words in a trigger cell (holder, applicant, reporter, appellant, author, approver, declarer, parent, new holder of the number) name an account holder acting in that capacity under the role the feature gives them. `family_proxy`, `team_champion`, `platform_analyst` and the other roles of the catalogue trigger no transition of their own.

| Actor | Who | Source |
|---|---|---|
| `guest` | Visitor without an account (guest request submission with an OTP claim link) | REQ-01 |
| `donor` | The donor acting for themselves; a proxy acting for a dependant uses the donor's rights on the dependant's profile as `family_proxy` (DPR-09, V1) | DPR, APT, RSP |
| `requester` | Patient, relative or legal representative who posted or manages a request, including an accepted delegate | REQ-01, REQ-03, PRV-05 |
| `invitee` (not a role) | A person using the family invitation link or short code of a request, as a guest or donor | REQ-05 |
| `org_lead` | Organisation lead (V1); the inventory's "organisation coordinator" | ACC-09, DRV-04 |
| `event_volunteer` | Event volunteer (V1) | DRV-08 |
| `hospital_dept_user` | Hospital department user (V1) | HOS-02 |
| `centre_registrar` | Registrar at the desk | ONB-04, DNR-01 |
| `centre_nurse` | Screening and collection nurse (proposed role, 00-glossary-and-roles.md §6.2 PR-2); records vitals, collection and outcomes but makes no medical decision | DNR-03, DNR-04 |
| `centre_physician` | Centre physician, the only role that records medical decisions (rule R-11) | DNR-02, DEF-01 |
| `centre_lab` | Laboratory staff | DEF-02 |
| `centre_inventory` | Inventory manager | STK-01, STK-05 |
| `centre_moderator` | Centre moderator, including the on-call designation of the rota | MOD-01, MOD-07 |
| `centre_coordinator` | Centre coordinator for outreach, sessions and events | ONB-04, OUT-01, DRV-01 |
| `centre_admin` | Centre administrator | ONB-04, ONB-05 |
| `regional_coordinator` | Regional coordinator for one viloyat, Karakalpakstan or Tashkent city (V1) | CTR-04 |
| `super_admin` | Super administrator (proposed): administers the platform roles and grants break-glass access | USR-03 |
| `platform_admin` | Platform administrator | CTR, USR, CFG |
| `platform_moderator` | Platform moderator: global moderation queue, national request oversight, the last after-hours step, sanctions and the platform evidence queue; the inventory's "trust moderator" | TRS-01, TRS-02, USR-04, GMA-08 |
| `support_agent` | Support agent | USR-06 |
| `compliance_officer` | Compliance officer (proposed); the inventory's "privacy officer" | PRA |
| `system` (not a role) | An automatic rule, count or timer | — |

### 1.4 Visibility vocabulary used in the "Visible to whom" columns

| Term | Who sees the object in that state |
|---|---|
| Public | Anyone, including guests, on public pages, the request board, share links and regional channels; always anonymised (PRV-05) and never indexed when ended |
| Self | The person the record is about |
| Requester | The request's author and any accepted delegate |
| Invitees | Holders of the family invitation link or code (status and anonymised card only) |
| Matched donors | Donors the matching engine selected and alerted (RSP-01, RSP-05) |
| Pledged donors | Donors with a pledge on that request |
| Centre | Staff of the responsible centre (moderating, case, site or crediting centre) whose role and site scope cover the object (ACC-07, ONB-04; 00-glossary-and-roles.md §4.6) |
| Other centres | Staff of other connected centres, only the minimised view a rule allows (for example deferral existence, class and end date, OD-05) |
| Hospital | Hospital department users (V1, HOS-02, HOS-04) for their own department's requests and cases |
| Region | Regional coordinator (V1, CTR-04) for centres in their viloyat |
| Host | The organisation lead (`org_lead`) of the host organisation, or the donor who created the event, for their own event (counts and roster under confidentiality terms, DRV-04) |
| Platform | Platform roles within their permissions (00-glossary-and-roles.md §4.6): `platform_admin`, `platform_moderator`, `support_agent`, `compliance_officer`, `super_admin` and, for aggregates only, `platform_analyst` |

### 1.5 Side-effect notation

| Notation | Meaning |
|---|---|
| Notify X [class, T] | Message to X through the NTF-01 cascade (Telegram first, SMS fallback, in-app inbox), using an NTF-03 template of sensitivity class public, personal or health; T = transactional, always delivered and outside the contact budget |
| Notify X [class, B] | Budgeted message: counts against the shared contact budget, quiet hours and digest rules (SHD-08); may be capped, delayed or routed to a staff list instead (OUT-02) |
| Ledger | Creates or changes a record of the verified donation ledger (SHD-05) |
| Counter | Updates a progress counter (request, case, event, team) |
| Doc | Issues or revokes a platform document with a verification code (PUB-10) |
| Task | Creates a work item for a named staff role, visible in its queue |
| Feed | Creates, edits or deletes a public card, share image or regional-channel post (PUB-04, REQ-04, NTF-06) |

Health-class messages carry only "you have a new message" with a link behind login or PIN; SMS never carries health terms (NTF-03). Every transition writes an audit entry (rule R-2), so audit is not repeated in the tables.

### 1.6 Rules that apply to every machine

1. **R-1 Single owner.** Each machine has one owner feature (section 2.1). Other features read states and request transitions through the owner's rules; they never define their own copy of the machine.
2. **R-2 Audit.** Every transition records actor, role and scope, channel (web, donor bot, mini app, staff bot, desk, system), previous and new state, reason code and timestamp (PRV-03). Corrections never delete history; they add a reversing transition.
3. **R-3 Reasons and wording.** Transitions that end, refuse or restrict something carry a CFG-07 reason code. User-facing text comes from the code; codes flagged internal-only are never shown outside staff screens.
4. **R-4 Concurrency.** A transition is checked against the state at the moment it is committed. If the state has moved (for example a donor taps "Confirm" on a pledge that was just released), the action is refused with a plain "this is no longer possible" message showing the current status (BOT-02 graceful degradation). When two actors act at once, the first committed action wins.
5. **R-5 Time.** All timers run in Asia/Tashkent (UTC+5, no daylight saving). Date timers fire at 00:00 (start of day) or 23:59 (end of day) local time as stated. "Working hours" and "working days" come from the centre's moderation hours and opening hours (ONB-05) and the holiday calendar (CFG-03).
6. **R-6 Terminal states.** A terminal state changes only through the re-open or correction transitions named in its row. Re-opening never resurrects a compassionate, takedown, fraud or deceased ending.
7. **R-7 Switches block, they do not move.** Kill switches and regional enablement (CFG-06: public request board, request fan-out, guest submissions, pledging) block the transitions they cover but never move objects between states; when a switch is turned back on, objects continue from where they were.
8. **R-8 Offline.** Transitions recorded on an offline mobile session (SCH-07) carry device time and a recorded-offline flag, are applied in time order on sync, follow the SCH-07 conflict rules, and trigger ledger credits and donor messages only after sync.
9. **R-9 Messages.** Messages named in a side effect obey the sensitivity classes of NTF-03, consent and preferences (NTF-02) and, when budgeted, the contact budget (SHD-08). The cascades of section 15 (suspension, deletion, death) override every message listed in a machine.
10. **R-10 Derived states.** Coverage, eligibility, tier and recognition states are recomputed whenever their inputs change, including reversals; staff cannot set them by hand.
11. **R-11 Medical authority.** Medical states (deferrals, screening outcomes, lab outcomes) are set only by authorised centre roles. Donor self-assessment can reach only the advisory state `donor_status.self_deferred`; the physician's decision on the day overrides any platform status (RUL-01).
12. **R-12 Minimum disclosure.** A state that implies medical information (deferral, lab result, "could not donate") is shown to requesters, hosts and other centres only in the neutral form defined in its row (PRV-02, REQ-05).

## 2. Lifecycle index and object links

### 2.1 Index

| # | Lifecycle | Machine(s) | Owner feature | Main readers | First used |
|---|---|---|---|---|---|
| 3 | Blood request | `request` | SHD-04 | REQ-01, REQ-03, REQ-04, MOD-01, MOD-06, MOD-07, RSP-01, RSP-02, RSP-05, PUB-04, NTF-06, TRS-02, ANA-01 | MVP |
| 4 | Pledge (per pledge visit) | `pledge` | RSP-03 with RSP-04 and MOD-03 | REQ-03, ONB-06, OUT-02, SAF-04 | MVP |
| 5 | Replacement case | `replacement_case` | SHD-06 | MOD-02, MOD-06, REQ-05, RSP-04, HOS-04, PUB-10 | MVP |
| 6.1 | Appointment | `appointment` | APT-02 with APT-03, SCH-03, SCH-04 | APT-04, BOT-02, DNR-01, RPT-05 | MVP |
| 6.2 | Walk-in intent | `walk_in_intent` | APT-07 | SCH-03, DNR-01, RPT-05, DPR-02 | MVP |
| 7.1 | Attendance (visit) | `attendance` | DNR-04 with DNR-01..DNR-03 | RPT-05, SCH-03, LCY-01, DRV-05, RSP-04 | MVP |
| 7.2 | Donation record verification | `donation` | SHD-05 | DPR-04, GAM-01..GAM-07, DNR-07, DNR-08, GMA-08, PUB-10 | MVP |
| 7.3 | Donation processing (lab and product chain) | `donation_processing` | SHD-05, updated by DEF-02, DEF-04, STK-04, STK-05, DEF-07 | LCY-04, ELG-05, DPR-02 | MVP (`collected`), V1 (other states) |
| 7.4 | Adverse reaction | `adverse_reaction` | DNR-05 | ELG-04, LCY-01 | V1 |
| 8.1 | Donor status (composite) | `donor_status` | DPR-02, reading RUL-02, DEF-01, ACC, SAF-04 | RSP-01, APT-02, NTF-05, DNR-09, LCY-02 | MVP |
| 8.3 | Deferral record | `deferral` | DEF-01 (self-deferral: ELG-01) | RUL-02, LCY-02, DNR-09, DNR-07 | MVP |
| 8.4 | Identity level | `identity_level` | ACC-03 with ACC-04 | REQ-01, RSP-03, DNR-01, GAM-06, USR-02 | MVP (levels 0-1), V1 (level 2) |
| 9.1 | Blood centre | `centre` | ONB-01 with CTR-02 | CTR-01, CTR-05, PUB-03, TRS-02 | MVP |
| 9.2 | Site and mobile unit | `site`, `mobile_unit` | ONB-03 | APT-01, SCH-01, SCH-05 | MVP |
| 10.1 | User account | `account` | ACC-01 with ACC-05, ACC-06, USR-04, USR-09 | all features | MVP |
| 10.2 | Phone binding and Telegram link (sub-lifecycles of the account) | `phone_verification`, `telegram_link` | ACC-05 (phone) and ACC-02 (Telegram), reading ACC-03 and ACC-04 | NTF-01, USR-06, OPS-02, SAF-03, BOT-01 | MVP |
| 10.3 | Staff role assignment | `role_assignment` | ACC-08 | ONB-04, USR-03, PRA-03, PRA-06 | MVP |
| 11.1 | Drive request | `drive_request` | DRV-01 | CTR-03 | V1 |
| 11.2 | Event, drive and campaign | `event` | SHD-07 | DRV-01, SCH-05, GRW-04, GRW-05, DRV-05, CNT-03, GAM-09 | V1 |
| 12.1 | Badge award | `badge_award` | GAM-03 with GMA-01 | DPR-08, GRW-08 | MVP |
| 12.2 | Tier | `tier` | GAM-02 with GMA-02 | GAM-05, DPR-08 | MVP |
| 12.3 | Regular donor status | `regular_donor_status` | GAM-07 | REQ-04, DNR-06, DPR-02 | MVP |
| 12.4 | Faxriy donor progress | `faxriy_progress` | GAM-06 with RPT-03, GMA-04 | DPR-06, DNR-09 | MVP (counting), V1 (nomination) |
| 12.5 | Milestone award delivery | `milestone_award` | GAM-04 | RPT-03 | V1 |
| 12.6 | Leaderboard period | `leaderboard_period` | GAM-05 with GMA-03, GMA-07 | GRW-03, PUB-09 | MVP |
| 13.1 | Moderation report | `report` | SAF-02 with TRS-01 | SAF-05, TRS-03 | MVP |
| 13.2 | Sanction | `sanction` | SAF-04 (ladder), applied by USR-04 and TRS-01 | all donor and requester features | MVP (mechanics), V1 (ladder) |
| 13.3 | Appeal against a decision | `appeal` | SAF-04 with MOD-01 and TRS-02 | CTR-04, USR-07 | MVP |
| 14.1 | Need level | `need_level` | STK-02 | PUB-03, APT-01, DPR-02, MOD-01 | MVP |
| 14.2 | Shortage declaration | `shortage` | OUT-03 with CNT-03, CNT-05 | GAM-09, GMA-06, SCH-01 | V1 |
| 14.3 | Broadcast (including shortage appeals) | `broadcast` | NTF-05 with OUT-01 | OUT-02..OUT-04, CNT-03, RSP-05 | MVP |

Sections 15 to 17 are not lifecycles: section 15 lists the cascades that one machine's transition causes in the others, section 16 holds the parameters and timer defaults of every machine, and section 17 lists the open items with their owners.

### 2.2 How the objects link

| From | To | Cardinality | Rule |
|---|---|---|---|
| Request | Pledge | 1 to many | A pledge belongs to exactly one request |
| Pledge | Pledge visit | 1 to many | Single-visit pledges have one visit; multi-visit pledges (platelets, plasma, granulocytes) have one visit per planned date (RSP-03); `pledge` states apply per visit |
| Pledge visit | Appointment or walk-in intent | 0..1 | A visit may be served by one appointment or one intent; an appointment or intent serves at most one pledge visit |
| Request | Replacement case | many to 0..1 | A replacement request links exactly one case once the case exists; a case may link several requests for the same patient admission |
| Appointment or walk-in intent | Attendance | 0..1 | An attendance can also exist without either (unplanned walk-in) |
| Attendance | Donation record | 0..1 | Created only for the outcomes `completed` and `under_collected` |
| Donation record | Request credit, case credit, event attribution | 0..1 each | One request, one case and one event code at most per donation (SHD-06, SHD-07) |
| Donation record | Badges, tier, regular status, Faxriy progress, leaderboards, team tallies | derived | Only `donation.verified` records that the counting rules admit (section 7.5) |
| Deferral record | Donor status | many to 1 | The most restrictive active deferral drives the eligibility dimension |
| Event | Appointments, intents, pledges, donations | 1 to many | Through the event code; one code per booking, intent or pledge |

### 2.3 Mapping from inventory and research wording to canonical names

| Term seen in the inventory or research | Canonical name | Note |
|---|---|---|
| "submitted", "on moderation" (SHD-04); `on_moderation` (DonorSearch); "Pending" (open-source centre tools) | `request.pending_moderation` | |
| "approved/active", `search_in_progress` (DonorSearch), "approved (live)" | `request.active` or `request.partially_covered` | Split by coverage, section 3.2 |
| "donors found" (SHD-04, DonorSearch `donors_found`) | `request.covered` | Pledges cover the target; credits do not yet |
| "fulfilled" (SHD-04), "search completed" (DonorSearch) | `request.fulfilled` | Credited donations reached the target |
| "partially fulfilled" (SHD-04) | outcome `partially_fulfilled` of `request.closed` or `request.expired` | An outcome, not a state |
| "transferred" (SHD-04, MOD-01) | transition "transfer" | The state is kept and the responsible centre changes |
| Brief's appointment "confirmed" | `appointment.booked` | Slot reserved and accepted by the system or centre |
| Brief's appointment "confirmed by one-tap" | `appointment.confirmed` | Same meaning as `pledge.confirmed` |
| "DNA", "not seen" (NHSBT) | `appointment.no_show` | |
| "intents become no-shows" (RPT-05) | `walk_in_intent.lapsed` | Intents never create reliability events |
| DonorSearch plan `done` and `abort` | `walk_in_intent.arrived` and `walk_in_intent.cancelled` | |
| NHSBT outcome codes 01 Donated, 02 Low Hb, 03 Samples only, 04 No donation (no numbers), 05 and 06 No donation (numbers issued, pack labelled) | `attendance.completed`, `attendance.deferred_at_screening` (reason low Hb), `attendance.samples_only`, `attendance.deferred_at_screening` or `attendance.left_without_donating`, `attendance.aborted` | Section 7.1 |
| SHD-05 status chain "collected, tested, released, discarded, withdrawn" | `donation_processing.collected`, `.lab_cleared` or `.lab_reactive`, `.released`, `.discarded`, `.withdrawn` | Section 7.3 |
| DonorSearch "Без справки", "На модерации", confirmed, rejected | `donation.pending_verification` (with or without evidence), `donation.verified`, `donation.rejected` | |
| "unclaimed" legacy records (DNR-07) | `donation.unclaimed` | |
| "temporary, indefinite, permanent" deferrals (DEF-01) | `donor_status.temporarily_deferred`, `.deferred_pending_review`, `.permanently_deferred` | |
| "just donated / in waiting period / eligible" (DRK, Lifeblood) | `donor_status.waiting_period`, `donor_status.eligible` | A waiting period is not a deferral |
| SHD-07 "running", "closed" | `event.in_progress`, `event.finished` | |
| DonorSearch achievement "received", "claimed" | `badge_award.earned`, `badge_award.claimed` | |
| GAM-02 example tier "regular at 5" | `tier.dedicated` (proposed display "Dedicated") | Renamed so that "regular" only ever means the legal regular-donor status of GAM-07 |
| Stock traffic light critical / need / no need / unknown (DonorSearch); Green to Red (NHSBT) | `need_level.critical`, `.needed`, `.sufficient`, `.unknown` | |
| "urgent appeal", "shortage appeal" (OUT-03) | `shortage` plus a `broadcast` with purpose `shortage_appeal` | Not the `appeal` machine |

## 3. Blood request (`request`, SHD-04)

A request asks for donors for one patient, one component and one responsible centre. Happy path: `draft → pending_moderation → active → partially_covered → covered → fulfilled → archived`. Desk-authored requests (MOD-06) and auto-approved department requests (HOS-03, V1) start at `active` (OD-07). Urgency (REQ-01) is an attribute with two SLA classes in this document, `urgent` and `standard`.

### 3.1 States

| State (display / machine) | Meaning | Visible to whom | Allowed transitions | Who or what triggers | Side effects |
|---|---|---|---|---|---|
| Draft / `draft` | Being filled in the form (web, bot, mini app, desk). Nothing is checked except field validation. | Self (author); for desk drafts the centre staff member who started it | → `pending_moderation`: submit with verified phone (OTP for guests), PRV-05 attestation and consent, required fields valid. → `active`: submit of a desk-authored request (MOD-06) or an auto-approved department request (HOS-03, OD-07). Discard or purge after `request.draft_retention_days` (no state kept). | `requester`, `guest`, `centre_registrar`, `centre_moderator`, `hospital_dept_user` (V1), `system` | On submit: request ID and short code issued; family invitation link and code issued at once (REQ-05); duplicate check and SAF-05 auto-hold check run; moderation SLA starts; Notify requester "received, expected time to decision" [personal, T] |
| Pending moderation / `pending_moderation` | Submitted and waiting for the responsible centre's decision. No public card, no matched alerts. Family invitation pledges are allowed (REQ-05). | Requester; Invitees (status "awaiting centre approval"); Centre (moderators and on-call rota); Region (V1); Platform (TRS-01 when on hold, TRS-02) | → `active`: approve (accepted groups and components set, target and search-until checked, PII checklist passed, not `on_hold`). → `needs_changes`: ask for information. → `rejected`: reject with reason. → `pending_moderation`: transfer to another centre (SLA restarts) or escalation step (MOD-07). → `cancelled`: withdrawn by requester, removed as invalid, or ended by the requester's account cascade (section 15.2). → `expired`: search-until date passed without a decision. | `centre_moderator`, on-call `centre_moderator`, `regional_coordinator` (V1), `platform_moderator` acting for the centre (OD-06), `requester`, `system` | Urgent requests outside moderation hours escalate on the MOD-07 chain (section 3.5) with Notify [personal, T] to each escalation step; requester sees expected time to decision; likely duplicates and stock context shown to the moderator (MOD-01); invitation pledges counted but no alerts sent |
| Needs changes / `needs_changes` | The moderator asked for information or corrections (hospital, quota, story, requisition, consent). The response clock runs. | Requester; Invitees (still "awaiting approval"); Centre; Platform | → `pending_moderation`: requester answers or edits (SLA restarts, same moderator preferred). → `rejected`: moderator rejects. → `expired`: no answer within `request.needs_changes_timeout_hours` or search-until passed. → `cancelled`: requester withdraws, or the requester's account cascade ends it (section 15.2). | `requester`, `centre_moderator`, `system` | Notify requester with the question [personal, T]; one reminder at half the timeout [personal, T]; moderator sees a diff of the answer |
| Rejected / `rejected` | The centre decided not to publish, with a coded reason (user-facing or internal-only text). Final unless resubmitted or overturned on appeal. | Requester (reason text, resubmit and appeal routes); Invitees (neutral "not approved"); Centre; Region (V1); Platform | → `pending_moderation`: resubmission within `request.resubmit_window_days`, at most `request.resubmission_cap` times; beyond the cap the resubmission enters with `on_hold` for TRS-01 review. → `active`: appeal overturned (section 13.3). → `archived`: after retention. | `requester`, `regional_coordinator` (V1), `platform_moderator` (TRS-02), `system` | Notify requester [personal, T]; Notify invitees with pledges, neutral wording [personal, T]; all open pledge visits → `pledge.released` (reason `request_ended`); appeal window opens |
| Active / `active` | Approved and recruiting; coverage is zero (no open pledge visit and no credit). | Public (anonymised card on the board, share link, regional channel post from V1); Matched donors; Requester; Invitees; Centre; Hospital (V1); Region (V1); Platform | → `partially_covered`, `covered` or `fulfilled`: coverage changes (section 3.2). → `pending_moderation`: material change after approval (contact person, phone, hospital, component, accepted groups, target). → `expired`: search-until passed. → `closed`: closed with reason. → `cancelled`: removed as invalid. → `active`: transfer (TRS-02 or receiving centre accepts). | `system`, `requester`, `centre_moderator`, `platform_moderator`, `platform_admin` | On entry by approval: Notify requester "approved" [personal, T]; fan-out to matched donors [personal, B, urgent-request class] (RSP-05); Feed: card and channel post published; staged radius widening if still uncovered after `request.alert_widening_after_minutes`; zero-match or cap-exhausted matches → Task on the centre outreach list (OUT-02); "still needed?" nudges to the requester (section 3.5) |
| Partially covered / `partially_covered` | Recruiting; coverage is above zero and below the target. | As `active`; the card shows "N of M donors" | → `covered`: coverage reaches target. → `active`: coverage falls back to zero. → `fulfilled`: credits reach target. → `pending_moderation`, `expired`, `closed`, `cancelled`, transfer: as for `active`. | `system`, `requester`, `centre_moderator`, `platform_admin` | Counter on card and requester dashboard; Notify requester of new pledges, digested after `request.pledge_notice_daily_cap` per day [personal, T]; fan-out continues |
| Covered / `covered` | Enough donors are on the way: open pledge visits plus credited visits reach the target while credits are still below it (inventory "donors found"). New pledges join a waitlist. | As `active`; the card shows "Donors found" and a waitlist option | → `fulfilled`: credits reach target. → `partially_covered`: coverage drops (withdrawal, no-show, release). → `pending_moderation`, `expired`, `closed`, `cancelled`, transfer: as for `active`. | `system`, `requester`, `centre_moderator`, `platform_admin` | Notify requester "donors found" [personal, T]; budgeted fan-out paused (resumes automatically if coverage drops); new pledges enter `pledge.waitlisted`; an unconfirmed pledge visit at T-24h triggers a waitlist offer |
| Fulfilled / `fulfilled` | Credited donations reached the target; recruitment ends automatically (MOD-03). | Requester; Pledged donors; Invitees; Centre; Hospital (V1); Platform; Public share link shows the final "fulfilled, thank you" state, off the board, not indexed | → `covered` or `partially_covered`: a credited donation is reversed within `request.reopen_window_hours` of fulfilment. → `archived`: after retention. Otherwise terminal. | `system`, centre correction (`centre_registrar`, `centre_moderator`) | Notify requester and credited donors (thank-you, non-emotive by default) [personal, T]; remaining open pledge visits and the waitlist → `pledge.released` (reason `request_ended`) with thanks; Feed: card and channel post edited to final state; Counter frozen; impact message to credited donors (LCY-04, V1); requester conversion journey starts (REQ-08, V1) |
| Expired / `expired` | Search-until passed (or the needs-changes answer never came, or no decision was made) without fulfilment or closure. | Requester; Pledged donors; Centre; Platform; Public share link shows "no longer active" | → previous coverage state: requester re-opens within `request.reopen_window_hours`, at most `request.max_reopens` times, with a new search-until inside the limits (a request that was never approved re-opens to `pending_moderation`). → `fulfilled`: credits recorded within `request.crediting_window_days` reach the target. → `archived`: after retention. | `requester`, `system`, centre crediting (`centre_registrar`) | Notify requester with re-open, close and new-request options [personal, T]; open pledge visits keep their own timers (a visit planned for today can still arrive and be credited); Feed: card leaves the board; outcome computed (section 3.3) |
| Closed / `closed` | Ended after approval by the requester, the centre or the platform for a coded reason other than fulfilment or expiry (section 3.3). | Requester; Pledged donors; Centre; Platform; Public share link shows "no longer active"; compassionate and takedown closures hide the card | → previous coverage state: re-opened by the responsible centre within `request.reopen_window_hours` when closed in error (never for compassionate, takedown or fraud reasons). → `archived`: after retention. Late credits update the counters without changing the state. | `requester`, `centre_moderator`, `platform_moderator`, `platform_admin`, patient or representative through a verified takedown (PRV-05), `system` (case settled, account closed) | All open pledge visits and the waitlist → `pledge.released`; Notify pledged donors per the reason's messaging rule [personal, T]; Feed: card removed from the board and channel posts edited or deleted; compassionate path: every nudge, alert and reminder stops at once, no celebration, neutral thanks, no reason in any message (PRV-05) |
| Cancelled / `cancelled` | Stopped because it must not continue: withdrawn by the requester before approval, or removed by the centre or platform as invalid (fraud, impersonation, duplicate of a live request, consent not obtained). | Requester (reason text unless internal-only); Centre; Platform; Public share link shows "no longer active" | → previous state: restored by `platform_moderator` within `request.reopen_window_hours` if removed in error. → `archived`: after retention. Otherwise terminal. | `requester` (before approval), `centre_moderator`, `platform_moderator`, `platform_admin` | Open pledge visits → `pledge.released`; Notify pledged donors neutrally [personal, T], with the scam-safety reminder when the reason is fraud (SAF-01); Feed: card and posts deleted; fraud reasons open a TRS-03 case (V1) |
| Archived / `archived` | Retention end state: patient reference anonymised, out of all working lists; aggregates and the anonymised audit remain (PRV-04). | Centre and Platform (anonymised record); aggregates in reports | None (terminal). A legal hold delays entry (PRV-04). | `system` after `request.archive_after_days` from the end state | Anonymisation; share link shows a generic "this request has ended"; requisition uploads were already deleted `request.requisition_delete_after_days` after the end (PRV-04) |

**Flags on a request.** `on_hold`: content auto-held (SAF-05) or capped resubmission; blocks approval until a platform moderator clears it, and while a live request's edited text is held the last approved text stays public. `stale`: the requester did not answer `request.stale_after_unanswered_nudges` consecutive "still needed?" nudges; budgeted fan-out pauses, the card shows "need not recently confirmed" and the centre gets a Task. `urgent`: SLA class. `hidden_from_public`: set by a patient or representative request, a compassionate closure or a moderator; the request keeps working through invitation links and the centre. `replacement`: linked to a replacement case. `desk_authored`: created at the desk (MOD-06).

### 3.2 Coverage rules

| Quantity | Definition |
|---|---|
| Target (donor visits) | Donors needed, shown to the family. For replacement requests it is derived from the hospital-stated quota in units through the per-component conversion of the catalogue (SHD-03, OD-08); otherwise entered as donors needed. Set or corrected by the moderator at approval. |
| Open pledge visits | Pledge visits in `pledged`, `confirmed` or `arrived` (waitlisted visits are excluded). |
| Credited visits | Pledge visits in `credited`, plus donations credited to the request without a pledge (a donor who gives the request or case code at the desk, a confirmed retroactive claim). |
| Coverage | Open pledge visits + credited visits. |
| State rule | Approved and coverage = 0 → `active`; 0 < coverage < target → `partially_covered`; coverage ≥ target and credited < target → `covered`; credited ≥ target → `fulfilled`. |

Crediting beyond the target is allowed only by an explicit staff decision (MOD-03) and never re-opens recruitment.

### 3.3 Closing reasons and outcomes

| Reason group | Ends in | Who may use it | Messaging rule |
|---|---|---|---|
| `fulfilled` (automatic) | `fulfilled` | `system` | Thanks allowed; non-emotive wording by default |
| `covered_from_stock` | `closed` | `centre_moderator`, `requester` | Family told no donors are needed now; pledged donors thanked and released |
| `no_longer_needed` | `closed` | `requester`, `centre_moderator` | Neutral thanks |
| `patient_discharged_or_transferred` | `closed` | `requester`, `centre_moderator` | Neutral thanks |
| `patient_died` (compassionate closure) | `closed` | `requester`, `centre_moderator` | Immediate stop of all nudges and alerts; no celebration; thanks to pledged donors without the reason; card hidden on request (SHD-04, PRV-05) |
| `patient_withdrew_consent` (takedown) | `closed` | patient or representative verified by phone or PINFL, `centre_moderator`, `platform_moderator` | Immediate hiding; neutral wording (PRV-05) |
| `duplicate_merged` | `closed` | `centre_moderator`, `platform_moderator`, `system` (merge of duplicate accounts, section 15.2) | Pledges move to the surviving request; each donor told where their pledge now counts |
| `case_settled` | `closed` | `system` | "The hospital's request is covered"; neutral thanks |
| `requester_account_closed` | `closed`; `cancelled` before approval | `system` | After a deletion only when no delegate or centre takes the request over; after a death always (section 15.2); neutral notices to pledged donors and invitees |
| `withdrawn_before_approval` | `cancelled` | `requester` | Invitees told neutrally |
| `invalid_or_fraud` | `cancelled` | `centre_moderator`, `platform_moderator` | Safety reminder to pledged donors; no accusation wording |
| Rejection reasons (CFG-07: cannot verify with hospital, incomplete, duplicate, outside centre scope, prohibited content, and others) | `rejected` | `centre_moderator` | User-facing text from the code; internal-only codes show a generic text |

The outcome attribute is computed at the end and shown in reports: `fulfilled` (credited ≥ target), `partially_fulfilled` (0 < credited < target) or `unfulfilled` (no credit). It replaces the inventory's "partially fulfilled" state.

### 3.4 Invariants

1. Nothing reaches the public or matched donors before approval: in `draft`, `pending_moderation`, `needs_changes` and `rejected` there is no card, no channel post and no alert; only invitation-link holders may pledge, and only in `pending_moderation` and `needs_changes` (REQ-05).
2. A request has exactly one responsible centre at any time, proposed from the hospital directory (HOS-01). A transfer before approval keeps `pending_moderation` and restarts the SLA at the receiving centre; a transfer after approval is made by TRS-02 or accepted by the receiving centre, keeps the coverage state and asks every pledged donor to re-confirm (`pledge: confirmed → pledged`) because the place of donation changed.
3. Approval requires: not `on_hold`; PII checklist passed (SAF-05, MOD-01); accepted groups and components set independently of the patient's group (replacement requests default to the centre's need profile or "any"); target set; search-until within limits.
4. Coverage states are derived (R-10). Staff change the inputs (credit, no-show, release), never the state.
5. A donation credits at most one request and at most one case; crediting a replacement request credits its case too (SHD-06).
6. A material change after approval (contact person, phone, hospital, component, accepted groups, a lower target) returns the request to `pending_moderation`, hides the card, pauses fan-out, keeps existing pledges and notifies pledged donors (REQ-03). Story edits are re-checked by auto-hold only.
7. Limits (REQ-03): at most `request.max_live_per_account` live requests per account and one live request per patient, component and hospital; a second one is handled as a duplicate.
8. Leaving the live states (`fulfilled`, `expired`, `closed`, `cancelled`) stops every budgeted message about the request at once; only transactional closing messages follow.
9. A public card or share link always renders the current state; ended requests leave the board and are not indexed (PUB-04, REQ-04).
10. Delegation (REQ-03): the delegate must accept at identity level 1; one acting requester at a time; the original author keeps read access.
11. The requester sees pledges through the public-profile rules (DPR-08) and never sees donor phone numbers, medical reasons or deferral details.

### 3.5 Timers

| Timer | Applies to | Default | Effect |
|---|---|---|---|
| Draft purge (`request.draft_retention_days`) | `draft` | 7 days after last edit | Draft deleted |
| Moderation SLA (`request.moderation_sla_urgent_minutes`, `request.moderation_sla_standard_working_hours`) | `pending_moderation` | urgent 60 minutes; standard 8 working hours | Shown to the requester as expected time to decision; breach nudges the centre (MOD-01, CTR-03) |
| After-hours escalation, urgent only (`request.escalation_on_call_minutes`, `request.escalation_regional_minutes`, `request.escalation_platform_minutes`) | `pending_moderation` outside the centre's moderation hours | on-call centre moderator at 30 minutes; regional coordinator at 60 minutes (once CTR-04 exists); platform moderator at 90 minutes, centre notified | MOD-07 chain; OD-06 default |
| Needs-changes timeout (`request.needs_changes_timeout_hours`) | `needs_changes` | urgent 6 hours; standard 48 hours | → `expired` |
| Resubmission (`request.resubmit_window_days`, `request.resubmission_cap`) | `rejected` | within 7 days; at most 2 resubmissions | Beyond the cap the request enters with `on_hold` |
| Search-until (`request.search_until_default_days`, `request.search_until_max_days`, `request.max_extensions`) | live states | default: the needed-by date, else 7 days after approval; maximum 30 days after approval; at most 3 extensions, each inside the maximum | At 23:59 of the search-until date → `expired` |
| "Still needed?" nudges (`request.still_needed_interval_hours`, `request.still_needed_before_end_hours`, `request.stale_after_unanswered_nudges`) | live states | every 72 hours (standard) or 24 hours (urgent), plus 24 hours before search-until | 2 unanswered nudges set `stale` |
| Alert widening, RSP-05 (`request.alert_widening_after_minutes`) | `active` | urgent 60 minutes; standard 12 hours without any pledge | Next radius preset or region step |
| Re-open window (`request.reopen_window_hours`, `request.max_reopens`) | `expired`, `closed`, `cancelled`, `fulfilled` (reversal) | 72 hours; one re-open | See state rows |
| Crediting window (`request.crediting_window_days`) | after any end state | 14 days | Late credits update counters; `expired` may become `fulfilled` |
| Requisition upload deletion (`request.requisition_delete_after_days`) | after any end state | 30 days (PRV-04) | Upload deleted |
| Archive (`request.archive_after_days`) | after any end state | 90 days | → `archived` |
| Live-request limit (`request.max_live_per_account`) | live states | 3 live requests per account (proposed); one per patient, component and hospital | A further request is refused or handled as a duplicate |
| Pledge-notice cap (`request.pledge_notice_daily_cap`) | live states | 5 notices a day (proposed) | Further pledge notices go into the daily digest |

## 4. Pledge (`pledge`, sub-lifecycle of the request; RSP-03, RSP-04, MOD-03)

A pledge is a donor's commitment to give for one request. States apply to each **pledge visit**: a single-visit pledge has one visit; a multi-visit pledge for platelets, plasma or granulocytes has one visit per planned date, each credited separately (RSP-03). A visit is served by an appointment, a walk-in intent or an "expected arrival" with no booking (RSP-04). Happy path: `pledged → confirmed → arrived → credited`.

### 4.1 States

| State (display / machine) | Meaning | Visible to whom | Allowed transitions | Who or what triggers | Side effects |
|---|---|---|---|---|---|
| Waitlisted / `waitlisted` | The request was `covered` when the donor pledged; the donor holds a numbered place and is offered a visit if coverage drops or an unconfirmed visit needs a stand-in. | Self; Requester (waitlist count only); Centre | → `pledged`: offer made and accepted within `pledge.waitlist_offer_accept_hours`. → `withdrawn`: donor leaves the waitlist. → `released`: request ended, or the offer was not needed by the planned date. | `system`, `donor` | Notify donor of the offer with one-tap accept [personal, T]; unanswered offers pass to the next place |
| Pledged / `pledged` | Committed for a planned date or slot, validated against intervals (RUL-02), the donor's other open pledges and appointments, and the open-pledge cap. Counts toward coverage. | Self; Requester (alias, tier and planned date per DPR-08; never a phone number); Pledged-donor list of the Centre (MOD-03); Other centres when the donor checks in there | → `confirmed`: one-tap confirmation from `pledge.confirm_request_hours_before`, or link to an appointment or intent that is itself confirmed. → `arrived`: check-in attaches the visit. → `withdrawn`: donor cancels. → `no_show`: arrival grace passed. → `released`: request ended, centre release, cascade (section 15) or a centre-recorded donation or deferral makes the date ineligible. | `donor`, `centre_registrar`, `system` | Masked contact relay through the bot opens (SAF-01, RSP-03); Notify requester (digest) [personal, T]; reminders follow APT-04 (section 4.3); Counter; a pledge on self-declared data is warned, never blocked ("verify at desk") |
| Confirmed / `confirmed` | The donor re-confirmed the visit (same meaning as `appointment.confirmed`). | As `pledged` | → `arrived`; → `withdrawn`; → `no_show`; → `released`. → `pledged`: the request was transferred to another centre after approval (re-confirmation needed). | `donor`, `system` | T-2h reminder with address, documents and checklist [personal, T] |
| Arrived / `arrived` | Checked in at a connected centre against this visit (QR, PINFL, intent or request code; MOD-03), at the responsible centre or another connected centre. | Self; Centre and crediting centre; Requester (counter "donor at the centre" without identity details); Platform | → `credited`: the attendance ends `completed` (or `under_collected` where the centre credits it) and the centre confirms the credit. → `released` (reason `could_not_donate`): attendance ends `deferred_at_screening`, `aborted`, `samples_only` or `left_without_donating`, or the centre refuses the credit (component mismatch, RSP-04). | `centre_registrar`, `system` | Attendance linked; case centre notified when the arrival is at another centre (RSP-04, OD-01); on release Notify requester "one donor could not donate today", no medical detail [personal, T] |
| Credited / `credited` | The visit's donation is credited to the request and, for replacement requests, to the case. | Self ("credited to request"); Requester (credited counter, donor shown per DPR-08); Centre and crediting centre; Hospital (V1, counts); Platform | → `released` (reason `credit_reversed`): only through an audited reversal of the donation or a credit moved to the correct request. Otherwise terminal. | `centre_registrar`, `centre_moderator`, `system` | Ledger: donation linked to request and case; Counter; Notify donor [personal, T] and requester [personal, T]; replacement-donation certificate available (MOD-02); request and case states recomputed |
| No-show / `no_show` | The planned date plus the arrival grace passed without check-in; set at close-out (RPT-05) or by staff (MOD-03). | Self (neutral message with a re-pledge option); Centre; Platform (reliability, SAF-04); Requester (generic "a donor could not come") | → `credited`: a retroactive claim for a donation made at a connected centre is confirmed within `pledge.retro_claim_window_days` of that donation. Otherwise terminal. | `system`, `centre_registrar`, `centre_moderator` | Counter; reliability event (SAF-04, V1) unless exempt; Notify donor [personal, T] |
| Withdrawn / `withdrawn` | The donor cancelled the visit before arrival; "late" when within `pledge.late_withdrawal_hours` of the planned date. | Self; Centre; Requester (only the generic "a donor cannot come", RSP-03) | → `credited`: retroactive claim as for `no_show`. Otherwise terminal. | `donor`, `support_agent` (on the donor's behalf) | Counter; waitlist offer if the request falls below target; late withdrawal is a reliability event (SAF-04, V1) |
| Released / `released` | Ended without donor fault: the request ended or was rejected, the waitlist place was not needed, the donor could not donate at the visit, the centre refused the credit, the credit was reversed, an account cascade applied, or the planned date became medically ineligible. | Self (reason in neutral words); Centre; Requester (counter only) | → `credited`: retroactive claim within the window when the donation actually happened. Otherwise terminal. | `system`, `centre_registrar`, `centre_moderator` | Notify donor [personal, T]: thanks when the request ended, neutral wording otherwise; never a reliability event |

### 4.2 Invariants

1. A donor holds at most `pledge.max_open_per_donor` open pledges (`waitlisted`, `pledged`, `confirmed`) across all requests, and all open pledge visits, appointments and intents are validated together against the RUL-02 intervals.
2. Validation warns on self-declared data and blocks only on centre-recorded donations and deferrals (RUL-02, APT-02).
3. A planned date lies between today and the request's search-until date; each visit of a multi-visit pledge has its own date, state and credit.
4. Group rules come from the request: replacement requests accept any group; group-specific requests accept the moderator's accepted groups and components, prefer centre-confirmed groups and warn donors whose group is self-declared (RSP-01, REQ-05).
5. Phone numbers stay masked: contact runs through the bot relay from `pledged` until `pledge.contact_relay_close_hours` after the visit ends, unless the donor opted in to share a number (SAF-01, RSP-03).
6. The requester never learns why a donor did not come or could not donate; "a donor cannot come" and "one donor could not donate today" are the only wordings (RSP-03, REQ-05).
7. One donation credits at most one pledge visit; a visit is credited at most once.
8. Only `no_show` and late `withdrawn` feed reliability scoring; centre-side cancellations, medical deferrals and pregnancy are exempt (SAF-04); `released` never counts.
9. In `pending_moderation` and `needs_changes` only invitation-link pledges exist; if the request is rejected they are released and the invitees are told (REQ-05).
10. Arrival at another connected centre is valid: that centre attaches the pledge or case at check-in and the responsible centre is notified (RSP-04, OD-01).

### 4.3 Timers

| Timer | Default | Effect |
|---|---|---|
| Confirmation request (`pledge.confirm_request_hours_before`) | 48 hours before the planned date (APT-04) | One-tap Confirm or Reschedule; `pledged` stays until answered |
| Second nudge and waitlist offer (`pledge.second_nudge_hours_before`) | 24 hours before, if still unconfirmed and the request is `covered` | Waitlist offer sent; the unconfirmed visit stays valid |
| Final reminder (`pledge.final_reminder_hours_before`, `pledge.walk_in_reminder_time`) | 2 hours before a slot, or 08:00 on the planned date for walk-in visits | Address, documents to bring, checklist |
| Arrival grace (`pledge.arrival_grace_days`) | planned date + 1 day | After the next close-out → `no_show` |
| Late withdrawal threshold (`pledge.late_withdrawal_hours`) | within 24 hours of the planned date | Withdrawal marked late |
| Retroactive claim window (`pledge.retro_claim_window_days`) | 14 days after the donation (RSP-04, MOD-03, SHD-06) | No-show, withdrawn or released visits may become `credited` |
| Waitlist offer acceptance (`pledge.waitlist_offer_accept_hours`) | 4 hours | Offer passes to the next place |
| Contact relay closes (`pledge.contact_relay_close_hours`) | 48 hours after the visit ends | Bot relay stops |
| Open-pledge cap (`pledge.max_open_per_donor`) | 3 open pledges per donor across all requests (proposed) | A further pledge is refused |

## 5. Replacement case (`replacement_case`, SHD-06)

A case links a hospital patient admission, the family, the case centre and the donors who give "for the patient". Blood goes to general supply; the case counts credits, it never reserves units. Happy path: `open → in_progress → settled → closed`. The brief's "linked donors" and "credited units" are the two counters of `in_progress`.

### 5.1 States

| State (display / machine) | Meaning | Visible to whom | Allowed transitions | Who or what triggers | Side effects |
|---|---|---|---|---|---|
| Open / `open` | Case created with anonymised patient ID, hospital and department from the directory, component, hospital-stated quota in units with the donors-needed conversion (OD-08) and needed-by; no donor linked and no unit credited. | Requester and family (counter through the linked request or the desk short code); Centre (case centre); Hospital (V1, HOS-04); Region (V1, CTR-04, for cross-centre coordination); Platform (TRS-02). Never public except as the anonymised counter of a linked request card. | → `in_progress`: first linked donor (pledge or case-tagged arrival) or first credit. → `settled`: a single credit meets the quota. → `closed`: reason `waived_by_hospital`, `patient_discharged`, `patient_died`, `transferred`, `opened_in_error` (zero credits only) or `lapsed`. | `centre_registrar`, `centre_moderator` (MOD-02 from an approved request, MOD-06 at the desk), `hospital_dept_user` (V1), `system` | Case reference, printed short code, QR and Telegram deep link for the family (MOD-06); linked request created or linked; Notify family [personal, T] |
| In progress / `in_progress` | At least one donor linked or one unit credited, and credited units below the quota. Counters: linked donors (open pledge visits and case-tagged arrivals) and credited units. | As `open`; Other centres that credited a unit see their own credit | → `settled`: credited units reach the quota. → `open`: all links released and no credit (derived). → `closed`: reason `partially_settled`, `waived_by_hospital`, `patient_discharged`, `patient_died` or `transferred`. | `system`, `centre_registrar`, `centre_moderator` | Counter; Notify family of credits (digest) [personal, T]; relation to the patient captured at every case-tagged check-in, and repeated "unknown relation" donors surface to SAF-01 pattern detection; cross-centre credits notify the case centre (OD-01) |
| Settled / `settled` | Credited units reached the hospital quota. The centre must confirm to the hospital and close. | As `in_progress` | → `closed`: the centre records the confirmation to the hospital (phone or printout at MVP, HOS-04 from V1). → `in_progress`: a credit is reversed before closure. | `system` (entry), `centre_registrar`, `centre_moderator` (close) | Notify family "the hospital's request is covered" [personal, T]; linked live requests end as `fulfilled` or `closed` (reason `case_settled`); Doc: replacement-donation certificates naming the case ID and credited units become available (MOD-02, PUB-10); Task: confirm to the hospital |
| Closed / `closed` | Finished, with the hospital confirmation recorded or another coded reason. | Requester and family (final counter); Centre; Hospital (V1); Platform | → `in_progress`: re-opened by the case centre within `replacement_case.reopen_window_days` when the hospital raises the quota for the same admission; otherwise a new case is opened. Late credits within the claim window update the counter without changing the state. | `centre_registrar`, `centre_moderator`, `system` (lapse) | Linked live requests closed (reason `case_settled` or the case's reason); Notify family [personal, T]; hospital confirmation printout; patient-died closures follow the compassionate messaging rule |

### 5.2 Invariants

1. One donation credits at most one case; a donor or requester may claim a recorded donation for a case within `replacement_case.claim_window_days` of the donation, and staff confirm it with one tap (SHD-06).
2. Cases accept any blood group by default; the centre may set a need profile (groups, components) that crediting enforces, refusing mismatches (RSP-04).
3. Cross-centre crediting is allowed with hospital consent; the crediting centre is recorded on the ledger and the case centre is notified (OD-01 default).
4. The quota is stored in units; the family sees donors needed through the catalogue conversion (OD-08).
5. Replacement donations are free donations for recognition; whether they count toward regular-donor status is OD-02 (default: they count, flagged for review).
6. A case covers one patient admission; several requests may link to it; a request links at most one case.
7. `opened_in_error` is allowed only with zero credits; every other closure keeps credited units and certificates.
8. Reversal of a credited donation decrements the case: a `settled` case returns to `in_progress`; a `closed` case keeps its state, the certificate is revoked (PUB-10) and the case centre gets a Task.

### 5.3 Timers

| Timer | Default | Effect |
|---|---|---|
| Claim window (`replacement_case.claim_window_days`) | 14 days after the donation (SHD-06) | Claims after the window are refused |
| Close reminder (`replacement_case.close_reminder_working_days`) | 2 working days after `settled` | Task repeated until closed |
| Needed-by passed | at 23:59 of the needed-by date with credits below quota | Task "extend or close" |
| Stale case (`replacement_case.stale_after_days`) | 30 days without a new link or credit | Task "close or keep" |
| Lapse (`replacement_case.lapse_after_days`) | 30 days in `open` with no link, no credit and no live request | → `closed` (reason `lapsed`) |
| Re-open window (`replacement_case.reopen_window_days`) | 7 days after `closed` | See state row |

## 6. Appointment and walk-in intent (`appointment`, `walk_in_intent`; APT, SCH)

Which of the two a donor sees at a site is decided by the centre's walk-in policy (ONB-05): walk-in only, intent plus walk-in, or slots. Walk-ins without any record are always accepted at the desk. Happy paths: appointment `booked → reminded → confirmed → checked_in → completed`; intent `declared → expected_today → arrived`.

### 6.1 Appointment states

| State (display / machine) | Meaning | Visible to whom | Allowed transitions | Who or what triggers | Side effects |
|---|---|---|---|---|---|
| Requested / `requested` | The donor asked for a visit that needs centre approval before a slot is held: "request an appointment" for needed groups (SCH-02, V1), a pool or type that requires staff approval, or a type awaiting a qualification check. | Self; Centre (registrar, centre admin) | → `booked`: centre accepts and assigns a slot. → `cancelled_by_centre`: declined, or not answered within `appointment.request_response_hours` (reason `request_declined` or `request_lapsed`). → `cancelled_by_donor`: donor withdraws. | `centre_registrar`, `centre_admin`, `donor`, `system` | Notify donor of the decision with alternatives when declined [personal, T] |
| Booked / `booked` | A slot is reserved for the donor (the brief's "confirmed" by system or centre); counts against capacity and the relevant pool (SCH-01). | Self; Centre (day view, planned arrivals); Host (count, and roster for organisation leads under DRV-04 terms, V1); Requester sees only the planned date of a linked pledge | → `reminded`: confirmation request sent. → `confirmed`: donor confirms early. → `checked_in`. → `cancelled_by_donor`. → `cancelled_by_centre`. → `rescheduled`. → `no_show`. | `donor`, `centre_registrar` (staff-created booking, SCH-03), `system` | Notify donor with booking details and calendar export [personal, T]; conflict check with open pledges and intents; "verify at desk" flag when booked on self-declared data (APT-02); linked pledge visit attached; reminder journey scheduled (section 6.4) |
| Reminded / `reminded` | Awaiting confirmation: the Confirm or Reschedule message was sent and not answered. | Self; Centre (arrival monitor shows "unconfirmed") | → `confirmed`: one tap. → `rescheduled`: Reschedule button. → `checked_in`: donor comes without answering. → `cancelled_by_donor`. → `cancelled_by_centre`. → `no_show`. | `system`, `donor`, `centre_registrar` | Second nudge at T-24h [personal, T]; an unconfirmed slot may be offered to a waitlisted donor at T-24h while this booking stays valid (APT-04) |
| Confirmed / `confirmed` | The donor confirmed with one tap, or booked less than `appointment.confirm_request_hours_before` before the slot (a fresh booking counts as confirmation). | Self; Centre | → `checked_in`. → `cancelled_by_donor`. → `cancelled_by_centre`. → `rescheduled`. → `no_show`. | `donor`, `system` | Final reminder 2 hours before with address, documents to bring and checklist [personal, T]; questionnaire pass invitation on the day (APT-05, V1) |
| Checked in / `checked_in` | The desk identified the donor and attached the visit to this appointment (DNR-01); an attendance exists (`attendance.checked_in`). | Self; Centre; Host (counter only) | → `completed`: the linked attendance reaches an outcome state. | `centre_registrar`, `system` | Attendance created; linked pledge visit → `pledge.arrived`; appointment holders are served before walk-ins (SCH-03) |
| Completed / `completed` | The visit happened and its attendance has an outcome, whatever the medical result. | Self (history); Centre | Terminal. | `system` | "Kept appointment" behaviour credit where GMA-01 defines it; the post-visit journey (LCY-01) is driven by the attendance outcome, not by this state |
| No-show / `no_show` | The slot passed without check-in; marked by staff after `appointment.no_show_after_minutes` or automatically at close-out (RPT-05). | Self (neutral "we missed you" with a rebooking link); Centre; Platform (reliability) | → `checked_in`: staff correction on the same day before close-out (the donor was present but not attached). Terminal after close-out; later corrections follow DNR-04 reversal rules. | `centre_registrar`, `system` | Reliability event (SAF-04, V1) unless exempt; Notify donor [personal, T]; linked pledge visit → `pledge.no_show` after its own grace |
| Cancelled by donor / `cancelled_by_donor` | The donor cancelled; marked late when inside the centre's cancellation notice (ONB-05). | Self; Centre | Terminal (a new booking is a new appointment). | `donor`, `support_agent` (on request) | Slot released at once (APT-03) and offered to the waitlist; late cancellation is a reliability event (SAF-04, V1); linked pledge visit → `pledge.withdrawn` unless the donor keeps the pledge with a new date |
| Cancelled by centre / `cancelled_by_centre` | The centre cancelled the slot or session with a coded reason (staff sickness, equipment, transport, blood-type prioritisation; SCH-04), or declined or lapsed a request, or the system cancelled it because the date became medically ineligible (reason `not_eligible_on_date`). Short notice when inside `appointment.short_notice_hours`. | Self; Centre; Platform (KPI) | Terminal (rebooking creates a new appointment). | `centre_registrar`, `centre_admin`, `system` | Notify donor with the reason and one-tap alternatives [personal, T]; this notice cannot be switched off (NTF-02); short-notice cancellation KPI (RPT-01); never a reliability event for the donor; a linked pledge visit returns to `pledge.pledged` without a date link and the donor is asked to choose a new date |
| Rescheduled / `rescheduled` | Replaced by a successor appointment; this record keeps the history and points to the successor. | Self; Centre | Terminal; the successor starts in `booked`, or `confirmed` when inside the confirmation window. | `donor`, `centre_registrar` | Old slot released; reminders re-planned; linked pledge visit and event code move to the successor; `initiated_by` (donor or centre) recorded so centre-initiated changes count in the cancellation KPI; rescheduling inside the notice period is not a late cancellation |

### 6.2 Walk-in intent states

| State (display / machine) | Meaning | Visible to whom | Allowed transitions | Who or what triggers | Side effects |
|---|---|---|---|---|---|
| Declared / `declared` | The donor said "I plan to come on DATE to SITE for TYPE" (APT-07), optionally with a pledge, case or event code. The intent appears in the site's planned-arrivals list for that date (SCH-03). | Self; Centre (planned arrivals); Requester (planned date of a linked pledge); Host (count) | → `expected_today`: at 00:00 of the planned date. → `arrived`: the desk attaches it early, inside `walk_in_intent.attach_window_days`. → `converted`: the donor turns it into a booking where the site publishes slots. → `cancelled`: the donor cancels or the site is closed that day. | `donor`, `centre_registrar` (staff-created intent), `system` | Notify donor with QR, site hours and documents to bring [personal, T]; one-tap confirmation sets the flag `donor_confirmed`, which orders the planned-arrivals list; "verify at desk" flag on self-declared data |
| Expected today / `expected_today` | The planned date is today. | Self (home countdown with map, DPR-02); Centre (today's planned arrivals and arrival monitor) | → `arrived`: check-in attaches it. → `lapsed`: at the site's close-out of the planned date, or 23:59 if the site has no close-out that day. → `cancelled`. | `system`, `centre_registrar`, `donor` | Morning reminder with address and documents [personal, T]; questionnaire pass invitation (APT-05, V1) |
| Arrived / `arrived` | The desk attached the intent at check-in; an attendance exists. | Self; Centre; Host (count) | Terminal. | `centre_registrar` | Attendance created; linked pledge visit → `pledge.arrived`; event attribution from the intent's code |
| Lapsed / `lapsed` | The planned date ended without arrival (RPT-05 counts these as no-shows in reports). A soft plan: never a sanction. | Self; Centre (show-rate KPI) | → `arrived`: the desk attaches it inside `walk_in_intent.attach_window_days` after the date (the donor came a day late). Otherwise terminal. | `system`, `centre_registrar` | Notify donor "plan another day?" [personal, B]; a linked pledge visit follows its own arrival grace (section 4.3) |
| Cancelled / `cancelled` | The donor dropped the plan, or the site is closed that day (SCH-04), or the date became medically ineligible (reason `not_eligible_on_date`). | Self; Centre | Terminal. | `donor`, `centre_registrar`, `centre_admin`, `system` | Removed from planned arrivals; centre-side reasons Notify donor with alternatives [personal, T] |
| Converted / `converted` | Replaced by an appointment with the same purpose and codes. | Self; Centre | Terminal; the appointment starts in `booked`. | `donor`, `system` | Codes and pledge link move to the appointment |

### 6.3 Invariants

1. A donor holds at most one open intent per date and one open appointment per time slot; all future appointments, intents and pledge visits are validated together against RUL-02 (warning on self-declared data, block on centre-recorded donations and deferrals).
2. Booking is never blocked on self-declared data; the slot is flagged "verify at desk" (APT-02). Apheresis types require a valid qualification once DEF-06 exists (V1) and show "checked at the desk" before.
3. An appointment or intent carries at most one event code and serves at most one pledge visit.
4. Appointment holders are served before walk-ins, within the same-day walk-in cap per site (SCH-03).
5. Template or capacity changes never drop bookings silently: affected appointments become `cancelled_by_centre` or `rescheduled` through SCH-04 with notices (SCH-01).
6. After a site's close-out no appointment for that day remains `booked`, `reminded` or `confirmed` and no intent remains `expected_today` (RPT-05).
7. A new centre-recorded deferral or donation cancels future appointments and intents whose dates fall inside it, with reason `not_eligible_on_date`, a confidential neutral notice and an offer of a date after the end; this is centre-side and never a reliability event.
8. Lapsed intents never create reliability events; appointment no-shows and late cancellations do, unless exempt (SAF-04, V1).
9. Centre cancellations are visible to the donor with a reason; cancelling by blood type without an explanation is not allowed (NHS lesson, SCH-04).

### 6.4 Timers

| Timer | Default | Effect |
|---|---|---|
| Booking confirmation | immediately on `booked` | Message with calendar export |
| Early reminder (`appointment.early_reminder_days_before`) | 3 days before the slot (APT-04) | Preparation tips |
| Confirmation request (`appointment.confirm_request_hours_before`) | 48 hours before the slot (APT-04) | `booked → reminded` |
| Second nudge and waitlist offer (`appointment.second_nudge_hours_before`) | 24 hours before, if unanswered | Nudge; slot may be offered to a waitlisted donor |
| Final reminder (`appointment.final_reminder_hours_before`) | 2 hours before the slot (APT-04) | Address, documents, checklist |
| Centre response to a requested appointment (`appointment.request_response_hours`) | 24 hours | → `cancelled_by_centre` (reason `request_lapsed`) |
| No-show marking (`appointment.no_show_after_minutes`) | staff may mark 60 minutes after slot start; system marks at close-out | → `no_show` |
| Donor cancellation notice (`appointment.cancellation_notice_hours`) | per centre (ONB-05); default 24 hours | Later cancellations are late |
| Short-notice centre cancellation (`appointment.short_notice_hours`) | inside 48 hours of the slot (NHSBT definition) | KPI flag |
| Intent reminders (`walk_in_intent.eve_reminder_time`, `walk_in_intent.morning_reminder_time`) | 18:00 on the day before and 08:00 on the planned date | Messages |
| Intent day start | 00:00 of the planned date | `declared → expected_today` |
| Intent lapse | site close-out of the planned date, or 23:59 | → `lapsed` |
| Intent attach window (`walk_in_intent.attach_window_days`) | 1 day before or after the planned date | Desk may attach the intent |
| Questionnaire pass validity | until midnight of the day it was produced (APT-05) | Pass expires |
| Intent planning horizon (`walk_in_intent.planning_horizon_days`) | up to 30 days ahead | Later dates refused |

## 7. Attendance and donation

A visit that reaches check-in is an **attendance**, and every attendance ends in exactly one outcome. Two outcomes, `completed` and `under_collected`, create one **donation record** in the verified donation ledger (SHD-05); every other outcome leaves no ledger record (section 2.2). A donation record has two independent status dimensions: its **verification** (`donation`, section 7.2), which decides whether it counts anywhere, and its **processing** (`donation_processing`, section 7.3), which follows the collected blood through the laboratory and stock. Donor complications are recorded against the attendance (`adverse_reaction`, section 7.4). Section 7.5 states which records count for each recognition mechanic.

In sections 7 to 9, "01 §n" cites 01-domain-rules.md. Codes such as TD-01b, TS-01, PD-06, PL-01, R-INT-04, R-QUA-04, CNF-12 and the laboratory result codes (written "result R-04") are defined there; "rule R-n" means the rules of section 1.6 of this document.

### 7.1 Attendance (`attendance`, DNR-04 with DNR-01..DNR-03)

An attendance starts when the desk identifies the person at a site or mobile session (DNR-01) and ends with an outcome recorded by staff (DNR-04); the daily close-out of the site (RPT-05) locks it. It may serve one appointment or walk-in intent, one pledge visit, one replacement case and one event code, or none of them (an unplanned walk-in). Happy path: `checked_in → in_screening → accepted → in_collection → completed`. The six outcome states (`completed`, `under_collected`, `aborted`, `samples_only`, `deferred_at_screening`, `left_without_donating`) carry the NHSBT outcome codes mapped in section 2.3. Taking part in a typing event (DRV-07) is not an attendance; a walk-in turned away at the desk because the same-day walk-in cap is reached (SCH-03) is not checked in and has no attendance.

#### 7.1.1 States

| State (display / machine) | Meaning | Visible to whom | Allowed transitions | Who or what triggers | Side effects |
|---|---|---|---|---|---|
| Checked in / `checked_in` | The registrar identified the person (QR card, PINFL, document number, phone, intent or request code, or name in either script), verified the identity document, recorded that the Unified Donor Centre check was made (01 R-SCR-01), recorded the Regulation 2556 category and, for replacement donors, the relation to the patient, and attached the visit to an appointment, intent, pledge visit, case or event code, including cases and pledges held at another connected centre. The same moment as `appointment.checked_in`. | Self; Centre (planned arrivals and arrival monitor, SCH-03); Host (V1, counter only); Requester only through `pledge.arrived` ("donor at the centre"); the centre holding an attached case or pledge sees the arrival without medical detail | → `in_screening`: questionnaire review starts. → `left_without_donating`: the person leaves before screening, or the check-in was recorded in error (internal reason `checked_in_in_error`, excluded from show-rate and deferral KPIs). | `centre_registrar`; `centre_nurse` or `centre_physician` when the questionnaire review starts; `system` (QR scan; offline sync under rule R-8) | Attendance created with site, session and time; linked appointment → `appointment.checked_in`, intent → `walk_in_intent.arrived`, pledge visit → `pledge.arrived`; Counter: case linked donors (section 5.1) and event arrivals; arrival for a case or pledge of another centre notifies that centre (RSP-04, OD-01); an unregistered walk-in gets a person record with consent (DNR-01) and the identity level is updated (section 8.4); the desk sees donor status, hard and soft next-eligible dates and "verify at desk" flags (sections 8.1, 8.2) and deferrals of other centres in the minimised form (OD-05) |
| In screening / `in_screening` | Questionnaire (home draft confirmed or completed on site, exact version stored), private interview, vitals and haemoglobin with the same-visit venous retest when borderline, express ABO and Rh at a first visit (DNR-02, DNR-03). At the first visit the written health-data consent and the infection-testing consent are captured here (PRV-01, OD-09; questions Q-20 and D-01). | Self; Centre (arrival monitor shows "in screening"); Host (V1, counter only) | → `accepted`: the physician accepts the donor. → `deferred_at_screening`: the physician records a deferral, a medical referral or "not today". → `samples_only`: the physician decides that only samples are taken. → `left_without_donating`: the person leaves before a decision, or declines the testing consent or the declaration (reason `declined_consent`). | `centre_physician` (decisions); `centre_nurse` (vitals, haemoglobin, express typing and the review it prepares, without decisions); `centre_registrar` (the person leaves); `donor` (leaves or declines) | Flagged answers show the suggested codes to the physician and never defer automatically (01 R-QST-05); threshold checks separate hard stops from warnings (RUL-04); an express-typed group is written to the profile (DPR-01); physician overrides are recorded with justification (01 R-OVR-02) |
| Accepted for donation / `accepted` | The physician accepted the donor and set the donation type and volume (01 R-SCR-03, R-VOL-01); the donor waits for or sits in the chair. | Self; Centre | → `in_collection`: venepuncture succeeded. → `aborted`: no collection achieved (failed venepuncture, the donor withdrew or felt unwell before the needle, equipment failure). → `samples_only`: the plan changed to samples only. → `left_without_donating`: the donor left before the chair. | `centre_nurse` or `centre_physician` (collection staff, 00-glossary-and-roles.md §4.3), `donor`, `system` (offline sync) | Unit and sample numbers may be issued (DNR-04); on an offline mobile session an unknown cross-centre deferral status needs the physician's acknowledgement before → `in_collection` (SCH-07) |
| In collection / `in_collection` | Venepuncture done; the collection or apheresis procedure is running; start time recorded. | Self; Centre | → `completed`: full collection. → `under_collected`: stopped below the minimum volume for the type, or interrupted after venepuncture (01 R-INT-04). | `centre_nurse` or `centre_physician`, `system` (offline sync) | The observation clock starts at the end of collection (section 7.1.3); reactions are recorded against this attendance (section 7.4) |
| Donated / `completed` | A full donation was collected (NHSBT 01): type, volume validated against the rule profile, start and end time, category, free or paid basis, case and event code recorded. | Self (history and confirmation, DPR-04); Centre; Other centres (visit and outcome in DNR-09); Host (V1, counts only); Requester only through `pledge.credited` (section 4); Public only through counters and the public profile (DPR-08) | → another outcome state: correction (section 7.1.2, invariant 4). Otherwise terminal. | `centre_nurse` or `centre_physician` (one-click confirmation under the segregation-of-duties checks of ONB-04 and 00-glossary-and-roles.md §4.7), `system` (offline sync) | Ledger: donation record created as `donation.verified` (source centre-recorded) and `donation_processing.collected`; next-eligible dates and donor status recomputed (sections 8.1, 8.2); linked pledge visit ready for crediting (`pledge: arrived → credited` when the centre confirms); case credit (SHD-06) and event attribution (SHD-07); appointment → `appointment.completed`; post-visit thank-you with aftercare advice (LCY-01) [personal, T]; at a first donation the group-reveal hook (DPR-05); Doc: donation confirmation and, from V1, the employer certificate (DNR-06); recognition recalculated (section 7.5) |
| Under-collected / `under_collected` | Collection started but stopped below the minimum volume for the type, or an apheresis procedure was interrupted after venepuncture. | As `completed`; Self sees "donation not completed" in neutral words | → another outcome state: correction. Otherwise terminal. | As `completed` | Ledger: donation record created with the flag `under_collected`; it starts intervals and counts toward caps (01 R-INT-04, `interval.undercollected_counts_as_donation`, CNF-12) but counts for no recognition except the attempted-donation badge (section 7.5); the centre decides whether a linked pledge visit is credited (`pledge.credited`) or released (reason `could_not_donate`); appointment → `appointment.completed`; aftercare message [personal, T]; Doc: as `completed` (V1) |
| No collection / `aborted` | Accepted for collection, but no blood was collected: failed venepuncture, the donor withdrew or felt unwell before the needle, or equipment failed (NHSBT 05 and 06). | Self ("visit recorded, no donation today"); Centre; Other centres (visit and outcome); Host (V1, counted as "did not donate") | → another outcome state: correction. Otherwise terminal. | `centre_nurse` or `centre_physician` | No ledger record and no interval; linked pledge visit → `pledge.released` (reason `could_not_donate`) with the neutral notice to the requester; appointment → `appointment.completed`; attempted-donation badge (section 7.5); Doc: deferred-attendance document (DNR-06, V1); a reaction before the needle is recorded under section 7.4 |
| Samples only / `samples_only` | Samples were taken without a donation, by plan or by decision: plasma quarantine retest (DEF-04, ELG-05), programme entry or clearance tests (DEF-06), confirmatory or retest samples (DEF-03) (NHSBT 03). | Self ("samples taken, no donation"); Centre; Other centres (visit and outcome) | → another outcome state: correction. Otherwise terminal. | `centre_physician` (the decision), `centre_nurse` (records the samples) | No ledger record and no interval (01 R-INT-05); a qualifying quarantine retest sample counts as the retest of the held plasma (section 7.3) and earns the plasma-retest returner badge (01 R-QUA-04); linked pledge visit → `pledge.released` (reason `could_not_donate`); appointment → `appointment.completed` |
| Deferred at screening / `deferred_at_screening` | The physician decided not to collect today: low haemoglobin (TS-01), vital signs out of range (TS-02), another temporary, pending-review or permanent deferral, a medical referral, or an active deferral found at check-in (NHSBT 02 and 04). | Self (the deferral as section 8.3 allows for its confidentiality class); Centre (the reason for the issuing physician; other roles per PRV-02); Other centres (visit, neutral "no donation" and the deferral in the minimised form of OD-05); Host (V1, counted as "did not donate"); Requester only "one donor could not donate today" | → another outcome state: correction. Otherwise terminal. | `centre_physician` | Deferral record created (section 8.3) unless an existing active deferral was the reason; donor status recomputed (section 8.1); future appointments, intents and pledge visits inside the deferral cancelled or released (section 6.3, invariant 7); linked pledge visit → `pledge.released` (reason `could_not_donate`); appointment → `appointment.completed`; the LCY-01 thank-you is replaced by the neutral message of the deferral's class [health, T], or by a staff-contact Task for class C; Doc: deferred-attendance document (DNR-06, V1; Regulation 2556 Art. 42); attempted-donation badge (section 7.5) |
| Left without donating / `left_without_donating` | The person left before a screening decision or before the chair, declined the testing consent or the declaration, or the check-in was recorded in error. No medical decision is implied. | Self ("visit recorded, no donation"); Centre; Host (V1, counted as "did not donate"); Requester only "one donor could not donate today" | → another outcome state: correction. Otherwise terminal. | `centre_registrar` (00-glossary-and-roles.md §4.6, note M19), `centre_nurse`, `centre_physician`, `system` (attendance still open at the cutoff, section 7.1.3) | No ledger record, no interval, no deferral; linked pledge visit → `pledge.released` (reason `could_not_donate`); appointment → `appointment.completed`; never a reliability event (the donor came); no attempted-donation badge |

#### 7.1.2 Invariants

1. A person has at most one open attendance (`checked_in`, `in_screening`, `accepted`, `in_collection`) across all sites; a second attendance on the same day is possible only after the first has an outcome.
2. Every attendance ends in exactly one outcome state. The site's close-out (RPT-05) cannot be signed while an attendance of that site and day is in `accepted` or `in_collection`; attendances still in `checked_in` or `in_screening` at the cutoff become `left_without_donating` with the internal reason `no_outcome_recorded` (section 7.1.3).
3. Only `completed` and `under_collected` create a donation record, exactly one each. The record takes its donation type, date, site or session, Regulation 2556 category, free or paid basis, case, event code and crediting centre from the attendance (SHD-05, 01 R-CAT-01).
4. Outcome corrections: before the close-out is signed the recording roles may change an outcome under audit; after it, a correction needs a coded reason and a second approval (DNR-04, SHD-05). A correction that removes the donation record reverses it (`donation: verified → reversed`); a correction that adds one creates it. Every side effect of the table is re-run: pledge and case credits, event attribution, documents, next-eligible dates and recognition.
5. Medical states are set only by authorised centre roles (rule R-11): `accepted`, `deferred_at_screening` and a decision for `samples_only` need the physician's recorded decision; the rules engine stays advisory (RUL-01).
6. Minimum disclosure (rule R-12): requesters, invitees, hosts and other centres see only the neutral forms given in the table. Host reports (DRV-05, V1) show deferrals only as an aggregate count and merge any count below the minimum cell size (GMA-03) into "did not donate".
7. An attendance serves at most one appointment or intent, one pledge visit, one case and one event code (section 2.2). Before close-out the desk may move an attachment, or the attendance itself to the correct person record, under audit; this changes links, not states. Arrival at another connected centre is valid for pledges and cases (RSP-04, OD-01).
8. Appointment holders are served before walk-ins within the site's same-day walk-in cap (SCH-03).
9. Attendances recorded on an offline mobile session follow rule R-8 and the SCH-07 conflict rules; donation records, credits and donor messages are created only after sync, and the session's close-out needs the SCH-07 sync-completeness check.
10. Reliability events come only from appointments and pledges (sections 4 and 6); no attendance outcome is ever a reliability event, and a donor who came but could not donate is never sanctioned (SAF-04).
11. Bedonor never proposes a volume to the donor. The recorded volume is validated against the maxima of 01 §2.2 (R-VOL-01): a legal maximum can never be exceeded, and every other check has the strength 01 §1.5 gives it.

#### 7.1.3 Timers

| Timer | Default | Effect |
|---|---|---|
| Unresolved attendance cutoff (`attendance.unresolved_cutoff_time`) | 23:59 of the visit day | `checked_in` and `in_screening` → `left_without_donating` (reason `no_outcome_recorded`); Task to the physician in charge |
| Open collection at the cutoff | 23:59 of the visit day | `accepted` and `in_collection` stay open and block close-out; Task to the physician in charge and the centre admin |
| Close-out reminder (`attendance.closeout_reminder_hours`) | 2 hours after the site's last session hour | Task to the physician in charge; repeated at 09:00 the next day to the centre admin; missing close-outs feed CTR-03 (V1) |
| Correction without second approval | until the site's close-out is signed | Later corrections need a reason and a second approval |
| Post-donation observation (`adverse.observation_minutes`) | 15 minutes after the end of collection | Reaction prompt on the staff screen; reactions recorded under section 7.4 |
| Day-3 reaction check (`aftercare.reaction_check_day`) | day 3 after a `completed` or `under_collected` attendance | LCY-01 message asking about reactions; a reported reaction opens `adverse_reaction.reported` |
| Reaction and illness report windows (`aftercare.self_report_window_days`, `aftercare.illness_report_window_days`) | 14 days after the attendance | Reaction self-reports attach to the attendance (ELG-04) and illness reports open a post-donation information case (DEF-07); later reports go to the centre by phone |

### 7.2 Donation record verification (`donation`, SHD-05)

Every ledger record has one verification state. A centre-recorded donation (DNR-04) is born `verified`. A self-reported donation (GAM-01) starts in `pending_verification` and is decided by the named centre (DNR-08) or by the platform queue (GMA-08). A legacy import (DNR-07) starts in `unclaimed` and becomes `verified` when the person claims it. The verification source (centre-recorded, certificate-verified, legacy import) stays on the record. Only `verified` records count anywhere, and section 7.5 decides where. Happy paths: centre-recorded `verified`; self-reported `pending_verification → verified`; imported `unclaimed → verified`.

#### 7.2.1 States

| State (display / machine) | Meaning | Visible to whom | Allowed transitions | Who or what triggers | Side effects |
|---|---|---|---|---|---|
| Pending verification / `pending_verification` | A donation the donor added (made before joining or at a centre not on Bedonor) with type, date, centre and basis, singly or in bulk from a Donor guvohnomasi. The flag `awaiting_evidence` marks a record without a certificate or photo (the research's "Без справки"); with evidence it waits in a review queue ("На модерации"). It counts nowhere; its date is a soft input to next-eligible dates (section 8.2). | Self ("pending" chip, DPR-04); Centre (the named centre's DNR-08 queue: claim and evidence only); Platform (GMA-08 reviewers, anti-gaming review) | → `verified`: accepted by the named connected centre (DNR-08) or, when no connected centre can verify it, by the platform queue (GMA-08), singly or in bulk. → `rejected`: refused with a coded reason. → `withdrawn`: the donor removes the claim. A routing change (the issuing centre joins and the item moves from GMA-08 to DNR-08) keeps the state. | `centre_registrar`, `centre_admin` (DNR-08), `platform_moderator` as evidence reviewer of the GMA-08 queue (00-glossary-and-roles.md §4.4), `donor`, `system` | Uploading evidence starts the verification SLA (section 7.2.3); on submission, duplicate checks run against the ledger, legacy imports and other accounts (same certificate on two accounts; DNR-08, GMA-08); records without evidence get reminders [personal, B]; Notify donor of the decision [personal, T] |
| Verified / `verified` | A ledger record with a verification source: centre-recorded (DNR-04), certificate-verified (DNR-08, GMA-08) or legacy import claimed by the person (DNR-07). It counts as section 7.5 allows and is a hard input to next-eligible dates (section 8.2). | Self (history, documents, counters); Centre (the recording centre in full; other centres in DNR-09); Requester only as a credited donation (DPR-08); Host (V1, counts); Public only through counts on the public profile, leaderboards and team pages (DPR-08) | → `reversed`: entered in error (wrong person, duplicate, a donation that did not happen), removed by an attendance correction (section 7.1.2, invariant 4), or the evidence was found false in anti-gaming review (GMA-03, GMA-08). A wrong type, date, basis, case or event code is an audited edit before the site's close-out and a reversal plus re-entry after it. | `centre_registrar`, `centre_nurse` and `centre_physician` (own entries before the close-out), `centre_physician` or `centre_admin` as second approver after the close-out (00-glossary-and-roles.md §4.4), `platform_moderator` (false evidence), `system` (attendance correction; merge of duplicate accounts, USR-02) | On entry: recognition recalculated (section 7.5); next-eligible dates and donor status recomputed (sections 8.1, 8.2); a certificate-verified or claimed record sends Notify donor [personal, T]; Doc: donation confirmation available (DPR-04) |
| Rejected / `rejected` | The reviewer refused the claim with a coded reason (CFG-07 evidence rejection: unreadable, name does not match, the certificate does not show this donation, the centre holds no such record, duplicate of a ledger record, suspected forgery). It counts nowhere. | Self (reason text unless internal-only, with the resubmit route); Centre (reviewing centre); Platform | → `pending_verification`: the donor adds evidence or corrects the claim within `donation.resubmit_window_days`, at most `donation.max_resubmissions` times; beyond the cap only `support_agent` can reopen it. → `withdrawn`: the donor removes it. | `donor`, `support_agent` | Notify donor with the reason [personal, T]; suspected forgery raises an anti-gaming flag (GMA-03) and, from V1, a TRS-03 case; except for the reason `duplicate_of_ledger_record`, the claimed date stays a soft input to next-eligible dates (section 8.2) |
| Withdrawn / `withdrawn` | The donor took back their own claim. | Self (claim history); Platform (audit) | Terminal; a new claim is a new record. | `donor`, `support_agent` (on the donor's request) | Removed from every queue; no longer an input to dates |
| Unclaimed / `unclaimed` | A donation loaded from a centre's legacy registry (DNR-07, second pass) for a person keyed by PINFL or document number, held under the importing centre's legal basis: no account link, no messages, no recognition. | Centre (the importing centre only, through the person record in DNR-09); Self only as a claim prompt (section 8.4 says who may claim); Platform (import reconciliation, OPS-04) | → `verified` (source legacy import): the person claims it with consent on a PINFL or document match, in the app (identity level 1 with the document number matching the import) or at the desk during check-in (DNR-01). → `archived`: not claimed within `donation.unclaimed_retention_years` of the import. → `reversed`: the centre rolls the import back (DNR-07, OPS-04). | `donor`, `centre_registrar`, `centre_admin`, `system` | A hard input to the person's next-eligible dates at the importing centre's desk (section 8.2); on claim: duplicate check against pending self-reports and existing records (DNR-08), recognition recalculated (section 7.5), Notify donor [personal, T] |
| Reversed / `reversed` | A verified record, or an unclaimed import rolled back by its centre, withdrawn because it should not exist in that form (SHD-05 reversal), with a coded reason. | Self (neutral reason unless internal-only); Centre; Platform | Terminal; the correct record is entered as a new record. | Reached through the triggers of `verified` and `unclaimed` | Recognition recalculated downward (section 7.5) and awards whose basis no longer holds revoked (section 12.1); Doc: documents based on the record revoked (PUB-10); request and case credits reversed (`pledge: credited → released`, reason `credit_reversed`; request and case recomputed under sections 3 and 5); event and team counts decremented; next-eligible dates recomputed; the centre closes the processing chain or moves it to the corrected record (section 7.3); Notify donor [personal, T] |
| Archived / `archived` | Retention end state: an unclaimed import past its retention, or the record of a deleted account once the deletion cascade (section 15) has run; anonymised aggregates and audit remain (PRV-04). | Centre and Platform (anonymised record and audit); aggregates in reports | None (terminal). A legal hold delays entry (PRV-04). | `system` | Anonymisation; the centre's own statutory registers, such as the donor account card kept for 50 years (RPT-05), are not affected |

**Flags on a donation record.** `paid`: basis paid (01 R-CAT-01); shown with the paid chip. `replacement`: linked to a replacement case. `under_collected`: created from `attendance.under_collected`. `autologous`: donation type autologous. `awaiting_evidence`: self-report without evidence. `bulk_claim`: verified as part of a bulk claim; enters leaderboards only after anti-gaming review (section 7.5). `excluded_from_counts`: set by the exclusion rule of section 7.5. `recorded_offline`: recorded on an offline session (rule R-8).

#### 7.2.2 Invariants

1. Only `verified` records count anywhere (SHD-05); records in every other state count nowhere.
2. One donation, one record. A self-report that duplicates a verified record or a legacy import is rejected (`duplicate_of_ledger_record`) and is never verified a second time; the same certificate on two accounts goes to anti-gaming review (GMA-08); a merge of duplicate accounts (USR-02) moves records to the surviving account and reverses duplicates.
3. Centre staff create a centre-recorded record only through an attendance outcome (section 7.1); outside donations are verified self-reports and historical registries are imports, never direct entries.
4. A connected centre verifies claims that name its own sites; the platform queue verifies claims for centres that are not connected, closed or unknown, and pre-platform history; when the named centre goes live, its open items move to its queue (GMA-08).
5. Every record carries exactly one basis and one donation type (01 R-CAT-01); replacement is a link, not a basis. The verification source never changes once set.
6. Reversal needs a coded reason and, after the recording site's close-out, a second approval (SHD-05); it never deletes the record (rule R-2) and always revokes the documents built on it (PUB-10).
7. Self-reports never hard-block booking or pledging (01 R-OVR-03); a verified record of any source is a hard input (section 8.2).
8. Claiming imported records needs consent and a PINFL or document match; a level-0 account never sees imported data (section 8.4).
9. Verification messages use the personal sensitivity class, never the health class; reason texts come from CFG-07 (rule R-3).

#### 7.2.3 Timers

| Timer | Default | Effect |
|---|---|---|
| Verification SLA (`donation.verification_sla_working_days`) | 5 working days from the evidence upload | Breach: Task to the centre; counted in the verification backlog (DNR-08, RPT-01) |
| Escalation to the platform queue (`donation.verification_escalation_working_days`) | 15 working days without a centre decision | Item offered to the GMA-08 queue; the centre is told |
| Evidence reminders (`donation.evidence_reminder_days`) | 7 and 30 days after a record is saved without evidence | Reminder to upload [personal, B]; the record never expires |
| Resubmission (`donation.resubmit_window_days`, `donation.max_resubmissions`) | within 30 days of the rejection; at most 2 resubmissions | Later only through support |
| Reversal without second approval | until the recording site's close-out is signed | Afterwards reason plus second approval |
| Unclaimed retention (`donation.unclaimed_retention_years`) | 5 years after the import (proposed, PRV-04) | → `archived` |

### 7.3 Donation processing (`donation_processing`, SHD-05, updated by DEF-02, DEF-04, STK-04, STK-05, DEF-07)

Processing follows the blood of one donation record after collection: laboratory screening (01 §8), release, discard, recall and, for plasma, quarantine (01 §9). It is a donation-level summary; each unit's own status (quarantine, available, reserved, issued, used, discarded, withdrawn) belongs to STK-05 and changes this machine only as stated below. At MVP every record stays in `collected`; the other states arrive with DEF-02, DEF-04, STK-04, STK-05 and DEF-07 (V1), and only at centres that record laboratory and stock data in Bedonor (system-of-record stance, OD-13). Happy path: `collected → lab_cleared → released`. Processing is never shown to the donor as a status and never changes recognition (section 7.5). In this machine `released` means released for issue and `withdrawn` means components withdrawn from use (glossary §2.5, component withdrawal): the state names keep the blood-service meaning fixed by the mapping in section 2.3 and are exceptions to the shared vocabulary of section 1.2.

#### 7.3.1 States

| State (display / machine) | Meaning | Visible to whom | Allowed transitions | Who or what triggers | Side effects |
|---|---|---|---|---|---|
| Collected / `collected` | Donation recorded; samples sent to the laboratory; no result recorded yet. Records of centres that do not record laboratory data in Bedonor, and autologous donations, stay here. | Centre (lab, inventory and physician roles of the collecting centre); never shown to Self as a status (invariant 3) | → `lab_cleared`: every required test is recorded and none stops use (result R-01; results R-13 and R-14 do not stop use). → `lab_reactive`: a result stops or suspends use (results R-02 to R-12). → `discarded`: every unit destroyed before results (breakage, collection fault, expiry). → `withdrawn`: a look-back case (DEF-07) pulls the units before results. | `centre_lab` (DEF-02 batch entry or file import keyed on sample or donation number), `centre_inventory` (STK-04), `centre_physician` (DEF-07), `system` | When the donation produced plasma for clinical use (`quarantine.plasma.source_donations`), the flag `plasma_held` is set and the quarantine clock starts on the collection date (01 R-QUA-01); Task to the lab when results are overdue (section 7.3.3) |
| Laboratory cleared / `lab_cleared` | Every required test (01 §8.1, both stages recorded per marker where two-stage screening is performed) is recorded with no result that stops use; components may be released. | Centre (as above) | → `released`: the centre releases at least one component (STK-05 status available). → `discarded`: every unit destroyed before any release (expiry, breakage, quality). → `withdrawn`: a look-back case pulls the units. → `lab_reactive`: a corrected or late result. | `centre_inventory`, `centre_lab`, `centre_physician`, `system` | The blood group reaches the lab-confirmed level on the profile (DPR-01, 01 §8.4), which enables group badges (01 M-07) and the lab-confirmed group certificate (DPR-05); the centre may release the non-sensitive panel to the donor's results screen behind a second factor (DEF-02, DPR-07, V1) [health, T] |
| Not cleared by laboratory / `lab_reactive` | A result stops or suspends use of the units: initially or repeat reactive, PCR positive, confirmed positive, indeterminate, brucellosis or malaria positive, ALT above the limit, alloantibodies, or a blood-group discrepancy (results R-02 to R-12). An internal state whose name never appears outside authorised staff screens. | Centre (lab and physician roles of the testing centre only, PRV-02) | → `lab_cleared`: the repeat tests are negative (result R-02) or confirmatory typing resolves a discrepancy (result R-12). → `discarded`: units destroyed (results R-03 to R-11). → `released`: plasma sent to fractionation under the physician's recorded brucellosis exception (result R-08, TD-09). → `withdrawn`: units already issued are recalled. | `centre_lab`, `centre_physician`, `centre_inventory`, `system` | Never any automated donor message (01 N-01); donor deferrals follow 01 §8.2 for the result (for example TS-09 from a repeat reactive result, PL-01 from a confirmed positive; section 8.3), and an initially reactive result alone changes nothing for the donor; physician contact Task for results R-03 to R-05 (01 N-02); a confirmed positive opens the look-back case (DEF-07) for the donor's other donations; the centre reports the exclusion to the Unified Donor Centre at close-out (01 N-07, CNF-47); a group discrepancy lowers the profile's group confirmation level and suspends group badges until confirmatory typing (01 R-GRP-01) |
| Released / `released` | At least one component was released for issue (STK-05 available or issued), including plasma sent to fractionation. Issue events (date, hospital or city, from the batch-level issue record of STK-05) are recorded against the donation; a later discard of another component keeps this state. | Centre; Self only through the impact message | → `withdrawn`: a look-back case or a later result recalls the components. Otherwise terminal. | `centre_inventory`, `system` | First issue event: impact message "your donation was sent to HOSPITAL OR CITY on DATE" (LCY-04, V1), only with the impact-message opt-in (PRV-01) [personal, B] |
| Discarded / `discarded` | No component of the donation was or will be used: every unit destroyed (laboratory result, expiry, breakage, plasma neither released from quarantine nor fractionated). | Centre | Terminal. | `centre_inventory`, `centre_lab`, `centre_physician`, `system` (expiry, STK-04) | No donor message; recognition unaffected (section 7.5); discard reporting (STK-04) |
| Withdrawn / `withdrawn` | Components were pulled from stock or recalled from hospitals because of a look-back case (DEF-07: illness reported after the donation, a later positive or indeterminate result, a retrospective deferral, an error found by staff). | Centre (look-back case members); Hospital (V1, the receiving department's notification for its issued units) | Terminal. | `centre_physician`, `centre_inventory` | Unit statuses set to withdrawn (STK-05); hospital notifications for issued units (DEF-07); "recall the donor" Task where the case needs it; serious cases reported to the regulator (DEF-07); no automated donor message; recognition unaffected (section 7.5) |

**Plasma quarantine flag.** `plasma_held` means that plasma for clinical use from this donation waits for the donor's retest (01 §9, OD-10). It is cleared in one of four ways: a qualifying retest sample, taken at any connected centre at least `quarantine.plasma.retest_sample_min_days_after_donation` after the donation, through a new donation or `attendance.samples_only`, is negative on every retest marker, and the plasma is released (01 R-QUA-02); the retest is reactive, the plasma is condemned and the new sample follows 01 §8.2; the decision deadline passes without a retest and the centre records fractionation, pathogen reduction or discard; or the donor receives a permanent or class C deferral, recall stops and the plasma goes to the deadline decision (01 R-QUA-05). A plasma-only donation stays in `lab_cleared` while the flag is set and then moves to `released` or `discarded`; a whole-blood donation whose red cells were released is already `released` and keeps the flag until the plasma decision. While the flag is set and the retest window is open, the donor's status shows "plasma return due" (section 8.1, ELG-05).

#### 7.3.2 Invariants

1. One processing chain per donation record. It summarises the STK-05 unit statuses: `released` once any component is released; `discarded` only when every unit is destroyed and none was released; `withdrawn` once released or held units are pulled by a look-back case.
2. The donor never sees a processing state. The only donor-facing effects are the lab-confirmed group, the released non-sensitive panel, "plasma return due" and the impact message (01 N-01, N-04).
3. "Results pending" on the donor's home (DPR-02) shows from collection until the centre releases the non-sensitive panel or `donation_processing.results_pending_display_days` pass, whichever comes first, so that it never depends on the infection outcome; at centres that do not record results in Bedonor it is not shown.
4. Laboratory results are entered only by the `centre_lab` role of the testing centre and attach through the sample or donation number; unmatched samples and duplicates go to reconciliation and change nothing until matched (DEF-02).
5. Infection-related outcomes never reach the donor through Bedonor: a physician informs the donor in person, or by phone after an identity check, and records the contact (01 N-02).
6. A discarded, withdrawn or never-released donation still counts as a donation; the only processing effect on recognition is the exclusion rule of section 7.5.
7. Plasma release needs a negative retest on every retest marker; the parameters follow the OD-10 default until RBTC decides (CNF-48).
8. Impact messages name a region, city or hospital only, never a patient, and are sent only for released components and only with the opt-in (LCY-04).
9. A reversed donation record ends its chain: the centre closes it, or moves it to the corrected record when the units belong to another person (section 7.2).

#### 7.3.3 Timers

| Timer | Default | Effect |
|---|---|---|
| Results overdue (`donation_processing.results_overdue_days`) | 7 days after collection without results, at centres recording results | Task to the lab |
| Results-pending display (`donation_processing.results_pending_display_days`) | 14 days after collection | The "results pending" card is removed |
| Positive-result contact (`result.positive_contact_task_due_working_days`) | 5 working days after confirmation | Physician Task escalated to the centre's medical lead when overdue |
| Plasma recall reminders (`quarantine.plasma.recall_reminder_days`) | 120, 150 and 170 days after the donation (OD-10) | Reminder to return [health, B] within the contact budget, because 01 R-QUA-03 makes the plasma return line class A; stops once a qualifying sample is recorded (01 R-QUA-03) |
| Earliest qualifying retest (`quarantine.plasma.retest_sample_min_days_after_donation`) | 120 days after the donation | Earlier samples do not release the plasma |
| Quarantine decision deadline (`quarantine.plasma.decision_deadline_days`) | 180 days after the donation | Task: record fractionation, pathogen reduction or discard |
| Impact message (`donation_processing.impact_message_max_days`) | within 5 days of the first issue event (PP-348) | Sent once per donation |
| Component expiry | the unit label date, else 01 §11 | Discard recorded (STK-04); the donation → `discarded` when no unit remains and none was released |

### 7.4 Adverse reaction (`adverse_reaction`, DNR-05; V1)

A donor complication during or after a donation attempt, recorded against the attendance with the category, grade, timing, imputability, actions taken and outcome of 01 §14 (taxonomy to be confirmed under CNF-61). Staff record immediate reactions straight into `recorded`; delayed reactions arrive as `reported` from the donor's self-report (ELG-04) or the day-3 check (LCY-01). Before DNR-05 exists (MVP), a reaction reported in the day-3 check creates a Task for the centre and an entry in the contact log (DNR-09), and no `adverse_reaction` record. Illness reported after donating is not a reaction: it opens a post-donation information case (DEF-07, TS-14). Happy paths: immediate `recorded → closed`; delayed `reported → recorded → under_follow_up → closed`.

#### 7.4.1 States

| State (display / machine) | Meaning | Visible to whom | Allowed transitions | Who or what triggers | Side effects |
|---|---|---|---|---|---|
| Reported by donor / `reported` | A delayed reaction (bruising, arm pain, fainting after leaving the site, numbness) reported by the donor within the report window and not yet reviewed by the centre. | Self (own report and its status); Centre (physicians of the collecting centre) | → `recorded`: a physician reviews and records it. → `closed`: not a reaction (reason `illness_reported`, which opens a DEF-07 case instead) or a duplicate. | `donor`, `system` (day-3 answer), `centre_physician` | Task to the collecting centre's physician; Notify donor of the acknowledgement with the aftercare advice of 01 §15 [health, T]; wording never implies fault (01 R-ADV-09) |
| Recorded / `recorded` | The reaction is recorded on the attendance: category A to F, grade 1 to 5, immediate or delayed, imputability, actions taken, whether an ambulance was called (required for the Appendix 3 events, 01 R-ADV-02) and the outcome so far. A nurse may enter an immediate reaction it observed; the grade, the imputability and every decision that follows are the physician's. | Self (category in plain words, advice and follow-up status; grade and imputability are staff fields); Centre (physicians of the collecting centre); Other centres (only a resulting deferral in the minimised form of OD-05 and the flag "physician review before next donation"); Region (V1) and Platform (aggregates only) | → `under_follow_up`: follow-up is needed (a rule of 01 R-ADV-04 to R-ADV-06 applies, the reaction is serious, or the physician plans a call-back or referral). → `closed`: resolved with no follow-up. | `centre_physician`; `centre_nurse` (an immediate reaction it observed, completed by the physician) | Reaction-to-deferral rules of 01 §14.4: vasovagal with loss of consciousness sets the donor-status flag `review_before_next_donation`, which is not a deferral (R-ADV-04); vasovagal with injury, anaphylaxis or a major cardiovascular event creates deferral TS-15 until review (R-ADV-05, section 8.3); an apheresis complication suspends the apheresis programme until review, whole blood unaffected (R-ADV-06, DEF-06); grade at or above `adverse.serious_min_grade` notifies the centre's medical lead within `adverse.serious_notify_lead_hours` [health, T] and creates an entry for the regulator report (CNF-62); aftercare message to the donor [health, T] |
| Under follow-up / `under_follow_up` | Follow-up actions are open: call-back, referral, or the physician review the donor needs before giving again. | Self (follow-up status); Centre | → `closed`: the physician records the final outcome and the review decision. | `centre_physician`, `system` (reminders) | Task repeated until closed; the review decision ends TS-15 or replaces it with another deferral (section 8.3) and lifts or keeps the programme suspension (DEF-06) |
| Closed / `closed` | Final outcome recorded (resolved, resolved with lasting effects, lost to follow-up, death) or a coded non-reaction reason (`illness_reported`, `duplicate`, `entered_in_error`). | Self; Centre; Region and Platform (aggregates) | → `under_follow_up`: re-opened by a physician within `adverse_reaction.reopen_window_days` when new information about the same reaction arrives. Otherwise terminal. | `centre_physician`, `system` | Counted in haemovigilance reporting (DNR-05); `entered_in_error` cancels any deferral or flag it created (section 8.3); a death outcome triggers the deceased cascade of section 15 for every message |

#### 7.4.2 Invariants

1. Every reaction belongs to exactly one attendance, whatever its outcome (including `aborted`); one attendance may carry several reactions.
2. Physicians grade reactions, judge imputability, follow them up and close them (rule R-11); a `centre_nurse` may record an immediate reaction it observed for the physician to complete (00-glossary-and-roles.md §4.3 and §4.6, M19); a donor's report never sets a category, grade, deferral or flag by itself.
3. A reaction never changes the attendance outcome and never changes how the donation counts (section 7.5).
4. Reaction-to-deferral rules are configuration (01 §14.4, CNF-63). A resulting deferral is an ordinary deferral record (section 8.3) and, as a medical deferral, is exempt from reliability scoring (SAF-04).
5. Messages about reactions use the health class, never imply fault and reuse the aftercare advice (01 R-ADV-09, §15). Requesters, invitees, hosts and other centres never learn of a reaction (rule R-12).
6. Illness after a donation is routed to DEF-07 as post-donation information (TS-14), never recorded as a reaction (01 R-ADV-08).
7. The centre's medical lead reports serious reactions; Bedonor records, reminds and produces the report entry but does not file anything with the regulator itself (CNF-62).

#### 7.4.3 Timers

| Timer | Default | Effect |
|---|---|---|
| Post-donation observation (`adverse.observation_minutes`) | 15 minutes after the end of collection | Immediate reactions are recorded on site |
| Day-3 check (`aftercare.reaction_check_day`) | day 3 after the attendance | LCY-01 question; a "yes" creates `reported` |
| Self-report window (`aftercare.self_report_window_days`) | 14 days after the attendance | Later reports are taken by phone and recorded by the physician straight into `recorded` |
| Acknowledgement (`adverse_reaction.acknowledge_working_days`) | 1 working day after `reported` | Task escalated to the centre's medical lead |
| Serious-event notice (`adverse.serious_notify_lead_hours`) | 24 hours after recording | Medical lead told; when overdue, escalated to the centre admin |
| Follow-up review (`adverse_reaction.follow_up_review_days`) | 7 days after entering `under_follow_up`, then weekly | Task repeated until closed |
| Re-open window (`adverse_reaction.reopen_window_days`) | 90 days after `closed` | See state row |

### 7.5 Counting rules

This section decides which donation records count for each recognition mechanic. It applies 01 §12.4 to the states of sections 7.1 and 7.2 and adds the platform mechanics that 01 does not cover. Tiers, badges, regular-donor status, Faxriy progress and leaderboards are derived states (sections 12.1 to 12.6) and team tallies are derived counters (GRW-02, V1); all are recomputed whenever a counted record is added, reversed or changes basis, type or link (rule R-10). It is not a lifecycle: it has no states of its own, so its rules are given as a table and numbered rules instead of the state structure.

**Base rule.** A record counts only when it is `donation.verified`, is a full donation (created from `attendance.completed`, or a verified outside or imported donation), is allogeneic, and does not carry the flag `excluded_from_counts`. The table then decides per mechanic. "Yes" means the record counts; "No" means it does not; a paid record always stays visible in the donor's history with the paid chip.

| Record | Tiers and donation-count badges (GAM-02, GAM-03) | Regular-donor status (GAM-07) | Faxriy progress (GAM-06) | Leaderboards (GAM-05) | Team tallies (GRW-02, V1) |
|---|---|---|---|---|---|
| Free, centre-recorded, at a centre whose capability policy counts recognition (CTR-05) | Yes | Yes, inside the counting window (01 §12.1) | Whole blood on the whole-blood counter; plasma, platelet, red-cell and granulocyte apheresis on the component counter (01 §12.2, CNF-54) | Yes | Yes |
| Free, certificate-verified (DNR-08, GMA-08) or claimed legacy import (DNR-07) | Yes | Yes, when the collection date is inside the window | As the row above; verified free donations made abroad or before 2014 count by default (CNF-54) | Yes, in the period of the collection date; records with `bulk_claim` only after anti-gaming review (GMA-03) | Yes, by collection date |
| Free replacement donation (flag `replacement`, linked case) | Yes | Yes: the OD-02 default counts replacement donations as free donations, flagged for review (CNF-53) | Yes | Yes | Yes |
| Paid donation, including immune plasma (flag `paid`) | No; 01 §2.3 and §12.4 apply the OD-03 exclusion to tiers | No (`recognition.regular_donor.counts_paid` = false, CNF-53) | No; shown only on the separate paid and immune-plasma counter (GAM-06; excluded by law) | No (OD-03 default) | No (proposed, following the OD-03 leaderboard default) |
| Free donation recorded by a facility whose capability policy does not count recognition (CTR-05; private plasma centres by default, OD-04) | No | Yes (the status follows the free basis) | No | No | No |
| `under_collected` record | Only the attempted-donation behaviour badge | No (CNF-53) | No (CNF-54) | No | No |
| Autologous donation | No | No | No | No | No |
| Self-report in `pending_verification`, `rejected` or `withdrawn`; import in `unclaimed` | No | No | No | No | No |
| Record in `reversed` or `archived` | Removed and recomputed | Removed and recomputed | Removed and recomputed | Removed and recomputed | Removed and recomputed |
| Attendance without a record: `deferred_at_screening` or `aborted` | Only the attempted-donation behaviour badge | No | No | No | No |
| Attendance without a record: `samples_only` | Only the plasma-retest returner badge, when it is a qualifying quarantine retest (01 R-QUA-04) | No | No | No | No |
| Record carrying `excluded_from_counts` (rule C-4) | No | No | No | No | No |
| Counted donation whose units were later discarded, withdrawn or never released (section 7.3) | Yes: test results and unit fate never change counts (SHD-05) | Yes | Yes | Yes | Yes |

**Rules.**

1. **C-1 Only verified records count.** Pending, rejected, withdrawn, unclaimed, reversed and archived records count nowhere (SHD-05, GAM-01); a self-reported donation enters any counter only on the day it is verified.
2. **C-2 Counting date.** Windows and periods use the collection date, never the verification date: a record verified late enters the regular-donor window, the Faxriy history and the leaderboard period of its collection date. How a frozen leaderboard period treats a late record is defined with `leaderboard_period` (section 12.6).
3. **C-3 One donation, one count.** A record counts once in each mechanic; a multicomponent apheresis procedure is one donation for every counter (proposed; the Faxriy treatment is confirmed under CNF-54). Donation-type weights (SHD-05 weighting) apply only to mechanics that GMA-01 or GMA-02 configure with weights; regular-donor status and the Faxriy counters are never weighted.
4. **C-4 Exclusion.** Recognition does not depend on test results unless the donor is excluded (SHD-05). When a confirmed laboratory result permanently excludes the donor (PL-01 to PL-03), the donation whose result led to the exclusion gets `excluded_from_counts` and is recomputed out of every count without any message, reason or public notice; earlier donations keep counting and awards already earned on them stay (proposed; to be confirmed by RBTC and MoH under CNF-53 and CNF-54).
5. **C-5 Identity.** Faxriy counters run only for accounts at identity level 1 or higher (ACC-03, section 8.4; the proposed reading of ACC-03 in 00-glossary-and-roles.md §6.2, PR-1). Verified records of a level-0 account are kept and start counting toward Faxriy progress as soon as the level rises.
6. **C-6 Anti-gaming.** Sudden jumps (bulk claims, many outside donations verified at once, the same certificate on two accounts) update the donor's private counters at once but reach leaderboards and public team rankings only after review (GMA-03, GMA-08).
7. **C-7 Recalculation.** Verification, reversal, a basis or type correction, a case link, a change of the OD-02 or OD-03 decision and a change of the capability policy each trigger recomputation of every derived state (rule R-10). Downward changes revoke awards whose basis no longer holds (section 12.1) and are messaged only as sections 12.1 to 12.6 define. The flags `replacement` and `paid` are kept on every record precisely so that an OD-02 or OD-03 decision can be applied retroactively.
8. **C-8 Regular-donor window.** Three counted donations in the rolling 12 months ending today (`recognition.regular_donor.min_donations_count`, `recognition.regular_donor.window`; CNF-53); the status lapses on the day fewer than three remain (section 12.3).
9. **C-9 Behaviour badges read states, not counts.** "Kept appointment" reads `appointment.completed`; "attempted donation" reads `attendance.deferred_at_screening`, `attendance.aborted` and `attendance.under_collected`; "request responder" reads `pledge.credited`; "plasma-retest returner" reads a qualifying quarantine retest (section 7.3); a referral counts after the invitee's second counted donation (GRW-01); group-segment badges also need the lab-confirmed group (01 M-07).
10. **C-10 Crediting is not counting.** A donation credited to a request, case or event counts for recognition exactly like any other donation, and crediting never adds a second count. Event and host counts (DRV-05) are operational: they count every attendance outcome under the event code whatever the basis, and they are not recognition.
11. **C-11 Dependants.** Records of a proxy-managed dependant (DPR-09, V1) count on the dependant's own ledger, never on the proxy's.
12. **C-12 Deceased donors and closed accounts.** Counts stay on the record so that the family can obtain certificates; public surfaces and leaderboards follow the cascades of section 15.

## 8. Donor status, deferral and identity

Three machines describe what a donor may do now and how far the platform trusts who they are: the composite `donor_status` (section 8.1), which is derived and never set by hand; the `deferral` record (section 8.3); and the `identity_level` (section 8.4). Section 8.2 states how the next-eligible dates (RUL-02) feed the status.

### 8.1 Donor status (`donor_status`, DPR-02, reading RUL-02, DEF-01, ACC and SAF-04)

Donor status answers one question for the home screen (DPR-02), matching (RSP-01), booking (APT-02), segments (NTF-05), the staff record (DNR-09) and the deferral and interval-end notices (LCY-02): can this person be asked to donate now, and what are they told? It is a derived state (rule R-10) built from five dimensions:

| Dimension | Source | What it contributes |
|---|---|---|
| Donation history | `donation` records (section 7.2) | Whether a verified donation exists (`prospective` or not); the flags `first_time` and `lapsed` |
| Intervals and caps | Hard and soft next-eligible dates per donation type (section 8.2, RUL-02) | `waiting_period` and the per-type countdowns |
| Deferrals | `deferral` records (section 8.3), including self-declared ones | `temporarily_deferred`, `deferred_pending_review`, `permanently_deferred`, `self_deferred` |
| Rule-profile eligibility | Age, clearances and programme qualification (01 §4; DEF-06, V1) | `age_limit_reached`; types hidden for a missing qualification; the flag `age_approval_needed` |
| Account and sanctions | `account` (section 10.1), `identity_level` (section 8.4), sanctions in force (section 13.2, SAF-04) | The flags `contact_restricted` and `pledge_restricted`; never a headline state |

**Headline precedence.** When several conditions hold, the headline is the first that applies in this order: `permanently_deferred`, `age_limit_reached`, `deferred_pending_review`, `temporarily_deferred`, `self_deferred`, `waiting_period`, `prospective`, `eligible`. A deferral that applies only to some donation types (01 R-DEF-02, for example TS-06 or TS-07) drives the headline only when it blocks every type the donor is able and willing to give (RSP-06 preferences; programme types only with a valid qualification); otherwise it shows on the dates of the types it covers. Per-type next-eligible dates are always shown next to the headline. Happy path for a new donor: `prospective → waiting_period → eligible → waiting_period → …`.

#### 8.1.1 States

| State (display / machine) | Meaning | Visible to whom | Allowed transitions | Who or what triggers | Side effects |
|---|---|---|---|---|---|
| Eligible / `eligible` | At least one verified donation; no active deferral, self-deferral or age limit; today is on or after the soft next-eligible date (section 8.2) of at least one donation type the donor is able and willing to give. | Self ("you can donate", with per-type dates); Centre (check-in and DNR-09); Other centres (at check-in and in DNR-09 within their role); Platform (support sees only whether the donor can be contacted, PRV-02) | → `waiting_period`: a new hard or soft donation moves every willing type into the future. → `self_deferred`, `temporarily_deferred`, `deferred_pending_review`, `permanently_deferred`: a deferral starts. → `age_limit_reached`: the upper age is passed. | `system` (recomputation, rule R-10) | Entry from a waiting period: interval-end notice "you can donate again" with one-tap intent or booking (LCY-02) [personal, B]; entry from a deferral: "eligible again" (LCY-02) [health, B]; availability for matching returns to the donor's own setting (RSP-06); included again in eligible segments (NTF-05) and recall (OUT-04) |
| Ready for a first donation / `prospective` | No verified donation yet (the glossary's prospective donor), no deferral or self-deferral, and no soft input that keeps every willing type in the future. First-time rules apply at the centre (01 §4.1, RUL-05). | Self ("never donated" home with the first-visit guide); Centre; Other centres (at check-in) | → `waiting_period`: the first donation, or a self-report that keeps every willing type in the future. → `eligible`: an outside or imported donation is verified and every interval has already ended. → deferral states and `self_deferred`: a deferral starts. → `age_limit_reached`. | `system` | Flag `first_time`; matched like `eligible` donors, with group-specific requests preferring confirmed groups (RSP-01) |
| Waiting period / `waiting_period` | Not eligible today for any willing type only because of intervals, caps or a plasma break (section 8.2). Not a deferral and never worded as one. The flag `soft_dates` marks a date held in the future only by soft inputs, shown as "based on what you told us; the centre checks on the day". | Self (per-type countdown, DPR-02); Centre (hard and soft dates with the rules that produced them, DNR-09); Other centres (at check-in, hard dates) | → `eligible`, or `prospective` when no record is verified: at 00:00 of the first date on which a willing type becomes eligible. → deferral states and `self_deferred`. → `age_limit_reached`. | `system` | Matched only for requests and appeals whose needed-by is on or after the date for the requested type (RSP-01); availability for general alerts switches off (RSP-06); plans before the hard date are refused and plans before the soft date are warned and flagged "verify at desk" (APT-02, APT-07, RSP-03) |
| Self-deferred / `self_deferred` | The donor recorded a self-deferral after a self-check or travel check (`deferral.self_declared`, TS-16); advisory only (level L4). | Self; Centre (as information at check-in and in DNR-09); Other centres (at check-in only) | → the state computed without it: the self-deferral ends or is withdrawn, or a physician accepts the donor at a visit. → `temporarily_deferred`, `deferred_pending_review`, `permanently_deferred`: a centre deferral starts. → `age_limit_reached`. | `system` | Request alerts, appeals and recall paused (ELG-01); donor-facing dates extended; booking never blocked, but bookings and intents are flagged "verify at desk" (APT-02) |
| Temporarily deferred / `temporarily_deferred` | A centre-recorded deferral with a known end date blocks every willing type: a fixed duration, or until normalised with its minimum or retest date (01 §5.1; for example TD-03, TS-01). | Self as the deferral's confidentiality class allows (01 §5.4: class A reason and end date; class B "deferred until DATE, your centre can explain"; class C nothing until staff contact, then "please contact your centre"); Centre (DNR-09 per role, PRV-02); Other centres (existence, class and end date only; until OD-05 is settled, "deferred, contact issuing centre") | → `waiting_period`, `self_deferred`, `prospective` or `eligible`: the deferral ends at 00:00 of its end date, or is reinstated or cancelled (section 8.3). → `deferred_pending_review`, `permanently_deferred`: a stricter deferral starts. → `age_limit_reached`. | `system` | Request alerts, promotional messages, appeals and recall suppressed (LCY-02); future appointments, intents and pledge visits inside the deferral cancelled or released with reason `not_eligible_on_date` (section 6.3, invariant 7); reminder before the end for classes A and B (section 8.1.3) [health, B] |
| Deferred pending review / `deferred_pending_review` | A centre-recorded deferral without an end date blocks every willing type: until confirmed, pending review, event-based or indefinite (01 §5.1), or a deferral past its retest date that ends only with a recorded result (for example TS-09, TS-10, TS-11, TS-13, TS-14, TS-15, PL-05). | As `temporarily_deferred`, without an end date | → any less restrictive state: a recorded result or physician decision ends the deferral (section 8.3). → `temporarily_deferred`: the review sets a dated deferral. → `permanently_deferred`: a permanent deferral starts. → `age_limit_reached`. | `system` | As `temporarily_deferred`, without the end reminder; the review Task of the deferral stays open (section 8.3) |
| Age limit reached / `age_limit_reached` | The donor has passed the upper donation age of the rule profile (from the 66th birthday by default, `eligibility.age.physician_approval_max_years`; 01 §4.1, CNF-18). Not a medical deferral and never worded as one. | Self (a "thank you" home with history, documents and recognition); Centre; Other centres | → the state computed without the age rule: a corrected date of birth or a rule-profile change. Otherwise it stays. | `system` | One thank-you message [personal, T]; removed from matching, segments, recall and alerts; future appointments, intents and pledge visits cancelled or released with reason `not_eligible_on_date`; recognition, documents, teams and leaderboards unaffected |
| Permanently deferred / `permanently_deferred` | A permanent deferral is active: a statutory PD code or a laboratory-driven PL-01 to PL-04 or PL-07 (01 §6); always class C. | Self only "not able to donate, please contact your centre", shown after the physician has spoken to the donor (01 §6.1); Centre (the reason for the issuing physician, other roles per PRV-02); Other centres (existence, class and "permanent"; until OD-05 is settled, "deferred, contact issuing centre") | → the state computed without it: the permanent deferral is cancelled as an error with a second approval (01 R-PRM-01, section 8.3). Otherwise it stays. | `system` | Removed from matching, segments, recall, quarantine recall (01 R-QUA-05) and the rare-donor call list (DEF-08); future appointments, intents and pledge visits cancelled or released without medical wording; never any automated message (01 N-01); recognition unaffected except rule C-4 (section 7.5) |

**Flags on donor status.** `soft_dates`: a date is held in the future only by soft inputs (section 8.2). `first_time`: no verified donation, or `lapsed`; the first-time questionnaire variant and first-time age caps apply (RUL-04, RUL-05). `lapsed`: the last verified donation is older than `eligibility.lapsed_after_months`; feeds win-back and recall segments (LCY-03, OUT-04). `age_approval_needed`: aged 61 to 65 without a valid physician approval; booking and intents are allowed with "physician approval at the desk", and a first-time donor in this band is accepted only at fixed sites (01 §4.1). `review_before_next_donation`: set by an adverse reaction (01 R-ADV-04, section 7.4); shown at check-in. `contact_restricted`: the account may receive only transactional messages and is not matched (suspension, deletion pending, death or a dormant-number challenge; sections 10.1 and 15). `pledge_restricted`: a sanction in force limits pledging or booking (section 13.2, SAF-04, V1); the donor may still walk in. The home cards "results pending" and "plasma return due" come from section 7.3; they are not donor status states.

#### 8.1.2 Invariants

1. Donor status is derived only (rule R-10). Staff and donors change its inputs (record or reverse a donation, apply or end a deferral, save a self-deferral, correct a date of birth), never the state.
2. The headline precedence above is fixed; every state is recomputed when an input changes: a verified donation added or reversed; a deferral applied, ended, reinstated or cancelled; a self-deferral saved or withdrawn; a date reached; date of birth, sex or identity level changed; willing types changed; a programme qualification gained or expired (V1); a rule-profile change (CFG-01, V1).
3. The physician's decision on the day overrides any platform status (rule R-11): a donor shown `eligible` may be deferred at the desk, and a donor shown `self_deferred` or with `soft_dates` may be accepted.
4. Soft inputs never produce a centre deferral state and never hard-block; only verified donations and centre-recorded deferrals do (01 R-OVR-03).
5. Wording: a waiting period is never called a deferral; deferral wording follows the confidentiality class (01 §5.4); `age_limit_reached` is never worded as medical. Before staff contact a class C deferral is not shown to the donor: the headline keeps its previous wording, alerts and campaigns stop silently, and a booking or pledge attempt returns only the neutral "please contact your centre" (rule R-12).
6. "You can donate again" and "eligible again" are sent once per entry into `eligible` (or `prospective`), never when a deferral ends while a waiting period still applies. An entry caused by cancelling an erroneous deferral sends only a neutral correction notice, and only when the donor had been told of the deferral.
7. Requesters, invitees, hosts and the public never see donor status; matching shows them only donors who may be asked. Other centres see deferrals only in the minimised form (OD-05).
8. Account restrictions and sanctions are flags, never headline states: a suspended or sanctioned donor who walks in is served by the centre on medical grounds alone.
9. Under-18s have no donor status: donor registration is blocked under 18 (ACC-01) and pre-member accounts (LCY-05, V2) never enter this machine.

#### 8.1.3 Timers

| Timer | Default | Effect |
|---|---|---|
| Daily recomputation | 00:00 every day (rule R-5) | Date-driven transitions take effect at the start of the date |
| Interval-end notice | morning of the first eligible date, outside quiet hours | LCY-02 message [personal, B] |
| Deferral-end reminder (`donor_status.deferral_end_reminder_days`) | 7 days before the end of a dated class A or B deferral (LCY-02) | Reminder [health, B] |
| Lapse (`eligibility.lapsed_after_months`) | 24 months after the last verified donation | Flag `lapsed` |
| Routine upper age (`eligibility.age.routine_max_years`) | from the 61st birthday | Flag `age_approval_needed` while no valid approval exists |
| Validity of the physician's age approval (`eligibility.age.physician_approval_validity_months`) | 12 months | Flag `age_approval_needed` returns |
| Upper age limit (`eligibility.age.physician_approval_max_years`) | from the 66th birthday | → `age_limit_reached` |

### 8.2 Next-eligible-date derivation (RUL-02) as it affects status

RUL-02 owns the calculation (01 §3, rule R-INT-01). This section fixes which inputs it reads, which inputs may block, and how the result drives `donor_status`. Two dates are computed for every donation type: the **hard date** from hard inputs only, and the **soft date** from hard and soft inputs together, so the soft date is never earlier than the hard date. This is a derivation, not a lifecycle, so it has no states table.

| Input | Kind | Effect on the date for donation type T |
|---|---|---|
| Verified donation of any source (centre-recorded, certificate-verified, claimed import), including `under_collected` records (01 R-INT-04) | Hard | Collection date plus the interval from its type to T (01 §3.3), sex-specific; a multicomponent procedure uses the longest component interval (R-INT-03); an autologous donation starts the whole-blood interval (R-INT-06) |
| Annual caps, plasma volume and the plasma break (01 §3.4, R-INT-09, R-INT-10) | Hard | The first date on which the rolling 365-day window allows another donation of T |
| Unclaimed import (section 7.2) | Hard, at the importing centre's desk only | As a verified donation |
| Active centre-recorded deferral that applies to T (section 8.3) | Hard | Its end date; for an undated deferral, "not before a decision" |
| Missing or expired clearance or programme qualification (01 §4.3, R-CLR-01; DEF-06, V1) | Hard, for that programme type only | The type is hidden in booking until the clearance is provided |
| Self-reported donation in `pending_verification`, or in `rejected` for any reason other than a duplicate | Soft | As a verified donation of the claimed type and date (01 R-INT-07) |
| Self-declared deferral (TS-16) | Soft | Its end date |
| Home questionnaire answers (APT-05, V1) | Soft, for that day only | Flags for the screener; no date |
| Planned appointments, intents and pledge visits | Provisional | Each counts as a donation of its type on its date when later plans are validated (sections 4.2 and 6.3); never changes the status |
| `samples_only`, `deferred_at_screening`, `aborted` and `left_without_donating` attendances | None | Start no interval (01 R-INT-05) |

| Reader | Date used | Behaviour |
|---|---|---|
| Donor home and interval calendar (DPR-02, APT-07) | Soft date, labelled when it differs from the hard date | Countdown per type |
| Matching, alerts, segments and recall (RSP-01, RSP-05, NTF-05, OUT-04) | Soft date | Matched when the soft date for the requested type is on or before the needed-by date |
| Booking, intents and pledges (APT-02, APT-07, RSP-03) | Hard date blocks; soft date warns | A plan before the hard date is refused; a plan between the hard and soft dates is allowed and flagged "verify at desk" |
| Desk and staff record (DNR-01, DNR-09) | Hard date as the rule result; soft inputs shown as information | The physician decides (01 R-SCR-03) |
| Interval-end notice (LCY-02) | Soft date | Sent when the soft date of a willing type arrives |

**How the dates set the status.**

1. Deferral states come from deferral records (section 8.3), not from dates: a dated centre deferral gives `temporarily_deferred` until its end date, an undated one `deferred_pending_review` and a self-declared one `self_deferred`; `age_limit_reached` comes from the age rule; the precedence of section 8.1 decides between them.
2. When no deferral blocks every willing type and the soft date of every willing type is after today, the status is `waiting_period`; the flag `soft_dates` is set when the hard date of at least one willing type is today or earlier.
3. Otherwise the status is `eligible`, or `prospective` when no verified donation exists.
4. Willing types are the types the donor is willing to give (RSP-06) and that a reachable centre offers; programme types count only with a valid qualification from V1 (DEF-06) and are shown "checked at the desk" before it.
5. Dates are calendar dates in Asia/Tashkent and a donor becomes eligible at 00:00 of the date (01 §1.4, rule R-5); "per year" means the rolling 365 days ending on the planned donation date (R-DATE-06, CNF-14).
6. While the donor's sex is not verified (identity level below 2 and not checked at a desk), the stricter female intervals and caps apply to donor-facing dates (01 R-INT-08).
7. A reversed record or a cancelled deferral recomputes the dates at once; when a date moves earlier, only the interval-end notice is sent, and only if the new date has already arrived.
8. A rule-profile change (CFG-01, V1) recomputes every affected donor, and donors whose date changes are told [personal, B].

### 8.3 Deferral record (`deferral`, DEF-01; self-deferral ELG-01)

A deferral record says that a donor may not donate some or all donation types for a time or for life, for a coded reason from the deferral catalogue (RUL-03; 01 §5 and §6). Each record carries one code and its catalogue version, the duration type, start date, end rule and, when the duration type has one, end date, the donation types it covers, the confidentiality class, the issuing centre and physician, and the flag `donor_informed`. Centre deferrals come from the physician's screening decision (DNR-02, DNR-03), a later physician decision, laboratory results (DEF-02, DEF-03), an adverse-reaction rule (DNR-05), a look-back case (DEF-07) or the first pass of a legacy import (DNR-07). Self-declared deferrals come from the donor's self-check (ELG-01, ELG-03). Happy paths: centre deferral `active → ended`; self-deferral `self_declared → ended`.

#### 8.3.1 States

| State (display / machine) | Meaning | Visible to whom | Allowed transitions | Who or what triggers | Side effects |
|---|---|---|---|---|---|
| Self-declared / `self_declared` | The donor recorded a self-deferral after a self-check or a travel, medication or vaccine check (TS-16, advisory level L4), with the code and end date the check produced; an unknown start date starts today (01 R-DATE-07). | Self (reason and end date); Centre (any centre where the donor checks in, as information for the physician, and DNR-09) | → `ended`: the end date arrives, a physician accepts the donor at a visit (reason `cleared_at_visit`), or a centre deferral replaces it (reason `superseded`). → `withdrawn`: the donor removes it. | `donor`, `centre_physician`, `system` | `donor_status` → `self_deferred` (section 8.1): alerts paused, donor-facing dates extended, booking never blocked |
| Active / `active` | A centre deferral in force. | Self as the class allows (01 §5.4) and only once `donor_informed` is set; Centre (the issuing physician: code, reason and notes; other roles of that centre per PRV-02); Other centres (existence, class and end date only, never the reason, each read logged; until OD-05 is settled, "deferred, contact issuing centre") | → `ended`: the end rule is met (a fixed or until-normalised end date reached at 00:00; a confirmatory or retest result clears it; a physician completes the review; the named event happens), or a new record with another code or end rule replaces it (reason `superseded`). → `reinstated`: a physician ends it early on medical grounds with a reason, only where the act allows (01 R-DEF-03); never for a permanent deferral. → `cancelled`: entered in error (wrong donor, sample mix-up, data-entry error) with a written reason; a permanent deferral also needs a second approval (01 R-PRM-01, CNF-39). Lengthening the end date of the same code is an audited edit that keeps the state. | `centre_physician`, `centre_lab` (recorded results that carry a laboratory-driven code, DEF-02, DEF-03), `centre_admin` (legacy import pass 1, DNR-07), `system` (end dates; adverse-reaction rule R-ADV-05; look-back TS-14) | On entry: donor status and next-eligible dates recomputed (sections 8.1, 8.2); future appointments and intents inside the deferral → `appointment.cancelled_by_centre` or `walk_in_intent.cancelled` (reason `not_eligible_on_date`) and pledge visits → `pledge.released` (section 6.3, invariant 7); alerts, appeals, recall and rare-donor call-ups suppressed (LCY-02, DEF-08); notice by class: A automated with reason and end date [health, T]; B automated without the reason [health, T], for laboratory-driven codes only after the physician confirms; C no automated notice, a staff-contact Task (01 N-02), and plan-cancellation notices say only "please contact your centre"; a type-limited deferral suspends that programme qualification (DEF-06); a PL-01 exclusion is reported by the centre to the Unified Donor Centre at close-out (01 N-07) |
| Ended / `ended` | The deferral ran its course or was replaced: end date reached, a result cleared it, the review was completed, the event happened, a self-deferral ended or was cleared at a visit, or a new record superseded it (linked). | Self (in history, as the class allows); Centre; Other centres (existence and dates only) | Terminal; a new deferral is a new record. | `system`, `centre_physician`, `centre_lab` | Donor status recomputed; "eligible again" only when the donor actually becomes eligible (section 8.1.2, invariant 6) [health, B]; a suspended programme qualification is restored if still valid (DEF-06) |
| Reinstated / `reinstated` | A physician ended a temporary or pending-review deferral before its rule would have ended it, with sign-off and a reason (DEF-01). | As `ended` | Terminal. | `centre_physician` | As `ended`; the physician and reason are audited (01 R-OVR-02) |
| Cancelled / `cancelled` | The record should never have existed: wrong donor, sample mix-up or data-entry error. | Self only when `donor_informed` was set; Centre (audit); removed from the view of other centres | Terminal. | `centre_physician` (with a second approval for a permanent deferral) | Donor status recomputed as if the record had never applied; a neutral correction notice when `donor_informed` was set [health, T]; plans cancelled because of it are not restored, and the donor is invited to plan again; a cancelled PL-01 is corrected with the Unified Donor Centre by the centre (01 N-07) |
| Withdrawn / `withdrawn` | The donor removed their own self-declared deferral. | Self; Centre (history at check-in) | Terminal. | `donor` | Donor status recomputed |

**Flags on a deferral record.** `donor_informed`: the donor has been told, automatically for classes A and B or by recorded staff contact for class C; until it is set the donor's view does not show the deferral (rule R-12). `imported`: loaded from a legacy registry (DNR-07); keeps the issuing centre and date (01 R-PRM-02). `type_limited`: applies only to the donation types it names (01 R-DEF-02).

#### 8.3.2 Invariants

1. Only authorised centre roles create centre deferrals (rule R-11): the physician at or after screening, the laboratory through recorded results that carry a laboratory-driven code, the import of the centre's own registry, and the configured reaction and look-back rules. Donors create only self-declared records, which never block.
2. Every active record has exactly one catalogue code with its version, a duration type, a start date, an end rule, an end date when the duration type has one, the donation types it covers, a confidentiality class and an issuing centre (RUL-03).
3. With several active deferrals the latest end applies and a permanent deferral overrides all others (01 R-DEF-01); each record keeps its own lifecycle.
4. A permanent deferral is never reinstated; it can only be cancelled as an error, with a written reason and a second approval (01 R-PRM-01). Indefinite deferrals end only by a recorded physician decision (01 R-PRM-03); until-normalised deferrals end at their minimum or retest date because the next visit measures again.
5. Class C deferrals never trigger an automated message of any kind (01 N-01, N-02), and no deferral message carries medical words by SMS (NTF-03).
6. Other centres see only existence, class and end date, never the reason; every cross-centre read is audited (PRV-03); until OD-05 is settled they see "deferred, contact issuing centre". Exclusion reports to the Unified Donor Centre are made by the centre, not by the platform (01 N-07).
7. Imported deferrals apply to the person keyed by PINFL or document number before any account exists; pass 1 of the import must be complete before public donor registration opens in the centre's region (DNR-07, section 9.1).
8. A medical deferral, pregnancy included, is never a reliability event, and plans it cancels are centre-side cancellations (SAF-04; sections 4 and 6).
9. A self-declared deferral never appears to other centres as a deferral, never counts in deferral KPIs (RPT-01) and never blocks booking, pledging or check-in.
10. Deferrals never change recognition, except rule C-4 of section 7.5.

#### 8.3.3 Timers

| Timer | Default | Effect |
|---|---|---|
| Fixed end | 00:00 of the end date (01 §1.4) | → `ended` |
| Until-normalised minimum (`deferral.low_hb_min_days`, `deferral.apheresis_labs_min_days`, `deferral.alt_min_days`) | 30 days, giving the retest date | → `ended` at 00:00 of the retest date; the next visit measures again |
| Indeterminate-result retest (`result.indeterminate_retest_after_days`) | 120 days | Retest Task; the record stays `active` until the result (01 result R-05) |
| Alloantibody retest (`result.alloantibody_retest_after_days`) | 180 days | Retest Task; the record stays `active` until the result (01 result R-11) |
| Pending-review reminder (`deferral.review_due_working_days`) | 10 working days without a decision | Task to the issuing physician, repeated weekly |
| Class C staff contact (`result.positive_contact_task_due_working_days`) | 5 working days | Staff-contact Task escalated to the centre's medical lead |
| End reminder (`donor_status.deferral_end_reminder_days`) | 7 days before a dated class A or B end | Reminder [health, B] (section 8.1) |
| Self-declared default end (`deferral.self_declared_default_days`) | 30 days when the self-check gives no end date | → `ended`, with a prompt to repeat the self-check |

### 8.4 Identity level (`identity_level`, ACC-03 with ACC-04)

The identity level says how far the platform trusts that an account belongs to the person it names (ACC-03): level 0 phone only, level 1 self-declared PINFL plus document, level 2 state-verified through OneID or MyID (ACC-04, V1). The PINFL is the person key; foreigners without a PINFL are keyed on their document number (03-uzbekistan-context §4). The level travels in the donor card QR payload (DPR-03) and gates actions; it says nothing about medical eligibility. Happy path: `level_0 → level_1 → level_2`. ACC-03 owns the full gating matrix; the summary below lists only what the readers of this machine check.

| Action | Minimum level | Source |
|---|---|---|
| Register as a donor, run the self-check, declare a walk-in intent, book an appointment (identity checked at the desk), post an anonymised or guest request | 0 | ACC-01, ELG-01, APT-07, APT-02, REQ-01 |
| Pledge for a request (proposed reading of ACC-03, 00-glossary-and-roles.md §6.2, PR-1); accept a delegation; post a request that names the patient or shows a photo | 1 | RSP-03, REQ-03, REQ-01, PRV-05 |
| Receive platform documents with a verification code and run Faxriy counters (both the proposed reading of ACC-03, PR-1); claim imported records in the app (the document number must match the import) | 1 | DNR-06, PUB-10, GAM-06, DNR-07 |
| Use sex and date of birth from the PINFL for intervals and age rules; sign the health-data consent electronically | 2 (V1) | 03-uzbekistan-context §4, 01 R-INT-08, OD-09 |

#### 8.4.1 States

| State (display / machine) | Meaning | Visible to whom | Allowed transitions | Who or what triggers | Side effects |
|---|---|---|---|---|---|
| Phone only / `level_0` | A verified phone number (ACC-01), including a non-+998 number verified through Telegram; no PINFL or document recorded. | Self (the level and what it unlocks); Centre (at check-in, in the QR payload and DNR-09); Platform (USR-01); requesters and the public never see the level, only the verified mark that SAF-01 and DPR-08 define | → `level_1`: the person enters a PINFL (or, for a foreigner without one, a document number) and an identity document, or the registrar records them at check-in (DNR-01). → `level_2`: a OneID login or MyID check succeeds (V1). → `under_review`: the PINFL or document number is already bound to another account (SAF-03). | Account holder (`donor`, `requester`), `centre_registrar`, `system` (OneID or MyID result; duplicate detection) | Gated actions show an "add your PINFL" step; no imported data is shown |
| Self-declared / `level_1` | A PINFL (14 digits; a failed check digit only prompts a re-check until the layout is confirmed, 03-uzbekistan-context §4) or a foreign document number, plus document type and number and names in both scripts (LOC-02). The flag `desk_checked` records that a registrar compared the document at check-in (DNR-01). | As `level_0` | → `level_2`: OneID or MyID verification succeeds (V1). → `under_review`: a duplicate PINFL or document, a name or date-of-birth mismatch at the desk or against state data, or a dispute. | Account holder, `centre_registrar`, `system` | Duplicate check (SAF-03); a PINFL match with unclaimed imports shows the claim prompt (section 7.2); Faxriy counters start (section 7.5, rule C-5); pledging, delegation, named requests and documents unlocked |
| State-verified / `level_2` | A OneID login or MyID face check matched the PINFL; PINFL, passport data, full name, date of birth and address were imported with consent; only the result, token and attributes are stored, never images or biometric templates (ACC-04). | As `level_0` | → `level_1`: a document change (new passport or ID card) awaits re-verification (ACC-04); the PINFL binding stays. → `under_review`: a mismatch with state data or a dispute. | Account holder, `system` | Verified sex and date of birth replace the declared values: the stricter interval assumption ends (01 R-INT-08), age rules use the verified date and a verified age under 18 blocks the donor profile (ACC-01); the electronic-signature route for health-data consent opens (OD-09) |
| Under review / `under_review` | The identity is disputed: the PINFL or document is bound to another account, the desk or state data shows a mismatch, a merge is disputed, or impersonation is suspected. Existing records stay; gated actions pause. | Self ("we are checking your identity", with the support route); Centre (check-in flag "identity under review, check the document"); Platform (USR-02 queue) | → `level_0`, `level_1` or `level_2`: the review clears or corrects the binding (a PINFL found to belong to another person is removed and the account returns to `level_0`). A merge of duplicate accounts moves the records to the surviving account; the merged-away account ends through the account machine (section 10.1). | `platform_admin` (USR-02; 00-glossary-and-roles.md §4.6, M43), `system` | Task in the USR-02 queue; before a merge both accounts are told on all channels and a dispute window opens, and the merge stays reversible for a set period (USR-02); after a merge recognition is recalculated and duplicate records are reversed (sections 7.2, 7.5); while under review the account acts as `level_0` for gated actions, no documents are issued and Faxriy counters are frozen |

#### 8.4.2 Invariants

1. One verified person, one account: a PINFL or document number is bound to at most one account at a time, and a second binding attempt goes to `under_review` (ACC-03, SAF-03).
2. Self-declaration raises the level to 1 at most; level 2 comes only from a OneID or MyID result (ACC-04). A desk check sets `desk_checked`, never level 2.
3. The level never drops silently: a downgrade passes through `under_review` or is a document re-verification (`level_2 → level_1`), and the person is told [personal, T].
4. Images and biometric templates are never stored; only the verification result, token and identity attributes (ACC-04).
5. Sex and date of birth are derived from the PINFL only at level 2 (03-uzbekistan-context §4); below it the declared values are used, and an unverified sex makes donor-facing dates use the stricter female values (01 R-INT-08).
6. At the desk the identity document decides (01 R-SCR-01; Regulation 2556 Art. 12): a mismatch with the account's PINFL or name moves the account to `under_review`, and the visit continues on the identity of the document.
7. A phone change (ACC-05) does not change the level; dormant-number re-verification belongs to the account (section 10.1).
8. A level change recomputes everything that reads it: matching filters (RSP-01), Faxriy counting (section 7.5), document issuance (DNR-06) and claim prompts (section 7.2).
9. Staff see the level with its source (self-declared, desk-checked, state-verified); requesters and the public see at most the verified mark that SAF-01 and DPR-08 define, never a PINFL or document number.

#### 8.4.3 Timers

| Timer | Default | Effect |
|---|---|---|
| Review SLA (`identity_level.review_sla_working_days`) | 5 working days in `under_review` | Task escalated to the platform admin |
| Merge dispute window (`account.merge_dispute_days`, section 10.1.3) | 14 days after both accounts are told (proposed) | Without a dispute the merge proceeds |
| Merge reversal window (`account.merge_reversal_days`, section 10.1.3) | 90 days after the merge (proposed) | The merge can be reversed; afterwards it is final |
| Document re-verification | at the next gated action after a document change (V1) | Prompt to verify again; the account stays at `level_1` until then |

## 9. Blood centre, site and mobile unit

A **centre** is a facility onboarded to the Blood Center Portal (glossary §2.7); its **sites** are the physical places where donors come, and its **mobile units** are the vehicles used for mobile sessions. A mobile session is an event (section 11.2), not a site. Facility type, capability policy (CTR-05) and system-of-record stance (OD-13) are attributes of a centre, not states.

### 9.1 Blood centre (`centre`, ONB-01 with CTR-02)

Every facility in the registry (CTR-01) has a centre record: the RBTC, regional and republican stations, departmental stations, private plasma centres and the production enterprise. A registry entry alone is not connected to Bedonor; a centre becomes a connected centre when it reaches `active`. A facility that applies without a registry entry gets one, in `listed` with public visibility off, when it submits; an application still being prepared is the applicant's draft and does not change the centre's state. Hospital blood departments are onboarded as sites (section 9.2) and mobile units are registered under a centre, although the registry lists both as facility types. Happy path: `listed → pending_verification → onboarding → active`.

#### 9.1.1 States

| State (display / machine) | Meaning | Visible to whom | Allowed transitions | Who or what triggers | Side effects |
|---|---|---|---|---|---|
| Listed / `listed` | A registry entry (CTR-01) with facility type, region, address, hours and contacts that is not connected to Bedonor: no staff, no requests, no donor actions. Includes facilities that never onboard (the production enterprise) and facilities whose application was rejected or lapsed. | Public when the entry's public visibility is on (address, hours and phone, marked "not yet connected"; PUB-03, APT-01); Region (V1); Platform | → `pending_verification`: an application for the facility is submitted with licence, identifiers (INN, SHIF), contacts, sites and the acceptance of the platform terms and data-processing agreement by an authorised person (ONB-01, PRA-03), or the platform admin starts onboarding on its behalf. → `archived`: the facility no longer exists. | Applicant (an authorised representative of the facility, who becomes its first `centre_admin`), `platform_admin` | Never a serving, crediting or retesting centre; requests from hospitals whose serving centre is only listed are routed by TRS-02 to the fallback centre (HOS-01) |
| Pending verification / `pending_verification` | A submitted application waits for the platform admin's review (CTR-02): licence and identifiers checked against the registry, facility type, region, the authorised person and the system-of-record stance (OD-13). | Applicant; Region (V1); Platform; Public sees the listing unchanged | → `onboarding`: approved; facility type and capability policy set (CTR-05) and the first centre admin invited (ACC-08). → `needs_changes`: information requested. → `listed`: rejected with a coded reason (unlicensed facility, duplicate of another registry entry, applicant not authorised, invalid documents, facility type outside the platform's scope). | `platform_admin` | Verification SLA starts (section 9.1.3); Task in the CTR-02 queue; Notify applicant of the decision and reason [personal, T] |
| Needs changes / `needs_changes` | The platform admin asked for corrections or documents; the response clock runs. | Applicant; Platform | → `pending_verification`: the applicant answers (the SLA restarts). → `listed`: no answer within `centre.needs_changes_timeout_days` (the application lapses), or the applicant withdraws it. | Applicant, `platform_admin`, `system` | Notify applicant with the request [personal, T]; one reminder at half the timeout [personal, T] |
| Onboarding / `onboarding` | Verified. The centre admin works through the ONB-01 checklist: public profile (ONB-02); sites and mobile units (ONB-03); staff invited with accepted undertakings (ONB-04, ACC-08, PRA-03); settings and walk-in policy (ONB-05); moderation hours and on-call rota when the centre will moderate requests (MOD-07); stock baseline when it will publish need levels (STK-01); exclusion import pass 1 when it holds a legacy registry (DNR-07). Staff can work in the portal, but nothing reaches donors or the public. | Centre (its staff); Region (V1); Platform; Public sees the listing unchanged | → `active`: go-live: the checklist is complete and the platform admin confirms (CTR-02). → `listed`: onboarding abandoned or withdrawn; staff roles end (section 10.3). | `centre_admin`, `platform_admin` | Onboarding progress tracked per region (CTR-02); stale onboarding raises a Task (section 9.1.3) |
| Active / `active` | A connected centre, live within its capability policy (CTR-05) and settings (ONB-05): it may receive and moderate requests, publish need levels, record and verify donations, send appeals and host drives as its policy allows. Private plasma centres by default have a profile only, without request moderation, need indicator, appeals or donor recruitment (OD-04). | Public (centre and site pages, and the need indicator where allowed, PUB-03); Centre; Region (V1); Platform | → `suspended`: the platform stops its platform operations for a coded reason (licence suspended, agreement not in force, security or data-protection incident, serious misuse). → `closed`: the facility closed, merged into another centre or left the platform. Changes of capability, facility type or stance are audited edits that keep the state (CTR-05). | `platform_admin` (incident suspensions also on the compliance officer's request) | On go-live: Feed: public pages published and listed in the venue finder and city pages (PUB-03, APT-01); the centre becomes a possible serving, crediting and retesting centre (HOS-01, RSP-04, DEF-04) and new requests from its hospitals route to it; staff bot active (ONB-06); Notify the centre admin [personal, T]; Region told (V1) |
| Suspended / `suspended` | Platform operations stopped for a coded reason while the facility itself may keep working. Staff keep read access and can finish the day: record outcomes for donors already checked in, close out and answer donors. | Public (pages show "not taking bookings through Bedonor at the moment", with the phone number); Centre (read and close-out access); Region (V1); Platform | → `active`: the reason is resolved and the platform admin reinstates the centre. → `closed`. | `platform_admin` | Live requests transferred by TRS-02, keeping their coverage state (section 3.4, invariant 2); no new requests, bookings, intents, pledges, appeals or broadcasts at its sites; future appointments and intents stay valid for `centre.suspension_grace_days` and are then cancelled with alternatives (SCH-04, reason `centre_unavailable`) unless the centre is reinstated; need levels shown as unknown (STK-02); Notify the centre admin with the reason [personal, T] |
| Closed / `closed` | The centre left the platform or stopped operating (facility closed, merged into another centre, licence revoked, agreement ended), with a coded reason. | Public (a final page: "closed", with the nearest connected centres); Region (V1); Platform; former staff lose access (section 10.3) | → `active`: re-opened by the platform admin within `centre.reopen_window_days` when closed in error. → `archived`: after `centre.archive_after_days`. | `platform_admin`, `system` | Live requests transferred (TRS-02) and open replacement cases moved to another centre with hospital consent, or closed (section 5); future appointments and intents cancelled with alternatives (SCH-04); staff roles ended (section 10.3); sites closed and mobile units decommissioned (section 9.2); pending self-reports naming it move to the platform queue (GMA-08); Feed: pages set to their final state |
| Archived / `archived` | Out of every working list; kept as the reference of the records and documents that name it. | Platform; the records and documents that name it | None (terminal). | `system` | Public pages replaced by a redirect to the region page |

#### 9.1.2 Invariants

1. Only `active` centres are connected centres: cross-centre crediting, quarantine retests, serving-centre routing, matching scopes and venue booking work only with them (RSP-04, DEF-04, HOS-01).
2. Go-live needs the ONB-01 checklist, including at least one site ready to open (section 9.2), one centre admin, moderation hours and an on-call path for a centre that moderates requests (MOD-07, OD-06), and exclusion import pass 1 for a centre that holds a legacy registry. Public donor registration opens in a region (CFG-06) only after every active centre there that holds a legacy registry has completed pass 1 (DNR-07).
3. The capability policy of the facility type caps what an active centre's roles may do (CTR-05); a per-facility override needs a justification and is audited; a private plasma centre follows OD-04 unless it is licensed for more.
4. The system-of-record stance (OD-13) is recorded at onboarding and changed only by the platform admin; it decides whether the centre uses the processing chain of section 7.3 and which statutory registers its close-out produces (RPT-05).
5. Suspension and closure never delete or move medical or ledger records: the centre remains the recording and issuing centre of everything it recorded, and its documents stay verifiable (PUB-10, rule R-2).
6. A centre is never left without an administrator: when the last centre-admin role ends, a Task goes to the platform admin (ACC-08).
7. Kill switches and regional enablement (CFG-06) block the features and transitions they cover but never change a centre's state (rule R-7).

#### 9.1.3 Timers

| Timer | Default | Effect |
|---|---|---|
| Applicant's draft purge (`centre.draft_retention_days`) | 30 days after the last edit | The unsubmitted draft is deleted; the state does not change |
| Verification SLA (`centre.verification_sla_working_days`) | 10 working days in `pending_verification` | Task escalated in CTR-02 |
| Needs-changes timeout (`centre.needs_changes_timeout_days`) | 30 days | → `listed` (the application lapses) |
| Stale onboarding (`centre.onboarding_stale_days`) | 60 days without checklist progress | Task to the platform admin and the centre admin |
| Suspension grace (`centre.suspension_grace_days`) | 7 days | Future appointments and intents at its sites cancelled with alternatives |
| Re-open window (`centre.reopen_window_days`) | 30 days after `closed` | See state row |
| Archive (`centre.archive_after_days`) | 180 days after `closed` | → `archived` |

### 9.2 Site and mobile unit (`site`, `mobile_unit`; ONB-03)

A site is a physical place of a centre with its own hours, slots, stock, staff scopes and daily close-out: the main building, a collection point, or a hospital blood department linked to its hospital in the directory (HOS-01). A mobile unit is a vehicle with collection equipment and a capacity, registered under a centre and assigned to mobile sessions. A mobile session is an event (section 11.2, SCH-05, V1) held under the records of the site the centre designates (ONB-03), never a site itself; before V1 mobile sessions are announced as centre notices (ONB-02). Happy paths: site `draft → active`; mobile unit `in_service`.

#### 9.2.1 Site states

| State (display / machine) | Meaning | Visible to whom | Allowed transitions | Who or what triggers | Side effects |
|---|---|---|---|---|---|
| Draft / `draft` | The centre is setting the site up: address and map pin, hours, donation types, walk-in policy, capacity mode and pools, stock buckets and staff scopes. | Centre (centre admin and the staff being scoped); Platform | → `active`: the minimum set is complete (address with map pin, hours, donation types, walk-in policy) and the centre is `active` or goes live at the same time. Discarded without a state when abandoned. | `centre_admin`, `platform_admin` (on the centre's behalf, audited, CTR-03) | None outside the centre |
| Active / `active` | Open: a public venue when the centre makes it public (hours, donation types and durations, transport, notices; PUB-03, APT-01), taking walk-ins, intents or bookings under its walk-in policy (ONB-05), with slots from its templates (SCH-01), stock and need levels per site (STK-01, STK-02) and one close-out per day with attendances (RPT-05). | Public (venue page and finder); Centre; Region (V1); Platform | → `temporarily_closed`: a closure of one or more days with a reason and a reopen date (renovation, equipment, staff shortage, utility failure). → `closed`: closed for good or merged into another site. Changes of hours, policy or capacity are edits that route affected bookings through SCH-04 (SCH-01). | `centre_admin`, `platform_admin` (on the centre's behalf, audited) | On activation: Feed: venue page published; slots generated; the site becomes selectable for requests, intents and bookings under the ONB-03 rule |
| Temporarily closed / `temporarily_closed` | Closed for a dated period beyond the holiday calendar (CFG-03) and normal hour exceptions; a centre notice explains why (ONB-02). | Public (venue page "temporarily closed until DATE", with alternatives); Centre; Region (V1); Platform | → `active`: at 00:00 of the reopen date, or reopened early by the centre. → `closed`. | `centre_admin`, `system` (reopen date) | Appointments and intents in the period → `appointment.cancelled_by_centre` or `walk_in_intent.cancelled` with the reason and one-tap alternatives (SCH-04, section 6); new intents and bookings for the period refused; other donors with plans there (pledge visits without a booking) told with alternatives [personal, T]; the site's need levels shown as unknown |
| Closed / `closed` | Closed for good, or merged into another site of the centre. | Public (a final page with the nearest sites); Centre; Platform | → `active`: re-opened within `site.reopen_window_days` when closed in error. → `archived`: after `site.archive_after_days`. | `centre_admin`, `platform_admin`, `system` (the centre closed) | Future appointments and intents cancelled with alternatives (SCH-04); staff scopes moved or ended (ONB-04, section 10.3); stock and need levels no longer published; mobile-session records designated to it move to another site (ONB-03); every past attendance and record keeps the site |
| Archived / `archived` | Out of every working list; kept as the reference of historical records. | Platform; the records that name it | None (terminal). | `system` | Venue page redirected to the centre page |

#### 9.2.2 Mobile unit states

| State (display / machine) | Meaning | Visible to whom | Allowed transitions | Who or what triggers | Side effects |
|---|---|---|---|---|---|
| In service / `in_service` | A registered vehicle (capacity, for example three donors at a time, equipment and home site) that can be assigned to mobile sessions (SCH-05, V1). | Centre (centre admin, centre coordinator and the staff of its sessions); Region (V1); Platform; Host sees only the announced capacity of its session, never the vehicle record | → `out_of_service`: breakdown, maintenance, missing crew or equipment, with an expected return date. → `decommissioned`: retired. | `centre_admin`, `centre_coordinator` | Assignable to sessions; a session's capacity follows the unit's capacity unless the coordinator sets less |
| Out of service / `out_of_service` | Temporarily unusable; the expected return date is recorded. | Centre; Region (V1); Platform | → `in_service`: back in service. → `decommissioned`. | `centre_admin`, `centre_coordinator`, `system` (return-date reminder) | Every session assigned to it inside the period gets a Task to assign another unit or to cancel through SCH-04 (reason `equipment` or `transport`), with notices to booked donors and the host (section 11.2); sessions are never dropped silently (section 6.3, invariant 5) |
| Decommissioned / `decommissioned` | Retired from the registry: sold, written off, or transferred to another centre (a transfer is a decommissioning here plus a new registration there). | Centre; Platform | Terminal. | `centre_admin`, `platform_admin` | Future assignments handled as for `out_of_service`; past sessions keep the reference |

#### 9.2.3 Invariants

1. Every site and mobile unit belongs to exactly one centre. A site becomes `active` only while its centre is `active`; a centre's suspension keeps site states but applies the restrictions of section 9.1; closing a centre closes its sites and decommissions its mobile units.
2. Staff roles are scoped to sites (ONB-04). Every attendance, appointment, intent and stock figure belongs to exactly one site, and the ONB-03 rule decides which site a public request, intent or booking belongs to.
3. A hospital blood department site is linked to exactly one hospital in the directory (HOS-01).
4. Closures and changes of hours or capacity never drop plans silently: affected appointments and intents are cancelled or rescheduled through SCH-04 with notices (SCH-01; section 6.3, invariant 5).
5. A site with attendances on a day has exactly one close-out for that day (RPT-05); a mobile session closes out under its designated site, after the SCH-07 sync check when it ran offline.
6. A mobile unit is never a venue: donors see sessions and sites, never vehicles; a unit serves at most one session at a time.
7. Site and mobile unit states never change ledger, deferral or recognition records; they only decide where future activity can happen.

#### 9.2.4 Timers

| Timer | Default | Effect |
|---|---|---|
| Reopen date | 00:00 of the recorded reopen date | `site: temporarily_closed → active` |
| Reopen reminder (`site.reopen_reminder_days`) | 2 days before the reopen date | Task to the centre admin to confirm or extend |
| Open-ended closure review (`site.closure_review_days`) | every 7 days while no reopen date is set | Task to the centre admin |
| Site re-open window (`site.reopen_window_days`) | 30 days after `closed` | See state row |
| Site archive (`site.archive_after_days`) | 180 days after `closed` | → `archived` |
| Mobile unit return (`mobile_unit.return_reminder_days`) | 0 days: on the expected return date | Task to confirm `in_service` or set a new date |

## 10. Accounts and staff

Section 10 covers the sign-in identity every person uses and the roles granted on top of it. The account (10.1) answers whether the person may sign in and use the platform at all; the phone binding and the Telegram link (10.2) answer whether the platform can reach the person safely and whether the number is still theirs; the identity level (section 8.4) answers how sure the platform is who the person is; a role assignment (10.3) answers what the person may do for a centre, region, organisation or the platform. None of these carries medical meaning: eligibility, deferral and screening live in sections 7 and 8, and no account or role state ever decides whether a person may donate at a centre (R-11). In this section "holder" means the person an account or assignment belongs to, whichever actor code of section 1.3 they act under.

### 10.1 User account (`account`, ACC-01 with ACC-05, ACC-06, USR-04, USR-09)

An account is the sign-in identity of one person: one verified phone at a time and an optional linked Telegram chat (10.2), an identity level (section 8.4), consents (PRV-01) and any roles granted to the person (10.3). One verified person maps to one account, and one account may hold several scoped roles (ACC-07). Donor profiles (DPR-01), requests, pledges, appointments, recognition and staff work all hang off it. An account exists only once its holder has verified a phone (ACC-01): records the desk creates for people without an account are centre records that the person can claim later (DNR-01, DNR-07), a guest request attaches to an account only when it is claimed (REQ-01), and organisation profiles (ACC-09) and dependant profiles (DPR-09) are not accounts. Happy path: registration → `active`, which most accounts never leave. MVP, except `deceased` (V1) and `pre_member` (V2).

#### 10.1.1 States

| State (display / machine) | Meaning | Visible to whom | Allowed transitions | Who or what triggers | Side effects |
|---|---|---|---|---|---|
| Active / `active` | Registered with a verified phone (ACC-01), or created when a guest claims a request or an invitee without an account accepts a role invitation (ACC-08). The holder signs in by phone code, Telegram (ACC-02) or the mini app (BOT-04) and may use what the identity level, consents and roles allow; the flags below can narrow this. | Self; Centre (status and identity level on the staff donor record of a person who visited, booked, declared an intent or pledged there, DNR-09, within PRV-02 scope); Platform (USR-01, every read audited). The public sees only the public donor profile (DPR-08), never the account. | → `locked`: failed sign-in attempts reach the limit. → `suspended`: a suspension comes into force (section 13.2). → `banned`: a ban comes into force. → `pending_deletion`: the holder asks for deletion on the web or in the bot, or the compliance officer records a verified deletion request (PRA-02, V1). → `deceased`: verified death report (V1). → `merged`: duplicate merge executed at the end of the dispute window (USR-02). | holder, `guest` (claim of a guest request), invitee (ACC-08), `system`, `support_agent`, `compliance_officer`, `platform_admin` | On creation: ordinary-data consent captured (PRV-01), acquisition source tag recorded (ACC-01), duplicate checks on phone, PINFL, document and device (SAF-03); Notify holder welcome [personal, T]; donor registration refused under 18 by declared date of birth (ACC-01) |
| Locked / `locked` | Sign-in is blocked for a set time after too many failed code or PIN entries (ACC-05). Commitments keep running and messages keep flowing; only signing in and step-up actions are blocked. | Self (unlock time and support route); Platform (support) | → `active`: the lock period ends, or support unlocks after an identity check (USR-06). → `suspended`, `banned`, `pending_deletion` (compliance officer only), `deceased`, `merged`: as for `active`. | `system`, `support_agent` | Notify holder of the lock with a suspicious-login warning [personal, T] (ACC-05); repeated locks feed SAF-03 rate limiting |
| Suspended / `suspended` | A suspension is in force (`sanction.active` of type suspension, section 13.2). Derived (R-10): staff apply sanctions, never this state. The holder can sign in only to the sanction notice, their own data, documents and inbox, data rights and the appeal route; requests, pledges, bookings, intents, team actions and public visibility are blocked. | Self (reason text unless internal-only, end date, appeal route); Centre (only "platform account suspended" on the staff donor record, never the reason); Platform | → `active`: no suspension or ban remains in force (expired, lifted or overturned). → `banned`: a ban comes into force. → `pending_deletion`: the holder asks for deletion (data rights stay available). → `deceased`. | `system` (from sanctions applied by `platform_moderator` through USR-04 and TRS-01), holder | Suspension cascade of section 15 on open pledges, live requests, appointments, intents, team memberships and public rows (USR-04); Notify holder with reason, end date and appeal route [personal, T]; budgeted messages stop; staff assignments of the account → `role_assignment.blocked` (10.3) |
| Banned / `banned` | A permanent ban is in force (section 13.2), for fraud, scams, impersonation, harassment or ban evasion. Sign-in shows only the ban notice, data rights and the appeal route. While the ban stands, the phone, the PINFL or document and known devices are refused for new registrations (SAF-03, TRS-03). | Self (notice and appeal route); Centre (only "platform account banned", never the reason); Platform | → `active` (or `suspended` if a suspension is still in force): the ban is overturned on appeal (section 13.3) or lifted. → `pending_deletion`: the holder asks for deletion; the ban record and blocklist entries are kept as fraud-prevention data under PRV-04. → `deceased`. | `system` (from sanctions), holder | Ban cascade of section 15 (as for suspension, with no end date); Notify holder [personal, T]; every session ends; staff assignments → `role_assignment.blocked` |
| Pending deletion / `pending_deletion` | The holder asked to delete the account (ZRU-547 Art. 31, ACC-06), or the compliance officer recorded a verified request; the cooling-off period runs and the holder can still cancel. New requests, pledges, bookings and intents are refused; open ones keep running until execution, and the holder is shown which of them will be ended. | Self (execution date, what is deleted, what survives and why, cancel button); Platform (compliance officer, support) | → the state it came from (`active`, `suspended` or `banned`, recomputed): the holder cancels during the cooling-off. → `deleted`: the cooling-off ended and the deletion is executed, manually at launch and automatically later, within the statutory term tracked in PRA-02; a legal hold (PRV-04) postpones execution and the holder is told why. | holder, `compliance_officer` (records verified requests and executes deletions by hand at launch, PRA-02, ACC-06), `support_agent` (receives and routes requests, 00-glossary-and-roles.md §4.6, note M57), `system` | Notify holder on entry with the execution date and a cancel link [personal, T], and again before execution [personal, T]; budgeted messages stop; public profile and leaderboard rows hidden at once |
| Deleted / `deleted` | The deletion was executed: the phone and Telegram bindings end, and the profile, preferences and other personal data held for the account are erased or anonymised. Centre-held records that Regulation 2556 Art. 17 requires stay with the centre without an account link, together with pseudonymised audit entries and aggregates; what else survives follows ACC-06. | Platform (pseudonymised record: dates, reason category, audit); each centre keeps its own donor record (DNR-09), unlinked | None (terminal). The person may register again as a new account, which may claim centre records by PINFL like an unclaimed record (ACC-06, DNR-07) unless a ban blocks registration. | `system`, `compliance_officer` | Deletion cascade of section 15: open pledges released, live requests handed to a delegate or the centre or closed with reason `requester_account_closed` (section 3.3), appointments and intents cancelled, team memberships, leaderboard rows and public profile removed; Faxriy counters and issued documents handled as ACC-06 specifies; confirmation to the phone before it is erased [personal, T]; `phone_verification` → `detached`, `telegram_link` → `not_linked` |
| Deceased / `deceased` | V1. Marked deceased from a verified report: a relative with a document, a centre, or a registry feed when one exists (USR-09). Every message stops at once on every channel; the donation ledger and awards are kept so the family can obtain certificates. | Centre ("deceased" flag on the staff donor record, DNR-09); Platform. No public trace remains. | → the state before: reversal when reported in error, with evidence (USR-09); objects the death cascade ended stay ended (R-6). → `archived`: after the retention period. | `support_agent` or `platform_admin` on a verified report (a relative with a document, or centre staff through the deceased flag of the staff donor record, 00-glossary-and-roles.md §4.6, note M16), `system` (registry feed) | Death cascade of section 15: public profile, leaderboard rows, honour lists and feeds removed; open pledges, appointments, intents and requests closed with neutral notices to counterparties (USR-09); delivery suppressed on every channel (NTF-01); certificates for the family through support or the centre |
| Merged / `merged` | The account was a duplicate of another account of the same person (same PINFL or document; SAF-03, USR-02) and was merged into the surviving account when the dispute window ended. Signing in with its identifiers leads to the surviving account or to support. | Self (both accounts are told on all channels); Platform | → `active`: the merge is reversed within the reversal window (USR-02) and the ledgers are split back. Terminal after the window. | `platform_admin` after identity review (USR-02; 00-glossary-and-roles.md §4.6, M43), `system` (execution) | Ledger: records move to the surviving account with the USR-02 field precedence (centre-confirmed over self-declared); open pledges, appointments and intents move to the survivor unless they conflict there (then released or cancelled with reason `duplicate_merged`); tiers, badges, regular status, Faxriy progress and leaderboards recomputed (R-10); Notify both accounts on all channels [personal, T]; bindings of the merged account end (`phone_verification.detached`, `telegram_link.not_linked`) |
| Pre-member / `pre_member` | V2. The minimal account of a 16- or 17-year-old created with parental written consent (the parent's OneID or a signed form; LCY-05): no health data, no requests, no leaderboards or public feeds, a countdown to eligibility. | Self; the consenting parent (status only); Platform | → `active`: on or after the 18th birthday the holder gives fresh consent and converts to a donor account. → `pending_deletion`: the parent withdraws consent, the holder asks, or no fresh consent arrives within the conversion window. | holder, parent, `system` | Conversion invitation at 18 [personal, T]; countdown, quiz and volunteering content [personal, B] |
| Archived / `archived` | Retention end state of a `deceased` account: personal data anonymised and out of every working list; ledger records stay with the centres; aggregates and audit remain (PRV-04). | Platform (anonymised) | None (terminal). A legal hold delays entry (PRV-04). | `system` | Anonymisation |

**Flags on an account.** `restricted`: a cooling-off sanction is in force (section 13.2); it lists the blocked actions (for example pledging or posting requests) and their end date while the account stays `active`. `merge_proposed`: identity review concluded that this account and another belong to one person; both stay usable, both holders are told, and the merge executes at the end of the dispute window unless disputed (USR-02). `identity_review`: identity data conflict (10.2.3); actions that depend on the conflicting data wait. `legal_hold`: deletion and archiving are postponed (PRV-04, PRA-02).

#### 10.1.2 Invariants

1. One person, one account: one active account per phone (ACC-01) and one per PINFL or document number (ACC-03, SAF-03). Duplicates are resolved only through the merge of USR-02, never by silently deleting one of them.
2. Overlapping conditions: the account shows the most restrictive of `banned`, `suspended` and `locked`; `pending_deletion` shows over all three while it lasts, and a cancelled deletion returns the account to the most restrictive condition still in force.
3. `suspended`, `banned` and the flag `restricted` are derived from sanctions in force (R-10). USR-04 and TRS-01 apply sanctions (section 13.2); nobody sets these states directly.
4. Platform restrictions never bar donation: a suspended or banned person can still donate as an unplanned walk-in, the physician decides as for anyone (R-11), and the donation enters the ledger (SHD-05); recognition stays hidden until the restriction ends.
5. Withdrawing health-data consent (PRV-01, ACC-06) is not deletion: the account stays `active` with the effects PRV-01 defines.
6. Messages: nothing is sent to `deleted`, `deceased`, `merged` or `archived` accounts; `suspended` and `banned` accounts receive only transactional notices about the sanction, the appeal and data rights; budgeted messages stop in `suspended`, `banned` and `pending_deletion` (R-9, section 15).
7. Entering `suspended`, `banned`, `deleted`, `deceased` or `merged` ends every session; suspended and banned holders can sign in again only to the restricted screens.
8. Staff accounts always use a second factor (ACC-05); an account without one keeps its role assignments but cannot use them (`role_assignment.blocked`, 10.3).
9. Donor registration is refused under 18 by declared date of birth (ACC-01); the only accounts designed for minors are pre-member accounts (LCY-05, V2).
10. Reversing `deceased` or `merged` restores the account but never resurrects pledges, requests, appointments or intents that a cascade ended (R-6).

#### 10.1.3 Timers

| Timer | Default | Effect |
|---|---|---|
| Failed sign-in lock (`account.max_failed_attempts`, `account.failed_attempts_window_minutes`, `account.lockout_minutes`) | 5 failed code or PIN entries within 15 minutes; a lock of 30 minutes, doubled for each repeat within 24 hours (proposed) | → `locked`; back to `active` when the lock ends |
| Deletion cooling-off (`account.deletion_cooling_off_days`) | 7 days (proposed; legal to confirm against the statutory term tracked in PRA-02) | → `deleted` unless cancelled or on legal hold |
| Deletion reminder (`account.deletion_reminder_hours`) | 24 hours before execution | Notice with a cancel link |
| Merge dispute window (`account.merge_dispute_days`) | 14 days (proposed; USR-02) | Merge executes; the duplicate → `merged` |
| Merge reversal window (`account.merge_reversal_days`) | 90 days (proposed; USR-02) | Reversal no longer possible |
| Deceased retention (`account.deceased_archive_days`) | 1 year (proposed; PRV-04 schedule) | → `archived` |
| Pre-member conversion window (`account.pre_member_conversion_days`) | 90 days after the 18th birthday (V2, proposed) | → `pending_deletion` without fresh consent |

### 10.2 Phone, Telegram and identity verification (`phone_verification`, `telegram_link`; sub-lifecycles of the account; ACC-02, ACC-05, reading ACC-03 and ACC-04)

Three dimensions under the account decide whether the platform can reach the holder safely and how far it trusts who the holder is. The phone binding (`phone_verification`) and the Telegram link (`telegram_link`) are sub-lifecycles of the account and share its row in the index (10.1), with ACC-05 owning the phone rules and ACC-02 the Telegram rules; they never change `account` states. The only identity condition that leads to an account transition is a confirmed duplicate (`merge_proposed`, then `account: active → merged`). Identity is the `identity_level` machine of section 8.4 (ACC-03, ACC-04); 10.2.3 says only how its levels and two account flags affect the account. Dormant-number protection exists because Uzbek numbers are reissued after inactivity and households share phones (03-uzbekistan-context §5, U5). MVP; identity level 2 is V1.

#### 10.2.1 Phone binding states (`phone_verification`)

The machine applies to each binding of one number to one account. A phone change ends the old binding (`detached`, reason `replaced`) and starts a new one at `verified`, so an account has at most one binding that is not `detached`; with none, it has no reachable number.

| State (display / machine) | Meaning | Visible to whom | Allowed transitions | Who or what triggers | Side effects |
|---|---|---|---|---|---|
| Verified / `verified` | The holder proved possession of the number: a Telegram Gateway or SMS code, the last digits of a missed call, or Telegram-linked verification for numbers outside +998 (ACC-01). Messages of every class may be delivered (NTF-01, NTF-03). | Self (security settings); Platform (support, number masked); Centre sees only that a contact route exists and calls through the in-app dialler or the bot relay (PRV-02) | → `dormant`: no activity for the dormancy period, the Telegram link breaks (`telegram_link.broken`, ACC-02), or support records a suspected reissue. → `marked_foreign`: a "wrong person" reply, a person who passed a code on this number declares at registration or recovery that it is now theirs, or support records the holder's report that the number is no longer theirs. → `detached`: the holder replaces the number (phone change with step-up and a code to the new number, ACC-05), or the account ends (`deleted`, `merged`). | holder, new holder of the number, `system`, `support_agent` | On a phone change: Notify the linked Telegram chat and the old number [personal, T] (ACC-05); masked relay threads keep working because numbers are never shown (SAF-01) |
| Dormant / `dormant` | No activity (sign-in, bot or mini-app action, or a successful code on this number) for the dormancy period, or a reissue is suspected. Because the number may belong to someone else now, only public-class messages and the re-verification challenge are sent on any channel; personal and health messages wait in the in-app inbox (NTF-04) until the holder re-verifies (ACC-05). | Self (challenge at the next sign-in or bot use); Centre (call lists and the staff donor record show "number not recently confirmed" so staff do not call a reissued number, OUT-02); Platform | → `verified`: the holder passes the re-verification challenge (a code to the number or the PINFL or date-of-birth check, as ACC-05 defines it). → `marked_foreign`: a "wrong person" or STOP reply to the challenge, or the knowledge check fails the maximum number of times. → `detached`: phone change or end of the account. | `system`, holder, `support_agent` | Non-public content for the account suppressed (NTF-01); budgeted messages stop; one challenge message [public, T] |
| Marked foreign / `marked_foreign` | The number is reported or shown not to belong to the holder any more (ACC-05). Delivery to it is suspended and a grace period runs before the number is detached. | Self (through the linked Telegram chat, the inbox and at sign-in: "confirm or add a new number"); Centre (as for `dormant`); Platform (support; OPS-02 lists numbers marked foreign) | → `verified`: within the grace period the holder proves possession and passes the challenge (a mistaken report). → `detached`: the grace period ends, or the holder adds a new number. | `system`, holder, new holder of the number, `support_agent` | SMS and voice delivery to the number suspended (NTF-01); Notify the holder through any other verified channel with a link to confirm or replace the number [personal, T]; a new holder who declared the number is told when it becomes free |
| Detached / `detached` | The binding ended: the number was replaced, the grace period ran out, or the account ended. The number becomes free under the one-active-account-per-phone rule (ACC-01). An account whose last binding is detached keeps its state but cannot sign in by phone until a new number is verified; Telegram sign-in still works if linked, otherwise recovery runs through support (USR-06). | Self; Platform | None (terminal for this binding; a new number starts a new binding at `verified`). | `system`, holder, `support_agent` | Prompt to add a number in the app and the bot [personal, T]; staff call lists drop the number |

#### 10.2.2 Telegram link states (`telegram_link`)

One Telegram chat may be linked to an account at a time, and one account to a chat (ACC-02, BOT-01). Telegram is the primary channel and SMS the fallback (NTF-01).

| State (display / machine) | Meaning | Visible to whom | Allowed transitions | Who or what triggers | Side effects |
|---|---|---|---|---|---|
| Not linked / `not_linked` | No chat is linked: never linked, unlinked by the holder or support, or cleared after a long break. Messages go by SMS and to the in-app inbox. | Self; Platform | → `linked`: Login Widget, bot share-contact or a web deep link (BOT-01) where the Telegram phone matches the verified number, or the holder links while signed in. → `pending_confirmation`: the shared Telegram contact differs from the verified number. | holder, `system` | None |
| Pending confirmation / `pending_confirmation` | The chat's shared contact differs from the account's verified number (a second or shared phone, ACC-02). The link waits until the holder confirms with a code sent to the verified number, or replaces the verified number with the Telegram one through a phone change. | Self | → `linked`: code confirmed, or the phone change completes. → `not_linked`: not confirmed within the confirmation window, or the holder cancels. | holder, `system` | Code to the verified number [public, T] |
| Linked / `linked` | The chat is linked: the bot is the default channel, every message carries the official-handle footer (BOT-01, SAF-01) and the holder can sign in from Telegram (ACC-02, BOT-04). | Self; Platform (link status only) | → `broken`: Telegram reports the bot blocked or the chat or Telegram account deleted, or delivery fails permanently. → `not_linked`: the holder unlinks (bot or web), support unlinks (USR-06), the chat is linked to another account that proves its own number, or the account ends (`deleted`, `merged`, `deceased`). | holder, `support_agent`, `system` | When support unlinks or the chat moves to another account: Notify this account by SMS [personal, T] |
| Broken / `broken` | Telegram delivery stopped without an unlink. Messages fall back to SMS (NTF-01). Because a broken link can mean the person lost the number, it starts the dormancy challenge (ACC-02, ACC-05). | Self; Platform | → `linked`: the holder presses Start again or re-links the same chat. → `not_linked`: no recovery within the clean-up period, or the holder links a different chat. | `system`, holder | `phone_verification: verified → dormant` (reason `telegram_link_broken`) |

#### 10.2.3 Identity conditions on the account

Identity levels and their transitions are defined in section 8.4: level 0 phone only, level 1 self-declared PINFL plus document, level 2 state-verified through OneID or MyID (V1) (ACC-03, ACC-04). The account reads the level and carries two flags. Which level unlocks which action is set by ACC-03, which names posting a named request, responding to requests, receiving certificates, counting toward honorary status and what centres may match against; the gates fixed by their own features are level 1 for accepting a request delegation (REQ-03, section 3.4) and for publishing a patient's name or photo (PRV-05), and section 8.4 applies level 1 to pledging, platform documents and Faxriy counting as the proposed reading of ACC-03 (00-glossary-and-roles.md §6.2, PR-1).

| Condition | Meaning | Visible to whom | Effect on the account | Who or what sets and clears it | Side effects |
|---|---|---|---|---|---|
| Identity level 0, 1 or 2 (section 8.4) | How sure the platform is who the holder is | Self; Centre (staff donor record, DNR-09); Platform | Gates actions per ACC-03 and never changes the `account` state. A raise unlocks gated actions; a fall (document change, mismatch) refuses new gated actions while open commitments continue and the desk checks identity on the day (DNR-01). | Transitions of section 8.4 | Recognition recomputed where ACC-03 makes counting depend on the level (R-10) |
| `identity_review` flag | Identity data conflict: name or date of birth differs from the document or from OneID or MyID data, a PINFL fails its check, or a PINFL or document is already bound to another account (ACC-04, USR-02, SAF-03) | Self (a neutral "we need to check your details"); Platform (USR-02 queue) | Actions that depend on the conflicting data wait (for example a level raise or a certificate); everything else continues | Set by `system`; cleared by `platform_admin` after manual verification from documents (USR-02) | Task in the identity review queue (USR-02) |
| `merge_proposed` flag | Review concluded that two accounts belong to one person | Self (both accounts); Platform | Both accounts stay `active` through the dispute window; at its end the duplicate becomes `account.merged` unless the holder disputes, which returns the case to review | Set by `platform_admin`; executed by `system`; disputed by the holder | Notify both accounts on all channels [personal, T] (USR-02) |
| Claim of an unclaimed record or a dependant profile | An account at level 1 or above whose PINFL matches a centre's unclaimed record claims it with consent (DNR-07); a dependant claims the profile a proxy created for them (DPR-09, V1) | Self; Centre (the importing or recording centre); Platform | Ledger: the claimed history joins the account; after a dependant's claim the proxy keeps no access | holder, `system` | Recognition recomputed (R-10) |

#### 10.2.4 Invariants

1. Content never reaches a number the platform is not sure of: only public-class content goes to an account whose binding is `dormant`, and nothing goes to a number `marked_foreign` (ACC-05, NTF-01). Health-class content always waits behind sign-in or PIN (NTF-03).
2. A number with a binding in `verified`, `dormant` or `marked_foreign` cannot register a second account; the new holder of a reissued number waits for `detached` (ACC-01).
3. Phone change, deletion, health results, pledging and contact reveal require a fresh code or PIN (step-up, ACC-05); a phone change always ends with the old binding `detached`.
4. A linked chat is a delivery channel, not proof of the number: a Telegram phone that differs from the verified number replaces it only through a phone change (ACC-02).
5. A chat linked to one account moves to another only after that account proves its own number, and the first account is told by SMS.
6. Phone and Telegram states and identity levels never change the `account` state; the only account transition that starts here is the merge of a confirmed duplicate. A detached number leaves the account usable through Telegram or recoverable through support.
7. Identity level changes never cancel open commitments; they gate new actions only (ACC-03).
8. Every change in these dimensions is audited (R-2) and visible to support in the delivery log (USR-06, OPS-02).

#### 10.2.5 Timers

| Timer | Default | Effect |
|---|---|---|
| Dormancy (`phone_verification.dormancy_months`) | 6 months without activity (proposed) | `verified → dormant` |
| Challenge failures (`phone_verification.max_challenge_failures`) | 3 failed knowledge checks (proposed) | `dormant → marked_foreign` |
| Foreign-number grace (`phone_verification.detach_grace_days`) | 30 days (proposed) | `marked_foreign → detached` |
| Telegram confirmation (`telegram_link.confirm_window_minutes`) | 30 minutes (proposed) | `pending_confirmation → not_linked` |
| Broken-link clean-up (`telegram_link.broken_clear_days`) | 30 days (proposed) | `broken → not_linked` |

### 10.3 Staff role assignment (`role_assignment`, ACC-08)

A role assignment grants one role of the permission matrix (ACC-07) to one account within one scope: a centre (optionally some of its sites), a region, an organisation or the platform. It covers every role that another person grants: centre roles (ONB-04), the regional coordinator (CTR-04, V1), hospital department users (HOS-02, V1), organisation leads invited by an existing lead and event volunteers with roster access (ACC-09, DRV-08, V1) and platform roles (USR-03). Donor and requester capabilities come with the account and are not assignments; a team champion is whoever creates the team (GRW-02). Designations such as on-call moderator (MOD-07) and physician in charge (RPT-05) are attributes of an active assignment, not roles. Grants come from the roles that the role catalogue and the permission matrix name (00-glossary-and-roles.md §4.3; §4.6, M38 and M49): centre admins for roles in their own centre and for hospital department users of the departments their centre serves (HOS-02); platform admins for the regional coordinator, the first admin of each centre, hospital department users of hospitals without a serving centre (HOS-02) and the platform roles other than `platform_admin`, `compliance_officer` and `super_admin` (CTR-02, USR-03); super administrators for `platform_admin`, `compliance_officer` and further super administrators (two existing ones, proposed) and for break-glass access; and organisation leads or centre coordinators for event volunteers with roster access (DRV-08). Happy path: `invited → active → revoked` (or `expired`). MVP; quarterly recertification (PRA-06) V1.

#### 10.3.1 States

| State (display / machine) | Meaning | Visible to whom | Allowed transitions | Who or what triggers | Side effects |
|---|---|---|---|---|---|
| Invited / `invited` | An admin invited a phone number to a role and scope (ACC-08). The invitee accepts by signing in or registering with that number, enrolling a second factor (always for staff, ACC-05) and accepting the role's current undertaking version (PRA-03). | Self (once the invitee opens the invitation); Centre (admins of the scope); Platform | → `active`: every acceptance step done. → `expired`: not accepted within the validity. → `cancelled`: the admin withdraws the invitation or the invitee declines. | `centre_admin`, `platform_admin`, `super_admin`, `org_lead` or `centre_coordinator` (event volunteers), invitee, `system` | Notify invitee with role, scope, inviter and link [personal, T]; the invitation works only for the invited number |
| Active / `active` | The role is in force within its scope, with an optional end date: the holder acts in the portal and the staff bot (ONB-06) as the permission matrix allows, capped by the facility-type capability policy (CTR-05). | Self; Centre (admins of the scope, staff lists); Platform (USR-03, PRA-06) | → `blocked`: a precondition lapses. → `suspended`: an admin suspends it. → `expired`: the end date is reached, or no sign-in for the dormancy period. → `revoked`: deactivated. | `system`, `centre_admin`, `platform_admin`, `super_admin` (on their own decision or at the request of `compliance_officer` after an access review, PRA-06) | Onboarding checklist Task for the role (ACC-08); designations (on-call rota, physician in charge) can be set; Notify holder [personal, T] |
| Blocked / `blocked` | Access through this assignment is blocked until a precondition is restored: a new undertaking version is in effect and not yet accepted (PRA-03), the second factor was reset or never enrolled, the quarterly recertification is overdue (PRA-06, V1), or the account is `suspended`, `banned` or `pending_deletion`. Also the start state of a direct grant to an existing account until its undertaking is accepted. | Self (what to do); Centre; Platform | → `active`: the precondition is restored. → `suspended`, `expired`, `revoked`: as for `active`. | `system`, holder, `centre_admin`, `platform_admin` | Notify holder with the action needed [personal, T]; open work items of the holder (moderation items, outreach approvals, on-call slots) return to their queues, with a Task to the centre admin when an on-call slot is left empty (MOD-07) |
| Suspended / `suspended` | An admin suspended the assignment for a time, with a reason: an access anomaly under investigation (PRA-06), a staff matter, or the centre left its working state (section 9.1). | Self (reason category); Centre; Platform | → `active` (or `blocked` if a precondition also lapsed): restored by the suspending authority. → `revoked`. | `centre_admin`, `platform_admin`, `super_admin` (also at the request of `compliance_officer`), `system` (centre state) | Sessions in the scope end; work items returned as for `blocked`; Notify holder [personal, T] |
| Expired / `expired` | Ended by time: the end date passed, or the holder did not sign in for the dormancy period (ACC-08, PRA-06). | Self; Centre; Platform | None (terminal); a new invitation or grant creates a new assignment. | `system` | As for `revoked`; Notify holder and the granting admin [personal, T] |
| Revoked / `revoked` | Taken back: the holder left, the role changed (the new role is a new assignment), the undertaking was breached, a segregation-of-duties conflict arose, the centre was offboarded, or the account ended (`deleted`, `merged`, `deceased`). | Self; Centre; Platform | None (terminal). | `centre_admin`, `platform_admin`, `super_admin` (also at the request of `compliance_officer`), `system` | Every session in the scope ends at once and the staff bot stops serving it (ONB-06); work items returned and on-call slots freed with a Task; Notify holder [personal, T] |
| Cancelled / `cancelled` | An invitation that never became active: withdrawn by the admin or declined by the invitee. | Self; Centre; Platform | None (terminal). | `centre_admin`, `platform_admin`, `super_admin`, `org_lead`, `centre_coordinator`, invitee | The invitation link stops working |

**Assignment types.** A direct grant to an existing staff account needs no invitation: it starts in `blocked` until the holder accepts that role's undertaking, or in `active` when the current version for the same role is already accepted. A break-glass assignment (USR-03) is a time-boxed platform elevation that only `super_admin` grants (00-glossary-and-roles.md §4.7, SG-10), created directly in `active` with a mandatory justification; it expires on its own and creates a review Task for the compliance officer.

#### 10.3.2 Invariants

1. No access without acceptance: a role works only in `active`; the accepted undertaking version is recorded in the acceptance register (PRA-03), and a new effective version blocks access until accepted.
2. Every staff account has a second factor (ACC-05); without one, every staff assignment of the account is `blocked`.
3. One assignment, one role, one scope; a person may hold several assignments (ACC-07). No assignment exceeds the capability policy of its centre's facility type (CTR-05).
4. Nobody grants a role to themselves. Centre admins grant roles, including further centre admins, only within their own centre (ONB-04); the regional coordinator, the first admin of a centre and the platform roles are granted as the introduction of this section says (CTR-02, USR-03; 00-glossary-and-roles.md §4.3).
5. Grants that break the segregation-of-duties rules (ONB-04) are refused, and the checks used in donation recording read active assignments at action time.
6. Revocation, suspension and blocking take effect at once; actions already committed stand (R-4).
7. A centre always keeps at least one active centre admin: revoking the last one needs a platform admin, and an on-call rota slot left empty creates a Task (MOD-07).
8. A physician's authority on the platform comes only from an active physician assignment at the site (R-11); assignments carry no other medical meaning.
9. Every grant, change, block, suspension and revocation is audited (PRV-03) and listed for the quarterly recertification (PRA-06, V1).

#### 10.3.3 Timers

| Timer | Default | Effect |
|---|---|---|
| Invitation validity (`role_assignment.invitation_valid_days`) | 7 days (proposed) | `invited → expired` |
| End-date reminder (`role_assignment.end_reminder_days`) | 7 days before an optional end date | Notify holder and granting admin |
| Undertaking re-acceptance | from the effective date of a new version (PRA-01, PRA-03) | `active → blocked` until accepted |
| Staff dormancy (`role_assignment.dormant_days`) | 90 days without sign-in (proposed; ACC-08, PRA-06) | → `expired` |
| Recertification (`role_assignment.recertification_days`) | each quarter, with 14 days to confirm (proposed; PRA-06, V1) | Unconfirmed assignments → `blocked` |
| Break-glass (`role_assignment.break_glass_hours`, `role_assignment.break_glass_review_working_days`) | 4 hours (proposed; USR-03) | → `expired`; review Task due within 2 working days |

## 11. Drives and events

Organised collection is owned by the centre and built on one Event object (SHD-07). An organisation asks for a donor day with a drive request (11.1); every event type then runs through one lifecycle (11.2). Teams (GRW-02) are standing groups, not events, and entries of the national campaign calendar (CNT-03) are not events either, although an event may be attached to one. V1; at MVP a mobile session is announced only as a centre notice (ONB-02).

### 11.1 Drive request (`drive_request`, DRV-01)

A drive request is a verified organisation's application for a donor day (DRV-01): the type (an on-site mobile session, a group visit to the centre, or an awareness or typing event), a size band, preferred dates, the venue and a contact. It goes to the serving centre for the venue's district, taken from the routing data of HOS-01, which reviews it within an SLA. Approval creates the event (11.2) in `draft`; from then on the event carries the work and the drive request keeps the history. Happy path: `draft → pending_review → approved`. V1.

#### 11.1.1 States

| State (display / machine) | Meaning | Visible to whom | Allowed transitions | Who or what triggers | Side effects |
|---|---|---|---|---|---|
| Draft / `draft` | Being prepared by an organisation lead. | Self (author); Host (the organisation's other organisation leads) | → `pending_review`: submitted with the required fields, preferred dates inside the lead-time limits and an organisation verified for hosting drives (USR-05). Discard, or purge after the draft retention (no state kept). | `org_lead` | On submit: reference issued; review SLA starts; Notify the organisation lead "received, expected time to decision" [personal, T] |
| Pending review / `pending_review` | Waiting for the centre's decision. The centre checks the dates against mobile-team and vehicle availability (SCH-05), the size band against the minimum it runs, the venue and the incentive plan (DRV-02). | Host; Centre (centre coordinators and centre admins); Region (V1); Platform (CTR-03 backlog) | → `approved`. → `needs_changes`. → `rejected`. → `pending_review`: transfer to another centre (SLA restarts). → `cancelled`: withdrawn by the organisation, or removed by the platform as invalid. → `expired`: no decision by the latest decision date. | `centre_coordinator`, `centre_admin`, `org_lead`, `platform_admin`, `system` | SLA breach nudges the centre and appears in CTR-03 oversight; Notify the organisation lead of a transfer [personal, T] |
| Needs changes / `needs_changes` | The centre asked for other dates, another venue, a different size or more detail; the response clock runs. | Host; Centre; Platform | → `pending_review`: the organisation lead answers (SLA restarts). → `rejected`. → `cancelled`. → `expired`: no answer within the timeout, or the latest decision date passed. | `org_lead`, `centre_coordinator`, `system` | Notify the organisation lead with the question [personal, T]; one reminder at half the timeout [personal, T] |
| Approved / `approved` | The centre accepted: the event is created in `event.draft` with the host, type, venue, dates, a goal proposal from the size band and the assigned centre coordinator (DRV-01). Team, vehicle, slots and the final goal are set on the event. | Host; Centre; Platform | None (terminal); later changes, postponement and cancellation are event transitions (11.2). | `centre_coordinator`, `centre_admin` | Event created and linked; Notify the organisation lead with the planning checklist [personal, T]; host and centre tasks created from the DRV-02 timeline template |
| Rejected / `rejected` | The centre declined with a coded reason (below the minimum size, no team or vehicle on any proposed date, unsuitable venue, outside the centre's area, incentive not acceptable), offering an alternative where it can (a group visit to the centre, other dates). | Host (reason text); Centre; Platform | → `pending_review`: the organisation lead resubmits with changes within the resubmission window. Otherwise terminal. | `centre_coordinator`, `centre_admin` | Notify the organisation lead with the reason and alternatives [personal, T] |
| Cancelled / `cancelled` | Stopped before a decision: withdrawn by the organisation, or removed by the platform as invalid (organisation no longer verified, duplicate). | Host; Centre; Platform | None (terminal). | `org_lead`, `platform_admin` | Notify the centre when it was reviewing [personal, T] |
| Expired / `expired` | Nothing happened in time: the earliest proposed date can no longer be met with the minimum lead time. | Host; Centre; Platform | → `pending_review`: resubmitted with new dates within the resubmission window. Otherwise terminal. | `system` | Notify the organisation lead with a resubmit link [personal, T]; counted as an SLA breach when the centre never decided (CTR-03) |

#### 11.1.2 Invariants

1. Only verified organisations whose type allows hosting drives may submit (ACC-09, USR-05). A drive request is never a blood request and never reaches donors.
2. One responsible centre at a time; a transfer keeps `pending_review`, restarts the SLA and notifies the coordinator.
3. Approval needs a date that respects the minimum lead time, a mobile team and vehicle for an on-site drive or capacity for a group visit, and an incentive plan that follows the incentive rule (a gift goes to every attendee and needs centre approval; DRV-02).
4. The size band only proposes the goal; the centre sets the final goal on the event (DRV-01).
5. The organisation sees no donor data through a drive request; roster access starts on the event under the DRV-04 confidentiality undertaking (PRA-03).
6. A drive request leads to at most one event, which may hold several sessions; a later donor day is a new request.

#### 11.1.3 Timers

| Timer | Default | Effect |
|---|---|---|
| Draft purge (`drive_request.draft_retention_days`) | 30 days after the last edit (proposed) | Draft deleted |
| Review SLA (`drive_request.review_sla_working_days`) | 5 working days (proposed) | Breach nudges the centre (CTR-03) |
| Needs-changes timeout (`drive_request.needs_changes_timeout_days`) | 10 days (proposed) | → `expired` |
| Minimum lead time (`drive_request.min_lead_days`) | 28 days for an on-site drive, 7 days for a group visit to the centre (proposed; DRV-02 recommends planning 8 to 12 weeks ahead) | Closer dates refused at submission; the latest decision date is the earliest proposed date minus this lead, after which → `expired` |
| Resubmission window (`drive_request.resubmit_window_days`) | 30 days (proposed) | After it a new request is needed |

### 11.2 Event, drive and campaign (`event`, SHD-07)

An event is the single object for organised donation and awareness (SHD-07). Types: `mobile_session` (an on-site collection at a workplace, university, mahalla, market or military unit; SCH-05), `centre_drive` (a group visit to a centre), `awareness` and `typing` (express ABO and RhD typing as donor acquisition; DRV-07), `virtual_campaign` (an "in honour of" or occasion campaign; GRW-04) and `joint_donation` (friends donating together; GRW-05). Each has a host, an optional partner organisation, a venue or "virtual", one or more session dates, a goal, requirements, an incentive rule, a visibility (public or private link-only), volunteer shifts (DRV-08) and one attribution code (short code, link and QR). Centre types are created by the centre, from an approved drive request (11.1) or directly; virtual campaigns by any donor with an account (GRW-04); joint donations by a donor (GRW-05). The inventory's states map as draft → `draft`, published → `published`, running → `in_progress`, closed → `finished`, reported → `reported` (section 2.3). Happy path: `draft → published → in_progress → finished → reported → archived`. V1.

#### 11.2.1 States

| State (display / machine) | Meaning | Visible to whom | Allowed transitions | Who or what triggers | Side effects |
|---|---|---|---|---|---|
| Draft / `draft` | Being set up: sessions and dates, venue, team and vehicle (mobile sessions), capacity and slots or walk-in mode (SCH-01), goal, requirements, incentive, visibility and volunteer shifts. Texts and images of donor-created events pass the auto-hold (SAF-05). | Centre (the creating centre); for donor-created events, Self (the author); Platform | → `published`: required fields complete, any incentive approved by the centre, not `on_hold`, and for centre types the slots or walk-in band published (SCH-01). → `cancelled`: discarded. | `centre_coordinator`, `centre_admin`, `donor` (virtual campaign, joint donation), `platform_moderator` (clears a hold), `system` | Attribution code, link and QR issued (SHD-07) |
| Published / `published` | Visible and recruiting: appointments, walk-in intents, event registrations and campaign pledges may carry the code; the counter shows registrations against the goal. Changes of date, venue or capacity are made in this state with notices (SCH-04). | Public (public events: calendar and event page, GRW-05; venue page, PUB-03; regional channels, NTF-06), link holders only for private events; Host (counter; roster for organisation leads under DRV-04 terms; a donor host sees campaign pledges as counts and aliases, DPR-08); Centre; Platform | → `in_progress`: start of the first session, or 00:00 of the campaign start date. → `draft`: unpublished while nothing carries the code. → `cancelled`. | `system`, `centre_coordinator`, `centre_admin`, `donor` (own campaign or joint donation) | Feed: event page, calendar entry and channel post (NTF-06, SCH-05); bookings and intents follow section 6; Notify host per campaign pledge [personal, B] (GRW-04); invitations to donors go only as broadcasts (14.3) or as the organisation lead's templated reminders (DRV-04) |
| In progress / `in_progress` | Collection or the campaign window is running, from the start of the first session to the end of the last. Check-in reuses DNR-01 and SCH-03 filtered by the code, and the host sees a live counter (DRV-05). Mobile sessions may run offline (SCH-07, R-8). | As `published`; the host counter shows counts only (registered, arrived, donated) | → `finished`: end of the last session, or 23:59 of the campaign end date; the centre may end it early (reason `ended_early`). → `cancelled`: stopped before any check-in. | `system`, `centre_coordinator`, `centre_admin` | Counter; reminders for later sessions continue (section 6.4); walk-ins who give the code at the desk are attributed at check-in |
| Finished / `finished` | Collection is over. The attribution window runs: staff may attribute a donation to the event, and donors may use the post-event "add my donation" link (GRW-05); the host has a provisional summary from the close-outs. | Host (provisional summary); Centre; Platform; the public page shows "finished, thank you" with counts | → `reported`: the attribution window has ended and every session's close-out is complete (RPT-05). | `system` | Feed: event page and channel post edited to the final state (NTF-06); campaign pledges that never became an appointment or intent lapse; thanks to donors come from the visit itself (LCY-01), not from the event |
| Reported / `reported` | The post-event report is issued (DRV-05): registered, arrived, donated, deferred (aggregate only), volume, new donors and lives helped, with photos and certificates for the organisation and its organisation lead; counts feed team tallies and awards. | Host; Centre; Platform; Public (counts only) | → `archived`: after retention. A later reversal adds a correction line to the report and updates tallies (R-10) without leaving this state. | `system` | Doc: certificates for the organisation and its organisation lead (PUB-10); Notify the host's organisation leads [personal, T]; team tallies (GRW-02) and event badges (12.1) final; volunteer-hours certificates (DRV-08) |
| Cancelled / `cancelled` | Stopped before it achieved its purpose, with a coded reason: by the centre (team, vehicle, weather, safety, low registration), by the host, or by the platform for an invalid or abusive campaign. | Host; Centre; Platform; registrants; the public page shows "cancelled" with alternatives | → the previous state: restored by the centre within the re-open window when cancelled in error and the dates are still ahead; appointments and intents the cancellation ended are not restored (R-6), and registrants are invited to book again. Otherwise terminal. | `centre_coordinator`, `centre_admin`, `donor` (own campaign or joint donation), `platform_moderator`, `platform_admin` | Centre types: appointments carrying the code → `appointment.cancelled_by_centre` and intents → `walk_in_intent.cancelled`, with alternatives (SCH-04) [personal, T]; donor-created types: only the code is dropped and the donors' own appointments and intents stay; volunteer shifts cancelled with notice; Feed: page and channel post edited |
| Archived / `archived` | Retention end state: rosters and registration lists anonymised; the report, aggregates and certificates remain (PRV-04). | Centre; Platform; Host (report only) | None (terminal). | `system` | Anonymisation |

**Flags on an event.** `on_hold`: content held by SAF-05 until a platform moderator clears it (13.1). `private`: link-only visibility. `attached_campaign`: linked to one national campaign entry (CNT-03).

#### 11.2.2 Invariants

1. One code per appointment, intent, pledge or event registration (SHD-07). A donation counts for an event only when it is `donation.verified` and carries the code from its appointment, intent or pledge, or staff attributed it within the attribution window; a donation counts for one event at most.
2. A campaign pledge (GRW-04) is a counter entry, not a `pledge` (a `pledge` always belongs to a request): it counts as pledged until it becomes an appointment or intent carrying the code, and it lapses at `finished`.
3. Registrations for events without collection (awareness, typing) are attendance-list entries with reminders, not appointments, and never create reliability events.
4. Hosts and coordinators see per person only registered and arrived; donated, deferred and volume appear only as aggregates with cell-size suppression (R-12, GMA-03, ANA-03), and rosters only under the DRV-04 undertaking (PRA-03).
5. Incentive rule: any gift goes to every attendee, donors and volunteers alike, and needs centre approval before publication (DRV-02, SHD-07).
6. Changes after publication never drop bookings silently: they go through SCH-04 with notices (section 6.3, invariant 5).
7. Private events are never listed, posted or indexed; anyone with the link or code can register.
8. Only centre types create capacity at a venue; virtual campaigns and joint donations send donors to ordinary venues.
9. Joint donations keep separate appointments that cancel independently; the team badge is granted only when every participant's donation is verified (GRW-05).
10. Attaching an event to a national campaign entry (CNT-03) never changes its state; badge windows read the attachment (GAM-09, GMA-06).

#### 11.2.3 Timers

| Timer | Default | Effect |
|---|---|---|
| Draft purge (`event.draft_retention_days`) | 60 days after the last edit (proposed) | Draft deleted |
| Start | start time of the first session, or 00:00 of the campaign start date | `published → in_progress` |
| End | end time of the last session, or 23:59 of the campaign end date | `in_progress → finished` |
| Attribution window (`event.attribution_window_days`) | 14 days after the donation (SHD-07) | Staff attribution closes |
| Report | when the attribution window after the last session has ended and all close-outs are complete | `finished → reported` |
| Joint-donation pairing (`event.joint_confirm_hours`) | 48 hours for the paired friend to confirm (proposed; GRW-05) | The pairing dissolves; the author's booking stays |
| Virtual campaign length (`event.campaign_max_days`) | 90 days (proposed) | Longer windows refused |
| Re-open window (`event.reopen_window_hours`) | 72 hours (proposed) | A cancellation in error can no longer be undone |
| Archive (`event.archive_after_days`) | 1 year after `reported` (proposed; PRV-04) | → `archived` |

## 12. Recognition

Every recognition machine reads the verified donation ledger (SHD-05) through the counting rules of section 7.5 and 01 §12.4: only `donation.verified` records count, self-reported donations only once verified (GAM-01), paid donations never count toward tiers, leaderboards or Faxriy progress (OD-03), autologous donations never count, and replacement donations count as free donations (OD-02 default). Whether a donor qualifies is always derived (R-10) and recomputed at once whenever an input changes, including verification, reversal and merge; only the steps after qualifying are actions (claiming a badge, delivering an award, nominating for the title, finalising a period). Recognition never rewards donating more often than the intervals allow, never shows medical facts beyond the donor's visibility settings (DPR-08), and no tier, badge or list name uses the legal words "regular" (doimiy) or "honorary" (faxriy), which belong to the statuses of 12.3 and 12.4 (01 §12.3). Suspended, banned and deceased accounts keep their records, but nothing of theirs is public (section 10.1, section 15).

### 12.1 Badge award (`badge_award`, GAM-03 with GMA-01)

A badge award is one donor's relation to one badge definition (GMA-01), or to one level or yearly edition of it (for example "Donor path 10" or "Active donor 2027"). Definitions set the criteria, the progress type (pieces or percent), an optional window and claim deadline, images and names in four languages; the families are donor path, first donation, active donor of the year, streaks, anniversaries, loyalty to one centre, seasonal, request responder, plasma-retest returner, segment, behaviour, team, volunteer and referral (GAM-03). The inventory's "received" and "claimed" map to `earned` and `claimed` (section 2.3). Happy path: `in_progress → earned → claimed`. MVP; seasonal and campaign windows V1 (GAM-09).

#### 12.1.1 States

| State (display / machine) | Meaning | Visible to whom | Allowed transitions | Who or what triggers | Side effects |
|---|---|---|---|---|---|
| In progress / `in_progress` | The donor has progress toward the criteria, shown as a progress bar; nothing is awarded yet. The record appears at the first qualifying input; definitions without progress show as locked in the catalogue and keep no record. | Self | → `earned`: criteria met on admitted inputs. → `pending_review`: criteria met, but an anti-gaming hook fires. → `lapsed`: the definition's window ended without the criteria being met. → `cancelled`: the definition is archived (GMA-01). | `system`, `platform_admin` (archive) | Counter (progress); no messages |
| Pending review / `pending_review` | Criteria met, but anti-gaming review looks first: a suspicious jump in counts, duplicate evidence, or one certificate on two accounts (GMA-03, GMA-08, SAF-03). | Self ("being checked"); Platform | → `earned`: review clears it. → `cancelled`: review finds manipulation. | `platform_moderator` | Task in the anti-gaming review queue, with SLA |
| Earned / `earned` | Criteria met and cleared; waiting for the donor to claim it, a deliberate engagement step (GAM-03). A claim deadline runs only when the definition has one (seasonal badges). | Self (claim button on the web, in the mini app and in the bot, BOT-02); Platform | → `claimed`. → `expired`: claim deadline passed. → `revoked`: the basis no longer holds (a reversal, a merge recomputation, a later anti-gaming finding). | `system`, `donor` | Notify donor with a one-tap claim [personal, B]; listed under "badges to claim" on the home dashboard (DPR-02) |
| Claimed / `claimed` | The donor accepted the badge: it joins the collection, can be one of up to four pinned badges (DPR-08) and can be shared as a card (GRW-08, V1). | Self; Public (profile, daily badge feed, team pages and share cards, as the donor's visibility settings allow, DPR-08); Centre (staff donor record) | → `revoked`. Otherwise terminal. | `donor`, `system` | Feed: badge-feed entry when public; pin option; share card (GRW-08, V1) |
| Expired / `expired` | The claim deadline passed without a claim; kept in the donor's own history as "not claimed in time", never public. | Self | None (terminal). | `system` | None |
| Lapsed / `lapsed` | The definition's window (a seasonal or campaign window) ended before the criteria were met; no blame and no message. | Self (history) | None (terminal). | `system` | None |
| Revoked / `revoked` | Taken back because its basis no longer holds: the donation it relied on was reversed, a merge recomputation removed it, the group confirmation it needed was downgraded, or anti-gaming review found manipulation after the grant. | Self (neutral reason); Platform | → its previous state (`earned` or `claimed`): the correction that caused the revocation is itself reversed. Otherwise terminal. | `system`, `platform_moderator` | Removed from pins, profile, feeds and team pages; share links render "no longer valid" (GRW-08); Notify donor neutrally [personal, T] |
| Cancelled / `cancelled` | Stopped before it was granted: review found manipulation, or the definition was archived while the award was in progress. | Self (the badge leaves the progress list); Platform | None (terminal). | `platform_admin` (archive of the definition), `platform_moderator` (manipulation found), `system` | Progress removed; a manipulation finding feeds anti-gaming review (SAF-03) and may open a report (13.1) |

#### 12.1.2 Invariants

1. Earning reads only admitted inputs: ledger records admitted by section 7.5 and 01 §12.4, and recorded behaviour events (a kept appointment is `appointment.completed`; an answered call-up is a response recorded on a broadcast, 14.3; an attempted donation is an attendance outcome without a full donation; volunteer hours come from DRV-08). Self-reported donations count only once verified (GAM-01).
2. Streaks measure "donated when eligible", with grace for deferrals and pregnancy, and never reward donating more often than the intervals allow (GAM-03).
3. Segment badges (universal donor, Rh-negative club, rare phenotype) need the lab-confirmed group (01 M-07), and a group discrepancy that downgrades the confirmation level revokes them (DPR-01). A badge that reveals a blood group or phenotype is public only when the donor's blood-group toggle is on (DPR-08).
4. Each level and each yearly edition is a separate award; a donor holds each at most once.
5. At most four claimed badges are pinned; a revoked badge frees its pin slot.
6. Archiving a definition never removes `earned` or `claimed` awards; earned ones stay claimable until their claim deadline.
7. A badge is never money or a cash equivalent and unlocks nothing by itself; partner offers have their own gate (GRW-06).

#### 12.1.3 Timers

| Timer | Default | Effect |
|---|---|---|
| Claim deadline (per definition, GMA-01; seed `badge_award.seasonal_claim_deadline_days`) | the definition's value; none unless set (proposed seed for seasonal badges: 14 days after the window ends) | `earned → expired` |
| Claim reminders (`badge_award.claim_reminder_days`, `badge_award.deadline_reminder_days`) | 7 days after `earned`, and 3 days before a claim deadline (proposed) | Notify donor [personal, B] |
| Anti-gaming review SLA (`badge_award.review_sla_working_days`) | 3 working days (proposed) | Breach escalates to the platform admin |
| Window end | 23:59 of the definition's last window day | `in_progress → lapsed` |

### 12.2 Tier (`tier`, GAM-02 with GMA-02)

A tier is the donor's rank on a named ladder by counted donations, shown as a colour chip on profiles, leaderboards (GAM-05), team pages and requesters' pledge lists (DPR-08). Every donor profile has exactly one tier. Thresholds, weights per donation type, optional thresholds by sex and names in four languages are configuration (GMA-02); the states below are the seeded ladder taken from the GAM-02 example. Three of GAM-02's example names are replaced: "potential" becomes `prospective` (the glossary term for a donor who has not donated yet), "first" becomes `beginner` (so it is not confused with "first-time donor", glossary §2.1) and "regular" becomes `dedicated` (section 2.3), because tier names never use "regular" (doimiy) or "honorary" (faxriy) (01 §12.3). The display names "Steadfast" and "Tireless" for the steps at the seeds of 40 and 60 are proposed. MVP.

#### 12.2.1 States

| State (display / machine) | Meaning | Visible to whom | Allowed transitions | Who or what triggers | Side effects |
|---|---|---|---|---|---|
| Prospective / `prospective` | No counted donation yet (GAM-02 "potential"); the "never donated" home state (DPR-02). | Self; Public, Requester and team pages through the tier chip, as DPR-08 settings allow; Centre (staff donor record) | → `beginner` or a higher tier: counted donations reach its threshold (verified history can arrive at once, for example a claimed legacy import). | `system` | None |
| Beginner / `beginner` | Counted donations at or above `tier.beginner_min_count` (GAM-02 "first"). | As `prospective` | → the tier whose threshold the count reaches. → a lower tier when a reversal or merge lowers the count. | `system` | Moving up: Notify donor with a share card [personal, B] (GRW-08, V1); moving down: neutral notice naming the corrected record [personal, T]; chip updated on every surface |
| Responsible / `responsible` | At or above `tier.responsible_min_count`. | As `prospective` | As `beginner` | `system` | As `beginner` |
| Dedicated / `dedicated` | At or above `tier.dedicated_min_count` (GAM-02 "regular", renamed in section 2.3). | As `prospective` | As `beginner` | `system` | As `beginner` |
| Experienced / `experienced` | At or above `tier.experienced_min_count`. | As `prospective` | As `beginner` | `system` | As `beginner` |
| Veteran / `veteran` | At or above `tier.veteran_min_count`. | As `prospective` | As `beginner` | `system` | As `beginner` |
| Steadfast / `steadfast` | At or above `tier.steadfast_min_count`; display name proposed. Reaching it says nothing about the Faxriy title (12.4), which counts free whole-blood and component donations separately. | As `prospective` | As `beginner` | `system` | As `beginner` |
| Tireless / `tireless` | At or above `tier.tireless_min_count`; display name proposed; the same caution as for `steadfast`. | As `prospective` | As `beginner` | `system` | As `beginner` |
| Legendary / `legendary` | At or above `tier.legendary_min_count`; the top of the seeded ladder. | As `prospective` | → a lower tier when a reversal or merge lowers the count. | `system` | As `beginner` |

#### 12.2.2 Invariants

1. Derived (R-10): recomputed on every ledger change, including verification of self-reported donations, reversals and merges; a donor may move several tiers at once and is told only about the final one.
2. Counting: donations admitted by section 7.5 and 01 §12.4, weighted per donation type where GMA-02 sets weights (SHD-05); paid donations do not count and appear in the history with the paid chip (OD-03); under-collected donations and deferred visits never count.
3. Time never lowers a tier; only reversals and merges do.
4. A configuration change (thresholds, weights, ladder) takes effect on its effective date after simulation and never demotes a donor: a donor whom the new configuration would place lower keeps the current tier until the ledger moves them (proposed).
5. With thresholds by sex enabled, the donor's recorded sex selects the ladder; a correction of sex recomputes.
6. The tier chip is public only as the donor's visibility settings allow (DPR-08) and is never combined with the blood group unless the donor shows both.
7. A tier is neither the regular-donor status (12.3) nor Faxriy progress (12.4) and is never worded as either.

#### 12.2.3 Timers and thresholds

No timers: recomputation is immediate. Seeded thresholds in counted donations (GMA-02, from the GAM-02 example):

| Parameter | Seed |
|---|---|
| `tier.beginner_min_count` | 1 |
| `tier.responsible_min_count` | 3 |
| `tier.dedicated_min_count` | 5 |
| `tier.experienced_min_count` | 10 |
| `tier.veteran_min_count` | 20 |
| `tier.steadfast_min_count` | 40 |
| `tier.tireless_min_count` | 60 |
| `tier.legendary_min_count` | 100 |

### 12.3 Regular donor status (`regular_donor_status`, GAM-07)

The legal status of PP-348 item 4(в): a donor with at least `recognition.regular_donor.min_donations_count` counted donations in the counting window (`recognition.regular_donor.window`) is a regular donor, and the donor and close relatives receive blood free of charge during inpatient treatment (01 §12.1). Counting follows 01 §12.1 and §12.4: free allogeneic donations count; replacement donations count (OD-02 default, flagged for review); paid and under-collected donations do not (CNF-53). The status end date is the day on which fewer than the minimum would remain in the window if the donor gave no more; the countdown shows it (01 §12.1). Happy path: `not_regular → regular → expiring → regular` (renewed by a new donation). MVP; the regular-donor proof (DNR-06) is V1.

#### 12.3.1 States

| State (display / machine) | Meaning | Visible to whom | Allowed transitions | Who or what triggers | Side effects |
|---|---|---|---|---|---|
| Not regular / `not_regular` | Fewer counted donations in the window than the minimum, and never regular before (or the only regular period was removed by a correction). | Self (progress "N of M in the window" and the entitlement explainer); Centre (staff donor record, DNR-09); Platform | → `regular`: the count reaches the minimum. | `system` | Progress widget on the home dashboard (DPR-02) |
| Regular / `regular` | The count in the window meets the minimum, and the status end date lies beyond the renewal-notice period. | Self (status, end-date countdown, entitlement explainer); Centre; Platform; anyone shown a regular-donor proof can check its status on the verification page (PUB-10) | → `expiring`: the end date comes within the renewal-notice period. → `lapsed`: a reversal drops the count below the minimum. → `not_regular`: a correction shows the status never held. | `system` | On entry: Notify donor with the entitlement explainer [personal, T]; Doc: regular-donor proof issued on request by a centre (DNR-06, V1), stating its validity end date; flag `includes_replacement` when the minimum is reached only with replacement donations (OD-02) |
| Expiring / `expiring` | Still regular, but the end date is inside the renewal-notice period. | As `regular` | → `regular`: a new counted donation moves the end date beyond the period. → `lapsed`: the end date passes, or a reversal drops the count. | `system` | Renewal nudge with the next eligible date and a one-tap walk-in intent or booking [personal, B]; when no eligible date falls before the end date (waiting period or deferral, section 8.1), a single neutral note instead and no further nudges |
| Lapsed / `lapsed` | Was regular; fewer than the minimum counted donations remain in the window. No blame. | Self; Centre; Platform; the verification page shows any proof as ended (PUB-10) | → `regular`: the count reaches the minimum again. | `system` | Notify donor that the status ended and how to regain it [personal, B] |

#### 12.3.2 Invariants

1. Derived daily at 00:00 and on every ledger change (R-5, R-10); nobody sets it by hand.
2. The window and the counting rules are those of 01 §12.1 and §12.4 (rolling 12 months with the month arithmetic of R-DATE-03); if the Ministry confirms a calendar year instead (CNF-53), only the derivation changes, not the states.
3. If OD-02 is decided against counting replacement donations, every status flagged `includes_replacement` is recomputed and the donors affected are told neutrally.
4. A proof never outlives the status: its validity ends on the status end date, it shows "ended" after `lapsed` and "revoked" after a reversal that removes its basis (PUB-10).
5. Renewal nudges never invite a donation before the next eligible date (RUL-02).
6. The family explainer on request pages (REQ-04) is generic and never reveals any donor's status; the hospital honours the entitlement, and Bedonor only shows the status and issues the proof (01 §12.1).
7. "Regular" is used only for this status (01 §12.3); tiers, badges and copy never use it.

#### 12.3.3 Timers

| Timer | Default | Effect |
|---|---|---|
| Daily recomputation | 00:00 Asia/Tashkent | The window moves; `expiring` and `lapsed` are entered on time |
| Renewal notice (`regular_donor_status.renewal_notice_days`) | 60 days before the end date (proposed) | `regular → expiring` |
| Second renewal nudge (`regular_donor_status.second_nudge_days`) | 21 days before the end date, only if the donor can still donate in time (proposed) | Notify donor [personal, B] |

### 12.4 Faxriy donor progress (`faxriy_progress`, GAM-06 with RPT-03, GMA-04)

Progress toward the state title "O'zbekiston Respublikasi faxriy donori" (Law 402-II Art. 21, Resolution 202). Two separate counters of free donations, whole blood against `recognition.faxriy.whole_blood_count` and components against `recognition.faxriy.component_count`, which do not combine (`recognition.faxriy.mixed_counting`, CNF-54); a separate paid and immune-plasma counter that never counts; a projected date at the current pace; path badges at 10, 20 and 30 (12.1, 01 §12.3). Bedonor tracks progress and supports nomination; only the Minister's order awards the title, once per person (`recognition.faxriy.awarded_once`), usually presented on `recognition.faxriy.award_day` (01 §12.2). The states follow 01 §12.2. Happy path: `in_progress → application_ready → nominated → consolidated → awarded`. MVP for counting and for recording an award from its certificate; V1 for nomination and national consolidation.

#### 12.4.1 States

| State (display / machine) | Meaning | Visible to whom | Allowed transitions | Who or what triggers | Side effects |
|---|---|---|---|---|---|
| In progress / `in_progress` | Both counters are below their thresholds. | Self (counters, projection, rights explainer, DPR-06); Centre (staff donor record, DNR-09); Platform | → `application_ready`: either counter reaches its threshold on verified free donations. → `awarded`: the donor's award certificate is verified (an award made before the platform or outside it; GAM-06). | `system`; staff verifying a certificate (`centre_registrar` through DNR-08, `platform_moderator` through GMA-08) | Counter; path badges (12.1) |
| Application-ready / `application_ready` | A counter met its threshold on verified free donations at the identity level ACC-03 requires for honorary counting (section 8.4); the centre can verify the history and nominate (RPT-03). Flags: `nomination_declined` (the donor declined or did not answer a consent request), `not_in_order` (a previous order did not include the donor). | Self; Centre (the nomination list of each centre where the donor gave counted donations, RPT-03); Platform | → `nominated`: the head of a centre nominates after verifying the history (V1). → `awarded`: the award certificate is verified (the MVP path). → `in_progress`: a reversal drops the counter below its threshold. | `centre_admin`, `system` | Notify donor that the threshold is reached and what happens next [personal, T]; Task on the centre's nomination list (RPT-03, V1) |
| Nominated / `nominated` | A centre verified the donor's history and nominated them (RPT-03); the donor is asked to consent to nomination and publication (GMA-04). | Self (consent request); Centre (the nominating centre); Platform | → `consolidated`: the donor consented and national consolidation accepted the nomination (de-duplicated across centres, pre-platform history verified; GMA-04). → `application_ready`: the donor declines or does not answer in time (flag `nomination_declined`), or national review returns the nomination to the centre. → `in_progress`: a reversal drops the counter below its threshold. | `donor`, `platform_admin`, `system` | Notify donor with the consent request [personal, T] and one reminder [personal, T] |
| Consolidated / `consolidated` | On the national list sent to the Ministry in minimised form, with Resolution 202 as the legal basis (GMA-04); waiting for the Minister's order. | Self; Centre; Platform | → `awarded`: the order names the donor and its reference is recorded. → `application_ready`: the order does not name the donor (flag `not_in_order`; a later cycle may nominate again). → `in_progress`: a reversal drops the counter below its threshold before the order, and GMA-04 sends a correction. | `platform_admin`, `system` | Notice to the donor of the transfer to the Ministry within 3 days (ZRU-547 Art. 31; GMA-04) [personal, T]; ceremony list for the award day (RPT-03) |
| Awarded / `awarded` | The title was awarded, recorded with the order reference (GMA-04) or verified from the award certificate (GAM-06). Awarded once; the counters keep counting for other recognition. | Self (the rights after the award, DPR-06); Centre; Platform; Public only in honour lists with the donor's publication consent (CTR-04, PUB-09) | None (terminal). Bedonor never revokes the title; a wrong order reference is corrected by an audited edit. | `platform_admin`, staff verifying a certificate | Notify donor [personal, T]; Faxriy recognition shown on the profile only with consent and never with the official badge design (01 §12.2) |

#### 12.4.2 Invariants

1. Counting follows 01 §12.2 and §12.4: free donations only; whole blood and components in separate counters; cell apheresis counts as components (CNF-54); paid and immune-plasma donations are shown apart and never count; verified historical donations count when free (CNF-54 for donations abroad and before 2014).
2. Up to `application_ready` the state is derived (R-10); `nominated`, `consolidated` and `awarded` are audited actions.
3. Nothing about the donor leaves the platform for the Ministry without the donor's consent to nomination and publication (GMA-04, PRV-01).
4. One nomination per donor per award cycle across all centres (GMA-04 de-duplication).
5. Bedonor never says the title has been awarded before the order or the certificate is recorded, and shows the reward only as the rule of 01 §12.2, computed from `recognition.faxriy.reward_brv_multiple` and `constant.brv_uzs` (R-BEN-02).
6. The title is recorded once (`recognition.faxriy.awarded_once`); after `awarded` no new application-ready prompt is shown.
7. The death cascade (section 15) removes every public trace; what happens to a pending nomination is decided under GMA-04 with the Ministry.

#### 12.4.3 Timers

| Timer | Default | Effect |
|---|---|---|
| Projection | recomputed on every counted donation | Projected date at the current pace |
| Nomination cut-off (`faxriy_progress.nomination_cutoff`) | 1 April for the order presented on the award day (proposed; Ministry to confirm through GMA-04) | Later nominations wait for the next cycle |
| Consent answer (`faxriy_progress.consent_answer_days`, `faxriy_progress.consent_reminder_days`) | 30 days, with a reminder at 14 days (proposed) | `nominated → application_ready` with `nomination_declined` |
| Transfer notice | within 3 days of the export (ZRU-547 Art. 31) | Notice to the donor |
| Award day | `recognition.faxriy.award_day` (14 June, 01 §12.2) | Ceremony lists (RPT-03) |

### 12.5 Milestone award delivery (`milestone_award`, GAM-04)

A milestone award is the item a donor earns at a count threshold of the award ladder (certificate PDF, pin, tiered card or medal; GAM-04, configured with GMA-02) and its delivery. A milestone is not a tier: tiers are ranks, milestones are awards (glossary §2.9). Every award gets an in-app record and a certificate with a verification code at once; physical items follow the delivery states below. If the Ministry confirms that the PP-348 state certificates of I, II and III degree are in force (CNF-55), they are delivered as milestone items through the centre. Happy path: `earned → to_collect → delivered`, or through `mailed` or `ceremony_listed`. V1.

#### 12.5.1 States

| State (display / machine) | Meaning | Visible to whom | Allowed transitions | Who or what triggers | Side effects |
|---|---|---|---|---|---|
| Earned / `earned` | The count threshold was reached on counted donations; the digital certificate is issued; the physical item waits for a delivery method: collection at a centre, mail, or a ceremony when the item type is ceremony-only. | Self; Centre (milestone list of the donor's preferred centre, RPT-03); Platform | → `to_collect`, `mailed` or `ceremony_listed`: the donor chooses a method, or the item type sets it. → `queued`: the souvenir rule allows no further physical item in the current period. → `opted_out`: the donor declines physical gifts. → `revoked`: the basis no longer holds. | `system`, `donor`, `centre_coordinator` | Doc: award certificate with a verification code (PUB-10); Notify donor with the delivery choice [personal, T]; share card (GRW-08) |
| Queued / `queued` | The donor already received a physical item in the current souvenir period; this one waits for the next period (GAM-04). | Self; Centre; Platform | → `earned`: the next period starts and the delivery choice is offered again. → `opted_out`. → `revoked`. | `system`, `donor` | Notify donor when the item is released [personal, T] |
| To collect / `to_collect` | The item is ready at the chosen centre; the donor collects it at a visit or a short stop at the desk. | Self; Centre (shown at check-in and on the RPT-03 list); Platform | → `delivered`: staff mark it collected. → `mailed`: the donor switches to mail where the item allows it. → `expired`: not collected within the collect window. → `revoked`. | `centre_registrar`, `centre_coordinator`, `donor`, `system` | Notify donor [personal, T]; the desk sees "award to hand over" at check-in (DNR-01) |
| Mailed / `mailed` | Posted to the address the donor gave for this purpose. | Self; Centre; Platform | → `delivered`: the donor confirms receipt, or no "not received" report arrives within the mail window. → `to_collect`: returned undeliverable or reported not received (re-issued at a centre). | `centre_coordinator`, `platform_admin`, `donor`, `system` | Notify donor with the expected delivery time [personal, T] |
| Ceremony listed / `ceremony_listed` | On a ceremony list for presentation (for example on the award day, RPT-03). | Self (invitation); Centre; Platform; Public only in honour lists with consent | → `delivered`: presented, and staff mark it. → `to_collect`: the donor did not attend. | `centre_coordinator`, `centre_admin`, `system` | Invitation with date and place [personal, T] |
| Delivered / `delivered` | The item reached the donor. | Self; Centre; Platform | → `revoked`: a reversal removes the basis (the certificate is revoked; physical items are never recalled). Otherwise terminal. | staff (`centre_registrar`, `centre_coordinator`), `donor`, `system` | Starts the souvenir period; the mailing address is deleted (PRV-04) |
| Opted out / `opted_out` | The donor declined physical gifts for this item or for all items (GAM-04); the in-app record and the certificate stay. | Self; Centre; Platform | None (terminal for this award). | `donor` | None |
| Expired / `expired` | Not collected within the collect window; the item returns to stock while the record and the certificate stay. | Self; Centre; Platform | None (terminal). | `system` | None (a reminder went 14 days earlier) |
| Revoked / `revoked` | The basis no longer holds: a reversal, a merge recomputation or an anti-gaming finding. | Self; Centre; Platform | → its previous state: the correction is itself reversed. Otherwise terminal. | `system`, `platform_admin` | Doc: certificate revoked (PUB-10); Notify donor neutrally [personal, T]; an undelivered item returns to stock |

#### 12.5.2 Invariants

1. One award per donor per milestone. When several milestones are reached at once (verified history arriving together), each is recorded and the highest physical item goes first under the souvenir rule.
2. Earning is derived (R-10) from donations admitted by section 7.5; the delivery steps are staff or donor actions.
3. Items are never cash or a cash equivalent (R-BEN-01, GRW-06).
4. Mailing addresses are collected only for delivery and deleted afterwards.
5. While an account is suspended, banned or deceased, nothing is posted or presented; certificates stay obtainable by the family of a deceased donor (USR-09, section 15).
6. Ceremony lists are published only with each donor's consent and under the leaderboard privacy rules (GMA-03).

#### 12.5.3 Timers

| Timer | Default | Effect |
|---|---|---|
| Souvenir period (`milestone_award.souvenir_period`) | calendar year (GAM-04 once-per-year rule) | `queued → earned` at 00:00 on 1 January |
| Collect window (`milestone_award.collect_window_days`, `milestone_award.collect_reminder_days`) | 180 days, with a reminder 14 days before the end (proposed) | `to_collect → expired` |
| Mail window (`milestone_award.mail_window_days`) | 8 weeks (proposed; mailed items take 4 to 8 weeks in the research) | `mailed → delivered` |
| Ceremony lists | prepared for the award day (`recognition.faxriy.award_day`) and other ceremony dates set in RPT-03 | Entries move to `ceremony_listed` |

### 12.6 Leaderboard period (`leaderboard_period`, GAM-05 with GMA-03, GMA-07)

A leaderboard period, or season, is a bounded competition window with its own final standings: the calendar-year top list (GAM-05), referral contest periods (GMA-07, V1), league seasons (GRW-03, V2) and campaign challenges that rank participants (GMA-06, V1). Scopes (centre, city, district, mahalla, region, country, organisation) and filters (blood group, component, sex, age) are views of a period, not separate periods. The rolling 12-month and all-time lists have no end and no period object: they always show the current derived standings under the same privacy rules. Happy path: `scheduled → active → finalising → completed → archived`. MVP for the calendar-year list.

#### 12.6.1 States

| State (display / machine) | Meaning | Visible to whom | Allowed transitions | Who or what triggers | Side effects |
|---|---|---|---|---|---|
| Scheduled / `scheduled` | Configured with start and end dates, scopes, counting rule, tie rule and any prizes or awards (GMA-03, GMA-07). | Platform; Public when announced | → `active`: the start date. → `cancelled`. | `platform_admin`, `system` | Feed: announcement where configured |
| Active / `active` | Standings accumulate and are recomputed from admitted inputs: verified free donations, or referrals counted after the invitee's second confirmed donation (GRW-01); "your place" is shown even outside the top (GAM-05). | Public (each scope that meets its minimum-participant threshold, never indexed; GMA-03); Self ("your place"); members and organisation leads of an organisation for its scope (ACC-09); Centre (centre scope); Platform | → `finalising`: the end date passes. → `cancelled`: stopped for a coded reason (misconfiguration, league dissolved, abuse). | `system`, `platform_admin` | Counter; start message to the participants of opt-in contests [personal, B] |
| Finalising / `finalising` | The window has ended; standings are provisional while late inputs dated inside the window still arrive (verification of self-reported donations, staff crediting, retroactive claims) and anti-gaming review checks suspicious jumps (GMA-03). | As `active`, labelled provisional | → `completed`: the finalising period ends with no open review, confirmed by the platform admin, or by the system when no review was opened. | `system`, `platform_admin` | Task: anti-gaming review of the leading positions |
| Completed / `completed` | Final standings frozen and published; winners and honour-list entries fixed; awards issued (badges, 12.1; league awards, GRW-03). | Public (final lists under the same privacy rules); Self; Centre; organisation scopes as for `active`; Platform | → `finalising`: re-opened within the correction window after an anti-gaming finding or a reversal that changes award positions. → `archived`: after retention. | `platform_admin`, `system` | Feed: final lists and share cards; Notify winners [personal, B]; badges earned where a definition rewards a placing |
| Cancelled / `cancelled` | Stopped before or during the window for a coded reason; no final standings and no awards. | Platform; Public notice when the period was announced | None (terminal). | `platform_admin` | Notify the participants of opt-in contests [personal, B] |
| Archived / `archived` | Retention end state: personal rows removed or anonymised; aggregate counts kept (PRV-04). | Platform | None (terminal). | `system` | Anonymisation |

#### 12.6.2 Invariants

1. Only donors with the leaderboard opt-in appear (PRV-01); the default display is alias, tier and count, and real name, photo and blood group each need their own toggle (DPR-08).
2. Hide-on-request is executed within 24 hours in every state, including `completed` and archived lists (GAM-05, GMA-03).
3. A scope is shown only when it meets its minimum-participant threshold, and every public breakdown applies cell-size suppression (GMA-03, PUB-09).
4. Only verified free donations count; paid donations never appear (OD-03); self-reported donations count only once verified.
5. Suspended, banned and deceased accounts leave every list at once (USR-04, USR-09); a suspended donor's rows return when the sanction ends, but periods completed in the meantime are not re-opened for them.
6. The counting, tie and "your place" rules of a period are fixed when it becomes `active`; a change needs a new period.
7. Lists are never indexed by search engines and never exported with personal data.

#### 12.6.3 Timers

| Timer | Default | Effect |
|---|---|---|
| Start and end | 00:00 of the start date and 23:59 of the end date (calendar-year list: 1 January to 31 December) | `scheduled → active`, then `active → finalising` |
| Finalising period (`leaderboard_period.finalising_days`) | 21 days: the 14-day crediting and retroactive-claim window plus 7 days of review (proposed) | → `completed` |
| Correction window (`leaderboard_period.correction_window_days`) | 30 days after `completed` (proposed) | Re-opening no longer possible |
| Hide-on-request | 24 hours (GAM-05) | Row hidden |
| Archive (`leaderboard_period.archive_after_days`) | 2 years after `completed` (proposed; PRV-04) | → `archived` |

## 13. Trust and moderation

The trust chain runs from detection or a report (SAF-01, SAF-02, SAF-03, SAF-05) through triage in the global moderation queue (TRS-01) to action (edit, hide, remove, warn, or a sanction applied through USR-04) and, if contested, one appeal route (SAF-04). Section 13.1 is the queue item, 13.2 the sanction and 13.3 the appeal against a decision. Centre moderation of blood requests is section 3, not this section; personal block lists (SAF-02) take effect at once between two accounts and are not reports; medical decisions are never moderated or appealed here (R-11). MVP; the reliability ladder (SAF-04) and fraud investigation (TRS-03) are V1.

### 13.1 Moderation report (`report`, SAF-02 with TRS-01)

A report is one item in the global moderation queue about one subject: a request, an account or donor profile, profile text or a photo, an organisation, a team name, an event or campaign page, a relayed message, or a Telegram channel or bot that may be impersonating Bedonor. Sources: a user report with a reason code (CFG-07) and evidence (SAF-02); an auto-hold (SAF-05); a pattern detector (SAF-01: one phone on many requests, cloned stories, repeated "unknown relation" replacement donors); a capped resubmission of a rejected request (section 3); an access-anomaly alert (PRA-06, V1); or a referral by staff. Reports about a subject that already has an open item attach to it and raise its count. Happy path: `pending_review → in_review → actioned`, or `dismissed`. MVP.

#### 13.1.1 States

| State (display / machine) | Meaning | Visible to whom | Allowed transitions | Who or what triggers | Side effects |
|---|---|---|---|---|---|
| Pending review / `pending_review` | In the queue, waiting for a moderator: urgent priority for scams, safety, impersonation, harassment and photos of minors, standard priority for the rest. Auto-held content stays hidden while it waits (SAF-05); a reported subject stays visible unless a moderator hides it at once (interim hide). | Self (the reporter sees "received"); Centre (read-only, for reports about a request or event of that centre); Platform (platform moderators) | → `in_review`: a moderator takes the item. → `cancelled`: the reporter withdraws a user report before review. → `dismissed`: closed as a duplicate of an item already decided. | reporter (a signed-in user; a guest only where SAF-02 allows reporting from public pages, rate-limited by SAF-03), `system`, `platform_moderator` | Notify reporter "received" [personal, T] for user reports; SLA starts |
| In review / `in_review` | A moderator is working the item; reviewer notes accumulate (TRS-01). | As `pending_review` | → `actioned`. → `dismissed`. → `escalated`: handed to a specialist owner. → `pending_review`: released back to the queue. | `platform_moderator`, `compliance_officer` (access anomalies) | Interim actions allowed: hide the subject, or hold a request (`on_hold`, section 3) |
| Escalated / `escalated` | Waiting for a specialist owner: a fraud case (TRS-03, V1), the compliance officer (an incident under PRA-05 or an access anomaly under PRA-06), legal (an impersonation takedown), or the responsible centre for request facts. | Platform; Centre (when the centre is asked) | → `actioned` or `dismissed`, with the owner's outcome. | `platform_moderator`, `compliance_officer` | Task for the owner, with SLA |
| Actioned / `actioned` | Upheld, with one or more recorded actions and reasons: content edited or hidden, a request removed (`request.cancelled`, reason `invalid_or_fraud`), an auto-hold confirmed, a warning, a sanction (13.2), a phone or device blocklisted (TRS-03), or a takedown asked of Telegram for a look-alike channel. | Self (the reporter: a generic outcome where appropriate; the reported person: only the actions taken against them, with reason and appeal route, never the reporter's identity); Centre (for its requests and events); Platform | → `dismissed`: an appeal against the action is upheld (13.3) and the action reversed. → `archived`: after retention. | `platform_moderator`, `system` (appeal outcome) | Notify reporter of a generic outcome [personal, T]; Notify the reported person of each action with reason and appeal route [personal, T]; Feed: hidden or removed content leaves public surfaces and channel posts (NTF-06); scam findings add safety warnings for the users affected (SAF-01) |
| Dismissed / `dismissed` | Not upheld: no breach found, not enough evidence, or a duplicate. For an auto-hold, the hold is cleared and the content is published (or the request may be approved). | Self (the reporter: a generic outcome where appropriate); Centre; Platform | → `in_review`: re-opened when new evidence arrives within the re-open window. → `archived`: after retention. | `platform_moderator`, `system` | Notify reporter [personal, T] where appropriate; repeated unfounded reports from one account feed SAF-03 abuse signals |
| Cancelled / `cancelled` | The reporter took a user report back before review. Auto-holds and detector items cannot be cancelled this way. | Self; Platform | None (terminal); a moderator may open a new item if the content still looks harmful. | reporter | None |
| Archived / `archived` | Retention end state: the reporter's identity and the evidence removed or anonymised; outcome codes kept for KPIs; items under legal hold or in a fraud case file are kept (PRV-04). | Platform | None (terminal). | `system` | Anonymisation |

#### 13.1.2 Invariants

1. The reported person never learns who reported (SAF-02), and the reporter never learns the details of a sanction.
2. One open item per subject; new reports attach to it, and moderators see the count and the reasons.
3. Auto-held content is never public while its item is open (SAF-05; flag `on_hold` in section 3).
4. Nobody reviews an item in which they are the subject, the reporter or the author of the content or decision in question.
5. Every action carries a reason code (R-3) and an appeal route (13.3). The TRS-01 KPIs come from these records: reports per 1,000 requests, scam reports, time to action, appeal reversal rate.
6. Request facts (hospital, patient need) are decided by the responsible centre (section 3); the queue decides on content, safety and abuse.
7. Personal blocks (SAF-02) are immediate, need no item, and stop contact and matching between the two accounts only.

#### 13.1.3 Timers

| Timer | Default | Effect |
|---|---|---|
| Review SLA (`report.review_sla_hours`) | urgent 4 hours at any time; standard 2 working days (proposed) | Breach escalates to the platform admin |
| Escalation follow-up (`report.escalation_followup_working_days`) | 10 working days (proposed) | Reminder Task to the owner |
| Re-open window (`report.reopen_window_days`) | 30 days after `dismissed` (proposed) | Later evidence opens a new item |
| Archive (`report.archive_after_days`) | 1 year after the end state, unless on legal hold (proposed; PRV-04) | → `archived` |

### 13.2 Sanction (`sanction`, SAF-04, applied by USR-04 and TRS-01)

A sanction is one restriction on one account. SAF-04 defines the single model and the ladder; TRS-01 and USR-04 apply it, and nothing else defines sanctions. Types: `warning` (recorded, restricts nothing), `cooling_off` (named actions such as pledging or posting requests blocked for a period; account flag `restricted`), `suspension` (`account.suspended`) and `ban` (`account.banned`, permanent). Ladder inputs (V1) are reliability events (`pledge.no_show`, late `pledge.withdrawn`, `appointment.no_show`, late `appointment.cancelled_by_donor` and the `stale` flag on requests; sections 3, 4 and 6) and moderation findings (13.1); centre-side cancellations, medical deferrals and pregnancy are exempt (section 4.2, invariant 8; section 6.3, invariant 8). Happy path of a reliability case: a warning, `active → expired`. MVP for sanctions applied by staff (USR-04); V1 for the ladder and reliability scoring.

#### 13.2.1 States

| State (display / machine) | Meaning | Visible to whom | Allowed transitions | Who or what triggers | Side effects |
|---|---|---|---|---|---|
| Pending review / `pending_review` | Proposed but not in force: the ladder proposed a suspension (a suspension comes only after review, SAF-04), or a moderator proposed a suspension or ban that needs a second reviewer. | Platform. The person sees nothing until a decision. | → `active`: a platform moderator other than the proposer confirms. → `cancelled`: rejected; the inputs stay on record. | `system`, `platform_moderator` | Task in the TRS-01 queue, with SLA |
| Active / `active` | In force from its start to its end date (a ban has none). A warning restricts nothing but counts on the ladder for its memory period. | Self (type, reason text unless internal-only, start and end, what is blocked, appeal route, and their own reliability standing, SAF-04); Centre (only the account state for suspensions and bans, 10.1); Platform | → `expired`: the end date is reached. → `lifted`: ended early by a person, including when a stronger sanction replaces it (reason `superseded`). → `overturned`: an appeal is upheld (13.3), or its basis is corrected (for example a no-show that becomes `pledge.credited` through a retroactive claim). | `system` (warnings and cooling-off from the ladder, V1), `platform_moderator` (USR-04, TRS-01) | Notify the person with type, reason, duration, effects and appeal route [personal, T]; account state and flags recomputed (10.1); suspensions and bans trigger the cascade of section 15 and hide leaderboard rows and the public profile (USR-04) |
| Expired / `expired` | Ended by time; stays in the history; a warning stops counting on the ladder at the end of its memory period. | Self; Platform | None (terminal). | `system` | Notify the person that the restriction ended [personal, T] (not for warnings); account state recomputed; hidden rows return (12.6) |
| Lifted / `lifted` | Ended early by a person (for example a hardship circumstance shown later, or replacement by a stronger sanction); stays in the history and on the ladder. | Self; Platform | None (terminal). | `platform_moderator` | As for `expired` |
| Overturned / `overturned` | Found unjustified on appeal, or its basis was corrected; removed from the ladder count and from everything but the platform's audit. | Self; Platform | None (terminal). | `platform_moderator` (appeal), `system` (basis corrected) | Notify the person [personal, T]; account state recomputed; objects the cascade ended stay ended (R-6), and the person is told how to start again |
| Cancelled / `cancelled` | A proposal rejected on review; never in force. | Platform | None (terminal). | `platform_moderator` | None |

#### 13.2.2 Invariants

1. One model: every restriction on an account is a sanction in this machine; the account states `suspended` and `banned` and the flag `restricted` are derived from it (10.1).
2. Graduated by default: warning, then cooling-off, then suspension after review (SAF-04). A ban, or a suspension outside the ladder (fraud, scams, impersonation, harassment, ban evasion), always needs a second reviewer.
3. Exemptions: centre-side cancellations, medical deferrals, pregnancy and anything `released` never feed the ladder, and lapsed walk-in intents never do (sections 4.2 and 6.3).
4. Every sanction has a reason code (CFG-07), a scope of blocked actions, a start and, except a ban, an end; the person always sees what is blocked and until when.
5. A sanction restricts platform features, never donation at a centre (10.1, invariant 4).
6. Sanctions are personal: they never appear on public profiles, requests or leaderboards, and requesters and hosts never see them.
7. The reliability standing shown to the person (SAF-04) uses the same events and windows as the ladder.

#### 13.2.3 Timers

| Timer | Default | Effect |
|---|---|---|
| Proposal review SLA (`sanction.review_sla_working_days`) | 2 working days (proposed) | Breach escalates to the platform admin |
| Ladder window (`sanction.ladder_window_days`) | rolling 180 days (proposed; SAF-04 sets the thresholds) | Older reliability events stop counting |
| Warning memory (`sanction.warning_memory_days`) | 180 days (proposed) | Warning → `expired` |
| Cooling-off (`sanction.cooling_off_days`) | 14 days (proposed) | → `expired` |
| Suspension (`sanction.suspension_days`) | 30 days by default, set per reason code (proposed) | → `expired` |

### 13.3 Appeal against a decision (`appeal`, SAF-04 with MOD-01 and TRS-02)

An appeal asks for one decision against the appellant to be reviewed by someone who did not take it. Appealable decisions: a request rejection (MOD-01) or the removal of a request as invalid; a content action taken on a report (13.1); a sanction (13.2); and a recognition exclusion after anti-gaming review, or a leaderboard exclusion (GMA-03, GMA-08). Not appealable here: medical decisions (deferrals, screening and laboratory outcomes), which stay with the issuing centre (R-11), and complaints about a service, which use the complaint route (USR-07, V1). An appeal is never a shortage appeal to donors (14.3; section 1.2). Reviewers: for request decisions, the regional coordinator for centres in their viloyat (V1, CTR-04), otherwise a platform moderator under TRS-02; for content actions and sanctions, a platform moderator other than the one who decided; for recognition exclusions, a platform moderator other than the reviewer who excluded (00-glossary-and-roles.md §4.6, M45 and M53). Happy path: `pending_review → in_review → upheld` or `dismissed`. MVP.

#### 13.3.1 States

| State (display / machine) | Meaning | Visible to whom | Allowed transitions | Who or what triggers | Side effects |
|---|---|---|---|---|---|
| Pending review / `pending_review` | Lodged within the appeal window with the appellant's statement and any evidence; acknowledged at once; waiting for a reviewer. The original decision stays in force. | Self (appellant); Centre (the deciding centre, for request appeals); Region (V1, for appeals the regional coordinator decides); Platform | → `in_review`: a reviewer takes it. → `cancelled`: the appellant withdraws, or the subject ended through the appellant's own action (for example the requester closed or resubmitted the request). | appellant (`requester`, `donor` or another account holder), `system` | Notify appellant "received", with the expected decision time [personal, T] |
| In review / `in_review` | Assigned to an eligible reviewer. | As `pending_review` | → `upheld`. → `dismissed`. → `needs_info`: the reviewer asks the appellant or the deciding centre for information. | `regional_coordinator`, `platform_moderator` | The deciding centre sees the appeal and may add a note |
| Needs info / `needs_info` | The reviewer asked for information; the decision clock pauses. | As `pending_review` | → `in_review`: answered. → `expired`: not answered within the timeout. | appellant, deciding centre, `system` | Notify the person asked [personal, T]; one reminder at half the timeout [personal, T] |
| Upheld / `upheld` | The decision is overturned or changed: a rejected request becomes `request.active` (approval on the centre's behalf, TRS-02; section 3), a request removed as invalid is restored within its re-open window (section 3) or, after it, the requester is helped to post it again, removed content is restored and its report becomes `dismissed`, a sanction becomes `overturned` or is replaced by a lighter one, a recognition exclusion is reversed. | Self; Centre; Region; Platform | None (terminal). | the reviewer | Notify appellant [personal, T] and the deciding centre or moderator [personal, T]; counted in the appeal reversal rate (TRS-01) |
| Dismissed / `dismissed` | The decision stands; the reasoned answer is final on the platform. | Self; Centre; Region; Platform | None (terminal). | the reviewer | Notify appellant with the reasons and the complaint route (USR-07) [personal, T] |
| Cancelled / `cancelled` | Stopped before a decision: withdrawn by the appellant, or moot because the appellant ended the subject. | Self; Centre; Platform | None (terminal). | appellant, `system` | None |
| Expired / `expired` | The information asked for did not arrive in time; the decision stands. | Self; Centre; Platform | None (terminal). | `system` | Notify appellant [personal, T] |
| Archived / `archived` | Retention end state: statement and evidence removed or anonymised; outcome codes kept (PRV-04). | Platform | None (terminal). | `system` | Anonymisation |

#### 13.3.2 Invariants

1. One appeal per decision; the reviewer never took the decision (four-eyes) and, for request decisions, never works for the deciding centre.
2. The decision stays in force during the appeal; an upheld appeal reverses it with a new audited transition (R-2), never by deleting history.
3. For a rejected request, resubmission (section 3) and appeal are alternatives: resubmitting while an appeal is open cancels the appeal.
4. Statements and evidence are seen only by the reviewer, the deciding centre (for request appeals) and the platform; R-12 applies to anything medical in them.
5. An upheld appeal against a sanction removes it from the ladder (13.2); against a content action, it turns the report to `dismissed` (13.1).
6. The statutory terms for complaints and appeals that apply to the operator are open decision OD-12; the defaults below are its seed of NHSBT-style values.

#### 13.3.3 Timers

| Timer | Default | Effect |
|---|---|---|
| Lodging window, request decisions (`appeal.request_window_days`) | 7 days after the rejection or removal (aligned with the resubmission window, section 3.5) | Later appeals refused |
| Lodging window, other decisions (`appeal.window_days`) | 30 days after the decision notice (proposed) | Later appeals refused |
| Decision, request decisions (`appeal.request_decision_hours`) | urgent requests 2 hours at any time; standard requests 2 working days (proposed) | Breach escalates to the platform admin (TRS-02) |
| Acknowledgement and decision, other decisions (`appeal.decision_working_days`) | acknowledgement at once (within 3 working days at the latest); decision within 18 working days (OD-12 default, NHSBT values) | Breach escalates to the platform admin |
| Needs-info timeout (`appeal.needs_info_timeout_hours`) | 168 hours (7 days); 6 hours for urgent requests (proposed) | → `expired` |
| Archive (`appeal.archive_after_days`) | 1 year after the end state (proposed; PRV-04) | → `archived` |

## 14. Stock, shortage and broadcast

Supply signals move from a passive indicator to an active ask. The need level (14.1) is the per-group traffic light every visitor sees; a shortage declaration (14.2) is a decision by a centre, a region or the platform that the need is acute; a broadcast (14.3) is any message sent to a segment of donors, including shortage appeals and request alerts. A need level never messages donors by itself: only broadcasts do, under the contact budget (SHD-08).

### 14.1 Need level (`need_level`, STK-02)

One need level per site and blood group (ABO and RhD), derived from the available-stock bucket of STK-01 by bands in days of supply that the centre configures, or set by staff in the portal or with one tap in the staff bot (ONB-06), and always shown with its last-updated time. Raw counts never leave the centre. A level is published only for facilities whose capability policy allows a public need indicator (CTR-05); private plasma centres have none unless licensed for recruitment (OD-04). The traffic-light words of the inventory and DonorSearch map to `critical`, `needed`, `sufficient` and `unknown` (section 2.3). MVP.

#### 14.1.1 States

| State (display / machine) | Meaning | Visible to whom | Allowed transitions | Who or what triggers | Side effects |
|---|---|---|---|---|---|
| Unknown / `unknown` | No usable data: stock not set up, the last update older than the freshness window, or a manual level expired without fresh stock data. Never shown in a colour that suggests sufficiency. | Public, Centre, Region and Platform, on the same surfaces as the other levels, shown as "no current information" | → `sufficient`, `needed` or `critical`: a fresh stock update (automatic mode) or a manual setting. | `system`, `centre_inventory`, `centre_admin` | Reminder to inventory staff (STK-01); stale stock listed in CTR-03 oversight (V1) |
| Sufficient / `sufficient` | Available stock for the group is above the upper band, or staff set this level. | Public (centre and venue pages, PUB-03, APT-01, and every donor's dashboard, DPR-02); Centre (stock context in the moderation inbox, MOD-01); Region (V1); Platform (ANA-01, V1) | → `needed` or `critical`: a band crossed or a manual setting. → `unknown`: the freshness window passed. | `system`, `centre_inventory`, `centre_admin` | Feed: indicator and its time updated |
| Needed / `needed` | Between the bands: donors of the group are welcome. | As `sufficient`, plus the needs feed (RSP-02) | → `sufficient` or `critical`: a band crossed or a manual setting. → `unknown`: the freshness window passed. | `system`, `centre_inventory`, `centre_admin` | Feed; listed in the weekly needs digest of the regional channels (NTF-06, V1) |
| Critical / `critical` | Below the lower band, or set by staff: the group is especially needed. | As `needed`, plus the "especially needed" list (STK-02) | → `needed` or `sufficient`: a band crossed or a manual setting. → `unknown`: the freshness window passed. | `system`, `centre_inventory`, `centre_admin` | Feed: "especially needed" list; Task to the centre coordinator to consider a shortage declaration (14.2, V1); the moderation inbox shows the level beside requests for the group, with a "convert to appeal" link (MOD-01) |

#### 14.1.2 Invariants

1. Derived only from the available-stock bucket (never untested, quarantined, reserved or issued units; STK-01), by the bands the centre configures per site and group (STK-02).
2. Manual levels are allowed (STK-02), each with a reason, an author and an expiry; while one is in force, stock updates refresh the freshness clock but do not override it. This is the only exception to R-10 in this machine.
3. Every display shows the last-updated time; stale data shows `unknown`, never the last colour.
4. A need level never sends a message; donor messages come only from shortage declarations (14.2) and broadcasts (14.3).
5. While a shortage declaration is active for a group at a site (14.2), the level for that group is never shown as `sufficient`: the declaration sets a manual floor of `needed` (proposed).
6. Published only where the capability policy allows (CTR-05, OD-04); regional and national views show the per-site levels and never a merged colour of their own, except for a declared national alert (CNT-03).
7. Every change is audited with its source: automatic, portal or staff bot (R-2).

#### 14.1.3 Timers

| Timer | Default | Effect |
|---|---|---|
| Freshness window (`need_level.stale_after_hours`) | 72 hours without a stock update (proposed; covers a Friday-to-Monday gap) | → `unknown` |
| Stale reminder (`need_level.stale_reminder_hours`) | 48 hours after the last update (proposed) | Reminder to inventory staff (STK-01) |
| Manual level validity (`need_level.manual_valid_hours`) | 72 hours, renewable (proposed) | Back to the derived level, or `unknown` without fresh data |

### 14.2 Shortage declaration (`shortage`, OUT-03 with CNT-03, CNT-05)

A shortage declaration states that one or more blood groups or components are acutely short in an area, with a level and an expiry. Scopes: `centre` (OUT-03), `regional` (by the regional coordinator, V1) and `national` (the national shortage alert of CNT-03); the type `mass_casualty` is a declared regional emergency (CNT-05). Levels come from a scale configured with CNT-03 (proposed seed: three levels modelled on the NHSBT Pre-Amber, Amber and Red statuses described in the research report nhs-give-blood, §2.13). A declaration proposes capacity (extra slots or walk-in bands, SCH-01), publishes banners, starts capped appeals as broadcasts of purpose `shortage_appeal` (14.3), opens any attached badge windows (GAM-09, GMA-06) and tracks outcomes. A "shortage appeal" is a broadcast, never the `appeal` machine (section 1.2). Happy path: `draft → active → closed`. V1.

#### 14.2.1 States

| State (display / machine) | Meaning | Visible to whom | Allowed transitions | Who or what triggers | Side effects |
|---|---|---|---|---|---|
| Draft / `draft` | Being prepared: scope, groups or components, level, area, expiry, proposed capacity changes, appeal template and audience. | Centre (the author's centre); Region (regional drafts); Platform (national drafts) | → `pending_approval`: submitted where the centre's outreach approval rule or the scope needs a second person. → `active`: declared directly where no approval is needed. → `cancelled`: discarded. | `centre_inventory`, `centre_coordinator`, `centre_admin`, `regional_coordinator`, `platform_admin` | Stock and need-level context shown (STK-01, STK-02) |
| Pending approval / `pending_approval` | Waiting for a second person: the centre admin under the per-centre rules (OUT-01), or two-person approval for national scope and mass-casualty emergencies (NTF-05). | As `draft` | → `active`: approved. → `draft`: returned with comments. → `cancelled`: refused, or not decided within the approval SLA. | `centre_admin`, `platform_admin`, `system` | Task for the approvers, with SLA |
| Active / `active` | Declared and in force until it is closed or expires. The level may be raised or lowered (`active → active`, audited); escalation to a higher scope creates a linked declaration there and sets the flag `escalated` here. | Public (banner on the pages of the covered sites and in regional channels, NTF-06; donor dashboards and needs feed, DPR-02, RSP-02; live challenge, GAM-09; national alerts and mass-casualty emergencies also on a public status page, CNT-05); Centre; Region; Hospital (the pre-agreed hospital actions of national alerts and emergencies, CNT-03, CNT-05); Platform | → `closed`: cleared by a person with a coded reason. → `expired`: the expiry passes without renewal. → `active`: level change, renewal (under the same approval rule) or escalation. | `system`, the declarers and approvers named above | Feed: banners and channel posts; Task: confirm the proposed extra slots or walk-in bands (SCH-01); broadcast of purpose `shortage_appeal` created for the area and groups (14.3), capped by the contact budget with own-group opt-in donors exempt (SHD-08); attached badge windows open (GMA-06); need-level floor (14.1, invariant 5); mass-casualty only: logged emergency override lifting caps for the named groups (SHD-08), staggered call-ups by group and district as broadcast stages, queue tickets (APT-08) and "do not all come at once, pick a time window" messaging (CNT-05) |
| Closed / `closed` | Cleared by a person: stock recovered, superseded by a broader declaration, declared in error, or stood down after an emergency. | Centre; Region; Platform; Public (banner removed; the status page shows "stood down" after an emergency) | → `active`: re-opened within the re-open window when closed in error. Otherwise terminal. | the declarers, `platform_admin` | Feed: banners removed and channel posts edited; `shortage_appeal` broadcasts not yet sending → `broadcast.cancelled` (reason `shortage_ended`), sending ones stop after the current stage; thank-you to responders [personal, B], or the stand-down message after an emergency [personal, T] (CNT-05); badge windows close and their claim deadlines run (12.1); unused extra capacity → Task to review (SCH-01); outcome tracking starts |
| Expired / `expired` | The expiry passed without renewal or closure. | As `closed` | → `active`: renewed within the re-open window. Otherwise terminal. | `system` | As for `closed`; Notify the declarer [personal, T] |
| Cancelled / `cancelled` | Never went live: a discarded draft, or a refused or unanswered approval. | Centre; Region; Platform | None (terminal). | the declarer, the approver, `system` | None |

#### 14.2.2 Invariants

1. A declaration is a human decision: no stock level declares one automatically (a `critical` need level only creates a Task, 14.1).
2. Every declaration has an expiry no later than its scope's maximum; a renewal repeats the approval rule.
3. Appeals under a declaration are broadcasts (14.3) and obey the contact budget; the only cap exemptions are donors who opted in for their own group (SHD-08, NTF-02) and the logged override of a mass-casualty emergency (CNT-05).
4. Overlapping declarations (a centre shortage and a national alert for the same group and area) stay separate objects; the contact budget keeps one donor from receiving both appeals.
5. Appeals reach only donors of the named groups or components in the area whose next eligible date (RUL-02) lets them come while the declaration lasts.
6. A mass-casualty emergency is declared only by the platform admin on the instruction of the responsible health authority (the RBTC or the regional health administration), with two-person approval (proposed), and it ends with a stand-down message and a report of donors mobilised against units needed (CNT-05).
7. Copy is non-emotive by default and says what to do: book, come in a given time window, or wait to be contacted (NTF-03, CNT-05).
8. A private plasma centre declares only when licensed for recruitment (CTR-05, OD-04).

#### 14.2.3 Timers

| Timer | Default | Effect |
|---|---|---|
| Approval SLA (`shortage.approval_sla_hours`) | centre and regional scope 2 working hours; national scope and mass-casualty 2 hours at any time (proposed) | Unanswered → `cancelled` |
| Maximum duration (`shortage.max_duration_days`) | centre 7 days, regional 14 days, national 30 days, mass-casualty 3 days (proposed) | → `expired` unless renewed |
| Expiry reminder (`shortage.expiry_reminder_hours`) | 24 hours before the expiry | Notify the declarer [personal, T] |
| Escalation prompt (`shortage.escalation_prompt_hours`) | 48 hours at the highest level with responses below the target (proposed) | Task to the regional coordinator (V1) or the platform admin |
| Re-open window (`shortage.reopen_window_hours`) | 72 hours (proposed) | After it a new declaration is needed |
| Outcome tracking (`shortage.outcome_window_days`) | 14 days after the end (aligned with the attribution window, SHD-07) | Outcome report final |

### 14.3 Broadcast, including shortage appeals (`broadcast`, NTF-05 with OUT-01)

A broadcast is one send of one message to an audience built in the only audience builder (NTF-05): a saved or ad-hoc segment by blood group and Rh, phenotype, region or district, eligibility date, last donation, donation types, programme qualification, consent and availability. Purposes, each with its contact-budget class (SHD-08): `request_alert` (urgent request alerts; RSP-05), `shortage_appeal` (shortage appeals; OUT-03, CNT-03, CNT-05), `recall` (recall: lapsed donors, eligible again, plasma retest due, type-specific call-ups and rare-donor calls; OUT-04, DEF-08) and `campaign` (promotional: national campaigns and event invitations; CNT-03, GRW-05). Centres compose in OUT-01; regional coordinators and platform admins in NTF-05 and CNT-03. Each fan-out stage of an approved request is a system broadcast of purpose `request_alert` that starts in `sending` without composition or approval (section 3). Happy path: `draft → pending_approval → scheduled → sending → completed → archived`. MVP.

#### 14.3.1 States

| State (display / machine) | Meaning | Visible to whom | Allowed transitions | Who or what triggers | Side effects |
|---|---|---|---|---|---|
| Draft / `draft` | Being composed: purpose, linked object (request, shortage, event, recall campaign, national campaign), audience, an approved template in four languages with its sensitivity class (NTF-03), channels and schedule. A test send to the seed list is allowed (NTF-05). | Centre (outreach staff and approvers of the author's centre); Region (regional broadcasts, V1); Platform (national broadcasts). Recipients never see the audience. | → `pending_approval`: submitted where an approval rule applies. → `scheduled`: no approval needed. → `cancelled`: discarded. | `centre_coordinator`, `centre_admin`, `regional_coordinator`, `platform_admin`, `system` (linked objects) | Audience size and budget forecast shown (reachable, capped, exempt) |
| Pending approval / `pending_approval` | Waiting for a second person: the per-centre approval rule (OUT-01), recipients above the two-person threshold or national scope (NTF-05), or an emergency override (SHD-08). The approver is never the author. | As `draft` | → `scheduled`: approved. → `draft`: returned with comments. → `rejected`. → `expired`: not decided by the approval deadline or the latest send time. → `cancelled`: withdrawn by the author, or the linked object ended. | `centre_admin`, `platform_admin`, `system` | Task for the approvers |
| Scheduled / `scheduled` | Approved and waiting for its send time, or for the end of quiet hours (SHD-08). The audience is evaluated again at send time. | As `draft` | → `sending`: the send time arrives. → `cancelled`: withdrawn, or the linked object ended. → `expired`: the latest send time passed (for example while a kill switch or a gateway outage held it). | `system`, author, approver | None |
| Sending / `sending` | Staged delivery: a first stage, a pause to check delivery, failure, complaint and response rates, then the next stages. For each recipient the contact budget applies (caps, quiet hours, digest, exemptions) and the NTF-01 cascade delivers. Request alerts add stages as the radius widens (RSP-05). | As `draft`, with live counts | → `completed`: all stages delivered or attempted. → `paused`: the author or approver pauses, or the system pauses at a failure threshold or on a gateway outage (OPS-02). → `cancelled`: aborted, or the linked object ended (a request leaving the live states, a shortage ending, an event cancelled). | `system`, author, approver, `platform_admin` | Messages [class, B] per purpose (transactional parts excepted); capped request-alert matches go to the centre's outreach list (OUT-02); SMS fallback stops when the centre's monthly SMS budget is spent (SHD-08, OPS-02); audit event with audience definition and counts (PRV-03) |
| Paused / `paused` | Delivery halted between stages. | As `draft` | → `sending`: resumed. → `cancelled`: aborted. → `expired`: not resumed before the latest send time. | author, approver, `system` | Notify author and approver [personal, T] |
| Completed / `completed` | All stages delivered or attempted. Responses (bookings, intents, pledges, answers to call-ups) are attributed during the response window and written to the donor contact log (OUT-01). | Centre; Region; Platform | → `archived`: after retention. | `system` | Report: delivered, failed, capped, responded; "answered call-up" behaviour input for badges (12.1); outcomes feed the linked shortage or request |
| Cancelled / `cancelled` | Stopped by a person, or by the system because the linked object ended, before or during delivery. Messages already delivered stay delivered and their counts are kept. | As `draft` | None (terminal). | author, approver, `system` | Audit entry with partial counts |
| Rejected / `rejected` | The approver refused, with a reason. | As `draft` | None (terminal). | approver | Notify author [personal, T] |
| Expired / `expired` | Not approved, started or resumed before its latest send time. | As `draft` | None (terminal). | `system` | Notify author [personal, T] |
| Archived / `archived` | Retention end state: recipient-level delivery records reduced to aggregates (PRV-04); the audit entry with audience definition and counts stays (PRV-03). | Platform | None (terminal). | `system` | Anonymisation |

#### 14.3.2 Invariants

1. NTF-05 is the only audience builder and SHD-08 the only cap rule; no feature sends to a segment outside a broadcast.
2. Two-person rule: above the recipient threshold, for national scope and for any emergency override, the approver is not the author (NTF-05). A `shortage_appeal` created by an approved declaration needs no further approval unless this rule applies.
3. Every recipient is checked at send time: consent and preferences (NTF-02); account and phone state (nothing to `deleted`, `deceased`, `merged`, `suspended` or `banned` accounts, only public-class content where the binding is `dormant`, nothing to numbers `marked_foreign`; sections 10.1 and 10.2); eligibility where the purpose needs it (RUL-02); and the budget.
4. Health-class content never appears in a message body and SMS never carries health terms (NTF-03); a message never reveals one donor's data to another.
5. Kill switches (CFG-06) block the transitions they cover without moving broadcasts between states: with request fan-out switched off, `request_alert` broadcasts neither start nor send further stages, and they continue where they were when it is switched back on (R-7).
6. When the linked object leaves its live state, the broadcast stops at once (section 3.4, invariant 8).
7. Templates are approved and versioned in four languages, with GSM-7-safe SMS variants (NTF-03, CFG-05).
8. A response is attributed once, to the latest broadcast whose link the donor used within the response window.

#### 14.3.3 Timers

| Timer | Default | Effect |
|---|---|---|
| Approval deadline (`broadcast.approval_timeout_hours`) | 24 hours; 2 hours for shortage appeals and call-ups (proposed) | → `expired` |
| Stages (`broadcast.first_stage_percent`, `broadcast.stage_interval_minutes`) | first stage 10 % of the audience, then a stage every 30 minutes (proposed) | Next stage starts |
| Quiet hours and caps | SHD-08 values (CFG-05) | Delivery deferred or capped |
| Latest send time (`broadcast.latest_send_hours`) | 24 hours after the scheduled time unless the author sets an earlier one; a request alert ends with the request's live states (proposed) | `scheduled` or `paused` → `expired` |
| Response window (`broadcast.response_window_days`) | 14 days (aligned with the attribution window, SHD-07) | Attribution closes |
| Archive (`broadcast.archive_after_days`) | 180 days after `completed` (proposed; PRV-04) | → `archived` |

## 15. Cross-machine cascades

A cascade is the set of transitions that one triggering transition causes in other machines. The machines name their cascades in their side effects (sections 3, 9.1, 10.1 and 13.2); this section lists, per trigger, what happens to every other object, so that each owner feature applies the same effects and no PRD invents its own. Rule R-9 makes the message rules of a cascade override every message a machine would otherwise send. Effects marked (proposed) are this document's reading of an inventory row that names the effect without defining it; section 17 lists them with their owners.

### 15.1 Rules for every cascade

1. **CS-1 Trigger and audit.** A cascade starts only from the triggering transition named in its table and runs at once. Every resulting transition writes its own audit entry with the trigger as its cause (rule R-2).
2. **CS-2 Messages first.** Message suppression takes effect before any other effect: nothing budgeted reaches the affected account after the trigger, and counterparties (requesters, invitees, hosts, centres) receive only the neutral notices the tables name (rules R-9, R-12).
3. **CS-3 Medical and ledger records stay.** No cascade deletes, moves or edits an attendance, a donation record, a deferral, a reaction or a laboratory result, except the merge of duplicate accounts (15.2) and the archiving of a deleted account's ledger view; these records stay with the recording and issuing centres (rule R-11; section 9.1.2, invariant 5). Recognition may leave public surfaces, but it is recomputed only when the counted records change (rule R-10).
4. **CS-4 No resurrection.** Objects that a cascade ended stay ended when the trigger is reversed, lifted or expires (rule R-6); the person is told how to start again with a new pledge, booking, intent or request.
5. **CS-5 Never a reliability event.** Nothing a cascade ends is a reliability event (SAF-04), and a cancellation made by a cascade never counts in the short-notice cancellation KPI (RPT-01).
6. **CS-6 Donation is never barred.** An account restriction never stops a person donating as an unplanned walk-in; the physician decides as for anyone (section 10.1.2, invariant 4; rule R-11).
7. **CS-7 Reason groups.** Every transition a cascade makes carries one reason group: `account_cascade` (suspension, ban, death), `account_closed` (deletion), `duplicate_merged` (merge), `requester_account_closed` (requests of a deleted or deceased requester), `request_ended` (a request ending) or `centre_unavailable` (a centre suspended or closed). CFG-07 owns the codes and their four-language texts (rule R-3).
8. **CS-8 Owners.** The account cascades belong to USR-04 and SAF-04 (suspension and ban), ACC-06 (deletion), USR-09 (death) and USR-02 (merge); the request cascades to SHD-04; the centre and site cascades to CTR-02 with SCH-04 and TRS-02. Each owner PRD details screens and copy and may not change the effects listed here.

### 15.2 Account cascades

Triggers: suspension `account: active → suspended` and ban `account: → banned` (from `sanction.active`, section 13.2); deletion requested `account: → pending_deletion`; deletion executed `account: pending_deletion → deleted`; death `account: → deceased` (V1); merge `account: active → merged` (the duplicate side). The account states themselves are in section 10.1.

| Affected object | Suspension | Ban | Deletion requested | Deletion executed | Death (V1) | Merge |
|---|---|---|---|---|---|---|
| Messages (NTF-01) | Budgeted messages stop; transactional notices only about the sanction, the appeal and data rights (section 10.1.2, invariant 6) | As for suspension, with no end date | Budgeted messages stop; transactional messages about open commitments continue until execution, with the deletion notices [personal, T] | One confirmation to the phone before it is erased [personal, T]; then nothing | Every message stops at once on every channel and delivery is suppressed (NTF-01) | Both accounts told on all channels [personal, T]; afterwards messages go only to the surviving account |
| Sessions and sign-in | Every session ends; sign-in only to the restricted screens (sanction notice, own data, documents, inbox, data rights, appeal route) | Every session ends; sign-in only to the ban notice, data rights and the appeal route | Unchanged; the holder can cancel the deletion | Every session ends; sign-in impossible | Every session ends | The merged account's sessions end; its identifiers lead to the surviving account or to support |
| Phone binding and Telegram link (section 10.2) | Unchanged | Unchanged; the phone, the PINFL or document and known devices are blocklisted for new registrations (TRS-03) | Unchanged | `phone_verification` → `detached`; `telegram_link` → `not_linked` | Unchanged until archiving; nothing is delivered | The merged account's bindings end (`phone_verification.detached`, `telegram_link.not_linked`) |
| Requests the account authors or manages (section 3) | Live requests keep their state and keep recruiting through invitation links and the centre; the public card and channel posts are hidden (flag `hidden_from_public`) and budgeted fan-out pauses; an accepted delegate becomes the acting requester, otherwise the responsible centre gets a Task to manage the request with the family; requests awaiting moderation stay with the centre, which is told (proposed) | As for suspension; a request found fraudulent is cancelled through its report (`request.cancelled`, reason `invalid_or_fraud`, section 13.1) | Keep running; the holder is shown which requests will be handed over or closed at execution; no new request can be posted | Drafts discarded; every other open request passes to an accepted delegate or to the responsible centre when it takes the request over; otherwise a request awaiting moderation → `cancelled` and a live request → `closed`, both with reason `requester_account_closed` (section 3.3) | Drafts discarded; requests awaiting moderation → `cancelled` and live requests → `closed`, both with reason `requester_account_closed`, with neutral notices to pledged donors and invitees (USR-09); the centre may open a desk request for the family (MOD-06) | Requests move to the surviving account, which becomes their requester; a request that duplicates a live request of the survivor → `closed` (reason `duplicate_merged`) and its pledges move to the surviving request |
| Pledges (section 4) | Open pledge visits (`waitlisted`, `pledged`, `confirmed`) → `released` (reason `account_cascade`); requesters see only the counter change | As for suspension | Keep running; new pledges refused | Open pledge visits → `released` (reason `account_closed`) | Open pledge visits → `released` (reason `account_cascade`); requesters see the counter only | Move to the surviving account unless they conflict there; conflicting visits → `released` (reason `duplicate_merged`) |
| Appointments and walk-in intents (section 6) | Future appointments → `cancelled_by_centre` and intents → `cancelled` (reason `account_cascade`); the sanction notice says so and that the person may still come as a walk-in (CS-6) (proposed) | As for suspension | Keep running until execution; new bookings and intents refused | Future appointments → `cancelled_by_donor` and intents → `cancelled` (reason `account_closed`); never late cancellations | Future appointments → `cancelled_by_centre` and intents → `cancelled` (reason `account_cascade`); slots released | Move to the surviving account unless they conflict there; conflicting ones → `cancelled_by_centre` or `cancelled` (reason `duplicate_merged`) |
| Replacement cases (section 5) | Unchanged: the case belongs to the patient admission and stays with the case centre; the person sees it only in their own data | Unchanged | Unchanged | Unchanged; the account's link as requester or family contact ends and the case centre reaches the family through the desk | Unchanged; the link ends as for deletion | The link moves to the surviving account |
| Attendances, donation records, deferrals, reactions (sections 7, 8.3) | Unchanged (CS-3) | Unchanged | Unchanged | Pending self-reports → `donation.withdrawn`; the account's verified records → `donation.archived`, while the centres keep their own donor records and statutory registers without an account link (Regulation 2556 Art. 17); deferrals stay with the issuing centre without an account link | Unchanged; kept so that the family can obtain certificates (USR-09) | Records move to the surviving account with the USR-02 field precedence (centre-confirmed over self-declared); duplicates → `donation.reversed` (section 7.2) |
| Recognition (sections 12.1 to 12.6) | Kept but not public: public profile, leaderboard rows, badge feed entries and honour lists hidden; rows return when the sanction ends, without re-opening periods completed meanwhile (section 12.6.2, invariant 5); no milestone item is posted or presented (section 12.5.2, invariant 5) | As for suspension, with no end date | Public profile and leaderboard rows hidden at once | Tiers, badges, regular-donor status, Faxriy progress, milestone awards and leaderboard rows removed with the account; Faxriy counters and issued documents handled as ACC-06 specifies | Every public trace removed (profile, leaderboard rows, honour lists, feeds); records and awards kept for the family; a pending Faxriy nomination follows GMA-04 | Recomputed on the surviving account (rule R-10); duplicate awards → `revoked` |
| Teams, organisations and events (section 11) | Team memberships paused and hidden from team pages; events the person created (virtual campaigns, joint donations) → `event.cancelled` (reason `account_cascade`) (proposed) | Team memberships end; events the person created → `event.cancelled` (proposed) | Unchanged until execution | Team memberships removed; a team the person champions passes to a member who accepts, otherwise it is archived (proposed, GRW-02); events the person created → `event.cancelled` | Team memberships removed; events the person created → `event.cancelled` with neutral notices to participants | Memberships and created events move to the surviving account |
| Role assignments (section 10.3) | → `blocked` | → `blocked` | → `blocked` | → `revoked` | → `revoked` | → `revoked` on the merged account; the surviving account keeps its own |
| Sanctions, reports and appeals (section 13) | The sanction is the trigger; its appeal stays open | As for suspension | Sanctions and appeals continue | Sanction records and blocklist entries are kept as fraud-prevention data under PRV-04 | Appeals still in `pending_review` → `cancelled`; appeals in review and reports about the person's content are decided as usual | Sanctions in force on either account apply to the surviving account (proposed) |

**When the trigger ends.** A suspension that expires, is lifted or is overturned returns hidden rows and paused memberships, and blocked role assignments return to `active` when no other precondition has lapsed (section 10.3); a cancelled deletion request returns the public rows hidden at entry; a death reported in error restores the account, its records and its recognition (USR-09); a merge reversed inside `account.merge_reversal_days` splits the ledgers back. In every case the pledges, appointments, intents, requests and events that the cascade ended stay ended (CS-4).

### 15.3 Request endings

When a request leaves its live states, every linked object follows (section 3.4, invariant 8). Section 3 owns the transitions; this table collects their effects on other machines.

| Request ending | Pledges and waitlist (section 4) | Linked replacement case (section 5) | Appointments and intents of pledged donors (section 6) | Broadcasts and public feed (section 14.3; REQ-04, NTF-06) | Messages |
|---|---|---|---|---|---|
| `fulfilled` | Remaining open visits and the waitlist → `released` (reason `request_ended`) | Credits stand; the case settles on its own rule when its quota is met | Stay valid as ordinary visits; the pledge link ends | `request_alert` broadcasts → `cancelled`; card and channel posts edited to the final state, off the board | Thanks to the requester and credited donors [personal, T]; impact messages (LCY-04, V1); requester conversion journey (REQ-08, V1) |
| `closed`: `covered_from_stock`, `no_longer_needed`, `patient_discharged_or_transferred`, `case_settled` | Open visits and the waitlist → `released` (reason `request_ended`) | Unchanged, or the trigger itself (`case_settled`) | As for `fulfilled` | As for `fulfilled`; the card shows "no longer active" | Neutral thanks to pledged donors [personal, T] |
| `closed`: `patient_died` (compassionate closure) | → `released` (reason `request_ended`) | The case centre gets a Task to close the case with reason `patient_died` | Stay valid; every reminder that mentions the request stops at once | All broadcasts → `cancelled`; card hidden on request, channel posts deleted | Every nudge, alert and reminder stops at once; thanks to pledged donors without the reason; no celebration (PRV-05) |
| `closed`: `patient_withdrew_consent` (takedown) | → `released` (reason `request_ended`) | Unchanged | As for `fulfilled` | Card hidden at once; channel posts deleted | Neutral wording only (PRV-05) |
| `closed`: `duplicate_merged` | Move to the surviving request | Linked to the surviving request's case | Links move with the pledges | Card and posts removed; the surviving card continues | Each donor told where the pledge now counts [personal, T] |
| `closed`: `requester_account_closed` (section 15.2) | → `released` (reason `request_ended`) | Unchanged; the case centre keeps the case | As for `fulfilled` | Card and posts removed | Neutral notices to pledged donors and invitees [personal, T] |
| `cancelled`: `withdrawn_before_approval`, `invalid_or_fraud`, `requester_account_closed` | Open pledge visits, including invitation pledges, → `released` | Unchanged; a fraudulent case is reviewed by the centre | As for `fulfilled` | Card and posts deleted | Invitees told neutrally; for fraud a safety reminder to pledged donors and a TRS-03 case (V1) |
| `expired` | Open visits keep their own timers; a visit planned for today can still arrive and be credited | Unchanged | Unchanged | `request_alert` broadcasts → `cancelled`; card leaves the board | Re-open options to the requester [personal, T] |
| `rejected` | Invitation pledges → `released` (reason `request_ended`) | A case opened from the request stays with the centre | Unchanged | Nothing was published | Invitees with pledges told neutrally [personal, T] |

### 15.4 Centre and site cascades

| Trigger | Requests and cases | Appointments, intents and pledges | Roles and staff | Stock, need levels and broadcasts | Records |
|---|---|---|---|---|---|
| `centre: active → suspended` (section 9.1) | Live requests transferred by TRS-02, keeping their coverage state (section 3.4, invariant 2); no new requests | Future appointments and intents stay valid for `centre.suspension_grace_days`, then → `cancelled_by_centre` or `cancelled` with alternatives (reason `centre_unavailable`, SCH-04) unless the centre is reinstated; no new bookings, intents or pledges at its sites | Assignments in the centre's scope → `suspended` (section 10.3); staff keep read and close-out access | Need levels shown as `unknown`; the centre's broadcasts not yet completed → `cancelled` and its active shortage declarations → `closed` (reason `centre_unavailable`) | Unchanged; documents stay verifiable (PUB-10) |
| `centre: → closed` (section 9.1) | Live requests transferred (TRS-02); open replacement cases moved to another centre with hospital consent, or closed | Future appointments and intents cancelled with alternatives (SCH-04); open pledge visits follow their requests | Assignments → `revoked`; former staff lose access | Sites → `closed`; mobile units → `decommissioned`; broadcasts not yet completed → `cancelled`; active shortage declarations → `closed` | Unchanged; pending self-reports naming the centre move to the platform queue (GMA-08) |
| `site: active → temporarily_closed` (section 9.2) | Requests continue at the centre's other sites | Appointments and intents in the period → `cancelled_by_centre` or `cancelled` with one-tap alternatives; pledge visits without a booking told with alternatives | Unchanged | The site's need levels shown as `unknown` | Unchanged |
| `site: → closed` (section 9.2) | Requests continue at the centre's other sites | Future appointments and intents cancelled with alternatives (SCH-04) | Staff scopes moved or ended | Stock and need levels no longer published; mobile-session records move to another site | Past attendances and records keep the site |
| `mobile_unit: → out_of_service` or `→ decommissioned` (section 9.2) | Unchanged | Sessions assigned to the unit get a Task to assign another unit or to cancel through SCH-04, with notices to booked donors and the host | Unchanged | Unchanged | Unchanged |

## 16. Parameters and timer defaults

Every timer and limit of the machines is a parameter `machine.parameter_unit`. This section is the single home of their defaults (00-glossary-and-roles.md §5.5, rule RF-2); medical, legal and recognition values stay in 01-domain-rules.md, and 16.13 only points to the ones the machines read. Times are Asia/Tashkent (rule R-5), and working hours and days follow the centre's settings (ONB-05) and the holiday calendar (CFG-03). Basis: a feature, act or decision named in the machine's section; "product default" for a value this document sets for the PRD phase, which the owner feature confirms or changes in its PRD; "proposed" for a value the machine's section marks as proposed. Section 17 names the owner of every value that is not settled by a source.

### 16.1 Request (`request`, section 3.5)

| Parameter | Default | Effect | Basis |
|---|---|---|---|
| `request.draft_retention_days` | 7 days after the last edit | Draft deleted | Product default |
| `request.moderation_sla_urgent_minutes` | 60 | Expected time to decision for urgent requests; a breach nudges the centre | Product default (MOD-01, MOD-07) |
| `request.moderation_sla_standard_working_hours` | 8 | Expected time to decision for standard requests; a breach nudges the centre | Product default (MOD-01) |
| `request.escalation_on_call_minutes` | 30 | Urgent request outside moderation hours goes to the on-call centre moderator | Order: OD-06 default; minutes: product default (MOD-07) |
| `request.escalation_regional_minutes` | 60 (once CTR-04 exists) | Goes to the regional coordinator | As above |
| `request.escalation_platform_minutes` | 90 | Goes to a platform moderator, the centre notified | As above |
| `request.needs_changes_timeout_hours` | Urgent 6; standard 48 | `needs_changes → expired`; one reminder at half the timeout | Product default |
| `request.resubmit_window_days` | 7 | Resubmission allowed after a rejection | Product default |
| `request.resubmission_cap` | 2 | Beyond the cap the request enters with `on_hold` | Product default (MOD-01) |
| `request.search_until_default_days` | 7 days after approval, when no needed-by date applies | Default search-until | Product default |
| `request.search_until_max_days` | 30 days after approval | Latest search-until, also for extensions | Product default |
| `request.max_extensions` | 3 | Extensions inside the maximum | Product default |
| `request.still_needed_interval_hours` | Standard 72; urgent 24 | "Still needed?" nudge to the requester | Product default |
| `request.still_needed_before_end_hours` | 24 | Nudge before the search-until date | Product default |
| `request.stale_after_unanswered_nudges` | 2 | Sets the flag `stale` | Product default |
| `request.alert_widening_after_minutes` | Urgent 60; standard 720 (12 hours) without any pledge | Next radius preset or region step | Product default (RSP-05) |
| `request.pledge_notice_daily_cap` | 5 | Pledge notices to the requester beyond the cap go into the daily digest | Proposed (REQ-03) |
| `request.max_live_per_account` | 3 | Further live requests refused; one live request per patient, component and hospital applies in any case | Proposed (REQ-03) |
| `request.reopen_window_hours` | 72 | Re-open after an end state, or after a reversal undoes fulfilment | Product default |
| `request.max_reopens` | 1 | Re-opens per request | Product default |
| `request.crediting_window_days` | 14 | Late credits update counters; `expired` may become `fulfilled` | RSP-04, MOD-03 (retroactive claims within 14 days) |
| `request.requisition_delete_after_days` | 30 | Requisition upload deleted after the end state | PRV-04 |
| `request.archive_after_days` | 90 | `→ archived` | Product default |

### 16.2 Pledge (`pledge`, section 4.3)

| Parameter | Default | Effect | Basis |
|---|---|---|---|
| `pledge.confirm_request_hours_before` | 48 | One-tap Confirm or Reschedule | APT-04 |
| `pledge.second_nudge_hours_before` | 24 | Second nudge; waitlist offer when the request is `covered` | APT-04 |
| `pledge.final_reminder_hours_before` | 2 before a slot | Address, documents to bring, checklist | APT-04 |
| `pledge.walk_in_reminder_time` | 08:00 on the planned date | Final reminder for a walk-in visit | Product default |
| `pledge.arrival_grace_days` | 1 (the planned date plus one day) | After the next close-out `→ no_show` | Product default |
| `pledge.late_withdrawal_hours` | 24 | A withdrawal inside it is late | Product default |
| `pledge.retro_claim_window_days` | 14 after the donation | No-show, withdrawn or released visits may become `credited` | RSP-04, MOD-03, SHD-06 |
| `pledge.waitlist_offer_accept_hours` | 4 | Unanswered offer passes to the next place | Product default |
| `pledge.contact_relay_close_hours` | 48 after the visit ends | Bot relay stops | Product default |
| `pledge.max_open_per_donor` | 3 | Open pledges (`waitlisted`, `pledged`, `confirmed`) across all requests | Proposed (RSP-03) |

### 16.3 Replacement case (`replacement_case`, section 5.3)

| Parameter | Default | Effect | Basis |
|---|---|---|---|
| `replacement_case.claim_window_days` | 14 after the donation | Later claims refused | SHD-06 |
| `replacement_case.close_reminder_working_days` | 2 after `settled` | Task repeated until the case is closed | Product default |
| `replacement_case.stale_after_days` | 30 without a new link or credit | Task "close or keep" | Product default |
| `replacement_case.lapse_after_days` | 30 in `open` with no link, credit or live request | `→ closed` (reason `lapsed`) | Product default |
| `replacement_case.reopen_window_days` | 7 after `closed` | Re-open for a raised quota of the same admission | Product default |

Fixed rule without a parameter: at 23:59 of the needed-by date with credits below the quota, a Task "extend or close".

### 16.4 Appointment and walk-in intent (`appointment`, `walk_in_intent`, section 6.4)

| Parameter | Default | Effect | Basis |
|---|---|---|---|
| `appointment.early_reminder_days_before` | 3 | Preparation tips | APT-04 |
| `appointment.confirm_request_hours_before` | 48 | `booked → reminded`; a fresh booking inside it counts as confirmed | APT-04 |
| `appointment.second_nudge_hours_before` | 24 | Nudge; the slot may be offered to a waitlisted donor | APT-04 |
| `appointment.final_reminder_hours_before` | 2 | Address, documents, checklist | APT-04 |
| `appointment.request_response_hours` | 24 | Unanswered requested appointment `→ cancelled_by_centre` (reason `request_lapsed`) | Product default |
| `appointment.no_show_after_minutes` | 60 after slot start | Staff may mark `no_show`; the system marks at close-out | Product default |
| `appointment.cancellation_notice_hours` | 24, set per centre | Later donor cancellations are late | ONB-05 (centre setting) |
| `appointment.short_notice_hours` | 48 | Centre cancellation inside it is flagged for the KPI | NHSBT definition |
| `walk_in_intent.eve_reminder_time` | 18:00 on the day before | Intent reminder | Product default (APT-04) |
| `walk_in_intent.morning_reminder_time` | 08:00 on the planned date | Intent reminder | Product default (APT-04) |
| `walk_in_intent.attach_window_days` | 1 before or after the planned date | Desk may attach the intent | Product default |
| `walk_in_intent.planning_horizon_days` | 30 | Later dates refused | Product default |

Fixed rules without a parameter: the booking confirmation is sent at once; `declared → expected_today` at 00:00 of the planned date; `expected_today → lapsed` at the site's close-out, or 23:59 when the site has none that day; the questionnaire pass is valid until midnight of the day it was produced (APT-05; 01 R-QST-04).

### 16.5 Attendance, donation record, processing and adverse reaction (section 7)

| Parameter | Default | Effect | Basis |
|---|---|---|---|
| `attendance.unresolved_cutoff_time` | 23:59 of the visit day | `checked_in` and `in_screening` `→ left_without_donating` (reason `no_outcome_recorded`) | Product default |
| `attendance.closeout_reminder_hours` | 2 after the site's last session hour; repeated at 09:00 the next day | Task to the physician in charge, then the centre admin | Product default |
| `donation.verification_sla_working_days` | 5 from the evidence upload | Breach Task; counted in the verification backlog | Product default |
| `donation.verification_escalation_working_days` | 15 without a centre decision | Item offered to the GMA-08 queue | Product default |
| `donation.evidence_reminder_days` | 7 and 30 after saving without evidence | Reminder [personal, B] | Product default |
| `donation.resubmit_window_days` | 30 after the rejection | Resubmission allowed | Product default |
| `donation.max_resubmissions` | 2 | Later only through support | Product default |
| `donation.unclaimed_retention_years` | 5 after the import | `unclaimed → archived` | Proposed (PRV-04) |
| `donation_processing.results_overdue_days` | 7 after collection | Task to the laboratory | Product default |
| `donation_processing.results_pending_display_days` | 14 after collection | "Results pending" card removed | Product default |
| `donation_processing.impact_message_max_days` | 5 after the first issue event | Impact message sent once per donation | PP-348 (01 §15) |
| `adverse_reaction.acknowledge_working_days` | 1 after `reported` | Task escalated to the centre's medical lead | Product default |
| `adverse_reaction.follow_up_review_days` | 7 after entering `under_follow_up`, then weekly | Task repeated until closed | Product default |
| `adverse_reaction.reopen_window_days` | 90 after `closed` | Re-open for new information | Product default |

Fixed rules without a parameter: corrections and reversals need no second approval until the site's close-out is signed; open collections at the cutoff block the close-out; a unit expires on its label date, else on the shelf life of 01 §11. The rule-profile timers that section 7 reads (observation, day-3 check, report windows, plasma recall, result contact) are in 16.13.

### 16.6 Donor status, deferral and identity level (section 8)

| Parameter | Default | Effect | Basis |
|---|---|---|---|
| `donor_status.deferral_end_reminder_days` | 7 before the end of a dated class A or B deferral | Reminder [health, B] | LCY-02 (one week) |
| `deferral.review_due_working_days` | 10 without a decision | Task to the issuing physician, repeated weekly | Product default |
| `deferral.self_declared_default_days` | 30 when the self-check gives no end date | `self_declared → ended`, with a prompt to repeat the self-check | Product default |
| `identity_level.review_sla_working_days` | 5 in `under_review` | Task escalated to the platform admin | Product default |

Fixed rules without a parameter: donor status is recomputed at 00:00 every day; the interval-end notice goes out on the morning of the first eligible date, outside quiet hours; a fixed deferral ends at 00:00 of its end date; a document change is re-verified at the next gated action. The merge windows that section 8.4 uses are the account parameters of 16.8.

### 16.7 Centre, site and mobile unit (section 9)

| Parameter | Default | Effect | Basis |
|---|---|---|---|
| `centre.draft_retention_days` | 30 after the last edit | Applicant's unsubmitted draft deleted | Product default |
| `centre.verification_sla_working_days` | 10 in `pending_verification` | Task escalated in CTR-02 | Product default |
| `centre.needs_changes_timeout_days` | 30 | `→ listed` (the application lapses) | Product default |
| `centre.onboarding_stale_days` | 60 without checklist progress | Task to the platform admin and the centre admin | Product default |
| `centre.suspension_grace_days` | 7 | Future appointments and intents at its sites cancelled with alternatives | Product default |
| `centre.reopen_window_days` | 30 after `closed` | Re-open when closed in error | Product default |
| `centre.archive_after_days` | 180 after `closed` | `→ archived` | Product default |
| `site.reopen_reminder_days` | 2 before the reopen date | Task to confirm or extend | Product default |
| `site.closure_review_days` | 7, repeated while no reopen date is set | Task to the centre admin | Product default |
| `site.reopen_window_days` | 30 after `closed` | Re-open when closed in error | Product default |
| `site.archive_after_days` | 180 after `closed` | `→ archived` | Product default |
| `mobile_unit.return_reminder_days` | 0 (on the expected return date) | Task to confirm `in_service` or set a new date | Product default |

### 16.8 Accounts and staff (section 10)

| Parameter | Default | Effect | Basis |
|---|---|---|---|
| `account.max_failed_attempts` | 5 within `account.failed_attempts_window_minutes` | `→ locked` | Proposed |
| `account.failed_attempts_window_minutes` | 15 | Window for counting failed codes or PINs | Proposed |
| `account.lockout_minutes` | 30, doubled for each repeat within 24 hours | Lock length | Proposed |
| `account.deletion_cooling_off_days` | 7 | `pending_deletion → deleted` unless cancelled or on legal hold | Proposed; legal to confirm against the statutory term tracked in PRA-02 |
| `account.deletion_reminder_hours` | 24 before execution | Notice with a cancel link | Product default |
| `account.merge_dispute_days` | 14 after both accounts are told | Merge executes unless disputed; also the dispute window of section 8.4 | Proposed (USR-02) |
| `account.merge_reversal_days` | 90 after the merge | Reversal no longer possible; also the reversal window of section 8.4 | Proposed (USR-02) |
| `account.deceased_archive_days` | 365 (one year) | `deceased → archived` | Proposed (PRV-04 schedule) |
| `account.pre_member_conversion_days` | 90 after the 18th birthday | `pre_member → pending_deletion` without fresh consent | Proposed (LCY-05, V2) |
| `phone_verification.dormancy_months` | 6 without activity | `verified → dormant` | Proposed (ACC-05) |
| `phone_verification.max_challenge_failures` | 3 | `dormant → marked_foreign` | Proposed (ACC-05) |
| `phone_verification.detach_grace_days` | 30 | `marked_foreign → detached` | Proposed (ACC-05) |
| `telegram_link.confirm_window_minutes` | 30 | `pending_confirmation → not_linked` | Proposed (ACC-02) |
| `telegram_link.broken_clear_days` | 30 | `broken → not_linked` | Proposed (ACC-02) |
| `role_assignment.invitation_valid_days` | 7 | `invited → expired` | Proposed (ACC-08) |
| `role_assignment.end_reminder_days` | 7 before an optional end date | Notice to the holder and the granting admin | Product default |
| `role_assignment.dormant_days` | 90 without sign-in | `→ expired` | Proposed (ACC-08, PRA-06) |
| `role_assignment.recertification_days` | 14 to confirm, in each quarterly cycle | Unconfirmed assignments `→ blocked` | Proposed (PRA-06, V1) |
| `role_assignment.break_glass_hours` | 4 | Break-glass assignment `→ expired` | Proposed (USR-03) |
| `role_assignment.break_glass_review_working_days` | 2 after expiry | Review Task due | Proposed (USR-03) |

### 16.9 Drives and events (section 11)

| Parameter | Default | Effect | Basis |
|---|---|---|---|
| `drive_request.draft_retention_days` | 30 after the last edit | Draft deleted | Proposed |
| `drive_request.review_sla_working_days` | 5 | Breach nudges the centre (CTR-03) | Proposed |
| `drive_request.needs_changes_timeout_days` | 10 | `→ expired` | Proposed |
| `drive_request.min_lead_days` | 28 for an on-site drive; 7 for a group visit to the centre | Closer dates refused; sets the latest decision date | Proposed (DRV-02 recommends 8 to 12 weeks of planning) |
| `drive_request.resubmit_window_days` | 30 | After it a new request is needed | Proposed |
| `event.draft_retention_days` | 60 after the last edit | Draft deleted | Proposed |
| `event.attribution_window_days` | 14 after the donation | Staff attribution closes | SHD-07 |
| `event.joint_confirm_hours` | 48 for the paired friend | The pairing dissolves; the author's booking stays | Proposed (GRW-05) |
| `event.campaign_max_days` | 90 | Longer virtual campaigns refused | Proposed |
| `event.reopen_window_hours` | 72 | A cancellation in error can no longer be undone | Proposed |
| `event.archive_after_days` | 365 after `reported` | `→ archived` | Proposed (PRV-04) |

### 16.10 Recognition (section 12)

| Parameter | Default | Effect | Basis |
|---|---|---|---|
| `badge_award.seasonal_claim_deadline_days` | 14 after the window ends, when the definition sets no deadline | `earned → expired` for seasonal badges | Proposed seed (GMA-01, GAM-09) |
| `badge_award.claim_reminder_days` | 7 after `earned` | Reminder [personal, B] | Proposed |
| `badge_award.deadline_reminder_days` | 3 before a claim deadline | Reminder [personal, B] | Proposed |
| `badge_award.review_sla_working_days` | 3 | Breach escalates to the platform admin | Proposed |
| `tier.beginner_min_count` | 1 | Counted donations for `beginner` | GAM-02 example (GMA-02) |
| `tier.responsible_min_count` | 3 | For `responsible` | GAM-02 example |
| `tier.dedicated_min_count` | 5 | For `dedicated` | GAM-02 example |
| `tier.experienced_min_count` | 10 | For `experienced` | GAM-02 example |
| `tier.veteran_min_count` | 20 | For `veteran` | GAM-02 example |
| `tier.steadfast_min_count` | 40 | For `steadfast` | GAM-02 example |
| `tier.tireless_min_count` | 60 | For `tireless` | GAM-02 example |
| `tier.legendary_min_count` | 100 | For `legendary` | GAM-02 example |
| `regular_donor_status.renewal_notice_days` | 60 before the status end date | `regular → expiring` | Proposed |
| `regular_donor_status.second_nudge_days` | 21 before the end date, only if the donor can still donate in time | Nudge [personal, B] | Proposed |
| `faxriy_progress.nomination_cutoff` | 1 April for the order presented on the award day | Later nominations wait for the next cycle | Proposed (Ministry to confirm through GMA-04) |
| `faxriy_progress.consent_answer_days` | 30 | `nominated → application_ready` with `nomination_declined` | Proposed |
| `faxriy_progress.consent_reminder_days` | 14 | Consent reminder | Proposed |
| `milestone_award.souvenir_period` | Calendar year | `queued → earned` at 00:00 on 1 January | GAM-04 (once-per-year rule) |
| `milestone_award.collect_window_days` | 180 | `to_collect → expired` | Proposed |
| `milestone_award.collect_reminder_days` | 14 before the collect window ends | Reminder | Proposed |
| `milestone_award.mail_window_days` | 56 (eight weeks) | `mailed → delivered` without a "not received" report | Proposed (mailed items take 4 to 8 weeks in the research) |
| `leaderboard_period.finalising_days` | 21: the 14-day crediting and retroactive-claim window plus 7 days of review | `finalising → completed` | Proposed |
| `leaderboard_period.correction_window_days` | 30 after `completed` | Re-opening no longer possible | Proposed |
| `leaderboard_period.archive_after_days` | 730 (two years) after `completed` | `→ archived` | Proposed (PRV-04) |

Fixed rules without a parameter: hide-on-request is executed within 24 hours (GAM-05, GMA-03); the transfer notice to a nominated donor goes out within 3 days of the export (ZRU-547 Art. 31, owned by PRA-02); leaderboard periods start at 00:00 of the start date and end at 23:59 of the end date; badge windows end at 23:59 of their last day. The Faxriy thresholds, the award day and the regular-donor window are rule-profile parameters (16.13).

### 16.11 Trust and moderation (section 13)

| Parameter | Default | Effect | Basis |
|---|---|---|---|
| `report.review_sla_hours` | Urgent 4 at any time; standard 2 working days | Breach escalates to the platform admin | Proposed |
| `report.escalation_followup_working_days` | 10 | Reminder Task to the owner | Proposed |
| `report.reopen_window_days` | 30 after `dismissed` | Later evidence opens a new item | Proposed |
| `report.archive_after_days` | 365 after the end state, unless on legal hold | `→ archived` | Proposed (PRV-04) |
| `sanction.review_sla_working_days` | 2 | Breach escalates to the platform admin | Proposed |
| `sanction.ladder_window_days` | 180, rolling | Older reliability events stop counting | Proposed (SAF-04 sets the thresholds) |
| `sanction.warning_memory_days` | 180 | Warning `→ expired` | Proposed |
| `sanction.cooling_off_days` | 14 | `→ expired` | Proposed |
| `sanction.suspension_days` | 30 by default, set per reason code | `→ expired` | Proposed |
| `appeal.request_window_days` | 7 after the rejection or removal | Later appeals refused | Aligned with `request.resubmit_window_days` |
| `appeal.window_days` | 30 after the decision notice | Later appeals refused | Proposed |
| `appeal.request_decision_hours` | Urgent requests 2 at any time; standard requests 2 working days | Breach escalates to the platform admin (TRS-02) | Proposed |
| `appeal.decision_working_days` | 18, with the acknowledgement at once and within 3 working days at the latest | Breach escalates to the platform admin | OD-12 default (NHSBT values) |
| `appeal.needs_info_timeout_hours` | 168 (seven days); 6 for urgent requests | `needs_info → expired` | Proposed |
| `appeal.archive_after_days` | 365 after the end state | `→ archived` | Proposed (PRV-04) |

### 16.12 Stock, shortage and broadcast (section 14)

| Parameter | Default | Effect | Basis |
|---|---|---|---|
| `need_level.stale_after_hours` | 72 without a stock update | `→ unknown` | Proposed (covers a Friday-to-Monday gap) |
| `need_level.stale_reminder_hours` | 48 after the last update | Reminder to inventory staff | Proposed |
| `need_level.manual_valid_hours` | 72, renewable | Back to the derived level, or `unknown` without fresh data | Proposed |
| `shortage.approval_sla_hours` | Centre and regional scope 2 working hours; national scope and mass-casualty 2 hours at any time | Unanswered `→ cancelled` | Proposed |
| `shortage.max_duration_days` | Centre 7, regional 14, national 30, mass-casualty 3 | `→ expired` unless renewed | Proposed |
| `shortage.expiry_reminder_hours` | 24 before the expiry | Notice to the declarer | Product default |
| `shortage.escalation_prompt_hours` | 48 at the highest level with responses below the target | Task to the regional coordinator (V1) or the platform admin | Proposed |
| `shortage.reopen_window_hours` | 72 | After it a new declaration is needed | Proposed |
| `shortage.outcome_window_days` | 14 after the end | Outcome report final | Aligned with `event.attribution_window_days` (SHD-07) |
| `broadcast.approval_timeout_hours` | 24; 2 for shortage appeals and call-ups | `pending_approval → expired` | Proposed |
| `broadcast.first_stage_percent` | 10 | Share of the audience in the first stage | Proposed |
| `broadcast.stage_interval_minutes` | 30 | Time between stages | Proposed |
| `broadcast.latest_send_hours` | 24 after the scheduled time unless the author sets an earlier one; a request alert ends with the request's live states | `scheduled` or `paused` `→ expired` | Proposed |
| `broadcast.response_window_days` | 14 | Response attribution closes | Aligned with `event.attribution_window_days` (SHD-07) |
| `broadcast.archive_after_days` | 180 after `completed` | `→ archived` | Proposed (PRV-04) |

Contact-budget caps, quiet hours and digest schedules are SHD-08 configuration edited in CFG-05; they are neither lifecycle parameters nor rule-profile parameters.

### 16.13 Rule-profile parameters that the machines read

The values of these parameters live only in 01-domain-rules.md; this table says where each machine reads them.

| Parameters | Read by | 01-domain-rules section |
|---|---|---|
| `interval.*`, `cap.*`, including `interval.undercollected_counts_as_donation` | Next-eligible dates (section 8.2); under-collected records (section 7.1) | §3.3, §3.4 |
| `eligibility.age.routine_max_years`, `eligibility.age.physician_approval_max_years`, `eligibility.age.physician_approval_validity_months` | `donor_status.age_limit_reached` and the flag `age_approval_needed` (section 8.1) | §4.1 |
| `eligibility.lapsed_after_months` | The donor-status flag `lapsed` (section 8.1) | §4.1 |
| `deferral.low_hb_min_days`, `deferral.apheresis_labs_min_days`, `deferral.alt_min_days` | Until-normalised deferral ends (section 8.3) | §5.3 |
| `result.indeterminate_retest_after_days`, `result.alloantibody_retest_after_days`, `result.positive_contact_task_due_working_days` | Retest and contact Tasks (sections 7.3, 8.3) | §5.3, §8.2 |
| `quarantine.plasma.source_donations`, `quarantine.plasma.retest_sample_min_days_after_donation`, `quarantine.plasma.recall_reminder_days`, `quarantine.plasma.decision_deadline_days` | The processing flag `plasma_held` and plasma recall (section 7.3) | §9.2 |
| `adverse.observation_minutes`, `adverse.serious_min_grade`, `adverse.serious_notify_lead_hours` | Observation and serious-event notices (sections 7.1, 7.4) | §14.2, §14.4 |
| `aftercare.reaction_check_day`, `aftercare.self_report_window_days`, `aftercare.illness_report_window_days` | Day-3 check, reaction self-reports and post-donation illness reports (sections 7.1, 7.4) | §14.4 |
| `recognition.regular_donor.min_donations_count`, `recognition.regular_donor.window`, `recognition.regular_donor.counts_paid`, `recognition.regular_donor.counts_replacement` | Counting rules and regular-donor status (sections 7.5, 12.3) | §12.1 |
| `recognition.faxriy.whole_blood_count`, `recognition.faxriy.component_count`, `recognition.faxriy.mixed_counting`, `recognition.faxriy.awarded_once`, `recognition.faxriy.award_day`, `recognition.faxriy.reward_brv_multiple`, `constant.brv_uzs` | Faxriy progress (section 12.4) and the award-day ceremony lists (section 12.5) | §12.2 |

## 17. Open items and owners

Values and rules of this document that are not settled, with the default PRDs assume and the owner who confirms or changes it. Rows of 04-open-decisions-register.md (OD-nn) and confirmation items of 01-domain-rules.md §17 (CNF-nn) are referenced, not repeated. The open items owned through this document carry the local IDs OI-nn; cite one as [02 §17 OI-09]. A PRD that relies on an item links its row and states the default as a parameter, a setting or a flag, so that the owner's decision changes configuration rather than the PRD.

### 17.1 Items owned through this document

| ID | Item | Default assumed | Owner | Sections |
|---|---|---|---|---|
| OI-01 | Request timers and limits, including the seeded `request.max_live_per_account` and `request.pledge_notice_daily_cap` | Section 16.1 | REQ-03 (limits), MOD-01 and MOD-07 (moderation and escalation), RSP-05 (alert widening), SHD-04 (the rest) | 3.5, 16.1 |
| OI-02 | Pledge timers and the seeded open-pledge cap `pledge.max_open_per_donor` | Section 16.2 | RSP-03, RSP-04, MOD-03 | 4.3, 16.2 |
| OI-03 | Replacement-case timers | Section 16.3 | SHD-06 with MOD-02 | 5.3, 16.3 |
| OI-04 | Appointment and walk-in intent timers | Section 16.4 | APT-02, APT-03, APT-04, APT-07, SCH-03, SCH-04 | 6.4, 16.4 |
| OI-05 | Attendance cut-off and close-out reminders | Section 16.5 | DNR-04 with RPT-05 | 7.1.3, 16.5 |
| OI-06 | Verification timers and the unclaimed-record retention | Section 16.5 | SHD-05, DNR-08, GMA-08, DNR-07 with PRV-04 | 7.2.3, 16.5 |
| OI-07 | Processing and adverse-reaction timers | Section 16.5 | DEF-02, LCY-04, DNR-05 | 7.3.3, 7.4.3, 16.5 |
| OI-08 | Donor-status, deferral and identity-review timers | Section 16.6 | DPR-02, LCY-02, DEF-01, ELG-01, ACC-03 | 8.1.3, 8.3.3, 8.4.3, 16.6 |
| OI-09 | Merge windows: one dispute window and one reversal window for every merge of duplicate accounts | `account.merge_dispute_days` and `account.merge_reversal_days` (section 16.8), which section 8.4 also uses | USR-02 | 8.4.3, 10.1.3, 16.8 |
| OI-10 | Centre, site and mobile-unit timers | Section 16.7 | CTR-02, ONB-01, ONB-03 | 9.1.3, 9.2.4, 16.7 |
| OI-11 | Account security, deletion, pre-member, phone and Telegram timers | Section 16.8; the deletion cooling-off checked by legal against the statutory term | ACC-02, ACC-05, ACC-06 with PRA-02, LCY-05 | 10.1.3, 10.2.5, 16.8 |
| OI-12 | Role-assignment timers, recertification and break-glass | Section 16.8 | ACC-08, PRA-06, USR-03 | 10.3.3, 16.8 |
| OI-13 | Drive-request and event timers | Section 16.9 | DRV-01, DRV-02, SHD-07, GRW-04, GRW-05 with PRV-04 | 11.1.3, 11.2.3, 16.9 |
| OI-14 | Recognition timers, the seasonal claim-deadline seed and the display names "Steadfast" and "Tireless" | Section 16.10; tier names as section 12.2 | GAM-02 to GAM-07, GMA-01 to GMA-04, RPT-03 | 12, 16.10 |
| OI-15 | Faxriy nomination cut-off and consent windows | 1 April; section 16.10 | Ministry of Health through GMA-04 | 12.4.3, 16.10 |
| OI-16 | Trust timers, sanction ladder windows and appeal terms other than the OD-12 seed | Section 16.11 | TRS-01, SAF-04, USR-04, TRS-02 | 13, 16.11 |
| OI-17 | Need-level, shortage and broadcast timers and the shortage level scale (three levels modelled on NHSBT) | Section 16.12; section 14.2 | STK-02, OUT-03, CNT-03, CNT-05, NTF-05 | 14, 16.12 |
| OI-18 | Identity level 1 as the gate for pledging, platform documents and Faxriy counting | Level 1 (rule C-5; section 8.4) | ACC-03 and ACC-07 (00-glossary-and-roles.md §6.2 PR-1) | 7.5, 8.4, 10.2.3 |
| OI-19 | A multicomponent procedure counts once for every counter | One count (rule C-3); Faxriy treatment under CNF-54 | GAM-02, GAM-06 | 7.5 |
| OI-20 | Exclusion of the donation whose result permanently excluded the donor | Rule C-4 | RBTC and Ministry of Health (CNF-53, CNF-54) | 7.5 |
| OI-21 | Paid donations excluded from team tallies | Excluded, following the OD-03 leaderboard default | GRW-02 with the OD-03 owners | 7.5 |
| OI-22 | A configuration change never demotes a tier | No demotion until the ledger moves the donor | GMA-02 | 12.2.2 |
| OI-23 | Need-level floor of `needed` while a shortage declaration is active | Floor applies | STK-02 with OUT-03 | 14.1.2 |
| OI-24 | Mass-casualty emergencies declared by the platform admin with two-person approval | As section 14.2.2, invariant 6 | CNT-05 with NTF-05 | 14.2.2 |
| OI-25 | Cascade effects marked (proposed) in section 15: requests and plans during a suspension or ban, team and event handling, sanctions after a merge | As section 15.2 | USR-04 and SAF-04, ACC-06, GRW-02, USR-02 | 15.2 |

### 17.2 Decisions and confirmations owned elsewhere

| Reference | What the machines assume | Sections |
|---|---|---|
| OD-01 | Cross-centre crediting allowed with hospital consent; crediting centre on the ledger; case centre notified | 4, 5, 7.1 |
| OD-02 | Replacement donations count toward regular-donor status, flagged for review (`includes_replacement`) | 5.2, 7.5, 12.3 |
| OD-03 | Paid donations in the ledger with the paid chip, out of tiers, leaderboards and Faxriy counts | 7.5, 12 |
| OD-04 | Private plasma centres: profile only unless licensed | 9.1, 14.1, 14.2 |
| OD-05 | Other centres see existence, class and end date of a deferral, else "deferred, contact issuing centre" | 7.1, 8.1, 8.3 |
| OD-06 | After-hours chain: on-call centre moderator, regional coordinator, platform moderator | 3.1, 3.5 |
| OD-07 | Desk-authored requests approved on creation; department auto-approval per centre | 3 |
| OD-08 | Quota stored in units; donors needed shown | 3.2, 5 |
| OD-09 | Tiered consent; health-data consent at the first visit or through OneID | 7.1, 8.4 |
| OD-10 | Plasma quarantine with the 120/150/170-day recall schedule | 7.3 |
| OD-12 | Appeal and complaint terms seeded with NHSBT-style values | 13.3 |
| OD-13 | System-of-record stance per centre decides whether the processing chain is used | 7.3, 9.1 |
| OD-14 | Operators and processors per data set | 10, 15 |
| CNF-12, CNF-14 | Under-collected donations start intervals; rolling 365-day "per year" window | 7.1, 8.2 |
| CNF-18, CNF-19 | Upper-age rules; lapse after 24 months | 8.1 |
| CNF-33 | Confidentiality class of every deferral code | 8.1, 8.3 |
| CNF-39 | Lifting a permanent deferral entered in error | 8.3 |
| CNF-46, CNF-47 | Positive-result contact; exclusion reports to the Unified Donor Centre made by the centre | 7.3, 8.3 |
| CNF-48, CNF-49 | Plasma quarantine parameters and source donations | 7.3 |
| CNF-53, CNF-54, CNF-55 | Regular-donor counting; Faxriy counting; state certificates of I, II and III degree | 7.5, 12.3, 12.4, 12.5 |
| CNF-61 to CNF-65 | Adverse-reaction taxonomy, serious-event reporting, reaction rules and report windows | 7.1, 7.4 |
