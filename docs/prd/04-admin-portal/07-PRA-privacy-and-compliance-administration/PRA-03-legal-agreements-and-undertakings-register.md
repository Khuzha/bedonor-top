# PRA-03 — Legal agreements and undertakings register

| Field | Value |
|---|---|
| Feature ID | PRA-03 |
| Portal | Admin Portal |
| Area | Privacy and Compliance Administration |
| Priority | MVP |
| Status | Draft |
| Depends on | ACC-07, LOC-03 |
| Related | ACC-08, ONB-01 (depend on this feature); ACC-05, ACC-06, CTR-02, CTR-05, ONB-04, ONB-06, MOD-07, USR-02, USR-03, PRA-01, PRV-03, LOC-01, LOC-02, NTF-01, NTF-03, CFG-03, CFG-07; V1: ACC-09, HOS-02, DRV-04, DRV-08, USR-05, PRA-02, PRA-05, PRA-06, PRV-04, LOC-04 |

## 1. Summary

PRA-03 is the platform operator's register of the legal commitments behind every non-donor access to Bedonor. It holds two families of versioned documents in Uzbek (Latin and Cyrillic), Russian and optionally English. **Agreements** are accepted by a centre's authorised signatory [00 §4.4] on the centre's behalf: at MVP, the platform terms for blood centres and the data-processing and joint-operator agreement that puts the `OD-14` allocation of operator roles into a contract. **Undertakings** are the per-role confidentiality and acceptable-use commitments [00 §2.12 Undertaking] that every staff, regional, hospital, organisation-roster and volunteer-roster user accepts for themselves. A compliance officer drafts each version against mandatory topics, a second person approves it with the legal sign-off attached, and it takes effect after a dated notice. Holders who have not accepted then lose access through those roles [00 §4.7 SG-5]; centres instead get a grace period, and only a person decides on suspension. Every answer is an immutable, exportable entry proving who accepted which exact text, in which language, how and when. The feature serves station directors [00 P8], staff [00 P6, P7, P10] and administrators facing inspections [00 P9]. Comparable practice: Vitalant opens its drive-coordinator portal only after a confidentiality agreement is signed; Canadian Blood Services' team champions sign a code of conduct; OneID admits operators only under an agreement [03 §4].

## 2. Goals and non-goals

- **Goals:** zero actions committed through a staff-tier or partner-tier role whose holder was not `current` (section 5.4), checked monthly on a sample of ACC-07 decision records; zero centres reaching `centre.active` without every applicable agreement `current`, and none suspended by a timer; at least 90% of holders accept a new undertaking before it takes effect, and 95% of centres re-accept within the grace; every version in force legally signed off, second-approved and complete in its required languages; any acceptance evidenced in under 5 minutes.
- **Non-goals** (owner): end-user terms, privacy notices, consent texts and the consent log (PRA-01, PRV-01); the application and its acceptance request (ONB-01); suspension, reinstatement and closure decisions (CTR-02); invitations and `role_assignment` transitions (ACC-08); the access decision (ACC-07); step-up (ACC-05); grant screens (ONB-04, USR-03); organisation and hospital verification (USR-05, HOS-02, V1); breaches and recertification (PRA-05, PRA-06, V1); the retention schedule (PRV-04, V1); data-subject requests (ACC-06, PRA-02); the legal wording (legal).

## 3. Users and roles

| Actor | What they do in PRA-03 |
|---|---|
| `compliance_officer` [00 §4.3] | Drafts versions and settings, records paper agreement acceptances, voids entries, extends a grace once, searches and exports ([00 §4.6 M56] full) |
| Second approver: another `compliance_officer`, or a `super_admin` (proposed, Q-3) | Approves versions, cancellations and voids; only a `super_admin` approves urgent versions |
| Authorised signatory (`centre_admin` with the designation [00 §4.4]) | Accepts or declines agreements for the centre: through ONB-01 at application, here afterwards |
| `centre_admin` | Reads the centre's agreements and its staff's standing; downloads the centre's copies (M56 read; download proposed, Q-4) |
| Staff-tier holders (centre and ADM roles; `regional_coordinator`, `hospital_dept_user` from V1); partner-tier holders (`org_lead`, `event_volunteer`, V1) | Accept or decline their roles' undertaking for themselves (ACC-07 BR-6) |
| `platform_admin` [00 P9], `super_admin` | Read standings and the register (M56 read); `platform_admin` receives overdue Tasks and decides suspension in CTR-02 |
| `support_agent` [00 P10] | Sees "undertaking pending" as a block reason (M42); no register access |
| `system` | Takes versions into effect, computes standings, reminds, runs the consistency check |

## 4. User stories

1. As a station director [00 P8], I want to read the agreements in my language on my phone and accept with a code, so that my station joins without travelling to Tashkent.
2. As a director, I want notice and a grace period for a new agreement version while the old one still governs, so that blood work never stops over paperwork.
3. As a registrar [00 P6] or a physician working at two stations [00 P7], I want to accept an updated undertaking once, from the staff bot, in a minute, so that my work is not interrupted.
4. As a compliance officer, I want topic-checked, second-approved versions and an export of who accepted which exact text, so that I can answer an inspection the same day.
5. As a centre administrator, I want to know the day before who has not accepted, so that nobody on tonight's on-call rota is blocked at midnight.
6. Unhappy paths: a staff member declines and sees what happens to their access; a director without internet signs a sealed paper form; when a centre's grace ends, a platform administrator, not a timer, decides; an entry recorded in error is voided without erasing the trail.

## 5. How it works

### 5.1 Entry points

Admin Portal "Compliance › Agreements and undertakings"; the undertaking step of an ACC-08 invitation; the ACC-07 interstitial "Accept the updated undertaking" (ACC-07 S1); notices in the staff bot (ONB-06), the bot for partner-tier holders (V1), email or SMS, each linking to the acceptance page; the ONB-01 signatory page (ONB-01 S3); Blood Center Portal "Agreements" with its banner; "My agreements and undertakings" in every account menu; Admin Portal Tasks.

### 5.2 Main flow

An updated centre staff undertaking, accepted by Nodira [00 P6]:

1. The compliance officer starts a version of "Centre staff undertaking" (`config_change: → draft`), edits texts, summary and change note, maps the mandatory topics, attaches the legal sign-off and sets an effective date allowed by BR-8.
2. "Submit for approval": `config_change: draft → pending_approval`; checkers get a Task.
3. A checker who neither made nor edited the version compares it with the version in force and approves with step-up: `config_change: pending_approval → scheduled`; the texts freeze (BR-7).
4. Holders of the mapped roles are told and may accept in advance; reminders follow; the day before the effective date, granting administrators get the list of staff who have not answered, with that night's on-call `centre_moderator`s (MOD-07) marked (BR-28).
5. Nodira opens the staff bot link, reads the summary, change note and full text in Uzbek Latin, ticks "I have read the full text", taps "Accept" and confirms a one-time code; the entry reads "effective from DATE" and she can download a copy (BR-11, BR-12, BR-15).
6. At 00:00 Asia/Tashkent on the effective date `system` runs `config_change: scheduled → active` (the previous version becomes `superseded`), and ACC-08 runs `role_assignment: active → blocked` with `undertaking_not_accepted` for holders who are not `current` (BR-17).
7. A colleague who had not answered meets "Accept the updated undertaking" at her next action; on acceptance ACC-08 runs `role_assignment: blocked → active`.

