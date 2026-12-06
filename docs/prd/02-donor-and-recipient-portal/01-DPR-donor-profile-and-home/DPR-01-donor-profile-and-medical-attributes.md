# DPR-01 — Donor profile and medical attributes

| Field | Value |
|---|---|
| Feature ID | DPR-01 |
| Portal | Donor and Recipient Portal (DON) |
| Area | Donor Profile and Home (DPR) |
| Priority | MVP |
| Status | Draft |
| Depends on | ACC-03, LOC-02, SHD-01, SHD-03 |
| Related | Readers: DPR-02, DPR-03, DPR-04, DPR-05, DPR-08, RSP-01, RSP-03, RSP-05, RSP-06, APT-02, APT-07, GAM-02, GAM-03, GAM-05, GAM-06, GMA-01, GMA-03, GMA-08, NTF-05, DNR-01, DNR-08, DNR-09, USR-01; from V1 DPR-06, DPR-09, DNR-06, DEF-08. Writers: DNR-01, DNR-03, DNR-07, USR-02, ACC-06; from V1 DEF-02, DRV-07, ACC-04. Inputs and controls: ACC-01, ACC-05, BOT-01, BOT-04, GAM-01, PRV-01, PRV-02, PRV-03, CFG-06, CFG-07, SAF-02, SAF-03, SAF-05, TRS-01, NTF-01, NTF-03, SHD-08, LOC-01; from V2 BOT-06 |

## 1. Summary

DPR-01 is the donor's own record and the one place that matching, booking, the donor card, recognition and centre desks read to learn who the donor is and what is known about their blood. It holds legal names in Latin and Cyrillic with previous surnames, date of birth, sex, home region, district and optional mahalla, the blood group and RhD at a confirmation level of [01 §8.4], laboratory Kell and extended antigens, the latest weight and height a centre measured, the donor category of Ministry of Health Regulation 2556 (registered 15.01.2014, amended 2016 and 2022) derived from the ledger, donations declared before joining, a work or study place, an optional photo and "donor since". Donors [00 P1, P2, P4] get a four-step setup that asks each item when it is needed and says why. Registrars and physicians [00 P6, P7] get provenance: every field records who stated or confirmed it, centre-confirmed values are locked for the donor, self-edited identity details are re-checked against the document at the desk, and conflicting centre typings lower the confirmation level for every reader without any automated message. DPR-01 owns no lifecycle machine; it holds the inputs that `donor_status`, matching and recognition derive from. Reference platforms: DonorSearch keeps previous surnames and the first-donation year; NHS Give Blood reveals the group only after the first donation; DonorUA limits medical data to group and history.

## 2. Goals and non-goals

- **Goals:**
  - 80% of started setups complete within 24 hours; median active setup time under 3 minutes.
  - Every centre typing of a donor with health-data consent reaches the profile and its readers before the attendance ends.
  - Zero automated messages that state or imply a group conflict, and zero centre values shown to a donor before DPR-05's reveal.
  - Zero group-specific or K-negative matches of a donor with an open conflict; median time from conflict to resolution under 30 days.
  - Fewer than 5 identity corrections per 100 desk check-ins beyond the variants of BR-12 (a) after three months.
- **Non-goals** (owner in brackets): registration, the address name and the registration region (ACC-01, BOT-01); PINFL, documents, identity levels and `desk_checked` (ACC-03; ACC-04 from V1); availability, second, study, work and temporary locations and willing types (RSP-06); public display and its toggles (DPR-08); status, dates and the home screen (DPR-02, RUL-02); the card (DPR-03); history and documents (DPR-04); self-reported donations (GAM-01); the reveal and the blood-group certificate (DPR-05); results and trends (DPR-07, V1); benefit documents (DPR-06, V1); recording typings, measurements, results and deferrals (DNR-03, DEF-01; DEF-02 from V1); the desk lookup and walk-in records (DNR-01); the staff donor record (DNR-09); imports (DNR-07); consent capture and texts (PRV-01, PRA-01); staff visibility (PRV-02); corrections and deletion (ACC-06); reviews and merges (USR-02); under-age accounts (ACC-01); geography and mahalla suggestions (SHD-01); group value sets and notation (SHD-03, LOC-01); transliteration (LOC-02); photo review queues (SAF-05, TRS-01); rollout flags (CFG-06); dependant profiles (DPR-09, V1); the rare-donor registry (DEF-08, V1).

## 3. Users and roles

| Role | What the role does in DPR-01 | Basis |
|---|---|---|
| `donor` | Own profile: setup, view, edit self-sourced fields, self-declare a group while no centre value exists, photo, previous surnames, waitlist, correction requests | [00 §4.6 M07] own; [00 §4.1] rule 9 |
| `guest`; `requester` | Nothing until registered; any account holder, a requester included, may start a profile (BR-1) | — |
| `centre_registrar` | At check-in (DNR-01) compares identity fields with the document and confirms or updates them (BR-12); records home and work as the person states them | M07 full; M14 |
| `centre_nurse` (proposed, [00 §6.2] PR-2) | Reads within PRV-02 scope; writes express typing and measurements through DNR-03 | M07 read; M18 |
| `centre_physician` | As `centre_nurse`; records conflict disclosure and resolution (BR-20, BR-21) | M07 read; M18 |
| `centre_lab` | No DPR-01 rights; sees Kell and antigens in DNR-09; writes laboratory typings through DEF-02 from V1 | M07 none; M15; M22 |
| `centre_coordinator`, `centre_admin` | Read within PRV-02 scope, never Kell or antigens (DNR-09 BR-9); `centre_admin` receives conflict escalations (BR-21) | M07 read |
| `support_agent` | Reads non-medical fields; receives correction requests and routes them to ACC-06 | M07 read; note M57 |
| `platform_moderator` | Reviews, declines and removes photos (SAF-05, TRS-01) | M44 |
| `platform_admin` | No profile editing; decides USR-02 reviews and merges, whose outcomes may apply document-evidenced values (BR-11, BR-32) | M43 |
| `compliance_officer` (proposed) | Executes ACC-06 corrections and deletions by hand at MVP (BR-11); handles access requests (BR-37) | M57 |
| `system` | Derives category and "donor since", writes centre values, opens conflicts, recomputes readers, sends notices | — |
| Other roles | None: `org_lead`, `hospital_dept_user`, `centre_inventory`, `centre_moderator`, `regional_coordinator`, `super_admin`; `platform_analyst` sees aggregates only | M07 none |

Staff see only the fields PRV-02 gives their role and scope, every read is audited [00 §4.7 SG-13], and nobody acts on their own profile [00 §4.7 SG-2]. Personas: [00 P1], [00 P2], [00 P4], [00 P6], [00 P7], [00 P9], [00 P10].

## 4. User stories

1. As a first-time donor [00 P1], I want a setup that skips my PINFL and says why each item is needed, so that I can plan my first visit today.
2. As a first-time donor who does not know my group [00 P1], I want "I don't know" to be a normal answer, so that I am not pushed into guessing.
3. As a student living in Samarqand who grew up in Surxondaryo [00 P1], I want to give the place I live now as my home, so that I see nearby centres; my second location belongs to RSP-06.
4. As a donor who registered in the bot [00 P1], I want my chat answers carried over, so that I do not type them twice.
5. As a regular donor with a maiden name on old certificates [00 P2], I want my previous surname kept, so that those certificates still match.
6. As a mother who first posted a request for her child [00 P4], I want to become a donor from the same account.
7. As a registrar [00 P6], I want details changed since the last desk check marked, so that I confirm them from the document in one step.
8. As a physician [00 P7], I want conflicting typings flagged to me and kept silent to the donor, so that I talk to the donor first, and I want to record the standing result after a new typing.
9. As a support agent [00 P10], I want to route a correction of a locked detail to its owner, so that I never edit medical data.
10. Unhappy paths: a 17-year-old sees the date from which they can register; a person in a region not yet open is told when it opens; a donor whose district was split is asked once to choose again; a donor who withdraws health-data consent sees centre medical values leave the profile.

## 5. How it works

### 5.1 Entry points

| Entry | Opens |
|---|---|
| "Become a donor" at the end of ACC-01 registration (S8) or on the home of an account without a profile | Setup, pre-filled (5.2) |
| A donor action on an incomplete profile: booking (APT-02), walk-in intent (APT-07), pledge (RSP-03), donor card (DPR-03); a typing-card claim from V1 (DRV-07) | Inline completion, then the action (BR-5) |
| BOT-01's "Complete profile", bot deep links, poster and request QR codes | Mini app at the first missing step (BOT-04) |
| "My profile" on the web and in the mini app; banners and notices (section 9) | Profile screen or the field concerned |
| A claimed centre record: in-app (DNR-07) or at the desk (DNR-01) | Filled fields (BR-35) |
| Check-in (DNR-01) and screening (DNR-03); laboratory results (DEF-02) and typing events (DRV-07) from V1 | Desk confirmation and centre writes (BR-12, BR-16) |
| USSD registration from V2 (BOT-06) | Setup questions in USSD |

### 5.2 Main flow

Setup on the web or in the mini app by a signed-in account holder without a profile:

1. The holder taps "Become a donor". BR-1 is checked and setup opens pre-filled with the registration values (the profile exists from the first saved step): given name, date of birth and region from ACC-01, plus the district when BOT-01 asked it. Pre-filled values are suggestions; once saved their source is `self`.
2. Step 1, "Where do you live?": region, district and optional mahalla from SHD-01 pickers searchable in both scripts ("Why we ask: to show centres and needs near you"). A region where donor registration is not open shows the waitlist (BR-3) and setup stops there.
3. Step 2, "Your name as on your ID card": surname, given name and optional patronymic, typed in either script; LOC-02 shows the other script to confirm or edit (BR-6, BR-7).
4. Step 3, "Date of birth and sex, as on your document" ("used to work out when you can donate; the centre checks your document"). BR-2 runs on "Next".
5. When the last BR-4 field saves (normally on step 3), the profile is complete: the account gains the `donor` role, readers recompute (BR-31) and the home screen (DPR-02) opens, offering step 4.
6. Step 4, optional, "What you already know": ABO and RhD, each defaulting to "I don't know" (BR-16), and "Have you donated before joining Bedonor?" with No, Yes and Not sure; Yes asks a count band and the first year and offers GAM-01 for the latest donation (BR-26).
7. Each step saves on "Next" and shows "Saved" only after the save commits; a failed save shows "Not saved. Try again" with the entries kept on screen (BR-5).
8. Never during setup, only when needed: work or study when a document needs an addressee (DPR-06, V1) or from "My profile"; previous surnames when a surname changes or a GAM-01 upload shows another surname; the photo from "My profile"; the PINFL when ACC-03 gates an action.

