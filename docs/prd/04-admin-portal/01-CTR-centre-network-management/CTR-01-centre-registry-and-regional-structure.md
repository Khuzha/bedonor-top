# CTR-01 — Centre registry and regional structure

| Field | Value |
|---|---|
| Feature ID | CTR-01 |
| Portal | Admin Portal |
| Area | Centre Network Management (CTR) |
| Priority | MVP |
| Status | Draft |
| Depends on | SHD-01, LOC-03 |
| Related | HOS-01, CTR-02, CTR-03, CTR-04, CTR-05, CFG-06, TRS-02, OPS-04; also ONB-01, ONB-02, ONB-03, PUB-03, APT-01, SHD-02, LOC-02, CFG-05, CFG-07, USR-06, PRV-03 |

## 1. Summary

CTR-01 is the national registry of blood-service facilities and the regional structure on top of it. Each facility has one entry: a stable code, a facility type [00 §2.7 Facility type], a seat in the SHD-01 geography, names in four languages (LOC-03) and, until it connects, public hours and institutional contacts with sources and a last-checked date. Each of the 14 regions has one lead centre; hospital blood departments and mobile units sit under a parent centre; mergers and duplicates stay as lineage links. A centre entry is the facility's `centre` record [02 §9.1]: the entry an applicant picks in ONB-01, the "Not yet connected" place in APT-01 and PUB-03, and the centre HOS-01, CFG-06 and CTR-04 (V1) find by region. It serves [00 P9] and, through public pages, [00 P1, P3]. Launch seeds the RBTC and the 13 regional stations [03 §2], replacing scattered, partly stale lists [03 §12]. DonorSearch keeps a comparable directory of 1,073 centres with "report an error"; NHS Give Blood and the American Red Cross list only their own venues (research: donorsearch, center-operations).

## 2. Goals and non-goals

**Goals**

- G1: before CFG-06 opens a region, its lead centre is public with a verified seat, hours and an institutional phone.
- G2: one current entry per facility; possible duplicates resolved within `registry.duplicate_review_working_days`.
- G3: 95% of public entries re-checked within `registry.recheck_interval_days`; 90% of linked error reports resolved within `registry.report_resolution_working_days`.
- G4: no person's name on a public entry; no published value without a source.
- G5: after the seed, every region has one lead centre or a visible vacancy with an open Task.

**Non-goals** (owner in brackets): applications, verification, go-live, suspension, closure and cascades (ONB-01, CTR-02, [02 §15.4]); capabilities (CTR-05); connected centres' profile, sites, mobile-unit details and settings (ONB-02, ONB-03, ONB-05); pages and the venue finder (PUB-03, APT-01); geocoding (SHD-02); hospitals, catchments and serving-centre routing (HOS-01); request routing (TRS-02); oversight (CTR-03, V1); regional dashboards (CTR-04, V1); regional enablement (CFG-06); bulk import (OPS-04, V1); translation workflow (LOC-03, CFG-04).

## 3. Users and roles

| Role | In CTR-01 | [00 §4.6 M39] |
|---|---|---|
| `platform_admin` [00 P9] | Creates, edits, publishes, re-checks and archives entries; links lineage; designates lead centres; maker or checker (BR-24) | full |
| `centre_admin` [00 P8] | Reads its own centre's record in the Blood Center Portal; asks for changes through CTR-02 (ONB-01 BR-17) | read |
| `regional_coordinator` (V1) | Reads its region | read |
| `super_admin`, `compliance_officer` | Read entries, history and audit | read |
| `platform_moderator`, `support_agent` | Read for request oversight (TRS-02) and callers; support links error tickets (BR-18) | read |
| `platform_analyst` | Nothing before ANA-01 (V1) | none |
| `system` | Re-check Tasks, geography flags, entries from ONB-01 and ONB-03, archiving after closure | — |

Applicants create entries only through "My facility is not listed" (ONB-01); everyone sees published values through PUB-03 and APT-01 [00 §4.6 M01].

## 4. User stories

1. As a platform administrator [00 P9], I want the RBTC and the 13 regional stations loaded with checked hours and phones, so that every pilot region can send donors somewhere on day one.
2. As a platform administrator, I want a warning when an entry matches another by SHIF, INN or name, so that no station has two records.
3. As a station director [00 P8], I want our registry facts visible to us after we join and changed only on request, so that our region and designation stay right.
4. As a patient's relative [00 P3] where no centre is connected, I want the station's phone and hours, so that I can call before going.
5. Unhappy: as a platform administrator, I want stale or reported-wrong information back as a Task, and a lead-centre change that leaves a region without its station refused at checking.

## 5. How it works

### 5.1 Entry points

- Admin Portal "Centre network › Registry": list, structure view, entry pages, four-eyes queue, Tasks; Blood Center Portal "Centre › Registry record", read-only for `centre_admin`.
- ONB-01 "Connect your centre": search over `centre.listed` entries; "My facility is not listed" creates an entry at submission (ONB-01 BR-7).
- ONB-03 setup of sites and mobile units (BR-13); USR-06 tickets from APT-01 "Report wrong information" (BR-18); SHD-01 changes (BR-11).