### 5.3 Alternative flows

- **A1 Agreement version.** As steps 1 to 3, with `legal_document.agreement_notice_days`; the signatory accepts for the centre, otherwise the centre becomes `awaiting_reacceptance` with its work unchanged, then `overdue` (BR-20).
- **A2 Onboarding.** ONB-01 BR-5 shows the agreements applicable to the declared facility type and records the answer here; it comes into force at `centre: pending_verification → onboarding` (BR-19).
- **A3 Declines** by an invitee, a holder or a signatory (BR-18, BR-20). **A4 Paper agreement** (BR-14). **A5 Editorial, urgent and cancelled versions** (BR-4, BR-8, BR-9). **A6 Changes at a centre:** facility type, stance or applicability (BR-21); signatory or authority (BR-22).
- **A7 Partner tier (V1).** `org_lead` and `event_volunteer` accept with step-up before roster access; DRV-04 and DRV-08 BR-14 read the standing.

### 5.4 States and transitions

Versions use `config_change`, which CFG-03 proposes (its open question 1) and CFG-05, CFG-07 and LOC-01 already use; PRA-03 adds no state (Q-9). Re-acceptance and urgency are attributes of a version. Rejection, withdrawal and cancellation codes come from the CFG-07 family `config_change_decision`.

| State | Meaning here | Allowed transitions | Who or what triggers | Side effects |
|---|---|---|---|---|
| `config_change.draft` | Being written; one open change per document | → `pending_approval`; discarded by the maker or after `legal_document.draft_expiry_days` without an edit | `compliance_officer`, `system` | Notify maker on discard [personal, T] |
| `config_change.pending_approval` | Read-only, awaiting a checker | → `scheduled`; → `active` (editorial); → `rejected`; → `withdrawn` | Checker, maker | Task; reminder after `legal_document.approval_reminder_working_days` [personal, T] |
| `config_change.scheduled` | Approved and frozen; advance answers open | → `active` at 00:00 of the effective date; → `cancelled` until 23:59 of the day before | `system`; `compliance_officer` with a checker | Notices (section 9) |
| `config_change.active` | In force; one per document | → `superseded` | `system` | Standings recomputed; BR-17, BR-20 |
| `config_change.superseded` | Kept for evidence and copies | None | `system` | — |
| `config_change.rejected`, `config_change.withdrawn`, `config_change.cancelled` | No effect | None; "Copy to a new draft" | As above | Notify maker [personal, T]; on cancellation advance answers void [personal, T] |

Machines read or triggered through their owners, without new states ([00 §5.5] RF-3): `role_assignment` [02 §10.3], where ACC-08 runs `active → blocked`, `blocked → active` and `invited → cancelled` and sets the start state of direct grants; `centre` [02 §9.1], where CL-1 and the go-live gate read the standing, a `platform_admin` may run `centre: active → suspended` with `agreement_not_in_force`, and `centre: → closed` or `centre: onboarding → listed` end the centre's agreements; `account` [02 §10.1], where only `account.active` holders answer.

Standings are computed values, not lifecycle states:

| Standing | Of | Meaning |
|---|---|---|
| `current` | Person, per undertaking document | Accepted the version in force, or an earlier version after which no version requiring re-acceptance has taken effect |
| `outdated` | Person | Accepted only a version since superseded by one requiring re-acceptance, and has not answered that one |
| `declined` | Person | The last answer to the version in force is a decline |
| `none` | Person | Never accepted the document |
| `current` | Centre, per applicable agreement | The signatory, or a recorded paper form, accepted the version in force or a later one |
| `awaiting_reacceptance` | Centre | A version requiring re-acceptance is in force and not accepted; the previously accepted version governs; inside the grace |
| `overdue` | Centre | The grace has ended; the previous version governs until a person decides |
| `none` | Centre | Nothing in force yet (application) |
| `ended` | Centre | `centre.closed`, `centre.archived`, or onboarding withdrawn to `centre.listed` |

An answer to a scheduled version shows "Accepted in advance" or "Declined in advance" and counts from its effective moment.

### 5.5 Screens and key UI elements

- **S1 Documents (Admin Portal).** Family, title, applicability or roles, languages, version in force, scheduled version, coverage ("412 of 430 holders current"); "New version", "View register", "Settings" (section 6 parameters, changed under BR-7). Empty: "No documents in force: invitations and applications are closed" (BR-27).
- **S2 Version editor.** Language tabs with translation status, text, summary, change note, re-acceptance ("Not required: editorial change only" asks for confirmation), urgent switch (undertakings), effective date with the earliest allowed, topic map, applicability, sign-off; "Submit for approval" disabled with reasons ("Topic UT-4 not mapped"); "Not saved, retry" (DP-1).
- **S3 Approval.** Side-by-side comparison per language with changed clauses highlighted; "Approve" (step-up); "Reject" with code and comment; "Waiting for a second approver" for the maker and editors.
- **S4 Acceptance page (every portal; bot links open it).** "You accept for yourself" or "You accept on behalf of FACILITY as its authorised signatory"; version, effective date, switcher limited to the version's languages; summary, change note, full text; "I have read the full text"; "Accept" (step-up); "I do not accept" with optional note; "Download a copy (PDF)"; "Print for signature" for signatories. States: "You accepted version N on DATE"; "A newer version has been published; please read it"; "Not saved, try again"; offline "You can accept when you are back online".
- **S5 Blood Center Portal "Agreements".** Agreements with standing, version, signatory, date and channel; banner with the grace end while `awaiting_reacceptance` or `overdue`; copies; staff list with undertaking standing, no contact data; "Review and accept" for the signatory.
- **S6 My agreements and undertakings.** Own entries and copies; pending versions; editorial updates as "Updated text, no action needed".
- **S7 Register (Admin Portal).** Filters (document, version, party, centre, region, role, channel, standing, dates); entry detail with copy and scan; "Record paper acceptance", "Void entry", "Extend grace", "Export"; the centre panel used in CTR-02 shows standing, grace end, signatory and authority end date.

Acceptance happens on the Blood Center Portal (centre staff, signatories), the Admin Portal (platform roles; regional coordinators from V1), the web portal and mini app (hospital department and roster undertakings, V1), and on paper for agreements only; the staff bot and SMS carry notices and links, never the acceptance itself.

## 6. Business rules

**Documents and versions**

- **BR-1 Families.** Agreements bind a party through its authorised person: centres at MVP; organisations and hospitals from V1 if ACC-09 or HOS-02 require it (Q-7). Undertakings bind a person before they use a role. Each document has a key, family, titles, party type, applicability (agreements: CTR-01 facility types and `OD-13` stances; undertakings: role keys), required languages and mandatory topics. PRA-01's end-user texts never live here.
- **BR-2 Seed.** Seeded configuration [00 §2.15 Seeded configuration], with first versions approved under BR-7 and legally signed off before launch:

