# DPR-04 — Donation history and confirmation documents

| Field | Value |
|---|---|
| Feature ID | DPR-04 |
| Portal | Donor and Recipient Portal (DON) |
| Area | Donor Profile and Home (DPR) |
| Priority | MVP |
| Status | Draft |
| Depends on | SHD-05, DPR-01 |
| Related | Built on it: DPR-05; V1 DPR-07, ELG-04. Reads: DNR-04, SHD-03, SHD-04, SHD-06, RSP-04, MOD-03, REQ-04, DNR-07, DNR-08, GMA-08, GAM-01, GAM-02, GAM-03, GAM-05, GAM-06, GAM-07, RUL-02, ONB-02, ONB-03, CTR-01, ACC-03, PRV-01, CFG-07. Calls: PUB-10, ACC-05, NTF-01, NTF-03, BOT-02, BOT-04, LOC-01, LOC-02, LOC-03, PRV-03, CFG-06, SAF-03. Linked with: DPR-02, LCY-01, LCY-02, APT-01, USR-02, USR-06, ACC-06; V1 DPR-06, DNR-06, LCY-04, DPR-09, SHD-07, SCH-05, SCH-07, GRW-05, NTF-04, LOC-04, USR-09 |

## 1. Summary

DPR-04 is the donor's own record of every donation and every visit. It reads the verified donation ledger [00 §2.3 Verified donation ledger] (SHD-05) and attendance outcomes (DNR-04) live and lists, newest first, each donation with its type, date, centre and site or session, free or paid basis and the donor category of Ministry of Health Regulation 2556 (registered 15.01.2014, amended 2016 and 2022), any request or replacement-case credit, the event code from V1 and its verification status; the past donations the donor added (GAM-01) while they wait, are refused or are removed; neutral lines for visits that produced no donation; and, per donation, what it counts for as the recognition features report it. For every verified donation it issues on demand a donation confirmation [00 §2.3 Donation confirmation] whose verification code anyone can check on PUB-10, and it produces a printable history and the counted-donations list that GAM-06 defines. It serves the first-time donor who wants proof of a first donation [00 P1], the regular donor whose history is scattered over paper at several stations and who needs every counter explained [00 P2], and relatives who donated for a patient [00 P3, P4]. It never shows a deferral, result or reason, never edits a record and never issues a statutory certificate. DonorSearch lists donations with "На модерации", "Без справки" and confirmed statuses and a free or paid flag; the German DRK services give a PDF Spendebestätigung per donation; the American Red Cross exports the history as a PDF; Türk Kızılay's crashing history tab ("Bağışlarım sekmesi çalışmıyor") shows that history has to be the most reliable screen.

## 2. Goals and non-goals

**Goals**
- G1: 99% of `donation.verified` records and attendance outcomes appear in the history within one minute of their commit ([02 §7.1], [02 §7.2]); offline-session records (V1) within one minute of sync.
- G2: S1 shows its header and first page in under 3 seconds for 90% of opens on a mobile connection; a loading failure never shows as an empty history.
- G3: Zero health-class items (BR-12) on a surface without consent and health protection, in a file, a bot message or an analytics event.
- G4: Every confirmation ended by BR-18 shows its new status on PUB-10 within one minute; zero confirmations issued at `identity_level.level_0` or `identity_level.under_review`.
- G5: Within 90 days of a region's launch, at least 25% of its donors with a verified donation open a confirmation or an export (proposed).
- G6: Fewer than 2 support contacts about missing, wrong or unexplained history lines per 1,000 donors with a verified donation per month.

**Non-goals** (owner in brackets): recording, correcting and reversing donations and outcomes (DNR-04, SHD-05); adding, completing and withdrawing past donations (GAM-01) and verifying them (DNR-08, GMA-08); claiming imported records (DNR-07, DNR-01); crediting and retroactive claims (RSP-04, MOD-03, SHD-06); next-eligible dates and the home screen (RUL-02, DPR-02); deferral display (LCY-02); blood group, reveal and certificate (DPR-01, DPR-05); vitals and results (DPR-07, V1); employer certificates, deferred-attendance documents, Donor guvohnomasi and regular-donor proofs (DNR-06, DPR-06, V1); replacement-donation certificates (MOD-02); milestone certificates (GAM-04, V1); counting and recognition screens (GAM-02, GAM-03, GAM-05, GAM-06, GAM-07); the check page, code format and document statuses (PUB-10); impact messages (LCY-04, V1); post-donation reports (ELG-04, V1); the full personal-data export and other data rights (ACC-06; PRA-02 from V1); the staff donor record (DNR-09); dependant profiles (DPR-09, V1).

## 3. Users and roles

| Role | What the role does in DPR-04 | Basis |
|---|---|---|
| `donor` [00 P1, P2] | Views own history and records; opens, downloads and sends confirmations; exports; follows actions into GAM-01, DNR-07, SHD-06 and other owners | [00 §4.6 M08] own |
| Account holder without a complete donor profile, for example a `requester` [00 P3] who donated as a walk-in | Views own lines only (BR-1); other donor actions need DPR-01 | Own data (Personal Data Law ZRU-547 (2019) Art. 31) |
| `family_proxy` (V1) | Views and exports each dependant's history separately (BR-27) | M08 through `donor` |
| `centre_registrar`, `centre_nurse`, `centre_physician`, `centre_admin` | No DPR-04 access: they record and correct in DNR-04, see visits in DNR-09 and, from V1, issue centre documents in DNR-06 | M08 none; M15, M20, M26 |
| `support_agent` [00 P10] | No DPR-04 access; explains and routes from USR-06 without seeing lines | M08 none |
| `platform_moderator`, `platform_admin`, `compliance_officer` | No DPR-04 access; evidence queue (GMA-08), flags and codes (CFG-06, CFG-07), data-subject requests (ACC-06) | M08 none; M57 |
| `guest` and third parties | Never see a history; check a confirmation's code on PUB-10 | — |
| `system` | Assembles lines, asks PUB-10 to issue and end confirmations, renders files | — |

Nobody opens another person's history or acts in it on their behalf ([00 §4.7 SG-9]).

## 4. User stories

1. As a first-time donor [00 P1], I want my donation listed as soon as the centre records it, with a confirmation I can show my university.
2. As a regular donor [00 P2], I want every past donation I add to say who checks it and by when.
3. As a regular donor [00 P2], I want each donation to say what it counts for, so that I understand why a paid plasma donation is not on my Faxriy path.
4. As a regular donor [00 P2], I want to download my counted donations for the nomination, each line checkable.
5. As a relative who donated for a patient [00 P3], I want to see that my donation was counted for the case without the patient's details appearing anywhere.
6. As a donor turned away at screening, I want the visit listed without any reason, so that my phone shows nothing private.
7. As a donor whose certificate was refused, I want the reason and the deadline to send it again.
8. As a donor whose record the centre removed, I want to see that and know that the old confirmation no longer works.
9. As a donor who changed surname, I want confirmations in my current name without invalidating those I already handed over.
10. As an employer or university clerk, I want to check that a confirmation is genuine without learning anything else about the donor.
11. Unhappy paths: a donor at identity level 0 is asked for the PINFL before a document; a donor under identity review is told documents are paused; a donor missing a donation learns how to add it; a failed load says the records are safe.

## 5. How it works

### 5.1 Entry points

| Entry | Opens |
|---|---|
| "My donations" (Mening donatsiyalarim / Мои донации) in the profile menu of the web portal and the mini app (BOT-04) | S1 |
| The last-donation line of the home screen (DPR-02); the history link of LCY-01's S1; links from GAM-02's "What counts", GAM-06's S1 and GAM-07's S1 | S1, or S2 of a record |
| "Download my counted donations" on GAM-06's S1 | S5, counted-donations variant (BR-22) |
| Deep links in other features' messages: LCY-01's thank-you; SHD-05's verification, correction and reversal notices; DNR-08 and GMA-08 decisions in GAM-01's template; DNR-07's claim notice (BOT-02 buttons, SMS links) | S2 of the record, or S1 |
| From V1: DPR-06's S1 and S2, the inbox (NTF-04), LCY-04's impact message | S2 |
| The QR code on a confirmation | PUB-10's check page, never DPR-04 |

### 5.2 Main flow

1. A centre records `attendance.completed` (DNR-04); SHD-05 creates the record as `donation.verified`, source centre-recorded ([02 §7.1], [02 §7.2]). DPR-04 sends nothing; LCY-01 thanks the donor and links here.
2. The donor opens S1. DPR-04 reads the account's records, attendances, links and owners' verdicts at that moment (BR-3) and shows the header (BR-11), any banner and the newest lines (BR-13).
3. The donor taps the donation. S2 shows its facts (BR-4 to BR-9), what it counts for (BR-10), its documents and its actions.
4. The donor taps the confirmation. At identity level 1 or 2 and outside review (BR-14), DPR-04 asks PUB-10 to issue it if none is current (BR-15) and opens S4 in the interface language (BR-17).
5. The donor downloads the PDF, prints it, sends it to their own Telegram chat or copies the code (BR-20) and hands it to whoever asked.
6. The reader enters the code or scans the QR on PUB-10 and sees the document's type, facts as Q-1 settles and status.
7. Later the donor taps "Download my history", picks a period (BR-21) and receives one PDF in which every line carries its confirmation's code.

