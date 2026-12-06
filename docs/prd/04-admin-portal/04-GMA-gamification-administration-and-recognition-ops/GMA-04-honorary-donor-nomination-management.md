# GMA-04 — Honorary donor nomination management

| Field | Value |
|---|---|
| Feature ID | GMA-04 |
| Portal | Admin Portal |
| Area | Gamification Administration and Recognition Ops (GMA) |
| Priority | V1 |
| Status | Draft |
| Depends on | GAM-06, RPT-03, PRV-01 |
| Related | No feature depends on GMA-04. Reads or calls: PRA-01, PRA-02, GMA-08, GMA-03, USR-02, ACC-03, ACC-05, ACC-06, ACC-07, DPR-01, DPR-09, DNR-09, LOC-02, CTR-01, CTR-05, CFG-03, CFG-05, CFG-06, CFG-07, NTF-01, NTF-03, NTF-04, BOT-02, BOT-04, PRV-03, PRV-04. Called by: RPT-03, GAM-06, DPR-08, USR-02, USR-04, USR-09, ACC-06, CTR-04, PUB-09, OPS-05 |

## 1. Summary

GMA-04 is the Admin Portal desk where the platform operator turns centre nominations for the state title "O'zbekiston Respublikasi faxriy donori" [00 §2.1 Faxriy donor] into one checked national list for the order of the Minister of Health, and records what the order decides. A centre checks the donor's counted history and its authorised signatory submits the nomination in RPT-03 [00 §2.9 Honorary nomination]. GMA-04 then asks the donor's consent, checks the nomination nationally (one person, one nomination, no earlier award, platform-only history re-checked), has a compliance officer approve a minimised export, records its delivery to the Ministry of Health for the purpose of Cabinet Resolution 202 (23.07.2014) item 2, sends the transfer notice of Personal Data Law ZRU-547 (2019) Art. 31, withdraws delivered rows that stop being valid and records `faxriy_progress.awarded` from the order [02 §12.4]. Bedonor never awards the title or pays the reward (Law 402-II "On donation of blood and its components" (2002, last amended 30.12.2025) Art. 21; ZRU-1041 (2025); [01 §13] R-BEN-01). With 129 holders by 2024 (research: uzbekistan-context §2.3), accuracy and a lawful transfer matter more than volume. DonorSearch backs its honorary flag with a certificate upload, DonorUA runs award nominations around 14 June and Türk Kızılay presents medals from that day; symbolic awards work when public and ceremonial (research: gamification §2.5, §2.13, §4.3).

## 2. Goals and non-goals

**Goals**
- G1 Lawful transfer: 100% of delivered rows carry a recorded consent of a version in force and an approved export; 100% of transfer notices go within the ZRU-547 Art. 31 term.
- G2 Clean list: no person twice and no earlier awardee in any delivered export; at most 2% of delivered rows later withdrawn for history defects (proposed).
- G3 On time: every file submitted by a cut-off is delivered or returned by the final export date; at least 90% triaged within `faxriy_progress.national_review_working_days`.
- G4 Exact outcome: every awarded row confirmed by a second person; no donor told of the title before the order is recorded ([02 §12.4] invariant 5).

**Non-goals** (owner in brackets): counting, readiness and recording a title already held (GAM-06); centre history checks, automatic lead choice, worksheets, submission, ceremonies and badge hand-over (RPT-03); the consent log (PRV-01) and legal texts (PRA-01); data-subject requests and the transfer register (PRA-02); evidence decisions (GMA-08, DNR-08); merges (USR-02); honour lists (CTR-04; PUB-09); the badge, certificate, reward and rights (Ministry of Health; DPR-06 explains them); any electronic link to Ministry systems (none at V1).

## 3. Users and roles

| Role | In GMA-04 | Capability |
|---|---|---|
| `platform_admin` [00 P9] | Triage, flags, history checks, returns, leads, exports and deliveries, order records and confirmation of another's record, cycle close, settings, past-orders register | [00 §4.6 M54] full |
| `compliance_officer` | Approves exports, corrections, field-set versions and the transfer-notice template; may confirm an order record | M54 full and its note |
| `centre_admin` of the lead [00 P8] | Sees national status and answers questions on the RPT-03 worksheet; asks for a withdrawal (RPT-03 BR-25) | M54 read; M37 |
| `platform_moderator` [00 P10] | As evidence reviewer [00 §4.4], answers history checks in the GMA-08 queue; never opens a file | M53 |
| `centre_registrar` [00 P6] | Transcribes a consent signed at the desk through PRV-01 (PRA-01 BR-22) | PRV-01 (proposed, Q-10) |
| `donor` [00 P2] | Answers, withdraws, answers the honour-list option, sees what was sent | M09 own; [00 §4.1] rule 9 |
| `support_agent` [00 P10] | Sees the donor's own status view (D2) in the USR-06 console; never consent evidence or exports | M42 |

`regional_coordinator`, `platform_analyst` and other centre roles have no access (M54 none; [00 §4.7 SG-11]); `super_admin` only receives "No second approver available" Tasks (ACC-07 BR-21). A `family_proxy` (DPR-09) is informed but never consents for a dependant ([00 §4.7 SG-9]).

## 4. User stories

1. As a nominated donor [00 P2], I want to see exactly what will be sent to the Ministry and decide in one place, so that nothing about me leaves Bedonor without my agreement.
2. As a donor without a smartphone, I want to sign my answer at any centre's desk.
3. As a platform administrator [00 P9], I want duplicates, earlier awards and weakly evidenced history flagged before export, so that the Ministry never receives one person twice or someone already awarded.
4. As a compliance officer, I want to approve exactly the rows and columns that leave Bedonor, so that every transfer is minimised and evidenced.
5. As a platform administrator, I want to record the order once with a colleague's check, so that awardees are told and centres can present badges on the award day.
6. As a station director [00 P8], I want to see where each nomination stands nationally and why one came back.
7. Unhappy paths: a donor who changed their mind after the list was sent wants the withdrawal passed on; the family of a donor who died wants no messages; a donor whose history was corrected wants a plain explanation.

## 5. How it works

### 5.1 Entry points
- Admin Portal › Recognition › "Honorary nominations" (Faxriy unvonga taqdim etish / Представления к званию), tabs "Files", "Exports", "Orders", "Award day", "Leads", "Cycles"; Admin Portal Tasks; staff bot "You have a new task".
- Donors: the consent request in the bot (BOT-02, button opening the mini app, BOT-04), by SMS link and in the inbox (NTF-04); the status block on GAM-06's path screen; PRV-01 privacy settings; the DPR-08 title toggle (BR-24).
- Centres: the RPT-03 worksheet (RPT-03 BR-25); desks transcribe signed forms through PRV-01.

### 5.2 Main flow
1. **Intake.** A signatory's submission in RPT-03 commits `faxriy_progress: application_ready → nominated` and opens a file (BR-1, BR-2); checks run (BR-8) and a `platform_admin` triages it (BR-3).
2. **Consent.** The donor sees their own row as it would be sent and agrees, optionally ticking the honour-list option (BR-4 to BR-6).
3. **National review**, in parallel: duplicates, earlier awards, history checks, questions to the lead (BR-9 to BR-12); a file passing every check is "Ready".
4. **Export.** After the cut-off the `platform_admin` prepares an export and a `compliance_officer` approves it (BR-15 to BR-17).
5. **Delivery.** The file is sent by official letter and recorded: `nominated → consolidated` for every row, transfer notices, an "Awaiting order" ceremony entry in RPT-03 (BR-18, BR-19).
6. **Order.** The order is recorded and confirmed by a second person: `consolidated → awarded`; GAM-06 tells the donor and RPT-03 invites them (BR-21, BR-23).
7. **Close.** Unnamed rows move to `application_ready` with `not_in_order` (BR-22).