### 5.3 Alternative flows

- **A1 Desk confirmation.** At every check-in of an account holder the registrar compares the identity fields with the document under BR-12, while ACC-03 BR-13 records the PINFL and `desk_checked`; home and work are updated as the person states them. Express typing and measurements are written during `attendance.in_screening` [02 §7.1], laboratory values on `donation_processing.lab_cleared` from V1 [02 §7.3].
- **A2 Inline completion.** An action on an incomplete profile opens the missing steps in a sheet and resumes with its inputs, or opens the waitlist in a region not open (BR-5).
- **A3 Claimed centre record.** A desk-created walk-in record (DNR-01) or a legacy import claimed with `consent.record_claim` (DNR-07) fills the profile under BR-35.
- **A4 Waitlist.** "Tell me when it opens" records one entry for the region; requests, the self-check (ELG-01) and public pages stay available; one notice follows when CFG-06 opens donor registration there (section 9). Choosing another region first asks "Do you live or study there?".
- **A5 Bot registration.** BOT-01 asks given name, date of birth, region and district in chat, which answers BOT-01 Q5 (yes, the bot asks the district); "Complete profile" opens the mini app at step 2 with these filled.
- **A6 No smartphone.** The registrar may help the person register on their own phone; otherwise the person stays a centre record (DNR-01) until they register and claim it; dependant profiles from V1 (DPR-09); USSD from V2 (BOT-06).
- **A7 Editing and corrections.** The donor edits self-sourced fields within BR-8, BR-10 and BR-14; a locked field's "Ask for a correction" opens ACC-06 pre-filled with the field and its source (BR-11).
- **A8 Group conflict.** BR-19 opens it, BR-20 keeps it silent, BR-21 resolves it after a new typing.
- **A9 State data (V1).** A OneID or MyID result replaces and locks the identity fields (BR-13).

### 5.4 States and transitions

DPR-01 owns no machine of `02-lifecycles` and adds no state or transition ([00 §5.5] RF-3). It reacts to these:

| Machine state or transition | DPR-01 behaviour |
|---|---|
| `account.active` with flags `restricted`, `identity_review`, `merge_proposed`, `legal_hold` [02 §10.1] | Full use; `identity_review` locks the fields under review; `restricted` blocks only what its sanction lists |
| `account.locked`, `account.suspended`, `account.banned`, `account.pending_deletion`, `account.deleted`, `account.deceased` (V1), `account.merged` | BR-33; merges BR-32 |
| `identity_level.level_0`, `identity_level.level_1`, `identity_level.level_2` (V1), `identity_level.under_review`; flag `desk_checked` [02 §8.4] | BR-10 to BR-13; identity fields locked under review (ACC-03 BR-18) |
| `attendance.in_screening` [02 §7.1] | Express typing and measurements written (BR-16, BR-23) |
| `donation_processing.lab_cleared`, `donation_processing.lab_reactive` (V1) [02 §7.3] | Laboratory level; result R-12 opens a conflict (BR-19) |
| `donation: → verified`, `donation: verified → reversed` [02 §7.2] | Category and "donor since" recomputed (BR-25, BR-27) |
| `phone_verification.dormant`, `phone_verification.marked_foreign`, `telegram_link.broken` [02 §10.2] | Personal notices wait (E-24) |
| `badge_award: → revoked` [02 §12.1] | Requested silently for conflicts (BR-19, BR-20) |
| `donor_status` [02 §8.1] | Recomputed by DPR-02 when date of birth, sex or identity level change ([02 §8.1.2] invariant 2) |

Statuses that DPR-01 keeps on the profile (feature attributes, not lifecycle machines; OQ-10 proposes indexing the conflict record):

| State | Meaning | Allowed transitions | Who/what triggers | Side effects |
|---|---|---|---|---|
| Profile "Incomplete" | A step saved, a BR-4 field missing | → "Complete" | `donor`; `system` on a claim (BR-35) | Inline completion (BR-5); setup reminder (section 9) |
| Profile "Complete" | BR-4 fields present | None; `needs_update` and `needs_check` never undo it (BR-15) | — | `donor` role; readers recompute (BR-31) |
| Conflict "Open", flag "donor told" | Centre results differ (BR-19); the flag records date, physician and channel of disclosure | → "Resolved"; → "Closed by correction" | `system` opens; `centre_physician` sets the flag | Lowered level, silent revocations, physician Task (BR-19, BR-20) |
| Conflict "Resolved" | A physician recorded the standing value and its basis typing | Terminal; a later differing result opens a new conflict | `centre_physician` (BR-21) | Readers recompute |
| Conflict "Closed by correction" | A removal left one centre value (BR-22) | Terminal | `system` | Readers use the remaining value |

### 5.5 Screens and key UI elements