### 5.3 Alternative flows

- **A1 Past donation added.** After GAM-01's form the line shows "Awaiting verification" or "Add a certificate" with the verifier and expected date; the decision turns it into a donation line or "Not accepted" with the route to send it again (BR-6, BR-24).
- **A2 Imported records.** At level 1 with a document matching a centre's import, S1 shows DNR-07's prompt; claimed records arrive verified, source legacy import (BR-25).
- **A3 Visit without a donation.** A deferred, aborted, samples-only or left visit shows as "Visit" with no outcome (BR-8).
- **A4 Under-collection.** The record shows "Donation not completed" and its own counting lines (BR-7, BR-10).
- **A5 Correction, reversal or move.** The line updates and the confirmation is replaced or ended (BR-6, BR-18); SHD-05's notice carries DPR-04's line (section 9).
- **A6 New personal details.** S4 offers a reissue in the current details (BR-19).
- **A7 Level 0 or review.** Document actions open ACC-03's S1 and resume after the binding, or show ACC-03's S8 (BR-14).
- **A8 Merge.** The surviving account lists every moved record and shows duplicates as removed (BR-29).
- **A9 A donation made for a patient.** Inside the claim window, "This donation was for a patient" opens SHD-06's retroactive claim (BR-26).
- **A10 Counted-donations export.** From GAM-06, S5 renders GAM-06's lists (BR-22).
- **A11 Offline mobile session (V1).** Records appear after sync with a note (BR-6; [02 §1.6] R-8; SCH-07).
- **A12 Dependant (V1).** The proxy switches to the dependant's history (BR-27).

### 5.4 States and transitions

DPR-04 owns no machine of `02-lifecycles` and adds no state or transition ([00 §5.5] RF-3). It reacts to these:

| Machine state or transition | DPR-04 behaviour |
|---|---|
| `donation.verified` [02 §7.2] | Donation line; in the header; confirmation available (BR-14) |
| `donation.pending_verification`, flag `awaiting_evidence` | "Awaiting verification" or "Add a certificate"; header line "Awaiting verification: n" |
| `donation.rejected` | "Not accepted" with reason and route |
| `donation.withdrawn`, `donation.archived` | Not listed (BR-1) |
| `donation.unclaimed` | Never listed; DNR-07's prompt only (BR-25) |
| `donation: verified → reversed` | "Removed" line; confirmation ended (BR-18) |
| `attendance.completed`, `attendance.under_collected` [02 §7.1] | Shown through the record they create |
| `attendance.deferred_at_screening`, `attendance.aborted`, `attendance.samples_only`, `attendance.left_without_donating` | "Visit" line (BR-8) |
| `attendance.checked_in` to `attendance.in_collection` | A hint only (BR-8) |
| `donation_processing.*` [02 §7.3] | Never shown ([02 §7.3.2] invariant 2); from V1 LCY-04's impact line only |
| `pledge.credited` [02 §4.1]; a case link [02 §5]; an event attribution [02 §11.2] (V1) | Credit lines (BR-9) |
| `tier`, `regular_donor_status`, `faxriy_progress` [02 §12] | Verdict lines from their owners (BR-10) |
| `identity_level.*` [02 §8.4] | Document gates (BR-14) |
| `account.*` [02 §10.1] | BR-28 |

The confirmation status is a PUB-10 attribute, not a lifecycle machine; DPR-04 uses these values (Q-5):

| Status | Meaning | Allowed transitions | Who/what triggers | Side effects |
|---|---|---|---|---|
| Not issued | Record eligible, no document yet | → Valid | `donor` opening it, or an export (BR-15) | PUB-10 entry and code; audit |
| Valid ("Valid") | Current confirmation of the record | → Replaced; → No longer valid | `system` on the events of BR-18 and BR-19 | — |
| Replaced ("Replaced") | A newer confirmation of the same record supersedes it | None | — | Link to the current one; line in SHD-05's notice when a correction caused it |
| No longer valid ("No longer valid") | The record was reversed or left the account | None | — | PUB-10 shows it; line in SHD-05's notice |

### 5.5 Screens and key UI elements

