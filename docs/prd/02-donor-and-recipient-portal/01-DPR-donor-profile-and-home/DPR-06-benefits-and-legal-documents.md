# DPR-06 — Benefits and legal documents

| Field | Value |
|---|---|
| Feature ID | DPR-06 |
| Portal | Donor and Recipient Portal (DON) |
| Area | Donor Profile and Home (DPR) |
| Priority | V1 |
| Status | Draft |
| Depends on | DNR-06, CFG-03 |
| Related | SHD-05, DPR-01, DPR-04, DPR-05, DPR-09, GAM-06, GAM-07, LCY-01, LCY-02, PUB-02, PUB-10, ONB-05, CNT-01, CFG-06, CFG-07, USR-07, USR-09 |

## 1. Summary

DPR-06 turns the statutory donor guarantees [00 §2.3 Statutory donor guarantees] into something a donor can use. For each visit it shows the days on which Law 402-II "On donation of blood and its components" (2002, last amended 30.12.2025) Art. 20 and Labor Code ZRU-798 Art. 283 release the donor from work, study or service, the extra paid rest day, the work restrictions and the meal entitlement, and it delivers what centres issue through DNR-06: the employer certificate and the deferred-attendance document of Ministry of Health Regulation 2556 (registered 15.01.2014, amended 2016 and 2022) Art. 42. Donors also request the Donor guvohnomasi (Regulation 2556 Art. 40), the regular-donor proof and certificate copies [00 §2.3]. It serves students [00 P1] and regular donors [00 P2] who today queue at the station for paper. DonorSearch accepts certificates or Gosuslugi screenshots as proof and Kızılay offers one-tap blood-group certificates; Bedonor delivers the centre-issued, code-verifiable document itself and never handles money ([01 §13] R-BEN-01).

## 2. Goals and non-goals

**Goals**
- G1: at enabled centres, at least 98% of `attendance.completed` and `attendance.under_collected` visits of donors at identity level 1 or 2 show the employer certificate within one hour of the outcome (or of sync).
- G2: queued requests reach `ready` or `completed` in a median of 3 working days; at most 5% exceed `donor_documents.request_sla_working_days`.
- G3: zero typed amounts; every amount comes from CFG-03 ([01 §13] R-BEN-02).
- G4: at most 2 support contacts about donor documents per 1,000 donations.

**Non-goals:** issuing, signing, revoking and templating documents and the staff queue (DNR-06); verification (PUB-10); donation confirmations (DPR-04); blood-group certificates (DPR-05); replacement-donation certificates (MOD-02); regular-donor status (GAM-07); Faxriy progress (GAM-06); constants and calendar (CFG-03); the public article (PUB-02, written in CNT-01); meal settings (ONB-05); complaints (USR-07); bereaved families (USR-09); money and legal advice.

## 3. Users and roles

| Role | In DPR-06 | Matrix |
|---|---|---|
| `donor` [00 P1, P2] | Reads rights and visit panels; at identity level 1 or 2 opens, shares and requests own documents (BR-3) | [00 §4.6 M08] own |
| `family_proxy` (V1, DPR-09) | The same on a dependant's profile (BR-21) | M08 through `donor` |
| `centre_registrar` [00 P6], `centre_physician` | Issue and hand over documents and work requests in DNR-06 | [00 §4.6 M26] full |
| `centre_admin` [00 P8] | Signs the Donor guvohnomasi as authorised signatory ([00 §4.4]); receives SLA alerts | M26 full |
| `platform_admin` [00 P9] | Sets the `donor_documents.*` parameters in CFG-03 and the rollout in CFG-06; never sees documents | M08 none; [00 §4.6 M50] full |
| `support_agent` [00 P10] | Explains and routes; never sees documents | M08 none |
| `guest` | Public article (PUB-02) and code checks (PUB-10) only | none |

## 4. User stories

1. As a student donor [00 P1], I want my examination and donation days documented so that my classes are excused.
2. As a regular donor [00 P2], I want the school's certificate after each donation without asking the station.
3. As a donor who gave blood on a Sunday, I want to know that I may take another rest day.
4. As a donor turned away at screening, I want my attendance document without anyone learning the outcome.
5. As a repeat or regular donor, I want to request my Donor guvohnomasi or a proof for a hospital and know where to collect it.

## 5. How it works

### 5.1 Entry points
Profile menu "Rights and documents" (Huquqlar va hujjatlar / Права и документы) (S1); "Documents and rights" on each visit in DPR-04, on LCY-01's after-donation screen (Q-6) and on LCY-02's deferral screen (S2); "Get a proof" in GAM-07; "Your rights" in GAM-06 once `faxriy_progress.awarded`; bot deep links (BOT-02) into the mini app (BOT-04); the desk (DNR-06).