| Key | Family | Applies to | From |
|---|---|---|---|
| `centre_platform_terms` | Agreement | Every centre facility type | MVP |
| `centre_data_agreement` | Agreement: data processing and operator roles under the `OD-14` default | Every centre facility type and stance | MVP |
| `undertaking_centre_staff` | Undertaking | `centre_registrar`, `centre_nurse`, `centre_physician`, `centre_lab`, `centre_inventory`, `centre_moderator`, `centre_coordinator`, `centre_admin` | MVP |
| `undertaking_platform_staff` | Undertaking | `super_admin`, `platform_admin`, `platform_moderator`, `support_agent`, `compliance_officer`; `platform_analyst` from V1 | MVP |
| `undertaking_regional` | Undertaking | `regional_coordinator` | V1 |
| `undertaking_hospital_department` | Undertaking | `hospital_dept_user` | V1 |
| `undertaking_organisation_roster` | Undertaking | `org_lead` | V1 |
| `undertaking_event_volunteer` | Undertaking in plain language | `event_volunteer` | V1 |

V1 documents arrive with the release that makes their roles grantable (ACC-07 BR-4). A variant, for example for private plasma centres under `OD-04`, is a separate document with narrower applicability.

- **BR-3 One undertaking per role.** Each partner-tier and staff-tier role (ACC-07 BR-6) maps to exactly one document at a time; roles may share one. A role whose document has no version in force cannot be invited or granted: ACC-08, ONB-04 and USR-03 refuse with "No undertaking in force for this role". Mapping changes are made in a version of the receiving document.
- **BR-4 Version content.** Number; texts of up to 60,000 characters per language; a plain-language summary, required for undertakings (up to 8 points and 800 characters) and labelled "Summary for convenience; the full text applies"; a change note from version 2 (up to 1,500 characters); re-acceptance "Required" (default) or "Not required", only for spelling, formatting or translation fixes that keep the meaning; effective date; topic map; legal sign-off (reviewer, position, date, PDF up to 10 MB). Texts hold no personal data or contacts except the operator's official ones. At approval each text is frozen with a 12-character integrity code (proposed) that changes with any character; an approved version is never edited.
- **BR-5 Mandatory topics.** Submission needs every topic of the family mapped to a clause of the uz-Latn text; the checker confirms the map; dropping a topic needs a recorded legal reason.

| Family | Topics |
|---|---|
| Platform terms | PT-1 parties, INN, signatory's authority; PT-2 services and centre obligations (accurate profile, hours and need levels, moderation in its hours, removal of leavers' roles, CTR-05 policy); PT-3 licence to publish centre content (ONB-02, PUB-03); PT-4 acceptable use (no payment requests, no directed-donation promises); PT-5 medical decisions stay with the centre physician ([02 R-11]); PT-6 suspension and closure (CTR-02); PT-7 amendment, notice and grace (BR-20); PT-8 termination: records kept under Ministry of Health Regulation 2556 (registered 15.01.2014, amended 2016 and 2022) Art. 17 stay with the centre, documents stay verifiable (PUB-10); PT-9 Uzbek law, disputes, binding language |
| Data agreement | DA-1 operator per data set (`OD-14`); DA-2 instructions for data processed for the centre (donor records where Bedonor is the system of record, `OD-13`; documents in its name; content-free health notices); DA-3 use of centre records for donor services under the donor's consent; DA-4 cross-centre deferral visibility (`OD-05`); DA-5 processors annex, changed only by a new version; DA-6 security, undertakings, access reviews, audit; DA-7 breach notification, including to the State Personalization Center (PRA-05); DA-8 data-subject requests and transfer notices (Personal Data Law ZRU-547 (2019) Art. 31); DA-9 retention and deletion at termination; DA-10 data location and the State Register filing (ZRU-547 Arts. 27-1, 31); DA-11 medical secrecy (Health Law 265-I Art. 45); DA-12 legacy imports (DNR-07) |
| Undertakings | UT-1 access only for the role's tasks and scope; UT-2 confidentiality and medical secrecy, surviving the end of access; UT-3 no copying, photographing or exporting personal data ([00 §4.7 SG-8]); UT-4 no shared accounts, codes, second factor or bot sessions, lost phones reported at once; UT-5 contact only through platform channels; UT-6 conflicts declared (ACC-07 BR-19, BR-20); UT-7 no money, gifts or favours (SAF-01); UT-8 incidents reported; UT-9 audit notice (PRV-03, PRA-06); UT-10 consequences. Volunteers: UT-1 to UT-5, UT-7 and UT-8 in plain language |

- **BR-6 Languages.** Required: uz-Latn, uz-Cyrl and ru; only uz-Latn and ru for the platform staff undertaking (the platform surfaces of LOC-01 BR-1). English optional; Karakalpak optional from V1 (LOC-04). Required texts must be `approved` in the LOC-03 content model (LOC-01 statuses); uz-Cyrl may start from LOC-02 transliteration but is reviewed. A required text `missing`, `unreviewed` or `stale` blocks submission. Legal texts never fall back within a page or change with the display orthography (LOC-01 BR-18); texts other than uz-Latn state that the uz-Latn text prevails (Q-2).
- **BR-7 Maker and checker.** Only a `compliance_officer` makes or edits versions and settings ([00 §4.6 M56]). The checker, another `compliance_officer` or a `super_admin` (Q-3) who neither made nor edited the version, approves exactly that version with step-up; urgent versions need a `super_admin`. With no eligible checker the version waits ("No second approver available") and the `super_admin`s get a Task (ACC-07 BR-21). Rejections, withdrawals and cancellations carry a `config_change_decision` code (CFG-07).
- **BR-8 Effective dates.** Calendar dates effective at 00:00 Asia/Tashkent ([02 R-5]), never before approval. With re-acceptance required: no earlier than `legal_document.agreement_notice_days` (agreements) or `legal_document.undertaking_notice_days` (undertakings) after the approval day; an urgent undertaking, with a justification of 20 to 1,000 characters, from the first 00:00 after approval; agreements are never urgent. Editorial versions: at approval or a later date.
- **BR-9 One open change.** At most one version per document in `config_change.draft`, `config_change.pending_approval` or `config_change.scheduled`. A scheduled version may be cancelled, with a checker, until 23:59 of the day before its effective date; its advance answers become void and their givers are told. Dates are never edited: cancel and copy.

**Acceptance**

- **BR-10 Who answers.** Undertakings: only the person who holds or is invited to a mapped role, signed in to their own `account.active` account; nobody answers for another person (ACC-07 BR-23). Agreements: only the authorised signatory, through ONB-01 at application or through a usable `centre_admin` assignment carrying the designation with an in-date authority document (ONB-01 BR-17 (c)), also while the centre is `centre.suspended` (proposed extension of ACC-07 BR-17, Q-4); or a `compliance_officer` recording the signatory's paper form (BR-14).
- **BR-11 How.** One language at a time, chosen among the version's languages and opening in the interface language or the first available in `loc.fallback_chain.<locale>` (LOC-01). "Accept" needs "I have read the full text" ticked and a step-up one-time code (ACC-05); "I do not accept" takes an optional note of up to 500 characters. Nothing shows as accepted before the entry is confirmed (DP-1); repeating an answer adds nothing.
- **BR-12 Entry.** Each answer writes an immutable entry: reference ("LA-" and 8 digits, proposed); document, version, integrity code, language; answer and note; account and full name (Familiya Ism Otasining ismi); the roles and scopes held or invited (undertakings), or the centre's legal name, INN, application reference and the signatory's basis with its end date (agreements); channel (Blood Center Portal, Admin Portal, web portal, mini app or paper, marked "opened from the staff bot" where so); method (step-up code or paper); time in Asia/Tashkent; "effective from DATE" for advance answers; paper details (BR-14).
- **BR-13 Coverage.** An undertaking acceptance covers every role mapped to the document, in every scope and for later grants, until a version requiring re-acceptance takes effect. An agreement acceptance binds the centre, not the signatory, and survives a change of signatory (ONB-01 BR-17 (b)). An agreement acceptance is never the signatory's own undertaking, and an undertaking never binds a centre.
- **BR-14 Paper agreements.** Agreements only, recorded only by a `compliance_officer` from a scan of the form printed from S4 or sent by support, which carries a form reference ("LF-" and 8 digits, proposed), facility, signatory and versions with integrity codes. The officer checks signature and seal, enters the signature date (not before issue, not after recording), checks the signer against the designation or an in-date authority document, and confirms the form by calling the facility's official number from CTR-01, never from the form; an unconfirmed form is refused and reported to the `platform_admin`s. A form for a superseded version is recorded for that version (BR-19). Undertakings have no paper route.
- **BR-15 Copies.** Each person downloads PDF copies of their entries, and each `centre_admin` those of the centre's agreements (Q-4), in the accepted language with the entry details and integrity code; a later copy shows exactly the accepted text.