### 5.2 Main flow

1. **Seed:** two administrators approve a reviewed file (BR-23); entries start non-public, centre entries in `centre.listed`, unit entries "Not set up".
2. **Create:** a `platform_admin` enters type, names, seat, hours, sourced contacts, identifiers and, for units, parent and hospital; the duplicate check runs (BR-7); saving assigns the code (BR-3).
3. **Publish:** switching visibility on runs the publication check (BR-15); PUB-03 and APT-01 then show "Not yet connected".
4. **Keep current:** re-checks (BR-17) and linked reports (BR-18) end in a confirmation or an edit after a call or a look at the official source.
5. **Connect:** an applicant selects the entry; ONB-01 and CTR-02 move the `centre` machine while identity fields lock (BR-20); from go-live ONB-02 is the public source.
6. **End:** listed facilities that no longer exist are archived with reason and successor (BR-21); CTR-02 closes connected centres and records successors here (BR-14).

### 5.3 Alternative flows

Unlisted applicants (BR-19); unit setup in ONB-03 (BR-13); rejoining after `centre.reopen_window_days` (BR-14); geography changes (BR-11); lead-centre changes with a checker (BR-12, BR-24).

### 5.4 States and transitions

CTR-01 reads the `centre` machine [02 §9.1] (owners ONB-01 with CTR-02) and the `site` and `mobile_unit` machines [02 §9.2] (owner ONB-03) without new states or transitions [00 §5.5 RF-3]; the only transition it performs is `centre: listed → archived`.

| State | Meaning in the registry | Allowed transitions (owner) | Who or what triggers | CTR-01 side effects |
|---|---|---|---|---|
| `centre.listed` | Not connected; the registry is its only data source | → `pending_verification` (ONB-01); → `archived` (CTR-01, BR-21) | Applicant or `platform_admin`; `platform_admin` | All fields editable; archiving ends visibility and checks references |
| `centre.pending_verification`, `centre.needs_changes` | Application under review | As [02 §9.1.1] (CTR-02) | `platform_admin`, applicant, `system` | Type, identifiers, seat and lineage locked (BR-20) |
| `centre.onboarding` | Verified; still "Not yet connected" | → `active`, `listed` (ONB-01, CTR-02) | `centre_admin` with `platform_admin`; signatory | Verified values written at approval (BR-20) |
| `centre.active`, `centre.suspended` | Connected; public data from ONB-02 | As [02 §9.1.1] (CTR-02) | `platform_admin` | Registry public fields frozen; unlinked-department Task at go-live (BR-13) |
| `centre.closed` | Left the platform | → `active` within `centre.reopen_window_days`; → `archived` | `platform_admin`; `system` | Successor linked; lead designation moves (BR-12, BR-14) |
| `centre.archived` | Reference for records that name it | None | — | Read-only |

A unit entry has no machine: it shows its linked site's [02 §9.2.1] or mobile unit's [02 §9.2.2] state, or the label "Not set up"; "retired" (BR-13) is a registry flag, not a state. An entry is **current** unless archived, retired, or linked to a site in `site.closed` or `site.archived` or a mobile unit in `mobile_unit.decommissioned`.

### 5.5 Screens and key UI elements

- **Registry list:** code, name, type, region and district, state, visibility, last checked and flags (re-check due or overdue, needs update, possible duplicate, unreviewed, seat unverified, personal contact), all filterable; export (BR-25); "No entries match these filters".
- **Structure view:** the 14 regions in [03 §3] order with lead centre, centre entries by type and state, units under parents and flag counts; "Lead centre vacant" in words, never colour alone.
- **Entry page:** identity, names with per-language status, seat, hours, sourced contacts, structure, lineage, visibility with check result and PUB-03 preview, history, Tasks; locked fields say "Managed in the centre profile (ONB-02)" or "Change through a change request (CTR-02)".
- **Edit form:** "Saved" or "Not saved, retry" [00 §5.3 DP-1]; duplicate panel with "Continue with a reason"; "This entry changed since you opened it".
- **Four-eyes queue:** item, maker, basis and impact; "Approve" or "Return with a note", never offered to the maker.

## 6. Business rules

**Entries and types**

- **BR-1 One entry per facility.** Each known blood-service facility has exactly one current entry: a centre entry, which is its `centre` record [02 §9.1] starting in `centre.listed`, or a unit entry under a parent centre entry, the registry face of one ONB-03 site or mobile unit [02 §9.2]. Hospitals without a blood department exist only in HOS-01.
- **BR-2 Facility types.** CTR-01 owns this catalogue, names in four languages from [00 §2.7] after review ([00 §6.1] UV-1); a type is selectable once CTR-05 has its row; new types follow [00 §1.5]. One current Republican centre at most (the RBTC); departmental stations need a parent body (ministry or agency).