### 5.2 Main flow
1. Staff record `attendance.completed` (DNR-04); DNR-06 issues the employer certificate on paper, electronically or both, as the centre has set it.
2. DPR-06 attaches it to the visit's S2 and builds the panel (BR-6 to BR-11); a late electronic issue sends the documents notice (BR-18).
3. The donor picks a language and downloads, prints, sends the file to their own Telegram chat or copies the code (BR-5).
4. The employer, school or unit checks the code on PUB-10.

### 5.3 Alternative flows
- **A1 No donation:** the deferred-attendance document, examination day only (BR-2, BR-4).
- **A2 Paper-only centre:** the panel plus "Documents for this visit are given on paper at the desk" (BR-24).
- **A3 Requests, corrections, proxies, offline sessions:** S3 (BR-12 to BR-14); "No longer valid" or "Replaced" (BR-19); separate lists (BR-21); documents after sync ([02 R-8]).

### 5.4 States and transitions
DPR-06 adds no [02] state ([00 §5.5] RF-3). It reads attendance outcomes [02 §7.1], `donation.reversed` [02 §7.2], identity levels [02 §8.4], centre [02 §9.1] and account [02 §10.1] states, `regular_donor_status` [02 §12.3] and `faxriy_progress.awarded` [02 §12.4]; document validity (valid, revoked, ended) is the PUB-10 status DNR-06 sets. Requests carry the values below as attributes, as LCY-01 does for its records; Q-1 proposes them to `02-lifecycles` as the machine `document_request`, with the [02 §1.2] meanings.

| State | Meaning | Allowed transitions | Who/what triggers | Side effects |
|---|---|---|---|---|
| `pending_centre` | Waiting for the issuing centre | → `ready`, `completed`, `rejected`, `cancelled` | Donor, proxy, or registrar at the desk ([00 §4.7 SG-9]) | Task to the centre's registrars [personal, T]; SLA (BR-16) |
| `ready` | Paper waiting at the chosen site | → `completed`, `expired`, `cancelled` | `centre_registrar`, `centre_admin` | Notify donor [personal, T]; one reminder |
| `completed` | Delivered electronically or handed over | None | DNR-06; registrar | Document in S1 |
| `rejected` | Declined with a reason (BR-17) | None | `centre_registrar`, `centre_admin` | Notify donor [personal, T] |
| `cancelled` | Withdrawn, or ended by `system` (BR-15, BR-22, BR-23) | None | Donor, `system` | Notify unless self-withdrawn [personal, T] |
| `expired` | Not collected within `donor_documents.collection_hold_days` | None | `system` | Notify donor [personal, T] |

### 5.5 Screens and key UI elements
- **S1 Rights and documents:** documents by visit with a chip ("Valid", "No longer valid", "Replaced", "Ended"); DPR-04 and DPR-05 documents as links; requests with state, expected date, site and "Withdraw"; "Get a document" with eligibility hints; "Your rights"; the Faxriy card (BR-26). Variants: locked, paused, restricted, empty ("Documents appear here after a visit to a connected centre"), error ("We could not load your documents. They are safe." with "Try again").
- **S2 Visit:** date, site, "Donation" or "Visit" (never the outcome), panel, documents, "Request a certificate", "Problem with this visit?" (USR-07).
- **S3 Request:** type, centre, site, addressee, delivery, the name as it will print. **S4 Your rights:** the PUB-02 article for today. **Viewer:** language, "Download PDF", "Print", "Send to my Telegram", "Copy verification code".

**Channel matrix (V1)** ([00 §5.2])

| Step | Web | Telegram bot | Telegram mini app | SMS | Desk |
|---|---|---|---|---|---|
| Entry and identification | Complete (ACC-01, ACC-02) | Handoff → mini app (BOT-02) | Complete (BOT-04) | Notify (requests only) | Assisted (identity document or QR card, DNR-01) |
| Rights and visit panel | Complete | Handoff → mini app | Complete | None | Assisted (the paper states the dates) |
| Employer certificate | Complete | Notify; Partial: file through "Send to my Telegram" | Complete | None | Assisted (printed, DNR-06) |
| Deferred-attendance document | Complete after step-up | None (BR-4) | Complete after step-up | None | Assisted (paper) |
| Request a document | Complete | Handoff → mini app | Complete | None | Assisted (registrar, SG-9) |
| Follow and collect | Complete | Notify | Complete | Notify | Assisted (against the identity document) |
| Recovery: revoked, rejected, expired | Complete ([02 R-4]) | Notify | Complete | Notify (requests only) | Assisted |