**Standing and effects**

- **BR-16 Person standing.** Computed as in section 5.4; ACC-07 refuses with `undertaking_pending` unless it is `current` (ACC-07 section 5.2 step 4), including the roster access of an `org_lead` without an assignment (V1).
- **BR-17 An undertaking takes effect.** At the effective moment `system` gives ACC-08 the holders who are not `current`, and ACC-08 runs `role_assignment: active → blocked` with `undertaking_not_accepted` and its side effects (work items back to queues, a Task for an emptied on-call slot). Assignments in `invited`, `blocked` or `suspended` keep their state and need the new version before use. Acceptance lets ACC-08 run `role_assignment: blocked → active` when no other precondition has lapsed; earlier commits stand ([02 §10.3.2] invariant 6).
- **BR-18 Grants and declines.** ACC-08's undertaking step shows the version in force, or the scheduled one once approved. A direct grant starts in `role_assignment.active` when the holder is `current`, otherwise in `role_assignment.blocked` ([02 §10.3]). A decline at invitation lets ACC-08 run `role_assignment: invited → cancelled` with `invitation_declined`; a holder's decline keeps the covered assignments blocked and gives each granting administrator a Task with the note.
- **BR-19 Centre standing.** Computed as in section 5.4; the centre's overall standing is that of its worst agreement. An application acceptance comes into force at `centre: pending_verification → onboarding`; if the application is rejected, lapses or is withdrawn, the entry shows "application not approved" and never comes into force. ONB-01 CL-1 is "Done" only while every applicable agreement is `current`.
- **BR-20 Re-acceptance.** A scheduled agreement version requiring re-acceptance is announced to the signatory and every `centre_admin` of each applicable centre in `centre.onboarding`, `centre.active` or `centre.suspended`, with reminders at `legal_document.reminder_days_before`; the signatory may accept in advance. Unaccepted at the effective date, the centre is `awaiting_reacceptance`: the previous version governs, work is unchanged, a banner shows and reminders follow every `legal_document.agreement_reminder_interval_days`. From 00:00 on the day `legal_document.agreement_grace_days` after the effective date it is `overdue`: Tasks go to the `platform_admin`s and the `compliance_officer`, repeated at that interval until acceptance, suspension or closure. Only a `platform_admin` may run `centre: active → suspended` with `agreement_not_in_force` ([02 §9.1.1]); `system` never does. The `compliance_officer` may extend the grace once per centre and version, by up to `legal_document.agreement_grace_days`, with a 20 to 500 character reason; an `overdue` centre then returns to `awaiting_reacceptance`. A suspended centre that accepts becomes `current` and gets a reinstatement Task in CTR-02.
- **BR-21 Applicability changes.** When a centre's confirmed facility type or stance changes (ONB-01 BR-17), or a version widens an agreement's applicability, each newly applicable agreement becomes `awaiting_reacceptance` with a fresh grace from that day; agreements that no longer apply keep their entries. Newly mapped roles follow BR-17 from the version's effective date.
- **BR-22 Signatory.** A pending re-acceptance follows the designation when ONB-01 BR-17 (b) moves it. While the designation is marked "Authority expired" (ONB-01 BR-17 (c)), or no usable signatory exists, nobody can accept for the centre; the `platform_admin`s get a Task and the grace keeps running.
- **BR-23 Consistency check.** Daily at 02:00 Asia/Tashkent and after each effective moment, `system` checks that no partner-tier or staff-tier assignment is `role_assignment.active` while its holder is not `current`; each one found is blocked through ACC-08 with a Task to the `compliance_officer`.

**Register**