| Type (proposed key) | Kind | May be public | May lead | May parent units |
|---|---|---|---|---|
| Republican centre (`republican_centre`) | Centre | Yes | UZ-TK only | Yes |
| Regional station (`regional_station`) | Centre | Yes | Own region, not UZ-TK | Yes |
| Republican station (`republican_station`, proposed, Q-1) | Centre | Yes | No | Yes |
| Departmental station (`departmental_station`) | Centre | Yes | No | Yes |
| Private plasma centre (`private_plasma_centre`) | Centre | Under BR-22 | No | No |
| Production enterprise (`production_enterprise`) | Centre | Never | No | No |
| Hospital blood department (`hospital_blood_department`) | Unit | While its parent is not connected | No | — |
| Mobile unit (`mobile_unit`) | Unit | Never [02 §9.2.3 inv. 6] | No | — |

- **BR-3 Code.** "R" and six digits, never changed, reused or meaningful, so moves and retyping keep it; never in public addresses (PUB-03 BR-7).
- **BR-4 Retyping.** In `centre.listed` a `platform_admin` may switch between centre types with a reason; switching between centre and unit kinds means a new entry with a lineage link. Later only CTR-02 changes the type (ONB-01 BR-17).

**Names, identifiers, contacts and sources**

- **BR-5 Names.** Full (3-200 characters) and short (2-60) names per locale with their LOC-03 translation status. uz-Latn and ru are entered from an official source, never generated; uz-Cyrl is converted by LOC-02 and stays "converted" until reviewed; en is optional (LOC-01 fallback chain); Karakalpak comes with LOC-04 (V1). Former names remain dated search aliases.
- **BR-6 Identifiers.** INN and SHIF are validated and normalised as in ONB-01 BR-3 [03 §4], optional in `centre.listed`, absent on unit entries.
- **BR-7 Duplicates.** Saves are matched against current entries. An equal SHIF is refused, naming the match. An equal INN, an equal name within the region after folding case, apostrophes and script (LOC-02), or a second department for one hospital needs a reason and flags "possible duplicate", resolved within `registry.duplicate_review_working_days` as "not a duplicate" or by ending one entry `duplicate_of` the other. ONB-01 BR-6 uses this matching.
- **BR-8 Public contacts.** Phones in E.164 with a label (reception, information, other), landlines included [03 §5]; Telegram handle; email; website. A person-identifying value, such as a staff mobile or a personal email address [03 §2], is published only if the facility publishes it as its own contact on an official source, labelled by function and never with a name; otherwise it is kept as an internal contact person. No person's name or photo is public (PUB-03 BR-12).
- **BR-9 Sources.** Each public value records source type (the facility's official site or notice; an official Ministry or RBTC list such as the qonber.uz contacts page; a recorded call to the official number; the signed application; a directory), reference, date and recorder. Directories (2GIS, Golden Pages, Top.uz) are only leads; Telegram handles come only from the facility's or the RBTC's own publication [03 §6]; a phone known only from an application is never the ONB-01 BR-8 callback number. A re-check moves the last-checked date that PUB-03 shows and APT-01 BR-23 reads; an ordinary edit dates only its own value.

**Seat, region and structure**

- **BR-10 Seat.** An SHD-01 district (region derived), an address in uz-Latn and ru, a landmark of up to 200 characters [03 §7] and an optional SHD-02 pin. Departments default to their HOS-01 hospital's address, mobile units to their home site or, before setup, their parent's seat. A seat is verified only by an official source or a recorded call; the seven assumed station cities start unverified [03 U4].
- **BR-11 Region.** An entry's region is its seat district's, read by the structure view, PUB-03, CFG-06 and CTR-04 (V1); nothing is derived from a name or a capital [03 §3] (the Toshkent viloyati station sits in Chirchiq). Under SHD-01 BR-15 to BR-17, renames and merges move seats silently, a split flags "needs update" with a Task to `platform_admin`, and a transfer changes the region and notifies the centre's administrators.
- **BR-12 Lead centre.** From seed approval each region has one lead centre (proposed term, Q-2): its regional station for UZ-QR and the 12 viloyats, the Republican centre for UZ-TK [00 §2.7 Regional station], a current centre entry seated in the region; if a geography transfer moves it out, a re-designation Task opens and the designation holds meanwhile. It is the default parent of the region's units and its reference in the structure view and CTR-04 (V1); routing stays with HOS-01 and TRS-02 (Q-9). Designations need a basis note and a checker (BR-24); a swap is one change. A lead centre cannot be archived; CTR-02 asks for a replacement before closing one, and without an eligible entry the region shows "Lead centre vacant" with a Task each working day. Suspension keeps the designation.
- **BR-13 Units.** A unit's parent must be a type that may parent units: by default the hospital's HOS-01 serving centre if eligible, else the region's lead centre (ONB-01 Q-2 default); another parent needs a reason. A department links exactly one HOS-01 hospital [02 §9.2.3 inv. 3], and a hospital has at most one current department entry. ONB-03 links a new site or mobile unit to the pre-registered entry with the same parent, type and hospital, or creates one; links are permanent and one-to-one. A `platform_admin` may retire an unlinked entry with a reason; a closing parent's unlinked entries, or a department whose hospital closes in HOS-01, get a Task to re-parent, re-link or retire. At a parent's go-live its unlinked departments leave public listings and its `centre_admin` gets a Task. Linked entries follow their record [02 §15.4]; a mobile unit moved to another centre gets a new entry linked `transferred_to` [02 §9.2.2].
- **BR-14 Lineage.** Links `merged_into`, `split_into`, `rejoined_as`, `duplicate_of` and `transferred_to` carry date, reason and author, show on both entries and are superseded, never deleted. CTR-02 records `merged_into` when it closes a centre with `merged_into_other_centre`, which PUB-03 BR-15 shows; a facility returning after `centre.reopen_window_days` gets a new entry `rejoined_as` (ONB-01 BR-2).

**Public visibility and freshness**

- **BR-15 Publication check.** Only a `platform_admin` switches visibility, with a reason to switch it off. Switching on needs a type that may be public, "public donors accepted" set to yes, uz-Latn, reviewed uz-Cyrl and ru names, a verified seat, weekly hours, a phone from an official source or a call, a check within `registry.recheck_interval_days` and, for application-created entries, review; while on, an edit breaking any item except freshness is refused. APT-01 and PUB-03 show a centre entry in `centre.listed`, `centre.pending_verification`, `centre.needs_changes` or `centre.onboarding`, and a unit entry while its parent is in one of those states, never beside the centre's own sites (APT-01 BR-1).
- **BR-16 Hours.** APT-01's format: per weekday zero to two intervals HH:MM–HH:MM and an optional last arrival inside one; holidays from CFG-03 (APT-01 BR-8). A listed facility's temporary closure switches visibility off with that reason and a re-check Task for the reopening, as notices exist only for connected centres (ONB-02).
- **BR-17 Re-check.** A public entry gets a Task at last checked plus `registry.recheck_interval_days`, closed as unchanged, edited or not reachable; `registry.recheck_grace_days` later it goes to every `platform_admin` and shows "overdue". Timers run in Asia/Tashkent [02 R-5]. Nothing is hidden automatically: pages keep the date and APT-01's stale wording after `venue_finder.profile_stale_after_days`.
- **BR-18 Error reports.** A USR-06 ticket from APT-01 BR-26 that a `support_agent` links to an entry opens one re-check Task due within `registry.report_resolution_working_days`, which later reports join; support replies with the recorded outcome. Reports never change data.

**Hand-offs with onboarding**

- **BR-19 Application-created entries.** ONB-01 BR-7 creates them unreviewed, non-public and sourced "application"; CTR-02 approval reviews them. A rejection with `duplicate_registry_entry` archives the new entry `duplicate_of` the named one; one with `facility_type_out_of_scope` opens a Task to archive it with `registry_entry_in_error` (proposed, Q-5); other outcomes leave it listed, unreviewed and non-public until an official source confirms it.
- **BR-20 Hand-over.** In `centre.pending_verification` and `centre.needs_changes`, type, identifiers, seat and lineage are locked so the reviewer checks a stable record. CTR-02 approval writes the verified legal name, INN, SHIF, type and legal address. From `centre.active` ONB-02 is the public source and the registry's public fields freeze as history; identity changes go through CTR-02 (ONB-01 BR-17), and a change of region also needs BR-24.
- **BR-21 Archiving.** `centre: listed → archived` [02 §9.1.1] takes a CFG-07 `facility_status` reason: `facility_closed`, `merged_into_other_centre` (successor required), `duplicate_registry_entry` (`duplicate_of` required) or the proposed `registry_entry_in_error`. It is refused, listing each reference, while the entry leads a region, parents current units, is a HOS-01 serving or fallback centre or is the target of an open application; CFG-06 settings naming it end with a notice to their owner. Archived entries are read-only and leave ONB-01 search, HOS-01 pickers and public pages; `system` archives `centre.closed` entries after `centre.archive_after_days`.
- **BR-22 Restricted types.** The production enterprise is never public, a lead, a parent or an ONB-01 choice (ONB-01 BR-2). A private plasma centre is publishable only while CTR-05 grants it donor recruitment (`OD-04` default: profile only); a withdrawal switches visibility off and tasks `platform_admin`.

**Seed, approvals and audit**

- **BR-23 Seed.** Before CFG-06 opens the first region, two administrators approve a reviewed seed: the RBTC and the 13 regional stations with weekday and Saturday hours [03 §2], phones and station cities [03 §3], each leading its region; the production enterprise and the private plasma centres Haemalogic and Haematech, non-public; departmental stations, departments and mobile units as far as the RBTC or official sources confirm them; republican stations once identified [03 U3]. A validation report lists gaps, duplicates, unverified seats and landline-only or personal contacts; entries then go public one by one.
- **BR-24 Four eyes** (proposed extension of [00 §4.7 SG-3], Q-4). The seed, lead-centre designations, a region change of a centre past `centre.listed` and merges involving such a centre need a second `platform_admin`; the item waits, and nobody approves their own.
- **BR-25 Concurrency, audit and export.** The first commit wins [02 R-4]. Creations, edits with before and after values, visibility switches, re-checks, links, designations, approvals, archives, retirements, exports and reads of internal contact persons are audited (PRV-03, [02 R-2]). `platform_admin`, `super_admin` and `compliance_officer` may export published values, states and flags, never internal contact persons [00 §4.7 SG-8].

| Parameter (proposed for [02 §16.7] under [00 §5.5 RF-2]) | Default | Who can change |
|---|---|---|
| `registry.recheck_interval_days` | 90 days | `platform_admin` |
| `registry.recheck_grace_days` | 14 days | `platform_admin` |
| `registry.report_resolution_working_days` | 3 working days (CFG-03 calendar) | `platform_admin` |
| `registry.duplicate_review_working_days` | 5 working days | `platform_admin` |
| Read only: `centre.reopen_window_days`, `centre.archive_after_days` [02 §16.7]; `venue_finder.profile_stale_after_days` (APT-01) | 30, 180 and 180 days | Their owners |

## 7. Data

| Field | Type | Required | Validation / allowed values | Notes (visibility) |
|---|---|---|---|---|
| Code; type | Text; enumeration | System; yes | BR-3; BR-2 | Code staff only; type public |
| `centre` record, or linked site or mobile unit | Link | Centre entries at creation; units when set up | One-to-one | State from [02 §9] |
| Names; aliases | Per locale full, short, status (entered, converted, reviewed); dated text | uz-Latn, ru; uz-Cyrl converted | BR-5 | Public; aliases search only |
| Parent body; parent centre; hospital | Text 2-200; entry link; HOS-01 link | Departmental stations; units; departments | BR-2, BR-13 | Public, except the parent link |
| Seat | District code; address uz-Latn and ru; landmark; pin (WGS 84, 6 decimals) | District, address | BR-10; pin within SHD-01 bounds | Public; "verified" staff only |
| Region; lead centre of | Derived; region | — | BR-11, BR-12 | Staff |
| Weekly hours | Per weekday 0-2 intervals; last arrival | For publication | BR-16 | Public |
| Contacts | Phones (E.164, label); Telegram handle (5-32 letters, digits, underscore); email; website (https) | One phone for publication | BR-8 | Public |
| Public donors accepted | Yes, no, unknown | Default unknown | — | Staff |
| INN; SHIF | Text | Not in `centre.listed` | BR-6 | Staff; organisation data |
| Visibility; origin; review | On or off with by, when, reason; seed, manual, application, ONB-03; reviewed or not | System | BR-15, BR-19 | Staff |
| Sources; last checked | Per value: type, reference, date, recorder; date | Public values | BR-9 | Date public |
| Internal contact persons | Name, position, phone (E.164), email, source, date | No | — | Personal data: `platform_admin` full; `super_admin`, `compliance_officer` read; reads audited |
| Lineage links | Type, other entry, date, reason, author | When set | BR-14 | Merger successor public |
| Flags; notes; re-check and four-eyes records | Flags of 5.5, retired, lead vacant; text up to 1,000 without personal data; method, outcome, maker, approver, basis up to 500 | System; no | — | Platform roles |

**Reference data read:** SHD-01 geography, LOC-02 matching, HOS-01 hospitals and serving centres, CTR-05 rows, CFG-07 `facility_status`, the CFG-03 calendar. **Seeded data assumed at MVP:** BR-23, CFG-07 reasons and one CTR-05 row per type; until HOS-01 is live, a seeded department carries its hospital's name as text and a Task to link it.

## 8. Edge cases and error handling

| # | Scenario | Expected behaviour / business handling |
|---|---|---|
| 1 | Two administrators edit one entry, or one edits while an applicant submits | First commit wins; the other sees "This entry changed since you opened it" [02 R-4]; BR-20 locks start at submission |
| 2 | An applicant types a seeded name in Cyrillic or a variant spelling, or an application duplicates an entry | LOC-02 matching offers the existing entry first (BR-7); a duplicate application ends `duplicate_of` (BR-19) |
| 3 | "Toshkent" or "Ташкент" searched | Entries of Toshkent viloyati and of Toshkent shahri both appear with their region (BR-11) |
| 4 | A seeded station city cannot be confirmed | Unpublished with "seat unverified", visible in the structure view before CFG-06 opens the region |
| 5 | Lead centre suspended, closed, merged or moved out of its region | Kept while suspended; replacement or vacancy at closure; successor linked at a merger; a move raises a re-designation Task, the designation holding meanwhile (BR-12, BR-14) |
| 6 | A station lists only a personal gmail and a director's mobile | Published only as its own published contact, labelled by function; otherwise an internal contact person (BR-8) |
| 7 | Re-check call unanswered | "Not reachable"; the Task stays and escalates; visibility may be switched off with a reason (BR-17) |
| 8 | Many or abusive reports on one entry | One open Task gathers them; SAF-03 throttles reporting (BR-18) |
| 9 | A fake facility applies, or a look-alike Telegram handle appears | Unreviewed and non-public (BR-19); handles only from official publications (BR-9); impersonation reported through SAF-02 |
| 10 | Only one `platform_admin` for a four-eyes item | It waits; `super_admin` is tasked to grant a second administrator (USR-03) |
| 11 | Archive blocked by HOS-01 routing or an open application | The refusal lists each reference; HOS-01 routing changes first (BR-21) |
| 12 | A hospital closes in HOS-01; another centre tries a department pre-registered under centre A; a parent goes live with public unlinked departments | Task to retire or re-link; not offered until a `platform_admin` re-parents with a reason; they leave listings (APT-01 BR-1) and its `centre_admin` gets a Task listing them (BR-13) |
| 13 | Departmental station serving only its agency's staff | "Public donors accepted: no", never public (BR-15) |
| 14 | Russian name missing or uz-Cyrl unreviewed | Publication refused; staff screens use the LOC-01 fallback; the public never sees mixed languages |
| 15 | Republican stations or department lists unknown at launch | Nothing seeded; added when the RBTC confirms ([03 U3], Q-1, Q-7) |
| 16 | Weak connection in the Admin Portal | "Not saved" until confirmed [00 §5.3 DP-1]; nothing queues offline |

## 9. Notifications and integrations

CTR-01 sends nothing to donors, requesters or guests. Staff notices [00 §5.1] carry no donor data:

| Message | Trigger | Recipient | Class | T or B | Channels | Notes |
|---|---|---|---|---|---|---|
| Re-check due, overdue or report linked | BR-17, BR-18 | `platform_admin`; overdue: all of them | `personal` | T | Admin Portal Task; email if set | One open Task per entry |
| Four-eyes item waiting | BR-24 | Other `platform_admin` holders | `personal` | T | Admin Portal Task | At once |
| Registry facts changed | Lead designation, region, successor or verified values changed (BR-11, BR-12, BR-14, BR-20) | Every `centre_admin` of the centre | `personal` | T | Blood Center Portal; staff bot (ONB-06) | Facts only, at once |
| Unlinked departments | `centre: onboarding → active` (BR-13) | Every `centre_admin` | `personal` | T | Blood Center Portal Task | List with an ONB-03 link |
| Lead centre vacant | BR-12 | Every `platform_admin`; from V1 the region's `regional_coordinator` | `personal` | T | Admin Portal Task | Each working day until filled |
| Needs update; possible duplicate; visibility withdrawn | BR-11, BR-7, BR-22 | `platform_admin` | `personal` | T | Admin Portal Task | At once |

**Calls:** SHD-01, SHD-02, LOC-02, LOC-03, HOS-01, CTR-05, CFG-03, CFG-07, USR-06, PRV-03. **Called by:** ONB-01, CTR-02, ONB-03, PUB-03, APT-01, HOS-01, CFG-06, CFG-05 (centres for SMS budgets), CTR-05, TRS-02; from V1 CTR-03, CTR-04, OPS-04 (imports under BR-7) and ANA-01; RPT-04 (V2).

## 10. Permissions and privacy

- **Rights.** [00 §4.6 M39] as section 3, with scope checked at each action [00 §4.7 SG-6]: `centre_admin` reads only its own record, `regional_coordinator` only its region. Internal contact persons: `platform_admin` full, `super_admin` and `compliance_officer` read, nobody else. Capability policy and kill switches limit what entries are used for, never the registry [00 §4.7 SG-7].
- **Data.** Names, addresses, hours, institutional contacts, identifiers and structure are organisation data. Personal data: internal contact persons, published contacts that identify a person, administrators named in sources and audit. No health data, so medical secrecy under Health Law 265-I Art. 45 is not engaged.
- **Legal basis** [00 §5.4 LC-8]. A person-identifying contact is published only as the facility published it (a publicly available source under Personal Data Law ZRU-547 (2019)); internal contact persons rest on the operator's legitimate interest in connecting the national blood service. Both grounds and the exact provision await legal confirmation; the research cites Art. 18 (unverified, [00 §5.4 LC-6]). Operator: the platform operator, reading the `OD-14` default as PUB-03 does; after go-live the centre answers for its ONB-02 profile.
- **Retention.** Entries, lineage and history are kept indefinitely as the reference of records and documents [02 §9.1.1]. An internal contact person is deleted when replaced, when the entry is archived or retired, or on request (by hand through USR-06 at MVP; schedule from PRV-04, V1). Audit: BR-25.

## 11. Localization and regional notes

- Names in uz-Latn, uz-Cyrl, ru and en, Karakalpak for UZ-QR entries with LOC-04 (V1). Official forms differ by language ("Samarqand viloyat qon quyish stansiyasi" / "Самаркандская областная станция переливания крови"; working forms until UV-1 review), so Russian is entered, not generated.
- Search tolerates scripts, apostrophe forms and the revised Latin alphabet [03 U9]; region names follow [03 §3] and [00 §5.6 WR-5].
- Phones display as +998 90 123 45 67 and store in E.164; landlines such as +998 71 … are valid public contacts [03 §5]. Asia/Tashkent, 24-hour clock, weeks from Monday, DD.MM.YYYY [03 §9].
- The Admin Portal offers uz-Latn, ru and en; the Blood Center Portal adds uz-Cyrl (LOC-01 BR-1). Low digital maturity at stations [03 §2] is why re-checks are calls.

## 12. Analytics and success metrics

- **Events:** entry created (origin, type, region) and edited (fields); visibility switched (direction, reason); publication check failed (items); re-check done (method, outcome, days overdue); report linked and resolved (outcome, working days); duplicate warning (overridden or not) and resolution; lead designation changed; archived (reason); unit linked or retired.
- **KPIs:** G1 to G5; regions with a verified public lead-centre entry (14 of 14 by the end of rollout); median report resolution; share of reports leading to a correction; possible duplicates per 100 applications.

## 13. Acceptance criteria

| # | Covers | Given | When | Then |
|---|---|---|---|---|
| AC-1 | BR-1, BR-3, BR-4 | A new regional-station entry | It is saved, retyped as departmental station, then as hospital blood department | Code "R" and six digits, `centre.listed`, visibility off; the first retyping needs a reason and a parent body and keeps the code; the second is refused with "Create a new entry" |
| AC-2 | BR-2, BR-22 | The RBTC entry exists | A second Republican centre is saved; the production enterprise is switched public | Both refused; ONB-01 never offers the production enterprise |
| AC-3 | BR-5, BR-15, edge 14 | uz-Latn and ru names, uz-Cyrl converted | Visibility is switched on | Refused citing "uz-Cyrl not reviewed"; after review it passes |
| AC-4 | BR-6, BR-7 | An entry with SHIF OAA000024; another with INN X | Entries are saved with "оаа000024" and with INN X | The first is normalised and refused, naming the match; the second saves only with a reason, flagged "possible duplicate", escalating if unresolved after `registry.duplicate_review_working_days` |
| AC-5 | BR-7, edge 2 | A seeded "Farg'ona viloyat qon quyish stansiyasi" | An applicant searches "Фарғона" | The seeded entry is offered first |
| AC-6 | BR-8, BR-9, edges 6, 9 | A phone and a Telegram handle found only on 2GIS; a mobile listed on the station's own site with the director's name; a phone known only from an application | Publication runs; CTR-02 needs a callback number | The first two cannot be published; the mobile publishes as "Reception" without the name; the last is never offered for the callback |
| AC-7 | BR-10, BR-11, edge 3 | The Toshkent viloyati station seated in a Chirchiq district | Its region is computed and "Toshkent" is searched | Region Toshkent viloyati, nothing from Nurafshon; the search also shows Toshkent shahri entries |
| AC-8 | BR-11, BR-12, edge 5 | Lead centre L seated in district D | SHD-01 splits D, later transfers it to another region | "Needs update" with a Task; then the region moves, every `centre_admin` is notified and a re-designation Task opens while L stays designated |
| AC-9 | BR-12, BR-24 | Region UZ-SA led by A | Administrator X proposes B and tries to approve; Y approves | X cannot; Y's approval moves the designation in one change; another region's station or a departmental station cannot be proposed |
| AC-10 | BR-12, edge 5 | Lead centre A | A is suspended; later CTR-02 closes it with no eligible replacement | The designation survives suspension; after closure "Lead centre vacant" with a Task each working day |
| AC-11 | BR-13, edge 12 | A department of hospital H pre-registered under station S | S sets up a site for H; centre B tries the same; a second entry for H is saved; S goes live before linking | S's site links permanently; B is not offered it; the second entry is flagged; at go-live an unlinked entry leaves listings and S's `centre_admin` is tasked |
| AC-12 | BR-13, BR-14 | A linked mobile unit | It moves to another centre | A new entry under the new parent linked `transferred_to`; the old one shows `mobile_unit.decommissioned` |
| AC-13 | BR-14, BR-21 | A listed station that merged; a centre closed longer than `centre.reopen_window_days` | The first is archived with `merged_into_other_centre` without, then with, a successor; the second's facility applies again | Refused, then archived with `merged_into` shown by PUB-03; a new entry linked `rejoined_as` |
| AC-14 | BR-15, edge 13 | An entry passing every check in `centre.listed`; a departmental station with "public donors accepted: no" | Visibility goes on for both; the first's only phone is deleted; the first's centre goes live | The first shows "Not yet connected" in APT-01, the deletion is refused and at go-live it leaves listings; the second is refused |
| AC-15 | BR-16 | A public listed entry | Three Monday intervals are saved; an end before its start; Saturday 09:00–15:00; a temporary closure is recorded | The first two refused, the third accepted; the closure switches visibility off with a re-check Task |
| AC-16 | BR-17, edge 7 | A public entry last checked `registry.recheck_interval_days` ago | The call is "not reachable"; days pass; then "Confirm unchanged" | The Task stays open; after `registry.recheck_grace_days` every administrator is tasked and "overdue" shows; the entry stays public; confirmation moves the date |
| AC-17 | BR-18, edge 8 | Two tickets linked to one entry a day apart | Both arrive | One Task due within `registry.report_resolution_working_days`; no value changes until an administrator acts |
| AC-18 | BR-19, edge 9 | An application for an unlisted facility | Submitted, then rejected as a duplicate or as out of scope | Created unreviewed and non-public; archived `duplicate_of`, or a Task to archive with `registry_entry_in_error` |
| AC-19 | BR-20 | An entry in `centre.pending_verification` | SHIF and hours are edited; CTR-02 approves; the centre goes live | SHIF refused, hours saved; verified values written; after go-live staff see ONB-02 names and registry public fields are read-only |
| AC-20 | BR-21, edge 11 | A listed lead centre that is a HOS-01 serving centre | It is archived | Refused, listing the designation and the hospitals |
| AC-21 | BR-22 | A private plasma centre | CTR-05 grants, then withdraws, donor recruitment | Visibility may be switched on; the withdrawal switches it off and tasks `platform_admin` |
| AC-22 | BR-23, BR-24, edges 4, 10, 15 | A seed prepared by X without republican stations | X approves; Y approves; with Y absent, X's item waits | X refused; Y's approval creates 14 lead centres, none public, unverified cities flagged; alone, the item waits and `super_admin` is tasked |
| AC-23 | BR-25, edge 1 | Two administrators on one entry | Both save; an export runs; a contact person is opened | The second save is refused; the export lacks contact persons; every step is audited |
| AC-24 | Section 10, edge 16 | A `centre_admin`, a `support_agent`, a `platform_analyst`; a save that times out | Each opens the registry; the save is retried | Own record only; entries without contact persons; nothing; the timed-out save shows "Not saved, retry" until confirmed |

## 14. Open questions

Open decisions and unverified facts this PRD relies on [00 §5.5 RF-5]:

| Row | Behaviour that depends on it | Default assumed | Owner | How the PRD stays changeable |
|---|---|---|---|---|
| `OD-04` | Public listing of private plasma centres (BR-22) | Profile only; no request moderation, public need indicator, appeals or donor recruitment unless licensed for it | Ministry / RBTC | CTR-05 policy read at every publication check |
| `OD-14` | Operator of registry data and contact persons | Platform operates accounts, requests, pledges, recognition; centres operate medical records, deferrals, results; Telegram, SMS gateways, maps and OneID/MyID are processors | Legal | One statement in section 10 |
| [03 U3] | Republican stations, the 14 collection points, department lists | RBTC and 13 regional stations seeded; others when confirmed | RBTC | Entries can be added at any time |
| [03 U4] | Seven station cities | [03 §3] cities, unverified until a call or official source | RBTC | Seat verification flag (BR-10) |

Questions for the product owner:

| # | Question | Recommended default | Decision owner |
|---|---|---|---|
| Q-1 | How are the two republican stations typed (ONB-01 BR-2)? | Add `republican_station` to [00 §2.7 Facility type], created by `platform_admin` only, with a regional station's CTR-05 row | Lead product manager with the RBTC |
| Q-2 | Add "Lead centre" (hududning bosh markazi / головной центр региона) to [00 §2.7]? | Yes, as BR-12 defines it | Lead product manager |
| Q-3 | Register the `registry.*` parameters in [02 §16.7]? | Yes, with the section 6 defaults | Owner of 02-lifecycles |
| Q-4 | Extend [00 §4.7 SG-3] to the items of BR-24? | Yes | Lead product manager with ACC-07 |
| Q-5 | Bind `facility_status` to `centre: listed → archived` and add `registry_entry_in_error`? | Yes, staff-visible | CFG-07 owner |
| Q-6 | Should an archived merged centre redirect to its successor (PUB-03 OQ-4)? | Yes | Owner of 02-lifecycles with PUB-03 |
| Q-7 | Who supplies the department, departmental-station and mobile-unit lists? | The RBTC, each item confirmed by a call; nothing seeded before | RBTC |
| Q-8 | Where does a public department entry's page live? | A registry-entry page redirecting to the venue page once its site is public | PUB-03 owner |
| Q-9 | Should HOS-01 derive "has its own blood department" from CTR-01 and propose the lead centre as a district's default serving and fallback centre? | Yes to both | HOS-01 owner |