## 6. Business rules

**Documents**
- **BR-1 Scope.** S1 lists the person's DNR-06 documents: employer certificates, deferred-attendance documents, Donor guvohnomasi and regular-donor proofs; DPR-04 and DPR-05 documents appear as links. DPR-06 never creates, edits or signs a document.
- **BR-2 Visit to document** (assumed until DNR-06 confirms; Q-3, Q-4). `attendance.completed` and `attendance.under_collected`: employer certificate, free or paid. `attendance.deferred_at_screening`, `attendance.aborted`, `attendance.samples_only`: deferred-attendance document. `attendance.left_without_donating`: only if the desk issues one. Autologous, self-reported (GAM-01) and legacy (DNR-07) donations: none; S2 names who provides them.
- **BR-3 Identity gate.** Documents and requests need `identity_level.level_1` or `identity_level.level_2` ([00 §6.2] PR-1; [02 §17] OI-18). `identity_level.level_0` sees panels but no documents or requests, only "Add your PINFL and document" (ACC-03); `identity_level.under_review` pauses them ("We are checking your identity; your documents are safe"), and paper is handed over only against the identity document ([02 §8.4.2] invariant 6).
- **BR-4 Health-implying document.** The deferred-attendance document is health data [00 §2.12 Health data] (Health Law 265-I Art. 45): titled "Attendance document" (vaqt sarflangani haqida hujjat / справка о явке), opened after step-up [00 §2.13 Step-up confirmation], never named in a notice, sent to Telegram or shown with a reason.
- **BR-5 Files.** DNR-06 renders uz-Latn, uz-Cyrl and ru, defaulting to the interface language (uz-Latn for Karakalpak and English, LOC-04). Electronically signed documents download as issued; paper-only ones show the code and "Original handed over at the desk on DATE", without a file (Q-2). Use is unlimited and free (Law 402-II Art. 9); "Send to my Telegram" reaches only the `telegram_link.linked` chat; no public file link exists; the viewer adds "Need stamped paper? Ask at the issuing centre's desk".

**Visit panel**
- **BR-6 Release days.** Document dates, else attendance dates (DNR-04), in Asia/Tashkent ([01 §1.4] R-DATE-01): one line when examination and donation share a date, else two (`benefit.paid_release_exam_day`, `benefit.paid_release_donation_day` [01 §13]).
- **BR-7 Rest day.** Donations only: "One paid rest day after DATE, or at your wish added to annual leave or taken by USE-BY" (`benefit.extra_rest_days_per_donation`); USE-BY is the day before the date `benefit.extra_rest_day_use_within_months` months later ([01 §1.4] R-DATE-03).
- **BR-8 Day off.** A Sunday or an official non-working day of the CFG-03 calendar, national or of the profile region, leads with "DATE was a day off: you may take another rest day when you choose" (Labor Code Art. 283); other dates, Saturdays and estimated holidays ([03 U12]) get "If DATE fell in your leave or on your day off, you may take another rest day". No employer decision is ever stated.
- **BR-9 Work restrictions.** Donations only, as CNF-58 settles: no heavy or harmful work for `eligibility.heavy_work.min_rest_hours` hours (Regulation 2556 Art. 49); no especially harmful or heavy work, evening shifts or overtime on the donation day and the next (`benefit.no_hazardous_work_days`; Presidential Resolution PP-348 (09.08.2022) Appendix 1 item 7.6); work on the donation day only by agreement, never harmful, earning another rest day (Labor Code Art. 283).
- **BR-10 Meal.** Free donations only [00 §2.3 Meal allowance]: "A free meal or money for it: AMOUNT", from `meal_allowance_uzs` on the donation date (CFG-03 BR-10, BR-14; `benefit.meal_allowance_percent_of_mrot`, `constant.mrot_uzs`; PP-348 item 4(г); [03 U2]), worded per the centre's ONB-05 setting (CNF-57), with DNR-06's meal-compensation record when present. No amount without an MROT version; paid donations show the paid chip instead.
- **BR-11 Audience.** The release line names work, study and service (Law 402-II Art. 20 as amended by ZRU-957); rest-day and work lines begin "If you work" until Q-5.

