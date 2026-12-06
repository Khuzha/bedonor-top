# ONB-01 — Blood centre onboarding and verification

| Field | Value |
|---|---|
| Feature ID | ONB-01 |
| Portal | Blood Center Portal |
| Area | Centre Onboarding, Profile and Staff Channels (ONB) |
| Priority | MVP |
| Status | Draft |
| Depends on | CTR-02, ACC-08, PRA-03 |
| Related | ONB-02, ONB-03, ONB-04, ONB-05, ONB-06, CTR-01, CTR-05, PRA-01, ACC-01, ACC-03, CFG-03, CFG-06, CFG-07, DNR-07, MOD-07, SCH-01, STK-01, STK-02, HOS-01, TRS-02, PUB-03, USR-06, SAF-03, PRV-03 |

## 1. Summary

ONB-01 is the centre side of joining Bedonor. A facility's authorised representative (the applicant), or a platform administrator on its behalf, applies with the licence, INN, SHIF, contacts, planned sites, intended services and systems. The facility's head or power-of-attorney holder (the authorised signatory) accepts the platform agreements (`PRA-03`) and confirms the applicant. A platform administrator verifies with independent checks (`CTR-02`), and the approved centre completes a computed checklist to a go-live gate and becomes a connected centre [00 §2.7 Connected centre]. It serves [00 P8] and [00 P9] and co-owns the `centre` lifecycle with `CTR-02` [02 §9.1]. As in DonorUA AID, where coordinators verify a director's or authorised person's form before any facility account exists, nothing is granted before verification; unlike eRaktKosh, whose uneven stock updates outside the metros leave stale data public, nothing about a centre is published before its checklist is complete.

## 2. Goals and non-goals

- **Goals:** no staff access, donor-facing activity or public page before verification and accepted agreements, and no forged application reaching `centre.onboarding` (zero in the audit); no go-live with a mandatory item open; the RBTC and every pilot-region centre live before `CFG-06` opens donor registration there; at least 90% of decisions within `centre.verification_sla_working_days` [02 §16.7]; median approval-to-go-live of 45 days or less for regional stations.
- **Non-goals:** the review queue, recording of checks, escalation, suspension, reinstatement, closure and cascades (`CTR-02`, [02 §15.4]); registry entries and their visibility (`CTR-01`); the capability matrix (`CTR-05`); agreement texts, versions and the register (`PRA-01`, `PRA-03`); invitations, undertakings, second factor and the `role_assignment` lifecycle (`ACC-08`, `ACC-05`); checklist item content (owners in BR-11); re-acceptance by a live centre (`PRA-03` with `CTR-02`); acting for a live centre (`CTR-03`, V1); hospital verification (`HOS-02`, V1); organisations that recruit without collecting (`ACC-09`, V1).

## 3. Users and roles

| Actor | Who | Does |
|---|---|---|
| Applicant | Any signed-in account authorised by the facility, usually the deputy who runs daily administration [00 P8]; drafts at any identity level, submits at `identity_level.level_1` or above [00 §4.2]; becomes the first centre administrator [00 §4.4] | Prepares, submits, answers change requests, withdraws |
| Authorised signatory | Facility head or power-of-attorney (ishonchnoma) holder [00 P8]; after approval a `centre_admin` with the authorised-signatory designation [00 §4.4] | Accepts or declines, confirms or replaces the applicant (BR-21), withdraws |
| `centre_admin` | [00 §4.3] | Works the checklist, requests go-live and changes [00 §4.6 M38] |
| Other centre roles | `centre_registrar`, `centre_nurse`, `centre_physician`, `centre_lab`, `centre_inventory`, `centre_moderator`, `centre_coordinator` | Read the checklist (M38); do their items in owner features, for example `centre_inventory` the stock baseline (M34) |
| `platform_admin` | [00 P9] | Prepares on behalf (A1); verifies and decides in `CTR-02`; waives; confirms go-live; decides changes; withdraws (M39) |
| `compliance_officer` | [00 §4.3] | Records paper acceptances (`PRA-03`, M56); reads (M39) |
| `support_agent`, `platform_moderator`, `super_admin`; `regional_coordinator` (V1, own region) | [00 §4.3] | Read applications without document files (M39, BR-19) |
| `system` | Timers | Purge, reminders, lapse, stale and expiry Tasks |

The applicant capability needs a matrix row (Q-8): "Prepare and submit a centre application": own applications, submission at level 1; `platform_admin` full; `compliance_officer`, `super_admin`, `support_agent`, `platform_moderator` read; `regional_coordinator` read for its region from V1.

## 4. User stories

1. As a station's deputy director, I want to apply online with our licence and identifiers so that we join without carrying paper to Tashkent.
2. As a director [00 P8], I want to accept the agreements on my phone, or on paper, and confirm who administers us so that nobody connects the station without my authority.
3. As a first centre administrator, I want a checklist that updates itself from our real setup so that I know what stands between us and go-live.
4. As a platform administrator [00 P9], I want independent checks and a second pair of eyes so that a forged application is stopped before any staff access exists.
5. Unhappy: as an applicant, I want every requested change itemised so that one round of corrections is enough.
6. Unhappy: as a director, I want our official email told when someone applies in our name, and a stalled onboarding flagged rather than silently abandoned.

## 5. How it works

### 5.1 Entry points

- "Connect your centre" (Markazni ulash / Подключить центр) on the Blood Center Portal sign-in page and the public "For blood centres" page (`PUB-01`); registration by phone first if needed (`ACC-01`).
- The applicant's start page (S1), also reached from support (`USR-06`); the signatory's acceptance link (BR-5).
- Admin Portal "Centres › New application" for applications prepared on behalf (A1).
- After approval, the checklist (S5) is the portal home of every staff member of a centre in `centre.onboarding`.

### 5.2 Main flow

1. The applicant opens "Connect your centre"; S1 lists what to prepare and their applications.
2. They pick a registry entry, or "My facility is not listed" with a type (BR-2); a private draft starts (BR-1, BR-4).
3. They fill the section 7 data, saved per section (BR-3, BR-4), deciding on duplicates (BR-6).
4. They name the signatory or tick "I am the signatory" (A4); the acceptance request goes out (BR-5, BR-20).
5. The signatory signs in with that number (`ACC-01`), reaches level 1 if needed (`ACC-03`), reads the summary and agreements, and accepts with a one-time code or declines; `PRA-03` records the answer and the applicant is told.
6. "Review" lists open errors and the expected decision date (BR-9); "Submit" with a step-up code runs BR-7.
7. A `platform_admin` reviews in `CTR-02` (BR-8) and approves (BR-10), asks for changes (A3) or rejects with a `CFG-07` code (BR-12).
8. On approval, site drafts, `centre_admin` invitations through `ACC-08` and the checklist appear (BR-10, BR-11); invitees accept with the role's undertaking and a second factor [00 §4.7 SG-5].
9. Staff complete items in the owner features; statuses update themselves (BR-11).
10. A `centre_admin` requests go-live; a `platform_admin` who is not a party confirms after the gate is re-checked (BR-13), with the effects of BR-14.

### 5.3 Alternative flows

- **A1 Prepared on behalf.** A `platform_admin` uses the same wizard in the Admin Portal from the facility's documents (paper included, section 8), naming the first administrator and the signatory by mobile number. It is marked "Prepared by the platform", still needs the acceptance (BR-5), is submitted with a step-up code, has change requests answered by a `platform_admin` and is approved by another (BR-8 (g)). The first administrator needs an account only for the `ACC-08` invitation.
- **A2 Separate signatory.** The link works only for the named number and for `centre.signatory_acceptance_valid_days` (proposed), with a halfway reminder; after expiry or decline the applicant resends (BR-20) or names another signatory.
- **A3 Changes requested.** `centre: pending_verification → needs_changes` with itemised requests; the applicant edits anything but the facility and resubmits (`centre: needs_changes → pending_verification`), with changes highlighted to the reviewer and the clock restarted (BR-9). A changed legal name, INN, applicant or signatory needs a new acceptance (BR-5). Halfway reminder and lapse per BR-12.
- **A4 Applicant is the signatory.** Own authority document and one-time code; later one `centre_admin` assignment with both designations (BR-10); flagged to the reviewer; the independent call stays mandatory (BR-8).
- **A5 Paper acceptance.** A printed Bedonor acceptance form with the summary and agreements, signed and sealed, scanned to support and recorded by a `compliance_officer` (BR-5 (g), Q-1).
- **A6 Re-application** from a copy (BR-12). **A7 Replacing the applicant** (BR-21).

### 5.4 States and transitions

The `centre` machine [02 §9.1] is used without new states or transitions; meanings, visibility and cascades are those of [02 §9.1.1] and [02 §15.4]. A draft is outside the machine. Reason codes come from the `CFG-07` family `facility_status`.