### 5.3 Alternative flows
Decline, no answer or withdrawal before delivery (BR-7); return to the lead or at its request (BR-12, BR-13); corrections after delivery (BR-20); desk consent and dependants (BR-5); title already held (BR-10); honour-list question for awardees recorded from a certificate (BR-24); no eligible lead (BR-14); account conditions (BR-25).

### 5.4 States and transitions
GMA-04 owns no machine and adds no state or transition ([02 §1.6] R-1; [00 §5.5] RF-3). It commits these `faxriy_progress` transitions (owner GAM-06) with the actors of [02 §12.4]:

| Transition | Rule | Actor | Side effects |
|---|---|---|---|
| `nominated → application_ready`, flag `nomination_declined` | Decline, no answer, withdrawal before delivery (BR-7) | `donor`, `system` | Notify donor [personal, T]; RPT-03 outcome |
| `nominated → application_ready` | Return (BR-13); death (BR-25) | `platform_admin`, `system` | Notify donor [personal, T], none after a death; RPT-03 reopens or ends the worksheet |
| `nominated → consolidated` | Delivery recorded (BR-18) | `platform_admin` | Transfer notice [personal, T]; transfer log; RPT-03 ceremony entry |
| `consolidated → awarded` | Order record confirmed (BR-21) | `platform_admin` (the maker), on a second person's confirmation | GAM-06 award record and notice [personal, T]; RPT-03 invitation |
| `consolidated → application_ready`, flag `not_in_order` | Cycle closed, row not named (BR-22) | `platform_admin` | Notify donor [personal, T] |

GMA-04 reads "national consolidation accepted the nomination" [02 §12.4] as the recorded delivery of an approved export, so `consolidated` always means "sent". It reacts to `nominated → in_progress` and `consolidated → in_progress`, which GAM-06 commits when a correction drops a counter (GAM-06 BR-9). Its own items carry attribute statuses, not machines (Q-9):

| Item | Statuses |
|---|---|
| Nomination file | Consent: "Requested", "Agreed", "Declined", "Not answered", "Withdrawn", label "Paused" (BR-25). Review: "Open" → "Ready" → "In export" ("In transfer" from the first download) → "Sent" → "Closed" with an outcome; "Ready" → "Open" when a check fails; "In export" → "Ready" when its export is voided; "Open" or "Ready" → "Closed" |
| Export | "Draft" → "Pending approval" → "Approved" → "Delivered"; "Pending approval" → "Draft"; "Draft" → "Discarded"; "Approved" → "Void" |
| Order record | "Draft" → "Pending confirmation" → "Confirmed"; "Pending confirmation" → "Draft" |
| Cycle | "Open" → "Submissions closed" (cut-off) → "Exports closed" (final export date) → "Closed" (BR-22) |