**Requests**
- **BR-12 Certificates.** At enabled centres (BR-24), a visit with an employer certificate allows copies for other addressees, up to `donor_documents.addressee_copies_max_count`; a BR-2 visit still without one after `donor_documents.missing_certificate_hours` allows the missing original. Addressees: employer or educational institution (named, up to `donor_profile.work_name_max_length`), military or law-enforcement service (unnamed) or "for presentation where required", pre-filled from DPR-01 BR-28.
- **BR-13 Donor guvohnomasi.** Offered after two `donation.verified` records recorded or imported by connected centres (CNF-60 default). The issuing centre (`centre.active`, DNR-06 enabled) must have recorded one, default the latest's; the document lists only its records under its authorised signatory ([00 §4.6] note M26). Paper waits at a chosen site, default the latest donation's; an electronic copy follows where DNR-06 issues one.
- **BR-14 Regular-donor proof.** Offered only in `regular_donor_status.regular` or `regular_donor_status.expiring` (GAM-07 BR-20), from a centre that recorded a counted donation (default: the latest); `completed` at once where DNR-06 issues proofs automatically. It shows the end date and the categories of `recognition.regular_donor.relatives` [01 §12.1] (PP-348 item 4(в)); no relative's name, diagnosis or hospital is asked.
- **BR-15 Basis ended.** A request becomes `cancelled` ("basis ended") when reversals leave a guvohnoma request short of BR-13, a proof request meets `regular_donor_status.lapsed`, or a certificate request's visit loses its donation.
- **BR-16 Limits and timers.** One open request per type (per visit for certificates); at most `donor_documents.requests_per_type_per_year_max_count` per type in 365 days, then "Ask at the desk". Due within `donor_documents.request_sla_working_days` centre working days (ONB-05, CFG-03 calendar, [02 R-5]); at breach DNR-06 alerts the `centre_admin` and S1 shows "Delayed". `ready` holds `donor_documents.collection_hold_days` with one reminder at half; paper goes only against the identity document (Regulation 2556 Art. 12).
- **BR-17 Reasons and concurrency.** Rejections and system cancellations carry a code of the proposed CFG-07 group `document_request_outcome` (Q-7); internal-only codes and staff comments never reach donors ([02 R-3]). Actions are checked at commit; a late one gets "This is no longer possible" with the current state ([02 R-4]).

**Notices**
- **BR-18 Documents notice.** At most one per `attendance.completed` or `attendance.under_collected`, sent when its first electronic document is issued, unless LCY-01's thank-you for that visit is still to go out and carries the documents link (Q-6): "A document from your visit on DATE is ready".
- **BR-19 Revocation notice.** One per triggering event when DNR-06 revokes or replaces a held document: "A document from your visit on DATE has been corrected" or "is no longer valid; your centre can explain"; S1 shows date and neutral reason.
- **BR-20 Delivery.** Telegram first, inbox (NTF-04), official-handle footer; SMS fallback only for request notices, in GSM-7 Latin with date and link only; never to `phone_verification.dormant` or `phone_verification.marked_foreign` numbers ([00 §5.1] MS-4, MS-5, MS-7). All transactional, outside the contact budget (SHD-08).

**Accounts, centres and content**
- **BR-21 Proxy (V1).** A `family_proxy` acts on a dependant's documents under BR-1 to BR-17 with its own level and step-up; files name the dependant; the dependant's deferred-attendance document opens only if DPR-09 grants health-class content (default: no).
- **BR-22 Account states** ([02 §10.1], [02 §15.2]). `account.suspended`: viewing, downloads and open requests continue; no new requests. `account.banned`: closed; desk or data access request (ACC-06). `account.pending_deletion`: "Download your documents before DATE"; no new requests. `account.deceased` (V1): no notices; families use USR-09. `account.merged`: documents follow the records.
- **BR-23 Centre states.** Documents stay viewable and verifiable in every centre state ([02 §9.1.2] invariant 5); a `centre.suspended` or `centre.closed` centre takes no requests and its open ones become `cancelled` ("centre unavailable"), offering another qualifying centre.
- **BR-24 Rollout and seed.** CFG-06 enables document parts per region and centre with DNR-06; S4 and panels are national. DPR-06 assumes CFG-03's seed ([01 §13] parameters, [03 §1] constants under CNF-56 and CNF-57, the 2026 and 2027 calendars); with no ONB-05 meal setting the meal line is generic.
- **BR-25 Wording.** Non-emotive ([00 §5.6] WR-10); values only as tokens (CNT-01 BR-4; [00 §5.5] RF-2); "Bedonor explains your rights; it is not legal advice". S4 covers every panel line plus free examination and documents (Law 402-II Art. 9) and harm to health (Law 402-II Art. 17; ELG-04); its tax line (CNF-59; Tax Code Art. 369, unverified) stays hidden until legal confirms.
- **BR-26 Faxriy rights.** Only in `faxriy_progress.awarded`: GAM-06's rights block (GAM-06 BR-10) and "Your state certificate is the proof; Bedonor issues no document for the title".

