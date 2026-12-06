# OPS-01 — Audit log viewer and compliance reports

| Field | Value |
|---|---|
| Feature ID | OPS-01 |
| Portal | Admin Portal |
| Area | Operations, Integrations and Audit (OPS) |
| Priority | V1 |
| Status | Draft |
| Depends on | PRV-03 |
| Related | PRA-06 depends on this feature. Interacts with PRV-02, ACC-05, ACC-06, ACC-07, ACC-08, USR-01, USR-02, USR-03, USR-06, DNR-01, DNR-07, DNR-09, DEF-01, SHD-05, SHD-08, GMA-04, CFG-01, CFG-02, CFG-03, CFG-04, CFG-05, CFG-06, CFG-07, PRA-01, PRA-03, CTR-01, CTR-05, ONB-02, ONB-05, SHD-01, SAF-05, LOC-01, LOC-02, LOC-03, NTF-01, NTF-03, OPS-02; V1: PRV-04, PRA-02, PRA-04, PRA-05, DEF-03, DEF-07, CTR-03, USR-07, SCH-07, LOC-04; V2: RPT-04 |

## 1. Summary

OPS-01 is the Admin Portal workspace in which the compliance officer, and read-only the super and platform administrators and, for their own centre, centre administrators, search the audit trail [00 §2.12 Audit trail] that PRV-03 writes, produce compliance reports and export evidence for inspections. PRV-03 ships at MVP with the immutable log and a basic scoped search; OPS-01 (V1) adds:

- search by actor, subject (a person or an object), action and configuration object, with person, staff-activity and configuration-history views, including the version of any configuration object in force at a past instant;
- the person data-access report (the inventory's "per-donor" report): who read, changed or passed on a person's data, in an internal version for investigations and a subject version that answers the person's right of access under the Personal Data Law ZRU-547 (2019) Art. 31;
- standard compliance reports, scheduled or on demand;
- purpose-bound, minimised and watermarked exports, approved by a second person when evidence leaves the compliance office;
- sample reviews of sensitive access with queries to centres, which the "audit samples" of ACC-07, SAF-04 and DRV-08 rely on;
- daily integrity and coverage checks of the trail itself.

It serves the compliance officer (a role without a persona, [00 §3.1]), the platform administrator [00 P9], whose goals include "an audit trail that satisfies regulators and partners", and the station director [00 P8]. Medical secrecy under Health Law 265-I Art. 45 shapes it: the trail records who touched health data, but OPS-01 never shows health values, so the audit tool cannot become a second route to medical records. Reference platforms: the donor-facing platforms studied (DonorSearch, DonorUA, NHS Give Blood, American Red Cross) publish no audit viewer. The analogues are regulated centre systems: NHSBT keeps per-step signed records for at least 30 years, WellSky sells a quality-and-compliance module with its blood establishment system, and Russia's ЕИБД/АИСТ exchanges donor data among connected organisations under one federal operator (center-operations research, section 2.13). OPS-01 brings that accountability to a platform where staff of many centres read one shared donor record.

## 2. Goals and non-goals

**Goals**

- G1: A person data-access report covering the whole retained history is ready within 10 minutes of the request for 95% of persons, so that complaints and data-subject requests are answered well inside the statutory terms that ACC-06, and PRA-02 from V1, track.
- G2: Every configuration object shows its complete version history with maker, checker, effective date and differences, and answers "what was in force on DATE" in one step; 100% of `config_change` versions since launch are present.
- G3: 100% of exports carry a purpose, a manifest and a watermark and, where BR-22 requires, a second approver; zero exports contain a phone number, PINFL, document number or health value.
- G4: Integrity verification runs every day, and a failed verification or a sequence gap reaches the compliance officer and every super administrator within 60 minutes.
- G5: For every live centre, a sample review of unrelated record opens is completed each quarter within 30 days of the quarter's end, with at least 90% of queries answered on time.
- G6: Zero health or restricted detail values exposed through OPS-01 in any view, report or export, checked each quarter in the review of OPS-01's own use (R9).

**Non-goals** (owner in brackets)

- Writing, protecting and retaining the trail, its event types and the basic MVP search (PRV-03); the retention schedule, anonymisation and legal holds (PRV-04, PRA-02; V1).
- Field visibility and data classes (PRV-02), which OPS-01 applies.
- One record's access history and the centre's daily digest (DNR-09 S6 and DNR-09 BR-35); the USR-01 access history and directory digest (USR-01 BR-30).
- Anomaly alert rules, quarterly recertification, dormant-account expiry and access-volume metrics (PRA-06, V1).
- Intake, identity checks, deadlines and delivery of data-subject requests (ACC-06; PRA-02 from V1); disclosure requests and the transparency report (PRA-04, V1); the breach register (PRA-05, V1).
- Granting break-glass and recording its review (USR-03); OPS-01 supplies the timeline.
- Per-message delivery records (NTF-01, OPS-02, USR-06); fraud pattern views (TRS-03); aggregate statistics (ANA-01 to ANA-04); registry exports (RPT-04, V2).
- Editing configuration (CFG-01 to CFG-07 and the other owners in BR-13); reason codes (CFG-07).

## 3. Users and roles

Access follows [00 §4.6 M58]: `compliance_officer` full; `super_admin`, `platform_admin` and `centre_admin` read; every other role none. Note M58 ("`centre_admin` searches its own centre's audit") is applied by BR-2.

| Role | Persona | In OPS-01 |
|---|---|---|
| `compliance_officer` | None ([00 §3.1]); role definition [00 §4.3] | Full, national: every search and view; R1 in both versions and R2; schedules; exports; sample reviews, queries and findings; annotations; acknowledges integrity alerts |
| `super_admin` | None | Read, national, including OPS-01's own activity; reviews R9; lifts search caps; second approver of exports (BR-22); acknowledges integrity alerts; checker of settings (BR-31) |
| `platform_admin` | [00 P9] | Read, national, without OPS-01's own activity (BR-3); configuration history; R3, R6 and R7 on screen; receives "Configuration fix" Tasks; maker of most settings |
| `centre_admin` | [00 P8] | Read in its centre scope (BR-2), in the Admin Portal: search, entries, its own staff's activity (S4) on screen and the centre's monthly R6; answers queries; requests exports (BR-24) |
| `centre_physician` | [00 P7] | No access; receives the restricted-hold Task (BR-18) and records the contact in DEF-01 (DEF-03, DEF-07 from V1) |
| Every other staff, hospital, organisation and volunteer role | [00 P6, P10] and others | Subjects of the audit only; told so by the audit notice UT-9 of their undertaking (PRA-03); their own access history reaches them only through a data-subject request (BR-5) |
| `regional_coordinator`, `platform_moderator`, `support_agent`, `platform_analyst`, donors, requesters, guests | — | None; no menu item |
| `system` | — | Scheduled reports, recurring reviews, integrity checks, holds and reminders |

## 4. User stories

1. As the compliance officer, I want to see everyone who opened a donor's record and why, so that I can answer her complaint that a station employee talked about her visits.
2. As the compliance officer, I want a subject version of that report in her language, without staff names, so that her access request under ZRU-547 Art. 31 is answered without exposing colleagues or medical detail.
3. As a platform administrator [00 P9], I want to see which interval rule was in force on a past date and who approved it, so that I can answer a Ministry of Health inspector in minutes.
4. As the compliance officer, I want to export a minimised, watermarked evidence pack approved by a second person, so that a State Personalization Center inspection gets what it asked for and nothing more.
5. As the compliance officer, I want a quarterly random sample of unrelated record opens at each station and a way to ask the director to explain them, so that over-access is found and corrected.
6. As a station director [00 P8], I want to search what my staff did in our centre and a monthly summary of their record opens, so that I can supervise them without seeing other centres' activity.
7. As a super administrator, I want a monthly report of how the audit tool itself was used, so that the people who watch others are watched too.
8. As a centre physician [00 P7], I want a data request to wait until I have spoken to the donor about a result, so that she does not learn of it from a report.
9. As the compliance officer, I want to know at once when the trail has a gap or fails verification, so that I never present incomplete evidence as complete.

Unhappy paths: a person-named search without a purpose is refused; nobody looks up entries about themselves; nobody filters by a deferral or result action; an export is never approved by its requester or by a person named in it; a capped viewer cannot lift their own cap; a held subject version is never released early.

## 5. How it works

### 5.1 Entry points

- Admin Portal › Compliance › "Audit" (Audit jurnali / Журнал аудита; working terms until LOC-03 and CFG-04 review), with the tabs of section 5.5; for `centre_admin`, the same entry in its centre context (ACC-07 BR-12).
- "Open in audit" from a USR-06 ticket, an ACC-06 data request, the USR-01 Access history tab, the USR-03 break-glass review (filtered to the session's flagged entries) and, for the compliance officer, DNR-09 S6; from V1 also PRA-02, PRA-04 and PRA-05 cases, PRA-06 alerts ("Investigate") and USR-07 complaints. The source item becomes the purpose (BR-4).
- "History" on the configuration editors of BR-13 opens S5 for that object.
- The Tasks and notices of section 9 link to their report, export, query or alert.
- PRV-03's basic search opens S1 from OPS-01's release (BR-32).

### 5.2 Main flow

The compliance officer answers a complaint and the complainant's access request.

1. Gulnora [00 P2] writes to support that an employee of a regional station she never visited knew about her donation history, and asks who has seen her data. In the USR-06 ticket the compliance officer taps "Open in audit"; the ticket becomes the purpose (BR-4).
2. The officer searches by the identifier the ticket carries and confirms step-up (BR-6). The person resolves to Gulnora's account and two centre records, each labelled (BR-8); the search, purpose and result count are audited (BR-30).
3. S3 shows Gulnora's reads, changes, disclosures and refusals over the retained history, health detail withheld (BR-10, BR-16). Filtered to "Reads" by centre, it shows three opens of her staff record at that station by one registrar, through the purpose prompt with the purpose "other" and no check-in that day (DNR-09 BR-3).
4. The officer opens one entry in S2: actor, role and scope used, working context, route, purpose text, sections viewed, channel, and the other opens of the same session (BR-12).
5. The officer switches to S4 for the registrar, still under the ticket: in 90 days, 140 unrelated opens, 60% with "other", a third outside the station's opening hours (ONB-05).
6. The officer generates R2 for the registrar and the internal R1 for Gulnora; both run in the background and notify the officer when ready (BR-15, BR-16).
7. The officer creates a review of "all items" from the registrar's unrelated opens (BR-25), marks the three opens of Gulnora's record `query` and sends one query to the station's `centre_admin` holders (BR-26).
8. The station director answers in S8 within the due period: no work reason was found and a staff matter is open. The officer records `inappropriate` with the follow-ups "Request suspension" (USR-03) and "Open incident" (PRA-05; before PRA-05 a Task to every `super_admin`), and annotates the entries (BR-27).
9. For the access request the officer routes the ticket as an ACC-06 data request (through the USR-01 launcher; a PRA-02 case from V1) and, under that request, generates the subject version of R1 in Gulnora's language. No restricted hold applies (BR-18), so it becomes `ready` and is attached to the request, whose owner delivers it on an authenticated surface (BR-17).
10. Every step is in the trail and in the month's R9, which a super administrator reviews (BR-19, BR-30).

### 5.3 Alternative flows

- **A. Configuration evidence.** An RBTC inspector asks which whole-blood interval applied on 12.03.2027 and who approved it. A platform administrator opens S5 from the CFG-01 "History" link and asks "In force on 12.03.2027 10:00": the version, maker, checker, effective date, source and difference appear (BR-13). If the inspector wants a file, the compliance officer exports it with `moh_rbtc_inspection` and a second approver (BR-20 to BR-22).
- **B. Regulator inspection.** For a State Personalization Center inspection the compliance officer builds an export from saved searches and R3 to R5 with `spc_inspection`; a `super_admin` approves with step-up; the minimised, watermarked pack with its manifest and integrity statement is downloaded within the window (BR-21 to BR-23, BR-28). Inspectors never get accounts.
- **C. Scheduled reports.** On the first working day after each month `system` produces the scheduled reports, every centre's R6 and R9, and notifies the people who receive them (BR-19).
- **D. Quarterly sample review.** The recurring "Unrelated opens" template creates and draws one review per active centre; the compliance officer records outcomes, queries centres and completes each review; summaries reach super administrators and, from V1, PRA-06 (BR-25 to BR-27).
- **E. Centre administrator.** A station director searches what a nurse did at the station last week (purpose `centre_oversight`), reads the month's R6 and, for the station's own inspection, taps "Request an export"; the compliance officer prepares it as `centre_request` (BR-2, BR-24).
- **F. Break-glass review.** The USR-03 review Task links to S1 filtered to the session's flagged entries; the compliance officer reads them and records the review in USR-03; R4 lists the session (USR-03 BR-17).
- **G. Anomaly investigation (V1).** A PRA-06 alert's "Investigate" opens S4 for its actor, period and actions, with the alert as purpose.
- **H. Held subject version.** The person has a class C deferral whose contact is pending; the version waits in `pending_centre_contact` while the centre's physicians hold a Task, and becomes ready by itself once the contact is recorded (BR-18).
- **I. Deleted account and legal matter.** A court asks about a deleted account; PRA-04 (V1) maps the person to the pseudonym with two people; the compliance officer searches by pseudonym and exports with `legal_matter` and the PRA-04 reference (BR-14, BR-20).
- **J. Integrity failure.** The night check finds a sequence gap; the alert reaches the compliance officer and every super administrator, and reports and exports covering the day say so (BR-28).
- **K. No compliance officer.** While no usable `compliance_officer` exists, scheduled reports and checks run with their notices to every `super_admin`; exports, reviews and R1 wait, and every `super_admin` gets a coverage Task to grant the role (USR-03).

### 5.4 States and transitions

OPS-01 adds no machine, state or transition ([00 §5.5 RF-3]). It displays the states of `config_change` as CFG-03 proposes them (S5); checks `role_assignment.active` [02 §10.3] for every action and every notice addressee; reads `account.deleted`, `account.merged` and `account.archived` [02 §10.1] to resolve persons; reads `centre.active`, `centre.suspended` and `centre.closed` [02 §9.1] for scope and recurring reviews; and, for the restricted hold, reads the deferral flag `donor_informed` [02 §8.3] and `donation_processing.lab_reactive` [02 §7.3].

Its own records carry attribute values, not [02] states (OQ-8). The values follow the shared vocabulary of [02 §1.2].

| Record | Value | Meaning | Changes to | Who or what | Side effects |
|---|---|---|---|---|---|
| Report | `queued` | Requested or scheduled | `running`; `cancelled` | Requester, `system` | None |
| | `running` | Being prepared | `ready`; `failed`; `pending_centre_contact` (subject version only) | `system` | None |
| | `pending_centre_contact` | Subject version held (BR-18) | `ready` when the contact is recorded; `cancelled` when the data request ends | `system`; `compliance_officer` | Task to the centre's physicians; escalation |
| | `ready` | Files available | `expired` after `audit_report.file_days` | `system` | Notify requester [personal, T] |
| | `failed` | Could not be prepared | `queued` on retry | Requester, `system` | Notify requester with the reason [personal, T] |
| | `expired`, `cancelled` | Files deleted, or stopped | None | `system`, requester | The record stays as an audit entry |
| Export request | `pending_approval` | Waiting for a second person (BR-22) | `preparing`; `rejected`; `withdrawn` | Approver, requester | Task to approvers; reminders |
| | `preparing` | Approved, or no approval needed | `ready`; `failed` | `system` | None |
| | `ready` | Downloadable (BR-23) | `expired` at the end of the window or after the last allowed download | `system` | Notify requester [personal, T] |
| | `rejected`, `withdrawn`, `failed`, `expired` | Ended | None; an `expired` request may be re-issued as a new linked request (BR-23) | As above | Requester told [personal, T] |
| Sample review | `draft` | Being defined | `in_review` when drawn; `cancelled` | `compliance_officer`; `system` (recurring) | None |
| | `in_review` | Sample frozen; outcomes being recorded | `completed`; `cancelled` | `compliance_officer`, `system` | Queries |
| | `completed`, `cancelled` | Ended | None | As above | Summary to `super_admin` |
| Query | `pending_answer` | Waiting for its addressees (BR-26) | `answered`; `no_answer` | Addressee; reviewer | Task, reminders, overdue flag |
| | `answered` | Answer recorded | `accepted`; `pending_answer` when asked again (at most twice) | Reviewer | None |
| | `accepted`, `no_answer` | Ended | None | Reviewer | None |
| Alert | `open` | Raised (BR-28, BR-29) | `acknowledged`; `resolved` | `system` | Notices (section 9) |
| | `acknowledged` | A named person owns it | `resolved` | `compliance_officer`, `super_admin` | Reminders stop |
| | `resolved` | Condition cleared, or closed with a note | `open` again if the condition returns the same day | `system`, `compliance_officer`, `super_admin` | None |

### 5.5 Screens and key UI elements

Web only, in the Admin Portal (ACC-07 BR-29). Every screen states "Entries up to HH:MM" and its period in Asia/Tashkent time, carries an on-screen watermark with the viewer's name and the time, and hides actions the viewer's role lacks. Loading shows "Searching"; an empty result reads "No entries match"; a failure reads "The search could not run; nothing has changed", never an empty list.

- **S1 Search.** Purpose bar ("Purpose: TICKET" or "Choose a purpose"); criteria of BR-7; results with time, actor, role and scope, action label, subject (masked), channel, flags and result; integrity badge for the period; "Save search", "Run as report" and, for the compliance officer, "Export".
- **S2 Entry.** Header (time, action label, result); actor block (name, role, assignment and designation used, scope, context, flags); subject block; detail (route, purpose, sections, criteria, before and after values with withheld markers, BR-10); links (correlation, cause, caused entries, corrections, decision record, owning feature); annotations (`compliance_officer`, `super_admin`); "Annotate" and "Add to review" for the compliance officer.
- **S3 Person.** Masked identifiers and labelled sources (BR-8); filters Reads, Changes, Disclosures, Refusals, System and Own actions; a monthly timeline with counts by centre; "Generate report" (internal or subject version) for the compliance officer.
- **S4 Staff activity.** The actor's assignments with states; counts by category, route and purpose; unrelated and cross-centre opens; the share outside the centre's opening hours (ONB-05) for centre staff; prints, exports, refusals and flags; the timeline; "Generate R2" for the compliance officer.
- **S5 Configuration history.** Family and object picker; versions with `config_change` state, maker, checker, effective time, reason, source and flags; difference view; "In force on DATE TIME"; "Compare two versions".
- **S6 Reports.** The catalogue of BR-15 with a description of each report; "Generate" where the role may; generated reports with their value; schedules for the compliance officer.
- **S7 Exports.** "New export" (purpose, reference, source searches and reports, formats, preview counts and 20 sample rows); requests with their value; the approval queue for approvers; downloads.
- **S8 Reviews.** Reviews list; the review workspace (items with entry summary and outcome buttons, query composer, follow-ups); queries with due dates; the completion summary. Query addressees see only their query and its entries.
- **S9 Integrity.** A day calendar of verification results; gaps and delays; unmapped event types and unclassified fields; alerts with "Acknowledge" and "Resolve with note".
- **S10 Settings.** The values of section 6 and the action catalogue, with maker, checker and change history (BR-31).

The centre administrator sees S1, S2 and S4 within its centre scope, S6 with the centre's R6, "Request an export" and its query Tasks.

## 6. Business rules

**Access, scope and purpose**

- **BR-1 Who and where.** OPS-01 is served only in the Admin Portal on the web (ACC-07 BR-29), to the roles of [00 §4.6 M58]: `compliance_officer` full; `super_admin` and `platform_admin` read in national scope; `centre_admin` read in its centre context (ACC-07 BR-12) and the scope of BR-2. "Read" means viewing on screen: only the compliance officer generates R1 and R2, downloads, requests exports, runs sample reviews and annotates. The other roles act only as BR-6 (cap lifts), BR-19 (the R9 review), BR-22 (export approval), BR-23 and BR-24 (a centre administrator's request and download of its own `centre_request` export) and BR-26 (answers to queries) allow. Each search, open, generation, export, approval, download and review action re-checks at commit that the assignment is `role_assignment.active`, the undertaking current and the second factor enrolled ([00 §4.7 SG-4, SG-5, SG-6]); a change since the page loaded is refused with "Your access changed" and the screen clears. A break-glass `platform_admin` assignment (USR-03) reads as `platform_admin` does, every action flagged break-glass [00 §4.7 SG-10].
- **BR-2 Centre scope.** A centre administrator sees an entry only when (a) it was made in the working context of their centre or one of its sites, by any role, including platform staff acting on the centre's behalf (CTR-03, flagged "on behalf" [00 §4.7 SG-9]); or (b) `system` or a platform role made it on an object the centre owned at that moment: its profile, sites, settings, slot templates, staff assignments, the requests it moderated, the replacement cases it held and the records it created. Ownership is taken at the time of the entry, so after a request transfer earlier entries stay with the first centre. Never in scope: other centres' staff reading the centre's donors (DNR-09 BR-35), USR-01 and USR-06 activity, OPS-01's own activity (BR-3) and entries about the viewer (BR-5).
- **BR-3 Investigation confidentiality.** OPS-01's own activity — searches, opens, reports, exports, approvals, annotations, reviews and queries — is audited (BR-30) but shown only to `compliance_officer` and `super_admin`. `platform_admin` and `centre_admin` never see it, and a query's addressees see only that query and its entries (OQ-6).
- **BR-4 Purpose.** A search, view or report that names a person, as subject or as actor, needs a purpose. It is either a work item the viewer may see — a USR-06 ticket, an ACC-06 data request, a USR-03 break-glass review, an OPS-01 review or export request; from V1 also PRA-02, PRA-04, PRA-05 and PRA-06 items and USR-07 complaints — that is open or was closed less than `user_directory.closed_item_purpose_days` ago (USR-01 BR-3); or a purpose type with a text of 1 to 500 characters: `inspection`, `internal_audit`, `access_review`, `configuration_investigation`, `legal_matter`, `centre_oversight` (`centre_admin` only) or `other`, which needs at least `user_directory.purpose_text_min_count` characters. A purpose stays in force until replaced, sign-out or `user_directory.purpose_idle_minutes` without a person-named action, and ends when its work item becomes invalid. Searches by action, configuration object, centre, channel or period alone need no purpose.
- **BR-5 Self, conflicts and protected persons.**
  - (a) Nobody sees entries about themselves in OPS-01: they are left out of every result with "Entries about you are not shown here", and a person search on oneself is refused with the route of a data-subject request (ACC-06; PRA-02 from V1).
  - (b) A work item barred to the viewer by a conflict declaration (ACC-07 BR-20) cannot be a purpose.
  - (c) Holders of a non-terminal platform role assignment, persons with DNR-09's public-figure flag and holders of an active centre role assignment (whom DNR-09 BR-26 protects at their centre) are protected: they are named as subject only under a work-item purpose ("This person needs a linked work item").
  - (d) Nobody approves, reviews, answers or annotates an item in which they are the actor or the subject (ACC-07 BR-19).
- **BR-6 Step-up and caps.** Step-up (ACC-05) is asked at the first person-named search after `audit_viewer.reauth_idle_minutes` without one, and at every generation of R1 or R2, export request, approval and download. A viewer runs at most `audit_viewer.hourly_person_search_limit_count` person-named searches per rolling 60 minutes and `audit_viewer.daily_person_search_limit_count` per day (00:00 to 23:59, Asia/Tashkent); beyond that the search is refused with "Search limit reached — ask a super administrator". A `super_admin`, never the viewer, may lift the caps until 23:59 with a reason of at least `user_directory.purpose_text_min_count` characters. The day's first refusal and every lift notify the `compliance_officer`, and every `super_admin` when the viewer is the compliance officer. This applies PRV-02's rate limit [00 §4.7 SG-8].

**Search and display**

- **BR-7 Criteria.** A search takes a period (required; event time by default, the time the entry became available on request) and any of: actor (person, role key, actor type `person`, `system`, `import` or `integration`, designation); subject (a person under BR-8, or an object by type and ID: request ID or short code, replacement case, donation, appointment, walk-in intent, event code, centre or site); action (category, or code where BR-10 allows); configuration object (family, key, version); centre, site or region (SHD-01); channel; flags (break-glass, on behalf, recorded offline, entered from paper, protective solo action, emergency override); result (allowed or refused, with refusal reason); machine and transition; reason code (CFG-07). Results are newest first. Above `audit_viewer.interactive_max_rows_count` matches only the first page shows, with "Run as report" to prepare the full result in the background (BR-15).
- **BR-8 Persons.** Person keys follow USR-01 BR-8 (exact phone, 14-digit PINFL, document, Telegram username or user ID, donor number, account ID), plus a centre person record ID (DNR-01, DNR-07). Names in any script follow USR-01 alternative flow B with LOC-02 matching: surname and given name, or one of them with the full date of birth; above `user_directory.result_limit_count` matches nothing is listed until the viewer narrows. A person resolves to the account in any state except `account.deleted` and `account.archived` [02 §10.1], the accounts merged into it (`account.merged`, USR-02) and every centre person record with the same PINFL or document key, including desk records without an account and unclaimed imports [02 §7.2]. Each source is labelled in results and in R1. Patients named on requests are not persons in OPS-01; their data is reached through the request as an object.
- **BR-9 Masking.** Identifiers are masked as USR-01 BR-18 sets — phone as `+998 90 *** ** 67`, PINFL as its last four digits, document as type and last three characters — on every screen, report and export; a full value is only confirmed by searching with it. Names show in the reader's script (LOC-02) with the other script on hover; search criteria inside entries show as PRV-03 stored them, masked.
- **BR-10 Health and self-only detail withheld.** OPS-01 shows only detail that PRV-02 classes as ordinary, to every role and in every report, export and annotation.
  - Values of health-class fields (blood group and its confirmation, screening values, deferral codes, reasons, classes and dates, attendance outcomes, results, reactions, questionnaire answers, medical notes and medical contact-log entries) read "Health detail withheld — held by CENTRE", with the field name.
  - Fields PRV-02 shows only to the person and `system`, such as SAF-04's protected reasons, read "Withheld — visible only to the person".
  - Actions whose catalogue class is `health` read "Health record entry" with category, actor, centre, time and record reference; their codes and states are never shown, and they cannot be filtered individually ([02 R-12]).
  - Actions whose class is `restricted` — content that is human contact only [00 §5.1]: confirmed or indeterminate infection results, group discrepancies, class C deferrals [01 §5.4] and look-back reasons ([01 §8.3] N-01, N-02) — read "Restricted clinical action" with actor, centre and time only.
  - The one health fact OPS-01 shows is the marking "Cross-centre deferral read" that [02 §8.3] requires on a read, which reveals no more than other centres may see (`OD-05`); on person-level entries it is shown only to `compliance_officer` and `super_admin`, and elsewhere it is only counted (R6).
  - A field or event type without a PRV-02 class is treated as `health` and listed as a coverage warning (BR-29).
  - The record itself stays reachable only through its owning feature under PRV-02's rules.
- **BR-11 Time and order.** Times show in Asia/Tashkent (R-DATE-01 [01 §1.4]; [02 R-5]) as DD.MM.YYYY HH:MM; a day runs from 00:00 to 23:59. Entries recorded offline (SCH-07, V1) show the device time, the sync time and the recorded-offline flag and sort by device time ([02 R-8]); entries entered from paper show the paper date and the entry time. A field that did not exist when an entry was written shows "Not recorded"; nothing is back-filled.
- **BR-12 Links between entries.** An entry shows the other entries of the same user action (correlation), its cause and the entries it caused ([02 §15.1] CS-1), later corrections and reversals of the same object (corrections never delete history, [02 R-2]), the rule or timer behind a `system` entry and the ACC-07 decision record (assignment used, flags, refusal reason). "Open in FEATURE" is offered only where the viewer has rights in that feature.
- **BR-13 Configuration history.** S5 covers rule profiles (RUL-01, CFG-01), the deferral catalogue and questionnaires (CFG-02), reference data, legal constants and the holiday calendar (CFG-03), translations (CFG-04, LOC-01), templates and channel settings (CFG-05), contact-budget values (SHD-08), feature flags, kill switches and regional rollout (CFG-06), reason codes (CFG-07), gamification definitions (GMA-01, GMA-02, GMA-03), legal texts and undertakings (PRA-01, PRA-03), the capability policy (CTR-05), access configuration versions (ACC-07 BR-31), geography (SHD-01), centre settings (ONB-05) and the settings of OPS-02 and OPS-01. Each version shows its `config_change` state, maker, checker, effective time, reason, source, flags and the difference from the previous version. "In force on DATE TIME" returns the version active at that instant; when a later retroactive correction exists (flag `corrected`), it shows both "As applied at the time" and "As corrected on DATE". Immediate changes such as kill switches show as events with actor and reason. Configuration values are not personal data and show in full, medical thresholds included.
- **BR-14 Retention, holds and pseudonyms.** S1 shows the retention horizon of PRV-03 and, from V1, PRV-04; a search reaching beyond it reads "Entries before DATE are no longer held". Entries kept by a legal hold [00 §2.12 Legal hold] show "Held". Subjects of deleted accounts show as "Deleted account" with their pseudonym [00 §2.12 Pseudonymisation]; the compliance officer may search by pseudonym, but mapping a person to a pseudonym is never done in OPS-01, only by the owner of a data-subject request (ACC-06, PRA-02) or of a disclosure (PRA-04) with two people.

**Reports**

- **BR-15 Report catalogue.** Reports run in the background, notify the requester when ready (section 9), carry the integrity statement of BR-28 for their period and keep their files for `audit_report.file_days`; the report record stays as an audit entry. Read roles view ready reports on screen within their scope; only the compliance officer downloads.

| Report | Content | Generated by | Read by | Default timing |
|---|---|---|---|---|
| R1 Person data-access report | BR-16 and BR-17 | `compliance_officer` | `compliance_officer`, `super_admin`; the subject version also by the request owner | On demand |
| R2 Staff activity | One actor in a period: opens by route and purpose, unrelated and cross-centre opens, prints, exports, searches, changes, refusals, cap lifts, break-glass and on-behalf actions; the same figures as S4, which `centre_admin` sees on screen for its own staff | `compliance_officer` | `compliance_officer`, `super_admin` | On demand |
| R3 Configuration changes | Every configuration version and event of BR-13 in the period, with maker, checker, effective time, retroactive flag and cancelled schedules | `compliance_officer` | `compliance_officer`, `super_admin`, `platform_admin` | Monthly |
| R4 Privileged and exceptional access | Break-glass sessions and their actions (USR-03, against `role_assignment.break_glass_hours` and `role_assignment.break_glass_review_working_days` [02 §16.8]), acting on behalf [00 §4.7 SG-9], cap lifts (DNR-09, USR-01, OPS-01), recovery releases (ACC-07 BR-27), contact-budget emergency overrides [00 §4.7 SG-12], kill-switch changes (CFG-06), "No second approver" waits and protective solo actions | `compliance_officer` | `compliance_officer`, `super_admin` | Monthly |
| R5 Exports, prints and disclosures | Every export and print by any feature, with purpose, filters, row counts and approver; disclosures counted from PRA-04 (V1) | `compliance_officer` | `compliance_officer`, `super_admin` | Monthly |
| R6 Centre access summary | Per centre: opens by route, unrelated opens by purpose, the share of "other", prints, refusals, cap lifts and cross-centre deferral reads by its staff | `compliance_officer`; `system` for each centre | `compliance_officer`, `super_admin`, `platform_admin`; `centre_admin` (own centre) | Monthly |
| R7 Refusals | Refused actions by reason, role, centre and channel; actors with repeated refusals | `compliance_officer` | `compliance_officer`, `super_admin`, `platform_admin` | Monthly |
| R8 Integrity and coverage | Day results, gaps, delays, unmapped event types and unclassified fields (BR-28, BR-29) | `system` | `compliance_officer`, `super_admin` | Monthly |
| R9 Audit use | OPS-01's own use by person: person searches with purposes, reports, exports, approvals, annotations, reviews and cap events | `system` | `super_admin`; `compliance_officer` read-only | Monthly |

- **BR-16 Person report, internal version (R1).** For a person under BR-8 and a period (default: the whole retained history):
  - (a) Reads: record opens with route, purpose and sections, prints, document downloads by staff, listings in search results (grouped per actor and day), and cross-centre deferral reads marked as such ([02 §8.3]; `OD-05`);
  - (b) Changes: changes and transitions with the person as subject, by data area, with ordinary before and after values (BR-10);
  - (c) Disclosures and transfers: exports and disclosures whose rows included the person — OPS-01 exports, GMA-04 nomination exports, PRA-04 disclosures (V1), RPT-04 (V2) — with receiving organisation, date, purpose and data categories;
  - (d) Refused attempts naming the person, with the refusal reason;
  - (e) Processing by `system`, as counts per kind;
  - (f) The person's own actions, only when that toggle is on.

  Each line names the actor with name, role, centre or site and flags.
- **BR-17 Person report, subject version.** It is generated only under a data-subject request work item (ACC-06 at MVP; PRA-02 from V1), in the person's language and script (LOC-01), and differs from the internal version: staff appear as role and organisation ("Registrar, Samarqand viloyati qon quyish stansiyasi"), never by name (OQ-2); purposes show their labels, "other" as "Other reason recorded"; refused attempts show as a count; internal-only reason codes never appear ([02 R-3]); section (f) is left out; entries under a PRA-04 notification prohibition are left out while it stands (V1); and processors are listed from the `OD-14` default rather than message by message. OPS-01 attaches the file to the request and never sends it. The request owner delivers it only on an authenticated surface behind sign-in and step-up, or in person, because the report implies health information ([00 §5.1] `health` class).
- **BR-18 Restricted hold.** If, when a subject version is generated, the person has a class C deferral without `donor_informed` [02 §8.3], a `donation_processing.lab_reactive` record whose DEF-03 staff contact is not recorded (V1), or an open DEF-07 look-back case (V1), the version enters `pending_centre_contact`.
  - The compliance officer sees only "Clinical contact pending at CENTRE", never the reason.
  - The centre's `centre_physician` holders get the Task "A data request is waiting for a donor contact"; it opens the person in DNR-09 under PRV-02.
  - When the contact is recorded (the flag set, or the DEF-03 or DEF-07 contact step completed), the version becomes `ready` by itself.
  - After `audit_report.subject_hold_working_days` working days (CFG-03 calendar) without it, the Task also goes to the centre's `centre_admin` holders and the compliance officer is told, so that the release is agreed within the statutory term the request owner tracks.
  - OPS-01 never releases a held version (Health Law 265-I Art. 45; OQ-3).
- **BR-19 Schedules.** The compliance officer schedules R3 to R7 monthly or quarterly. `system` produces R8 and R9 monthly and each centre's R6 monthly for its `centre_admin` holders. Scheduled reports are produced at `audit_report.schedule_time` on the first working day after the period (CFG-03 calendar). R9 reaches every `super_admin` with a Task "Review audit use"; a `super_admin` marks it reviewed, with optional notes of up to 1,000 characters; the compliance officer cannot.

**Exports**

- **BR-20 Who and why.** Only the `compliance_officer` requests exports, with one purpose: `spc_inspection` (State Personalization Center inspection), `moh_rbtc_inspection` (Ministry of Health or RBTC inspection), `internal_audit`, `legal_matter`, `data_subject_request`, `incident_or_breach`, `centre_request` or `other` with a text of at least `user_directory.purpose_text_min_count` characters. The first four and `other` are the purposes of PRA-03 BR-25; `data_subject_request`, `incident_or_breach` and `centre_request` are added here. From V1, `data_subject_request`, `incident_or_breach` and a `legal_matter` that sends data outside the operator need a PRA-02, PRA-05 or PRA-04 reference; before those features are live, an ACC-06 request, a USR-06 ticket or a written reference of 5 to 100 characters.
- **BR-21 Content.** An export holds entries as CSV (UTF-8; times in ISO 8601 with the +05:00 offset) and reports as PDF, with a manifest: export ID, purpose, reference, sources and filters, person-level and aggregate row counts, period, integrity statement (BR-28), requester, approver and times. It never holds full phone numbers, PINFL, document numbers, Telegram IDs, or the health and self-only detail of BR-10, and holds annotations only when chosen. Persons appear as donor number or account reference; names are included only when the filters name the person or the purpose is `legal_matter` or `incident_or_breach`. Every PDF page and the first line of every CSV carry the watermark: exporter, role, time, purpose and export ID.
- **BR-22 Second approver.** An export needs a second person — a `super_admin` who is not an actor or subject named in its filters (proposed, after [00 §6.2] PR-7; OQ-4) — when its purpose is `spc_inspection`, `moh_rbtc_inspection`, `legal_matter` or `centre_request`, or when it has more than `audit_export.second_approval_rows_count` person-level rows. The approver sees purpose, reference, filters, counts and 20 sample rows, and approves with step-up or rejects with a reason (OQ-10) and a comment of 10 to 1,000 characters. Pending requests remind the approvers after `audit_export.approval_due_working_days` working days. With no eligible approver the request waits, every `super_admin` gets a Task, and it is never self-approved (ACC-07 BR-21). Of two concurrent decisions the first committed wins ([02 R-4]).
- **BR-23 Availability and size.** A ready export may be downloaded by its requester — for `centre_request`, by the requesting `centre_admin` — at most `audit_export.max_downloads_count` times within `audit_export.download_hours`, each with step-up and audited; then its files are deleted and the request is `expired`. Within `audit_export.reissue_days` the requester may re-issue it with identical sources, filters and purpose without a new approval; any change makes a new request. An export above `audit_export.max_rows_count` rows is refused with "Too large — split the period".
- **BR-24 Centre requests.** A `centre_admin` may "Request an export" of entries in its centre scope with a purpose text of at least `user_directory.purpose_text_min_count` characters. The compliance officer gets a Task, prepares the export as `centre_request` limited to that scope, and BR-22 applies. The files go only to the requesting centre administrator.

**Reviews and annotations**

- **BR-25 Sample reviews.** The compliance officer creates a review from a saved search (the population) and a sample size, or "all items". When drawn, `system` freezes the population, records its count and a random seed, leaves out entries about the reviewer (counted as "Excluded: about the reviewer") and draws uniformly without replacement; the same seed and population always give the same items, and a population smaller than the sample is reviewed whole. Seeded templates, with `audit_review.default_sample_count` items each: DNR-09 opens of unrelated records (routes `purpose_prompt` and `desk_identification`), purpose "other" in DNR-09 and USR-01, break-glass actions (all items), cap lifts, acting on behalf, prints and opens of protected persons. A template may recur quarterly: on the first working day after the quarter, `system` creates and draws one review per centre in `centre.active` [02 §9.1] and assigns it to the compliance officer.
- **BR-26 Outcomes and queries.** Each item gets one outcome — `appropriate`, `query`, `inappropriate` or `not_assessable` — the last two with a note of 10 to 1,000 characters. A query (20 to 1,000 characters) goes as a Task to the actor's centre's `centre_admin` holders other than the actor and the subject; for `hospital_dept_user`, to the serving centre's `centre_admin` holders; for `org_lead`, `event_volunteer` and `regional_coordinator`, to the `platform_admin` holders; for platform roles, to the `super_admin` holders. With nobody eligible, it moves one group up (centre administrators, then platform administrators, then super administrators). Answers of 20 to 2,000 characters are due within `audit_review.query_due_working_days` working days, with reminders every `audit_review.query_reminder_working_days`; after the due date the query is flagged overdue, and after twice the due period the reviewer may close it as `no_answer`. The reviewer accepts an answer or asks again, at most twice.
- **BR-27 Findings, completion and annotations.** An `inappropriate` item needs at least one follow-up: "Request suspension" (the compliance officer's request right in USR-03), "Open incident" (PRA-05 from V1; until then a Task to every `super_admin`), "Staff matter" (a Task to the centre's `centre_admin` holders) or "Configuration fix" (a Task to the `platform_admin` holders). A review is `completed` when every item has an outcome and no query is pending; its summary (outcome counts, findings, follow-ups) goes to every `super_admin` and, from V1, to PRA-06. A review may be `cancelled` with a reason of 10 to 500 characters. The compliance officer may annotate any entry (10 to 1,000 characters); SAF-05's phone, PINFL and card-number patterns are refused with "Do not write numbers or identifiers in notes". Annotations never change an entry and are visible to `compliance_officer` and `super_admin` only.

**Integrity and coverage**

- **BR-28 Integrity.** PRV-03 makes the trail tamper-evident (OQ-1). At `audit_integrity.check_time` each day `system` verifies the previous day: PRV-03's tamper-evidence result, the continuity of sequence numbers and the largest delay between event and availability; the compliance officer may re-run verification for any period. A failed verification or a sequence gap opens a critical alert to the compliance officer and every `super_admin`, repeated every `audit_integrity.alert_renotify_minutes` until acknowledged; from V1 the alert offers "Open incident" (PRA-05). Entries still unavailable `audit_integrity.ingest_delay_alert_minutes` after their event time open a warning. Late entries from offline sync or paper are expected and are not gaps. Every report and export states "Integrity verified" for its period or lists the days not verified, and exporting a period with an unverified day needs a note of 20 to 500 characters, kept in the manifest.
- **BR-29 Coverage.** An event type that PRV-03 writes but the action catalogue does not map, and a field without a PRV-02 class, are listed in S9 and raise a warning to the compliance officer. Unmapped types show under "Unmapped", searchable by code; unclassified fields stay withheld (BR-10) until classed.

**Audit of the audit and settings**

- **BR-30 Audit of OPS-01.** Every search (criteria with identifiers masked, purpose, result count), entry open, report generation and view, export request, decision and download, annotation, review action, query, cap event, alert acknowledgement and settings change is written to PRV-03 with actor, role, scope, purpose and time ([00 §4.7 SG-13]; [02 R-2]). These entries are visible as BR-3 says, appear in R9 and, from V1, fall under PRA-06's anomaly rules like any other access.
- **BR-31 Settings and catalogue.** The values below and the action catalogue (category, class, labels in four languages through LOC-03, individually searchable or not) change in S10 through a maker and a checker with step-up ([00 §4.7 SG-3]; ACC-07 BR-21; [00 §6.2] PR-9). The maker is a `platform_admin` or, where the table says so, the `compliance_officer`; the checker is a `super_admin`. Values that limit the compliance officer (caps, export thresholds, download limits) are never made or checked by the compliance officer. A change applies from its approval to new actions only and is audited with before and after values.
- **BR-32 Basic search.** From OPS-01's release, PRV-03's basic scoped search opens S1 with the same scope and the purpose rules of BR-4; existing links keep working.

**Configurable values.** These are OPS-01 configuration, neither rule-profile parameters nor lifecycle timers ([00 §5.5 RF-2]); the names are proposed for [00 §7] under [00 §1.5] and the defaults are product proposals (OQ-9). They are seeded at release [00 §2.15 Seeded configuration] and changed in S10 under BR-31.

| Value | Default | Who can change |
|---|---|---|
| `audit_viewer.reauth_idle_minutes` | 15 | `platform_admin`, checked by `super_admin` |
| `audit_viewer.hourly_person_search_limit_count`; `audit_viewer.daily_person_search_limit_count` | 30; 150 | Same; never the compliance officer |
| `audit_viewer.interactive_max_rows_count` | 10,000 | `platform_admin`, checked by `super_admin` |
| `audit_report.file_days` | 30 | Same |
| `audit_report.schedule_time` | 09:00 | `compliance_officer`, checked by `super_admin` |
| `audit_report.subject_hold_working_days` | 5 | Same, after legal confirms (OQ-3) |
| `audit_export.second_approval_rows_count` | 1,000 | `platform_admin`, checked by `super_admin`; never the compliance officer |
| `audit_export.approval_due_working_days` | 2 | Same |
| `audit_export.download_hours`; `audit_export.max_downloads_count`; `audit_export.reissue_days` | 72; 3; 14 | Same |
| `audit_export.max_rows_count` | 500,000 | Same |
| `audit_review.default_sample_count` | 30 | `compliance_officer`, checked by `super_admin` |
| `audit_review.query_due_working_days`; `audit_review.query_reminder_working_days` | 10; 3 | Same |
| `audit_integrity.check_time` | 02:00 | `platform_admin`, checked by `super_admin` |
| `audit_integrity.ingest_delay_alert_minutes`; `audit_integrity.alert_renotify_minutes` | 60; 60 | Same |

OPS-01 also reads `user_directory.purpose_text_min_count`, `user_directory.purpose_idle_minutes`, `user_directory.closed_item_purpose_days` and `user_directory.result_limit_count` (USR-01), so that purposes and name searches behave alike in both tools, and `role_assignment.break_glass_hours` and `role_assignment.break_glass_review_working_days` [02 §16.8] for R4.

## 7. Data

| Field | Type | Required | Validation / allowed values | Notes |
|---|---|---|---|---|
| Audit entry (read from PRV-03) | Entry ID; sequence number; event time; available-from time; actor reference and type (`person`, `system`, `import`, `integration`); role key, assignment and designation used; scope and working context; flags (`on_behalf`, `break_glass`, `recorded_offline`, `entered_from_paper`, `protective_solo`, `emergency_override`); channel (web, Blood Center Portal, Admin Portal, donor bot, mini app, staff bot, desk, system, import); action code; result (`allowed`, `refused`) and refusal reason; subject references (account, centre person record, pseudonym, object type and ID, owning centre); machine, from and to state and CFG-07 reason code; detail fields (route, purpose and text, sections, masked criteria, result count, listed subjects, before and after values, effective time, maker and checker); persons included (exports); correlation ID; cause entry; ACC-07 decision reference; daily integrity result | As the action needs | As PRV-03 records them (OQ-1) | Personal data of staff and subjects; health and self-only fields withheld (BR-10) |
| Action catalogue entry | Code; category (`access`, `search`, `change`, `transition`, `configuration`, `access_admin`, `message`, `export_print`, `refusal`, `session`, `audit_use`); class (`ordinary`, `health`, `restricted`); owner feature; labels in four languages (LOC-03); individually searchable | Yes | One category and class per code; never individually searchable when `health` or `restricted` | Seeded from PRV-03's event types and PRV-02's classes; S10 (BR-31) |
| Purpose | Work-item reference, or type (`inspection`, `internal_audit`, `access_review`, `configuration_investigation`, `legal_matter`, `centre_oversight`, `other`) and text | For person-named actions | Text 1 to 500 characters; `other` at least `user_directory.purpose_text_min_count` | Written on every audited action (BR-30) |
| Saved search | Name (3 to 80 characters); criteria; owner; created; last run | Yes | Owner is the `compliance_officer`; seen by it and `super_admin` | Investigation data (BR-3) |
| Report | ID; type (R1 to R9); version (`internal`, `subject`, `centre`); period; subject, actor or scope; language and script (subject version); requester or schedule; value (section 5.4); hold centre and Task; request reference; PDF and CSV files; integrity statement; times | Yes | BR-15 to BR-19 | Personal; files deleted after `audit_report.file_days` |
| Export request | ID; purpose; reference; text; sources and filters; formats; person-level and aggregate row counts; names included (derived); value; requester; approver; decision reason and comment (10 to 1,000 characters); downloads (account, time); expiry; re-issue link; manifest | Yes | BR-20 to BR-24 | Personal; the record stays as an audit entry |
| Sample review | ID; name (3 to 80 characters); template; population search and count; sample size or "all"; seed; centre; reviewer; value; excluded count; summary; cancellation reason (10 to 500 characters) | Yes | BR-25 | Investigation data |
| Review item | Entry; outcome (`undecided`, `appropriate`, `query`, `inappropriate`, `not_assessable`); note (10 to 1,000 characters); follow-ups | Yes | BR-26, BR-27 | Investigation data |
| Query | Items; addressees; question (20 to 1,000 characters); answers (20 to 2,000 characters) with author and time; due date; round (at most 3); value | Yes | BR-26 | Staff personal data |
| Annotation | Entry; author; text (10 to 1,000 characters); time | Yes | SAF-05 identifier patterns refused | `compliance_officer`, `super_admin` only |
| Integrity day | Date; result (`verified`, `failed`, `pending`); first and last sequence number; gaps; largest delay | Yes | BR-28 | Not personal |
| Alert | Kind (`integrity_failed`, `sequence_gap`, `ingest_delay`, `unmapped_event_type`, `unclassified_field`); severity (critical for the first two, warning otherwise); value; times; acknowledged and resolved by; note (10 to 500 characters) | Yes | BR-28, BR-29 | Staff data in actor fields |

**Reference data and seeds:** the action catalogue, seeded from PRV-03's event types with PRV-02's field classes; purpose types (BR-4); export purposes (PRA-03 BR-25 and BR-20); report definitions R1 to R9; review templates (BR-25); configuration families (BR-13) and `config_change` records (CFG-03); CFG-07 reason codes and their internal-only flags, with `audit_export_decision` and `audit_review_cancellation` proposed (OQ-10; free text until added); CTR-01 centres and facility types; SHD-01 regions; the CFG-03 holiday calendar; ONB-05 opening hours; LOC-03 labels; the `OD-14` operator and processor list for the subject version. Entries written at MVP are searchable as they are; no field is back-filled (BR-11).

## 8. Edge cases and error handling

| # | Scenario | Expected behaviour / business handling |
|---|---|---|
| E-1 | Person-named search without a purpose | Refused with "Choose a purpose" (BR-4) |
| E-2 | The purpose's work item was closed long ago, is barred by a conflict declaration, or the purpose went idle | The purpose ends and the next person-named search asks again (BR-4, BR-5) |
| E-3 | The viewer is the subject (their own record; a staff member who also donates) | Their entries are left out with "Entries about you are not shown here"; a person search on oneself is refused with the data-request route (BR-5) |
| E-4 | A protected person named as subject without a work item | Refused with "This person needs a linked work item" (BR-5) |
| E-5 | A seven-digit phone or a ten-digit PINFL | Refused; only exact keys search (BR-8) |
| E-6 | A name typed in Cyrillic, with o', oʻ or o` variants, or with too many matches | Cross-script and spelling matches are labelled; above the limit nothing is listed until narrowed (BR-8; [03 §8]) |
| E-7 | A PINFL whose check digit fails | "Search anyway?", because the layout is unconfirmed (USR-01 BR-8; [03 U1]) |
| E-8 | The person's account was deleted | Identifiers match only centre records; older entries show "Deleted account" with a pseudonym; no re-identification in OPS-01 (BR-8, BR-14) |
| E-9 | Merged accounts, or a merge reversed in its window | R1 covers both accounts, labelled; after a reversal each account's entries follow it again (BR-8) |
| E-10 | An account in `account.deceased` (V1) | Its entries stay searchable; R1 internal needs a purpose; a subject version only under a data request whose owner settles representation (PRA-02) |
| E-11 | Entries past retention, or kept by a legal hold | "Entries before DATE are no longer held"; held entries show "Held" (BR-14) |
| E-12 | An entry records a deferral, a screening value or a reactive result | "Health record entry" or "Restricted clinical action", values withheld, for every role and output (BR-10) |
| E-13 | A field without a PRV-02 class, or an event type without a catalogue entry | Withheld as health; coverage warning; "Unmapped" and searchable by code (BR-10, BR-29) |
| E-14 | A filter on a specific deferral or result action | Refused; only "Health record entries" as a category (BR-10) |
| E-15 | A subject version while a class C deferral awaits contact, a DEF-03 contact is pending or a DEF-07 case is open | `pending_centre_contact`; physicians' Task; escalation after the hold period; never released early (BR-18) |
| E-16 | The data request is withdrawn or closed while the version is held | The report is `cancelled` and the physicians' Task closes |
| E-17 | Mobile-session entries recorded offline and synced two days later (SCH-07, V1) | Device and sync times shown with the flag, sorted by device time; not a gap (BR-11, BR-28) |
| E-18 | Paper back-entries after an outage | Paper date and entry time shown (BR-11) |
| E-19 | Entries stamped in UTC near midnight | Shown and grouped by the Asia/Tashkent day (BR-11) |
| E-20 | One action writes many entries (a merge, a suspension cascade) | Grouped by correlation and cause (BR-12) |
| E-21 | A donation corrected after the close-out | Original and reversing entries linked; nothing deleted (BR-12; [02 R-2]) |
| E-22 | A configuration value corrected retroactively | "As applied at the time" and "As corrected on DATE" (BR-13) |
| E-23 | A request transferred between centres | Earlier entries stay in the first centre's scope, later ones in the second's (BR-2) |
| E-24 | A centre in `centre.suspended` or `centre.closed`, or merged into another | Its administrators' assignments are suspended or revoked, so they lose access; a successor centre gets the data only through a `centre_request` export (BR-1, BR-24) |
| E-25 | A person who administers two centres | One centre context at a time; each switch is audited (ACC-07 BR-12) |
| E-26 | A platform administrator's search covers OPS-01's own activity | Those entries are left out (BR-3) |
| E-27 | A break-glass holder uses OPS-01, and the assignment ends mid-session | Read as `platform_admin`, flagged and listed in the USR-03 review; the next action after the end is refused (BR-1) |
| E-28 | The compliance officer hits the search cap during an investigation | Refused; every `super_admin` notified; only a `super_admin` lifts it until 23:59 (BR-6) |
| E-29 | A national search for one busy day | First page with "Run as report"; full result in the background (BR-7, BR-15) |
| E-30 | The requester, or a person named in the filters, tries to approve an export | Refused (BR-22) |
| E-31 | No eligible approver | The request waits; every `super_admin` gets a Task; never self-approved (BR-22) |
| E-32 | Two approvers decide at once | The first committed decision wins ([02 R-4]) |
| E-33 | The download window ended, or a re-issue changes a filter | `expired`; identical re-issue within the period without approval, otherwise a new request (BR-23) |
| E-34 | An export of 600,000 rows | Refused with "Too large — split the period" (BR-23) |
| E-35 | A failed verification or a sequence gap | Critical alert until acknowledged; reports and exports for the day say "not verified"; exporting it needs a note (BR-28) |
| E-36 | Entries arrive more than an hour after their event | Delay warning; "Entries up to HH:MM" shows the lag (BR-28) |
| E-37 | The query's natural addressee is the actor or the subject, or a centre has one administrator | The query moves to the next eligible group (BR-26) |
| E-38 | A query is never answered | Reminders, overdue flag, `no_answer` after twice the due period (BR-26) |
| E-39 | A population smaller than the sample, or entries about the reviewer | Reviewed whole; entries about the reviewer excluded and counted (BR-25) |
| E-40 | An annotation containing a phone number or PINFL | Refused with "Do not write numbers or identifiers in notes" (BR-27) |
| E-41 | No usable `compliance_officer` (vacancy, dormancy, containment) | Scheduled reports and checks run with notices to every `super_admin`; exports, reviews and R1 wait; coverage Task (section 5.3 K) |
| E-42 | The person's language is Karakalpak before LOC-04, or donor English before V1 | The LOC-01 fallback language; the request records the language used |
| E-43 | An inspector asks for direct access | No account or screen is created; inspectors receive exports only (BR-20) |
| E-44 | A disclosure under a PRA-04 notification prohibition (V1) | Left out of the subject version while the prohibition stands; shown in the internal version (BR-17) |
| E-45 | The Admin Portal is unavailable | PRV-03 keeps writing; integrity alerts still go by Telegram and SMS; scheduled reports are produced when it returns |
| E-46 | A patient named on a request asks who saw the request | Patients are not persons in OPS-01; the compliance officer searches the request as an object and exports it as `data_subject_request` for the request owner (BR-8) |

## 9. Notifications and integrations

OPS-01 messages staff only. It never writes to donors, requesters or patients, and the subject version reaches the person only through the data-request owner (BR-17). Every notice is transactional, outside the contact budget (SHD-08), on the platform line (CFG-05), in the addressee's staff language (LOC-01), sent only to verified destinations ([00 §5.1] MS-5), and never names a person or contains a health term in Telegram or SMS text ([00 §5.1] MS-3).

| Message | Trigger | Recipient | Class | T or B | Channels | Notes |
|---|---|---|---|---|---|---|
| Report ready; report failed | BR-15, BR-19 | Requester or schedule owner; `centre_admin` holders for their R6; every `super_admin` for R9, with a Task | `personal` | T | Admin Portal; Telegram | "Your audit report is ready" |
| Export approval needed; reminder | BR-22 | Eligible `super_admin` holders | `personal` | T | Admin Portal Task; Telegram | Purpose and counts in the portal only |
| Export decided, ready or expiring within 24 hours | BR-22, BR-23 | Requester; the requesting `centre_admin` for `centre_request` | `personal` | T | Admin Portal; Telegram | |
| Centre export request | BR-24 | `compliance_officer` | `personal` | T | Admin Portal Task; Telegram | |
| Donor contact needed for a data request; escalation | BR-18 | The centre's `centre_physician` holders; after the hold period also its `centre_admin` holders; the `compliance_officer` informed | `personal` | T | Blood Center Portal Task; staff bot notice (ONB-06) | Names neither the person nor the reason outside the Task |
| Audit query; reminder; overdue | BR-26 | Addressees of BR-26; the reviewer when overdue | `personal` | T | Admin Portal Task; Telegram | "An audit query needs your answer" |
| Integrity alert; reminder | BR-28 | `compliance_officer`; every `super_admin` | `personal` | T | Admin Portal; Telegram; SMS | Every `audit_integrity.alert_renotify_minutes` until acknowledged |
| Delay or coverage warning | BR-28, BR-29 | `compliance_officer` | `personal` | T | Admin Portal; Telegram | |
| Search cap refusal; lift | BR-6 | `compliance_officer`; every `super_admin` when the viewer is the compliance officer | `personal` | T | Admin Portal; Telegram | |
| No compliance officer | Section 5.3 K | Every `super_admin` | `personal` | T | Admin Portal Task; Telegram | |
| Finding follow-ups | BR-27 | `super_admin`, `platform_admin` or `centre_admin` holders; USR-03 request | — | — | Tasks | Not messages |

**Integrations**

- **Reads:** PRV-03 (entries, sequence and verification results, event types); PRV-02 (field classes and self-only fields); ACC-07 (decision records, scope checks, conflict declarations); ACC-05 (step-up); ACC-08 and USR-03 (assignments, break-glass sessions and reviews); USR-01 (person keys, masking, protected persons) with LOC-02 (cross-script names); DNR-01, DNR-07 and DNR-09 (centre person records, routes, protected staff); USR-02 (merges); ACC-06 (data requests, pseudonymised deletions); the `config_change` records of the BR-13 owners; CTR-01, SHD-01, CFG-03, ONB-05, CFG-07 and LOC-03 (reference data); DEF-01 (`donor_informed`), DEF-03 and DEF-07 (contact steps, V1) and SHD-05 (`donation_processing`) for BR-18; GMA-04 (nomination exports); from V1 PRV-04 (retention horizon, legal holds), PRA-02, PRA-04 (disclosures and notification prohibitions) and PRA-05 (incidents); NTF-01 and NTF-03 (staff notices).
- **Read by:** PRA-06 (V1: R2, S4 deep links from its alerts, review summaries); PRA-02 and ACC-06 (subject versions); PRA-05 (V1: linked entries and reports); USR-03 (break-glass review links and R4); USR-01 and DNR-09 ("Open in audit"); the configuration editors of BR-13 ("History").

## 10. Permissions and privacy

Access follows section 3, [00 §4.6 M58] and BR-1 to BR-6, with the safeguards of [00 §4.7]: SG-2 (BR-5 (d)), SG-3 (BR-22, BR-31), SG-4 (BR-1, BR-6), SG-5, SG-6, SG-8 (BR-6, BR-9, BR-21), SG-10 (BR-1) and SG-13 (BR-30). ACC-07 BR-26 keeps the compliance officer from also being a super or platform administrator.

| Role | Search and entries | Person and staff views | Reports | Exports | Reviews and annotations | OPS-01's own activity |
|---|---|---|---|---|---|---|
| `compliance_officer` | National | S3, S4; generates R1 (both versions) and R2 | All; downloads | Requests (BR-20) | Creates, decides, annotates | Yes; R9 read-only |
| `super_admin` | National | S3, S4 on screen | All on screen; reviews R9 | Second approver (BR-22) | Reads summaries and annotations | Yes |
| `platform_admin` | National | S3, S4 on screen | R3, R6, R7 on screen | None | None | No |
| `centre_admin` | Centre scope (BR-2) | S4 for its own staff, on screen | Its R6 | Requests through BR-24 | Answers queries | No |

**Personal and medical data.** OPS-01 shows no health values (BR-10). The trail is nevertheless personal data of staff and of the persons concerned, and the pattern of who touched a record can imply medical status, so person-level views, reports and exports are handled as special data: second factor, purpose, caps, masking and watermark (ZRU-547 Art. 25; Health Law 265-I Art. 45).

| Data | Personal? | Legal basis under ZRU-547; operator; processors | Retention |
|---|---|---|---|
| Audit entries shown in OPS-01 | Staff and subjects; some imply health | The operator's duty to protect personal data and answer for its processing (ZRU-547 Art. 31) and medical secrecy (Health Law 265-I Art. 45); for staff, their contract and the audit notice UT-9 of their undertaking (PRA-03). Operator: the platform operator for platform data sets; the centre for entries about its medical records, which the platform processes for it under the data agreement (DA-2, DA-6 of PRA-03) as the `OD-14` default sets | PRV-03's periods; PRV-04's schedule from V1 (OQ-7) |
| R1 internal, R2, saved searches, reviews, queries, annotations | Staff and subjects; investigation data | As above | As long as the entries they cite; files for `audit_report.file_days` |
| R1 subject version | The person; implies health | The person's right of access (ZRU-547 Art. 31) | With the data request (ACC-06; PRA-02) |
| Exports | Minimised (BR-21) | Per purpose: the State Personalization Center's supervision of operators and the Ministry of Health's supervision of the blood service, under articles legal must name (unverified, OQ-11); the operator's duty (ZRU-547 Art. 31) for internal audit, incidents and data requests; a legal matter only after PRA-04's legal-basis check (V1); a centre request as the centre's own records (PRA-03 DA-6) | Files: `audit_export.download_hours`; export records as audit entries |
| Integrity days, alerts, catalogue, settings | Not personal, apart from staff names in actor fields | The operator's duty to protect data (ZRU-547 Art. 31) | While the platform runs |

- **Processors:** none beyond Telegram and the SMS gateways that carry staff notices (`OD-14` default). OPS-01 copies no data outside the platform except approved exports; hosting follows legal's decision under ZRU-547 Art. 27-1 (`OD-14`).
- **Deletion:** when an account reaches `account.deleted`, its entries appear pseudonymised (BR-14; ACC-06); reports already generated keep the identity they were made with until their files expire.
- **Audit:** BR-30.

## 11. Localization and regional notes

- **Languages.** Screens, notices and reports are in uz-Latn, ru and en, the staff languages (LOC-01). Subject versions are in the person's language and script: uz-Latn, uz-Cyrl or ru; English for donors from V1 and Karakalpak with LOC-04; otherwise the LOC-01 fallback (E-42). Action labels, purposes and report names come from LOC-03 in four languages, uz-Cyrl derived by LOC-02, all working terms until CFG-04's legal-term review.
- **Names and scripts.** Names show in the reader's script; search matches across scripts and spellings (ш and sh, ў and oʻ, х, x and h) and treats U+02BB, U+02BC, straight, curly and backtick apostrophes alike [03 §8]; the PINFL, not the name, decides identity.
- **Identifiers.** PINFL of 14 digits [03 §4]; phones normalised to E.164 and shown masked ([00 §5.6] WR-6); document numbers upper-cased with Cyrillic look-alikes read as Latin, as USR-01 BR-8 does.
- **Time.** Asia/Tashkent, DD.MM.YYYY, the 24-hour clock and weeks from Monday ([00 §5.6] WR-7, [03 §9]); working days follow the CFG-03 calendar; "outside opening hours" in S4 uses each centre's ONB-05 hours, including Saturday hours.
- **Numbers.** Uzbek and Russian screens space thousands and use a decimal comma [03 §9]; CSV uses plain digits and ISO 8601 times with +05:00.
- **Places and organisations.** Region names from SHD-01 [03 §3] and centre names in four languages (ONB-02, CTR-01), as in the subject version's "Registrar, Samarqand viloyati qon quyish stansiyasi".
- **Local practice.** Small stations often have one administrator, so queries move up a group rather than land on the person queried (BR-26); paper back-entries are normal after outages and are shown, not treated as gaps (BR-11, BR-28).

## 12. Analytics and success metrics

**Events:** `audit_search_run` (criteria categories, purpose type, result-count band, background or not), `audit_entry_opened` (category), `audit_report_generated` (type, version, minutes to ready), `audit_subject_hold_set`, `audit_subject_hold_cleared` (working days held), `audit_export_requested`, `audit_export_decided` (outcome, hours to decision), `audit_export_downloaded`, `audit_review_completed` (items by outcome), `audit_query_answered` (working days), `audit_integrity_checked` (result), `audit_cap_refused`, `audit_cap_lifted`. Events never carry identifiers, names, purpose texts or entry details.

**KPIs:**

- G1 to G6;
- median time from a data request to a ready subject version, excluding holds, at most 2 working days;
- inspection exports ready, approval included, within 2 working days of the request;
- share of person-named OPS-01 searches with the purpose `other`, under 10%;
- share of sampled unrelated opens found `inappropriate`, falling quarter on quarter;
- unmapped event types and unclassified fields resolved within 5 working days;
- median time to acknowledge an integrity alert, under 30 minutes.

## 13. Acceptance criteria

```
AC-1 (BR-1) Given a platform_moderator, support_agent, regional_coordinator or platform_analyst, then no Audit menu exists and a direct link is refused; given a platform_admin whose undertaking became outdated after the page loaded, when they run a search, then it is refused with "Your access changed" and the screen clears.
AC-2 (BR-1, E-27) Given a break-glass platform_admin assignment, when its holder searches, then the search works as for platform_admin, its audit entry is flagged break-glass and the USR-03 review lists it; when role_assignment.break_glass_hours end during the session, then the next action is refused.
AC-3 (BR-1, BR-20) Given a platform_admin or super_admin on a ready report, then it shows on screen and no download, export, generate-R1 or annotate control exists.
AC-4 (BR-2, E-23, E-25) Given centre A's centre_admin, when they search a week, then they see entries made in A's context, including a platform_admin change to A's settings flagged "on behalf", and not centre B staff opening A's donors, USR-01 opens or OPS-01 activity; after a request moved from A to B, A sees the entries before the transfer and B those after; a person administering A and C sees one centre context at a time.
AC-5 (BR-3, E-26) Given the compliance officer's searches and a review in a period, when a platform_admin searches that period, then none of that activity appears; a super_admin sees it.
AC-6 (BR-4, E-1, E-2) Given no purpose, when a viewer searches by phone, then it is refused with "Choose a purpose"; "other" with 12 characters is refused and with 25 runs; a ticket closed longer ago than user_directory.closed_item_purpose_days cannot be the purpose; after user_directory.purpose_idle_minutes idle the next person search asks again; a search by action and centre alone needs no purpose.
AC-7 (BR-5, E-3) Given a platform_admin who is also a donor, when they search their own PINFL, then it is refused with the data-request route; when a national search covers entries about them, then those are left out with "Entries about you are not shown here".
AC-8 (BR-5, E-4) Given a person with an active support_agent assignment, when the compliance officer names them as subject with the purpose other, then it is refused with "This person needs a linked work item"; with a USR-06 ticket it runs.
AC-9 (BR-6, E-28) Given the compliance officer at audit_viewer.hourly_person_search_limit_count searches in 60 minutes, when they search again, then it is refused, every super_admin is notified, the compliance officer cannot lift the cap, and a super_admin lifts it until 23:59 with a reason.
AC-10 (BR-6) Given 16 minutes since the viewer's last person-named search, when they search a person, then step-up is asked; a failed step-up refuses the search and is audited; every export download asks for step-up.
AC-11 (BR-7, BR-15, E-29) Given a national search for one day matching 40,000 entries, then the first page shows with "Run as report", and the report prepares the full result in the background and notifies the requester when ready.
AC-12 (BR-8, E-5, E-6, E-7) Given a phone of seven digits or a PINFL of ten, then the search is refused; given "Уткир Каримов" for a person recorded as "Oʻtkir Karimov", then the match is labelled "Other script"; given 35 name matches, then nothing is listed until narrowed; given a PINFL failing the check digit, then "Search anyway?" is asked.
AC-13 (BR-8, E-9) Given a person with an account, an account merged into it and an unclaimed import at centre C, when searched by PINFL, then S3 shows entries from all three, each labelled; when the merge is reversed within its window, then each account's entries follow it again.
AC-14 (BR-8, BR-14, E-8) Given a deleted account, when searched by its former phone, then no account matches, a centre record with the same PINFL is found, and older entries show "Deleted account" with a pseudonym; search by pseudonym is offered to the compliance officer only.
AC-15 (BR-9) Given any screen, report or export, then phones show as +998 90 *** ** 67, PINFL as its last four digits and documents as type and last three characters; no full value appears.
AC-16 (BR-10, E-12) Given an entry of a deferral recorded by a physician, then every role sees "Health record entry" with actor, centre and time and its fields as "Health detail withheld — held by CENTRE"; given a DEF-03 confirmatory result entry, then it reads "Restricted clinical action"; R1, R2 and exports show them the same way.
AC-17 (BR-10, E-14) Given the action filter, then deferral, screening, result and reaction codes are not offered and a direct filter by such a code is refused; "Health record entries" is offered as a category.
AC-18 (BR-10, BR-29, E-13) Given an entry with a field PRV-02 has not classed, then its value is withheld and a coverage warning lists the field; given an event type missing from the catalogue, then its entries show under "Unmapped", remain searchable by code and a warning reaches the compliance officer.
AC-19 (BR-11, E-17, E-18, E-19) Given an entry recorded offline at 16:40 and synced two days later, then it shows both times with the flag and sorts at 16:40; given a paper entry, then the paper date and entry time show; given an entry stamped 19:30 UTC, then it falls on the next day at 00:30 Asia/Tashkent; given an MVP entry without a route, then the route reads "Not recorded".
AC-20 (BR-12, E-20, E-21) Given a USR-02 merge that wrote 12 entries and a donation reversed after the close-out, then S2 groups the merge entries by correlation, links the reversal to the original entries, and nothing is deleted.
AC-21 (BR-13, E-22) Given a rule-profile value effective 01.04.2027 and corrected retroactively on 10.05.2027, when "In force on 15.04.2027 10:00" is asked, then S5 shows "As applied at the time" and "As corrected on 10.05.2027", each with maker, checker, source and difference.
AC-22 (BR-14, E-11) Given a search reaching before the retention horizon, then "Entries before DATE are no longer held" shows; an entry kept by a legal hold shows "Held".
AC-23 (BR-15, BR-16) Given R1 internal for a person over the whole history, then it lists reads with cross-centre deferral reads marked, changes with ordinary values, disclosures including a GMA-04 nomination export, refused attempts and system counts, and leaves out the person's own actions unless the toggle is on.
AC-24 (BR-17, E-44) Given the same person and an ACC-06 access request, when the subject version is generated, then staff appear as role and organisation, "other" purposes as "Other reason recorded", refusals as a count, no internal-only reason code appears, an entry under a PRA-04 notification prohibition is absent, and the file is attached to the request and not sent by OPS-01.
AC-25 (BR-17) Given no data-request work item, when the compliance officer asks for a subject version, then it is refused.
AC-26 (BR-18, E-15, E-16) Given a person with a class C deferral without donor_informed, when the subject version is generated, then it is pending_centre_contact, the compliance officer sees only "Clinical contact pending at CENTRE" and the centre's physicians get a Task; when the flag is set, then the version becomes ready by itself; after audit_report.subject_hold_working_days working days without contact, the centre's centre_admin holders get the Task and the compliance officer is told; if the request is withdrawn meanwhile, then the version is cancelled and the Task closes.
AC-27 (BR-19) Given R3 scheduled monthly, then on the first working day after the month at audit_report.schedule_time it is ready and its owner notified; each centre's centre_admin holders receive their R6; every super_admin receives R9 with a Task, which the compliance officer cannot mark reviewed.
AC-28 (BR-20, BR-21) Given an internal_audit export of 400 person-level rows, then it is prepared without approval; the CSV holds no phone, PINFL, document number, Telegram ID or health value, persons appear as donor numbers, and the watermark and manifest name the exporter, purpose and export ID.
AC-29 (BR-21) Given an export whose filters name one person as subject, then names are included; given the same export without a named person, then persons appear only as references.
AC-30 (BR-22, E-30, E-31, E-32) Given an spc_inspection export, then it waits in pending_approval; neither the requester, nor a platform_admin, nor a super_admin named in its filters can approve; another super_admin approves with step-up; with no eligible approver every super_admin gets a Task and it waits; of two simultaneous decisions the first committed wins.
AC-31 (BR-22) Given an internal_audit export with more person-level rows than audit_export.second_approval_rows_count, then a second approver is needed; a rejection without a comment of at least 10 characters is refused.
AC-32 (BR-23, E-33, E-34) Given a ready export, then it can be downloaded 3 times within 72 hours, each audited, after which it is expired and its files deleted; a re-issue with identical filters within 14 days needs no approval, a changed filter makes a new request; an export of 600,000 rows is refused with "Too large — split the period".
AC-33 (BR-24, E-24) Given a centre_admin who requests an export, then the compliance officer gets a Task, the export is limited to that centre's scope, needs a second approver and is downloadable only by that centre administrator; given a centre in centre.closed, then its former administrator has no access and a successor receives data only through such an export.
AC-34 (BR-25, E-39) Given a population of 1,240 unrelated opens and a sample of 30, then drawing again with the recorded seed returns the same 30 entries; given a population of 12, then all 12 are reviewed; entries about the reviewer are excluded and counted.
AC-35 (BR-25) Given the recurring "Unrelated opens" template, then on the first working day after a quarter one review is created and drawn per centre in centre.active and none for a centre in centre.suspended.
AC-36 (BR-26, E-37, E-38) Given a query about an open by the only centre_admin of centre B, then it goes to the platform_admin holders; given a query about a support_agent, then it goes to the super_admin holders; an unanswered query is reminded every audit_review.query_reminder_working_days, flagged overdue after audit_review.query_due_working_days and may be closed as no_answer after twice that period.
AC-37 (BR-27, E-40) Given an item marked inappropriate without a follow-up, then saving is refused; with "Request suspension", then a USR-03 request exists; a review with a pending query cannot complete; an annotation containing a phone number is refused; a platform_admin sees no annotations.
AC-38 (BR-28, E-35, E-36) Given a sequence gap on 03.05.2027, then a critical alert reaches the compliance officer and every super_admin by Telegram, SMS and the Admin Portal and repeats until acknowledged; reports covering that day state that it is not verified; an export over that day needs a note kept in the manifest; entries arriving 70 minutes after their event open a delay warning, while offline and paper entries do not count as gaps.
AC-39 (BR-30) Given any search, open, report, export, download, approval, annotation, review action, query, cap event or settings change, then a PRV-03 entry records actor, role, scope, purpose and time, and the action appears in R9.
AC-40 (BR-31) Given a change to audit_export.second_approval_rows_count made by a platform_admin, then it takes effect only when a super_admin approves with step-up, and the compliance officer can neither make nor check it; a change to audit_review.query_due_working_days may be made by the compliance officer and checked by a super_admin; both are audited with before and after values.
AC-41 (BR-32) Given a link to PRV-03's basic search, then it opens S1 with the same scope and asks for a purpose before a person-named search.
AC-42 (E-41) Given no usable compliance_officer, then scheduled reports and integrity checks still run with notices to every super_admin, a coverage Task exists, and exports, reviews and R1 wait.
AC-43 (E-42) Given a subject version for a person whose language is Karakalpak before LOC-04, then it is produced in the LOC-01 fallback language and the request records the language used.
AC-44 (E-43) Given an inspector's request, then no account or screen is created for the inspector, and the evidence leaves only as an approved export.
AC-45 (E-45) Given the Admin Portal unavailable, then PRV-03 entries are still written and integrity alerts still go by Telegram and SMS; reports scheduled meanwhile are produced when it returns.
AC-46 (E-10) Given an account in account.deceased, then its entries remain searchable, R1 internal can be generated with a purpose, and a subject version is refused without a data-request work item.
AC-47 (E-46) Given a patient named on a request, when the compliance officer searches the request ID, then the request's entries show as an object search, and a person search for the patient's name finds no person.
```

## 14. Open questions

| # | Question | Recommended default | Owner |
|---|---|---|---|
| OQ-1 | PRV-03's PRD does not exist yet. Should PRV-03 record the entry fields of section 7 — field names that PRV-02 classes, correlation and cause, sequence numbers with a daily verification result, the persons included in every export, and the offline and paper flags — and own the event-type catalogue that OPS-01 maps? | Yes, as written here | Lead product manager with the PRV-03 author |
| OQ-2 | Does the right of access under ZRU-547 Art. 31 cover the list of accesses to a person's data, and should the subject version name individual staff? | It covers accesses; staff appear as role and organisation, not by name | Legal |
| OQ-3 | May a subject version wait for the centre's human contact (Health Law 265-I Art. 45; [00 §5.1]) within the statutory term, and is `audit_report.subject_hold_working_days` right? | Yes; 5 working days before escalation | Legal with the RBTC |
| OQ-4 | Should a `super_admin` be the second approver of audit exports, adding them to the four-eyes list of ACC-07 BR-21, and should a `platform_admin` also qualify as [00 §6.2] PR-7 allows for disclosures? | `super_admin` only, so that approvers already see OPS-01's own activity (BR-3) | Product, through ACC-07 |
| OQ-5 | Should a `centre_admin` export its own centre's audit directly ([00 §4.6 M58] gives read)? | No; the request route of BR-24 | Product, through ACC-07, with the RBTC |
| OQ-6 | Should OPS-01's own activity be hidden from `platform_admin` (BR-3), narrowing its M58 read? | Yes | Product, through ACC-07 |
| OQ-7 | How long are audit entries kept, especially those about access to donor account cards, which centres keep for decades under Ministry of Health Regulation 2556 (registered 15.01.2014, amended 2016 and 2022) Art. 17? | PRV-04 sets the schedule; OPS-01's records last as long as the entries they cite | Legal, through PRV-04 |
| OQ-8 | Should the values of reports, export requests, reviews, queries and alerts become machines in `02-lifecycles`? | No: feature-local attribute values (section 5.4) | Lead product manager |
| OQ-9 | Are the `audit_*` names and defaults right, and should they enter [00 §7]? | Feature configuration as proposed; reviewed after two quarters of use | Product with the compliance officer |
| OQ-10 | Should CFG-07 add `audit_export_decision` and `audit_review_cancellation` codes? | Yes; until then a free-text reason of 10 to 500 characters | Owner of CFG-07 |
| OQ-11 | Under which articles do the State Personalization Center and the Ministry of Health inspect, and in what format do they expect evidence? | CSV and PDF with the manifest; articles named by legal (unverified) | Legal |

Rows this PRD depends on ([00 §5.5] RF-5):

| Row | Behaviour that depends on it | Default assumed | Owner | How the PRD stays changeable |
|---|---|---|---|---|
| `OD-14` | Operator of the entries, reports and exports (section 10) | "Platform operates accounts, requests, pledges, recognition; centres operate medical records, deferrals, results; Telegram, SMS gateways, maps and OneID/MyID are processors" | Legal | Section 10 table; the subject version's processor list (BR-17) |
| `OD-05` | Cross-centre deferral reads in R1 and R6 (BR-16) | "Existence, class and end date only; reason stays with the issuing centre; until settled, 'deferred, contact issuing centre'" | Ministry / State Personalization Center | Reads are marked whatever the payload; BR-10 withholds the payload in every case |
| `OD-13` | Whether a centre's audit is part of its own records, behind the `centre_request` route (BR-24) | "Record system for stations without a BECS and for hospital blood departments; engagement layer elsewhere" | RBTC with each centre | BR-24; OQ-5 |
| [00 §6.2] PR-7 | Second approver of exports (BR-22), modelled on the disclosure approvers | A `super_admin` only (OQ-4) | Product, through PRA-04 and ACC-07 | The approver role in BR-22 |
| [00 §6.2] PR-9 | Maker and checker for OPS-01 settings (BR-31) | Two people, the checker a `super_admin` | Product, through ACC-07 | BR-31 table |
| CFG-03 open question 1 | `config_change` states shown in S5 (BR-13) | Draft, pending approval, scheduled, active, superseded, rejected, withdrawn, cancelled, with the flag `corrected` | Lead product manager | S5 shows whatever states `02-lifecycles` adopts |
| [03 U1] | PINFL check digit in person search (BR-8) | A failed check asks "Search anyway?" | State Personalization Center | USR-01 BR-8, which OPS-01 follows |