- **Setup wizard:** four steps, progress bar, a "Why we ask" line per step, pickers, inline errors; a loading failure shows "Lists could not load. Try again" and saves nothing.
- **Waitlist:** "Bedonor does not register donors in REGION yet", "Tell me when it opens" or "Leave the waitlist", links to ELG-01, public pages and requests. **Under-age:** "You can register as a donor from DD.MM.YYYY", BR-2's confirmation question, links to PUB-02 and the requester path.
- **My profile:** Personal, Home, Blood group and medical details, Donation background, Work or study, Photo; source chips ("You entered", "Confirmed at CENTRE on DATE", "From CENTRE's records", "From OneID" from V1, "Derived from Latin"); "Ask for a correction" on locked fields; banners for missing fields, `needs_update` ("Your district has changed. Please choose again"), `needs_check` ("Please check your district") and the desk re-check ("Your centre will check these details at your next visit"); empty fields "Not added yet"; "Could not load your profile. Try again".
- **Medical details** (behind ACC-05's health protection, BR-24): ABO and RhD in LOC-01 BR-18 notation with the [01 §8.4] label ("Not confirmed", "Typed at a centre (express test)", "Confirmed by laboratory"); Kell and antigens when known ("Confirmed by laboratory", "Phenotype confirmed"); latest weight and height with date and centre; "Being re-checked by your centre" (BR-20); empty: "Not known yet: your centre checks it at your first visit".
- **Photo:** upload or camera, square crop, "Waiting for review", "Replace", "Remove" (BR-29). **Previous surnames:** list with an optional "until" year, "Add", "Remove" ("Used to verify a past donation" when locked, BR-8).
- **Staff block** (in DNR-01 and DNR-09): sources, "Changed since last check", "Desk re-check due", ACC-03 PINFL warnings, "Retyping needed", measurements with the TS-03 reminder, category default, declared past donations "as the donor told us".
- **Conflict panel** (in DNR-09, physicians of involved centres only): the differing results with centre, date and method; "Record that the donor was told" (in person, or by phone after an identity check); "Record the standing result" (value, basis typing, note).

Channel matrix [00 §5.2], MVP unless marked:

| Step | Web | Telegram bot | Telegram mini app | SMS | Desk |
|---|---|---|---|---|---|
| Entry: start setup, open profile | Complete | Handoff → mini app (BOT-01 "Complete profile") | Complete | None; USSD from V2 (BOT-06) | Assisted (registration on the person's phone, A6) |
| Identification of the person | Complete (ACC-01, ACC-02) | Complete (linked chat) | Complete (launch data, BOT-04) | None | Assisted (identity document, DNR-01) |
| Home, names, birth date, sex | Complete | Partial: given name, birth date, region and district at BOT-01 registration; Handoff → mini app for the rest | Complete | None; USSD from V2 (BOT-06) | Assisted (confirmation from the document, BR-12) |
| Waitlist | Complete | Handoff → mini app | Complete | Notify (opening notice) | None |
| Self-declared group, past donations | Complete | Handoff → mini app | Complete | None | None (the centre types the group) |
| Medical details | Complete behind health protection | None (no values in chat, BR-24) | Complete behind health protection | None | Assisted (in person) |
| Work, photo, previous surnames | Complete | Handoff → mini app | Complete | None | Partial: work and a new surname only |
| Ask for a correction | Complete (ACC-06) | Complete (ACC-06 bot route) | Complete | None | Assisted (document in hand, BR-12) |
| Group conflict disclosure | None | None | None | None | Assisted only (in person, or by phone after an identity check) |
| Profile notices (section 9) | Partial: inbox from V1 (NTF-04) | Notify | Partial: inbox from V1 | Notify (GSM-7 Latin) | None |
| Recovery when a step fails | Complete ("Not saved", saved steps kept) | Complete (deep link to the first missing step) | Complete | None | Assisted |

## 6. Business rules

Rule numbers are stable identifiers cited by ACC-01, ACC-03, SHD-01, SHD-03, DNR-09, DRV-07, USR-01, USR-02, GMA-01, GMA-03, GMA-08, GAM-06, DPR-06 and BOT-06; rules added in this revision take the next free numbers within their topic group.

**Profile and setup**

- **BR-1 One profile per account.** An account holds at most one donor profile, created only by its holder while the account is `account.active` (with or without flags, also under `identity_level.under_review`, ACC-03 G-2) and holds a version of the ordinary-data consent [00 §2.12 Ordinary-data consent] that PRV-01 accepts for profile data; otherwise PRV-01's re-consent runs first. Nobody creates a profile for someone else: desks create centre records (DNR-01), and from V1 proxies create dependant profiles, which are not accounts and follow these rules (DPR-09).
- **BR-2 Age.** No save or edit may leave an age below `eligibility.age.min_years` [01 §4.1], a legal hard stop ([01 §1.5] L1; Law 402-II "On donation of blood and its components" (2002, last amended 30.12.2025) Art. 9; Regulation 2556 Art. 6), counted for today in Asia/Tashkent with 29 February birthdays on 1 March [01 §1.4 R-DATE-01, R-DATE-04]. An under-age date shows the opening date and asks once "Is this date correct?"; a confirmed one is not saved and starts ACC-01 BR-15 (identity review, donor actions refused, closure through ACC-06 for a confirmed minor), as does a desk document or, from V1, state data showing a minor. Upper age limits never block setup; they act through `donor_status.age_limit_reached` (DPR-02; CNF-18).
- **BR-3 Regional gate.** Setup completes only in a home region where CFG-06 has opened donor registration ([02 §9.1.2] invariant 2; [00 §2.15 Regional rollout]); otherwise the person may join the waitlist (one entry per account, changeable or removable). After setup the home may move to a region not yet open, after the notice "Centres in REGION may not be connected to Bedonor yet". Closing a region never makes profiles incomplete ([02 §1.6] R-7).
- **BR-4 Complete.** Surname and given name in both scripts (BR-6), date of birth, sex, region and district; every other field is optional.
- **BR-5 Saving and gated actions.** A step shows "Saved" only after it commits. Matching (RSP-01) and request alerts (RSP-05) consider only complete profiles. Booking (APT-02), walk-in intents (APT-07), pledges (RSP-03), the donor card (DPR-03) and, from V1, typing-card claims (DRV-07) open inline completion and then resume with their inputs; in a region not open the waitlist opens instead and the action does not resume.
- **BR-34 No profile-only deletion.** At MVP a donor stops by switching availability off (RSP-06) or deletes the account (ACC-06). Photo, work, mahalla, the past-donation answer, the self-declared group and unused previous surnames can be cleared in the profile; other fields change only through ACC-06 (OQ-12).

**Identity fields**

- **BR-6 Two scripts.** The Latin form of a name part is its spelling on the identity document. A part typed in one script gets a LOC-02 form in the other, which the person confirms or edits; it stays marked "derived" until edited or desk-confirmed. If LOC-02 returns nothing, the typed form is copied, marked "not transliterated", and counts for BR-4. Both forms and previous surnames feed cross-script search (USR-01, DNR-01) and certificate matching (DNR-08, GMA-08).
- **BR-7 Name characters.** Each part has 1 to `donor_profile.name_part_max_length` characters, at least one a letter: Latin letters including Uzbek (1995 and 2026 forms [03 U9]), Karakalpak and other diacritic letters; Uzbek, Karakalpak and Russian Cyrillic letters; spaces, hyphens and apostrophe forms stored as LOC-01 BR-20 prescribes. Digits, emoji, links and other symbols are refused ("Use letters only"); Latin and Cyrillic never mix in one part, and Cyrillic look-alikes in a Latin part are offered as Latin. Spaces are trimmed and collapsed; all-capitals entries show in title case. The patronymic is optional and never parsed ([03 §8], [03 U10]).
- **BR-8 Previous surnames.** A surname replaced by the donor or at the desk joins the previous surnames with an optional "until" year; the donor may also add one. At `donor_profile.previous_surnames_max_count` the donor must first remove an unused entry, while desk and merge additions (BR-12, BR-32) push the oldest unused entry into a staff-only history that matching ignores. An entry on which DNR-08, GMA-08 or GAM-06 accepted a document is "used" and cannot be removed. An entry equal to the current surname is ignored.
- **BR-9 Sources and locks.** Each identity field (each name part per script, date of birth, sex) records its source with date, centre and site: `self`; `desk` (compared or recorded from the document by a registrar, including desk-created walk-in records); `centre_record` (a claimed legacy import, DNR-07); `state` (V1, ACC-04). Any source but `self` locks the field for the donor. Home and work record a source but never lock.
- **BR-10 Self-corrections.** After setup, date of birth and sex each allow `donor_profile.identity_self_corrections_max_count` self-corrections, then offer the routes of BR-11. At `identity_level.level_1` each self-edit of surname, given name, date of birth or sex sets "desk re-check due", which gates nothing and clears under BR-12. A date of birth or sex disagreeing with the PINFL as [03 §4] describes (ACC-03 BR-4) prompts once, saves and sets "desk re-check due"; nothing is derived from the PINFL below level 2 [03 U1].
- **BR-11 Who changes locked values.** No staff or platform role has an edit control on the profile. A locked identity value changes only at the desk (BR-12), by a USR-02 decision applying document-evidenced values (ACC-03 BR-20 (b)), by an ACC-06 correction that `compliance_officer` executes with the evidence recorded, or from V1 by state data (BR-13). A centre medical value changes only through its recording centre, operator of medical records (`OD-14` default): ACC-06 routes the request there and a `centre_physician` acts under BR-21 or BR-22. If that centre is closed, the request waits with `compliance_officer` and the value stays until a connected centre records a new typing (BR-18, BR-19).
- **BR-12 Desk confirmation.** At every check-in of an account holder (DNR-01) the registrar compares surname, given name, patronymic, date of birth and sex with the identity document; the visit always runs on the document's identity (Regulation 2556 Art. 12; [02 §8.4.2] invariant 6).
  - (a) Applied at once as locked `desk` values: script, apostrophe, case, 1995 or 2026 spelling and LOC-02 Russian-spelling variants; a missing or restyled patronymic; a different sex; a new surname when the given name and birth date match, the person confirms a name change and, at level 1, the PINFL (or non-citizen key document) is the same, the old surname joining the previous surnames.
  - (b) A different birth date with names matching under (a): profile unchanged; `account.identity_review` [02 §10.2.3] with a USR-02 Task (ACC-03 BR-13 (b); OQ-7).
  - (c) At `identity_level.level_1`, a different PINFL or key document, or a surname or given name differing beyond (a): `identity_level: level_1 → under_review` with `identity_details_mismatch` (ACC-03 BR-13 (b)); profile unchanged.
  - (d) At `identity_level.level_0`, names differing beyond (a): nothing is recorded on the account or profile and the visit is not attached to them (ACC-03 BR-13 (a)).
  - (e) Under `identity_level.under_review`: only "matches" or "does not match" is recorded as USR-02 evidence (ACC-03 BR-13 (c)).
  A confirmation clears "desk re-check due" and "changed since last check". Staff never confirm their own profile [00 §4.7 SG-2]. The donor is told once per check-in (section 9).
- **BR-13 State data (V1).** Names, birth date and sex imported at `identity_level.level_2` replace declared values with source `state` and lock [02 §8.4]; during an ACC-04 review the old values stay; after `identity_level: level_2 → level_1` they stay locked until re-verified or desk-confirmed.
- **BR-35 Values from claimed records.** A claimed centre record (desk-created walk-in record, DNR-01; legacy import, DNR-07) fills empty identity fields with source `desk` or `centre_record`. A `self` field differing only by BR-12 (a) variants takes the record's spelling and source; a different surname joins the previous surnames; any other difference keeps the profile value and sets "desk re-check due". Claims never overwrite `desk` or `state` values. Medical values follow BR-16 and BR-17.

**Home**

- **BR-14 Home location.** Region, district and optional mahalla are nested SHD-01 codes (SHD-01 BR-10): never a street, house or postal code [03 §7], never inferred from the PINFL, phone, Telegram language or a donation site (SHD-01 BR-23). A district change clears a mahalla outside it. Each change keeps the previous unit with its effective date, which GMA-03 BR-6 reads. Beyond `donor_profile.home_changes_max_count` region or district changes within `donor_profile.home_changes_window_days` (setup, a first mahalla and SHD-01-driven moves not counted), changes are refused until the date shown. Other locations are RSP-06's, which reads this home as the default; a person living abroad keeps a home in Uzbekistan and uses RSP-06 availability.
- **BR-15 Geography changes** (SHD-01 BR-15). Renames, respellings and corrections change nothing. A retirement into one successor moves the field with the in-profile note "Your district is now DISTRICT" and no message. After a split the field keeps the retired district flagged `needs_update`: readers use its current equivalents (SHD-01 BR-29), one-place displays their common parent, and the donor gets one "Choose your district again" message and a banner until they choose. After a carve-out a `needs_check` banner, without a message, asks the donor to check. A mahalla retired without successor leaves "Mahalla not set".

**Blood group and medical attributes**

- **BR-16 Writers.** The donor may self-declare ABO and RhD (each known or "I don't know") only while no centre value is on the profile; adopting a typing card's group (DRV-07 BR-14 (b)) is a self-declaration. Centre values come from express typing at a visit (DNR-03) and, from V1, at typing events (DRV-07), shown as "express-typed, not donation-confirmed" [00 §2.4 Express typing]; from laboratory typing (DEF-02, V1); and at MVP from claimed imports whose centre marked a laboratory typing (OQ-1). A centre group result is written only with both ABO and RhD read. Kell and antigens (SHD-03 BR-19) come only from laboratory typings: one gives "Confirmed by laboratory", two matching ones on different donations "Phenotype confirmed" (CNF-45). Only visits and records attached to this account (DNR-01, DNR-07) write here.
- **BR-17 Consent.** Centre medical values (group, Kell, antigens, measurements) enter the profile only while the donor holds an active health-data consent [00 §2.12 Health-data consent] (`consent.health_data`, PRV-01, `OD-09`) or, for a typing-event result from V1, DRV-07's result-limited consent. Values recorded without it stay with the centre and enter once the consent is given.
- **BR-18 Equal results and self-declared values.** An equal centre result raises the level when its method ranks higher (BR-19), otherwise it refreshes only the source date. Weak or partial D is stored RhD-positive ([01 §8.2] R-13). A centre result replaces a differing self-declared value without a conflict and archives it; what the donor sees follows BR-36.
- **BR-19 Conflicts.** Methods rank self-declared, then express, then laboratory. A centre result differing from the profile's centre value for ABO, RhD, Kell or an antigen opens a conflict when its method ranks at or above that value's method ([01 §8.2] R-12; DRV-07 BR-10 (c)). A differing lower-method result (express against laboratory) changes nothing and tasks the recording centre's physicians with "Express result differs from the laboratory group" (DRV-07 BR-10 (d); CNF-45). Results differing during an open conflict join it as evidence. An open conflict:
  - overwrites neither value and keeps both with centre, date and method;
  - gives every reader the lowered level ([01 §8.4] R-GRP-01): for ABO and RhD the earlier value as self-declared with "Retyping needed"; for Kell or an antigen, "unknown";
  - excludes the donor from group-specific and, for Kell, K-negative matching (RSP-01), while "any" requests still reach them;
  - silently revokes group badges ([02 §12.1.2] invariant 3; GMA-01 BR-13) and the blood-group certificate (DPR-05), re-signs the card payload (DPR-03) and hides any public group (DPR-08);
  - tasks the `centre_physician` holders of the centre that recorded the newer result (for a typing event its medical lead, DRV-07), visible to every involved centre's physicians.
  Deferral TS-11 [01 §5.3] stays the physician's decision through DEF-01 [00 §4.7 SG-1].
- **BR-20 Silence and the donor's view.** No automated message of any class, badge and document notices included, states or implies a conflict ([00 §5.1] human contact only; [01 §8.3] N-01). Until a `centre_physician` of an involved centre records that the donor was told (in person, or by phone after an identity check), the donor's screens and visible card keep the last disclosed group, level, badges and certificate; then they show "Being re-checked by your centre". DEF-01's TS-11 notice, which never gives the reason, is DEF-01's.
- **BR-21 Resolution.** Only a new typing resolves a conflict: a repeat typing at a visit (DNR-03) or, from V1, a confirmatory laboratory typing (DEF-02) (OQ-2). A `centre_physician` of an involved centre (any centre recording a typing during the conflict becomes involved) records the standing value, which must equal that typing, and the basis. The level becomes the highest method among the results agreeing with it; the rest are kept as superseded. The first committed resolution wins ([02 §1.6] R-4). Readers recompute; badges and the certificate follow GAM-03 and DPR-05; a changed value reaches the donor's screens only after "donor told". After `donor_profile.conflict_escalation_working_days` the Task is copied to the recording centre's `centre_admin` and, from V1, to CTR-03.
- **BR-22 Erroneous values.** A centre value entered in error is removed under its record's correction rules: an attendance correction ([02 §7.1.2] invariant 4: after the close-out a coded reason and a second approver), a DEF-02 correction (V1), a DRV-07 void (V1, DRV-07 BR-16) or a DNR-07 rollback. Readers get the previous value and level at once, an archived self-declared value included; a conflict left with one centre value is "Closed by correction". If the donor had seen the removed value (BR-36), their screens keep it until a physician records that the donor was told or the record's owner sends the only automated text allowed, the `health`-class neutral "please contact your centre" ([00 §5.1]); then they show the current value.
- **BR-23 Measurements.** Weight and height come only from DNR-03 (the latest of each with date and centre; history in DPR-07, V1); the donor never enters them. At or below `eligibility.weight.min_kg` or `eligibility.height.min_cm` [01 §4.2] staff see the TS-03 reminder [01 §5.3] (Regulation 2556 Arts. 24, 44; CNF-06); DPR-01 decides nothing medical.
- **BR-24 Health class.** Group values of any level, Kell, antigens, measurements and conflicts are `health`-class [00 §5.1]: shown only on authenticated web and mini-app screens behind ACC-05's health protection, in person at the desk and to staff as PRV-02 allows; never in bot, SMS, email or voice bodies or share cards; public only for the group through DPR-08's toggle. Setup step 4 takes a self-declared group without the protection; showing a saved value needs it.
- **BR-36 First disclosure.** A donor's first centre group value reaches their own screens only through DPR-05's reveal; until then they keep the previous display ("Not known yet", or the self-declared value with "Not confirmed") while readers already use the centre value. Kell, antigens, later level raises and measurements show at once. A value is disclosed once the donor's screens showed it.

**Background, category, work, photo**

- **BR-25 Category.** Derived, never entered, from the basis and type of the latest verified allogeneic record that is centre-recorded or a claimed import ([01 §2.3] R-CAT-01; Regulation 2556 Arts. 1, 11, 15; SHD-03 BR-26): "Free" or "Paid" (never "active" [00 §2.17]) with "whole-blood donor", "plasma donor" (plus "immune" or "isoimmune" when flagged) or "blood-cell donor". Autologous and certificate-verified records are skipped, a reversal recomputes it, and without such a record it reads "Not recorded yet". It is DNR-01's check-in default; "replacement" and "reserve" never appear (CNF-05).
- **BR-26 Declared past donations.** Advisory (L4, [01 §1.5]): they create no ledger record and change no count, status, date, `first_time` flag or questionnaire variant ([02 §8.1]; OQ-9). Staff see the answer and band "as the donor told us"; GAM-06 shows the band as a reminder; only GAM-01 entries affect dates and recognition ([02 §8.2], [02 §7.5]).
- **BR-27 Donor since.** The year of the earliest `donation.verified` allogeneic record of any basis or source [02 §7.2], recomputed after a reversal or merge and absent before any. A declared earlier first year shows only to the donor, "as you told us".
- **BR-28 Work or study.** Optional type (employer, educational institution, military or law-enforcement service, not stated) and, except for the military or law-enforcement type, a name of 2 to `donor_profile.work_name_max_length` characters (letters of either script, digits, spaces and . , - ' " ( ) № #; no links, phone numbers or email addresses). Unverified at MVP, never a matching gate and never public, it pre-fills the employer certificate addressee (DNR-06, DPR-06, V1; Law 402-II Art. 20; Labor Code ZRU-798 Art. 283) and links to ACC-09 organisations from V1. A registrar may record it as stated (source `desk`, not locked).
- **BR-29 Photo.** One optional JPEG, PNG, WebP or HEIC photo of at most `donor_profile.photo_max_size_mb` with a shorter side of at least `donor_profile.photo_min_side_px`, not animated, cropped square and stored without location and device metadata. The donor sees it at once with "Waiting for review"; it is public only after approval in SAF-05's review queue and DPR-08's toggle; a replacement is reviewed again; the donor may remove it any time. It never appears on centre staff screens (DNR-01, DNR-09) and is never used to identify anyone ([02 §8.4.2] invariant 6). A `platform_moderator` declines or removes it, on review or after a report (SAF-02, TRS-01), with a CFG-07 `review_outcome` code such as `minor_in_photo`, `impersonation`, `offensive_content` or `personal_data_exposed`; declined and removed photos are deleted at once.

**Readers and account events**

- **BR-30 Never public.** PINFL, document data, exact birth date, sex, patronymic, previous surnames, work or study, category, measurements, Kell and antigens, sources, conflicts, declared past donations, the desk re-check marker and unapproved photos. Legal names appear publicly only as the DPR-08 display name, the group only through DPR-08's toggle and places only as DPR-08 and GAM-05 scopes allow; GMA-03 may filter lists by sex and age band under its own rules.
- **BR-31 Recompute.** Changes of birth date, sex, identity level, group, Kell, home or health-data consent make readers recompute at once ([02 §8.1.2] invariant 2; RSP-01, RSP-06, DPR-02, DPR-03, DPR-05, GAM-03, GAM-05, NTF-05). While sex is neither state-verified nor desk-confirmed, donor-facing dates use the stricter female values ([01 §3.1] R-INT-08; [02 §8.2] rule 6).
- **BR-32 Merges** (USR-02 BR-24 and its section 7 E). Identity fields: `state` (V1) over `desk` or `centre_record` over `self`, and between equal sources the value the case evidence confirmed. Previous surnames combine newest first under BR-8. Home and work: the survivor's where set. Centre medical values beat self-declared ones, equal ones merge at the higher level and differing ones open a silent BR-19 conflict; the merged account's self-declared group is archived. Photo: the survivor's, else the merged account's. Waitlist entries combine.
- **BR-33 Account states** ([02 §10.1], [02 §15.2]). `account.locked`: nothing changes. `account.suspended`: view only, plus correction requests and photo removal; public traces hidden. `account.banned`: no profile screens, only data rights. `account.pending_deletion`: view only, public traces hidden and restored on cancellation. `account.deleted`: profile erased or anonymised under ACC-06; centre records stay (Regulation 2556 Art. 17). `account.deceased` (V1): frozen, without public traces (USR-09). `account.merged`: BR-32. Centre writes continue until deletion. Withdrawing the health-data consent (PRV-01, ACC-06) removes centre medical values from the profile and readers, shows "Not known yet" and re-enables self-declaring, while centres keep their records; withdrawing DRV-07's result-limited consent (V1) removes only what rests on it. Withdrawing the ordinary-data consent follows ACC-06 deletion.
- **BR-37 Data rights during an undisclosed conflict.** An access or export request (ACC-06; PRA-02 from V1) about a donor whose conflict lacks "donor told" is answered within the statutory term, but `compliance_officer` first asks a physician of an involved centre to contact the donor; conflict values are released after "donor told" or when the term would otherwise lapse (OQ-15).

**Configurable parameters**

| Parameter | Default | Rule | Who can change |
|---|---|---|---|
| `eligibility.age.min_years` [01 §4.1] | As [01 §4.1] | BR-2 | Rule profile: RUL-01 seed; `platform_admin` through CFG-01 from V1 after medical sign-off |
| `eligibility.weight.min_kg`, `eligibility.height.min_cm` [01 §4.2] | As [01 §4.2] | BR-23 | As above |
| `donor_profile.name_part_max_length` | 60 characters | BR-7 | `platform_admin` by configuration release (seeded configuration [00 §2.15]; no editor) |
| `donor_profile.work_name_max_length` | 150 characters | BR-28 | As above |
| `donor_profile.previous_surnames_max_count` | 5 | BR-8, BR-32 | As above |
| `donor_profile.identity_self_corrections_max_count` | 1 each for date of birth and sex | BR-10 | As above |
| `donor_profile.home_changes_max_count`; `donor_profile.home_changes_window_days` | 2; 30 days | BR-14 | As above |
| `donor_profile.photo_max_size_mb`; `donor_profile.photo_min_side_px` | 5 MB; 200 px | BR-29 | As above |
| `donor_profile.setup_reminder_hours` | 24 hours | Section 9 | As above |
| `donor_profile.conflict_escalation_working_days` | 10 working days of the recording centre (ONB-05, CFG-03 calendar) | BR-21 | As above, with RBTC agreement |

`donor_profile.*` values are feature configuration, neither rule-profile nor lifecycle values ([00 §5.5] RF-2); OQ-16 proposes them for the index of shared names.

## 7. Data

| Field | Type | Required | Validation / allowed values | Notes (PII? visible to whom?) |
|---|---|---|---|---|
| Surname, given name (Latin; Cyrillic) | Text per script with marker typed, derived or not transliterated | Yes | BR-6, BR-7 | Personal. Self; centre staff in PRV-02 scope; support; public only through a DPR-08 display name |
| Patronymic (both scripts) | Text | No | BR-7 | Personal. Self, centre staff, support |
| Previous surnames | List: both scripts, optional "until" year, "used" flag, source; staff-only history beyond the cap | No | BR-8 | Personal. Self, centre staff, support |
| Date of birth | Date DD.MM.YYYY | Yes | Real date, not in the future, age at most 120 as in ACC-01; BR-2 | Personal. Self, centre staff, support |
| Sex | Enum: male, female, as on the document | Yes | BR-10, BR-12 | Personal. Self, centre staff |
| Source per identity field | Enum `self`, `desk`, `centre_record`, `state` (V1); date; centre; site | System | BR-9 | Donor sees a chip; staff see all |
| Desk re-check due; changed since last check | Flags with date and fields | System | BR-10, BR-12 | Staff; the donor sees a neutral banner |
| Self-corrections used | Count per field | System | BR-10 | Self, staff |
| Region; district; mahalla | SHD-01 codes (SHD-01 BR-3, BR-10) | Yes; yes; no | BR-14 | Personal. Self, centre staff, support; public only as DPR-08 and GAM-05 scopes |
| Home flags | `needs_update`, `needs_check` | System | BR-15 | Self (banner), staff |
| Home history | Units with effective dates and source | System | BR-14 | Staff; GMA-03; aggregates |
| Waitlist entry | Region (ISO 3166-2), date, channel | No | One per account; BR-3 | Personal. Self |
| ABO; RhD | SHD-03 codes: O, A, B, AB, unknown; positive, negative, unknown | No | SHD-03 BR-19; display LOC-01 BR-18 | Health (BR-24). Self behind health protection; staff per PRV-02 |
| Group level and results | [01 §8.4] level; per result: centre, site, date, method (visit, typing event, laboratory, import), recording role, standing or superseded | System | BR-16 to BR-19 | Health. Staff per PRV-02; the donor sees centre and date |
| Archived self-declared group | ABO, RhD, date archived | System | BR-18, BR-32 | Health. Staff, audit |
| Kell; antigens C, c, E, e | Each positive, negative or unknown; level `lab_confirmed` or `phenotype_established`; typing count | System | BR-16 | Health. Self; `centre_physician`, `centre_nurse`, `centre_lab` per DNR-09 BR-9; DEF-08 (V1) |
| Conflict record | Attributes in conflict; results; Task; "donor told" date, physician and channel; status; standing value, basis typing, resolver; escalation date | System | BR-19 to BR-22 | Health. Physicians of involved centres; other staff see only "Retyping needed" |
| Weight; height | kg with one decimal; whole cm; each with date, centre and attendance | System | BR-23 | Health. Self behind health protection; staff per PRV-02 |
| Category | Derived basis and type, with immune or isoimmune flag | System | BR-25 | Personal. Self, centre staff |
| Declared past donations | Answer: no, yes, not sure; band: 1, 2–4, 5–9, 10–19, 20–39, 40 or more; first year | No | First year from the birth year plus `eligibility.age.min_years` to the current year | Personal. Self; staff see answer and band |
| Donor since | Year, derived | System | BR-27 | Self; DPR-08 may show it |
| Work or study | Type; name; source | No | BR-28 | Personal. Self, centre staff |
| Photo | Image; review status pending, approved, declined or removed; upload date; review code | No | BR-29 | Personal. Self; `platform_moderator` in review; public after approval and DPR-08's toggle; never centre staff |
| Profile status | Incomplete or complete, completion date, creation channel | System | BR-4, BR-5 | Self, staff, support |

Reference data and seeds at MVP: SHD-01 geography (the 14 regions of [03 §3], districts with SOATO or platform codes [03 U4], mahalla lists as loaded); SHD-03 group, Kell and antigen value sets and levels; LOC-01 BR-18 notation; the RUL-01 rule profile for the parameters above (editor CFG-01 from V1); CFG-06 rollout flags (Tashkent and one or two regions first); CFG-07 `review_outcome` codes; LOC-02 transliteration tables; PRA-01 texts `consent.ordinary_data`, `consent.health_data` and `consent.record_claim`; the `donor_profile.*` seeds of section 6.

## 8. Edge cases and error handling

| # | Scenario | Expected behaviour / business handling |
|---|---|---|
| E-1 | Under-age birth date at setup or in a self-correction; a desk document or, from V1, state data shows a minor | BR-2: refused with the opening date; a confirmed date or document starts ACC-01 BR-15; nothing under-age is saved |
| E-2 | Qualifying birthday today; 29 February birth; device in another time zone | Allowed from 00:00 Asia/Tashkent on the birthday, 1 March in common years; device time never counts (BR-2; LOC-01 BR-15) |
| E-3 | Home region not open | Waitlist (BR-3); choosing another region asks "Do you live or study there?"; a student may choose where they live now (ACC-01 EC-22) |
| E-4 | Mahalla not listed | "My mahalla is not listed" files SHD-01's suggestion (SHD-01 BR-20); the field stays empty until "Use MAHALLA" is tapped (SHD-01 BR-21); a district without a list offers only "Skip" (SHD-01 BR-22) |
| E-5 | District renamed, merged, split or carved out; mahalla retired | BR-15 |
| E-6 | Russian spelling, apostrophe, case or 1995/2026 variant against the document | LOC-02 matches; the desk applies the document spelling without review (BR-12 (a)) |
| E-7 | Non-citizen without a PINFL, non-Uzbek name | Latin form as on the passport, derived Cyrillic editable, diacritics accepted (BR-6, BR-7); ACC-03 keys level 1 on the document |
| E-8 | Karakalpak letters | Accepted at MVP; Karakalpak interface from V1 (LOC-04) |
| E-9 | Surname changed at marriage or divorce | Self-sourced: the donor edits and the old surname joins the previous surnames (BR-8); locked: at the desk with the new document (BR-12 (a)) or through ACC-06 |
| E-10 | Level 1; the document shows another PINFL | `under_review`; profile unchanged; visit on the document (BR-12 (c)) |
| E-11 | Donor and registrar change one field at once | First commit wins ([02 §1.6] R-4); the donor sees "This detail was just confirmed at the centre" |
| E-12 | Staff member confirms, discloses or resolves on their own profile | Refused [00 §4.7 SG-2] |
| E-13 | First centre typing differs from the self-declared group | Replaced and archived, no conflict (BR-18); the donor learns it through DPR-05's reveal (BR-36) |
| E-14 | Later typing of the same or a higher method differs from a centre value | Conflict without any message (BR-19 to BR-21) |
| E-15 | Typing recorded on the wrong donor | BR-22 |
| E-16 | No health-data consent at typing | Stays with the centre; enters when the consent is recorded, even later in the same visit (BR-17) |
| E-17 | Health-data consent withdrawn | BR-33 |
| E-18 | Duplicate accounts merged, one with an open conflict | BR-32; the conflict stays open on the survivor |
| E-19 | Account suspended, banned, pending deletion, deleted or deceased (V1) | BR-33; centre writes continue until deletion; walk-in donation still possible ([02 §15.1] CS-6) |
| E-20 | Photo with a phone number, card, another person, a minor or offensive content | Declined in review or removed after a report with a `review_outcome` code; `minor_in_photo` reports are urgent (BR-29; CFG-07) |
| E-21 | Home changes to climb a small leaderboard | BR-14 limit; GMA-03's settle delay; repeated moves are a SAF-03 signal |
| E-22 | Incomplete profile at a booking, intent, pledge, card or typing-card claim | Inline completion, then the action resumes (BR-5) |
| E-23 | Connection lost during a step | Saved steps kept; "Not saved. Try again" with the entries on screen (BR-5) |
| E-24 | No dependable route: binding `dormant` or `marked_foreign`, Telegram link broken, a non-+998 number without a chat (ACC-01 BR-25) | No personal message to an unverified destination ([00 §5.1] MS-5); NTF-01 falls back where allowed; notices show at next sign-in and, from V1, in the inbox |
| E-25 | ABO or RhD unknown | Profile complete; unknown ABO matches only "any" requests, unknown RhD only lists holding both RhD codes of its ABO (SHD-03 BR-19) |
| E-26 | Measured weight or height at or below the limit | Staff TS-03 reminder only (BR-23) |
| E-27 | Military or law-enforcement work type | No name field; nothing stored (BR-28) |
| E-28 | Self-declared group changed often | Allowed; no group recognition ([01 §10.6] M-07); matched only with M-03's warning |
| E-29 | Same donor edits one field on two devices | First commit wins; the other sees "This detail changed meanwhile" with the current value |
| E-30 | Self-declared save commits after a centre value arrived | Refused: "Your group was just recorded by a centre" (BR-16) |
| E-31 | Two differing centre results commit at the same moment | The first opens the conflict, the second joins it (BR-19) |
| E-32 | Express or typing-event result differs from a laboratory value | Profile unchanged; Task to the recording centre's physicians (BR-19) |
| E-33 | Centre result with ABO only, or RhD doubtful | Not written to the profile (BR-16) |
| E-34 | During a conflict the repeat typing differs from both earlier results | Joins as evidence and cannot be the basis for either; the physician types again or orders laboratory typing (BR-21) |
| E-35 | Every involved centre closed or suspended | Conflict waits; the next connected centre that records a typing becomes involved (BR-21) |
| E-36 | Conflict open past `donor_profile.conflict_escalation_working_days` | Task copied to the recording centre's `centre_admin` (BR-21) |
| E-37 | First centre typing at the first visit | Readers use it at once; the donor sees the previous display until DPR-05's reveal (BR-36) |
| E-38 | Erroneous value removed before the donor saw it | Screens update at once; nothing to disclose (BR-22, BR-36) |
| E-39 | Express typing recorded, then the person leaves without donating, or the check-in was in error | The typing stands; a check-in in error removes it under BR-22 |
| E-40 | Visit ran on another person's document (BR-12 (c) to (e)) | Nothing from that visit is written to this profile (BR-16) |
| E-41 | Birth date above the upper donation age | Setup allowed; DPR-02 shows `donor_status.age_limit_reached` (BR-2; ACC-01 EC-41) |
| E-42 | LOC-02 returns no form; mixed scripts or look-alike letters | Copied and marked "not transliterated"; mixing refused; look-alikes offered as Latin (BR-6, BR-7) |
| E-43 | Previous surnames at the cap; a previous surname that is someone else's surname | BR-8; certificate checks still need name, number and date (DNR-08, GMA-08 BR-10) |
| E-44 | Reference lists unavailable, or the chosen district retired while the step is open | "Lists could not load. Try again" or "This district has changed, please choose again"; nothing saved |
| E-45 | Home moved after setup to a region not open | Allowed after the notice (BR-3) |
| E-46 | Relative living in a region not open wants to donate for a patient elsewhere | No setup or pledge; they may walk in at the case centre with the case or invitation code, which needs no profile (DNR-01), and join the waitlist |
| E-47 | Person living abroad for work | Keeps a home in Uzbekistan; RSP-06 availability (BR-14) |
| E-48 | Waitlisted region opens during quiet hours, or opens and closes again before the notice | Held until quiet hours end and re-checked; not sent if closed again, entry kept (section 9) |
| E-49 | Waitlisted person suspended or banned when the region opens | No notice ([02 §10.1.2] invariant 6); entry deleted; the open region shows at next sign-in |
| E-50 | Registration values differ from later profile values; web registration holds no district | Profile values win once saved (ACC-01 data table); step 1 asks the district |
| E-51 | Work name holding a phone number, link or email address | Refused inline (BR-28) |
| E-52 | Photo upload fails, or the file is unsupported, too large or too small | Inline error; nothing stored (BR-29) |
| E-53 | Access request during an undisclosed conflict | BR-37 |
| E-54 | Correction of a centre value whose recording centre is closed | BR-11 |
| E-55 | Desk degraded or offline | DNR-01's paper fallback; BR-12 runs at back-entry before the close-out; the donor's notice follows the committed entry ([00 §5.3] DP-1, DP-6, DP-8) |
| E-56 | Deleted account; the person registers again | New profile; earlier centre records can be claimed (BR-35) |
| E-57 | Active class C or permanent deferral | Profile unaffected and shows nothing of it ([02 §8.1.2] invariant 5) |
| E-58 | A requester becomes a donor | Same account; requests unaffected (BR-1) |
| E-59 | Donor clears the self-declared group | Back to "Not known yet" (BR-34) |
| E-60 | Health protection not set up | Medical details ask for it first (BR-24; ACC-05) |
| E-61 | Self-declared sex differs from the document | Desk value applied at once; dates recompute (BR-12 (a), BR-31; OQ-8) |
| E-62 | Same person key, different birth date on the document | `account.identity_review`; profile unchanged; visit on the document (BR-12 (b)) |

**Offline and low-literacy.** OL-1 No connection: no offline editing; the QR card (DPR-03) carries the last synced group, level and "Retyping needed" marker to the desk, and desk confirmations on paper are back-entered (E-55). OL-2 No smartphone: a centre record at the desk (DNR-01) until the person registers and claims it (BR-35); dependant profiles from V1 (DPR-09); USSD setup from V2 (BOT-06). OL-3 Shared phone: medical details sit behind the health protection and the PIN lock (ACC-05), and no message body carries profile values (BR-24). OL-4 Low literacy: one question group per screen, pickers instead of typing for places and groups, "I don't know" options, examples under the name fields, icons with words, help at the desk; plain-language variants from V1 (PUB-06). OL-5 Language and script: uz-Latn, uz-Cyrl and ru at MVP, Karakalpak and donor English from V1 (LOC-01, LOC-04); names in either script whatever the interface; SMS in GSM-7 Latin. OL-6 Data cost: text-only setup without maps or images; districts load per region; the optional photo is compressed on the device before upload.

## 9. Notifications and integrations

| Message | Trigger | Recipient | Class | T or B (budget class) | Channels | Notes |
|---|---|---|---|---|---|---|
| Finish your donor profile | Profile still incomplete `donor_profile.setup_reminder_hours` after its first saved step, region open | Account holder | `personal` | B (recall or promotional) | Bot; inbox from V1 | Once per profile; re-checked before sending; none when waitlisted |
| Your details were updated at a centre | BR-12 (a) changes at a check-in | Donor | `personal` | T | NTF-01 cascade; `hold_in_quiet_hours` | Centre and field names, never values; "If this was not you, contact support"; one message per check-in, merged into ACC-03's "Identity details added at a centre" when both fire |
| Donor registration is open in your region | CFG-06 opens donor registration in a waitlisted region | Waitlisted person | `personal` | T | Bot, SMS fallback; `hold_in_quiet_hours` | Once; deep link to setup with the region; entry then deleted |
| Choose your district again | SHD-01 split activates on the donor's district (BR-15) | Donor | `personal` | T | Bot, SMS fallback, inbox from V1; `hold_in_quiet_hours` | Once per split; deep link to the home step |
| Your photo was not approved; your photo was removed | BR-29 decline or removal | Donor | `personal` | T | Bot, inbox from V1; `hold_in_quiet_hours`; never SMS | The CFG-07 code's donor text |
| None for a conflict, its resolution or the removal of a disclosed value | BR-19 to BR-22 | — | Human contact only | — | None | The record owner's neutral `health` "please contact your centre" is the only allowed text (BR-22); DEF-01's TS-11 notice is DEF-01's |

Templates come from NTF-03 with the official-handle footer; NTF-01 delivers them only to verified destinations ([00 §5.1] MS-5), applies account-state suppression ([02 §10.1.2] invariant 6) and quiet hours (NTF-01 BR-16), and the [02 §15] cascades override every message. No DPR-01 message carries the donor's names, date of birth, group, measurements or PINFL.

- **Calls:** ACC-01 (pre-fill; BR-15 under-age review), ACC-03 (levels, `desk_checked`, PINFL soft checks), ACC-05 (health protection), ACC-06 (corrections, deletion), BOT-01, BOT-04, LOC-01, LOC-02, SHD-01, SHD-03, PRV-01, PRV-02, PRV-03, CFG-06, CFG-07, SAF-02, SAF-05, TRS-01, NTF-01, NTF-03, SHD-08, GAM-01, USR-02; on conflicts DPR-03, DPR-05, GAM-03 and DPR-08 (silent effects).
- **Called by:** DNR-01, DNR-03 and DNR-07 (writes); DPR-02, DPR-03, DPR-04, DPR-05, DPR-08, RSP-01, RSP-03, RSP-05, RSP-06, APT-02, APT-07, GAM-02, GAM-03, GAM-05, GAM-06, GMA-01, GMA-03, GMA-08, DNR-08, DNR-09, NTF-05, USR-01, USR-02 (reads); from V1 DEF-02, DRV-07 and ACC-04 (writes) and DPR-06, DPR-09, DNR-06, DEF-08 (reads); from V2 BOT-06.

## 10. Permissions and privacy

| Data | Donor | Centre staff (PRV-02 scope) | Support and platform roles | Public |
|---|---|---|---|---|
| Identity fields and sources | Own; locked fields read-only | `centre_registrar` confirms (BR-12); others read | `support_agent` reads; `platform_admin` in USR-02 cases; `compliance_officer` in ACC-06 | DPR-08 display name only |
| Home, work, previous surnames, category, donor since, declared donations | Own | Read; registrar records home and work | `support_agent` reads | Places and donor since through DPR-08 and GAM-05 |
| Group and level | Own, behind health protection, after DPR-05's reveal | Per PRV-02 and OQ-3; without consent other centres see only a self-declared group (DNR-09 BR-9) | None, except ACC-06 data rights | DPR-08 toggle only |
| Kell, antigens, measurements | Own, behind health protection | Kell and antigens to physicians, nurses and laboratory (DNR-09 BR-9); measurements per PRV-02 | None, except data rights | Never |
| Conflict details | "Being re-checked" after disclosure | Physicians of involved centres; others "Retyping needed" | None, except BR-37 | Never |
| Photo | Own | Never | `platform_moderator` in review | After approval and DPR-08's toggle |

| Data | Class | Legal basis | Operator (`OD-14` default) |
|---|---|---|---|
| Identity, home, previous surnames, work, photo, declared donations, category, donor since, waitlist | Personal | Ordinary-data consent (Personal Data Law ZRU-547 (2019) Art. 21; `consent.ordinary_data`, PRV-01); at the desk, for the centre's visit record, the identity check of Regulation 2556 Art. 12 | Platform operator; the centre for its visit record |
| Self-declared group | Unconfirmed self-statement collected under the ordinary-data consent [00 §2.12], handled as health class | Ordinary-data consent (OQ-6) | Platform operator |
| Centre group, Kell, antigens, measurements, conflicts | Health data (ZRU-547 Art. 25); medical secrecy (Health Law 265-I Art. 45) | Health-data consent (`consent.health_data`, `OD-09`); DRV-07's result-limited consent (V1); for the centre's own record, Regulation 2556 Art. 17 | Recording centre; the platform uses its copy for the purposes the consent names |

- **Consent.** BR-1 needs the ordinary-data consent and BR-17 the health-data consent; public display needs DPR-08's opt-in (`consent.optin.public_profile`). Nobody records a consent or a profile value on another person's behalf outside the desk rule of BR-12 [00 §4.7 SG-9].
- **Photo.** It is never processed for recognition, so it is treated as ordinary personal data rather than biometric data under ZRU-547 Art. 27-1 [03 §1] (unverified; OQ-13).
- **Retention.** Profile fields last while the account exists and are erased or anonymised at deletion under ZRU-547 Art. 31 through ACC-06; centre records stay with the centres (Regulation 2556 Art. 17). Earlier values, archived groups, home history and conflict records are kept in the audit trail and pseudonymised after deletion (PRV-03). Declined, removed and replaced photos are deleted at once; waitlist entries after the notice, a withdrawal or the account's deletion. From V1 the schedule is PRV-04's.
- **Audit** (PRV-03; [02 §1.6] R-2): creation and completion; every change with old and new value, source, actor role, scope and channel; refused saves with the rule; desk confirmations with outcome (a) to (e); claims; centre writes with method; conflicts opened, joined, disclosed, escalated, resolved or closed; lower-method Tasks; removals; correction requests and their routing; photo uploads and decisions; waitlist joins and notices; consent-driven removals; staff reads through DNR-01 and DNR-09 [00 §4.7 SG-13].

## 11. Localization and regional notes

- A name's script is the donor's choice, independent of the interface (LOC-01 BR-5; [03 §8]). Documents and staff screens show Familiya, Ism, Otasining ismi; messages use the given name; patronymics may be Russian-style, "o'g'li", "qizi" or absent [03 U10].
- Every apostrophe form is accepted and stored as LOC-01 BR-20 prescribes; 1995 and 2026 Latin spellings are both valid [03 U9]; Karakalpak letters are accepted at MVP and the Karakalpak interface comes with LOC-04 (V1).
- Groups use LOC-01 BR-18 notation ("B(III) Rh−"; group O as "0(I)" in uz-Cyrl and ru); SMS never carries a group.
- Dates are DD.MM.YYYY; ages, "today" and every date are computed in Asia/Tashkent (LOC-01 BR-15; [03 §9]); weeks start on Monday.
- Region names follow [03 §3] in the interface's script; SHD-01's picker tells Toshkent viloyati from Toshkent shahri.
- Phone numbers (+998) are not profile fields (ACC-01, ACC-05); text fields refuse them (BR-28; SHD-01 BR-20).
- No ethnicity, religion, nationality or street address is asked [03 §7]. Some women prefer no photo and an alias [03 §13], which DPR-08's alias default and BR-29's optional photo respect.

## 12. Analytics and success metrics

- **Events** (field names and outcomes, never values): setup started (entry, channel, pre-filled fields), step saved, setup completed (duration, channel), waitlisted (region), under-age refused (setup or edit), field changed (field, source, channel, role), change refused (rule), desk confirmation (outcome a to e), claim applied (fields filled), centre group written (method, level change), lower-method Task, conflict opened (attribute, method pair), conflict disclosed, conflict escalated, conflict resolved (days, basis), value removed, correction requested (field, route), photo event (uploaded, approved, declined, removed, code), consent-driven removal.
- **KPIs:** the goals of section 2; drop-off per step and channel; share of donors with an attendance who hold a centre group; mismatch rate between self-declared and first centre groups (input for PUB-02); conflicts per 1,000 typings; waitlist conversion within 30 days of an opening; desk outcomes (b) to (d) per 1,000 check-ins (input for SAF-03); photo decline rate and review time.

## 13. Acceptance criteria

| # | Covers | Given | When | Then |
|---|---|---|---|---|
| AC-1 | BR-1 | A donor profile exists | "Become a donor" is tapped in two tabs | Both open the one profile |
| AC-2 | BR-1, E-58 | A requester account without a profile | "Become a donor" is tapped | Setup opens; the requests are unchanged |
| AC-3 | BR-1 | An accepted consent version that does not cover profile data | "Become a donor" is tapped | PRV-01's re-consent opens first |
| AC-4 | BR-2, E-1 | Today 13.10.2026 Asia/Tashkent; `eligibility.age.min_years` at its seed | Step 3 is saved with 14.10.2008 | Refused with "You can register as a donor from 14.10.2026" and "Is this date correct?" |
| AC-5 | BR-2, E-1 | As AC-4, on an account created with the adult tick | The date is confirmed | Nothing saved; `account.identity_review`, a USR-02 Task and refused donor actions (ACC-01 BR-15) |
| AC-6 | BR-2, E-2 | Birth date 29.02.2008 | Step 3 is saved on 28.02.2026, then on 01.03.2026 | Refused, then accepted |
| AC-7 | BR-2, E-2 | A device time zone already past the 18th birthday while Tashkent is not | Step 3 is saved | Refused until 00:00 Asia/Tashkent |
| AC-8 | BR-2, E-41 | A birth date making the person 70 | Step 3 is saved | Profile complete; DPR-02 shows `donor_status.age_limit_reached` |
| AC-9 | BR-3, E-3 | Donor registration not open in Navoiy viloyati | It is chosen in step 1 | Waitlist; "Tell me when it opens" records one entry |
| AC-10 | BR-3, E-3 | The waitlist screen | Samarqand viloyati (open) is chosen | "Do you live or study there?"; "Yes" continues setup |
| AC-11 | BR-3, E-45 | A complete profile in Toshkent shahri | The home moves to Navoiy viloyati | The notice shows; the change saves; the profile stays complete |
| AC-12 | BR-3 | Complete profiles in a region | CFG-06 closes registration there | They stay complete; new setups get the waitlist |
| AC-13 | BR-4, BR-5, E-22 | A profile without sex | "Pledge" is tapped | Inline completion asks sex, then the pledge form reopens with its request and date |
| AC-14 | BR-5 | An incomplete profile fitting an approved request | RSP-01 runs | Not matched |
| AC-15 | BR-5, E-46 | An incomplete profile in a region not open | "Book" is tapped | The waitlist opens; the booking does not resume |
| AC-16 | BR-5, E-23 | Steps 1 and 2 saved | The connection drops on step 3's "Next" | "Not saved. Try again", entries on screen; steps 1 and 2 kept |
| AC-17 | BR-6 | Given name "Шоҳруҳ" | It is saved | A derived Latin form to confirm, stored marked "derived" |
| AC-18 | BR-6, E-42 | LOC-02 returns no form for "Müller" | It is saved | Cyrillic holds "Müller" marked "not transliterated"; the profile can complete |
| AC-19 | BR-7, E-8 | "Ájiniyaz" | It is saved | Accepted |
| AC-20 | BR-7, E-42 | "Ali2"; "Shoxруx" | Each is saved | Refused with "Use letters only"; refused as mixed scripts |
| AC-21 | BR-8, E-9 | Self-sourced surname "Karimova" | It becomes "Toshmatova" | "Karimova" is a previous surname; a desk search for "Каримова" finds the donor |
| AC-22 | BR-8, E-43 | The cap reached, one entry used by GMA-08 | The donor adds a surname | Refused until an unused entry is removed; the used one has no "Remove" |
| AC-23 | BR-9, BR-11 | A desk-confirmed birth date | The donor opens it | Read-only, "Confirmed at CENTRE on DATE"; "Ask for a correction" opens ACC-06 pre-filled |
| AC-24 | BR-9 | A district recorded by the registrar | The donor edits it | Saved with source `self` |
| AC-25 | BR-10 | Level 1, self-sourced sex, no correction used | Sex is corrected | Saved; "desk re-check due" set |
| AC-26 | BR-10 | `donor_profile.identity_self_corrections_max_count` sex corrections used | Another is tried | Refused with the desk and ACC-06 routes |
| AC-27 | BR-10 | A birth date differing from the PINFL's encoding | It is saved | One prompt; saved; "desk re-check due"; dates use the saved date |
| AC-28 | BR-11 | A `support_agent` in USR-06 | They open a profile | Non-medical fields, no edit control |
| AC-29 | BR-11 | A correction request on a centre-typed group | It is submitted | It reaches the recording centre; the value is unchanged until its physician acts |
| AC-30 | BR-11, E-54 | As AC-29 with the centre closed | It is submitted | It waits with `compliance_officer`; the value stays until a new typing |
| AC-31 | BR-12, E-6 | Profile "Shoxrux", document "Shohruh", level 1 | The registrar confirms | Document spelling stored as locked `desk`, no review, one notice |
| AC-32 | BR-12, E-61 | Self-declared female, document male | The registrar confirms | Sex becomes male (`desk`) at once; dates recompute |
| AC-33 | BR-12, E-9 | New ID card, same PINFL and birth date, new surname | The registrar records the name change | New surname `desk`, old one previous, no review |
| AC-34 | BR-12, E-62 | Same PINFL, another birth date on the document | The check-in is recorded | `account.identity_review` and a USR-02 Task; profile date unchanged; visit on the document |
| AC-35 | BR-12, E-10 | Level 1, another PINFL on the document | The check-in is recorded | `identity_level: level_1 → under_review` (`identity_details_mismatch`); profile unchanged |
| AC-36 | BR-12, BR-16, E-40 | Level 0, document names differing beyond (a) | The visit ends with an express typing | Nothing recorded on the account or profile; the typing does not reach it |
| AC-37 | BR-12 | An account under review | The registrar compares the document | Only "matches" or "does not match"; no field changes |
| AC-38 | BR-12, E-12 | A registrar's own account | They try to confirm it | Refused |
| AC-39 | BR-13 | (V1) A OneID result | It arrives | Names, birth date and sex show "From OneID", locked |
| AC-40 | BR-35, E-56 | A desk-created walk-in record and a new empty profile | It is claimed | Names and birth date fill as locked `desk` values |
| AC-41 | BR-35 | Self-sourced "Toshmatova"; the import holds "Karimova" | The import is claimed | "Toshmatova" stays; "Karimova" becomes a previous surname |
| AC-42 | BR-14 | Samarqand viloyati in step 1 | The district picker opens | Only its districts; a later district change clears a mahalla outside it |
| AC-43 | BR-14, E-21 | `donor_profile.home_changes_max_count` changes in the window | Another district change | Refused with the date it becomes possible |
| AC-44 | BR-14 | No mahalla set | One is added | Saved, not counted as a change |
| AC-45 | BR-15, E-5 | The district merged into one successor | Activation at 00:00 | Field moved; in-profile note; no message |
| AC-46 | BR-15, E-5 | The district split | Activation | `needs_update`; one "Choose your district again" message and a banner; matching uses the successors |
| AC-47 | BR-15, E-5 | A carve-out from the district | Activation | `needs_check` banner, no message |
| AC-48 | E-4 | A district with a mahalla list | "My mahalla is not listed" is sent with a name | An SHD-01 item exists; the mahalla field stays empty |
| AC-49 | E-44 | The chosen district retires while step 1 is open | "Next" is tapped | "This district has changed, please choose again"; nothing saved |
| AC-50 | BR-16, E-30 | An express typing committed a moment ago | A self-declared save commits | Refused with "Your group was just recorded by a centre" |
| AC-51 | BR-16, E-33 | Express typing with RhD "doubtful" | It is recorded | Profile unchanged |
| AC-52 | BR-17, E-16 | No health-data consent | DNR-03 records a typing | Profile unchanged |
| AC-53 | BR-17, E-16 | As AC-52 | The consent is recorded later that visit | The typing enters then |
| AC-54 | BR-18, E-13 | Self-declared A+ | Express O+ is recorded | O+ express-typed; A+ archived; no conflict; no self-declare control |
| AC-55 | BR-18 | Express O+ | Laboratory O+ is recorded (V1) | "Confirmed by laboratory" |
| AC-56 | BR-16 | No Kell value | One, then a second matching laboratory K-negative typing on another donation (V1) | "Confirmed by laboratory", then "Phenotype confirmed" |
| AC-57 | BR-19, E-14 | Centre X express O+ | Centre Y records express A+ | Both kept; readers get O+ self-declared with "Retyping needed"; no group-specific matching, "any" continues; badges and certificate revoked silently; card re-signed; Task to Y's physicians; no deferral created |
| AC-58 | BR-19, E-32 | Laboratory O+ on the profile | A typing event records A+ | Profile unchanged; the recording centre's physicians get "Express result differs from the laboratory group" |
| AC-59 | BR-19, E-31 | Express O+ on the profile | Two differing results commit at the same moment | One conflict holding both |
| AC-60 | BR-20 | An undisclosed conflict | A badge revocation and a reminder fall due | Neither message goes; screens and card show the last disclosed group, level, badges and certificate |
| AC-61 | BR-20 | As AC-60 | A physician records "donor told" | Screens show "Being re-checked by your centre" |
| AC-62 | BR-21 | An O+/A+ conflict | A physician records "A+ stands" on a repeat typing A+ | Readers get A+ express-typed; the donor sees it once "donor told" exists |
| AC-63 | BR-21, E-34 | An O+/A+ conflict and a repeat typing B+ | "A+ stands" is recorded on it | Refused: the standing value must equal the basis typing |
| AC-64 | BR-21, E-35 | Every involved centre closed | Centre Z records a typing | Z's physicians can resolve |
| AC-65 | BR-21, E-36 | An open conflict | `donor_profile.conflict_escalation_working_days` pass | The Task is copied to the recording centre's `centre_admin` |
| AC-66 | BR-22, E-15 | A disclosed typing on the wrong donor | It is corrected after the close-out | Coded reason and second approver required; readers get the previous value; screens keep the removed one until "donor told" or the neutral notice |
| AC-67 | BR-22, E-38 | A wrong typing not yet revealed | It is removed | Screens update at once; nothing sent |
| AC-68 | BR-22, E-39 | An X/Y conflict | Y's value is removed as a check-in in error | "Closed by correction"; readers use X's value at its level |
| AC-69 | BR-23, E-26 | Weight equal to `eligibility.weight.min_kg` | DNR-03 saves it | Staff see the TS-03 reminder; the donor sees it only in medical details |
| AC-70 | BR-24, E-60 | Health protection not passed or not set up | Medical details are opened | Protection first; no DPR-01 bot, SMS or email text carries a group value |
| AC-71 | BR-25 | Latest centre record paid immune plasma, the previous free whole blood | The latest is reversed | "Paid; plasma donor (immune)" becomes "Free; whole-blood donor" |
| AC-72 | BR-25 | Only an autologous record | The category is shown | "Not recorded yet" |
| AC-73 | BR-26, BR-27 | Declared "Yes, 10–19, first in 2009"; one verified 2026 donation | The donor and a registrar open the profile | Status and dates unchanged; donor: "Donor since 2026" and "2009 (as you told us)"; staff: "Yes, 10–19 (as the donor told us)" without the year; DPR-08 gets 2026 |
| AC-74 | BR-27 | The earliest verified donation | It is reversed | "Donor since" moves to the next earliest year or disappears |
| AC-75 | BR-28, BR-30, E-27 | Military work type, any DPR-08 setting | The form opens and public surfaces render | No name field or stored name; no BR-30 field is public |
| AC-76 | BR-28, E-51 | Work name "Toshkent +998 90 123 45 67" | It is saved | Refused inline |
| AC-77 | BR-29, E-20 | A photo with location metadata | It is uploaded | Stored without metadata, "Waiting for review"; public only after approval and DPR-08's toggle; never on DNR-09 |
| AC-78 | BR-29, E-20 | An approved photo reported as `minor_in_photo` | A `platform_moderator` removes it | Deleted at once; the donor gets the code's text by bot |
| AC-79 | BR-29, E-52 | A 12 MB file, or a 150 px side | It is uploaded | Inline error; nothing stored |
| AC-80 | BR-31 | Level 1, self-declared male, never desk-confirmed | Dates are computed | Donor-facing dates use the female values |
| AC-81 | BR-32, E-18 | A with a desk birth date, B with a self one; differing centre groups | The merge executes | A's date kept; a silent conflict opens; B's self-declared group archived |
| AC-82 | BR-33, E-19 | `account.suspended` | The profile is opened | View only plus "Ask for a correction" and "Remove photo"; public traces hidden |
| AC-83 | BR-33 | `account.banned` | The holder signs in | Only the ban notice, data rights and appeal route |
| AC-84 | BR-33, E-17 | A laboratory-confirmed group | The health-data consent is withdrawn | Centre values leave the profile and readers; "Not known yet"; self-declaring available; the centre record unchanged |
| AC-85 | BR-33, E-19 | `account.pending_deletion` | DNR-03 records a typing | It reaches the profile; no donor edits |
| AC-86 | BR-34, E-59 | A self-declared group | The donor clears it | "Not known yet"; no control deletes the whole profile |
| AC-87 | BR-36, E-37 | A first visit, no group on the profile | Express O+ is recorded | RSP-01 and the card payload use O+; the donor sees "Not known yet" until DPR-05 reveals it |
| AC-88 | BR-37, E-53 | An undisclosed conflict | An access request arrives | A physician contact request precedes the export; conflict values follow "donor told" or the term's end |
| AC-89 | Section 9, E-24 | Incomplete setup, linked chat | `donor_profile.setup_reminder_hours` pass | One reminder; none if completed, waitlisted or the binding is `dormant` |
| AC-90 | Section 9 | BR-12 (a) changes and ACC-03's `desk_checked` at one check-in | The check-in is saved | One notice naming the centre and fields, no values |
| AC-91 | Section 9, E-48 | A waitlisted region | CFG-06 opens it at 23:30 | Held until quiet hours end, re-checked, sent once; entry deleted |
| AC-92 | E-49 | A suspended waitlisted person | Their region opens | No notice; entry deleted |
| AC-93 | E-25 | ABO unknown | RSP-01 runs for a group-specific and an "any" request | Matched only to the "any" request |
| AC-94 | E-28 | A self-declared group changed five times | It is saved again | Allowed; no group badge; matching only with the warning |
| AC-95 | E-7 | A non-citizen without a PINFL | Setup is completed | No PINFL step; Latin name as on the passport with a derived Cyrillic form |
| AC-96 | E-55 | The desk offline during a confirmation | It is back-entered before the close-out | BR-12 applies then; the notice follows the committed entry |
| AC-97 | E-29 | The donor signed in on two devices | Both save one field | The first wins; the second sees "This detail changed meanwhile" with the current value |
| AC-98 | E-11 | The donor editing a field the registrar is confirming | The registrar's confirmation commits first | The donor's save is refused with "This detail was just confirmed at the centre" |
| AC-99 | E-47, E-50 | A person working abroad, registered on the web with a region only | Setup runs | The region is pre-filled; a district in Uzbekistan is required; the profile values win once saved |
| AC-100 | E-57 | An active class C deferral | The donor opens the profile | Nothing about the deferral appears |

## 14. Open questions

**Rows this PRD depends on** ([00 §5.5] RF-5)

| Row | Behaviour that depends on it | Default assumed | Owner | How the PRD stays changeable |
|---|---|---|---|---|
| `OD-09` | Consent for centre medical values (BR-17) | Tiered consent: ordinary data before the first visit, written or e-signed health-data consent at the desk or via OneID | Legal / State Personalization Center | BR-17 reads PRV-01's consent state |
| `OD-13` | Whether a centre's laboratory groups reach profiles (BR-16) | Record system for stations without a BECS and for hospital blood departments; engagement layer elsewhere | RBTC with each centre | The centre's recorded stance (ONB-01) |
| `OD-14` | Operators; routing of medical corrections (BR-11, section 10) | Platform operates accounts, requests, pledges, recognition; centres operate medical records, deferrals, results; Telegram, SMS gateways, maps and OneID/MyID are processors | Legal | ACC-06 routing rule |
| CNF-45 | Kell, phenotype, weak D, conflicts and the method ranking (BR-16, BR-18, BR-19) | As [01 §8.2] and [01 §8.4] state; lower-method results leave laboratory values unchanged | RBTC | Rule profile and BR-19 |
| CNF-06 | Weight and height boundary (BR-23) | Art. 24 applies; either condition triggers the written conclusion | Ministry of Health | Rule profile |
| CNF-05 | Category labels (BR-25) | Practice tags only; replacement is a case link | Ministry of Health | SHD-03 catalogue |
| CNF-18 | Upper ages (BR-2, E-41) | As [01 §4.1] | Ministry of Health with RBTC | Rule profile, read by DPR-02 |
| [03 U1] | PINFL layout (BR-10) | Prompts only | State Personalization Center | ACC-03's `identity.pinfl_layout_confirmed` |
| [03 U9], [03 U10] | Spellings and patronymic styles (BR-7, BR-12) | Both alphabets and every style accepted | LOC-01 owner with native-speaker review | LOC-02 tables |

**Questions for the product owner**

| # | Question | Recommended default | Owner |
|---|---|---|---|
| OQ-1 | Level of a group in a claimed legacy import (DNR-07) | Laboratory level only when the importing centre marks a laboratory typing; otherwise the group stays in DNR-09 only | RBTC with product |
| OQ-2 | Resolving conflicts before DEF-02 exists | A repeat typing resolves at the level of BR-21; laboratory level only through DEF-02 or an agreeing laboratory result already on file | RBTC |
| OQ-3 | Cross-centre visibility of the centre group | Staff of any connected centre where the donor checks in, books or pledges, if the health-data consent text (PRA-01) names them | Legal |
| OQ-4 | Self-correction and home-change limits | As seeded; reviewed after three months of SAF-03 data | Product |
| OQ-5 | Military or law-enforcement work type | Store the type only | Legal |
| OQ-6 | [00 §2.12] puts the optional self-declared group on the ordinary-data consent although ZRU-547 Art. 25 treats health as special data | Keep it optional, "Not confirmed" and health class until legal decides under `OD-09` | Legal |
| OQ-7 | [02 §8.4.1] lists a birth-date mismatch at the desk among the triggers of `level_1 → under_review`; ACC-03 BR-13 (b) and BR-12 (b) set only `account.identity_review` (ACC-03 OQ-1) | The flag only; align [02 §8.4.1] | Lead product manager |
| OQ-8 | BR-12 (a) applies the document's sex at once ([02 §10.2.3] names only names and birth date for the flag), while USR-02's `details_conflict` lists a different sex as a flag trigger | BR-12 (a); align USR-02 | USR-02 author with the lead product manager |
| OQ-9 | [00 §2.1 First-time donor] excludes donors who declared an earlier donation, while [02 §8.1] sets `first_time` from verified donations only | [02 §8.1]: declarations are L4 and never loosen rules (BR-26); align the glossary | Lead product manager with RBTC |
| OQ-10 | Index the conflict record (Open, Resolved, Closed by correction; flag "donor told") as a machine of `02-lifecycles`, since DNR-09, DRV-07 and USR-02 read it | Yes, owner DPR-01 | Lead product manager |
| OQ-11 | DRV-07 BR-16 proposes a withdrawal notice when a disclosed value is voided | Only the `health`-class neutral "please contact your centre" (BR-22) | DRV-07 author with NTF-03 |
| OQ-12 | Profile-only deletion | None at MVP (BR-34); revisit with PRA-02 (V1) | Product with legal |
| OQ-13 | Is a profile photo biometric data under ZRU-547 Art. 27-1? | No, as it is never processed for recognition (BR-29) | Legal |
| OQ-14 | Pre-moderation of every photo | Yes at MVP; revisit when SAF-05 adds automatic checks | Product with the SAF-05 author |
| OQ-15 | Access requests during an undisclosed conflict | As BR-37 | Legal with RBTC |
| OQ-16 | Add the `donor_profile.*` parameters, including the new escalation and home-change parameters, to the index of shared names [00 §7] | Yes, as feature configuration seeded at MVP | Lead product manager |