**Configurable parameters** (proposed for [02 §16] with Q-1; product parameters edited in CFG-03 under its BR-28)

| Parameter | Default | Range | Who can change |
|---|---|---|---|
| `donor_documents.request_sla_working_days` | 5 | 1-20 | `platform_admin`, maker and checker (CFG-03) |
| `donor_documents.collection_hold_days` | 30 | 7-90 | Same |
| `donor_documents.addressee_copies_max_count` | 2 | 0-5 | Same |
| `donor_documents.requests_per_type_per_year_max_count` | 4 | 1-12 | Same |
| `donor_documents.missing_certificate_hours` | 24 | 1-72 | Same |
| `benefit.*`, `eligibility.heavy_work.min_rest_hours`, `constant.mrot_uzs`, `recognition.regular_donor.relatives` | [01 §13], [01 §12.1] | — | `platform_admin` in CFG-03 on a state act ([00 §4.6 M50]) |

## 7. Data

**Document entry** (read from DNR-06 and PUB-10; DPR-06 keeps no copy)

| Field | Type | Required | Validation / allowed values | Notes |
|---|---|---|---|---|
| Kind | Enumeration | Yes | employer_certificate, deferred_attendance, donor_guvohnomasi, regular_donor_proof | deferred_attendance is health data |
| Visit dates; issued at; centre and site | Dates; date-time; reference | Yes | Asia/Tashkent; ONB-02 names | Personal |
| Addressee; languages; signature form | Type and name; lists | Certificate; yes | BR-12; uz-Latn, uz-Cyrl, ru; electronic, paper | BR-5 |
| Verification code; validity | Text; enumeration | Yes | PUB-10 format; valid, revoked, ended | Revocation date, CFG-07 reason, replacement |
| End date; records listed | Date; count and range | Proof; guvohnoma | GAM-07; the centre's records | |

**Request record**

| Field | Type | Required | Validation / allowed values | Notes |
|---|---|---|---|---|
| Type | Enumeration | Yes | employer_certificate, donor_guvohnomasi, regular_donor_proof | |
| Person; proxy; staff creator | References | Yes; V1; desk only | Level 1 or 2 | SG-9 |
| Visit; purpose; addressee | Reference; enumeration; type and name | Certificate | BR-2, BR-12; another_addressee, missing_original | Personal |
| Centre; site; delivery | References; enumeration | Yes | BR-13, BR-14; desk, electronic | |
| State; times; expected date; reason; staff comment | Enumeration; date-times; date; CFG-07 code; up to 500 characters | Yes; reason and comment when rejected or cancelled | Section 5.4; BR-16, BR-17 | Comment staff-only |

The visit panel is computed on display, never stored. Reference data: CFG-03 constants, parameters and calendar; CFG-07 reasons; ONB-05 meal-or-cash setting; DPR-01 names in both scripts, work or study and region; the CNT-01 article.

## 8. Edge cases and error handling

| # | Scenario | Expected behaviour / business handling |
|---|---|---|
| E-1 | Examination and donation on different days; recorded at 23:55 or viewed abroad | Two release lines; Asia/Tashkent dates (BR-6) |
| E-2 | `attendance.under_collected` | Certificate and panel (BR-2, Q-3) |
| E-3 | Completed corrected to aborted | "Replaced" by the attendance document; one notice; certificate request cancelled (BR-15, BR-19) |
| E-4 | Reversal after the employer got the file, or an edited copy | PUB-10 shows the true kind, centre, date and revoked status; the donor is told; no employer is contacted |
| E-5 | Offline mobile session; staff forgot to issue | Documents after sync with the collection date ([02 R-8]); missing-original request (BR-12) |
| E-6 | Desk finds a mismatch; surname changed after issue | `identity_level.under_review` pause (BR-3); old documents keep the old name, new copies print the current one |
| E-7 | Two employers; pensioner | A copy per addressee; "for presentation where required" (BR-12) |
| E-8 | Paid or autologous donation | Paid: certificate, no meal line; autologous: none (BR-2, BR-10; Q-4) |
| E-9 | MROT changed since, or missing | Donation-date amount, S4 today's; none without a version (BR-10) |
| E-10 | Regional or estimated holiday | Conditional line unless the profile region's official day (BR-8) |
| E-11 | Double tap, late withdraw, uncollected paper, status lapse | One open request; "This is no longer possible"; `expired`, then a new request; `cancelled`, basis ended (BR-15 to BR-17) |
| E-12 | Centre suspended or closed | BR-23 |
| E-13 | Shared phone; Telegram not linked | Neutral notices and step-up (BR-4); "Send to my Telegram" hidden, request notices by SMS (BR-20) |
| E-14 | Copies requested for resale | Caps (BR-12, BR-16), a code per copy, SAF-03 limits; patterns to TRS-03 |
| E-15 | Employer refuses an electronic document | Stamped paper at the desk (BR-5, Q-2) |
| E-16 | Foreign donor without a PINFL; loading fails | Level 1 by document number [03 §4], same rules; error state, nothing lost |