- **BR-24 Corrections.** Entries are never edited or deleted. An entry recorded in error (wrong centre, person, scan or form) is voided by a `compliance_officer` with a reason of 20 to 500 characters and a BR-7 checker; the void shows on the entry, standings recompute and the people named are told.
- **BR-25 Export and reading.** The `compliance_officer` exports CSV rows, or a PDF report annexing the referenced texts, after choosing a purpose (State Personalization Center inspection, Ministry of Health or RBTC inspection, internal audit, legal matter, or other with text). Exports leave out phone numbers, PINFL and document images, carry a watermark with exporter, time and purpose, and are audited with filters and row count. `platform_admin` and `super_admin` read without export; a `centre_admin` reads only its own centre's agreements and staff standing.
- **BR-26 Retention.** Entries, frozen versions and scans are kept while the relationship lasts (any assignment of a covered role, or the centre's agreement) and for `legal_register.retention_years_after_end` afterwards (proposed; PRV-04 from V1), longer under a legal hold (PRV-04, PRA-02). An ACC-06 deletion keeps a person's entries as evidence, and ACC-06 tells them; a USR-02 merge moves entries to the surviving account. At the end of retention entries are reduced to document, version, party type, role and dates.
- **BR-27 Launch gate.** No ONB-01 acceptance request or ACC-08 invitation is sent, and no USR-03 grant made, until the MVP versions of BR-2 are `config_change.active`; the first super administrators and compliance officer, created by ACC-07's bootstrap release (ACC-07 BR-27), accept at their first sign-in.
- **BR-28 Who is told.** Only versions requiring re-acceptance trigger notices: for undertakings, people with an assignment of a mapped role in `invited`, `active`, `blocked` or `suspended`, once per person and document; for agreements, as BR-20 says. People with only `expired`, `revoked` or `cancelled` assignments, and centres in `centre.closed` or `centre.archived`, are not told.

Parameters (proposed for [02 §16] with `config_change`, [00 §5.5] RF-2; Q-9):

| Parameter | Default | Who can change |
|---|---|---|
| `legal_document.agreement_notice_days` (proposed) | 30 days | `compliance_officer` with a checker (BR-7), audited |
| `legal_document.undertaking_notice_days` (proposed) | 14 days | As above |
| `legal_document.agreement_grace_days` (proposed) | 30 days after the effective date | As above |
| `legal_document.agreement_reminder_interval_days` (proposed) | 7 days | As above |
| `legal_document.reminder_days_before` (proposed) | 7 and 1 days before the effective date | As above |
| `legal_document.draft_expiry_days` (proposed) | 60 days without an edit | As above |
| `legal_document.approval_reminder_working_days` (proposed) | 2 working days | As above |
| `legal_register.retention_years_after_end` (proposed) | 5 years (unverified, Q-6) | Legal through the `compliance_officer`; PRV-04 from V1 |
| `role_assignment.invitation_valid_days`, `role_assignment.dormant_days` [02 §16.8] | As [02 §16.8] | Read here; owner ACC-08 |
| `centre.signatory_acceptance_valid_days` (proposed by ONB-01) | 7 days | Read here; owner ONB-01 |

## 7. Data

Visibility: **CO** `compliance_officer`; **R** `platform_admin` and `super_admin`, read; **CA** the centre's `centre_admin`s, own centre only; **Self** the person.

| Field | Type | Required | Validation / allowed values | Notes (personal? visible to whom?) |
|---|---|---|---|---|
| Document | Key (snake_case); family; titles of 3-150 characters per language; party type (`centre`, `person`; `organisation`, `hospital` from V1); applicability; required languages; topics | Yes | BR-1 to BR-6 | Not personal; CO, R; CA for its agreements |
| Version | Number; texts with translation status; integrity codes; summary; change note; re-acceptance; urgent and justification; effective date (DD.MM.YYYY); topic map | Yes | BR-4 to BR-9 | Frozen at approval; readers of the document |
| Legal sign-off | Reviewer name and position; date; PDF up to 10 MB | Yes | Date not after submission | Personal (reviewer); CO, R |
| Change record | Maker, editors, checker; `config_change_decision` code; comment up to 1,000 | System | BR-7 | Personal (staff); CO, R |
| Entry | Reference; document, version, integrity code, language; answer and note; account and full name; roles and scopes, or centre, INN and application reference; signatory basis and end date; channel, method, time; advance flag | Yes | BR-10 to BR-12 | Personal; Self, CO, R; CA for its staff and agreements |
| Paper details | Form reference; signature date; confirmation call noted; recorder; time; scan up to 10 MB | Paper entries | BR-14 | Personal (signature); CO, R |
| Void; grace extension | Reason 20-500; actor; second approver (void); new end date (extension) | When made | BR-20, BR-24 | CO, R; CA sees extensions; a void is told to those named |
| Standing | Computed | System | Section 5.4 | Self (own); CA; CO, R |
| Export record | Exporter, purpose, filters, rows, time | System | BR-25 | CO; audit |

Reference data: role keys and tiers (ACC-07); facility types and the capability policy (CTR-01, CTR-05); centres, states, stances, signatories and applications (CTR-01, ONB-01, ACC-08); the MOD-07 on-call rota; the CFG-07 family `config_change_decision` and the codes `undertaking_not_accepted`, `invitation_declined` and `undertaking_breached` (family `account_access`) and `agreement_not_in_force` and `agreement_ended` (family `facility_status`); LOC-01 locales and statuses; the platform operator's legal identity, still unsettled ([00 §6.1] UV-4). Seeds: the MVP versions of BR-2 and the topics of BR-5, legally reviewed in their required languages before launch, which is the seed ONB-01 assumes.

## 8. Edge cases and error handling

| # | Scenario | Expected behaviour / business handling |
|---|---|---|
| E-1 | Two compliance officers start a version of one document | The second sees the open change and its maker (BR-9) |
| E-2 | One compliance officer and no usable super administrator, or the role vacant | The version waits with a Task; the version in force stays; a `super_admin` grants a successor (USR-03) |
| E-3 | A required text is stale, uz-Cyrl only transliterated, or a text holds a phone number or a person's name | Submission refused, naming the language or clause, unless the contact is the operator's official one (BR-4, BR-6) |
| E-4 | Acceptance at 23:59:59 on the eve of the effective date | Recorded in advance; no block at 00:00; the commit time decides ([02 R-4]) |
| E-5 | The version changes while the page is open | "A newer version has been published; please read it"; nothing recorded ([02 R-4]) |
| E-6 | An on-call `centre_moderator` has not accepted | Listed to the granting administrator the day before; blocked at 00:00; ACC-08 opens the empty-slot Task; MOD-07 escalation continues (BR-17) |
| E-7 | A physician at two stations; a person under two documents (centre staff and, from V1, regional) | One acceptance covers both stations (BR-13); each document is answered separately, with one notice each (BR-28) |
| E-8 | A role added to the catalogue but not mapped | Grants refused (BR-3) |
| E-9 | A break-glass assignment (USR-03) for someone not `current` | It exists as [02 §10.3] says, but ACC-07 refuses its use until they accept |
| E-10 | Holder under identity review, or `account.locked` so step-up fails | May accept once step-up works; access stays unusable while ACC-07 BR-14 applies |
| E-11 | A colleague tries to accept at a shared desk computer | The step-up code goes to the holder's phone; nobody can "accept on behalf" (BR-10) |
| E-12 | Signatory's power of attorney ends, or the signatory is replaced, during the grace | Task to the `platform_admin`s, or the request moves; grace end unchanged (BR-22) |
| E-13 | Grace ends during a regional emergency | `overdue` with no automatic effect; a `platform_admin` may wait, or the `compliance_officer` extends once (BR-20) |
| E-14 | Facility type confirmed differently after approval | Newly applicable agreement `awaiting_reacceptance` with a fresh grace; the centre keeps working (BR-21) |
| E-15 | Centre closed, then re-opened within `centre.reopen_window_days` | `ended`, then recomputed; a version that took effect meanwhile needs acceptance with a fresh grace (BR-21) |
| E-16 | Application rejected, lapsed or withdrawn after acceptance; a new version during review | "Application not approved", never in force (BR-19); ONB-01 BR-5 (f) asks again and both answers are kept |
| E-17 | Paper form for a superseded version; dated before issue or in the future; unsigned, unsealed, without authority or unconfirmed by the call | The first recorded for its version; the rest refused with the reason, an unconfirmed form reported as possible forgery (BR-14) |
| E-18 | Entry recorded against the wrong centre | Voided with a second approver and recorded anew (BR-24) |
| E-19 | Staff account deleted (ACC-06) or merged (USR-02) | Entries kept as evidence, or moved to the survivor with the better standing per document (BR-26) |
| E-20 | The person's language is missing from the version (English, Karakalpak) | Opens in the first available fallback language with a notice; the language accepted is recorded (BR-11) |
| E-21 | Revised Latin alphabet switched on (LOC-01 BR-18) | Approved texts unchanged; new versions use the new spelling |
| E-22 | Very large export | Prepared in the background and offered in the Admin Portal; purpose and filters audited (BR-25) |
| E-23 | A `centre_admin` opens another centre's agreements or looks for an export | "Not found or not available to you"; no export control (BR-25; ACC-07 BR-32) |
| E-24 | Platform down at the effective moment, or a partial failure | Effects applied on return, never back-dated; BR-23 catches any assignment left unblocked |
| E-25 | Breach of an undertaking (photographed screen, shared code) | The register shows the version accepted; revocation with `undertaking_breached` by the scope's administrator or a `super_admin` at the `compliance_officer`'s request (ACC-08); an incident in PRA-05 from V1 |
| E-26 | A new processor, such as another SMS gateway | A new data agreement version under DA-5, with notice and grace (BR-20) |
| E-27 | Pre-member account (LCY-05, V2) | Holds no role, so no undertaking applies; accounts under 18 exist only as pre-members ([02 §10.1.2] invariant 9) |

**Degraded connection and paper fallback** ([00 §5.3])

| Step | Degraded | Offline or platform unavailable | Paper fallback | Back-entry and reconciliation |
|---|---|---|---|---|
| Undertaking acceptance | "Accepted" only once confirmed (DP-1); the staff bot link works on mobile data (DP-4) | Not possible: the role cannot be used in Bedonor; the centre keeps its Regulation 2556 records on paper (DP-5) | None: nobody accepts for another person | The holder accepts on return; nothing back-dated |
| Signatory acceptance | As above | Waits; the ONB-01 validity or the grace keeps running | Bedonor acceptance form, signed and sealed (BR-14) | A `compliance_officer` records it with the scan, signature date and confirmation call |
| Version editing and effect | Saves confirmed per change | Effects wait for the platform | — | Applied on return; reminders resume |

## 9. Notifications and integrations

All messages are `personal`, transactional (T), free of health data and outside the contact budget. SMS uses the GSM-7 Latin variant unless Cyrillic was chosen ([00 §5.1] MS-4) and goes only to verified numbers and linked chats (MS-5); cascades override everything (MS-6). Timer messages go on the morning of the due day, after quiet hours (SHD-08); the inbox joins from V1 (NTF-04).

| Message | Trigger | Recipient | Class | T or B | Channels | Notes |
|---|---|---|---|---|---|---|
| Updated undertaking and reminders | `config_change: pending_approval → scheduled` for an undertaking requiring re-acceptance; `legal_document.reminder_days_before` | People under BR-28 | `personal` | T | Staff bot (centre roles); Admin Portal Task (platform roles); bot (partner tier, V1); SMS fallback; email if held | Document, effective date, link |
| Not yet answered | The day before and the day of effect | Granting administrators: `centre_admin`; `platform_admin` or `super_admin` for platform roles | `personal` | T | Portal Task; staff bot | Names, roles, on-call marks; no contact data |
| New agreement version and reminders | `config_change: → scheduled` for an agreement; before and during the grace | Signatory and every `centre_admin` | `personal` | T | Staff bot; Blood Center Portal banner and Task; email; SMS fallback to the signatory | Effective date, grace end |
| Overdue; no usable signatory | BR-20; BR-22 | `platform_admin`s and `compliance_officer`; the centre's `centre_admin`s for overdue | `personal` | T | Admin Portal Task; staff bot | Centre, documents, days |
| Receipt; void | An acceptance or paper recording; BR-24 | The person; every `centre_admin` for agreements; people named in a void | `personal` | T | Bot; email | Reference and copy link, or the reason |
| Decline | BR-18, BR-20 | Granting administrators; for agreements the `compliance_officer` and `platform_admin`s | `personal` | T | Portal Task | Note, if given |
| Advance answers void | BR-9 | The people who answered | `personal` | T | Bot; SMS fallback | "No action needed until a new version is announced" |
| Approvals; consistency defects | `config_change` transitions; BR-23 | Checkers and maker; `compliance_officer` | `personal` | T | Admin Portal Task; email | — |

Notices about an assignment's own transitions belong to ACC-08 ([02 §10.3]); the application's acceptance request belongs to ONB-01.

- **Calls:** ACC-05 (step-up), ACC-07 (tiers; refusal `undertaking_pending`), ACC-08 (assignment transitions), CTR-01 and ONB-01 (centres, types, stances, signatories, applications), CTR-02 (overdue and reinstatement Tasks), MOD-07 (on-call rota), LOC-01, LOC-02, LOC-03 (languages, transliteration, content), NTF-01, NTF-03 (messages), CFG-07 (codes), PRV-03 (audit), SAF-03 (repeated failed step-ups).
- **Called by:** ACC-07 (standing at every action), ACC-08 (versions and answers), ONB-01 (applicable versions, recording, CL-1), CTR-02 (go-live gate, suspension evidence), ONB-04 and USR-03 (unmapped roles), PRA-01 (shared workspace, Q-8); from V1 ACC-09, HOS-02, DRV-04, DRV-08, PRA-05 and PRA-06.

## 10. Permissions and privacy

| Capability | Who | Source |
|---|---|---|
| Make and edit versions and settings; record paper acceptances; void and cancel with a checker; extend a grace; search and export | `compliance_officer` | [00 §4.6 M56] full |
| Approve versions, cancellations and voids | Another `compliance_officer`; a `super_admin` | BR-7; proposed note to M56 (Q-3) |
| Read documents, versions, standings and the register, without export | `platform_admin`, `super_admin` | M56 read |
| Read own centre's agreements and staff standing; download its agreement copies | `centre_admin` | M56 read; download proposed (Q-4) |
| Accept or decline agreements for the centre | Authorised signatory | [00 §4.4] |
| Answer an undertaking; read and download own entries | Every account holder, for themselves | [00 §4.1] rule 9 |

- **Safeguards.** [00 §4.7 SG-3] (maker and checker), SG-4 (step-up for every answer and approval), SG-5, SG-9 (no answer on behalf) and SG-13 (audit).
- **Personal data.** Names, accounts, positions, signatory bases, signatures and seals on scans, and answer metadata of staff and signatories. No health, donor or patient data: health data and medical secrecy appear only as subjects of the texts (ZRU-547 Art. 25; Health Law 265-I Art. 45).
- **Legal basis and operator** ([00 §5.4] LC-8):

| Data flow | Legal basis | Operator | Processors |
|---|---|---|---|
| Agreement entries, signatory data, paper scans | The agreement with the facility and the steps taken at its request before it; ZRU-547 Art. 18 as the research reads it (unverified; owner legal) | Platform operator (`OD-14` default: accounts) | Telegram and SMS gateways for notices |
| Undertaking entries, roles and scopes | The agreement with the centre or organisation that authorises its staff, and the undertaking itself; article to be named by legal in the PRV-04 register (unverified, as ACC-07 OQ-8) | Platform operator | As above |
| Copies kept by a centre | The agreement (PT-8, DA-6) | The centre, for its copies | None |
| Exports for inspections | The duty to protect data and answer the authority (ZRU-547 Art. 31) | Platform operator | None |

- **Retention.** BR-26. The operator's legal identity and its State Register filing are launch-gate items owned by legal ([00 §6.1] UV-4; [00 §2.12 State Register filing]).
- **Audit** (PRV-03, [02 R-2]): every version transition with before and after; every answer; paper recordings with the confirmation call; voids; grace extensions; searches and exports with purpose; every opening of a scan or sign-off file; consistency findings.

## 11. Localization and regional notes

- Texts in the languages of BR-6; the accepted language is recorded and the uz-Latn text prevails (Q-2). Interface labels go through LOC-03 and, from V1, the CFG-04 legal glossary ([00 §6.1] UV-1).
- Working labels: "Agreements and undertakings" (Kelishuvlar va majburiyatlar / Соглашения и обязательства); "Accept" (Qabul qilaman / Принимаю); "I do not accept" (Qabul qilmayman / Не принимаю); "I have read the full text" (To'liq matnni o'qib chiqdim / Текст прочитан полностью); "Updated undertaking" (Yangilangan majburiyat / Обновлённое обязательство). Russian uses established legal terms (соглашение, обязательство о конфиденциальности) and wording independent of the reader's sex (LOC-01 BR-23).
- uz-Cyrl drawn from LOC-02 transliteration is always reviewed: the pitfalls of [03 §8] (ye or e, s'h, x or h) matter in legal wording.
- Names on copies and exports as Familiya Ism Otasining ismi [03 §8]; legal names as on the licence, in any script; INN as 9 digits [03 §4]; dates DD.MM.YYYY and times in Asia/Tashkent; notice and grace in calendar days, holidays included [03 §9], [03 §10].
- Low digital maturity at stations [03 §2]: the signatory can accept on a phone, print the form for signature and seal, or ask support to send it, as in ONB-01.

## 12. Analytics and success metrics

- **Events:** `legal_version_submitted`, `legal_version_decided` (outcome, days), `legal_version_effective` (family, re-acceptance, holders and centres not current), `legal_answer_recorded` (family, answer, channel, language, days before or after effect, advance), `undertaking_block_applied` (count), `agreement_awaiting_reacceptance`, `agreement_overdue`, `agreement_grace_extended`, `paper_acceptance_recorded`, `register_entry_voided`, `register_exported` (purpose, rows), `consistency_defect_found`.
- **KPIs:** holders `current` at the effective moment (at least 90%); median notice-to-acceptance time (at most 3 days for undertakings, 10 for agreements); assignments blocked at effect per 100 holders (at most 10); centres `overdue` at quarter end (zero); inspection export prepared in under 5 minutes; versions in force without sign-off, checker or required language (zero); consistency defects (zero); share of paper acceptances (watched, falling).

## 13. Acceptance criteria

| # | Covers | Given | When | Then |
|---|---|---|---|---|
| AC-1 | BR-1, BR-2 | The launch configuration | S1 opens | Four MVP documents in force, no V1 document, every MVP centre and platform role mapped to one document |
| AC-2 | BR-27 | Seeded versions not yet `config_change.active` | An ACC-08 invitation or an ONB-01 acceptance request is sent | Both refused; S1 shows the empty-state message |
| AC-3 | BR-3, E-8 | A role added by ACC-07 change control, not mapped | A grant is attempted | Refused with "No undertaking in force for this role" |
| AC-4 | BR-4 | An approved version | Someone tries to change its text; a copy is produced a year later | No edit control and a crafted change refused; the copy's text and integrity code match approval |
| AC-5 | BR-4 | A draft set to "Not required" | Submitted | The maker confirmed "editorial change only"; the checker sees the setting highlighted |
| AC-6 | BR-5 | Topic UT-4 not mapped | "Submit for approval" | Refused, naming UT-4 |
| AC-7 | BR-6, E-3 | Centre staff undertaking with uz-Cyrl `unreviewed`; platform staff undertaking without uz-Cyrl | Each submitted | First refused, naming uz-Cyrl; second accepted for approval |
| AC-8 | BR-6 | A version in uz-Latn and ru | Each text displayed | The ru text says the uz-Latn text prevails; the uz-Latn text does not |
| AC-9 | BR-7 | A version made by A and edited by B | A, then B, then compliance officer C approve | A and B refused; C's step-up approval runs `config_change: pending_approval → scheduled` |
| AC-10 | BR-7, E-2 | One `compliance_officer` | A `super_admin` approves; separately, no usable `super_admin` exists | Approved; otherwise "No second approver available" and a Task to the `super_admin`s |
| AC-11 | BR-7, BR-8 | An urgent undertaking version | Another `compliance_officer` tries to approve it; then a `super_admin` approves it at 15:00 on 01.12.2026 | First refused; in force from 00:00 on 02.12.2026 |
| AC-12 | BR-8 | Notice parameters at 14 and 30 days; approval day 01.12.2026 | An undertaking dated 10.12.2026 and an agreement dated 20.12.2026 | Refused with earliest dates 15.12.2026 and 31.12.2026; agreements show no urgent switch |
| AC-13 | BR-9, E-1 | A scheduled version | A second draft is started; its date is edited | Draft refused, showing the open change; no date control |
| AC-14 | BR-9 | A version scheduled for 15.12.2026 with 40 advance answers; a version of another document scheduled for 20.12.2026 | The first is cancelled with a checker at 23:50 on 14.12.2026; the second at 00:10 on 20.12.2026 | First `config_change.cancelled`, its answers void and their givers told; second refused, being already in force |
| AC-15 | BR-10, E-11 | A `support_agent` or `platform_admin` viewing a user | Tries to accept for them | No control; a crafted request refused |
| AC-16 | BR-10, BR-22, E-12 | A signatory marked "Authority expired"; later ONB-01 names a new signatory | Each opens "Review and accept" | First refused with a Task to the `platform_admin`s; the request then appears for the new signatory; grace end unchanged |
| AC-17 | BR-10 | A centre in `centre.suspended` for `agreement_not_in_force`, with Q-4 adopted | Its signatory accepts | Recorded; standing `current` |
| AC-18 | BR-11 | The acceptance page | "Accept" before ticking; then ticked, with step-up, while the connection drops | Disabled; then "Not saved, try again" and no entry |
| AC-19 | BR-11, E-5 | Page open on version 4 | Version 5 takes effect; "Accept" tapped | "A newer version has been published; please read it"; nothing recorded |
| AC-20 | BR-11, E-20 | A staff member using English; a version without English | Opens the page | Shown in the first available fallback language with a notice; the entry records it |
| AC-21 | BR-12 | A `centre_registrar` of site A | Accepts in Russian from the staff bot link | Entry with version, integrity code, "ru", Blood Center Portal "opened from the staff bot", step-up, time, role and site A |
| AC-22 | BR-13, E-7 | A physician with assignments at two stations; a signatory who accepted the agreements | They accept once; the signatory opens a Blood Center Portal screen | One entry and both assignments usable; the signatory is still asked for the centre staff undertaking |
| AC-23 | BR-14, E-17 | Forms dated before issue, unsealed, unconfirmed by the call, and valid | A `compliance_officer` records each; a `platform_admin` tries | First three refused, the third reported to the `platform_admin`s; the fourth recorded as "paper" with the call noted; the `platform_admin` refused |
| AC-24 | BR-14, E-17 | A live centre's form for version 2 recorded after version 3 took effect | Recorded | Entry for version 2; the centre stays `awaiting_reacceptance` for version 3 within its grace |
| AC-25 | BR-15 | An entry two years old | The person and a `centre_admin` download copies | Identical text and integrity code in the accepted language |
| AC-26 | BR-16, E-9 | A holder `outdated`; a break-glass holder `outdated` | Each acts | ACC-07 shows "Accept the updated undertaking"; both allowed after accepting |
| AC-27 | BR-17, E-6 | An on-call `centre_moderator` who has not answered | 00:00 on the effective date | Listed the day before; `role_assignment: active → blocked` with `undertaking_not_accepted`; items back to the queue; empty-slot Task |
| AC-28 | BR-17, E-4 | A holder who accepted at 23:59:59 the day before; a `role_assignment.suspended` assignment at effect | 00:00 passes; the suspension is later lifted without acceptance | No block for the first; the second lands in `role_assignment.blocked` |
| AC-29 | BR-18 | Holders `current` and `outdated` | Each receives a direct grant of `centre_moderator` | `role_assignment.active` and `role_assignment.blocked` respectively |
| AC-30 | BR-18 | An invitee; a holder | Each taps "I do not accept", the holder with a note | `role_assignment: invited → cancelled` with `invitation_declined`; the holder's assignments stay blocked, Tasks carry the note, and a later acceptance unblocks them |
| AC-31 | BR-19, E-16 | A signatory accepted; the application is rejected | The register opens | Entry "application not approved"; standing `none` |
| AC-32 | BR-19 | A centre in `centre.onboarding` with CL-1 "Done" | An agreement version requiring re-acceptance takes effect | CL-1 leaves "Done"; go-live cannot be confirmed |
| AC-33 | BR-20 | Effective date 31.12.2026, grace 30, interval 7, no acceptance | Days pass | `awaiting_reacceptance` from 31.12.2026 with banner and work unchanged; reminders on 07.01, 14.01, 21.01 and 28.01.2027; `overdue` with Tasks from 30.01.2027; still `centre.active` |
| AC-34 | BR-20, E-13 | An `overdue` centre | The `compliance_officer` extends; then tries again | `awaiting_reacceptance` until the new end; second extension refused |
| AC-35 | BR-20 | A suspended centre | Its signatory accepts | `current`; reinstatement Task in CTR-02; still `centre.suspended` |
| AC-36 | BR-21, E-14 | A variant agreement for one facility type | A centre's type becomes that type | Variant `awaiting_reacceptance` with a fresh grace; the centre stays active |
| AC-37 | BR-23, E-24 | An assignment `role_assignment.active` with an `outdated` holder; separately the platform down from 00:00 to 01:30 on an effective date | The 02:00 check runs; the platform returns | Blocked with a Task to the `compliance_officer`; effect blocks applied at 01:30, none back-dated |
| AC-38 | BR-24, E-18 | An entry recorded against the wrong centre | Voided by one officer and approved by another | Entry still visible with the void; standings recomputed; people named told; no edit or delete control |
| AC-39 | BR-25, E-23 | The register | Export without a purpose, then with "Internal audit"; a `platform_admin` and centre A's `centre_admin` look for exports and centre B | First refused; the file has no phone numbers or PINFL, is watermarked and audited; no export control for them; centre B "Not found or not available to you" |
| AC-40 | BR-26, E-19 | A deleted staff account; two merged accounts with acceptances of versions 3 and 4 | Retention runs; the merge executes | Entries kept, then reduced after `legal_register.retention_years_after_end`; both entries on the survivor, standing from version 4 |
| AC-41 | BR-28, E-7 | Person X with three centre roles; person Y with only an expired assignment; an editorial version | Versions are scheduled or approved | X gets one notice; Y none; the editorial version sends none |
| AC-42 | E-21 | `loc.uz_latn.display_orthography` switched | Approved versions are viewed | Texts and integrity codes unchanged |
| AC-43 | E-10 | A holder in `identity_level.under_review` | Accepts the updated undertaking with step-up | The entry is recorded; staff actions stay refused with "Your identity is being checked" until the review ends (ACC-07 BR-14), then are allowed |
| AC-44 | E-15 | A centre `ended` by closure; a version took effect while it was closed | A `platform_admin` re-opens it within `centre.reopen_window_days` | Standing recomputed to `awaiting_reacceptance` with a grace counted from the re-opening day |
| AC-45 | E-22 | An export of 200,000 rows | Requested with a purpose | Prepared in the background and offered in the Admin Portal; purpose, filters and row count audited |
| AC-46 | E-25 | A confirmed breach by a `centre_registrar` | The `compliance_officer` asks the scope's `centre_admin` to revoke | Revoked with `undertaking_breached` through ACC-08; the register still shows the version the registrar accepted, unchanged |
| AC-47 | E-26 | A new SMS gateway to be used for centre notices | The processors annex is to change | Only through a new `centre_data_agreement` version requiring re-acceptance, with notice and grace; no in-place edit exists |
| AC-48 | E-27 | A pre-member account (V2) | Opens an undertaking acceptance link | No acceptance page is offered and no entry is written |

## 14. Open questions

Rows this PRD depends on ([00 §5.5] RF-5):

| Row | Behaviour that depends on it | Default assumed | Owner | How the PRD stays changeable |
|---|---|---|---|---|
| `OD-14` | `centre_data_agreement` (DA-1, DA-5) and the register's operator; legal decides whether the document is a data-processing agreement, a joint-operator agreement or both | Platform operates accounts, requests, pledges, recognition; centres operate medical records, deferrals, results; Telegram, SMS gateways, maps and OneID/MyID are processors | Legal | A new agreement version under BR-20; the PRV-04 register from V1 |
| `OD-13` | Applicability by stance; DA-2 | Record system for stations without a BECS and for hospital blood departments; engagement layer elsewhere | RBTC with each centre | Applicability attribute (BR-1, BR-21) |
| `OD-04` | Whether private plasma centres need a variant | Profile only; no request moderation, public need indicator, appeals or donor recruitment unless licensed for it | Ministry / RBTC | Variant document (BR-2) |
| `OD-05` | DA-4 | Existence, class and end date only; reason stays with the issuing centre; until settled, 'deferred, contact issuing centre' | Ministry / State Personalization Center | New data agreement version when decided |
| [00 §6.1] UV-4 | The operator named in every agreement | Legal name and form not settled | Legal | Seed text; a new version if it changes |

Feature questions:

| # | Question | Recommended default | Owner |
|---|---|---|---|
| Q-1 | Legal form of acceptance by state facilities: one-time code, an electronic digital signature such as E-IMZO (unverified) or sealed paper; shared with ONB-01 Q-1, the institutional counterpart of `OD-09` | One-time code plus paper recorded by the `compliance_officer`; an electronic-signature channel added if legal requires it | Legal |
| Q-2 | Binding language; shared with ONB-01 Q-7 | uz-Latn prevails; the accepted language is recorded | Legal |
| Q-3 | May a `super_admin` approve versions, cancellations and voids (note to M56)? | Yes, as second approver only, and the only approver of urgent versions | Lead product manager with the ACC-07 owner |
| Q-4 | Notes to M56 and ACC-07 BR-17: `centre_admin` downloads of its centre's copies and staff standing; signatory acceptance while the centre is suspended | Adopt both | ACC-07 owner |
| Q-5 | Does continued use after the notice period count as acceptance of a new agreement version? | No: explicit acceptance; the previous version governs during the grace and until a person decides | Legal |
| Q-6 | Retention after the relationship ends | 5 years (`legal_register.retention_years_after_end`), unverified against the limitation periods of the Civil Code | Legal; PRV-04 |
| Q-7 | Entity agreements for organisations (ACC-09) and hospitals (HOS-02) at V1 | Organisations: terms accepted by the registering `org_lead` with a declaration of authority checked in USR-05; hospitals: none beyond the per-person undertaking and HOS-02 verification | ACC-09, HOS-02 and USR-05 authors with legal |
| Q-8 | One "Legal texts" workspace shared with PRA-01? | Yes: one Admin Portal area with two sections; PRA-01 keeps end-user texts and the consent log | PRA-01 author |
| Q-9 | Foundation proposals: `config_change` for legal documents; the `legal_document.*` and `legal_register.*` parameters in [02 §16]; PRA-03 as a user of `config_change_decision` (CFG-07); glossary terms "Agreement", "Acceptance register" and "Standing" in [00 §2.12] | Adopt as written | Lead product manager; CFG-07 owner |
| Q-10 | Must the Ministry of Health or the RBTC approve the agreement templates for state centres before launch? | The operator's legal sign-off plus an RBTC consultation letter attached to the first versions | Legal with the RBTC |
| Q-11 | One undertaking for all centre roles, or separate ones for physicians and centre moderators? | One shared centre staff undertaking (BR-2), split later by a mapping change (BR-3) | `compliance_officer` with legal |