### 5.5 Screens and key UI elements
- **S1 Files.** Cycle selector; tabs "Awaiting consent", "Checks open", "Ready", "Sent", "Closed"; rows with name (Familiya Ism), donor number, region, lead, counters, statuses, hold, flags and triage due date (red when breached). Empty: "No nominations in this cycle". Error: "Files could not load. Nothing was changed."
- **S2 File review.** Names in both scripts with previous surnames, date of birth, citizenship category, region, identity level and source (never a PINFL or document number); counters as submitted and now, with the rule version; history composition (BR-11); flags; consent status; timeline; actions of BR-3 and BR-9 to BR-13. A change underneath shows "This is no longer possible" ([02 §1.6] R-4).
- **S3 Exports and S4 Approval.** The rows exactly as they will leave, cover, field-set version and status; "Prepare", "Submit for approval", "Download for delivery", "Record delivery"; the `compliance_officer` sees consent per row and the field-set difference, then "Approve" (step-up, ACC-05) or "Return".
- **S5 Orders** (record, match with LOC-02 suggestions, confirm, close the cycle); **S6 Award day** (rows by region and lead with their RPT-03 entry status and each order's arrangement; watermarked print); **S7 Cycles** (settings, field-set versions, parameter changes, past-orders register); **S8 Leads**.
- **D1 Consent screen** (web, mini app). "CENTRE has nominated you for the state title. Nothing is sent to the Ministry of Health without your answer." The donor's row as it would be sent (section 7 C), recipient, purpose, "The Minister of Health decides by an order that the Ministry publishes; Bedonor does not award the title or pay any reward", the BR-6 declaration where needed, the unticked honour-list option, withdrawal rights and the deadline; "I agree" (step-up), "I do not agree", "My details are wrong" (ACC-06 correction route), "I already hold this title".
- **D2 Status block** on GAM-06's path screen: "Nominated — please answer by DATE", "Agreed — national check in progress", "Sent to the Ministry of Health on DATE", "Not included in the order of DATE"; "What was sent"; "Withdraw my consent". **D3** is the honour-list question (BR-24).

**Channel matrix (V1)** for the donor steps that GAM-06 assigns to GMA-04 ([00 §5.2]):

| Step | Web | Telegram bot | Telegram mini app | SMS | Desk |
|---|---|---|---|---|---|
| Entry: consent request | Complete (inbox) | Notify (button → mini app) | Complete | Notify (link) | Assisted (banner proposed to DNR-01, Q-10) |
| Identify | Complete (ACC-01, ACC-02) | Handoff → mini app | Complete (BOT-04) | None | Assisted (identity document) |
| Agree, with declaration and honour-list option | Complete (step-up) | Handoff → mini app; summary only (PRA-01 BR-16) | Complete (step-up) | None | Assisted (signed form, PRV-01) |
| Decline, withdraw, correct details, report a title held | Complete | Handoff → mini app | Complete | None | Assisted (signed form; ACC-06 at the desk) |
| Status, transfer notice, "What was sent" | Complete (D2) | Notify | Complete | Notify | Assisted (status on the RPT-03 worksheet) |
| Recovery: deadline passed or file changed | Complete ([02 §1.6] R-4) | Complete ("This is no longer possible", BOT-02) | Complete | Notify | Assisted (the lead may nominate again, RPT-03 BR-19) |

## 6. Business rules

**Cycle and intake**
- **BR-1 Cycle.** Cycle Y is the RPT-03 submission window ending at 23:59 on `faxriy_progress.nomination_cutoff` of year Y (RPT-03 BR-19), for the order presented on `recognition.faxriy.award_day` [01 §12.2] of year Y. A file stays in the cycle of its submission whenever its consent arrives within its window (answers RPT-03 Q-7). The final export date is the cut-off plus `faxriy_progress.final_export_days_after_cutoff` days, at 23:59; if Bedonor is unavailable then (OPS-05), it moves to 23:59 on the day after service returns. A new cycle copies the previous settings; its first export waits until a `platform_admin` confirms the recipient unit and route.
- **BR-2 Intake.** A signatory's submission (RPT-03 BR-23) creates one file in the same commit as `faxriy_progress: application_ready → nominated`, holding the RPT-03 record as submitted (RPT-03 section 7 C); if the file cannot be created nothing commits ("Not saved"). An account never has two open files, since RPT-03 submits only from `application_ready` ([02 §12.4] invariant 4); BR-9 covers two accounts of one person.
- **BR-3 Triage.** By 23:59 on the `faxriy_progress.national_review_working_days`-th platform working day (CFG-03 BR-22) after creation, a `platform_admin` resolves or refers every BR-9 and BR-10 flag, requests any BR-11 history check and marks the file triaged. A breach turns it red and tasks every `platform_admin`; time never resolves a flag or returns a file.

**Consent**
- **BR-4 Request and window.** On creation `system` sends the consent request [personal, T]. The deadline is 23:59 on the day `faxriy_progress.consent_answer_days` after the sending day; one reminder [personal, T] goes `faxriy_progress.consent_reminder_days` after it if unanswered. While BR-25 pauses the file nothing is sent and the deadline moves by the whole days paused. A later answer is refused with the current status and the lead's public phone ([02 §1.6] R-4).
- **BR-5 Consent and methods.** The consent is the PRA-01 key `consent.honorary_nomination` (proposed, Q-6): processing for the nomination, transfer of the donor's own row (section 7 C) to the cycle's recipient unit, and the Ministry's publication of its order (Resolution 202 item 2). GMA-04 reads "consent to nomination and publication" [02 §12.4] as this consent plus the BR-6 honour-list option. Methods: a tap on web or in the mini app with step-up (ACC-05), or the printed key (PRA-01 BR-17) signed at any connected centre after an identity-document check and transcribed by a `centre_registrar` through PRV-01 (PRA-01 BR-22), counting from its recording. The bot shows only the summary (PRA-01 BR-16); an SMS reply, a bot button, a `support_agent` or staff acting on the account never consent ([00 §4.7 SG-9]); a dependant (DPR-09) consents only by their own signature at a desk. A row states no health status (GAM-06 section 10), so the written form for health data (ZRU-547 Art. 25; `OD-09`) does not apply (legal to confirm, Q-7).
- **BR-6 Declaration and honour-list option.** (a) When a counter at threshold relies on records GMA-08 verified with "basis as declared" (GMA-08 BR-14), D1 lists them by month and type and "I agree" needs the tick "These donations were given free of charge"; "Some of these were paid" holds `history_check` and opens the GAM-01 correction route. (b) A separate unticked option, key `consent.optin.faxriy_honour_list` (proposed): "If I receive the title, Bedonor may list me on its public Faxriy honour lists, as my public-profile settings show me (DPR-08), with my region and award year". It is the publication consent [02 §12.4] and PUB-09 BR-16 ask of GMA-04, distinct from the patient's publication consent [00 §2.12], never a condition of nomination and withdrawable at any time (PRV-01).
- **BR-7 Decline, no answer, withdrawal before delivery.** "I do not agree" (no step-up), the deadline passing (`system`) or a withdrawal before delivery commits `faxriy_progress: nominated → application_ready` with `nomination_declined` and `consent_declined`, `consent_not_answered` or `consent_withdrawn`. The file closes, nothing is sent, and the donor gets one notice [personal, T] that the centre may nominate them again if they ask (RPT-03 BR-19). A withdrawal "In transfer" follows BR-18.

**National review**
- **BR-8 Automatic checks**, run at creation, on every input change, at preparation, at each download and at delivery recording; a failure shows a named hold that nothing overrides:
  1. `faxriy_progress.nominated` with a counter at threshold under the file's rule version (BR-26).
  2. `identity_level.level_2`, or `identity_level.level_1` with `desk_checked` (ACC-03 G-16); not `identity_level.under_review`; no account flag `merge_proposed` (hold `identity_check`).
  3. `account.active` or `account.locked`, and no DNR-09 death report "Reported" or "Verified" (hold `account_restricted`; BR-25).
  4. No record a qualifying counter needs is held by GMA-03 review (GMA-03 BR-19, as RPT-03 BR-5 applies it), in an open GMA-08 pair review (GMA-08 BR-20) or an unreviewed `bulk_claim` ([02 §7.5] C-6) (hold `records_under_review`).
  5. No open BR-9, BR-10 or BR-11 item (holds `duplicate_check`, `earlier_award_check`, `history_check`).
  6. Consent "Agreed" under a key version still covering the row (PRA-01 BR-19), with the BR-6 (a) declaration where required (hold `consent_pending`).

  A file passing all six is "Ready"; a later failure returns it to "Open".
- **BR-9 Duplicate persons.** On creation and on any change of names, date of birth or documents, `system` compares the file with every open or delivered file of any cycle and every `faxriy_progress.awarded` record of another account: same date of birth with a LOC-02 name match at `exact`, `script_variant` or `previous_surname` (GMA-08 BR-10), or a document number shared in identity histories (ACC-03 BR-9). A hit flags every file involved. The `platform_admin` refers the accounts to USR-02, the hold staying until it decides, or records "Different persons" with a note of 20 to 300 characters. Donors and centres never see the flag.
- **BR-10 Earlier awards.** The past-orders register (section 7 F) holds names from published orders. A LOC-02 match at the BR-9 levels flags the file; so does "I already hold this title" on D1 or GAM-06's path screen, which in `nominated` and `consolidated` creates a GMA-04 Task instead of a claim (GAM-06 BR-11). For a register match the `platform_admin` asks the lead (BR-12, `possible_previous_award`) to check with the donor; "Not awarded", with date and channel, clears the flag. "Holds the title", or the donor's own statement, returns the file (`title_already_held`, BR-13) or, after delivery, drafts a correction (BR-20), and the donor records the title through GAM-06 (GAM-06 BR-11, BR-12).
- **BR-11 Pre-platform history.** S2 shows, per counter at threshold, the records each source vouches for (centre-recorded; certificate-verified by a centre, DNR-08; claimed legacy import, DNR-07; platform queue, GMA-08), with how many carry "basis as declared" or count only under a CNF-54 default. Centre-vouched records are the lead's to query (RPT-03 BR-22). When a counter would fall below its threshold without its platform-queue records committed without a second approval (GMA-08 BR-17), the `platform_admin` requests one history check for those records, due like an RPT-03 query (`faxriy_progress.query_answer_working_days`). A `platform_moderator` who neither verified nor approved a record answers "Confirmed" or "Corrected" (through GMA-08 BR-13 or BR-22; GAM-06 recomputes). GMA-04 never edits a ledger record.
- **BR-12 Questions and centre withdrawal requests.** The `platform_admin` may ask the lead's `centre_admin`s a question coded from RPT-03's `nomination_query` family (extended, Q-8) with a note of up to 300 characters without medical content, due like an RPT-03 query; the file keeps its state and consent. A lead's withdrawal request (RPT-03 BR-25) is never refused, the nomination being the centre's (Resolution 202 item 2): the file returns before delivery (`withdrawn_at_centre_request`) or gets a `platform_review` correction after it.
- **BR-13 Returns before delivery.** A `platform_admin` may return an undelivered file with `identity_not_confirmed`, `history_not_confirmed`, `duplicate_person`, `title_already_held`, `withdrawn_at_centre_request`, `platform_review` (internal-only) or `other` with a note. At 23:59 on the final export date `system` returns every file of the cycle in no approved or delivered export with `review_not_completed_in_cycle`. A return commits `faxriy_progress: nominated → application_ready` without `nomination_declined`; RPT-03 reopens the worksheet with the staff text (RPT-03 BR-25); the donor gets one notice [personal, T] that nothing was sent. The file's consent then authorises nothing; a new submission asks again.
- **BR-14 Leads.** S8 lists donors whose lead RPT-03 could not fix (RPT-03 BR-18) and the lead of every open file. A `platform_admin` assigns or reassigns a lead with a reason of 20 to 300 characters and step-up, only to a centre eligible under RPT-03 BR-18 (`centre.active`, nominations allowed by CTR-05, a usable authorised signatory who is not the donor); RPT-03 moves the Task and the worksheet with its confirmations. After submission a reassignment changes only the contact centre on the row.

**Export, delivery and notices**
- **BR-15 Field set.** Section 7 C defines the minimised row. Each field-set version is approved by a `compliance_officer` and tied to a version of `consent.honorary_nomination`; a row leaves with the field set of the version the donor agreed to. Never exported: PINFL, document numbers, phone, Telegram, email, street address, blood group, any medical, deferral, screening or result data, paid or immune-plasma counts, individual donation dates and places, photos ([00 §4.7 SG-8]). A new column needs a key version of effect `reaccept` (PRA-01 BR-9, BR-19).
- **BR-16 Preparing an export.** From 00:00 on the day after the cut-off until the final export date, a `platform_admin` prepares one or more exports of the cycle's "Ready" files; failing files stay out. Each has a reference `NX-YYYY-NN`, a cover (cycle, recipient unit, row count, field-set version, date and "Transmitted with each nominee's consent for nomination under Cabinet Resolution 202 item 2") and an integrity code computed as PRA-03 does for documents (PRA-01 BR-6). Rows sort by region in the [03 §3] order, then surname.
- **BR-17 Approval.** A `compliance_officer` who did not prepare the export, is not listed in it and declared no conflict (ACC-07 BR-19, BR-20) approves with step-up or returns it with a comment of 10 to 1,000 characters ([00 §4.7 SG-3]; ACC-07 BR-21). An export pending `faxriy_progress.export_approval_working_days` platform working days tasks every `compliance_officer`; with nobody eligible it waits with "No second approver available" and a `super_admin` Task. Any change to an approved export voids it.
- **BR-18 Delivery.** "Download for delivery" gives the approved PDF (plus a spreadsheet when the cycle allows a machine-readable copy), watermarked with name, role and time; each download is audited and re-checked, and a failing row voids the export ("Do not send a void file"). The file leaves Bedonor only by the cycle's route (`official_letter`, `ministry_e_document`, `hand_delivery`). Recording the route, outgoing letter number and delivery date (today or the previous calendar day) commits `faxriy_progress: nominated → consolidated` for every row at once, writes one transfer-log entry per row for PRA-02 (recipient, categories, purpose, basis, reference, date) and informs RPT-03 (RPT-03 BR-13). From the first download until recording, rows are "In transfer": a withdrawal, ban or account ending reaching one is recorded by its owner at once and applied at recording. At recording the `platform_admin` states whether the letter had already left: if it had, every row is recorded and each changed row gets an immediate correction (BR-20); if not, the export is voided and the changes apply (BR-7, BR-25). An approved export still unrecorded at 23:59 on the day after the final export date is voided and its files return with `review_not_completed_in_cycle`.
- **BR-19 Transfer notice.** Each donor in a delivered row gets the transfer notice [personal, T] at recording, within the BR-27 window and the ZRU-547 Art. 31 term ([02 §16.10]): recipient unit, delivery date, data categories, purpose, consent date, how to withdraw and what withdrawal now does. As a data-rights notice it also reaches `account.suspended` and `account.banned` accounts ([02 §10.1.2] invariant 6), but never `account.deceased` or `account.merged`, nor during a DNR-09 death report "Reported" (DNR-09 BR-21). A notice undelivered on every channel within the term stays in the inbox and appears on the `compliance_officer`s' daily list. A `compliance_officer` approves the template (note M54).
- **BR-20 Corrections after delivery.** A correction export (`NC-YYYY-NN`) withdraws delivered rows with export reference, row number, name and one neutral `nomination_correction` code (section 7 E). `system` drafts it at the trigger; approval and delivery follow BR-17 and BR-18 within `faxriy_progress.correction_due_working_days` platform working days, after which every `platform_admin` and `compliance_officer` gets a Task. Each living donor concerned gets a transfer notice [personal, T] with only the code's public text, which is all anyone learns of a drop caused by a [02 §7.5] C-4 exclusion. A correction never moves `faxriy_progress`; the state waits for the order (BR-22).

**Orders and the award day**
- **BR-21 Recording an order.** The `platform_admin` records each order (number, date, signatory as printed, publication reference, optional copy) and ticks the `consolidated` rows it names, helped by LOC-02 suggestions. Another `platform_admin` or a `compliance_officer`, neither the maker nor a named person, confirms with step-up, since `faxriy_progress.awarded` has no exit ([02 §12.4]; GAM-06 Q-2). Confirmation commits `faxriy_progress: consolidated → awarded` per ticked row with GAM-06's award record (source `ministerial_order`, award year, order number and date); GAM-06 sends "Title recorded" and RPT-03 its invitation. A wrong number or date is an audited edit with the same confirmation (GAM-06 BR-10). Names matching no row cause nothing; such holders use GAM-06.
- **BR-22 Closing a cycle.** After the cycle's orders are recorded, the `platform_admin` closes it with step-up: each unnamed `consolidated` row commits `faxriy_progress: consolidated → application_ready` with `not_in_order`, plus `nomination_declined` where consent was withdrawn after delivery (proposed, Q-4), and the donor gets one neutral notice [personal, T]: "The order of DATE did not include your nomination; your centre may nominate you again in a later cycle". With no order by 23:59 on `recognition.faxriy.award_day` plus `faxriy_progress.order_wait_days`, every `platform_admin` gets a Task each Monday until one is recorded or the cycle is closed with a note of the Ministry's statement that none will follow; nothing moves by time.
- **BR-23 Presentation.** Per order the `platform_admin` records in S6 "At the leads' award-day ceremonies" (default) or "By the Ministry" with venue and date, which marks that order's RPT-03 entries "Presented elsewhere" and ends RPT-03 messages for them (RPT-03 BR-13). S6 is internal.
- **BR-24 Honour-list question for certificate awardees.** A donor whose award was recorded from a certificate (GAM-06 BR-13) and who never answered the honour-list option is asked once (D3), when turning on the DPR-08 toggle "Show my Faxriy donor title" (PUB-09 OQ-14). PRV-01 records the answer; PUB-09 and CTR-04 read it at every render (PUB-09 BR-16).

**Conditions and changes**
- **BR-25 Account conditions** ([02 §15.2]; [02 §10.1]):

| Condition | File not yet delivered | Row delivered (`consolidated`) |
|---|---|---|
| `account.suspended`; `account.pending_deletion`; DNR-09 death report "Reported" | Paused: nothing sent, deadline moves; resumes when the condition ends; still paused at the final export date: returned `review_not_completed_in_cycle` | Only transfer notices, never during a "Reported" death report; no correction |
| `account.banned` | Returned `platform_review` | Correction `platform_review` |
| Deletion executed (ACC-06) | File removed with the account | Correction `nominee_request`; ACC-06's last confirmation mentions it |
| `account.deceased` (V1) | `system` returns the file with the reason group `account_cascade` ([02 §15.1] CS-7); no message; RPT-03 ends the worksheet (RPT-03 BR-30) | Correction `nominee_deceased`; no message; at closing the row moves silently, and an order still naming the person is recorded `awarded` silently for the family ([02 §7.5] C-12; Q-3) |
| Merge (USR-02) | The file moves to the survivor (USR-02 BR-22); of two files the earlier submission stays and the other closes `duplicate_merged`; consents follow USR-02 BR-24 | Two delivered rows: correction `duplicate_entry` for the later |
| `identity_level.under_review`; flag `merge_proposed` | Hold `identity_check` | No change; if USR-02 finds the row named another person: correction `platform_review` |

- **BR-26 Rule and centre changes.** A file is judged under its submission rule version unless CFG-03 records, with a new version, a transitional rule applying it to pending nominations ([01 §12.2]; GAM-06 BR-5); S2, D2 and the export then show "Rules changed on DATE". If GAM-06 then moves the state below `nominated` (GAM-06 BR-9, Q-3 there), the file closes, or after delivery a `rule_changed` correction follows. A lead becoming `centre.suspended` or `centre.closed` does not stop a file: RPT-03 passes the lead on (RPT-03 BR-18).

**Messages, wording and access**
- **BR-27 Messages.** [00 §5.1] MS-1 to MS-8 apply. Donor messages are `personal` and transactional, in the donor's language and script, to verified destinations only: the bot with a button opening the mini app, SMS in GSM-7 Latin with a link and no counts or title wording, and the inbox (NTF-04). All wait for the window from `quiet_hours.end_time` to `quiet_hours.start_time` (CFG-05). A dependant's messages go to the `family_proxy`, saying the dependant must sign at a centre. Staff bot notices say only "You have a new task".
- **BR-28 Wording.** Until `faxriy_progress.awarded`, copy says "nomination" (taqdim etish / представление), never that the donor holds or will receive the title, and shows no reward amount, badge image or rights list ([02 §12.4] invariant 5; [01 §12.2]). Returns and corrections are explained only by their code text; internal-only codes read "Your nomination was not sent this time".
- **BR-29 Access.** Section 10 applies, with role, scope, undertaking and second factor checked at every action ([00 §4.7 SG-4 to SG-6]). Nobody opens or acts on a file, export row or order row about themselves or a dependant they manage, or after declaring a conflict (ACC-07 BR-19, BR-20). The lead sees consent only as "Pending", "Agreed" or "Declined or did not answer". No export exists outside BR-16 and BR-20; every S2 view is audited ([00 §4.7 SG-13]).

| Parameter | Default | Who can change |
|---|---|---|
| `faxriy_progress.nomination_cutoff` | 1 April (proposed) [02 §16.10] | `platform_admin` in S7 with a second approver (ACC-07 BR-21), only on a recorded Ministry of Health confirmation ([02 §17] OI-15); from the next cycle, or, before its cut-off passes, to extend the open one |
| `faxriy_progress.consent_answer_days`; `faxriy_progress.consent_reminder_days` | 30; 14 [02 §16.10] | As above; for requests sent after the change |
| `faxriy_progress.final_export_days_after_cutoff` (proposed) | 35 days | As above |
| `faxriy_progress.national_review_working_days`; `faxriy_progress.order_wait_days` (proposed) | 10 platform working days; 30 days | `platform_admin` with a second approver |
| `faxriy_progress.export_approval_working_days`; `faxriy_progress.correction_due_working_days` (proposed) | 3; 3 platform working days | As above, the second approver being a `compliance_officer` |
| Read: `faxriy_progress.query_answer_working_days` (proposed by RPT-03) | 10 working days | RPT-03's owner |
| Read: `recognition.faxriy.whole_blood_count`, `recognition.faxriy.component_count`, `recognition.faxriy.mixed_counting`, `recognition.faxriy.counts_paid`, `recognition.faxriy.awarded_once`, `recognition.faxriy.award_day` [01 §12.2]; `quiet_hours.start_time`, `quiet_hours.end_time` (CFG-05) | As cited | Their owners |

The transfer-notice term is fixed by ZRU-547 Art. 31, without a parameter ([02 §16.10]); proposed parameters go to the owner of [02 §16.10] under OI-14 and OI-15. Seeded data assumed at V1: the PRA-01 keys of BR-5 and BR-6 with legal sign-off in uz-Latn, uz-Cyrl and ru; the section 7 E codes; the NTF-03 templates of section 9; field-set version 1; the first cycle's recipient unit and route; the past-orders register entered from published orders; nominations off in CFG-06 until GMA-04 is live in a region.

## 7. Data

**A. Nomination file** (one per submission; personal data, seen by M54 roles; the lead sees status labels on RPT-03)

| Field | Type | Required | Validation / allowed values | Notes |
|---|---|---|---|---|
| Reference; cycle; donor; lead; submitting centre | Text; year; references | Yes | `NF-YYYY-` and 6 digits, never reused | — |
| Submitted record | RPT-03 section 7 C snapshot | Yes | Read-only | Platform roles |
| Consent status; key version; channel; method; time; deadline; days paused | Enums; reference; timestamp; date; integer | Yes | BR-4, BR-5 | Evidence stays in PRV-01 |
| Declaration; honour-list answer | Boolean with record list; enum | Declaration when BR-6 (a) applies | Declaration true to agree; `yes`, `no`, `not_answered` | Honour-list answer read by PUB-09 and CTR-04 through PRV-01 |
| Review status; holds | Enums | Yes | Section 5.4; `consent_pending`, `identity_check`, `account_restricted`, `records_under_review`, `duplicate_check`, `earlier_award_check`, `history_check` | Platform only |
| Flags; resolution; note | Enums; text 20 to 300 characters | When raised | `duplicate_person`, `possible_previous_award`; `referred_to_identity_review`, `different_persons`, `not_awarded_confirmed`, `title_held` | Never shown to donors or centres |
| History check | Records; `confirmed` or `corrected` per record; reviewer; time | When BR-11 applies | Reviewer neither verified nor approved the record | Platform |
| Triage due; triaged by and at | Date; actor; timestamp | Yes | BR-3 | Platform |
| Outcome; code; note | Enum; CFG-07 code; up to 300 characters | At closing | `awarded`, `not_in_order`, `returned`, `declined`, `ended_by_correction`, `account_cascade`, `duplicate_merged`; section 7 E codes | Donor sees the public text, the lead the staff text |

**B. Cycle:** year; cut-off; final export date; recipient unit (name, address up to 200 characters, official contact); routes allowed; field-set versions; machine-readable copy (default off); status; orders; parameter changes with approver.

**C. Exported row** (field-set version 1)

| Column | Source | Rule |
|---|---|---|
| Row number | Export | Sequential |
| Surname, given name, patronymic in uz-Latn and uz-Cyrl | DPR-01 (state data at level 2, desk-checked at level 1); LOC-02 | Patronymic may be empty, never parsed ([03 §8]) |
| Date of birth; citizenship category | DPR-01, ACC-04; ACC-03 BR-6 | DD.MM.YYYY; `citizen` or `non_citizen` (Resolution 202 item 1 admits non-citizens) |
| Region and district of residence | DPR-01; SHD-01 | No mahalla, street or house |
| Qualifying counters | GAM-06 | Counter, count, threshold, month and year reached |
| History composition | BR-11 | Counts by verification source; of which free basis declared by the donor; of which counted under a rule awaiting Ministry of Health confirmation (CNF-54), by category |
| Identity basis | ACC-03 | `state_verified` or `desk_checked`, month and year |
| Nominating centre and SHIF code; signatory name and position; submission date | RPT-03; CTR-01 | Signatory data in an official capacity (PRA-03) |
| Contact through | RPT-03 BR-18; ONB-02 | Lead centre and its public phone, never the donor's |
| Consent date; rule version when not current | PRV-01; BR-26 | — |

**D. Export:** reference (`NX-YYYY-NN` nominations, `NC-YYYY-NN` corrections); kind; cycle; rows (a correction row: export reference, row number, name, code); field-set version; status; preparer, approver, times and comment; downloads; route, outgoing letter number, delivery date; integrity code; void cause.

**E. Codes** proposed to CFG-07 (Q-8):
- `nomination_outcome`, on `faxriy_progress: nominated → application_ready` and `consolidated → application_ready`: `consent_declined`, `consent_not_answered`, `consent_withdrawn`, `identity_not_confirmed`, `history_not_confirmed`, `duplicate_person`, `title_already_held`, `withdrawn_at_centre_request`, `review_not_completed_in_cycle`, `not_in_order`, `platform_review` (internal-only), `other` (note required); with the reason groups `account_cascade` and `duplicate_merged` ([02 §15.1] CS-7).
- `nomination_correction`, with uz-Latn and ru texts for the Ministry: `nominee_request` (consent withdrawn, account deleted), `history_corrected` (`consolidated → in_progress`), `nominee_deceased`, `duplicate_entry` (two delivered rows after a merge), `title_already_held`, `rule_changed` (BR-26), `platform_review` (ban, lead's withdrawal request, identity found wrong).
- Added to RPT-03's proposed `nomination_query`: `possible_previous_award`, `identity_check_needed`.

**F. Past-orders register:** order number, date and publication source (required); names as printed (up to 150 characters, any script); region as printed (optional); entered by and at. Platform roles only; used only for BR-10.

**G. Order record:** number (up to 50 characters); date (not after today); signatory as printed; publication reference (up to 300 characters); optional copy (PDF, JPEG or PNG, at most 10 MB); rows named; arrangement (`lead_ceremonies`, or `ministry` with venue up to 200 characters and date); maker, confirmer, times; audited edits.

Reference data: SHD-01 regions, CTR-01 centres and SHIF codes, ONB-02 public phones, CFG-03 calendar and platform working days, CFG-05 quiet hours, CFG-07 codes, PRA-01 keys, the RUL-01 rule profile.

## 8. Edge cases and error handling

| # | Scenario | Expected behaviour / business handling |
|---|---|---|
| E-1 | Two administrators act on one file; an answer commits as the deadline passes | First commit wins ([02 §1.6] R-4); the late answer is refused with the lead's public phone, since the donor may ask to be nominated again (RPT-03 BR-19) |
| E-2 | A reversal drops the counter before delivery | GAM-06 commits `nominated → in_progress`; the file closes `ended_by_correction`; the correction notice carries GAM-06's path line and "Nothing was sent to the Ministry of Health"; a [02 §7.5] C-4 exclusion stays silent |
| E-3 | A reversal after delivery | `consolidated → in_progress`; correction `history_corrected` (BR-20) |
| E-4 | Consent withdrawn after delivery | Correction `nominee_request`; the state stays `consolidated` until closing (`not_in_order` with `nomination_declined`); an order still naming the donor is recorded `awarded`, and nothing becomes public without the DPR-08 toggle and the honour-list option |
| E-5 | Name or date of birth wrong on D1 | "My details are wrong" opens the ACC-06 correction route and holds `identity_check` until DPR-01 is corrected at a desk or by support; the consent stands, the columns being unchanged |
| E-6 | A declared-free record was in fact paid | "Some of these were paid": GAM-01 route, GMA-08 corrects the basis (GMA-08 BR-13), GAM-06 recomputes; a drop follows E-2 |
| E-7 | Foreign donor without a PINFL; surname changed at marriage | Keyed on the document (ACC-03 BR-6), exported as `non_citizen`; previous surnames used in BR-9 and BR-10 ([03 §8]) |
| E-8 | No Telegram; dormant or foreign-marked number | SMS in GSM-7 Latin; nothing to an unverified number ([00 §5.1] MS-5); inbox copy; desk route |
| E-9 | Bedonor unavailable on the final export date or a notice day (OPS-05) | BR-1 moves the date; notices go on return and late ones are listed for `compliance_officer`s |
| E-10 | The Ministry asks for a column outside the field set, such as the PINFL | Refused for the cycle; BR-15 route for the next (Q-1) |
| E-11 | The Ministry asks for donation dates or medical details | Not through GMA-04: the centre answers from its own records (Ministry of Health Regulation 2556 (registered 15.01.2014, amended 2016 and 2022) Art. 17), or PRA-04 handles it as a disclosure |
| E-12 | Several orders, or one after the award day; a name spelt differently | Each order recorded and the cycle closed after the last; LOC-02 suggestion, maker's note and confirmer's check |
| E-13 | An award confirmed for the wrong row | No exit from `awarded`: the `platform_admin` hides the public label as GAM-06 E-4 does, records the error and tasks GAM-06's owner (Q-11) |
| E-14 | The order names someone Bedonor never exported | No action; the person may record the title through GAM-06 |
| E-15 | The only eligible approver, confirmer or reviewer is the nominee, a relative or the maker | Barred (ACC-07 BR-19, BR-20); "No second approver available" and a `super_admin` Task |
| E-16 | Nominations switched off for a region mid-cycle (CFG-06) | RPT-03 stops submissions; open files continue ([02 §1.6] R-7) |
| E-17 | Honour-list option withdrawn after a list was published | PUB-09 and CTR-04 drop the entry at the next render (PUB-09 BR-16) |
| E-18 | A ban overturned or a death report reversed (USR-09) after a return or correction | Nothing ended returns ([02 §15.1] CS-4); the lead may nominate again |
| E-19 | A desk form signed before the deadline, recorded after it | Does not count (BR-5); the donor may ask the lead to nominate again this cycle |
| E-20 | A nominee who is platform staff | Cannot open their own file; answers D1 as a donor (BR-29) |
| E-21 | A file submitted after a cut-off waits for the next cycle | Kept; the row is computed at preparation from current data; a `reaccept` key version activated meanwhile leaves the consent covering its own columns (PRA-01 BR-19) |

Duplicates, earlier awards, transfers in flight and account conditions are handled by BR-9, BR-10, BR-18 and BR-25.

**Desk, offline and low-literacy.** The desk route needs only an identity document and the printed key with the donor's row; the signed form stays in the centre's records and its reference is recorded through PRV-01, counting from recording (E-19). Staff read the form aloud on request; family members may accompany the donor ([03 U15]) but never sign. Messages carry only "nomination", "your answer" and dates, so a shared phone reveals nothing medical, and D1 sits behind sign-in and the PIN (ACC-05). D1 loads the row and summary first and the full text on tap.

## 9. Notifications and integrations

| Message | Trigger | Recipient | Class | T or B | Channels | Notes |
|---|---|---|---|---|---|---|
| Consent request; reminder | `→ faxriy_progress.nominated`; BR-4 | Donor; a dependant's `family_proxy` | `personal` | T | Bot (button → mini app), SMS link, inbox | Centre and deadline; reminder only if unanswered |
| Answer recorded | Agree, decline, withdrawal | Donor | `personal` | T | As above | A withdrawal says whether the Ministry will be told |
| Nothing was sent | BR-7, BR-13 | Donor | `personal` | T | As above | Code's public text; none after a death |
| Transfer notice | BR-18, BR-20 | Donor | `personal` | T | As above | ZRU-547 Art. 31 term; also in suspension and ban |
| Not in the order | BR-22 | Donor | `personal` | T | As above | Neutral; none after a death |
| Title recorded; ceremony invitation | BR-21 | Donor | `personal` | T | GAM-06 and RPT-03 templates | Sent by their owners |
| Tasks; undelivered-notice list | BR-3, BR-9 to BR-12, BR-14, BR-17, BR-19, BR-20, BR-22 | Named staff roles | — | Task | Admin Portal; staff bot "You have a new task" | No names outside the portal |

MS-1 to MS-8 of [00 §5.1] apply, with the official-handle footer on every bot message; BR-25 cascades override every message.

**Integrations.** The metadata table lists the features GMA-04 calls and is called by. It commits `faxriy_progress` transitions through GAM-06, exchanges records, outcomes, questions, leads and ceremony entries with RPT-03, records consents through PRV-01, logs transfers for PRA-02 and sends through NTF-01 and NTF-03; no electronic exchange with the Ministry exists at V1. PRV-01 has no PRD yet: GMA-04 assumes it records per-key consents with the PRA-01 BR-22 evidence fields, transcribed desk forms and withdrawals, and tells GMA-04 of each (Q-10).

## 10. Permissions and privacy

| Action | `platform_admin` | `compliance_officer` | `platform_moderator` | `centre_admin` of the lead | `donor` |
|---|---|---|---|---|---|
| Files, flags, returns, leads, check requests | Full | Read | History checks in GMA-08 | Status and staff text on the RPT-03 worksheet; answers questions | Own D1, D2 |
| Exports and corrections | Prepare, download, record delivery | Approve or return | — | — | Own delivered row |
| Orders, cycle close, award day | Record; confirm another's record | Confirm | — | Outcome on the worksheet | Own outcome |
| Field set; cycle settings; past-orders register | Propose; edit with a second approver; full | Approve; approve; read | — | — | — |

**Legal basis** ([00 §5.4] LC-8; operators per the `OD-14` default):

| Data flow | Data | Legal basis | Operator |
|---|---|---|---|
| Files and national review | Personal, ordinary: names, date of birth, region, counters, identity basis | Ordinary-data consent covering recognition (PRV-01; ZRU-547 Art. 21), as RPT-03 section 10 | Platform operator |
| Export to the Ministry | Section 7 C | The nomination consent, for the purpose of Resolution 202 item 2; transfer notice (ZRU-547 Art. 31) | Platform operator transfers; the Ministry of Health receives as an operator in its own right (unverified, Q-7) |
| Corrections, including a death | Name, row reference, neutral code | Same purpose and the duty to keep transferred data accurate (ZRU-547 Art. 31); reporting a death (unverified, Q-3) | As above |
| Consent and honour-list records | Personal | Evidence of consent; separate opt-in (ZRU-547 Art. 21) | Platform operator |
| Past-orders register | Names published in Ministry orders | Publicly available sources (ZRU-547 Art. 18, research reading; research: uzbekistan-context §2.13) (unverified, Q-7) | Platform operator |

No GMA-04 screen, export, print or message holds health data, deferrals, results or reactions (Health Law 265-I Art. 45; PRV-02). **Retention**, until PRV-04 sets schedules: files, consent references and order records live with `faxriy_progress` for the life of the account; delivered export copies and transfer-log entries are kept as transfer evidence (proposed: to the end of the fifth year after the cycle closes, Q-7), readable after closing only by `compliance_officer`s; executed deletion removes the file (ACC-06) while the transfer log keeps a pseudonymised entry; a legal hold stops deletion. **Audit** (PRV-03; [02 §1.6] R-2): every file view, triage, check, flag resolution, question, return, lead change, export action, correction, notice outcome, order record, confirmation and edit, setting change and register entry.

## 11. Localization and regional notes

- Staff screens in uz-Latn, uz-Cyrl, ru and en; donor texts in the donor's language and script ([03 §8]); legal texts from PRA-01, never auto-transliterated (PRA-01 BR-15); Karakalpak and donor English from LOC-04. The title renders as "O'zbekiston Respublikasi faxriy donori" and "Почётный донор Республики Узбекистан" through the CFG-04 legal glossary.
- Rows give Familiya Ism Otasining ismi in uz-Latn and uz-Cyrl; Russian spellings are left to the Ministry ([03 U10]); messages use the given name ([00 §5.6] WR-9). Matching tolerates scripts, apostrophe variants, vowel shifts and previous surnames ([03 U9]).
- Regions in the [03 §3] names and order; dates DD.MM.YYYY and times in Asia/Tashkent ([01 §1.4] R-DATE-01); platform working days and holidays from CFG-03 ([03 §10]); 14 June is World Blood Donor Day [00 §2.9 World Blood Donor Day]; the only phone in an export is a centre's public number ([00 §5.6] WR-6). The title is national, without regional variants; cover and correction codes need uz-Latn and ru texts.

## 12. Analytics and success metrics

Events, without names: `nomination_file_created`, `nomination_triaged` (working days), `nomination_consent_answered` (answer, channel, days), `nomination_flag_resolved` (type, outcome), `nomination_history_check` (records, outcome), `nomination_returned` (code), `nomination_export_approved` (working days), `nomination_export_delivered` (rows), `nomination_transfer_notice` (hours from delivery, delivered), `nomination_correction_sent` (code), `nomination_order_recorded` (rows named), `nomination_cycle_closed` (rows not named).

| KPI | Target |
|---|---|
| Delivered rows with consent and approval; notices within the ZRU-547 Art. 31 term (G1) | 100%; 100% |
| Duplicate or earlier-awarded persons in delivered exports; rows withdrawn for history defects (G2) | 0; at most 2% |
| Files triaged within the SLA; files decided by the final export date (G3) | At least 90%; 100% |
| Consent answers among requests; delivered rows named in an order (proposed) | At least 85%; at least 90% |

## 13. Acceptance criteria

Dates assume `faxriy_progress.nomination_cutoff` 01.04.2027 and the section 6 defaults, in Asia/Tashkent.

1. **AC-1 (BR-1, BR-2)** Given a submission at 23:40 on 01.04.2027, then a cycle-2027 file opens in the same commit as `application_ready → nominated`, final export date 06.05.2027; one at 00:10 on 02.04.2027 joins cycle 2028; if the file cannot be created, RPT-03 shows "Not saved" and the state stays `application_ready`.
2. **AC-2 (BR-3)** Given a file created on Thursday 01.04.2027 and untriaged at 23:59 on Thursday 15.04.2027, then it turns red and every `platform_admin` gets a Task; no flag, hold or state changes.
3. **AC-3 (BR-4, BR-27)** Given that submission, the request goes at `quiet_hours.end_time` on 02.04.2027 and one reminder on 16.04.2027 if unanswered; at 23:59 on 02.05.2027 without an answer `nominated → application_ready` commits with `nomination_declined` and `consent_not_answered`; an answer at 00:01 on 03.05.2027 is refused with the current status.
4. **AC-4 (BR-5, E-19)** "I agree" requires step-up and PRV-01 stores key, version, locale, channel, method and time; a bot button, an SMS reply, a `support_agent` and a `family_proxy` cannot agree; a desk form counts from its transcription and not at all when transcribed after the deadline.
5. **AC-5 (BR-6)** Given two "basis as declared" records on the counter at threshold, D1 lists them and "I agree" stays disabled until the declaration is ticked; "Some of these were paid" holds `history_check`; agreeing without the unticked honour-list option succeeds.
6. **AC-6 (BR-7)** "I do not agree" asks no step-up, commits `nominated → application_ready` with `nomination_declined` and `consent_declined`, sends one notice and shows "Declined or did not answer" to the lead.
7. **AC-7 (BR-8)** Given `identity_level.level_1` without `desk_checked`, the file holds `identity_check` until any connected centre sets `desk_checked`; a record in an open GMA-08 pair review gives `records_under_review`; a file passing all six checks is "Ready".
8. **AC-8 (BR-9)** Two files on different accounts with one date of birth and the Latin and Cyrillic forms of one name are both flagged and unexportable until "Different persons" with a note of at least 20 characters or a USR-02 decision; donors and centres never see the flag.
9. **AC-9 (BR-10)** A past-orders match at `script_variant` holds `earlier_award_check`; the lead's "Not awarded" clears it; "Holds the title" returns the file with `title_already_held`; "I already hold this title" in `consolidated` leads to a `title_already_held` correction.
10. **AC-10 (BR-11)** Given a component counter that would fall below threshold without three platform-queue records committed without a second approval, a history check is required and offered only to `platform_moderator`s who neither verified nor approved them; "Corrected" makes GAM-06 recompute; GMA-04 offers no ledger edit.
11. **AC-11 (BR-12, BR-13)** A question keeps `nominated` and the consent; a lead's withdrawal request before delivery returns the file with `withdrawn_at_centre_request` and cannot be refused; a return commits `nominated → application_ready` without `nomination_declined` and reopens the worksheet; at 23:59 on 06.05.2027 every 2027 file in no approved or delivered export returns with `review_not_completed_in_cycle`.
12. **AC-12 (BR-14)** Assigning a lead whose only authorised signatory is the donor is refused; an eligible centre with a reason of at least 20 characters and step-up becomes the lead and its `centre_admin`s get the Task.
13. **AC-13 (BR-15, E-10, E-11, E-21)** A row holds exactly the section 7 C columns, never a PINFL, document number, phone, street address, blood group, donation date or paid count, and no screen adds one; a field-set version adding a column is refused unless tied to a `reaccept` key version; a cycle-2028 file agreed in April 2027 leaves in 2028 with the columns of the version agreed.
14. **AC-14 (BR-16, BR-17, E-15)** "Prepare" is unavailable for cycle 2027 before 02.04.2027; the preparer, a listed person and an officer with a declared conflict cannot approve; approval needs step-up; an export submitted on Tuesday 13.04.2027 and pending at 23:59 on Friday 16.04.2027 tasks every `compliance_officer`; with nobody eligible, "No second approver available" and a `super_admin` Task appear.
15. **AC-15 (BR-18)** Download before approval is refused; an approved export unrecorded at 23:59 on 07.05.2027 is voided and its files return; each download is watermarked, audited and re-checked, and a failing row voids the export; a delivery date two days back is refused; recording commits `nominated → consolidated` for every row at once with one transfer-log entry each and RPT-03's "Awaiting order" entries; after a withdrawal following the download, "the letter had left" records every row and drafts a `nominee_request` correction, while "not sent" voids the export and commits BR-7.
16. **AC-16 (BR-19)** Given delivery recorded on Monday 12.04.2027 at 18:00, each transfer notice goes inside the BR-27 window and by 15.04.2027, also to `account.suspended`, but not during a "Reported" death report; one undelivered on every channel is listed for the `compliance_officer`s.
17. **AC-17 (BR-20, E-3, E-4)** A withdrawal on Tuesday 20.07.2027 for a `consolidated` row drafts a `nominee_request` correction due at 23:59 on Friday 23.07.2027, sends a transfer notice and leaves the state; a reversal makes GAM-06 commit `consolidated → in_progress` and drafts `history_corrected`, whose notice carries only the code's public text.
18. **AC-18 (BR-21, E-12 to E-14)** The maker cannot confirm their own order record; another `platform_admin` or a `compliance_officer` confirms with step-up, committing `consolidated → awarded` for the ticked rows with source `ministerial_order`, order number and date; a name matching no row changes nothing; no action moves a row out of `awarded`, and "Hide public label" is the only remedy for a wrong row.
19. **AC-19 (BR-22)** Closing cycle 2027 moves each unnamed `consolidated` row to `application_ready` with `not_in_order` and one neutral notice, adding `nomination_declined` where the donor withdrew; with no order by 23:59 on 14.07.2027, every `platform_admin` gets a Task on Monday 19.07.2027 and each Monday after, and no row moves.
20. **AC-20 (BR-23, BR-24, E-17)** "By the Ministry" marks the order's rows "Presented elsewhere" in RPT-03 and stops RPT-03 messages for them; a certificate awardee turning on the DPR-08 title toggle sees D3 once, and after "No" appears on no Faxriy list.
21. **AC-21 (BR-25, E-18)** A suspension pauses an undelivered file and moves its deadline, and a file still paused at the final export date returns `review_not_completed_in_cycle`; a ban returns an undelivered file and drafts a `platform_review` correction for a delivered one; a verified death returns an undelivered file with `account_cascade` silently, drafts `nominee_deceased` for a delivered one and records a later naming `awarded` without a message; two merged delivered rows draft `duplicate_entry`; an overturned ban reopens nothing.
22. **AC-22 (BR-26, E-16)** A threshold raised after submission without a transitional rule keeps the submission version and shows "Rules changed on DATE"; a transitional rule dropping a delivered row drafts `rule_changed`; a region switched off mid-cycle leaves its files running.
23. **AC-23 (BR-27 to BR-29, E-8, E-20)** Before `awarded` no GMA-04 text says the donor holds or will receive the title or shows an amount or badge image; SMS is GSM-7 Latin with a link and no counts, used when no chat is linked and never for a dormant or foreign-marked number (E-8); a dependant's request goes to the `family_proxy`; staff bot notices name nobody; a `regional_coordinator`, `platform_analyst` or `centre_registrar` cannot open S1; a nominee who is a `platform_admin` cannot open their own file; every S2 view is audited.
24. **AC-24 (E-1, E-2, E-5, E-7, E-9)** Two simultaneous returns give one return and "This is no longer possible"; a reversal before delivery closes the file `ended_by_correction`, silently for a C-4 exclusion; "My details are wrong" holds `identity_check` without a new consent; a foreign donor exports as `non_citizen`; with Bedonor down on 05.05.2027 and 06.05.2027 and back on 07.05.2027, the final export date becomes 08.05.2027.

## 14. Open questions

| Row | Behaviour that depends on it | Default assumed | Owner | How the PRD stays changeable |
|---|---|---|---|---|
| OI-15 [02 §17] | BR-1, BR-4 | 1 April; section 16.10 | Ministry of Health through GMA-04 | `faxriy_progress.*` parameters (S7) |
| OI-14 [02 §17] | Proposed parameters | Section 16.10; tier names as section 12.2 | GAM-02 to GAM-07, GMA-01 to GMA-04, RPT-03 | Section 6 table |
| OI-25 [02 §17] | BR-25 | As section 15.2 | USR-04 and SAF-04, ACC-06, GRW-02, USR-02 | BR-25 table |
| CNF-54 | BR-11; section 7 C | Separate counters; cell apheresis counts as components; verified free donations abroad count; under-collected do not | Ministry of Health | CNF-54 count on each row; GAM-06 recomputes |
| `OD-03` | BR-15 | In the ledger, excluded from leaderboards and Faxriy counts, shown with a 'paid' chip | Ministry / RBTC / product | Paid counts never exported |
| `OD-09` | BR-5 method | Tiered consent: ordinary data before the first visit, written or e-signed health-data consent at the desk or via OneID | Legal / State Personalization Center | Methods set on the PRA-01 key |
| `OD-14` | Section 10 | Platform operates accounts, requests, pledges, recognition; centres operate medical records, deferrals, results; Telegram, SMS gateways, maps and OneID/MyID are processors | Legal | Section 10 table |

1. **Q-1 Field set.** Does the Ministry need the PINFL, passport data or workplace? Recommended: section 7 C until asked in writing, then a `reaccept` key version. Owner: Ministry of Health with legal.
2. **Q-2 Recipient and nominator.** Which unit receives the list, whether a station head counts as a unit head under Resolution 202 item 2 and whether a territorial health administration countersigns are (unverified; RPT-03 Q-1, GAM-06 Q-8). Recommended: one central unit per cycle named in S7, an official letter from the operator, each row naming its nominating centre and signatory. Owner: Ministry of Health with the RBTC.
3. **Q-3 Death.** Posthumous award, and whether the operator may report a death. Recommended: correction `nominee_deceased`; a later naming recorded silently. Owner: Ministry of Health with legal.
4. **Q-4 Withdrawal after delivery.** Recommended: [02 §12.4] lets `consolidated → application_ready` also set `nomination_declined`. Owner: owner of 02-lifecycles.
5. **Q-5 Timing** (OI-15). Recommended: cut-off 1 April, final export 35 days later, order wait 30 days after the award day. Owner: Ministry of Health.
6. **Q-6 Keys and term.** Recommended: PRA-01 keys `consent.honorary_nomination` and `consent.optin.faxriy_honour_list`, and "honour-list opt-in" in [00 §2.12], distinct from the patient's publication consent. Owners: PRA-01; owner of 00-glossary-and-roles.
7. **Q-7 Legal basis and retention.** Whether a row is ordinary data, the grounds for corrections, death reports and the register, the Ministry's operator status, and export retention. Recommended: section 10. Owner: legal with PRV-04.
8. **Q-8 Codes.** Recommended: the section 7 E families. Owner: CFG-07 with RPT-03.
9. **Q-9 Attribute statuses.** Recommended: files, exports, order records and cycles stay attribute statuses, as RPT-03 Q-8. Owner: lead product manager with the owner of 02-lifecycles.
10. **Q-10 Proposals to other owners.** PRV-01: nomination consents, the honour-list option, transcribed desk forms counted from recording, withdrawal events for GMA-04. DNR-01: a "Nomination consent pending" banner. ACC-06: the Ministry line in the last deletion confirmation. USR-02: the survivor keeps the furthest `faxriy_progress` state of merged accounts, since `nominated` and later are not derived ([02 §12.4] invariant 2). GMA-08: history-check requests in its queue.
11. **Q-11 Award recorded for the wrong row.** `awarded` has no exit (GAM-06 Q-2). Recommended: a correction transition with a CFG-07 `record_change` code and two approvers. Owner: owner of 02-lifecycles with GAM-06.
12. **Q-12 Declared basis.** Does the Ministry accept pre-platform donations whose free basis rests on the donor's declaration? Recommended: count them with the BR-6 declaration and disclose the count per row. Owner: Ministry of Health.