**Offline and low-literacy** ([00 §5.2])
- **OL-1 No connection:** downloaded files and the desk paper carry dates and code; S1 needs a connection.
- **OL-2 No smartphone:** paper at the desk is the default; registrars create requests (SG-9); proxies from V1 (DPR-09).
- **OL-3 Shared phone:** sign-in and PIN (ACC-05); notices never name an outcome.
- **OL-4 Low literacy:** one action per notice, short dated lines with icons, desk help; voice from V2 (NTF-07).
- **OL-5 Language and script:** uz-Latn, uz-Cyrl, ru; Karakalpak and donor English from V1 (LOC-04); file language chosen separately; SMS in GSM-7 Latin.
- **OL-6 Data cost:** text lists; files load on tap; low-bandwidth mode from V1 (PUB-06).

## 9. Notifications and integrations

| Message | Trigger | Recipient | Class | T or B | Channels | Notes |
|---|---|---|---|---|---|---|
| Document ready | BR-18 | Donor or proxy | `personal` | T | Bot, inbox | Never names the kind |
| Ready to collect; reminder | → `ready`; half the hold | Donor or proxy | `personal` | T | Bot, SMS fallback, inbox | Site, hours, identity document |
| Request outcome | → `completed` (electronic), `rejected`, `expired`, or `cancelled` by `system` | Donor or proxy | `personal` | T | Bot, inbox; SMS fallback except `completed` | Neutral reason |
| Document corrected or invalid | BR-19 | Donor or proxy | `personal` | T | Bot, inbox | One per event |
| New request; SLA breach | → `pending_centre`; BR-16 | `centre_registrar`; `centre_admin` | `personal` | T | Blood Center Portal Task, staff bot (ONB-06) | No health data |

No DPR-06 message carries `health` content; cascades override all of them ([00 §5.1] MS-6).

**Calls:** DNR-06, PUB-10, SHD-05, CFG-03, GAM-06, GAM-07, DPR-01, ONB-02, ONB-05, CNT-01, ACC-03, ACC-05, NTF-01, NTF-03, NTF-04, BOT-02, BOT-04, CFG-07, PRV-03. **Called by:** DPR-04, LCY-01, LCY-02, GAM-06, GAM-07, DPR-09, DNR-09. BR-2, BR-5, BR-13, BR-14, BR-16 and BR-19 state what DPR-06 expects of DNR-06, to be confirmed in its PRD.

## 10. Permissions and privacy

- **Access:** own documents and requests only ([00 §4.6 M08]); staff work in DNR-06 ([00 §4.6 M26]), never on their own requests ([00 §4.7 SG-2]); desk requests are recorded as acting on behalf (SG-9).
- **Data:** names, dates, centre, addressee and codes are personal data; the deferred-attendance document is health data [00 §2.12 Health data] and the employer certificate is confidential medical information (Health Law 265-I Art. 45), hence sign-in, PIN and neutral notices.
- **Legal basis:** centres issue under statutory duties (Labor Code Art. 283; Law 402-II Art. 20; Regulation 2556 Arts. 40, 42; PP-348 item 4(в)) and operate the content as medical records; the platform delivers it under the account terms and, for health data, the health-data consent of Personal Data Law ZRU-547 (2019) Art. 25 [00 §2.12 Health-data consent] (`OD-09` default; PRV-01); operators follow `OD-14`, with Telegram and SMS gateways as processors. Showing a document to an employer is the donor's own act; PUB-10 reveals only kind, centre, date and status.
- **Retention:** requests go with the account (ACC-06; PRV-04 from V1); documents stay verifiable as centre records (Regulation 2556 Art. 17).
- **Audit** ([02 R-2]; PRV-03): requests and transitions, step-up openings, "Send to my Telegram", proxy and desk actions.

## 11. Localization and regional notes