| State | Centre-side meaning | Allowed transitions | Who or what triggers | ONB-01 behaviour |
|---|---|---|---|---|
| `centre.listed` | Registry entry, not connected | → `pending_verification` (submission); → `archived` (facility gone, `CTR-01`) | Applicant or `platform_admin` on behalf; `platform_admin` for archiving | Only state an application is submitted from (BR-2, BR-7) |
| `centre.pending_verification` | Under review; application locked | → `onboarding`; → `needs_changes`; → `listed` (rejected: `unlicensed_facility`, `duplicate_registry_entry`, `applicant_not_authorised`, `invalid_documents`, `facility_type_out_of_scope`) | `platform_admin` | BR-8 to BR-10; "Ask to withdraw" (BR-12) |
| `centre.needs_changes` | Applicant's turn | → `pending_verification` (resubmitted); → `listed` (lapsed or withdrawn) | Applicant; `platform_admin` for on-behalf applications; `system` (lapse); the signatory as applicant-side party (proposed, Q-3) | A3, A7, BR-12, BR-21 |
| `centre.onboarding` | Verified; checklist open; nothing public | → `active` (go-live); → `listed` (withdrawn or abandoned) | `centre_admin` requests, `platform_admin` confirms; the authorised-signatory `centre_admin` or `platform_admin` withdraws | BR-11, BR-13 to BR-16, BR-18 |
| `centre.active` | Connected | → `suspended`; → `closed` | `platform_admin` (`CTR-02`), incident suspensions also at the `compliance_officer`'s request | Checklist read-only; BR-17 |
| `centre.suspended` | Operations stopped; staff keep read and close-out access | → `active`; → `closed` | `platform_admin` | Checklist read-only; "Request a change" stays open for a renewed licence or authority (BR-17) |
| `centre.closed` | Left the platform | → `active` within `centre.reopen_window_days` if closed in error; → `archived` after `centre.archive_after_days` | `platform_admin`; `system` | Not selectable (BR-2) |
| `centre.archived` | Terminal | None | — | Not selectable |

Also used: `site: draft → active` and discarding a site draft without a state [02 §9.2.1]; `role_assignment: invited → active`, `invited → expired`, `invited → cancelled`, and `active`, `blocked` or `suspended` → `revoked` [02 §10.3.1].

### 5.5 Screens and key UI elements