- **S1 My donations.** Header (BR-11); at most two banners: DNR-07's claim prompt (BR-25), "Your visit today appears here when CENTRE records it" (BR-8), or the pending-deletion or identity-review notice (BR-28, BR-14); actions "Add a past donation" (GAM-01) and "Download my history" (S5); filters "All", "Donations", "Awaiting verification", "Visits", with type and year pickers (BR-13); lines grouped by year (BR-4); the protected-records line (BR-12). Empty: "Your donations appear here after your first visit to a connected centre", "Find a centre" (APT-01), "Donated before? Add a past donation". Empty filter: "Nothing here for this filter". Loading: placeholder lines. Error: "We could not load your history. Your records are safe." with "Try again", never an empty list.
- **S2 Donation.** Type and date; chips; facts (BR-4 to BR-9); "What this donation counts for" (BR-10); "Documents": the confirmation with its status chip and the documents other features attach to the visit (BR-31); state actions (BR-24, BR-26); links (BR-31); "Something wrong?" with the centre's phone from ONB-02 and the support route (USR-06). A removed record is greyed, with reason and "No longer valid", and has no action.
- **S3 Visit.** Date, place, "No donation at this visit", "My donor status" (DPR-02), the V1 links of BR-31, "Something wrong?".
- **S4 Document viewer** (proposed for reuse by DPR-05). Rendered confirmation; status chip; language picker; "Download PDF", "Print", "Send to my Telegram", "Copy verification code"; "How to check this document" with PUB-10's address; the reissue banner (BR-19); "Replaced" with a link to the current one. Variants: locked (ACC-03's S1), paused (ACC-03's S8), unavailable ("Documents are temporarily unavailable. Your records are safe."), error.
- **S5 Export.** History variant: period ("All", "Last 12 months", a calendar year, "From–to"), "Include donations awaiting verification", language, "Prepare file", then "Download" and "Send to my Telegram". Counted-donations variant: language only. Failures as BR-23.

**Channel matrix** [00 §5.2], MVP unless marked:

| Step | Web | Telegram bot | Telegram mini app | SMS | Desk |
|---|---|---|---|---|---|
| Entry: open history or a record | Complete | Handoff → mini app (deep links in notices, BOT-02) | Complete | Notify (links in other features' GSM-7 notices) | Assisted (staff read visits in DNR-09 and tell the person) |
| Identification of the person | Complete (ACC-01, ACC-02) | Complete (linked chat) | Complete (launch data, BOT-04) | None | Assisted (identity document, DNR-01) |
| List, record, "What this donation counts for" | Complete | Handoff → mini app | Complete | None | Assisted (DNR-09) |
| Protected records (BR-12) | Complete behind health protection | None | Complete behind health protection | None | Assisted (in person) |
| Open and download a confirmation | Complete | Partial: receives the file through "Send to my Telegram" | Complete | None | None at MVP; Assisted from V1 (DNR-06 prints a centre confirmation) |
| Export history or counted donations | Complete | Partial: receives the file | Complete | None | None; the Donor guvohnomasi on request from V1 (DPR-06) |
| Add, complete or correct a past donation | Handoff → GAM-01 | Handoff → mini app | Handoff → GAM-01 | None | Assisted (DNR-08 at the desk) |
| Claim imports; link a donation to a patient | Complete (DNR-07, SHD-06 flows) | Handoff → mini app | Complete | None | Assisted (desk claim, DNR-01; staff link, MOD-03) |
| Recovery when a step fails | Complete ("Try again"; records safe) | Complete ("This is no longer possible" with the current status, BOT-02) | Complete | None | Assisted |

## 6. Business rules

**What the history shows**

- **BR-1 Scope.** S1 lists, for the signed-in account only: (a) its SHD-05 records in `donation.verified`, `donation.pending_verification`, `donation.rejected` and `donation.reversed` [02 §7.2]; (b) its attendances in `attendance.deferred_at_screening`, `attendance.aborted`, `attendance.samples_only` and `attendance.left_without_donating` [02 §7.1], except those closed with the internal reason `checked_in_in_error`. An attendance that created a record appears once, as the record. Nothing else appears: not `donation.withdrawn` (GAM-01 keeps the claim history), `donation.unclaimed` (BR-25), `donation.archived`, appointments, walk-in intents, pledges without a donation, typing events (DRV-07, V1) or walk-ins turned away before check-in. "My donations" is offered to every account holding such a line, even before DPR-01's profile is complete.
- **BR-2 Order and dates.** Lines sort by collection date, newest first, then by recording time, shown as DD.MM.YYYY in Asia/Tashkent ([01 §1.4] R-DATE-01; LOC-01 BR-15). A month-only date shows as MM.YYYY and sorts as the first day of its month (GAM-06 BR-5; Q-7). A record verified, synced or corrected later keeps the place of its collection date ([02 §7.5] C-2).
- **BR-3 Live and read-only.** Lines, header, chips and verdicts are read from SHD-05, DNR-04 and their owners whenever S1 or S2 opens or is refreshed; DPR-04 stores no copy and no role edits a line here. Every action is checked against the record's state when it commits; if the state moved, the action stops with "This is no longer possible" and the current status ([02 §1.6] R-4).
- **BR-4 Donation line.** Date; donation type as SHD-03's donor label (SHD-03 BR-22), or "Type not known yet" for a pending record with an unresolved type (SHD-03 BR-25); place (BR-5); and at most these chips, in this order: status (BR-6), the paid chip [00 §2.9 Paid chip] for a paid basis (`OD-03`), "Donation not completed" (BR-7), "Replacement donation" (BR-9) and GAM-06's chip on records GAM-06 lists as counted (GAM-06 BR-4). A free basis has no chip in the list; S2 states the basis with the type category, for example "Free · whole-blood donor" (Law 402-II "On donation of blood and its components" (2002, last amended 30.12.2025) Art. 8; [01 §2.3] R-CAT-01; SHD-03 BR-26). The practice tags "reserve" and "replacement" never appear as categories (CNF-05), and "active" never stands for paid [00 §2.17].
- **BR-5 Place.** Centre-recorded and claimed records show today's centre and site names from ONB-02 and ONB-03 in the interface language, with "(closed)" for a closed site or centre ([02 §15.4]); from V1 a mobile session shows its venue and centre (SCH-05). A certificate-verified record shows the facility the verifier linked (CTR-01) or its name as verified, then "outside Bedonor" when the facility is not connected and the country for a donation abroad (GMA-08 BR-13).
- **BR-6 Verification status.**

| Record | List chip | S2 shows |
|---|---|---|
| Verified, centre-recorded | None | "Recorded by CENTRE at your visit"; with `recorded_offline` (V1) "Recorded at a mobile session without connection and added on DATE" |
| Verified from a certificate | None | "Checked against your certificate by CENTRE" (DNR-08) or "by Bedonor" (GMA-08) "on DATE"; for each corrected fact "Corrected when checked: you entered VALUE" (GMA-08 BR-13) |
| Verified legacy import | None | "From CENTRE's records, added to your history on DATE" (DNR-07) |
| Pending | "Awaiting verification" | The verifier (the named centre or Bedonor) and "Expected by DATE" as DNR-08 or GMA-08 report it (`donation.verification_sla_working_days`, `donation.verification_escalation_working_days` [02 §16.5]); "Taking longer than expected" after a breach; "Being checked" during a GMA-08 hold (GMA-08 BR-19) |
| Pending with `awaiting_evidence` | "Add a certificate" | "Not checked until you add a certificate", with the GAM-01 action |
| Rejected | "Not accepted" | The CFG-07 `evidence_review` text, the generic one for internal-only codes (CFG-07 BR-8); "Correct and send again by DATE" while inside `donation.resubmit_window_days` and below `donation.max_resubmissions`, otherwise "Ask support to reopen" (USR-06); "Remove" (GAM-01) |
| Reversed | "Removed", line greyed | "Removed on DATE" with the CFG-07 `record_change` text, the generic one for internal-only codes such as `false_evidence`; the confirmation as "No longer valid" |

- **BR-7 Under-collection.** A record flagged `under_collected` shows "Donation not completed" and on S2 "Collection started but stopped before completion". Its lines come from BR-10: it counts for waiting periods while `interval.undercollected_counts_as_donation` [01 §3.3] holds (CNF-12) and for no recognition except the attempted-donation badge ([02 §7.5]). It has a confirmation (BR-14).
- **BR-8 Visits without a donation.** A BR-1 (b) line reads "Visit" with date and place; neither S1 nor S3 states or implies the outcome, a deferral, a test, a reaction or a reason ([02 §1.6] R-12; [00 §5.1]). S3 offers "My donor status" (DPR-02, where LCY-02 shows any deferral as its class allows) and the V1 links of BR-31. An outcome corrected into a donation turns the line into the record; an attendance moved to the right person before the close-out leaves this history ([02 §7.1.2] invariant 7). While an attendance of the account is open (`attendance.checked_in` to `attendance.in_collection`), S1 shows only the hint "Your visit today appears here when CENTRE records it".
- **BR-9 Credits and attributions.** A record credited to a request (`pledge.credited`; RSP-04, MOD-03) shows "Counted for a blood request", linked to the request card only while REQ-04 lets this donor open it. A record linked to a replacement case shows the "Replacement donation" chip and "Counted for a patient's replacement case held by CENTRE", naming the case centre where it differs from the collecting centre (`OD-01`). No patient reference, hospital, department, relation, quota or counter is shown, and no copy says the blood went to the patient [00 §2.2 Directed donation]. From V1 a record attributed to an event shows "Part of EVENT" with its attribution code and a link to the event page (SHD-07, GRW-05). A removed link disappears at the next open.
- **BR-10 What a donation counts for.** S2 lists each owner's verdict for the record in this order: "Waiting period" (RUL-02: used, used as an estimate until verified, or not used; proposed to RUL-02, Q-11), "Tiers and badges" (GAM-02, GAM-03), "Regular-donor status" (GAM-07, with its "counts until DATE", GAM-07 BR-8) and "Faxriy path" (GAM-06: the counter, or GAM-06's not-counted status, GAM-06 BR-4). Each reads "Counted" or "Not counted" with the owner's reason under [02 §7.5] and [01 §12.4], plus "Top lists after review" on a `bulk_claim` record GMA-03 has not reviewed ([02 §7.5] C-6). DPR-04 computes none of them. An owner switched off in CFG-06 or not live drops its line; at `identity_level.level_0` the Faxriy line is absent (GAM-06 BR-6). While GAM-06's BR-19 hold lasts, lines, chips and exports show the donor-visible values, and "Not counted. Your centre can explain." appears only after the hold ends; `excluded_from_counts` is never displayed. Each line links to its owner's screen.
- **BR-11 Header.** "Donations: N", where N counts verified allogeneic records without `under_collected`, of any basis and source, with a count per type and "of which paid: n" when n is above zero; "Awaiting verification: n" when above zero, opening that filter; "Donor since YEAR" (DPR-01 BR-27); and "Tiers, badges and the Faxriy path count some donations only. What counts" (GAM-02). It shows no lives, volumes or rankings ([00 §5.6] WR-10).
- **BR-12 Health-class items.** The immune or isoimmune flag of a plasma record (SHD-03 BR-25; GAM-06 BR-3; PRV-01 BR-7) and autologous records (SHD-03 BR-10) state or imply medical facts [00 §2.12 Health data]. They show only while the holder has an active health-data consent (PRV-01; `OD-09`) and the session holds ACC-05's health protection (ACC-05 BR-28). Otherwise a flagged plasma record shows as plasma, autologous records are left out and, only when the protection alone is missing, S1 shows "Some records open after you confirm it is you", which asks for step-up (ACC-05 BR-26). An autologous record reads "Donation of your own blood (autologous)", never counts and has no confirmation. These items never reach confirmations, exports, bot messages, file names or analytics.
- **BR-13 Paging and filters.** S1 loads `donor_history.page_size_count` lines, then "Show more". Filters: "All", "Donations" (verified records), "Awaiting verification" (pending and rejected), "Visits" (BR-1 (b)), a type picker and a year picker; they never change the header.

**Donation confirmations**

- **BR-14 Who gets one.** Every `donation.verified` record that is not autologous has a confirmation, whatever its basis, source, under-collection, links or `excluded_from_counts`; pending, rejected, reversed, withdrawn and unclaimed records have none. Opening, downloading, sending and exporting need `identity_level.level_1` or `identity_level.level_2` (ACC-03 BR-22, G-8; [00 §6.2] PR-1; [02 §17] OI-18). At level 0 the action opens ACC-03's S1 and resumes after the binding; under `identity_level.under_review` it shows ACC-03's S8 and nothing opens or is issued ([02 §8.4]).
- **BR-15 Issue on first use.** The first open, or an export listing the record (BR-21, BR-22), asks PUB-10 to issue the document type `donation_confirmation` (proposed to PUB-10): one commit stores the BR-16 snapshot and returns the verification code [00 §2.3 Verification code]. A record has at most one current confirmation; simultaneous opens receive the same one ([02 §1.6] R-4). One code serves every language; files are rendered from the snapshot and not kept after delivery.
- **BR-16 Content.** Title "Donation confirmation" (donatsiya tasdiqnomasi / подтверждение донации); the holder as Familiya Ism Otasining ismi [03 §8] in DPR-01's Latin form (DPR-01 BR-6), with the Cyrillic form in brackets on uz-Cyrl and ru files, and the date of birth; collection date or month; donation type; basis "Free" or "Paid"; "Donation not completed" when flagged; place (BR-5); the BR-6 verification sentence; issue date and time; the code, its QR and PUB-10's address; and the footer "This confirmation repeats CENTRE's record [or: a record checked against the donor's certificate]. It is not the employer certificate or the Donor guvohnomasi (Regulation 2556 Art. 40) that centres issue." It never shows a blood group, Kell, volume, measurement, deferral, result, the immune flag, a case, request, event or patient, the PINFL, a document number, phone, address or recognition count.
- **BR-17 Languages.** uz-Latn, uz-Cyrl and ru at MVP, defaulting to the interface language, and to uz-Latn for Karakalpak and English interfaces until LOC-04 enables those document locales (V1); every rendering carries identical facts (LOC-01 BR-13).
- **BR-18 Ending and replacement.** DPR-04 asks PUB-10 to end the current confirmation at once when: (a) the record is reversed: "No longer valid" ([02 §7.2.2] invariant 6); (b) an audited edit before the close-out changes a printed fact (date, type, basis, place or under-collection): "Replaced", and the next open issues a new one; (c) the record leaves the account other than by a merge into the surviving account, such as an attendance moved to the right person ([02 §7.1.2] invariant 7) or a merge reversal: "No longer valid"; (d) the holder reissues under BR-19: "Replaced". Case, request and event links, recognition changes, `excluded_from_counts` and processing states never touch a confirmation ([02 §7.3.2] invariants 2, 6). A merge keeps the moved records' confirmations; the duplicates it reverses follow (a).
- **BR-19 New personal details.** When DPR-01's names or date of birth differ from a confirmation's snapshot, S4 shows "Your details have changed since this was issued" and "Reissue with my current details". Nothing is reissued automatically, so copies already handed out stay valid until the holder reissues.
- **BR-20 Delivery.** S4 offers a language, "Download PDF", "Print", "Send to my Telegram" and "Copy verification code". "Send to my Telegram" delivers the file only to the account's `telegram_link.linked` chat [02 §10.2.2], is hidden without one and in `account.suspended`, and is limited to `donor_history.telegram_sends_per_day_max_count` a day. No public link to a file exists; file names carry the code or the date, never the holder's name.

**Exports**

- **BR-21 History export.** S5 at identity level 1 or 2, outside review. Options: period ("All", "Last 12 months", a calendar year, "From–to", in Asia/Tashkent) and "Include donations awaiting verification" (off). The PDF holds: title "Donation history" (donatsiyalar tarixi / история донаций); the holder as in BR-16; period and generation time; a summary as in BR-11 for the period; one line per verified record in the period with date, type, place, basis, verification source, "Donation not completed" and "Replacement donation" where they apply, and the confirmation code, issued under BR-15 where missing; the optional section "Awaiting verification: not checked, not counted" without codes; and the footer "For information. Check each donation with its code at ADDRESS. Bedonor does not award titles or issue state certificates." It never holds visits without a donation, rejected, reversed, withdrawn or unclaimed records, BR-12 items, recognition counts or chips.
- **BR-22 Counted-donations export.** Opened from GAM-06's S1, S5 renders exactly the export GAM-06 section 5.5 defines (per counter, each counted record with collection date, type, centre or "outside Bedonor", verification source and confirmation code; totals; rule version; date; "For information; Bedonor does not nominate or award"), with the holder as in BR-16; never paid or immune records; donor-visible values during GAM-06's BR-19 hold; codes issued under BR-15.
- **BR-23 Limits and failures.** At most `donor_history.exports_per_day_max_count` files of either kind per account a day, then "You can prepare more files tomorrow"; repeated hits are a SAF-03 signal. A file is delivered whole or not at all: if a code cannot be issued or the file cannot be produced, S5 shows "We could not prepare your file. Your records are safe. Try again." and codes issued during the attempt stay valid. A file reflects the ledger when it was produced; later changes show on PUB-10.

**Actions handed to other features**

- **BR-24 Past donations.** "Add a past donation", "Add a certificate", "Correct and send again" and "Remove" open GAM-01 at the right record, and GAM-01 decides whether they are available. DPR-04 never creates, changes or withdraws a self-report. A Bedonor confirmation uploaded as evidence is a duplicate for DNR-08 and GMA-08 (GMA-08 BR-9).
- **BR-25 Claim prompt.** When DNR-07 reports unclaimed imports matching the holder ([02 §8.4]), S1 shows "CENTRE may hold records of your past donations" with "Review" into DNR-07, never their number, dates or content; at level 0 or under review it shows nothing.
- **BR-26 Linking a donation to a patient.** On a centre-recorded verified record without a case link, inside `replacement_case.claim_window_days` [02 §16.3] of collection, S2 offers "This donation was for a patient", which opens SHD-06's retroactive claim, or RSP-04's for a pledged request inside `pledge.retro_claim_window_days` [02 §16.2] [00 §2.2 Retroactive claim]. S2 then shows the claim as its owner reports it: "Waiting for CENTRE to confirm", "Counted for a patient's replacement case", or "Not linked" with the CFG-07 text. The action is hidden in `account.suspended` and `account.pending_deletion`.

**Accounts, consents and availability**

- **BR-27 Dependants (V1).** A `family_proxy` switches to each dependant's history, never mixed with their own ([02 §7.5] C-11); files name the dependant; BR-12 items need DPR-09's grant of health-class content (default no, as DPR-06 BR-21).
- **BR-28 Account states** ([02 §10.1], [02 §15.2]).

| State | DPR-04 |
|---|---|
| `account.active`, also with the flags `restricted`, `merge_proposed`, `identity_review` | Full; a sanction blocks only what it lists |
| `account.suspended` | View, open, download and export; no "Send to my Telegram", additions, claims or patient links |
| `account.banned` | No screens; own data through ACC-06 |
| `account.pending_deletion` | View, open, download and export, with "Download your history before DATE"; no additions, claims or patient links |
| `account.deleted` | Nothing: pending self-reports become `donation.withdrawn` and verified records `donation.archived`, while centres keep theirs (Regulation 2556 Art. 17); issued confirmations follow ACC-06 (Q-6) |
| `account.deceased` (V1) | No screens; records kept so the family can obtain documents through USR-09 ([02 §7.5] C-12) |
| `account.merged` | Lines appear on the surviving account (BR-29) |

- **BR-29 Merges and identity changes.** After a USR-02 merge the survivor's history lists every moved record and shows duplicates as removed with the `duplicate_record` text; confirmations follow BR-18. When a review returns the account to `identity_level.level_0`, document actions close (BR-14), and records that USR-02 reverses follow BR-18 (a).
- **BR-30 Consents.** Withdrawing the health-data consent removes BR-12 items at once while donation facts stay (PRV-01 BR-7); withdrawing the ordinary-data consent follows ACC-06's deletion.
- **BR-31 Links into other features.** S2 and S3 link, with labels that never state an outcome, to: LCY-01's S1 "After your donation" while LCY-01 shows it for the visit; documents other features attach to the visit, at MVP DPR-05's blood-group certificate when it rests on this visit; from V1 DPR-06's S2 "Documents and rights", DPR-07's "Health checks" behind health protection, ELG-04's "Report how you feel" inside its windows, and LCY-04's line "Sent to PLACE on DATE" where an impact message went.
- **BR-32 Availability.** History is national, with no regional flag. A national CFG-06 flag "Donation confirmations" (proposed; on) stops issuance, files and exports with "Documents are temporarily unavailable. Your records are safe." while S1 to S3 keep working and PUB-10 statuses stay as they are ([02 §1.6] R-7); the same text shows while PUB-10 cannot issue.

**Configurable parameters**

| Parameter | Default | Rule | Who can change |
|---|---|---|---|
| `donor_history.page_size_count` | 20 lines | BR-13 | `platform_admin` by configuration release (seeded configuration [00 §2.15]; no editor) |
| `donor_history.exports_per_day_max_count` | 10 per account per day, Asia/Tashkent | BR-23 | As above |
| `donor_history.telegram_sends_per_day_max_count` | 20 per account per day | BR-20 | As above |
| `donation.verification_sla_working_days`, `donation.verification_escalation_working_days`, `donation.resubmit_window_days`, `donation.max_resubmissions` | [02 §16.5] | BR-6 | Their owners ([02 §17] OI-06) |
| `replacement_case.claim_window_days`; `pledge.retro_claim_window_days` | [02 §16.3]; [02 §16.2] | BR-26 | SHD-06; RSP-03 with RSP-04 |
| `interval.undercollected_counts_as_donation` | [01 §3.3] | BR-7 | Rule profile: RUL-01 seed, CFG-01 from V1 after medical sign-off |
| `account.step_up_validity_minutes` | ACC-05 | BR-12 | ACC-05 |

`donor_history.*` values are feature configuration, neither rule-profile nor lifecycle values ([00 §5.5] RF-2); Q-8 proposes them for the index of shared names.

## 7. Data

**History line** (read live, never stored by DPR-04)

| Field | Type | Required | Validation / allowed values | Notes (source; class; who sees it) |
|---|---|---|---|---|
| Line kind | Enumeration | Yes | `donation_record`, `visit` | BR-1 |
| Record or attendance reference | Reference | Yes | SHD-05 record; DNR-04 attendance | Never displayed |
| Collection date | Date with month-only marker | Yes | Not in the future; Asia/Tashkent | Personal; holder only |
| Recording time | Date-time | Yes | — | Ordering only |
| Donation type | SHD-03 code: WB, PL, PLT, RC1, RC2, GRN, MCA; AUT under BR-12; unresolved | Records | SHD-03 BR-22, BR-25 | Personal |
| Place | Centre and site (ONB-02, ONB-03); session venue (V1); facility text, CTR-01 link, country | Yes | BR-5 | Personal |
| Verification state and source | [02 §7.2] state; centre-recorded, certificate-verified (DNR-08 or GMA-08), legacy import | Records | BR-6 | Personal |
| Verifier, verification date, expected date, breach, hold | References, dates, flags | Pending; certificate-verified | From DNR-08, GMA-08 | Personal |
| Claimed values | Date, type, basis, facility as entered | Corrected records | GMA-08 BR-13 | Personal; holder only |
| Basis and flags | `free` or `paid`; `paid`, `under_collected`, `autologous`, `replacement`, `bulk_claim`, `awaiting_evidence`, `recorded_offline` | Records | [02 §7.2] flags; `excluded_from_counts` read only by owners, never displayed | Personal; `autologous` is health (BR-12) |
| Type category | Derived | Verified records | SHD-03 BR-26 | Personal |
| Immune or isoimmune flag | Boolean | PL records | SHD-03 BR-25 | Health (BR-12) |
| Request credit | Pledge reference; card openable or not | No | RSP-04, MOD-03, REQ-04 | Personal; no patient data |
| Case link | Case centre; crediting centre | No | SHD-06; `OD-01` | Personal; no patient data |
| Event attribution (V1) | Event name; attribution code | No | SHD-07 | Personal |
| Reason | CFG-07 code with donor text and internal-only flag; resubmission deadline and count | Rejected, reversed | CFG-07 BR-8 | Personal |
| Owner verdicts | Per owner: counted or not, reason, "counts until" date | Verified records | BR-10 | Personal |
| Confirmation | PUB-10 reference and status | Eligible records | BR-14 to BR-19 | Personal |

**Donation confirmation snapshot** (held by PUB-10 for DPR-04)

| Field | Type | Required | Validation / allowed values | Notes |
|---|---|---|---|---|
| Document type | Enumeration | Yes | `donation_confirmation` (proposed to PUB-10) | Public on the check page |
| Verification code | Text | Yes | PUB-10 format | Public |
| Record reference | Reference | Yes | SHD-05 | Never public |
| Holder names | Latin and Cyrillic surname, given name, patronymic | Yes | DPR-01 BR-6, BR-7, at issue | Personal; never displayed publicly (Q-1) |
| Holder date of birth | Date | Yes | DPR-01, at issue | Personal; never displayed publicly |
| Collection date, type, basis, under-collection, place text, verification sentence | As the history line at issue | Yes | BR-16 | On the file; on PUB-10 as Q-1 settles |
| Issued at | Date-time | Yes | Asia/Tashkent | Public |
| Status, status date, reason, replaced by | Valid, replaced, no longer valid; date; reason (Q-5); reference | Yes | BR-18, BR-19 | Status public |

**Export request** (the file is not kept after delivery): kind (`history`, `counted_donations`), period, pending included, language, generation time, line count, delivery (download or Telegram) and outcome, kept in the audit trail only.

**Reference data and seeds at MVP:** SHD-03 type codes, donor labels and type categories; ONB-02 and ONB-03 names in four languages (LOC-03); CTR-01 facilities; CFG-07 `evidence_review` and `record_change` codes; PUB-10's document type with its texts; confirmation, export and screen texts in uz-Latn, uz-Cyrl and ru as seeded translations through LOC-03, since CFG-04's workbench arrives at V1; the `donor_history.*` seeds of section 6; the CFG-06 flag of BR-32.

## 8. Edge cases and error handling

| # | Scenario | Expected behaviour / business handling |
|---|---|---|
| E-1 | Donation recorded at 23:55 or synced after midnight; donor's device abroad | Collection date as recorded, in Asia/Tashkent; device time never counts (BR-2) |
| E-2 | Historical record known by month only | MM.YYYY, sorted as the month's first day (BR-2) |
| E-3 | A 2019 donation verified today | Appears at its 2019 place; header and "Donor since" recompute (BR-2, BR-11) |
| E-4 | Pending record with an unresolved type | "Type not known yet" (BR-4) |
| E-5 | Past donation duplicating a centre record or an import | Rejected `duplicate_of_ledger_record`; "Not accepted" with its text (BR-6) |
| E-6 | Donor uploads a Bedonor confirmation as evidence | Duplicate in DNR-08 or GMA-08 (BR-24) |
| E-7 | Same certificate on two accounts | "Being checked" on both (BR-6) |
| E-8 | Donation recorded on the wrong person, then reversed | Greyed "Removed" with the `wrong_person` text; "No longer valid"; the right person gets the corrected record (BR-6, BR-18) |
| E-9 | Attendance moved to the right person before the close-out after a confirmation was issued | Line leaves; "No longer valid" (BR-8, BR-18 (c)) |
| E-10 | Reversal commits while S4 is open or a file is being prepared | The next action shows "This is no longer possible"; a file started before the commit lists the record, whose code then shows "No longer valid" (BR-3, BR-23) |
| E-11 | Two devices open the same confirmation at once | One confirmation, one code (BR-15) |
| E-12 | Type corrected from WB to PL before the close-out | Line updates; old confirmation "Replaced" (BR-18 (b)) |
| E-13 | Outcome corrected from aborted to completed, or a donation reversed after the close-out and re-entered as a visit | The visit line becomes a record, or the record is removed and a visit line appears; confirmations follow BR-18 |
| E-14 | Under-collected record | "Donation not completed", its own lines and a confirmation (BR-7, BR-14) |
| E-15 | Immune plasma, paid or free, with or without consent and protection | "Plasma" with the paid chip if paid; "immune" only with both (BR-12) |
| E-16 | Autologous record at a hospital blood department | Shown only with consent and protection; never counted; no confirmation or export line (BR-12) |
| E-17 | `excluded_from_counts` set before the donor is told | Lines and exports keep donor-visible values; header unchanged; confirmation valid; after the hold "Not counted. Your centre can explain." (BR-10) |
| E-18 | Bulk claim verified, top lists waiting for review | "Top lists after review" (BR-10) |
| E-19 | Centre renamed; site or centre closed | Today's names, "(closed)"; confirmations stay checkable ([02 §15.4]); "Something wrong?" falls back to support (BR-5) |
| E-20 | Donation missing: centre outside the rollout or an engagement-layer centre (`OD-13`), or a desk record not yet attached | Not listed; "Add a past donation" (GAM-01), or the centre attaches the desk record (DNR-01) and the record then appears |
| E-21 | Relative donated at a regional station for a case held in Tashkent | Place is the station; "held by CENTRE" names the case centre (BR-9; `OD-01`) |
| E-22 | Credited request closed compassionately or taken down | "Counted for a blood request" without link or reason (BR-9) |
| E-23 | Verified records at identity level 0 | Lines visible; document actions open ACC-03's S1 (BR-14) |
| E-24 | Identity under review | Lines visible; documents paused with ACC-03's S8; PUB-10 statuses unchanged (BR-14) |
| E-25 | Surname changed after issue | Old copies valid; reissue offered (BR-19) |
| E-26 | Suspension, ban, pending deletion, deletion, death, merge | BR-28, BR-29 |
| E-27 | Merge reversed inside `account.merge_reversal_days` | Records return; confirmations issued on them meanwhile "No longer valid" (BR-18 (c)) |
| E-28 | Health-data consent withdrawn | BR-12 items disappear; everything else unchanged (BR-30) |
| E-29 | CFG-06 flag off or PUB-10 failing | History works; the unavailable text on documents (BR-32) |
| E-30 | File production fails part-way | Nothing delivered; issued codes stay valid; "Try again" (BR-23) |
| E-31 | Telegram link broken or absent | "Send to my Telegram" hidden; download works (BR-20) |
| E-32 | Daily file or send limit reached | "You can prepare more files tomorrow"; SAF-03 signal (BR-20, BR-23) |
| E-33 | Edited or forged PDF shown to an employer | PUB-10 shows the issued status and, as Q-1 settles, the issued facts; DPR-04 is not involved |
| E-34 | A hundred or more lines | Paging; files complete (BR-13, BR-21) |
| E-35 | Check-in recorded in error; outcome missing at the cutoff | Hidden; "Visit" for `no_outcome_recorded` (BR-1, BR-8) |
| E-36 | No-show appointment, lapsed intent, walk-in turned away, typing event | Not listed (BR-1) |
| E-37 | Donation abroad or before 2014 counted under CNF-54's default | GAM-06's line "Counted under a rule the Ministry of Health has yet to confirm" (BR-10) |
| E-38 | Named centre joins Bedonor while a claim waits in GMA-08 | Verifier and expected date change as DNR-08 reports them (BR-6; [02 §7.2.2] invariant 4) |
| E-39 | Patient link asked after the claim window | No action; "Something wrong?" points to the case centre (BR-26) |
| E-40 | Foreign donor keyed on a passport number | Same rules; Latin name as on the passport, derived Cyrillic (BR-16) |
| E-41 | Offline mobile session (V1) | Records and documents only after sync, with the offline note (BR-6; [02 §1.6] R-8) |

**Offline and low-literacy** ([00 §5.2])
- **OL-1 No connection:** S1 needs a connection; downloaded confirmations and histories work offline with their codes; the donor card (DPR-03) needs no history.
- **OL-2 No smartphone:** centres keep issuing paper as today; staff tell the person their visits from DNR-09; centre-printed confirmations and proxy profiles from V1 (DNR-06, DPR-09).
- **OL-3 Shared phone:** visits show no outcome, health items need protection, file names carry no name, and the PIN lock hides the app (ACC-05 BR-30).
- **OL-4 Low literacy:** date first, one line per visit, an icon with each type, chips in words, help at the desk; plain-language variants from V1 (PUB-06).
- **OL-5 Language and script:** uz-Latn, uz-Cyrl and ru at MVP; Karakalpak and donor English from V1 (LOC-01, LOC-04); files in the language chosen; SMS links in GSM-7 Latin.
- **OL-6 Data cost:** text lines, one page at a time, no images; files only on request.

## 9. Notifications and integrations

| Message | Trigger | Recipient | Class | T or B (budget class) | Channels | Notes |
|---|---|---|---|---|---|---|
| Your file | "Send to my Telegram" (BR-20) | The holder's linked chat | `personal` | T | Bot only | Sent at once on request; body "Bedonor: your donation confirmation CODE" or "your donation history"; official-handle footer ([00 §5.1] MS-7); never a BR-12 item |
| Confirmation line | A correction, reversal or move that ends a confirmation (BR-18 (a) to (c)) | Donor | `personal` | T | Inside SHD-05's correction or reversal notice (bot, SMS fallback, inbox from V1) | "The confirmation of your donation on DATE has been replaced" or "is no longer valid"; DPR-04 sends no message of its own, as GAM-02 BR-14 does for tiers |
| None for issuance, files, reissues, health items or the claim prompt | — | — | — | — | — | — |

Other features' messages open S1 or S2 and are owned and classed by them: LCY-01's thank-you; SHD-05's verification, correction and reversal notices; DNR-08 and GMA-08 decisions in GAM-01's template; DNR-07's claim notice; GAM-02, GAM-06 and GAM-07 lines. Cascades override all of them ([00 §5.1] MS-6).

- **Reads:** SHD-05, DNR-04, SHD-03, SHD-04, SHD-06, RSP-04, MOD-03, REQ-04, DNR-07, DNR-08, GMA-08, GAM-01, GAM-02, GAM-03, GAM-05, GAM-06, GAM-07, RUL-02, DPR-01, ONB-02, ONB-03, CTR-01, ACC-03, PRV-01, CFG-07; V1 SHD-07, SCH-05, SCH-07, LCY-04, DPR-09.
- **Calls:** PUB-10 (issue, end, status), ACC-05 (health protection, step-up), NTF-01 and NTF-03 (file delivery, template), BOT-02, BOT-04, LOC-01, LOC-02, LOC-03, PRV-03, CFG-06, SAF-03; hands off to GAM-01, DNR-07, SHD-06, RSP-04, APT-01, DPR-02, LCY-01, DPR-05, USR-06; V1 DPR-06, DPR-07, ELG-04, GRW-05.
- **Called by:** DPR-02, LCY-01, GAM-02, GAM-06 (counted-donations export), GAM-07, DPR-05 (viewer, proposed); V1 DPR-06, DPR-07, ELG-04, LCY-04, DPR-09, NTF-04.
- **Expected of PUB-10**, to be confirmed in its PRD: the document type, issuance returning a code, ending with status and reason, the check page of Q-1 and the deletion rule of Q-6. **Expected of SHD-05:** the record fields and flags of section 7, the correction and reversal notice that carries DPR-04's line, and the record's account changes (BR-18 (c)).

## 10. Permissions and privacy

| Data | Holder | Everyone else |
|---|---|---|
| Lines, verdicts, confirmations, files | Own ([00 §4.6 M08]) | Nobody in DPR-04; centres see their visits and records in DNR-09 (M15) and correct them in DNR-04 (M20); support sees none |
| A confirmation's code | — | Anyone on PUB-10: type, facts as Q-1 settles, issue date and status only |
| BR-12 items | Own, with consent and protection | Nobody |

| Data | Class | Legal basis | Operator (`OD-14` default) |
|---|---|---|---|
| Donation facts: date, type, place, basis, verification, request, case and event links | Personal, read as stating no health status (PRV-01 BR-7, proposed; legal confirms under `OD-09`) | Ordinary-data consent, purposes service and recognition (ZRU-547 Art. 21; `consent.ordinary_data`, PRV-01); the holder's access right (ZRU-547 Art. 31) | Platform operator for history and confirmations; the recording centre for its record (Regulation 2556 Art. 17) |
| Visits without a donation (date and place only) | Personal | As above | The centre for the attendance; the platform for display |
| Immune flag, autologous records | Health (ZRU-547 Art. 25; medical secrecy, Health Law 265-I Art. 45) | Health-data consent (`consent.health_data`, `OD-09`) | Recording centre; the platform displays its copy under the consent |
| Confirmation snapshot, code, status | Personal; code and status public by design | Issued at the holder's request under the ordinary-data consent | Platform operator; Telegram and SMS gateways as processors |
| Files | Personal | The holder's request; not kept after delivery | Platform operator |

- **Consent.** No new consent: history and documents rest on the ordinary-data consent (PRV-01 BR-7), BR-12 items on the health-data consent. Handing a confirmation to an employer is the holder's own act; Bedonor sends nothing to third parties, so no transfer notice arises (ZRU-547 Art. 31).
- **Medical secrecy.** No line, file, message or check page states or implies a deferral, result, reaction or reason (Health Law 265-I Art. 45; [01 §8.3] N-01; [02 §1.6] R-12).
- **Retention.** History is a view of the ledger and attendances and goes with them ([02 §15.2]); files are not kept; PUB-10 keeps confirmation entries under PRV-04 from V1 and, at deletion, keeps type, facts, issue date and status while erasing the holder snapshot (proposed; ACC-06, Q-6).
- **Audit** (PRV-03; [02 §1.6] R-2): confirmation issued (trigger), opened, downloaded (language), sent, reissued and ended (cause); file prepared (kind, period, line count, pending included) or failed; protected records shown after step-up; gate refusals; claim-prompt and patient-link taps. Views of one's own list are not audited.
- **Legal anchor.** History supplies the donation part of the donor-app duty of Presidential Resolution PP-348 (09.08.2022) Appendix 1 item 14.1; laboratory results and the group are DPR-07's and DPR-05's ([01 §8.3] N-05; the Ministry of Health confirms the reading under CNF-46).

## 11. Localization and regional notes

- Working terms, unverified until LOC-03 and CFG-04 review ([00 §6.1] UV-1): "My donations" (Mening donatsiyalarim / Мои донации); "Donation history" (donatsiyalar tarixi / история донаций); "Donation confirmation" (donatsiya tasdiqnomasi / подтверждение донации) [00 §2.3]; "Visit" (tashrif / визит); "Donation not completed" (donatsiya yakunlanmadi / донация не завершена); "Awaiting verification" (tekshiruv kutilmoqda / ожидает проверки); "Not accepted" (qabul qilinmadi / не принято); "Removed" (olib tashlandi / удалено); the paid chip ("pulli" belgisi / отметка «платно»).
- Files name the holder as Familiya Ism Otasining ismi, messages by given name [03 §8]; Latin as on the document, Cyrillic from LOC-02; patronymics may be absent or Uzbek-style [03 U10]; apostrophes and 1995 or 2026 spellings as LOC-01 BR-20 stores them [03 U9].
- Dates DD.MM.YYYY or MM.YYYY in Asia/Tashkent; long forms only as LOC-01 formats them [03 §9], [03 U11].
- Centre, site and type names come from ONB-02, ONB-03 and SHD-03 in the interface language; outside facilities keep their verified spelling.
- Russian copy uses "донация" throughout and keeps "недобор" for staff screens; donors read "донация не завершена".

## 12. Analytics and success metrics

- **Events** (kinds and outcomes only; never names, codes, dates or BR-12 items): history opened (entry, channel, line-count band); filter used; record opened (kind, verification state); protected records shown; confirmation issued (trigger, source kind), opened, downloaded (language), sent, code copied, reissued, ended (cause); file prepared (kind, period type, line band, pending included) or failed (stage); gate refused (level 0, review, flag off); action tapped (add a past donation, add a certificate, send again, remove, claim prompt, patient link, "Something wrong?").
- **KPIs:** G1 to G6; median time from verification to the donor's first view; share of verified records with an issued confirmation; PUB-10 checks per confirmation (reported by PUB-10); file failure rate below 1%; share of donors with ten or more verified donations who download the counted-donations list before 14 June.

## 13. Acceptance criteria

1. **AC-1 (BR-1, E-35, E-36)** Given an account with a verified, a pending, a rejected, a withdrawn and a reversed record, an unclaimed import matching its PINFL, a deferred visit, a visit closed `checked_in_in_error`, a no-show appointment and a lapsed intent, when S1 opens, then it lists the verified, pending, rejected and reversed records and the deferred visit, and nothing else.
2. **AC-2 (BR-1)** Given an account without a complete donor profile holding one verified record, when the menu opens, then "My donations" shows the record, and booking still asks for DPR-01's missing steps.
3. **AC-3 (BR-2, E-1, E-2, E-3)** Given records collected on 05.03.2019 (verified today), in 11.2020 (month only) and on 14.02.2024 at 23:55, when S1 opens, then the order is 14.02.2024, 11.2020, 05.03.2019, the dates show as recorded in Asia/Tashkent and the header shows "Donor since 2019".
4. **AC-4 (BR-3, E-10)** Given S4 open on a record, when a reversal commits and the donor taps "Download PDF", then "This is no longer possible" shows with the status "No longer valid" and nothing downloads.
5. **AC-5 (BR-4, BR-5, E-4)** Given a free WB donation at an open site, a paid PL donation at a closed site and a pending record with an unresolved type, then the lines show the site and centre without a basis chip; the paid chip and "(closed)"; and "Type not known yet". S2 of the first two shows "Free · whole-blood donor" and "Paid · plasma donor", and no line shows "reserve", "replacement" as a category or "active".
6. **AC-6 (BR-5, BR-9, E-21)** Given a certificate-verified donation abroad, then its place reads NAME, "outside Bedonor" and the country; given a station donation credited to a case held by another centre, then the place is the station and S2 reads "Counted for a patient's replacement case held by" the case centre.
7. **AC-7 (BR-6, E-5, E-7, E-38)** Given each verification state of BR-6, then the chip and S2 text match the table; a pending record uploaded on Monday shows the expected date DNR-08 reports under `donation.verification_sla_working_days`, and the new verifier after the named centre joins; a `suspected_forgery` rejection shows only the generic text; a rejection inside `donation.resubmit_window_days` shows its deadline, and after `donation.max_resubmissions` "Ask support to reopen"; a GMA-08 hold shows "Being checked".
8. **AC-8 (BR-6)** Given a record verified with its date corrected, then S2 shows "Corrected when checked: you entered" the claimed date; given a centre-recorded record, then "Recorded by CENTRE at your visit".
9. **AC-9 (BR-7, E-14)** Given an under-collected record, then the line shows "Donation not completed", S2 shows the waiting-period and recognition lines its owners return under `interval.undercollected_counts_as_donation` and [02 §7.5], and a confirmation can be opened.
10. **AC-10 (BR-8, E-35)** Given a visit ended `deferred_at_screening` with a class C deferral, and a `samples_only` visit, then both show "Visit" in S1 and "No donation at this visit" with "My donor status" in S3, and no screen states an outcome; given an open attendance, then S1 shows only the hint; given `no_outcome_recorded`, then a "Visit" line.
11. **AC-11 (BR-9, E-22)** Given a donation credited to a request, then S2 links the card while REQ-04 lets the donor open it; when the request closes with `patient_died`, then the line stays without link or reason; no screen shows a patient reference, hospital, relation, quota or counter.
12. **AC-12 (BR-10, E-17)** Given a counted record flagged `excluded_from_counts` before the donor is told, then the GAM-06 chip, the "Faxriy path" line, the counted-donations file and the header stay as before and the confirmation stays valid; once DPR-02 shows `donor_status.permanently_deferred`, then the line reads "Not counted. Your centre can explain." and no message or event follows.
13. **AC-13 (BR-10, E-18, E-37)** Given GAM-02 switched off, then the "Tiers and badges" line is absent; given level 0, then no "Faxriy path" line; given an unreviewed `bulk_claim` record, then "Top lists after review"; given a donation abroad counted under CNF-54's default, then GAM-06's pending-rule wording; given a paid record, then every recognition line reads "Not counted" with the paid reason.
14. **AC-14 (BR-11)** Given three free WB records, one paid PL record, one under-collected record and one excluded record, then the header shows "Donations: 5" with per-type counts and "of which paid: 1", and no lives or volume appear.
15. **AC-15 (BR-12, E-15, E-16)** Given a paid immune PL record and an autologous record, when the donor has the health-data consent but no step-up, then the PL line reads plasma without "immune" and S1 shows "Some records open after you confirm it is you"; after step-up both show; without the consent neither shows; no file, message or event ever carries them, and the autologous record offers no confirmation.
16. **AC-16 (BR-13, E-34)** Given 130 lines and the seeded `donor_history.page_size_count`, then S1 loads 20 and "Show more" loads the next 20; the "Visits" filter shows only visit lines; the header never changes with a filter.
17. **AC-17 (BR-14, E-23, E-24)** Given level 0, when the donor taps a confirmation, then ACC-03's S1 opens and, after the binding, the confirmation opens; given `identity_level.under_review`, then ACC-03's S8 shows, nothing is issued, and confirmations issued earlier keep their PUB-10 status.
18. **AC-18 (BR-15, E-11)** Given no current confirmation, when two devices open it within the same second, then one PUB-10 entry and one code exist, and every language rendering carries that code.
19. **AC-19 (BR-16, E-40)** Given a free PL donation of a level-1 donor keyed on a passport, when the ru file renders, then it holds the Latin name with the Cyrillic form in brackets, date of birth, collection date, type, "Free", place, verification sentence, issue time, code, QR and footer, and no group, volume, PINFL, document number, case, event or count.
20. **AC-20 (BR-17)** Given a Karakalpak interface at V1 before LOC-04 enables document locales, then the file defaults to uz-Latn; given uz-Cyrl chosen, then the facts and code are identical.
21. **AC-21 (BR-18 (a), E-8, E-33)** Given a valid confirmation, when its record is reversed with `wrong_person`, then within one minute PUB-10 shows "No longer valid" for every copy, edited or not, S2 shows the greyed line with the reason, and SHD-05's notice carries DPR-04's line.
22. **AC-22 (BR-18 (b), E-12, E-13)** Given a confirmation of a WB record, when an audited edit before the close-out changes the type to PL, then the old one shows "Replaced" with a link and the next open issues a new code; given an outcome corrected from aborted to completed, then the visit line becomes a donation line with a confirmation available.
23. **AC-23 (BR-18 (c), E-9, E-27)** Given a confirmation issued on account A, when the attendance moves to account B before the close-out, or a merge is reversed, then A's confirmation shows "No longer valid", A's line disappears and B can issue its own.
24. **AC-24 (BR-18)** Given a valid confirmation, when a case link, an event code, an exclusion or a unit discard is recorded, then the status stays "Valid" and no line is sent.
25. **AC-25 (BR-19, E-25)** Given a confirmation issued before a surname change, then S4 shows the reissue banner and the old code stays "Valid"; when the donor reissues, then the old code shows "Replaced" and the new file prints the current name.
26. **AC-26 (BR-20, E-31)** Given a linked Telegram chat, when the donor taps "Send to my Telegram", then the file arrives in that chat at once, named by its code; at `donor_history.telegram_sends_per_day_max_count` the action is refused until the next day; with a broken link or in `account.suspended` the action is hidden and download works.
27. **AC-27 (BR-21)** Given the period "2025" and "Include donations awaiting verification", then the PDF holds every verified record collected in 2025 with codes, a separate uncoded pending section and the footer, and no visit, rejected, reversed, autologous, immune or recognition content.
28. **AC-28 (BR-22)** Given GAM-06's counted lists, when "Download my counted donations" is tapped, then the file holds exactly GAM-06's counted records per counter with codes, totals, rule version and footer, and no paid or immune record.
29. **AC-29 (BR-23, E-30, E-32)** Given `donor_history.exports_per_day_max_count` files today, then the next is refused with "You can prepare more files tomorrow" and SAF-03 receives the signal; given a code that cannot be issued during an export, then no file is delivered, the error text shows and codes already issued stay valid.
30. **AC-30 (BR-24, E-6)** Given a rejected record inside the resubmission window, when "Correct and send again" is tapped, then GAM-01 opens at that record; DPR-04 offers no edit control on any line.
31. **AC-31 (BR-25)** Given level 1 and a matching DNR-07 import, then S1 shows the prompt naming the centre but no count, date or content; at level 0 or under review it is absent.
32. **AC-32 (BR-26, E-39)** Given a centre-recorded record without a case link collected inside `replacement_case.claim_window_days`, then "This donation was for a patient" opens SHD-06's claim and S2 then shows "Waiting for CENTRE to confirm"; after the window, in `account.suspended` or `account.pending_deletion`, the action is absent.
33. **AC-33 (BR-27, E-41)** At V1, given a proxy with one dependant, then the dependant's history opens separately, files name the dependant and BR-12 items stay hidden by default; given an offline-session donation, then it appears only after sync with the offline note.
34. **AC-34 (BR-28, E-26)** Given `account.suspended`, then viewing, downloading and exporting work and sending, additions, claims and patient links do not; given `account.banned`, then no history screen opens; given `account.pending_deletion`, then the download banner shows; given execution of the deletion, then pending self-reports become withdrawn and verified records archived.
35. **AC-35 (BR-29, BR-30, E-28)** Given a USR-02 merge with one duplicate, then the survivor lists all moved records, the duplicate shows "Removed" with the `duplicate_record` text and its confirmation "No longer valid"; given the health-data consent withdrawn, then BR-12 items vanish at once and all other lines stay.
36. **AC-36 (BR-31)** Given a visit with a deferral at V1, then S3 links "Documents and rights" and "Health checks" with those labels only; given a donation whose LCY-01 screen is open, then S2 links "After your donation".
37. **AC-37 (BR-32, E-19, E-29)** Given the "Donation confirmations" flag off, then S1 to S3 work and every document action shows the unavailable text while PUB-10 statuses stay; given a closed centre, then its lines show "(closed)" and their codes still check on PUB-10.
38. **AC-38 (section 9)** Given any issuance, file, reissue, claim prompt or health item, then DPR-04 sends no message; given a reversal ending a confirmation, then the only DPR-04 text is the line inside SHD-05's notice.
39. **AC-39 (section 10, section 12)** Given an issuance, a download, a send, a reissue, a file and a step-up opening, then each writes an audit entry with its cause; analytics events carry no name, code, date or BR-12 item.
40. **AC-40 (E-20)** Given a donation at a centre that does not record donations in Bedonor, then it is absent and S1's empty and filter states offer "Add a past donation"; given a desk record attached to the account later (DNR-01), then the record appears at its collection date.

## 14. Open questions

**Rows this PRD depends on** ([00 §5.5] RF-5)

| Row | Behaviour that depends on it | Default assumed | Owner | How the PRD stays changeable |
|---|---|---|---|---|
| `OD-01` | "Held by" line for cross-centre credits (BR-9) | Allowed with hospital consent; crediting centre recorded on the ledger; case centre notified | Ministry of Health / RBTC | Read from the case link |
| `OD-02` | "Counts for" lines of replacement donations (BR-10) | They are free donations and count; flagged for review | Ministry / RBTC | Verdicts come from GAM-07 and GAM-06 |
| `OD-03` | Paid chip; paid donations not counted (BR-4, BR-10) | In the ledger, excluded from leaderboards and Faxriy counts, shown with a 'paid' chip | Ministry / RBTC / product | The `paid` flag drives the chip; verdicts come from owners |
| `OD-04` | "Not counted" for free donations at private plasma centres (BR-10) | Profile only; no request moderation, public need indicator, appeals or donor recruitment unless licensed for it | Ministry / RBTC | Through CTR-05 and the owners' verdicts |
| `OD-09` | Donation facts as ordinary data; BR-12 items on the health-data consent | Tiered consent: ordinary data before the first visit, written or e-signed health-data consent at the desk or via OneID | Legal / State Personalization Center | PRV-01 BR-7 and BR-12 switch with PRV-01's configuration |
| `OD-13` | Donations at centres that do not record in Bedonor are missing (E-20) | Record system for stations without a BECS and for hospital blood departments; engagement layer elsewhere | RBTC with each centre | GAM-01 fills the gap |
| `OD-14` | Operators of history, confirmations and files | Platform operates accounts, requests, pledges, recognition; centres operate medical records, deferrals, results; Telegram, SMS gateways, maps and OneID/MyID are processors | Legal | Section 10 |
| CNF-05, CNF-12, CNF-46, CNF-53, CNF-54 | Category wording; under-collection and waiting periods; PP-348 reading; regular and Faxriy counting | Defaults of [01 §17] | Ministry of Health; RBTC | Parameters and owners' verdicts (BR-4, BR-7, BR-10, section 10) |
| [02 §17] OI-06, OI-18 | Verification timers; level 1 as the document gate | [02 §16.5]; level 1 | SHD-05, DNR-08, GMA-08, DNR-07 with PRV-04; ACC-03 and ACC-07 | Parameters; ACC-07's access configuration |

**Questions for the product owner**

1. **Q-1 PUB-10 check page for confirmations.** Show the document type, the recording centre (or "verified by Bedonor"), the collection date and donation type, the issue date and the status; and let the reader type the holder's surname to get "matches" or "does not match" without the name ever being displayed, so that an edited date or a borrowed code is caught. Recommended: yes. Owner: PUB-10.
2. **Q-2 Standing of a platform-issued confirmation.** Whether employers, universities and centres may rely on it is unverified; BR-16's footer says it repeats a record and is not a statutory certificate. Recommended: keep the footer until legal advises otherwise. Owner: legal with the RBTC.
3. **Q-3 A code for the whole history file?** Recommended: no at MVP, since every line carries a checkable code; revisit with GMA-04 for nominations (V1). Owner: product with PUB-10.
4. **Q-4 Centre-signed confirmations (V1).** When DNR-06 issues a signed donation confirmation, both documents coexist, S2 lists the centre-signed one first, and neither replaces the other. Recommended: yes. Owner: DNR-06.
5. **Q-5 One status vocabulary for documents.** DPR-06 writes "Replaced", GAM-04 Q-9 "superseded". Adopt valid, replaced and no longer valid in PUB-10, with a CFG-07 family `document_status` holding `record_reversed`, `record_corrected`, `record_moved` and `details_reissued`. Recommended: yes. Owner: PUB-10 with CFG-07.
6. **Q-6 Confirmations after account deletion.** Keep type, facts, issue date and status checkable and erase the holder snapshot. Recommended: yes. Owner: ACC-06 with legal.
7. **Q-7 Month-only ordering.** GAM-02 BR-22 sorts such dates as the month's last day, GAM-06 BR-5 as its first. Recommended: first day everywhere; only the order changes. Owner: GAM-02 with GAM-06.
8. **Q-8 Index of shared names.** Add `donor_history.page_size_count`, `donor_history.exports_per_day_max_count`, `donor_history.telegram_sends_per_day_max_count` and the document type `donation_confirmation` to [00 §7]. Recommended: yes. Owner: owner of 00-glossary-and-roles.
9. **Q-9 Visits without a donation.** Listing them neutrally (BR-8) answers the inventory's "attempted or deferred visits"; legal confirms under Health Law 265-I Art. 45. Recommended: list them as BR-8 sets out. Owner: legal with product.
10. **Q-10 Autologous records.** SHD-03 BR-22 shows AUT on hospital staff screens only, while GAM-06 lists such records as not counted. Recommended: show them to the holder under BR-12. Owner: product with legal and SHD-03.
11. **Q-11 Requests to other owners.** Add "Show protected records" to ACC-05's step-up catalogue (ACC-05 BR-27), and have RUL-02 return a per-record waiting-period verdict for BR-10. Recommended: both. Owner: ACC-05; RUL-02.
12. **Q-12 Milestone certificates (answers GAM-04 Q-9 for DPR-04).** They are not per-donation documents: list them in GAM-04 and DPR-06's S1, not in DPR-04. Recommended: as stated. Owner: GAM-04 with DPR-06.