- Terms go through LOC-03 and, from V1, the CFG-04 legal glossary: employer certificate (ma'lumotnoma (research) / справка для работодателя), Donor guvohnomasi (legal) and attendance document (vaqt sarflangani haqida hujjat / справка о явке).
- Files print names from DPR-01's pairs in the file's script (LOC-02), as Familiya Ism Otasining ismi [03 §8] (Q-8).
- DD.MM.YYYY, whole so'm with spaced thousands (so'm, сўм, сум), Asia/Tashkent ([03 §9], [03 U11]; [00 §5.6] WR-7, WR-8).
- Regional holidays by profile region [03 §3]; Islamic holidays "expected" until announced [03 §10]; Karakalpak interface from V1, files in uz-Latn, uz-Cyrl or ru.

## 12. Analytics and success metrics

Events: S1, S2 and S4 views; open, download, print, send and code copy (kind, language, channel); step-up results; request transitions (type, centre, reason); SLA breaches; notices. KPIs: G1 to G4; at least 60% of electronic certificates opened within 7 days; at most 10% of requests rejected and 10% expired; PUB-10 checks per certificate (tracked).

## 13. Acceptance criteria

1. **AC-1 (BR-1, BR-2, E-2, E-8)** Given a level-1 donor at an enabled centre, when a completed or under-collected visit gets its certificate, then S1 lists it with code and "Valid" and the confirmation only as a DPR-04 link; given an autologous or self-reported donation, then S2 offers no document and names the provider.
2. **AC-2 (BR-3, E-6, E-16)** Given `identity_level.level_0`, then panels show but no documents, only the ACC-03 prompt; given `identity_level.under_review`, then opening and requesting are refused with the pause text; given a loading failure, then the error text and "Try again" show.
3. **AC-3 (BR-4, BR-5, E-13, E-15)** Given a deferred-attendance document, then it is titled "Attendance document", opens after step-up and never reaches a notice or Telegram; given an electronically signed certificate, when ru is picked, then the file keeps its code, "Send to my Telegram" reaches only the linked chat and the stamped-paper line shows; given a paper-only one, then only the code and hand-over line show.
4. **AC-4 (BR-6, BR-7, BR-9, BR-11, E-1)** Given an examination on 20.10.2026 and a donation recorded at 23:55 on 22.10.2026 Asia/Tashkent, then two release lines show those dates, the rest-day line shows use-by 21.10.2027 under the default `benefit.extra_rest_day_use_within_months`, and the work lines use tokens and begin "If you work"; given an examination-only visit, then no rest-day or work line shows.
5. **AC-5 (BR-8, E-10)** Given a Sunday or an official national holiday, then the day-off line leads; given a Saturday, an estimated hayit or another region's holiday, then the conditional line shows.
6. **AC-6 (BR-10, E-8, E-9)** Given a free donation on 15.09.2026, when MROT changes on 01.01.2027, then S2 keeps the 15.09.2026 amount and any "allowance paid" record; given a paid donation, then the paid chip and no meal line; given no MROT version, then no amount.
7. **AC-7 (BR-12, E-5, E-7, E-14)** Given a certificate, then copies, "for presentation where required" included, are accepted up to `donor_documents.addressee_copies_max_count`, then "Ask at the desk"; given none `donor_documents.missing_certificate_hours` after a completed visit, then "missing original" is offered.
8. **AC-8 (BR-13, BR-14)** Given verified donations recorded at centres A and B, then the guvohnoma offers A or B, defaulting to the latest donation's centre and site, while one donation shows only the eligibility hint; given `regular_donor_status.regular` and automatic proofs, then a proof is `completed` at once with the end date and no relative asked about, and `regular_donor_status.not_regular` disables it.
9. **AC-9 (BR-15, BR-16, E-11)** Given an open guvohnoma request, then a second device's request is refused; given the yearly cap, then "Ask at the desk"; when the SLA passes, then "Delayed" shows and the `centre_admin` gets a Task; given `ready`, then one reminder at half the hold and `expired` at its end; given a pending proof request, when `regular_donor_status.lapsed` begins, then it is `cancelled` ("basis ended").
10. **AC-10 (BR-17, E-11)** Given a rejection with a staff comment, then the donor sees only the code's text; given `ready` committed, when a withdraw commits later, then "This is no longer possible" shows with `ready`.
11. **AC-11 (BR-18, BR-20)** Given an electronic certificate issued after LCY-01's thank-you, then one documents notice goes by bot and inbox, never SMS; given issue before a thank-you that carries the link, then none; given a request notice and a broken Telegram link, then an SMS carries only date and link in GSM-7 Latin, and a dormant number gets nothing.
12. **AC-12 (BR-19, E-3, E-4)** Given a reversal, then the certificate shows "No longer valid", PUB-10 shows any copy, edited or not, as revoked, and one notice goes; given completed corrected to aborted, then "Replaced" links the attendance document and the open certificate request is cancelled.
13. **AC-13 (BR-21)** Given a proxy, then dependants' documents list apart, files name the dependant and the attendance document stays closed by default; when the dependant claims the profile, then the proxy loses access.
14. **AC-14 (BR-22)** Given `account.suspended`, then downloads and open requests continue and new requests are refused; given `account.banned`, then DPR-06 is closed; given `account.pending_deletion`, then the download banner shows; given `account.deceased`, then no notice goes.
15. **AC-15 (BR-23, BR-24, E-12)** Given an open request at a centre entering `centre.suspended`, then it is `cancelled` ("centre unavailable") with another centre offered and issued documents stay verifiable; given a centre outside the CFG-06 rollout, then S2 shows the panel, the paper line and no request action.
16. **AC-16 (BR-25, BR-26)** Given a content check, then no typed amount or rule value appears and no tax line shows before CNF-59 is confirmed; given `faxriy_progress.awarded`, then the Faxriy card shows with the state-certificate line.
17. **AC-17 (section 10, E-5, E-6, E-16)** Given a desk-created request, a step-up opening or a proxy download, then the audit records actor, role and any acting on behalf, and a registrar cannot work their own request; given an offline-session donation, then documents appear only after sync with the collection date; given a later surname change or a foreign donor at level 1, then issued documents keep their name and every rule applies.