- **S1 Start page:** what to prepare, usual review time, an identity-level banner with the `ACC-03` link, own applications with state and reference; empty: "No applications yet".
- **S2 Wizard:** Facility, Identifiers and licence, Address and contacts, Planned sites, Services and systems, People, Agreements, Review; per-section save state (BR-4), duplicate panel (BR-6), upload retry, "Search is not available, try again", "Submit" disabled with reasons. In the Admin Portal: "Prepared by the platform" and paper reference and date.
- **S3 Acceptance (mobile-first):** summary (facility, type, INN, applicant's name and position, planned sites); agreements with version, effective date and language; "Accept" (one-time code), "Decline" with note, "This is not me"; states: expired, wrong number ("Sign in with the number this link was sent to"), already answered, superseded version.
- **S4 Status:** state, reference, expected date or "Taking longer than usual", change requests with "Respond", reason text, "Ask to withdraw", "Withdraw", "Replace the applicant" (signatory), "Start again from this application".
- **S5 Checklist:** items with owner, status, time and link; waivers with justification; "Request go-live" disabled with open items; an open request with "Cancel request"; "Public page pending"; "Withdraw onboarding" for the authorised signatory only; on load failure "The checklist could not be loaded; statuses are unchanged".
- **S6 Verified details:** the BR-17 fields with "Request a change", open requests and expiry warnings.

## 6. Business rules

**BR-1 Who may apply.** (a) An account in `account.active` may draft at any identity level; one in `account.suspended`, `account.banned` or `account.pending_deletion` cannot start, edit or submit. (b) Submission needs the signatory and, for self-service, the applicant at `identity_level.level_1` or `identity_level.level_2`, not `identity_level.under_review` [00 §4.2]. (c) An account holds at most `centre.applications_per_account_max_count` (proposed) open applications (drafts, `centre.pending_verification`, `centre.needs_changes`) and one draft per facility (a new-entry draft's facility is its INN); on-behalf applications are exempt. (d) A facility has at most one application in `centre.pending_verification` or `centre.needs_changes`; of parallel submissions the first committed wins [02 R-4] and the others get "An application for this facility is already being reviewed", keeping their drafts.

**BR-2 Facilities and types.** (a) The picker searches `CTR-01` by name in either script (`LOC-02`), region, INN or SHIF; entries with public visibility off appear only on an exact INN or SHIF. (b) Only `centre.listed` is selectable; other states show a message naming nobody: `centre.pending_verification`, `centre.needs_changes`, `centre.onboarding`: "An application for this facility is already in progress"; `centre.active`: "Your organisation is already connected; ask your centre administrator for access or add sites"; `centre.suspended`: "Contact your centre administrator"; `centre.closed`, `centre.archived`: "Contact support". A centre closed in error is re-opened by a `platform_admin` within `centre.reopen_window_days`; later, rejoining needs a new linked entry (`CTR-01`). (c) "My facility is not listed" offers Republican centre, regional station, departmental station and private plasma centre [00 §2.7 Facility type]; republican stations are typed by `CTR-01` [03 U3]. (d) Not offered, with pointers: hospital blood departments (sites of their serving centre, `ONB-03`, Q-2), mobile units (`ONB-03`), the production enterprise (registry only), and organisations that recruit without collecting (Law 402-II "On donation of blood and its components" (2002, last amended 30.12.2025) Art. 16; `ACC-09`, V1).

**BR-3 Validation** (on save and at submission). (a) INN: 9 digits [03 §4]. (b) SHIF: 3 Latin letters and 6 digits [03 §4], upper-cased, with the Cyrillic look-alikes А В Е К М Н О Р С Т У Х converted to A B E K M H O P C T Y X and any other letter refused; or "No SHIF" with a 20-500 character explanation, flagged to the reviewer. (c) Licence: number; issue date not after today; expiry after today or "No expiry stated"; at least one collecting activity (blood and component collection, or plasma collection); at least one file. (d) Phones in E.164 [03 §5]; the applicant's and signatory's mobiles follow `ACC-01` (landline area codes refused, an unknown operator code confirmed once); only the official phone may be a landline. (e) `SHD-01` region and district codes valid on the day of saving and on the day of submission. (f) 1-20 planned sites with name, kind, region, district and address; a hospital blood department site names its `HOS-01` hospital, or "Hospital not in the list" with name and district for the reviewer to add. (g) Signatory name, position, mobile, basis and authority file; a power of attorney's end date not before today. (h) PDF, JPG or PNG within `centre.application_file_max_mb` and `centre.application_files_per_document_max_count` (proposed); unreadable or password-protected files refused at upload.

**BR-4 Drafts.** (a) Not a state [02 §9.1]; seen only by its author, or by every `platform_admin` for on-behalf drafts. (b) Saved per section; "Saved at HH:MM" only once confirmed, else "Not saved, retry" (DP-1). (c) A section saved on another device since it was opened is refused with "Changed on another device at HH:MM; reload". (d) Deleted with its files at 23:59 on the last day of `centre.draft_retention_days` after the last saved edit, after a reminder on the morning of the halfway day (rounded down); any saved edit restarts the period; the centre state never changes; the deletion is audited; deleting the account (`ACC-06`) deletes its drafts.

**BR-5 Signatory acceptance.** (a) The signatory heads the facility (appointment order attached) or holds a power of attorney in date on the acceptance day (attached). (b) The request goes out when the signatory is named or replaced, or on resend (BR-20); the link works only after signing in with the named number (`ACC-01`) and for `centre.signatory_acceptance_valid_days` (proposed), with a reminder on the halfway morning and an expiry notice to the applicant. (c) S3 shows the summary and the current versions of the agreements `PRA-03` marks applicable (default: the platform terms and the data-processing or joint-operator agreement reflecting the `OD-14` default), in a `PRA-01` language the signatory picks. (d) "Accept" with a one-time code accepts them for the facility and confirms the applicant as first centre administrator; `PRA-03` records versions, language, time, channel, reference and signatory account. "Decline" takes a note of up to 500 characters; "This is not me" also bars the number (BR-20). (e) An acceptance belongs to one application and stops counting when the facility, legal name, INN, applicant or signatory changes or a newer applicable version takes effect; other edits keep it; on-behalf applications need it too. (f) A newer version during `centre.pending_verification` triggers a new request at once; state and clock continue; approval waits (BR-8). (g) Paper route: only a `compliance_officer` records an acceptance from the signed and sealed Bedonor form, with channel "paper" and the scan (A5, Q-1).

**BR-6 Duplicates.** (a) A match is an identical INN, SHIF or licence number, or a legal or short name in the same region that `LOC-02` treats as the same, against `CTR-01` entries and undecided applications, checked on leaving the identifier sections, at "Review" and at submission. (b) The applicant sees only entries with public visibility on (name, type, region, state), plus "A registry entry with these identifiers exists" for an exact INN or SHIF on a hidden entry, never another application; per match they choose "This is my facility" (switching where BR-2 allows) or "Continue" with a 10-500 character reason. (c) An INN of a facility in `centre.active` shows "Your organisation is already connected; add new locations as sites (`ONB-03`)". (d) The reviewer sees every match and reason.

**BR-7 Submission.** (a) Needs BR-1 and BR-3, the required files, a current acceptance, every duplicate decided and a step-up one-time code [00 §2.13 Step-up confirmation]. (b) One all-or-nothing action: the reference ("CA-" and 6 digits, proposed); for a facility not listed, a `CTR-01` entry in `centre.listed` with public visibility off; `centre: listed → pending_verification`; lock; a `CTR-02` Task; the clock (BR-9); the section 9 notices. On failure nothing is submitted and "Not submitted, try again" shows (DP-1). (c) When the registry entry holds an official email, the facility notice goes there so that the real facility learns of the application.

**BR-8 Approval preconditions.** `CTR-02` records each check; approval is refused, listing what is missing, until: (a) the licence is authentic, in force on the approval day or "No expiry stated", and lists a collecting activity (plasma collection for a private plasma centre); (b) INN and SHIF, or its explained absence, match the licence and registry; (c) the registry match or new entry (type, `SHD-01` region) is accepted and every hospital blood department site has a `HOS-01` hospital; (d) the authority document is in date and names the signatory, whose authority was confirmed by calling the facility's official number taken from an independent source (`CTR-01` entry, a Ministry of Health list or a public directory), never from the application; (e) the signatory and, for self-service, the applicant are at level 1 or above, not under review, with accounts in `account.active` or `account.locked`; (f) the acceptance covers every current applicable version; (g) the approver is not the applicant, the signatory or anyone named in the application, nor, for an on-behalf application, its preparer while another `platform_admin` is active; when none is, approval is allowed, flagged and a `compliance_officer` review Task opens (extending [00 §4.7 SG-2], proposed). The reviewer never edits the applicant's data; corrections go through `centre.needs_changes`.

**BR-9 Decision clock.** The expected decision date is the `centre.verification_sla_working_days`-th platform working day after the day of submission, which never counts: Monday to Friday minus national non-working days plus moved working days of the `CFG-03` five-day calendar, in Asia/Tashkent [01 §1.4 R-DATE-01]. From the next day the status shows "Taking longer than usual". Resubmission computes a new date [02 §9.1.1]; escalation is `CTR-02`'s.

**BR-10 Approval effects** (one commit; on failure nothing changes). (a) `centre: pending_verification → onboarding`. (b) Confirmed type and effective capabilities: the type's `CTR-05` policy plus any per-facility override with a justification [02 §9.1.2 inv. 3]; a private plasma centre keeps the `OD-04` default unless licensed for more. (c) The stance [02 §9.1.2 inv. 4], proposed as "system of record" for a station or the Republican centre answering "BECS used: No" and "engagement layer" otherwise, as the `OD-13` default reads, and confirmed by the reviewer. (d) The confirmed legacy flag (BR-22). (e) Each planned site becomes a `site.draft` (`ONB-03`). (f) `ACC-08` invitations scoped to the whole centre: the applicant (on behalf, the named first administrator) as `centre_admin` with the first-centre-administrator designation, and the signatory with the authorised-signatory designation; one assignment with both when one person. (g) The checklist (BR-11) and the stale clock (BR-18). (h) The section 9 notices. These confirmed fields change later only through BR-17.

**BR-11 Checklist.** (a) Statuses are computed from the owner features on every change, never set by hand: "Not started", "In progress", "Done", "Not applicable" (condition false) or "Waived". (b) A `platform_admin` may waive a "Yes" item with a 20-1,000 character justification, shown with author and consequence; a waiver can be withdrawn before go-live and is moot once the item is "Done". "No" items (the go-live minimum of [02 §9.1.2 inv. 2], the legal items and the profile that go-live publishes) are never waived; advisory items never block. (c) Conditions recompute when capabilities, type, stance or legacy flag change.

| Item | Owner | Applies when | Done when | Waivable |
|---|---|---|---|---|
| CL-1 Agreements | `PRA-03` | Always | The authorised signatory's acceptance covers every current applicable version | No |
| CL-2 Authorised signatory | `ACC-08` | Always | A `centre_admin` assignment with the designation is `role_assignment.active` and its authority document in date | No |
| CL-3 Administrator | `ACC-08` | Always | One `centre_admin` assignment is `role_assignment.active` (the signatory's counts) | No |
| CL-4 Public profile | `ONB-02` | Always | `ONB-02` required fields saved and the page previewed at least once | No |
| CL-5 Opening site | `ONB-03` | Always | One `site.draft` with the minimum set of [02 §9.2.1] (address and map pin, hours, donation types, walk-in policy) marked "Open at go-live" | No |
| CL-6 Settings | `ONB-05` | Always | A `centre_admin` confirmed them; seeded defaults may stand | Yes: seeded defaults apply |
| CL-7 Capacity | `SCH-01` | An opening site's walk-in policy includes slots (`ONB-05`) | Capacity (simple mode or weekly template) effective by the preferred go-live date, or today | Yes: no bookable slots until it exists |
| CL-8 Desk and physician | `ONB-04` | Capabilities include recording donations (`CTR-05`) | Each opening site has an active `centre_registrar` and `centre_physician` [00 §4.7 SG-1] | Yes: that site checks in and records on paper (DP-3, DP-5) |
| CL-9 Moderation | `MOD-07` | Capabilities include request moderation | Moderation hours, an active `centre_moderator`, and an on-call rota per `MOD-07` covering the time outside those hours from the preferred go-live date (`OD-06`) | No |
| CL-10 Stock baseline | `STK-01`, `STK-02` | Capabilities include publishing need levels | Each opening site has a baseline or manual need level within `STK-02` freshness | Yes: `need_level.unknown` shown |
| CL-11 Exclusion import | `DNR-07` | Confirmed legacy flag on (BR-22) | Pass 1 finished with its reconciliation report | No |
| CL-12 On-call reach | `ACC-02`, `ONB-06` | Advisory, with CL-9 | Every on-call `centre_moderator` linked to Telegram | — |
| CL-13 Hospital routing | `HOS-01` | Advisory, with CL-9 | A `platform_admin` confirmed which hospitals will route to the centre | — |
| CL-14 Mobile units | `ONB-03` | Advisory | One mobile unit `mobile_unit.in_service` | — |

**BR-12 Re-application, withdrawal and lapse.** (a) A facility back in `centre.listed` can be applied for again; "Start again from this application" copies the data (files only while retained, Q-5) into a linked draft, and the reviewer sees earlier codes. (b) After `applicant_not_authorised` submission needs another signatory number or a new authority file; after `duplicate_registry_entry` the other entry is preselected. (c) In `centre.needs_changes` the applicant or signatory withdraws after a confirmation step: `centre: needs_changes → listed` with `withdrawn_by_applicant` (proposed, Q-9). (d) In `centre.pending_verification`, "Ask to withdraw" only notes the `CTR-02` Task; the reviewer moves the application to `centre.needs_changes` with "Withdrawal requested", where the applicant withdraws or it lapses (Q-3). (e) At 23:59 on the last day of `centre.needs_changes_timeout_days`, counted from entry into `centre.needs_changes`, `system` runs `centre: needs_changes → listed` with `application_lapsed` (proposed, Q-9), after a halfway reminder.

**BR-13 Go-live.** (a) Any `centre_admin` requests go-live when every mandatory item is "Done", "Waived" or "Not applicable" and the licence and authority document are in date, with an optional preferred date (today or later) and a note of up to 500 characters; a `CTR-02` Task opens, due on that date or at once; one request at a time; any `centre_admin` may cancel it. (b) If a mandatory item stops passing, an open request is returned with the list. (c) Only a `platform_admin` who is not the applicant, the signatory or a `centre_admin` of the centre confirms (extending SG-2, proposed); the gate is evaluated at commit [02 R-4], and a failure refuses it, keeps `centre.onboarding` and sends the list. (d) Regional enablement is not awaited; donor-facing features follow `CFG-06` [02 R-7].

**BR-14 Go-live effects.** (a) One commit: `centre: onboarding → active`, and every site marked "Open at go-live" meeting the minimum set runs `site: draft → active`, recorded as triggered by the `centre_admin` who marked it ([02 §9.2.1] allows it when the centre goes live at the same time); other sites stay drafts. (b) The [02 §9.1.1] effects: public pages (`PUB-03`, `APT-01`); possible serving and crediting centre (`HOS-01`, `RSP-04`) and, from V1, retesting centre (`DEF-04`), with new requests of its hospitals routed to it; the staff bot (`ONB-06`); notices; the region told from V1 (`CTR-04`). (c) Requests already at the fallback centre stay there unless `TRS-02` transfers them. (d) A publication failure shows "Public page pending" and retries (`PUB-03`) without undoing go-live. (e) The checklist turns read-only, waivers visible.

**BR-15 Nothing public before go-live.** Until `centre.active` the centre gets no requests (fallback through `TRS-02` [02 §9.1.1]), bookings, intents or pledges, sends no outreach, publishes no need level and records no attendance; the staff bot answers "Your centre is not live yet"; its sites stay drafts [02 §9.2.3 inv. 1]; the public sees the registry listing unchanged (`PUB-03`). Staff may invite colleagues (`ONB-04`), configure owner features, preview the page, link Telegram and run `DNR-07` imports.

**BR-16 Withdrawal during onboarding.** (a) The `centre_admin` whose authorised-signatory assignment is `role_assignment.active` withdraws with a one-time code (`withdrawn_by_facility`, proposed, Q-9); a `platform_admin` does so on the facility's written request with that code, or after BR-18 Tasks with `onboarding_abandoned` (proposed). (b) After a screen listing the consequences, one commit runs `centre: onboarding → listed`; assignments in scope in `active`, `blocked` or `suspended` → `role_assignment.revoked`, invitations → `role_assignment.cancelled`; site drafts are discarded [02 §9.2.1] with the profile, settings, capacity and stock data set up during onboarding; `DNR-07` imports roll back (Q-6); an open go-live request is cancelled; notices go out. (c) The registry entry keeps its fields and visibility; the application, checks, acceptances and audit are kept (section 10).

**BR-17 Verified details after approval.** (a) Legal name, INN, SHIF, licence, type, stance, legacy flag, signatory and authority document change only through "Request a change" by a `centre_admin`, with a file and a reason of up to 500 characters, in `centre.onboarding`, `centre.active` or `centre.suspended`, one open request per field; a `platform_admin` decides in `CTR-02`; the old value holds meanwhile and the state never changes [02 §9.1.1]. (b) A new signatory gets the designation through `ACC-08`, the previous holder loses it, the agreement stays in force, and later versions are accepted by the new signatory (`PRA-03`). (c) For a dated licence or power of attorney, every `centre_admin` is told and a `platform_admin` Task opens `centre.licence_expiry_reminder_days` (proposed) before the end date and on it. An expired power of attorney opens CL-2 or, on a live centre, marks the designation "Authority expired", which `PRA-03` and, from V1, `DNR-06` treat as not authorised. An expired licence without a verified renewal leads a `platform_admin`, never the system, to decide on suspension (`licence_suspended`).

**BR-18 Stale onboarding.** The clock starts at approval and restarts when an item becomes "Done", "Not applicable" or "Waived" or go-live is requested; after `centre.onboarding_stale_days` without a restart a `platform_admin` Task opens and every `centre_admin` is told, repeating each period. Withdrawal stays a human decision (BR-16).

**BR-19 Data minimisation and audit.** (a) No donor, patient or health data is asked for; a reviewer deletes a file containing such records, with a reason the applicant is told. (b) Document files are shown only to their uploader, the signatory (own authority document), `platform_admin` and `compliance_officer`; each opening is audited. (c) Every create, edit, upload, deletion, acceptance event, submission, check, decision, waiver, go-live event, withdrawal, replacement and change request is audited with actor, role, scope, channel, reason and time (`PRV-03`, [02 R-2]).

**BR-20 Acceptance-request limits.** At most `centre.signatory_requests_per_day_max_count` (proposed) acceptance or replacement requests per application per calendar day (Asia/Tashkent), then "You can send again tomorrow"; a number that answered "This is not me" cannot be named again on that application; both events are reported to `SAF-03`.

**BR-21 Replacing the applicant.** In `centre.needs_changes` the signatory may name a new applicant (mobile and position), who gets access by signing in with that number through a link under BR-5 and BR-20; the previous applicant loses access at once and is told; the signatory's acceptance is renewed; reference and history stay. In `centre.pending_verification` the reviewer first moves the application to `centre.needs_changes` ("Replace the applicant"). After approval, administrators change through `ONB-04` and `ACC-08`.

**BR-22 Legacy registry.** A facility holds a legacy registry if it keeps any record of past donors, exclusions or deferrals, on paper or electronically, as the records of Ministry of Health Regulation 2556 (registered 15.01.2014, amended 2016 and 2022) Art. 17 are. "No" requires confirming that the facility never registered donors and is flagged to the reviewer for a station or the Republican centre. The flag confirmed at approval decides CL-11 and is read by `CFG-06` for regional registration [02 §9.1.2 inv. 2]; it changes later only through BR-17.

| Parameter | Default | Who can change |
|---|---|---|
| `centre.draft_retention_days` | 30 days after the last saved edit [02 §16.7] | `platform_admin` through `CFG-03`, audited |
| `centre.verification_sla_working_days` | 10 platform working days [02 §16.7] | As above |
| `centre.needs_changes_timeout_days` | 30 days [02 §16.7] | As above |
| `centre.onboarding_stale_days` | 60 days [02 §16.7] | As above |
| `centre.reopen_window_days`, `centre.archive_after_days` | 30 and 180 days after `centre.closed` [02 §16.7] | Read here; owner `CTR-02` |
| `role_assignment.invitation_valid_days` | 7 days [02 §16.8] | Read here; owner `ACC-08` |
| `centre.signatory_acceptance_valid_days` (proposed) | 7 days | `platform_admin` through `CFG-03`, audited |
| `centre.signatory_requests_per_day_max_count` (proposed) | 3 per application | As above |
| `centre.applications_per_account_max_count` (proposed) | 3 | As above |
| `centre.licence_expiry_reminder_days` (proposed) | 60 days before the end date | As above |
| `centre.application_file_max_mb`, `centre.application_files_per_document_max_count` (proposed) | 10 MB; 5 files | As above |

Proposed names are offered for [02 §16.7] under [00 §5.5 RF-2] (Q-8). As co-owner of [02 §17 OI-10], ONB-01 confirms the `centre.*` defaults above.

## 7. Data

Visibility: **P** parties (applicant, signatory); **R** reviewers (`platform_admin` edits where stated; `compliance_officer`, `super_admin` read); **PR** platform readers (`support_agent`, `platform_moderator`, the region's `regional_coordinator` from V1); **C** the centre's `centre_admin` after approval (M39, M56). Other centres see nothing. Files follow BR-19 (b).

| Field | Type | Required | Validation / allowed values | Notes (personal data? visible to whom?) |
|---|---|---|---|---|
| Reference; origin | "CA-" and 6 digits (proposed); self-service, prepared by the platform, or entered from paper (paper reference, original date) | System | Unique; DP-6 | Not personal; P, R, PR |
| Registry entry; declared and confirmed type | `CTR-01` link or "new entry"; [00 §2.7 Facility type] | Yes; confirmed at approval | BR-2, BR-10 | Organisation; all |
| Legal name as on the licence; short name | Text 3-300, any script; text 2-60 | Yes | Transliterated for search (`LOC-02`) | Organisation; all; seeds `ONB-02` |
| Parent body | Text 2-200 | Departmental station | — | Organisation; all |
| INN; SHIF or "No SHIF" with explanation | 9 digits; 3 letters and 6 digits, or text 20-500 | Yes | BR-3 (a), (b) | Organisation; all |
| Licence number, issue date, expiry or "No expiry stated", authority, activities | Text 1-50; dates; text 2-200; multi-select (blood and component collection, plasma collection, testing, processing, storage and issue, other) | Yes | BR-3 (c) | Organisation; all |
| Licence files; authority document files | Files | Yes | BR-3 (h) | Authority documents personal, possibly with passport details |
| Legal address | `SHD-01` region and district; address 5-300; landmark (mo'ljal) up to 200 | All but landmark | BR-3 (e) | Organisation; all |
| Official phone, email, Telegram | E.164; email up to 254; @handle 5-32 | Phone | BR-3 (d) | Personal if a staff member's own [03 §2]; public only if chosen in `ONB-02`; all |
| Planned sites (1-20) | Name 2-100; kind (main building, collection point, hospital blood department); region; district; address; landmark; `HOS-01` hospital or "Hospital not in the list" | At least one | BR-3 (f) | Organisation; become site drafts |
| Intended services | Multi-select of the type's `CTR-05` capabilities | No | — | Informs the reviewer (BR-10 (b)) |
| BECS used and name; legacy registry, form, approximate counts | Yes/No, text up to 100; Yes/No, paper/electronic/both, whole numbers | The Yes/No answers | BR-10 (c), BR-22 | Counts only, never records |
| Applicant | Account; position 2-100 | Yes | BR-1 | Personal; P, R, PR, C |
| Signatory | Familiya Ism Otasining ismi, position, mobile, basis, power-of-attorney end date | Yes; end date for a power of attorney | BR-3 (g), BR-5 | Personal; P, R, PR, C |
| Acceptance | `PRA-03` record: versions, language, time, channel, reference, account, paper scan | To submit | BR-5 | Personal; P, R, C |
| Duplicate decisions | Match, choice, reason 10-500 | When matched | BR-6 | R sees all matches |
| Change requests | Field or document; category (missing, unreadable, mismatch, authority unclear, withdrawal requested, replace the applicant, other); note up to 500; response up to 1,000 | Set in `CTR-02` | — | P, R |
| Decision | Outcome, `CFG-07` code and text, decider, time; check notes | System | BR-8 | P see the code text; notes R only |
| Confirmed fields | Type, capabilities with overrides and justification, stance, legacy flag | At approval | BR-10 | C read; `platform_admin` edits |
| Checklist; waivers | Status and time per item; justification 20-1,000, author, time | System | BR-11 | All centre staff read (M38); R |
| Go-live request | Requester, time, preferred date, note up to 500, state (open, returned, cancelled, confirmed), confirmer | — | BR-13 | C, R |
| Later change requests; withdrawal | Field, value, file, reason up to 500, decision; actor, code, note up to 500 | — | BR-12, BR-16, BR-17 | C or P, R |

**Reference data and seeds.** `CTR-01` entries seeded from [03 §2] (the RBTC, 13 regional stations, known departmental stations, private plasma centres, the production enterprise); `CTR-05` policy per type with the `OD-04` default; `PRA-01` and `PRA-03` agreement versions in uz-Latn, uz-Cyrl and ru, legally reviewed and in effect before the first application; `CFG-07` `facility_status` codes plus the four of Q-9; the `CFG-03` calendar and +998 code lists; `SHD-01`; `HOS-01`. All editors ship at MVP.

## 8. Edge cases and error handling

| # | Scenario | Expected behaviour / business handling |
|---|---|---|
| E-1 | Hospital blood department, mobile unit, production enterprise or recruiting-only organisation applies | Not offered; pointer shown (BR-2 (d), Q-2) |
| E-2 | Facility already `centre.active` | Not selectable; "add sites"; another facility under the same INN continues with a flagged reason (BR-2, BR-6) |
| E-3 | Someone else's application in progress, possibly an impostor's | Not selectable, naming nobody; the facility contacts support, the note joins the `CTR-02` Task and the independent call decides (BR-8 (d)) |
| E-4 | Facility suspended, closed or archived | BR-2 messages; re-opening is `CTR-02`'s; later a new linked entry (`CTR-01`) |
| E-5 | Facility not listed, then rejected or lapsed | The hidden entry created at submission stays hidden; `CTR-01` publishes or archives it (BR-7) |
| E-6 | Applicant at level 0, under review, or with a suspended, banned or pending-deletion account | Level 0 drafts only; under review cannot submit or accept; restricted accounts cannot draft (BR-1) |
| E-7 | Open-applications limit reached | New draft refused (BR-1 (c)) |
| E-8 | SHIF in Cyrillic or lower case, or missing | Normalised, or refused naming the letter; "No SHIF" needs an explanation and is flagged (BR-3 (b)) |
| E-9 | Licence undated, expired at submission, or expiring during review | "No expiry stated" accepted; expired refused; approval blocked until a renewal arrives through `centre.needs_changes` (BR-3, BR-8) |
| E-10 | Landline or unknown operator code for a party's mobile | Landline refused; unknown code confirmed once (BR-3 (d)) |
| E-11 | Hospital of a planned hospital blood department site missing from `HOS-01` | "Hospital not in the list"; the reviewer adds it or asks for changes; approval waits (BR-3, BR-8) |
| E-12 | District code retired between saving and submitting | Submission refused naming the field (BR-3 (e)) |
| E-13 | Draft edited on two devices | The later save of the changed section is refused (BR-4 (c)) |
| E-14 | File too large, wrong type, unreadable, password-protected, or upload interrupted | Refused with the reason; nothing partial kept; retry (BR-3 (h), DP-1) |
| E-15 | File with donor or patient records | Deleted by the reviewer with a reason; audited (BR-19) |
| E-16 | Applicant is the signatory | A4; one assignment, both designations; flagged; call still required (BR-8, BR-10) |
| E-17 | Signatory without an account, at level 0 or under review | Registration and level 1 through the link; under review blocks acceptance (BR-5) |
| E-18 | Link forwarded, or the number is someone else's | Works only for the named number; "This is not me" bars it (BR-5, BR-20) |
| E-19 | Signatory silent, or resends abused for harassment or SMS cost | Halfway reminder and expiry notice; daily limit and `SAF-03` report (BR-5, BR-20) |
| E-20 | Facility, legal name, INN, applicant or signatory changed after acceptance | The acceptance stops counting; a new request is needed (BR-5 (e)) |
| E-21 | Account name differs from the authority document beyond transliteration, for example after marriage | Flagged, not blocked; the reviewer may ask ("mismatch") (BR-8) |
| E-22 | Power of attorney ends before submission, in review or during onboarding | Refused; approval blocked; CL-2 open; a live centre follows BR-17 (c) |
| E-23 | Signatory cannot accept online | Paper acceptance by a `compliance_officer` (A5, Q-1); level 1 still needed for the later invitation |
| E-24 | New agreement version before submission, in review, in `centre.needs_changes` or in onboarding | Re-acceptance before submission or resubmission; automatic request and approval blocked in review; CL-1 open (BR-5, BR-11) |
| E-25 | Simultaneous actions: two submissions for one facility, a resubmission as the lapse fires, two reviewers deciding | First committed wins; the others see the current state; after a lapse "Start again from this application" (BR-1, BR-12, [02 R-4]) |
| E-26 | Submission on a Friday night, at a weekend, before a holiday or at 23:59 | Counting starts the next day (BR-9) |
| E-27 | Mandatory item regresses while a go-live request is open (the only physician revoked; a new undertaking version blocks the only centre moderator) | Request returned; a racing confirmation is refused (BR-13) |
| E-28 | Applicant suspended, banned, deleted or gone during review | `centre.needs_changes` with "Replace the applicant" (BR-21); lapses if unanswered |
| E-29 | Signatory leaves before approval | `centre.needs_changes`; new signatory and acceptance (BR-5) |
| E-30 | Signatory leaves during onboarding or after go-live | BR-17 change; CL-2 open meanwhile; the agreement stays in force |
| E-31 | Invitation not delivered, or expired after `role_assignment.invitation_valid_days` | Stays `role_assignment.invited` with resend and an `OPS-02` failure; on expiry CL-2 or CL-3 opens and a `platform_admin` Task re-invites the person, or another with the signatory's confirmation [02 §9.1.2 inv. 6] |
| E-32 | Applicant changes phone (`ACC-05`); a party deletes the account (`ACC-06`) | The application follows the account; drafts deleted; submitted application and acceptance kept as evidence; then E-28 or E-29 |
| E-33 | Reviewer confirms another type or other capabilities | The confirmed values drive the checklist and are shown to the parties (BR-10) |
| E-34 | Capabilities, type, stance or legacy flag change during onboarding | Checklist recomputed; an open go-live request returned if needed (BR-11, BR-13) |
| E-35 | A station answers "No legacy registry" | Flagged; the reviewer confirms or corrects it (BR-22) |
| E-36 | Region not enabled; pass 1 rolled back after go-live | Go-live allowed; `CFG-06` governs donors; a rollback raises a `DNR-07` Task and `CFG-06` decides [00 §2.15 Regional rollout] |
| E-37 | Publication fails at go-live | "Public page pending", retried; go-live stands (BR-14) |
| E-38 | Requests of served hospitals already at the fallback centre | They stay unless `TRS-02` transfers them; new ones route to the centre (BR-14) |
| E-39 | Staff bot or check-in used before go-live | "Your centre is not live yet" (BR-15) |
| E-40 | No progress for `centre.onboarding_stale_days` | Tasks each period; never withdrawn automatically (BR-18) |
| E-41 | Withdrawal with open invitations, active staff and a finished `DNR-07` import | Cancelled, revoked, rolled back (BR-16, Q-6) |
| E-42 | Impersonation or forged licence | Call or document check fails; rejected with `applicant_not_authorised` or `invalid_documents`; no access ever existed; the facility notice alerts the real facility (BR-7, BR-8) |
| E-43 | Rejection contested, or re-applied with the same signatory and document | No appeal against a decision (`appeal`) covers it [02 §13.3]: re-apply or contact `USR-06` (`USR-07` from V1); the same signatory and document are refused (BR-12) |
| E-44 | A live centre's licence nears its end | Notices and Tasks; `centre.active` until a person decides (BR-17) |
| E-45 | Departmental station of a defence or interior body | The reviewer may ask for the parent body's approval as "authority unclear" (Q-11) |
| E-46 | Karakalpak or Russian legal name; hospital blood department in Tashkent city | Any script, transliterated for search, Karakalpak interface from V1 (`LOC-04`); the department is pointed to the RBTC (Q-2) |

**Degraded connection and paper fallback** [00 §5.3]

| Step | Degraded | Offline or platform unavailable | Paper fallback | Back-entry and reconciliation |
|---|---|---|---|---|
| Draft, corrections, submission | Section saves, resumable uploads; "Not saved" or "Not submitted" until confirmed (DP-1) | Draft kept; timers run | Bedonor printout of the application form, signed and sealed (DP-5) | A `platform_admin` enters it on behalf, "entered from paper" with reference and original date (DP-6) |
| Signatory acceptance | Code by Telegram with SMS fallback (`ACC-01`) | Waits; validity runs | Signed and sealed Bedonor acceptance form | A `compliance_officer` records it with the scan (A5) |
| Change-request response | As drafts | Waits; the lapse clock runs | Scans sent to support | Attached to the Task by a `platform_admin`; resubmitted online |
| Checklist items | Last computed time shown | Owner features' rules | As in `ONB-02`..`ONB-05`, `SCH-01`, `STK-01`, `DNR-07` | As there |
| Go-live request | Shown sent only when confirmed | By phone to support, recorded on the `CTR-02` Task as acting on behalf [00 §4.7 SG-9] | None: the paper routine continues until live | Confirmation online; gate evaluated then |
| Withdrawal, change requests | Shown only when confirmed | Wait | Signed letter to support | A `platform_admin` acts under BR-16 or BR-17 with the letter attached |

## 9. Notifications and integrations

All messages use `NTF-01` and `NTF-03` templates, are `personal`, transactional (T) and free of health data; SMS goes under the platform's sender name in the GSM-7 Latin variant unless Cyrillic was chosen [00 §5.1 MS-4]. Acceptance and replacement links go to the named number, which may not yet have an account, and carry only the facility's short name, the sender's given name and position and the expiry, as `ACC-08` invitations do (proposed MS-5 exception, Q-8); everything else goes to verified numbers, linked chats, the inbox or the account's email. Action messages go at once; timer messages on the morning of the due day after quiet hours (`SHD-08`). For on-behalf applications "applicant" messages go to the preparing `platform_admin`'s inbox. Cascades override all (MS-6).

| Message | Trigger | Recipient | Class | T or B | Channels | Timing and throttling | Content |
|---|---|---|---|---|---|---|---|
| Acceptance request and reminder | Signatory named, replaced or resent; halfway through `centre.signatory_acceptance_valid_days` unanswered | The named number | `personal` | T | Bot if linked, else SMS | At once (BR-20 limit); reminder once | Facility, applicant's given name and position, expiry, link |
| Signatory answered or link expired | Accept, decline, "This is not me", expiry | Applicant | `personal` | T | Bot, SMS fallback, inbox | At once | Outcome, decline note |
| Application status | `centre: → pending_verification` (submission, resubmission), `centre: → needs_changes`, `centre: → onboarding`, `centre: → listed` | Applicant, signatory | `personal` | T | Bot, SMS fallback, inbox, email | At once; `ACC-08` invitations follow approval separately | Reference with expected date; or item count and lapse date; or next steps; or code text and re-application route |
| Facility notice | Submission for an entry with an official email | That address | `personal` | T | Email | Once per submission | Facility, applicant's given name and position, reference, "If you did not authorise this, contact support" |
| Timer reminders | Halfway through `centre.needs_changes_timeout_days` or `centre.draft_retention_days` | Applicant; signatory too for the lapse | `personal` | T | Bot, inbox; SMS for the lapse | Once, morning | Lapse or deletion date |
| Applicant replaced | BR-21 | Previous and new applicant | `personal` | T | Bot, SMS fallback | At once; BR-20 limit | Access ends, or link |
| Checklist notices | Waiver recorded or withdrawn; go-live request returned or refused; stale onboarding | Every `centre_admin`; Task to `platform_admin` when stale | `personal` | T | Bot, inbox | At once; stale once per period | Item and justification, open items, or days without progress |
| Centre live | `centre: onboarding → active` | Every `centre_admin` and active staff member | `personal` | T | Staff bot (`ONB-06`), SMS fallback, inbox | At once | First steps; "Public page pending" if retrying |
| Onboarding withdrawn | `centre: onboarding → listed` | Every assignment or invitation holder in scope | `personal` | T | Bot, SMS fallback, inbox | At once | Access ends; code text |
| Expiry notice | BR-17 (c) | Every `centre_admin`; Task to `platform_admin` | `personal` | T | Bot, inbox, email | Reminder day and end date, morning | Document, end date |
| Change decided | BR-17 (a) | Requester | `personal` | T | Bot, inbox | At once | Outcome, reason |

Codes are sent by `ACC-01`, invitations by `ACC-08`. **Calls:** `CTR-01`, `CTR-02`, `CTR-05`, `PRA-01`, `PRA-03`, `ACC-01`, `ACC-03`, `ACC-05`, `ACC-08`, `LOC-02`, `SHD-01`, `HOS-01`, the BR-11 owners, `TRS-02`, `PUB-03`, `APT-01`, `CFG-03`, `CFG-07`, `NTF-01`, `NTF-03`, `PRV-03`, `SAF-03`, `OPS-02`. **Called by:** `CTR-02` (decisions), `PRA-03` (versions), `ACC-08` (assignment states), the BR-11 owners (status inputs), `CFG-06` (legacy flag and CL-11 [02 §9.1.2 inv. 2]), `PUB-03` (publication state).

## 10. Permissions and privacy

| Capability | Who | Source |
|---|---|---|
| Start, edit, submit, withdraw own application | Applicant (BR-1) | Proposed row (Q-8) |
| Accept, decline, replace the applicant, withdraw in `centre.needs_changes` | Signatory | BR-5, BR-21, Q-3 |
| Prepare and submit on behalf | `platform_admin` | Note to M38; A1 |
| Record a paper acceptance | `compliance_officer` only | M56 |
| Verify, ask for changes, approve, reject | `platform_admin` not a party (BR-8 (g)) | M39 |
| Read applications | `compliance_officer`, `super_admin`, `support_agent`, `platform_moderator`; `regional_coordinator` (V1, region); the centre's `centre_admin` after approval | M39, M56; files per BR-19 (b) |
| Work the checklist, request go-live and changes | `centre_admin` | M38 |
| Read the checklist | Every active staff member of the centre | M38 |
| Waive, confirm go-live (BR-13 (c)), decide changes, withdraw | `platform_admin`; withdrawal also the authorised-signatory `centre_admin` | M39, BR-16 |

- **Safeguards.** [00 §4.7 SG-4] (step-up at submission, acceptance, withdrawal), SG-5, SG-6 and SG-7 apply; BR-8 (g) and BR-13 (c) extend SG-2 (proposed).
- **Personal data and legal basis** [00 §5.4 LC-8]. Personal: names, positions, mobiles and acceptances of applicant and signatory; authority documents (possibly with passport details); an official phone or email that is a staff member's own. Organisation data: legal name, INN, SHIF, licence, address. No health, donor or patient data (BR-19). Basis: the agreement with the facility and the steps taken at its request before it, Personal Data Law ZRU-547 (2019) Art. 18 (unverified: the research reads Art. 18 as the list of grounds; [03 §1] does not cite it; owner legal); no consent beyond the account's ordinary-data consent (ZRU-547 Art. 21, `PRV-01`). Operator: the platform operator, as for account data under the `OD-14` default; Telegram and SMS gateways are processors. Health Law 265-I Art. 45 duties start at go-live through the agreement and the undertakings.
- **Retention.** Drafts per BR-4. A connected centre's application, checks and acceptances live with the centre record, then `PRV-04` (V1). For rejected, lapsed or withdrawn applications the files go 12 months after the final decision while reference, decision, codes and audit stay (Q-5). Acceptances follow `PRA-03`. An `ACC-06` deletion of a party's account keeps acceptances and submitted applications as evidence of the facility's agreement, and `ACC-06` tells the person.
- **Audit** (`PRV-03`): the BR-19 (c) events and every opening of a document file.

## 11. Localization and regional notes

- Screens in uz-Latn (default), uz-Cyrl, ru and en (staff English at MVP [03 §8]); Karakalpak with `LOC-04` (V1). Working labels: "Connect your centre" (Markazni ulash / Подключить центр), "Request go-live" (Ishga tushirishni so'rash / Запросить запуск); final strings through `LOC-03` and, from V1, `CFG-04`.
- Agreements in the `PRA-01` language versions; the accepted language is recorded (binding language: Q-7).
- Legal names in any script as on the licence, transliterated for search and duplicates (`LOC-02`); people as Familiya Ism Otasining ismi on forms, given name in messages [03 §8]; apostrophe variants match alike.
- INN digits; SHIF Latin upper case with look-alikes converted [03 §4]; phones shown as +998 90 123 45 67, stored in E.164, landline only for the official phone [03 §5].
- `SHD-01` regions and districts with codes valid on capture; a station city is never derived from a capital [03 §3], [03 U4].
- DD.MM.YYYY, 24-hour times, Asia/Tashkent; platform working days and holidays from `CFG-03` [03 §9], [03 §10].
- Low digital maturity and personal contacts at stations [03 §2]: on-behalf route, paper acceptance, optional email, Telegram first.

## 12. Analytics and success metrics

- **Events:** started (type, region, origin); save failed; acceptance requested, reminded, answered (accept, decline, "This is not me"), expired, recorded from paper; submitted; duplicate continued; changes requested (categories); decided (outcome, code, working days); lapsed; withdrawn (stage, code); applicant replaced; item status changed or waived; go-live requested, returned, cancelled, refused, confirmed; stale Task; expiry notice; facility notice.
- **KPIs:** decisions within the SLA (at least 90%); median submission-to-decision; change rounds per approval (at most 1.5); median signatory acceptance time (at most 2 days); approval-to-go-live by type and region (median at most 45 days for regional stations); pilot-region centres live before registration opens (100%); confirmations refused at the gate (zero); waivers per centre; forged applications reaching `centre.onboarding` (zero); suspensions for expired licences without prior notice (zero).

## 13. Acceptance criteria

| # | Covers | Given | When | Then |
|---|---|---|---|---|
| AC-1 | BR-1 (b), E-6 | A level-0 applicant, complete draft, accepted signatory | "Submit" | Refused with the `ACC-03` link; `centre.listed` unchanged |
| AC-2 | BR-1 (a), E-6 | An `account.suspended` holder with a draft | Opens it | Cannot edit or submit |
| AC-3 | BR-1 (c), E-7 | An account at `centre.applications_per_account_max_count` | Starts a draft | Refused with the limit |
| AC-4 | BR-1 (d), E-25 | Two complete applications for one facility | Submitted at once | One in `centre.pending_verification`; the other "already being reviewed", draft kept |
| AC-5 | BR-2 (b), E-2, E-3, E-4 | Facilities in `centre.active`, `centre.onboarding`, `centre.suspended` | Searched | None selectable; BR-2 messages; nobody named |
| AC-6 | BR-2 (a) | A hidden registry entry | Searched by name, then exact INN | Not found by name; found by INN |
| AC-7 | BR-2 (c), (d), E-1, E-46 | The type list | Opened | Hospital blood department (pointing to its serving centre, the RBTC in Tashkent), mobile unit, production enterprise not offered |
| AC-8 | BR-3 (b), E-8 | SHIF "оаа000024"; "ОАЖ000024"; "No SHIF" with 10 characters | Saved | "OAA000024"; refused naming "Ж"; refused until 20 characters, then flagged |
| AC-9 | BR-3 (c), E-9 | A licence that expired yesterday | Submitted | Refused naming the expiry |
| AC-10 | BR-8 (a), E-9 | A licence expiring during review | Approval after expiry | Refused until a renewal arrives through `centre.needs_changes` |
| AC-11 | BR-3 (d), E-10 | Signatory numbers with a landline area code, and with an unknown operator code | Saved | Landline refused; unknown code confirmed once, then saved |
| AC-12 | BR-3 (f), BR-8 (c), E-11 | A hospital blood department site with "Hospital not in the list" | Approval without a `HOS-01` link | Refused, naming the site |
| AC-13 | BR-3 (e), E-12 | A district code retired after saving | Submitted | Refused, naming the address |
| AC-14 | BR-3 (h), E-14 | A 12 MB file with a 10 MB limit; a password-protected PDF | Uploaded | Both refused with the reason; nothing attached |
| AC-15 | BR-4 (c), E-13 | One section open on two devices | Saved on both in turn | The second refused with the reload message |
| AC-16 | BR-4 (b), DP-1 | Connection lost during a save | No confirmation | "Not saved, retry"; never "Saved" |
| AC-17 | BR-4 (d) | `centre.draft_retention_days` at 30, no edits | Days 15 and 30 pass | Reminder on day 15 morning; at 23:59 on day 30 draft and files deleted, audited, state unchanged |
| AC-18 | BR-5 (b), E-17, E-18 | An acceptance link | Opened with another number; then by the named number under review | "Sign in with the number this link was sent to"; then blocked until the review clears |
| AC-19 | BR-5 (d) | A level-1 signatory | Accepts with a code in Russian | `PRA-03` holds versions, "ru", time, channel, reference; applicant told |
| AC-20 | BR-5 (e), E-20 | An accepted application | INN edited; separately the landmark | INN: acceptance stops counting, "Submit" disabled; landmark: acceptance kept |
| AC-21 | BR-5 (f), E-24 | `centre.pending_verification` | A new agreement version takes effect | New request sent; state unchanged; approval refused until accepted |
| AC-22 | BR-5 (g), E-23 | A signed and sealed scan | A `compliance_officer` records it; a `platform_admin` tries | Channel "paper" with the scan and submission possible; the `platform_admin` refused |
| AC-23 | BR-5 (b), E-19 | `centre.signatory_acceptance_valid_days` at 7, no answer | Days 3 and 7 pass | Reminder on day 3; after day 7 the link fails and the applicant is told |
| AC-24 | BR-6 (b), (d) | A name match with an undecided application and a public entry | "Review" | Applicant sees only the public entry; reviewer sees both |
| AC-25 | BR-6 (b), (c), E-2 | The INN of a `centre.active` facility | "Continue" | "Already connected" shown; a 10-500 character reason required; reviewer sees the flag |
| AC-26 | BR-7 (b), E-5 | A valid application for an unlisted facility | Submitted with a step-up code, later rejected | Reference; hidden entry moved to `centre.pending_verification`; locked; `CTR-02` Task; both told [personal, T]; after rejection the entry stays hidden |
| AC-27 | BR-7 (b), DP-1 | A submission failing part-way | The failure occurs | No entry, transition or Task; "Not submitted, try again"; draft unchanged |
| AC-28 | BR-7 (c), E-42 | A listed entry with an official email | Submission | One facility notice to that address |
| AC-29 | BR-8 (d), E-42 | No independent call recorded | Approval | Refused, naming the check |
| AC-30 | BR-8 (g) | An on-behalf application by A while B is active | A approves; then B | A refused; B succeeds |
| AC-31 | BR-8 (g) | A is the only active `platform_admin` | A approves its own on-behalf application | Allowed, flagged, `compliance_officer` review Task |
| AC-32 | BR-8 (e), E-28 | Applicant becomes `account.suspended` in review | Approval | Refused; "Replace the applicant" request available |
| AC-33 | BR-8, E-21, E-45 | Account surname differs from the authority document | Reviewer opens the application | Mismatch flagged; "mismatch" and "authority unclear" requests available |
| AC-34 | BR-9, E-26 | SLA at 10; submission at 23:59 on a Friday before a weekend and a non-working Monday | Date shown | The Monday 17 days later; "Taking longer than usual" from the next day |
| AC-35 | BR-9 | A resubmission from `centre.needs_changes` | Date shown | Counted from the resubmission day |
| AC-36 | BR-10 (c), (f), E-16 | Regional station, "BECS used: No", applicant is signatory | Approval | `centre.onboarding`; stance "system of record", not editable by `centre_admin`; one invitation with both designations; site drafts; checklist |
| AC-37 | BR-10 (b), E-33 | Private plasma centre licensed only for plasma collection | Approval | `OD-04` profile capabilities; CL-8, CL-9, CL-10 "Not applicable" |
| AC-38 | BR-10 (f), E-31 | Invitation SMS fails; later the invitation expires | Approval; validity ends | `role_assignment.invited` with resend; after expiry CL-3 opens and a `platform_admin` Task |
| AC-39 | BR-11 (b) | Open CL-11, CL-4 and CL-10 | Waivers attempted | CL-11 and CL-4 refused; CL-10 needs 20-1,000 characters, then "Waived" |
| AC-40 | BR-11 (a), BR-13 (b), E-27 | Only physician of an opening site; open go-live request | Assignment revoked | CL-8 leaves "Done"; request returned with the list |
| AC-41 | BR-11 (c), E-34 | A non-moderating centre with an open request | An override adds moderation | CL-9 becomes "Not started"; request returned |
| AC-42 | BR-12 (b), E-43 | Rejection with `applicant_not_authorised` | Same signatory and file reused | Refused; a new file or signatory enables submission |
| AC-43 | BR-12 (d) | `centre.pending_verification` | "Ask to withdraw" | State unchanged; note on the `CTR-02` Task |
| AC-44 | BR-12 (c) | `centre.needs_changes` | Signatory withdraws | `centre: needs_changes → listed` with `withdrawn_by_applicant`; both told |
| AC-45 | BR-12 (e), E-25 | Timeout at 30, no response | Days 15 and 30 pass; then a resubmission | Reminder on day 15; at 23:59 on day 30 `system` lapses it with `application_lapsed`; resubmission refused, "Start again" offered |
| AC-46 | BR-12 (a) | A lapsed application | "Start again from this application" | A linked draft with the copied data |
| AC-47 | BR-13 (c), E-27 | Gate passing at request, failing at confirmation | Confirmation | Refused; `centre.onboarding`; list to the requester |
| AC-48 | BR-13 (c) | A `platform_admin` holding a `centre_admin` assignment there | Confirms | Refused |
| AC-49 | BR-13 (d), E-36 | Region not enabled in `CFG-06` | Go-live confirmed | `centre.active`; donor registration still closed |
| AC-50 | BR-14, E-37 | Two site drafts, one "Open at go-live"; a publication failure | Go-live confirmed | One `site.active`, one `site.draft`; staff told; checklist read-only; "Public page pending" retried; still `centre.active` |
| AC-51 | BR-14 (c), E-38 | A served hospital's open request at the fallback centre | Go-live confirmed | Request stays; that hospital's next request routes to the centre |
| AC-52 | BR-15, E-39 | A centre in `centre.onboarding` serving a hospital | A request arrives; the staff bot is used | Routed to the fallback (`TRS-02`); "Your centre is not live yet" |
| AC-53 | BR-16, E-41 | Signatory withdraws with one invited and one active staff member and pass 1 done | Commit | `centre.listed`; `revoked` and `cancelled`; drafts gone; imports rolled back; all told |
| AC-54 | BR-16 (a) | A `centre_admin` without the designation | Opens S5 | No "Withdraw onboarding" |
| AC-55 | BR-17 (a) | An active centre | INN change requested | Old INN until approved; state unchanged |
| AC-56 | BR-17 (b), E-30 | A new director replaces a live centre's signatory | Approved | Designation moves through `ACC-08`; agreement stays in force |
| AC-57 | BR-17 (c), E-44 | Licence end date within `centre.licence_expiry_reminder_days` | Reminder day and end date pass | Notices and Tasks both times; `centre.active` until a `platform_admin` decides |
| AC-58 | BR-17 (c), E-22 | A power of attorney ending during onboarding | End date passes | CL-2 leaves "Done"; go-live cannot be requested |
| AC-59 | BR-18, E-40 | No progress for two periods | Periods end | Two rounds of Tasks and notices; still `centre.onboarding` |
| AC-60 | BR-19 (a), E-15 | A file with donor records | Reviewer deletes it | Applicant told why; audited with actor, role, channel, reason |
| AC-61 | BR-19 (b) | An authority document | A `support_agent` views the application; a `platform_admin` opens the file | No file for support; the opening audited |
| AC-62 | BR-20, E-19 | Daily limit reached; a number that answered "This is not me" | Resend; name that number again | "You can send again tomorrow"; number refused; `SAF-03` told |
| AC-63 | BR-21, E-28 | `centre.needs_changes` | Signatory names a new applicant, who signs in | New applicant edits; previous loses access and is told; acceptance renewed |
| AC-64 | BR-22, E-35 | A regional station answers "No legacy registry" | Reviewer opens it | Flagged; the confirmed flag decides CL-11 |
| AC-65 | E-32, E-29 | A submitted application | Applicant changes phone; signatory deletes the account | Messages reach the new number; application and acceptance kept; reviewer prompted to request a new signatory |
| AC-66 | E-43, E-46 | A rejected applicant; a Karakalpak legal name | Looks for an appeal against a decision; name searched in Latin | None offered (`appeal` does not cover it); re-application and support offered; name found by transliteration |

## 14. Open questions

Rows this PRD depends on [00 §5.5 RF-5]:

| Row | Behaviour that depends on it | Default assumed | Owner | How the PRD stays changeable |
|---|---|---|---|---|
| `OD-13` | Stance proposed at approval (BR-10 (c)) | Record system for stations without a BECS and for hospital blood departments; engagement layer elsewhere | RBTC with each centre | Centre attribute set by `platform_admin` |
| `OD-14` | Agreements and operator (BR-5, section 10) | Platform operates accounts, requests, pledges, recognition; centres operate medical records, deferrals, results; Telegram, SMS gateways, maps and OneID/MyID are processors | Legal | `PRA-03` configuration |
| `OD-04` | Private plasma centre capabilities (BR-10 (b)) | Profile only; no request moderation, public need indicator, appeals or donor recruitment unless licensed for it | Ministry / RBTC | `CTR-05` policy and override |
| `OD-06` | On-call rota of CL-9 | On-call centre moderator, then regional coordinator, then a platform moderator with the centre notified | RBTC with each centre | `MOD-07` rota; `centre_moderator`, `regional_coordinator` (V1), `platform_moderator` |
| [02 §17 OI-10] | Centre timers | [02 §16.7] | CTR-02, ONB-01, ONB-03 | Parameters |

Feature questions:

| # | Question | Recommended default | Owner |
|---|---|---|---|
| Q-1 | Acceptance form for state facilities: one-time code, E-IMZO electronic signature (unverified) or sealed paper | One-time code, plus paper recorded by a `compliance_officer` | Legal |
| Q-2 | Hospital blood department of a separate legal entity: which centre, who signs | A site of its serving regional station (the RBTC in Tashkent city) under that agreement | RBTC with legal |
| Q-3 | Should [02 §9.1.1] name the applicant as a trigger of `centre: pending_verification → listed` and the signatory of `centre: needs_changes → listed`? | BR-12 (d) route until then; the signatory acts as an applicant-side party | Lead product manager |
| Q-4 | Four eyes on on-behalf applications | BR-8 (g) | Product with the `compliance_officer` |
| Q-5 | Documents of rejected, lapsed or withdrawn applications | Deleted 12 months after the final decision; reference, decision, codes, audit kept (`PRV-04`) | Legal |
| Q-6 | `DNR-07` imports when onboarding is withdrawn | Rolled back; audit kept | Legal with RBTC |
| Q-7 | Binding language of the agreements | Accepted language recorded; the Uzbek (Latin) text prevails | Legal |
| Q-8 | Foundation proposals: the matrix row of section 3, the SG-2 extension, the proposed parameters, glossary terms "Centre application", "Onboarding checklist" and "Go-live" [00 §1.5], and an MS-5 exception for acceptance and replacement links | Adopt as written | Lead product manager; `ACC-07` |
| Q-9 | `CFG-07` `facility_status` lacks codes for withdrawal and lapse | Add `withdrawn_by_applicant`, `withdrawn_by_facility` (personal circumstance), `application_lapsed` (system) and `onboarding_abandoned` (scope), set by `system` from the action and selectable by `platform_admin`; required before ONB-01 ships | `platform_admin` via a `CFG-07` change set; lead product manager |
| Q-10 | Stance of a hospital blood department site under an engagement-layer centre, the stance being a centre attribute [02 §9.1] | The centre's stance applies; the reviewer notes the site and the RBTC decides under `OD-13` | RBTC with each centre |
| Q-11 | Parent-body approval for departmental stations of defence or interior bodies | Requested as "authority unclear" when the reviewer sees fit; not required by default | Legal with RBTC |
| Q-12 | Do Uzbek medical-activity licences carry an expiry date (unverified)? | "No expiry stated" allowed; monitoring only for dated licences | Legal |