## 14. Open questions

**Rows this PRD depends on** ([00 §5.5] RF-5)

| Row | Behaviour that depends on it | Default assumed | Owner | How the PRD stays changeable |
|---|---|---|---|---|
| `OD-02` | Proof when replacement donations hold the status | They are free donations and count; flagged for review | Ministry / RBTC | Read from `regular_donor_status` (GAM-07) |
| `OD-03` | Paid chip, no meal line | In the ledger, excluded from leaderboards and Faxriy counts, shown with a 'paid' chip | Ministry / RBTC / product | BR-10 reads the basis |
| `OD-09` | Consent behind the attendance document | Tiered consent: ordinary data before the first visit, written or e-signed health-data consent at the desk or via OneID | Legal / State Personalization Center | Section 10 |
| `OD-14` | Operators of document data | Platform operates accounts, requests, pledges, recognition; centres operate medical records, deferrals, results; Telegram, SMS gateways, maps and OneID/MyID are processors | Legal | Section 10 |
| CNF-53, -57, -58, -59, -60 | Proof basis; meal amount and meal or cash; work lines; tax line; guvohnoma eligibility | Defaults of [01 §17] | Ministry of Health; legal with RBTC; legal; legal; RBTC | Parameters and tokens (BR-9, BR-10, BR-13, BR-25) |
| [03 U2], [03 U12] | Computed meal amount; estimated holidays | Computed (CFG-03 BR-14); "expected" until announced | Not named in [03 §14] | BR-8, BR-10 |

**Questions for the product owner**
1. **Q-1** Adopt the request states as the [02] machine `document_request` (owner DPR-06 with DNR-06) and the `donor_documents.*` parameters in [02 §16]? Recommended: yes. Owner: lead product manager.
2. **Q-2** Must employers, schools and units accept an electronically signed document with a code, and may centres sign automatically? Recommended: yes; paper-only centres offer no file. Owner: legal with the RBTC.
3. **Q-3** Does the examination-day release cover aborted and samples-only visits, and is an under-collected visit a donation day? Recommended: as BR-2. Owner: legal with the RBTC.
4. **Q-4** Certificates for paid donations, none for autologous ones (unverified)? Recommended: as BR-2. Owner: legal.
5. **Q-5** Do students and military personnel get the extra rest day? Recommended: address it to employees until confirmed. Owner: legal.
6. **Q-6** A "Documents" link in LCY-01's thank-you and screen? Recommended: yes. Owner: product, through LCY-01.
7. **Q-7** The CFG-07 group `document_request_outcome` (not eligible, identity mismatch, no records here, duplicate, basis ended, centre unavailable, other)? Recommended: yes. Owner: CFG-07.
8. **Q-8** Names as on the identity document or in the file's script? Recommended: as on the identity document, the other script in brackets. Owner: DNR-06 with legal.
9. **Q-9** A reminder before the rest day's use-by date? Recommended: no at V1. Owner: product.
