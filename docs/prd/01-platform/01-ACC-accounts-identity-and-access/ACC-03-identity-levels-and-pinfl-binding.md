# ACC-03 — Identity levels and PINFL binding

| Field | Value |
|---|---|
| Feature ID | ACC-03 |
| Portal | Platform (cross-cutting) |
| Area | Accounts, Identity and Access |
| Priority | MVP |
| Status | Draft |
| Depends on | ACC-01 |
| Related | Built on it: ACC-04 (V1), SHD-05, PRV-05, SAF-03, DPR-01, DPR-03, DPR-09 (V1), DNR-01, DNR-07, DNR-09, USR-02. Gate or read it: RSP-01, RSP-03, BOT-02, BOT-04, REQ-01, REQ-03, DPR-02, DPR-04, DPR-05, DPR-06, PUB-10, GAM-01, GAM-06, GMA-03, GMA-08, DNR-08, ACC-05, ACC-07, ACC-08, ONB-01, ONB-04, RPT-03, BOT-01. Uses: LOC-02, PRV-01, PRA-01, PRV-03, NTF-01, NTF-03, CFG-03, CFG-07, ACC-06, USR-04 |

## 1. Summary

ACC-03 decides how far Bedonor trusts that an account belongs to the person it names, and binds that person's PINFL [00 §2.13 PINFL] (for a non-citizen without one, an identity document) to exactly one account. It runs the `identity_level` machine with ACC-04 [02 §8.4]: every account starts at "Phone only" (`identity_level.level_0`) from ACC-01; it becomes "Self-declared" (`identity_level.level_1`) when the holder enters a PINFL, an identity document and their name as on the document, or when a registrar records them from the document at the desk; "State-verified" (`identity_level.level_2`) comes from OneID or MyID at V1 (ACC-04); and a disputed identity waits in "Under review" (`identity_level.under_review`) until a platform administrator decides. ACC-03 owns the gating matrix every feature checks (pledging, naming a patient, accepting a delegation, platform documents, Faxriy counting, staff roles), the one-person-one-account rule for PINFLs and documents, the desk check, collision and review handling, and what centres may match against a self-declared PINFL. It serves donors who pledge or count toward the Faxriy title [00 P1, P2], requesters who name a patient [00 P4], every staff member, registrars [00 P6] and platform reviewers [00 P9]. Reference platforms: RoktoLagbe marks OTP-checked donors, Blood Link checks a national identity document before alerting donors, and eRaktKosh links donors to Aadhaar. Bedonor asks for the PINFL only when an action needs it, never treats a typed number as proof, and leaves proof to the document at the desk and, from V1, to OneID or MyID.

## 2. Goals and non-goals

- **Goals:**
  - At least 70% of identity steps opened from a gated action end at level 1 in the same session; median time from S1 to a saved binding under 90 seconds.
  - Zero PINFLs or document numbers bound to two accounts; zero collision messages that reveal anything about another account.
  - At least 90% of reviews decided within `identity_level.review_sla_working_days`.
  - Zero PINFLs or document numbers in any message, QR payload, export, staff note or public surface; zero document images stored by ACC-03.
  - At least 90% of level-1 donors with a centre-recorded donation carry `desk_checked` after that visit.
  - Fewer than 5 collisions per 1,000 saved declarations after the first three months, at least half of them resolved as same-person merges.
- **Non-goals** (owner in brackets): registration and the initial level (ACC-01); OneID and MyID, level 2, state data and re-verification after a document change (ACC-04, V1); the donor's name, birth date and sex fields with their sources and edit rules (DPR-01); the desk lookup and check-in screens and walk-in records (DNR-01); the staff donor record (DNR-09); the identity review queue, evidence handling and merges (USR-02); duplicate signals, throttling and blocklists (SAF-03; TRS-03 from V1); sanctions (USR-04); claims of unclaimed records (DNR-07) and dependant profiles (DPR-09, V1); consent capture and legal texts (PRV-01, PRA-01); role checks and refusal reasons (ACC-07); knowledge checks for recovery, the dormant-number challenge and step-up (ACC-05); deletion and correction requests (ACC-06); transliteration (LOC-02).

## 3. Users and roles

| Actor | What they do in ACC-03 |
|---|---|
| Account holder, any role ([00 §4.1] rule 9) | Adds, corrects and views their own identity data, attests, sees their level, withdraws a held declaration (BR-21) |
| `donor` [00 role donor] | Reaches level 1 to pledge, receive platform documents and count toward Faxriy progress (BR-22) |
| `requester` [00 role requester] | Reaches level 1 to name a patient or accept a delegation (BR-22) |
| Staff invitee (ACC-08) | Reaches level 1 during acceptance; every centre, hospital, regional and platform role needs it [00 §4.3] |
| `centre_registrar` [00 role centre_registrar] | Records the PINFL and document from the document at the desk, desk-checks bindings and records comparisons as review evidence ([00 §4.6 M07, M14]; BR-13) |
| `platform_admin` [00 §4.6 M43] | Decides reviews in USR-02, corrects or removes bindings, keeps the seeded settings of section 6 |
| `platform_moderator`, `support_agent` [00 §4.6 M42, M43] | Read the level and review status; support routes disputes and removal requests and never asks for, types or reads out a PINFL (BR-12) |
| `compliance_officer` [00 §4.6 M56, M57] | Owns the purpose notice and attestation texts (PRA-01); handles removal requests made through ACC-06 (BR-17) |
| `system` | Runs checks, commits transitions, opens review Tasks, recomputes readers |
| `guest` [00 role guest] | No access; registers first (ACC-01) |

Personas: [00 P1], [00 P2], [00 P3], [00 P4], [00 P6], [00 P9], [00 P10]. A foreign student without a PINFL has no persona; BR-6 covers the case.

## 4. User stories

1. As a first-time donor [00 P1], I want to be asked for my PINFL only when I pledge, with one sentence saying why, so that registering stays quick.
2. As a donor on the way to the Faxriy title [00 P2], I want to add my PINFL and ID card once so that my donations count and my old station records can be claimed.
3. As a mother posting for her child [00 P4], I want level 1 so that I can show my child's name with the consent PRV-05 requires.
4. As a relative needing donors tonight [00 P3], I want to post an anonymised request without any PINFL step.
5. As a foreign medical student without a PINFL, I want to use my passport so that I can pledge like anyone else.
6. As a registrar [00 P6], I want to record the PINFL from the ID card in front of me so that the donor's account is checked without them typing anything.
7. As a person whose PINFL someone typed into another account, I want my own account left alone and to be told that someone tried.
8. As a person who mistyped one digit and hit someone else's number, I want to withdraw and retype without waiting for a review.
9. As a platform administrator [00 P9], I want every review to arrive with its reason, evidence and the other account, so that I decide within the SLA.
10. As a staff member under review, I want to know why my access paused and to get it back as soon as I am cleared.
11. As a person who shares a phone with relatives, I want my PINFL masked and never sent in a message.
12. As a donor with a deferral at a station, I do not want anyone who types my PINFL to learn anything about it.

## 5. How it works

### 5.1 Entry points

| Entry | Opens |
|---|---|
| A gated action at level 0 (BR-22): "Pledge" on a request card or alert (RSP-03, BOT-02), "Show the patient's name" (REQ-01), accepting a delegation (REQ-03), a document (DPR-04, DPR-05; DPR-06 from V1), the Faxriy tracker (GAM-06), uploading a self-reported donation (GAM-01), a claim prompt (DNR-07) | S1; the action resumes after S6 |
| Staff invitation acceptance (ACC-08); a centre application or signatory acceptance (ONB-01) | S1 inside that flow |
| "Identity" in account settings; the home card "Add your PINFL" where DPR-02 shows it | S7, or S1 at level 0 |
| A gated button or command in the bot | Handoff → mini app at S1 (BR-12) |
| A DNR-01 identification of an account holder at a centre desk | Desk recording (BR-13) |
| Any gated action, S7 or a notice link while under review | S8 |
| From V1: "Verify with OneID or MyID" on S1 and S7 | ACC-04 |

### 5.2 Main flow

Web or mini app, a citizen at level 0:

1. The holder taps a gated action. The gate fails with refusal reason `identity_level` (ACC-07) and S1 opens, naming the action.
2. S2 asks for the PINFL; BR-3 normalises and checks it, and BR-4 may show one "Please check" dialog.
3. S3 asks for the document type from the catalogue (BR-5) and its number.
4. S4 shows the surname, given name and patronymic as held by DPR-01 for confirmation, or asks for them, with the other script derived by LOC-02 (BR-7).
5. S5 shows a masked summary and the attestation tick (BR-8); if the holder's consent version does not cover identity data, PRV-01's re-consent comes first.
6. On "Save" the system runs the uniqueness check (BR-9). If it passes, one operation commits `identity_level: level_0 → level_1` with source `self`, the binding, the document, the names and the attestation (BR-11); if not, BR-10 applies.
7. S6 confirms and returns to the action, which resumes with its inputs; the confirmation notice goes (section 9).
8. Readers recompute at once: RSP-01, DPR-02, DPR-03, GAM-06 (Faxriy counting starts, [02 §7.5] rule C-5) and DNR-07, which may show its claim prompt (BR-23).

### 5.3 Alternative flows

- **A. Non-citizen without a PINFL.** On S2 the person ticks "I am not a citizen of Uzbekistan and have no PINFL". S3 then offers only the non-citizen types and asks the issuing country; that document becomes the key document (BR-6). A resident foreigner who has a PINFL enters it and may use a foreign passport as the document.
- **B. Collision.** A PINFL or document number already bound, reserved or blocklisted binds nothing: the account moves to `identity_level.under_review`, the declared values go to a USR-02 case and S6 shows the neutral held message (BR-10). The holder may withdraw once and retype (BR-21).
- **C. Desk.** During a DNR-01 identification the registrar reads the document and records the PINFL (or key document), type and number. BR-13 decides between level 1 with `desk_checked`, a desk check of an existing binding, no binding, or a review. The visit always continues on the identity of the document.
- **D. Telegram bot.** The bot never asks for or accepts a PINFL in chat. A gated button answers "Add your PINFL and document in the app (about one minute)" with a mini-app button that opens S1; the mini app then continues the action (BOT-04). A chat message that looks like a PINFL or document number is handled under BR-12.
- **E. Documents and corrections.** From S7 the holder adds a renewed or second document (BR-15) or, within BR-16, corrects the PINFL; otherwise S7 points to the desk or to an ACC-06 correction request. Removal follows BR-17.
- **F. Under review.** Gated actions show S8 instead of S1 (BR-18). S8 says what is paused, what continues, the expected decision date and how to help: show the document at any connected centre or use the support route (USR-06). A holder whose own declaration started the review may withdraw it (BR-21). The decision follows BR-20.
- **G. Staff and partner roles.** ACC-08 opens S1 during acceptance; ONB-04 BR-6 then compares the declared names with the expected ones. An account under review cannot accept or use roles (ACC-07 BR-14).
- **H. PINFL layout confirmed.** When the State Personalization Center confirms the layout [03 U1], `platform_admin` switches `identity.pinfl_layout_confirmed` on under BR-4.
- **I. State verification (V1).** S1 and S7 offer "Verify with OneID or MyID" first; ACC-04 owns that flow and every transition into or out of `identity_level.level_2`.

### 5.4 States and transitions

ACC-03 owns `identity_level` with ACC-04 [02 §2.1] and adds no state or transition ([00 §5.5] RF-3).

| State | Meaning | Allowed transitions | Who/what triggers | Side effects |
|---|---|---|---|---|
| `identity_level.level_0` ("Phone only") [02 §8.4.1] | Verified phone, nothing bound; set by ACC-01 at creation | → `level_1` (BR-11, BR-13); → `under_review` when the value is bound elsewhere (BR-10); → `level_2` (V1, ACC-04) | Holder; `centre_registrar`; `system` | Gated actions open S1 |
| `identity_level.level_1` ("Self-declared") | A person key, a document on file, legal names and the attestation; flag `desk_checked` (BR-14) | → `under_review`: collision on a new value (BR-10), desk mismatch (BR-13), dispute (BR-19); → `level_2` (V1) | Holder; `centre_registrar`; `system` | Gates unlocked; readers recompute (BR-11) |
| `identity_level.level_2` ("State-verified", V1) | Set by ACC-04 | → `level_1` after a document change; → `under_review` (ACC-04) | `system` on ACC-04 results | ACC-04's |
| `identity_level.under_review` ("Under review") | Disputed identity; acts as level 0 for gates | → the level before, a corrected `level_1` or `level_0` (BR-20, BR-21); → `level_2` (V1); a merge ends the duplicate through `account: active → merged` [02 §10.1] | `platform_admin` (USR-02); `system` | BR-18 effects; USR-02 Task; Notify holder [personal, T] |

Flags: `desk_checked` [02 §8.4.1] (BR-14); `account.identity_review` [02 §10.2.3], set by `system` under BR-4 and BR-13 and cleared by `platform_admin` in USR-02. ACC-03 reads `account` states (BR-26) and, through DNR-07 and GAM-06, `donation.unclaimed` and `donation.verified` [02 §7.2]. The [02 §15] cascades override every ACC-03 notice ([00 §5.1] MS-6).

### 5.5 Screens and key UI elements

- **S1 Why we ask.** The action that needs the step; three lines ("Centres compare it with your document at your visit"; "It keeps one person to one account"; "We never show it to anyone or put it in a message"); what to have ready; "Continue" and "Not now" (back to the action without it); from V1 "Verify with OneID or MyID". Every screen from S1 to S5 also says "Or show your ID card at a centre and staff will add it".
- **S2 PINFL.** One field with the numeric keypad; "Where do I find it?" (the back of the ID card under "Shaxsiy raqami", the passport data page, or my.soliq.uz with the document number and date of birth [03 §12]); the tick "I am not a citizen of Uzbekistan and have no PINFL". Soft-check dialog: "This does not look like a PINFL. Please compare it with your document." with "Check again" and "The number is correct".
- **S3 Document.** Type picker in the interface language; number field showing the expected pattern; issuing country for non-citizen types. Inline errors per BR-5.
- **S4 Name as on the document.** Surname, given name and optional patronymic; the other script shown to confirm (LOC-02); held values pre-filled for confirmation; desk- or state-sourced values read-only (DPR-01 BR-11).
- **S5 Check and save.** Masked summary, the attestation tick, "Save". While saving: "Saving"; on failure: "Not saved. Try again" (BR-11).
- **S6 Result.** Saved: what is now unlocked and "Continue". Held: "We need to check these details before we can add them. You can still book, walk in and donate; pledging and documents wait until the check ends, expected by DD.MM.YYYY. Showing your document at any centre speeds it up." with "Withdraw these details and enter others" when BR-21 allows. It never mentions another account.
- **S7 Identity (settings).** Level in words with its source (for example "Self-declared, checked at the Buxoro regional station on 14.10.2026"); PINFL masked with "Show"; documents with type, masked number and status; actions of BR-15 to BR-17; under review, the S8 content.
- **S8 Under review.** The held text of S6 with what continues, the due date and, after the SLA, "This is taking longer than usual"; the support route.
- **Empty, loading and error states.** S7 at level 0 shows "No identity details yet" and "Add"; a loading failure shows "Could not load your details" with "Try again"; a refused save names the field.

Staff surfaces belong to other features: the desk panel (DNR-01), the staff donor record (DNR-09 BR-8) and the review queue (USR-02).

Channel matrix ([00 §5.2]; ACC-03 is a PLT feature used on every donor surface):

| Step | Web | Telegram bot | Telegram mini app | SMS | Desk |
|---|---|---|---|---|---|
| Entry: a gated action or the Identity section | Complete | Handoff → mini app (gated buttons such as "Pledge", BOT-02) | Complete | None | Assisted (the registrar offers to record the details, DNR-01) |
| Identification of the person | Complete (ACC-01 code; Login Widget, ACC-02) | Complete (linked chat) | Complete (launch data, BOT-04) | None | Assisted (identity document) |
| Enter PINFL, document and names; attest | Complete | None: never in chat (BR-12); Handoff → mini app | Complete | None | Assisted (recorded from the document, BR-13) |
| Result; the gated action resumes | Complete | Notify (confirmation); the action continues in the mini app | Complete | Notify (desk-added notice only) | Assisted |
| Add a document; correct the PINFL | Complete (BR-15, BR-16) | Handoff → mini app | Complete | None | Assisted (BR-13) |
| Under review: status, withdrawal, evidence | Complete (S8) | Notify (start and outcome, link to S8) | Complete | Notify (start and outcome) | Assisted (comparison recorded as evidence, BR-13 (c)) |
| Recovery when a step fails | Complete (inline errors, "Not saved", support link) | Complete (Help → support, USR-06) | Complete | None | Assisted |
| State verification | Complete from V1 (ACC-04) | Handoff → mini app from V1 | Complete from V1 | None | None |

## 6. Business rules

- **BR-1 Meaning and display.** The level states how sure Bedonor is that the account belongs to the person it names and never anything about medical eligibility [00 §2.13 Identity level]. Holders see "Phone only", "Self-declared", "State-verified" (V1) or "Under review"; staff see the source as "Self-declared", "Self-declared, desk-checked" or "State-verified" ([02 §8.4.2] invariant 9; DNR-09 BR-8). Requesters, hosts, organisations and the public never see a level, only the verified mark where SAF-01 and DPR-08 define it [00 §2.14 Verified mark].
- **BR-2 What level 1 needs.** A person key, which is the PINFL or, for a non-citizen without one, the key document (BR-6); at least one identity document on file (BR-5); the legal surname and given name in both scripts (BR-7); and the attestation (BR-8). Level 1 never needs a birth date, sex, photo, address or document image. A desk check never raises the level above 1 ([02 §8.4.2] invariant 2); only ACC-04 sets level 2.
- **BR-3 PINFL entry.** Spaces, dashes, dots and invisible characters are removed and other digit forms read as 0-9, as ACC-01 BR-2 does for phone numbers. Hard rules: exactly 14 digits, no letters, not 14 identical digits, not on the seeded example list (section 6). A hard failure is an inline error and nothing is checked further.
- **BR-4 Soft checks and the layout setting.** While `identity.pinfl_layout_confirmed` is off ([03 §4]; [03 U1]), four checks only prompt: the first digit is one [03 §4] gives for a living person; digits 2 to 7 form a real birth date in that century and not in the future; the check digit matches the [03 §4] formula; and, where DPR-01 holds them, the encoded birth date and sex equal the declared ones. A failure shows the S2 dialog once; "The number is correct" saves with `pinfl_check` = `not_passed`, which staff see as "PINFL check not passed: compare with the document" until a desk check (BR-14). Nothing is derived from the PINFL below level 2 [00 §2.13 PINFL], and a disagreement with DPR-01 values also follows DPR-01 BR-10. `platform_admin` switches the setting on only after seeing how many bindings would fail, with a second `platform_admin` approving; from then the first three checks are hard for new entries, every existing binding that fails them gets `account.identity_review` with a USR-02 Task and the neutral notice (section 9) while its level stays, and the comparison with DPR-01 values stays a prompt.
- **BR-5 Document catalogue.** The seeded catalogue below (section 6) gives each type, who may use it, its number pattern and an optional accepted-until date; working names go through LOC-03. Numbers are stored in upper case without spaces, and Cyrillic look-alike letters are read as Latin (LOC-01 BR-19). A number that fails its pattern is an inline error. After a type's accepted-until date, new entries of that type are refused with "Please use your ID card".

| Type key | Name (uz-Latn / ru) | Who may use it | Number | Accepted until |
|---|---|---|---|---|
| `uz_id_card` | ID karta / ID-карта | PINFL holders | 2 Latin letters and 7 digits [03 §4] | — |
| `uz_passport` | Pasport / паспорт | PINFL holders | 2 Latin letters and 7 digits [03 §4] | The last day before old passports become void [03 §4] |
| `uz_driving_licence` | Yangi namunadagi haydovchilik guvohnomasi / водительское удостоверение нового образца | PINFL holders | 5 to 15 Latin letters and digits (format unverified, OQ-2) | — |
| `uz_military_id` | Harbiy guvohnoma / военный билет | PINFL holders | 5 to 15 Latin letters and digits (unverified, OQ-2) | — |
| `foreign_passport` | Xorijiy pasport / иностранный паспорт | Anyone, with the issuing country | 5 to 20 Latin letters and digits | — |
| `foreign_id_card` | Xorijiy ID karta / иностранное удостоверение личности | Anyone, with the issuing country | 5 to 20 Latin letters and digits | — |
| `citizenship_document` | Fuqarolikni tasdiqlovchi hujjat / документ о гражданстве | Non-citizens, with the issuing country or "Stateless" (OQ-3) | 5 to 20 Latin letters and digits | — |

- **BR-6 Citizens, residents and non-citizens.** A PINFL holder may use any type. A person without a PINFL must tick "I am not a citizen of Uzbekistan and have no PINFL" and use a non-citizen type with its issuing country; that document becomes the key document. The tick is unavailable with an Uzbek type, and S2's help sends a citizen to their document or my.soliq.uz. A person who later receives a PINFL adds it on S7: the PINFL becomes the key, the documents stay on file and BR-9 and BR-10 run on the PINFL.
- **BR-7 Legal names.** The surname, given name and patronymic are the account's single set of legal-name fields defined by DPR-01 (DPR-01 BR-6 to BR-9: the Latin form as on the document, a LOC-02 derived Cyrillic form, a source per field); ACC-03 is one more place that captures them. S4 pre-fills held values for confirmation, asks only for missing ones and never edits desk- or state-sourced values (DPR-01 BR-11). The address name of ACC-01 is unchanged.
- **BR-8 Attestation and consent.** "Save" needs the attestation tick ("These are my own details. Using someone else's details is not allowed, and centres check the document at every visit."), recorded with its PRA-01 version and time. Identity data rests on the ordinary-data consent (Personal Data Law ZRU-547 (2019) Art. 21; PRV-01); if the version the holder accepted does not list the PINFL and identity documents, PRV-01's re-consent runs before S5 (OQ-7). No health data and no health-data consent are taken here (`OD-09`).
- **BR-9 One person key, one account.** A PINFL, a key document and every document number on file, current or replaced, belong to at most one account at a time ([02 §8.4.2] invariant 1; [02 §10.1.2] invariant 1). Document numbers compare on type family (Uzbek or non-citizen), issuing country and normalised number. The check covers accounts in every state except `account.deleted`, `account.merged` and `account.archived`; a value on the SAF-03 blocklist counts as bound; from V1 a value keying a dependant profile leads to the DPR-09 claim offer instead of a review. Records that centres hold without an account (DNR-01 walk-in records, DNR-07 imports) are not bindings (BR-23). The first committed binding wins ([02 §1.6] R-4).
- **BR-10 Collision.** A save, correction, added document or desk entry that hits a bound value binds nothing. The attempting account moves `→ identity_level.under_review` with reason `pinfl_or_document_already_bound` (CFG-07 family `account_access`); the declared values are kept only in the USR-02 case; and the person sees S6's held message, worded identically whether the value is bound, reserved or blocklisted and never naming or hinting at another account. The account holding the binding keeps its state, and its holder gets one notice per case (section 9; OQ-4) unless the account receives no messages ([02 §10.1.2] invariant 6). When the other account is suspended, banned or blocklisted, the case is marked for USR-04 and, from V1, TRS-03.
- **BR-11 Saving.** One operation commits the transition (`identity_level: level_0 → level_1`, or no transition when a level-1 account adds values), the binding, documents, names, attestation, source and audit entry. S5 shows a result only after the commit and "Not saved. Try again" when it fails ([00 §5.3] DP-1 applied to the app); entries are never kept on the device. The change makes every reader recompute at once ([02 §8.4.2] invariant 8; [02 §1.6] R-10). Open pledges, appointments, intents and requests never change with the level ([02 §10.2.4] invariant 7). The action that opened S1 resumes with its inputs.
- **BR-12 Where the PINFL is asked.** Only on the signed-in web portal and mini app, and at a centre desk from the document. Never in the bot chat, by SMS, email, phone call or support chat, or by a volunteer. The bot deletes an incoming message holding a 14-digit number or a document-number pattern where Telegram allows it, never stores it and answers with the mini-app handoff. `support_agent` never asks for, types or reads out a PINFL or document number ([00 §4.7 SG-9]); knowledge checks use BR-24. Public pages and scam warnings say Bedonor never asks for a PINFL by phone or message (SAF-01, CNT-02).
- **BR-13 Desk recording.** Only a `centre_registrar` identifying an account holder through DNR-01, with the identity document in hand, records identity data on an account: never from the person's words and never on their own account ([00 §4.7 SG-2]). The visit always continues on the identity of the document ([02 §8.4.2] invariant 6; Ministry of Health Regulation 2556 (registered 15.01.2014, amended 2016 and 2022) Art. 12), and the holder is told of every change (section 9).
  - (a) Level 0: the registrar offers to add the details and records them unless the person declines; a refusal leaves the account at level 0 and changes nothing in the visit. If the names DPR-01 holds match the document within the variants DPR-01 BR-12 accepts, or DPR-01 holds no names yet and they are taken from the document, the registrar records the PINFL (or key document), type and number: `identity_level: level_0 → level_1` with source `desk` and `desk_checked`; a bound value follows BR-10. If the names do not match, nothing is recorded on the account, since [02 §8.4.1] gives level 0 no transition for it.
  - (b) Level 1: every check-in compares the document with the binding. The same person key sets `desk_checked` and adds the shown document if it is new. A different PINFL or key document, or a name difference that DPR-01 BR-12 calls unexplained, commits `identity_level: level_1 → under_review` with `identity_details_mismatch`. The same PINFL with a different birth date only sets `account.identity_review` (DPR-01 BR-12; OQ-1).
  - (c) Under review: the registrar records only "the document matches the account" or "does not match", attached to the USR-02 case as evidence; no identity value changes (DPR-01 BR-12).
- **BR-14 `desk_checked`.** Set with date, centre, site, registrar and the document type compared, at any connected centre. It stays when documents are added; it clears when the person key changes (BR-15, BR-16) or a review corrects the key without desk evidence. It removes the `not_passed` marker of BR-4. Together with level 1 it is what RPT-03 BR-21 needs for a Faxriy nomination (V1, G-16); no MVP gate requires it.
- **BR-15 Documents on file.** At most `identity_level.documents_max_count` per account. At level 1 and outside a review the holder adds a renewed or second document on S7; each new number passes BR-5 and BR-9. A renewal marks the old document `replaced`; replaced numbers stay on file and reserved, because certificates are matched against them (GMA-08 BR-11). For a non-citizen, a new key document needs the same names and issuing country as the current key and then becomes the key, with `desk_checked` cleared; otherwise it is refused with the desk route. When a document type passes its accepted-until date, held documents stay and the next gated action asks for a current document without changing the level.
- **BR-16 PINFL self-correction.** The holder may correct the PINFL on S7 at most `identity_level.pinfl_self_corrections_max_count` times, and only while `desk_checked` is off, no platform document has been issued to the account (PUB-10), no record has been claimed (DNR-07) and no review is open. The new value passes BR-3, BR-4, BR-9 and BR-10; the old one moves to the identity history; readers recompute. Otherwise S7 offers the desk (BR-13) or an ACC-06 correction request.
- **BR-17 Removal at the holder's request.** There is no self-service removal of the PINFL or of the last document. A request goes through ACC-06; when it is granted, `platform_admin` opens a USR-02 case, `system` commits `identity_level: level_1 → under_review` (reason code proposed in OQ-5) and the case is decided as removed (BR-20 (c)), so the level never drops silently ([02 §8.4.2] invariant 3). The holder is told beforehand that pledging, platform documents, Faxriy counting and every staff role stop (ACC-07). The removed values stay in the identity history for the retention of section 10.
- **BR-18 Under review.** The account acts as level 0 for every gate of BR-22 ([00 §4.2]), but S1 is not offered: a gated action shows S8 with refusal reason `identity_level` (ACC-07). Identity fields are locked (DPR-01 BR-12). Open commitments continue and their crediting follows the centre's record. The account is not matched for request alerts (G-3), has no leaderboard row (GMA-03 BR-1), its Faxriy progress is frozen (G-9), platform documents and GMA-08 items wait (G-8, G-10), and staff and partner assignments cannot be used (ACC-07 BR-14). Nothing stops the person donating: the desk works on the document, as [02 §15.1] CS-6 holds for account restrictions.
- **BR-19 Opening a review.** `system` commits the entry with one CFG-07 `account_access` reason: `pinfl_or_document_already_bound` (BR-10), `identity_details_mismatch` (BR-13), or `identity_disputed` when USR-02 opens a dispute case (a report that an account uses someone else's identity, an impersonation report routed from SAF-02 or TRS-01, or a disputed merge); from V1 ACC-04 adds the state-data mismatch. Each entry stores the level before, opens a USR-02 Task with the reason, the evidence, the other account where one exists and a summary of open commitments, and marks the Task "priority" when the account holds a staff or partner assignment (ACC-07 BR-14). The holder is told (section 9).
- **BR-20 Deciding a review.** `platform_admin` decides in USR-02 [00 §4.6 M43] within `identity_level.review_sla_working_days`, counted under [02 §1.6] R-5 with Monday to Friday and the CFG-03 holiday calendar as the platform's working days; past it the Task is escalated [02 §8.4.3] and S8 says "This is taking longer than usual". Evidence comes from a desk comparison at any connected centre (BR-13 (c)) or USR-02's remote route; ACC-03 stores no document image. Outcomes, each audited and notified:
  - (a) confirmed: back to the level before; where held values were the subject, they are bound once no other account holds them (after (c) on that account, or after its deletion);
  - (b) corrected: `level_1` with values corrected from the document, and `desk_checked` only if a desk comparison covered them;
  - (c) removed: `level_0`; values found to be another person's are released, or blocklisted when USR-04 bans the account (SAF-03);
  - (d) same person: USR-02 sets `account.merge_proposed` and merges at the end of `account.merge_dispute_days`; the survivor holds the binding with the stronger source (state, then desk, then self; DPR-01 BR-32) and the higher level either account held before the review; the duplicate ends through `account: active → merged` [02 §10.1];
  - (e) from V1, `level_2` on an ACC-04 result.
  The account holding the binding in a collision moves to `under_review` with `identity_disputed` only when the reviewer opens a dispute case on it (BR-19), with notice.
- **BR-21 Withdrawing a held declaration.** While a review opened by the holder's own declaration (BR-10) has no decision, S6 and S8 offer "Withdraw these details and enter others", at most `identity_level.withdrawals_max_count` times within `identity_level.withdrawal_window_days`. `system` returns the account to the level before, closes the case as withdrawn (kept for SAF-03 and, from V1, TRS-03 pattern checks) and opens S1. Desk mismatches and disputes cannot be withdrawn.
- **BR-22 Gating matrix.** Minimums live in ACC-07's versioned access configuration and are checked at the moment of the action ([02 §1.6] R-4). ACC-03 confirms with ACC-07 BR-5 the ACC-03 part of [00 §6.2] PR-1 and closes [02 §17 OI-18]: level 1 gates pledging, platform documents and Faxriy counting. A requirement written "2 once ACC-04 is live" accepts level 1 until then ([00 §4.2]). A feature needing a gate not listed proposes a row to this PRD. Documents a centre hands over at the desk against the identity document, such as the replacement-donation certificate (MOD-02), are not gated by the account's level: the document in hand decides.

| # | Action | Owner | Minimum | At level 0 | Under review | From |
|---|---|---|---|---|---|---|
| G-1 | Register, sign in, manage own account, preferences and consents | ACC-01, ACC-05, NTF-02, PRV-01 | 0 | — | Allowed | MVP |
| G-2 | Donor profile, self-check, booking, walk-in intent | DPR-01, ELG-01, APT-02, APT-07 | 0 | — | Allowed; identity fields locked | MVP |
| G-3 | Be matched for request alerts; the needs feed | RSP-01, RSP-05, RSP-02 | 0 | Matched; "Pledge" opens S1 | Not matched; "Pledge" shows S8 | MVP |
| G-4 | Pledge, including multi-visit pledges, in any channel | RSP-03, BOT-02 | 1 | S1, then the pledge resumes | Refused | MVP |
| G-5 | Submit an anonymised request; claim a guest request; manage own requests | REQ-01, REQ-03 | 0 | — | Allowed | MVP |
| G-6 | Name the patient or add a photo with publication consent | REQ-01, PRV-05 | 1 | S1, or continue anonymised | Refused; continue anonymised | MVP |
| G-7 | Accept a delegation of a request | REQ-03 | 1 | S1 | Refused | MVP |
| G-8 | Receive, open or request a platform document with a verification code | PUB-10, DPR-04, DPR-05; DPR-06, DNR-06 (V1) | 1 | Panels show with "Add your PINFL and document" | Held (DPR-06 BR-3) | MVP |
| G-9 | Faxriy progress counting | GAM-06 | 1 | Records kept; counting starts when the level rises ([02 §7.5] rule C-5) | Frozen | MVP |
| G-10 | Submit a self-reported donation for verification | GAM-01, DNR-08, GMA-08 | 1 | S1 before the upload | Items held (GMA-08 BR-6) | MVP |
| G-11 | Claim an unclaimed record in the app | DNR-07 | 1, with the match of BR-23 (b) | S1 | Refused | MVP |
| G-12 | Accept a role invitation; use any centre, hospital, regional or platform role | ACC-08, ACC-07 | 1 | S1 inside acceptance | Paused (ACC-07 BR-14; ONB-04 BR-6 (f)) | MVP |
| G-13 | Submit a centre application; accept as authorised signatory | ONB-01 | 1 | S1 | Refused | MVP |
| G-14 | Tiers, badges and regular-donor status | GAM-02, GAM-03, GAM-07 | 0 | — | Not gated here (GAM-07 BR-7) | MVP |
| G-15 | A leaderboard row | GAM-05, GMA-03 | 0 | — | No row (GMA-03 BR-1) | MVP |
| G-16 | Faxriy nomination | RPT-03, GMA-04 | 1 with `desk_checked`, or 2 (RPT-03 BR-21) | — | Refused | V1 |
| G-17 | Dependant profiles; team champion; organisation lead; volunteer roster access | DPR-09, GRW-02, ACC-09, DRV-08 | 1 | S1 | Refused | V1 |
| G-18 | `super_admin` | USR-03, ACC-07 | 2 once ACC-04 is live (ACC-07 BR-5) | — | Paused | V1 |
| G-19 | Sex and birth date read from the PINFL; e-signed health-data consent | ACC-04, PRV-01 | 2 | — | — | V1 |

- **BR-23 What centres may match against.**
  - (a) RSP-01 matches accounts at levels 0, 1 and 2 and never accounts under review (G-3).
  - (b) Records that centres hold under a PINFL or document number without an account link (DNR-07 imports, DNR-01 walk-in records and the visits and deferrals recorded on them) join an account only through a desk identification on the document (DNR-01); an in-app claim at level 1 when the PINFL and the import's document number both match, and the birth date as well where both records hold one (DNR-07; [02 §7.2] `unclaimed`); or, from V1, a state-verified PINFL (ACC-04).
  - (c) A self-declared PINFL never shows its holder anything from a centre-held record: not its existence, centre, dates, deferral or result (Health Law 265-I Art. 45; `OD-05`). Staff searching by a PINFL see a self-declared account as a candidate marked "Self-declared: compare with the document" (DNR-01, DNR-09).
  - (d) Every safety decision stays at the desk on the document.
- **BR-24 Comparison without disclosure.** Features that check a number typed by a person or a reviewer (GMA-08 BR-11, DNR-08, the ACC-05 knowledge check on the last four PINFL digits, DNR-01 search) receive only `matches`, `does_not_match` or `not_comparable` against the account's PINFL and its current and replaced documents. The stored value is never returned to them, and each comparison is audited with the requesting feature and outcome.
- **BR-25 Visibility and masking.** The holder sees their values on S7, masked by default (`**********1234`; "ID card `******567`") with "Show". Centre staff in their PRV-02 scope see the last four PINFL digits and the document type with its last three characters, and "Not applicable" for a non-citizen's PINFL (DNR-09 BR-8). `platform_admin` in a USR-02 case and `compliance_officer` on a data-subject request see full values, each read audited (PRV-03). `support_agent` and `platform_moderator` see masked values. PINFLs and document numbers never appear in messages, the DPR-03 QR payload, exports (PRA-03 BR-25), staff notes (DNR-09 BR-18), share cards or public pages, nor in any log except the restricted identity history and audit.
- **BR-26 Account states, rollout and deletion.** S1 and S7 work in `account.active`, with or without the flag `restricted`, and in `account.suspended`, whose holders keep their own data [02 §10.1]; in `account.pending_deletion` they say "Cancel your deletion request first"; `account.banned` holders see only their data rights. The step is never gated by region (CFG-06). Deletion (ACC-06) ends the binding when the account becomes `account.deleted`; the values become free unless SAF-03 blocklisted them after a ban. An account in `account.deceased` (V1) keeps its binding until `account.archived`.
- **BR-27 Minors and age signals.** An encoded birth date showing a minor is only a BR-4 prompt. When a desk document shows a holder under `eligibility.age.min_years` [01 §4.1], ACC-01 BR-15 applies and ACC-03 adds nothing.
- **BR-28 Interim limits.** SAF-03 owns throttling. Until it is live, the seeds of section 6 apply to saves that reach BR-9; format errors do not count. Past a limit S5 shows the next allowed time and the desk route, in the same words for everyone.

Parameters. Existing parameters keep their values in their home sections ([00 §5.5] RF-2). The new ones are proposed for [02 §16.6] (OQ-6); at MVP they are seeded configuration [00 §2.15 Seeded configuration] that `platform_admin` changes through a configuration release.

| Parameter | Default | Who can change | Used in |
|---|---|---|---|
| `identity_level.review_sla_working_days` [02 §16.6] | As [02 §16.6]; ACC-03 confirms it ([02 §17 OI-08]) | Owner of `02-lifecycles` | BR-20 |
| `account.merge_dispute_days`, `account.merge_reversal_days` [02 §16.8] | As [02 §16.8] | USR-02 | BR-20 |
| `eligibility.age.min_years` [01 §4.1] | As [01 §4.1] | Rule profile only (RUL-01) | BR-27 |
| `identity_level.documents_max_count` (proposed) | 5 | `platform_admin` | BR-15 |
| `identity_level.pinfl_self_corrections_max_count` (proposed) | 1 | `platform_admin` | BR-16 |
| `identity_level.withdrawals_max_count` (proposed) | 1 | `platform_admin` | BR-21 |
| `identity_level.withdrawal_window_days` (proposed) | 365 | `platform_admin` | BR-21 |

| Setting (not a parameter) | MVP seed | Who can change |
|---|---|---|
| `identity.pinfl_layout_confirmed` | Off until [03 U1] is confirmed | `platform_admin` with a second `platform_admin` approving (BR-4) |
| Identity-document catalogue | The seven types of BR-5, with the accepted-until date of `uz_passport` from [03 §4] | `platform_admin`, configuration release after legal review |
| Example-PINFL list | Published sample numbers, including the dhp.uz example of [03 §4] | `platform_admin`, configuration release |
| Interim identity limits (BR-28) | Per account, 5 saves reaching BR-9 in a rolling 24 hours; per device, saves from 3 different accounts in 24 hours | SAF-03 (proposed seed) |
| Texts: S1 purpose notice and attestation; screens; notices | uz-Latn, uz-Cyrl and ru | PRA-01 (purpose notice, attestation); LOC-03 and NTF-03 (screens and notices) |

## 7. Data

| Field | Type | Required | Validation / allowed values | Notes (PII, visible to whom) |
|---|---|---|---|---|
| Identity level | Enum `level_0`, `level_1`, `level_2`, `under_review` | Yes | [02 §8.4.1]; `level_0` at creation | Self; centre staff with source (DNR-09); platform. Never requesters or the public |
| Level before review | Enum `level_0`, `level_1`, `level_2` | While under review | — | Platform; restored by BR-20 or BR-21 |
| Level source | Enum `self`, `desk`, `state` (V1) | At level 1 or 2 | — | Drives the staff wording of BR-1 |
| PINFL | Text, 14 digits | Unless the non-citizen tick is set | BR-3, BR-4; unique (BR-9) | Personal; masked (BR-25) |
| PINFL check result | Enum `passed`, `not_passed`, `not_run` | With a PINFL | BR-4 | Staff marker until desk-checked |
| Non-citizen declaration | Yes, with time | Without a PINFL | Only with a non-citizen type (BR-6) | Self; staff see "Not applicable" for the PINFL |
| Identity documents | List of up to `identity_level.documents_max_count`; each: type (enum, BR-5), number (text, normalised), issuing country (ISO 3166-1 alpha-2 or "Stateless"), source (`self`, `desk`, `state`), added at, status (`in_use`, `replaced`), key document (yes or no), last desk comparison (date, centre) | At least one at level 1 | BR-5, BR-6, BR-15; unique (BR-9) | Personal; masked (BR-25) |
| Legal names | The DPR-01 fields: surname, given name, patronymic in both scripts, previous surnames | Surname and given name at level 1 | DPR-01 BR-6 to BR-9 | Personal; DPR-01 visibility |
| `desk_checked` | Flag with date, centre, site, registrar, document type compared | No | BR-13, BR-14 | Holder sees the centre and date; staff see the same |
| Attestation | PRA-01 text version and time | At level 1 | BR-8 | Self; `compliance_officer` |
| Consent reference | PRV-01 log entry of the ordinary-data consent version | Yes | BR-8 | Self; `compliance_officer` |
| Review case reference | USR-02 case, CFG-07 reason, opened at, due at, priority flag | While under review | BR-19, BR-20 | Holder sees status and due date only |
| Held declaration | Values declared in a collision, stored only in the USR-02 case | In collision reviews | BR-10 | `platform_admin` only |
| Withdrawals used | Count with dates | System | BR-21 | Platform |
| Self-corrections used | Count | System | BR-16 | Platform |
| Identity history | Earlier PINFL and document values with dates, source and reason | System | BR-16, BR-17, BR-20 | `platform_admin` in USR-02 and `compliance_officer`, every read audited |
| `account.identity_review` | Flag with reason | System | BR-4, BR-13 | [02 §10.2.3]; holder sees "We need to check your details" |

Reference data: the identity-document catalogue and the example-PINFL list (section 6); ISO 3166-1 countries with an entry "Stateless"; the CFG-07 `account_access` codes; the CFG-03 holiday calendar; texts from PRA-01, LOC-03 and NTF-03.

## 8. Edge cases and error handling

| # | Scenario | Expected behaviour / business handling |
|---|---|---|
| EC-1 | PINFL typed with spaces, dashes, invisible characters or other digit forms | Normalised (BR-3) |
| EC-2 | 13 or 15 digits, a letter, 14 identical digits or a published sample number | Inline error; nothing checked further (BR-3) |
| EC-3 | Check digit or encoded date fails while the layout is unconfirmed | One prompt; saved as `not_passed` if confirmed (BR-4) |
| EC-4 | Encoded birth date or sex differs from DPR-01 | Prompt only; DPR-01 BR-10 marks the re-check; nothing derived (BR-4) |
| EC-5 | Encoded birth date shows a minor | Prompt only; ACC-01 BR-15 only on a desk document or, from V1, OneID (BR-27) |
| EC-6 | Person does not know their PINFL | S2 help; or the desk (BR-13) |
| EC-7 | Same person with an older account on another number | Collision review; USR-02 merges; neutral message (BR-10, BR-20 (d)) |
| EC-8 | One-digit typo hits another account's PINFL | Collision review; one withdrawal and retype (BR-21) |
| EC-9 | Deliberate use of another person's PINFL | Collision review; the bound holder is told; the reviewer removes the values and USR-04 may sanction (BR-10, BR-20 (c)) |
| EC-10 | Value of a banned account, or blocklisted | Same held message; the case is marked for USR-04 (BR-10) |
| EC-11 | Two accounts save the same PINFL at the same moment | First committed binds; the other goes to review (BR-9) |
| EC-12 | The holder and a registrar write different values at once | First committed wins; the second is a collision or a desk mismatch (BR-10, BR-13) |
| EC-13 | Non-citizen without a PINFL | Non-citizen path keyed on the document (BR-6) |
| EC-14 | Non-citizen later receives a PINFL | Added; the key moves to the PINFL; uniqueness runs (BR-6) |
| EC-15 | Citizen tries the non-citizen tick with an Uzbek document | Unavailable; help shown (BR-6) |
| EC-16 | Old-style passport after its accepted-until date | New entries refused; held ones stay; current document asked at the next gated action (BR-5, BR-15) |
| EC-17 | Both a passport and an ID card | Both on file; either works at the desk (BR-15) |
| EC-18 | Renewed document | Added; the old one `replaced` and still reserved (BR-15) |
| EC-19 | Non-citizen renews the key passport | Key moves when names and country match; otherwise the desk route (BR-15) |
| EC-20 | Surname changed after marriage | DPR-01 BR-8 and BR-12; the PINFL is unchanged; no review |
| EC-21 | Name typed in Cyrillic; apostrophe or Russian spelling variants | LOC-02 derivation to confirm; the desk updates variants without review (BR-7; DPR-01 BR-12) |
| EC-22 | Document number in Cyrillic look-alikes or lower case | Read as upper-case Latin (BR-5) |
| EC-23 | Document number on file in another account, current or replaced | Collision (BR-9, BR-10) |
| EC-24 | Self-correction after a desk check, an issued document or a claim | Refused; desk or ACC-06 (BR-16) |
| EC-25 | Holder asks to remove their PINFL | ACC-06 request; review path to level 0; roles stop (BR-17) |
| EC-26 | A level-0 account presented at the desk by another person (shared phone, a relative's QR card) | Names differ: nothing recorded; the visit runs on the document (BR-13 (a)) |
| EC-27 | Level-1 account; the document shows another PINFL | `under_review` with `identity_details_mismatch`; the visit runs on the document (BR-13 (b)) |
| EC-28 | Same PINFL, different birth date on the document | `account.identity_review` only; the level stays (BR-13 (b); OQ-1) |
| EC-29 | Registrar at their own account | Refused (BR-13) |
| EC-30 | Desk degraded or offline | Paper fallback below; the level rises only on the committed back-entry |
| EC-31 | Person under review comes to donate | Donation on the document; the comparison attached as evidence (BR-13 (c), BR-18) |
| EC-32 | Under review with open pledges, bookings or requests | They continue; crediting follows the centre record (BR-18) |
| EC-33 | Review past its SLA | Escalated; S8 says it is taking longer (BR-20) |
| EC-34 | Staff member's account enters review mid-shift | ACC-07 BR-14; colleagues and paper carry on |
| EC-35 | Collision with an account in `account.pending_deletion` | Review; the reviewer may wait for the deletion, then bind the values to the new account (BR-20 (a)) |
| EC-36 | Collision with an account in `account.deceased` (V1) | Review with USR-09 context |
| EC-37 | PINFL typed into the bot chat | Deleted where Telegram allows; never stored; handoff (BR-12) |
| EC-38 | Someone phones or writes asking for a PINFL "from Bedonor" | Bedonor never asks; scam warning; report through SAF-02 (BR-12) |
| EC-39 | Connection drops before the save commits | "Not saved"; nothing on the device; re-entry (BR-11) |
| EC-40 | Self-declared PINFL matches an unclaimed import | Claim prompt only when the import's document number also matches; otherwise the desk claim (BR-23 (b)) |
| EC-41 | Self-declared PINFL matches a deferral or exclusion at a centre | Nothing shown to the holder; staff see the candidate marker (BR-23 (c)) |
| EC-42 | Faxriy threshold already met when level 1 is reached | Counting runs at once; GAM-06 sends its own notice (G-9) |
| EC-43 | Account suspended, banned or pending deletion | Suspended: allowed; pending deletion and banned: refused (BR-26) |
| EC-44 | Account deleted | Binding ends; values free unless blocklisted (BR-26) |
| EC-45 | Duplicate accounts merged | Survivor keeps the binding with the stronger source and the higher level (BR-20 (d)) |
| EC-46 | Layout confirmed after launch | Failing bindings get `account.identity_review` (BR-4) |
| EC-47 | Limits exceeded | Next allowed time and desk route (BR-28) |
| EC-48 | Level-2 holder changes document (V1) | ACC-04; level 1 until re-verified |
| EC-49 | Staff invitation expected name differs from the declared name | ONB-04 BR-6; not a review |
| EC-50 | Value keys a dependant profile (V1) | DPR-09 claim offer, not a review (BR-9) |
| EC-51 | Same document number issued by two different countries | Not a collision (BR-9) |
| EC-52 | Level-0 donor taps "Pledge" on a bot alert | Handoff to the mini app at S1; the pledge resumes (G-3, G-4) |

**Offline and low-literacy** ([00 §5.2] OL-1 to OL-6):

- **OL-1 No connection.** The step needs a connection, but nobody needs level 1 to donate: the desk works on the document and can raise the level at the visit (BR-13), and the QR card shows the level offline (DPR-03).
- **OL-2 No smartphone.** The registrar records the details from the document (BR-13). From V1 a proxy's dependant profile is keyed on the dependant's own PINFL (DPR-09), never on the proxy's.
- **OL-3 Shared phone.** Values are masked on S7, never sent in messages and never kept on the device; the PIN lock protects the app (ACC-05). A relative must not enter their own PINFL into another person's account: the attestation says so and the desk catches it (BR-13).
- **OL-4 Low literacy.** One question per screen, the numeric keypad for the PINFL, the document pattern shown, "Where do I find it?" in plain words, and on every screen the desk alternative; plain-language variants from V1 (PUB-06).
- **OL-5 Language and script.** uz-Latn, uz-Cyrl and ru at MVP, Karakalpak and donor English from V1 (LOC-04); names in either script with LOC-02 derivation; document numbers always in Latin letters.
- **OL-6 Data cost.** Five small screens without images or maps; the my.soliq.uz help link opens only on request.

**Desk on a degraded connection** ([00 §5.3]; the desk part of ACC-03):

| Step | Degraded | Offline or platform unavailable | Paper fallback | Back-entry and reconciliation |
|---|---|---|---|---|
| Record the PINFL and document on an account (BR-13) | Shown as saved only when committed (DP-1) | Not recorded; the QR payload still shows the level; the visit continues on the document | Identity document details in the daily donor log and the identification number on the paper questionnaire (RPT-05; Regulation 2556 App. 1) | Entered before the close-out with the paper reference and original time (DP-6); BR-9 and BR-13 run at entry, so a collision or mismatch found then opens the review; the level rises only on the committed entry (DP-8) |
| Desk check of an existing binding | The last loaded level and source with their time | The level from the QR payload | The comparison noted in the daily donor log | `desk_checked` set at back-entry with the original date |

## 9. Notifications and integrations

| Message | Trigger | Recipient | Class | T or B | Channels | Notes |
|---|---|---|---|---|---|---|
| Identity details saved | `identity_level: level_0 → level_1` by the holder (BR-11) | Holder | `personal` | T | Linked bot; inbox from V1 (NTF-04); never SMS | At once; what is unlocked; "the centre checks your document at your next visit"; no digits |
| Identity details added at a centre | `level_0 → level_1` or `desk_checked` set at the desk (BR-13) | Holder | `personal` | T | NTF-01 cascade | At once; the centre's name; "If this was not you, contact support"; no digits |
| We are checking your details | Entry into `identity_level.under_review` (BR-19) | Holder | `personal` | T | NTF-01 cascade; S8 | At once; what pauses, what continues, the due date, how to help; never the reason detail or another account |
| Check finished | `under_review →` any level (BR-20, BR-21) | Holder | `personal` | T | NTF-01 cascade | At once; neutral outcome; after removal, "add your own details" |
| Someone tried to add your details | Collision on the holder's binding (BR-10) | Holder of the binding | `personal` | T | NTF-01 cascade | Once per case; nothing about the other account; the support route |
| Please check your details | `account.identity_review` set under BR-4 | Holder | `personal` | T | NTF-01 cascade | Neutral wording of [02 §10.2.3] |
| Review Task, priority mark and escalation | BR-19, BR-20 | `platform_admin` (USR-02 queue) | — | — | Admin Portal Task | Staff accounts marked "priority"; ACC-07 sends the staff-access notice to granting administrators |

Every message goes through NTF-01 with an NTF-03 template, carries no PINFL or document number (BR-25), reaches only verified destinations ([00 §5.1] MS-5) and yields to the [02 §15] cascades. None is budgeted.

- **Calls:** ACC-01 (account and initial level), ACC-07 (gate checks, refusal reason `identity_level`), DPR-01 (legal names, birth date, sex, re-check marker), LOC-02, SAF-03 (duplicate signals, blocklist, limits), USR-02 (review cases, decisions, merges), PRV-01 and PRA-01 (consent, attestation and purpose texts), PRV-03, NTF-01, NTF-03, CFG-03 (holiday calendar), CFG-07 (`account_access` codes), DNR-07 (claim prompt input), ACC-06 (removal and correction requests), USR-04 (sanctions after misuse).
- **Called by:** ACC-01 (initial level), DNR-01 (desk recording and evidence), the gated features of BR-22 (RSP-03, BOT-02, REQ-01, PRV-05, REQ-03, DPR-04, DPR-05, PUB-10, GAM-06, GAM-01, DNR-07, ACC-08, ONB-01, ONB-04) and the readers RSP-01, DPR-02, DPR-03, DNR-09, GMA-03, GMA-08, DNR-08, ACC-05, BOT-01, SAF-03, USR-01, SHD-05; from V1 ACC-04, DPR-06, DNR-06, DPR-09, GRW-02, ACC-09, DRV-08, RPT-03, GMA-04, USR-09.

## 10. Permissions and privacy

- **Who may do what.** Holders manage their own identity data ([00 §4.1] rule 9); `centre_registrar` records from the document at the desk [00 §4.6 M07, M14]; `platform_admin` decides reviews, corrections and removals [00 §4.6 M43]; `platform_moderator`, `support_agent` and `compliance_officer` read review status [00 §4.6 M43]; `compliance_officer` handles ACC-06 removal requests [00 §4.6 M57]. Nobody records identity data or an attestation for another person outside the desk rule of BR-13 ([00 §4.7 SG-9]), and staff never act on their own record ([00 §4.7 SG-2]).
- **Personal data.** PINFL, document types and numbers, issuing countries, legal names, attestation, desk-check records, review cases and the identity history. None of it is health data; the level says nothing medical (BR-1).
- **Legal basis and operator** ([00 §5.4] LC-8):

| Data flow | Legal basis | Operator | Processors |
|---|---|---|---|
| PINFL, documents, legal names and attestation entered by the holder | Ordinary-data consent (ZRU-547 Art. 21; PRV-01) | Platform operator (`OD-14` default) | None; messages carry no identity values |
| Identity details recorded at the desk | For the centre's visit record, the identity check of Regulation 2556 Art. 12; for the account binding, the holder's ordinary-data consent | The centre for its visit record; the platform operator for the binding (`OD-14`) | None |
| Duplicate checks, collisions, reviews, blocklist checks and comparisons | The terms of use and the operator's duty to protect accounts and prevent fraud (ZRU-547 Art. 18 per the research, (unverified), [00 §5.4] LC-6) | Platform operator | None |
| State verification (V1) | ACC-04 | Platform operator | OneID and MyID (`OD-14`) |

- **Localisation of data.** PINFLs and document numbers are not biometric, genetic or telecom-user data under ZRU-547 Art. 27-1 [03 §1]; hosting follows `OD-14`, and identity values never go to Telegram or SMS gateways (BR-25).
- **Retention.** The binding, documents and identity history last while the account exists and are erased at deletion (ACC-06), except pseudonymised audit entries and, after a ban, SAF-03 blocklist entries (PRV-04, V1). Values a centre wrote into its own records stay with the centre under Regulation 2556 Art. 17. Held declarations stay only in the USR-02 case, under USR-02's retention (proposed seed: deleted two years after the decision unless a misuse finding keeps them in a TRS-03 file).
- **Audit** (PRV-03, [02 §1.6] R-2): every `identity_level` transition with actor, role, scope, channel, previous and new state, reason and time; saves with soft-check overrides; desk recordings and comparisons (centre, site, registrar, document type); added and replaced documents; PINFL corrections with masked old and new values; attestation versions; collisions; reviews opened, escalated, decided and withdrawn; full-value reads (BR-25); comparisons (BR-24); changes to the settings of section 6, with both approvers for the layout setting.

## 11. Localization and regional notes

- Names follow DPR-01 and LOC-02: the Latin form as on the document, a derived Cyrillic form to confirm, Karakalpak letters accepted, apostrophe forms stored as the official characters [03 §8], 2026 and older Latin spellings both valid [03 U9], and patronymics in either style or absent, never parsed [03 U10].
- Document numbers are always Latin letters and digits; Cyrillic look-alikes are read as Latin (LOC-01 BR-19). A PINFL, a document or a name never sets the interface language or script (LOC-01 BR-5).
- The PINFL is "JShShIR" (research) in Uzbek and "ПИНФЛ" in Russian [00 §2.13 PINFL]; S2's help quotes the card label "Shaxsiy raqami".
- Dates are DD.MM.YYYY; review due dates and working days use Asia/Tashkent and the CFG-03 holiday calendar ([02 §1.6] R-5).
- Region never limits the step (BR-26); [03 §3] regions play no part in identity.
- Some people prefer contact through family or female staff [03 §13], [03 U15]: the self-service path needs no conversation with staff, and the desk route stays optional.

## 12. Analytics and success metrics

Events: `identity_step_opened` (gate, channel), `identity_step_abandoned` (screen), `identity_soft_check` (check, overridden or corrected), `identity_saved` (source, citizen or non-citizen, document type), `identity_collision` (value kind: PINFL, key document, other document), `identity_desk_recorded` (raised, checked, no binding, mismatch, collision), `identity_review_opened` (reason, priority), `identity_review_decided` (outcome, working days, evidence route), `identity_review_overdue`, `identity_declaration_withdrawn`, `identity_document_added` (renewal or second), `identity_pinfl_corrected`, `identity_comparison` (requesting feature, outcome), `identity_gate_refused` (gate, level).

KPIs: the targets of section 2; conversion of G-4 prompts into pledges; soft-check override rate and the share of overridden values later desk-checked, which tests [03 U1]; review outcomes by reason; median days from collision to merge; zero identity values found in message, export or note audits.

## 13. Acceptance criteria

```
AC-1 (BR-3, EC-1) Given a PINFL typed with spaces, dashes and a zero-width space, then it is read as 14 digits and goes on to the BR-4 checks.
AC-2 (BR-3, EC-2) Given 13 digits, 15 digits, a letter, 14 identical digits or a number on the example list, then S2 shows an inline error and nothing is saved.
AC-3 (BR-4, EC-3) Given identity.pinfl_layout_confirmed off and a PINFL failing the check digit, when the person taps "The number is correct", then the account reaches identity_level.level_1 with pinfl_check not_passed, and staff see "PINFL check not passed: compare with the document".
AC-4 (BR-4, EC-46) Given the setting switched on by one platform_admin, then it takes effect only after a second platform_admin approves; afterwards a new PINFL failing the check digit is refused, and every existing binding failing it gets account.identity_review, a USR-02 Task and the neutral notice while its level stays.
AC-5 (BR-4, EC-4) Given a donor whose DPR-01 birth date differs from the one encoded in the PINFL, then one prompt shows, saving is possible, DPR-01 marks the re-check, and the birth date and sex used for dates are unchanged.
AC-6 (BR-2, BR-5, BR-7, BR-8, BR-11, BR-22) Given a level-0 donor who taps "Pledge", when they enter a PINFL passing every check, an ID card number, confirm their DPR-01 names and tick the attestation, then the account is identity_level.level_1 with source self, PRV-01 holds the consent and attestation versions, the pledge form reopens with its request and date, and "Identity details saved" goes to the linked chat and never by SMS.
AC-7 (BR-6, EC-13) Given the tick "I am not a citizen of Uzbekistan and have no PINFL", then only the three non-citizen types are offered, the issuing country is required, level 1 is reached keyed on that document and staff see "Not applicable" for the PINFL.
AC-8 (BR-6, EC-14) Given a non-citizen at level 1 who later adds a PINFL, then the PINFL becomes the key, the passport stays on file and the uniqueness check runs on the PINFL.
AC-9 (BR-6, EC-6, EC-15) Given an Uzbek document type selected, then the non-citizen tick is unavailable; S2's help names the ID card, the passport page and my.soliq.uz, and every screen from S1 to S5 offers the desk alternative.
AC-10 (BR-5, EC-22) Given "ас1234567" typed in Cyrillic lower case for an ID card, then it is stored as AC1234567; given "AC123456", then an inline error shows.
AC-11 (BR-5, BR-15, EC-16) Given a date after the accepted-until date of uz_passport, then a new passport entry is refused with "Please use your ID card"; an account whose only document is such a passport keeps its level and is asked for a current document at its next gated action.
AC-12 (BR-9, BR-10, EC-7, EC-9) Given a PINFL bound to account A, when account B saves it, then nothing is bound to B, B is identity_level.under_review with pinfl_or_document_already_bound, S6 shows the held message without any mention of another account, A's level is unchanged and A's holder receives exactly one "Someone tried to add your details" notice.
AC-13 (BR-10, EC-10) Given a PINFL bound nowhere but on the SAF-03 blocklist, when an account saves it, then the person sees the same held message word for word as in AC-12 and the USR-02 Task shows the blocklist entry and the USR-04 mark.
AC-14 (BR-9, EC-11, EC-12) Given two accounts saving the same PINFL at the same moment, then exactly one binding exists and the other account is under_review.
AC-15 (BR-9, EC-23, EC-51) Given a replaced document number held by account A, when account B adds the same type family, country and number, then B goes to review; given the same number with a different issuing country, then B's save succeeds.
AC-16 (BR-21, EC-8) Given a review opened by the holder's own save and not yet decided, when they tap "Withdraw these details and enter others", then the account returns to its level before, the case closes as withdrawn and S1 opens; a second collision within identity_level.withdrawal_window_days shows no withdrawal option.
AC-17 (BR-12, EC-37) Given a level-0 holder who sends a 14-digit number in the bot chat, then the bot deletes the message where Telegram allows, stores nothing and answers with the mini-app button to S1.
AC-18 (BR-12, BR-24, EC-38) Given a support agent in the USR-06 console, then no screen lets them type, read or confirm a full PINFL or document number, and the knowledge check returns only matches or does_not_match.
AC-19 (BR-13 (a)) Given a level-0 donor at the desk whose DPR-01 names match the ID card, when the registrar records the PINFL and number from the card, then the account is level_1 with source desk and desk_checked, and the holder receives "Identity details added at a centre" through the NTF-01 cascade.
AC-20 (BR-13 (a), EC-26) Given a level-0 account presented with a document whose names differ beyond DPR-01's variants, then nothing is recorded on the account, its level stays level_0 and the visit is recorded on the document.
AC-21 (BR-13 (b), EC-27) Given a level-1 account whose document shows a different PINFL, then identity_level: level_1 → under_review is committed with identity_details_mismatch, the profile is unchanged and the attendance proceeds on the document.
AC-22 (BR-13 (b), EC-28) Given the same PINFL and a different birth date on the document, then only account.identity_review is set and the level stays level_1.
AC-23 (BR-13, EC-29) Given a registrar opening their own account at the desk, then recording identity data is refused.
AC-24 (BR-13 (c), BR-18, EC-31) Given an account under review at the desk, then the registrar can record only "matches" or "does not match", which appears as evidence in the USR-02 case, no identity value changes and the donation can be recorded.
AC-25 (BR-14) Given a desk-checked level-1 account, when the holder adds a second document, then desk_checked stays; when a review corrects the PINFL without desk evidence, then desk_checked clears; when a not_passed PINFL is desk-checked, then the marker disappears.
AC-26 (BR-15, EC-17, EC-18) Given an ID card on file, when the holder adds a renewed ID card, then the old one is replaced and still reserved; when identity_level.documents_max_count documents are on file, then adding another is refused with the support route.
AC-27 (BR-15, EC-19) Given a non-citizen keyed on passport X, when they add passport Y with the same names and issuing country, then Y becomes the key and desk_checked clears; with a different surname, then Y is refused with the desk route.
AC-28 (BR-16, EC-24) Given a level-1 account without desk check, issued documents, claims or review, then one PINFL correction succeeds and moves the old value to the identity history; a second correction, or any correction after a desk check, an issued document or a claim, is refused with the desk and ACC-06 routes.
AC-29 (BR-17, EC-25) Given S7 at level 1, then no control removes the PINFL or the last document; given a granted ACC-06 removal, then the account passes through under_review to level_0, the holder was told beforehand what stops, and staff assignments become unusable.
AC-30 (BR-18, EC-32, EC-34) Given an account under review with an open pledge and a staff assignment, then a new pledge shows S8, the open pledge can still be credited, RSP-01 does not match it, it has no leaderboard row, a newly verified donation changes no Faxriy state, documents are held and the staff role is refused with ACC-07's message.
AC-31 (BR-19) Given any entry into under_review, then the USR-02 Task shows the reason code, the evidence, the other account where one exists, open commitments and, for an account with a staff assignment, the priority mark; the holder receives "We are checking your details".
AC-32 (BR-20, EC-33) Given a review opened on a Friday before a CFG-03 holiday, then its due date counts only Monday-to-Friday working days outside holidays; past the due date the Task is escalated and S8 says "This is taking longer than usual".
AC-33 (BR-20 (a)-(c)) Given reviews decided as confirmed, corrected and removed, then the accounts move respectively to their level before (held values bound once no other account holds them), to level_1 with corrected values, and to level_0, each with an audit entry and a "Check finished" notice.
AC-34 (BR-20 (d), EC-45) Given two accounts of one person, A desk-checked at level_1 and B under review, when the merge executes at the end of account.merge_dispute_days, then the survivor holds the binding with the desk source and level_1, and the duplicate is account.merged.
AC-35 (BR-20, EC-35) Given a collision with an account in account.pending_deletion, when the reviewer waits and the deletion executes, then the held values can be bound to the new account by a confirmed decision.
AC-36 (BR-22, G-4 to G-13) Given a level-0 account, when it tries each of pledging, naming a patient, accepting a delegation, opening a platform document, uploading a self-reported donation, claiming an unclaimed record, accepting a role invitation and submitting a centre application, then each opens S1 with the action named and resumes after level 1 is reached.
AC-37 (BR-22, EC-42) Given a level-0 donor whose verified free whole-blood records already reach the Faxriy threshold, when level 1 is reached, then GAM-06 counts them at once.
AC-38 (BR-22) Given ACC-04 not live, then no action requires level 2, and a requirement written "2 once ACC-04 is live" accepts level 1.
AC-39 (BR-23 (a), EC-52) Given an approved request, then RSP-01 includes matching donors at level 0 and excludes those under review; a level-0 donor tapping "Pledge" on the bot alert lands on S1 in the mini app and the pledge resumes after saving.
AC-40 (BR-23 (b), EC-40) Given a self-declared PINFL matching an unclaimed import whose document number also matches, then DNR-07's claim prompt shows; given an import without a document number, then no prompt shows and the claim is possible only at the desk.
AC-41 (BR-23 (c), EC-41) Given a self-declared PINFL matching a deferral recorded at another centre, then the holder sees nothing of it anywhere, and a registrar searching that PINFL sees the account marked "Self-declared: compare with the document".
AC-42 (BR-24) Given GMA-08's number check, then the reviewer receives only matches, does_not_match or not_comparable, never the stored value, and the comparison is audited with the requesting feature.
AC-43 (BR-25) Given a level-1 account, then the holder sees the masked PINFL with "Show", centre staff see the last four digits and the document type with its last three characters, a support agent sees masked values, and no message, QR payload, export or share card contains the PINFL or a document number.
AC-44 (BR-26, EC-43, EC-44) Given account.suspended, then S1 works; given account.pending_deletion, then S1 says "Cancel your deletion request first"; given an account deleted without a ban, then its PINFL can be saved by a new account without review.
AC-45 (BR-27, EC-5) Given a PINFL whose encoded birth date shows a minor, then only the BR-4 prompt shows; given a desk document showing a holder under eligibility.age.min_years, then ACC-01 BR-15 applies.
AC-46 (BR-28, EC-47) Given SAF-03 not live and five saves reaching the uniqueness check in 24 hours, when a sixth is tried, then it is refused with the next allowed time and the desk route; format errors do not count.
AC-47 (BR-11, EC-39) Given the connection drops after "Save" before commit, then S5 shows "Not saved", no level changes and reopening the step shows empty fields.
AC-48 (BR-1) Given a requester viewing a pledged donor, then no identity level appears anywhere; given staff viewing a desk-checked account, then the level reads "Self-declared, desk-checked".
AC-49 (BR-7, EC-21) Given names typed in Cyrillic on S4, then the derived Latin form is shown to confirm; given desk-sourced names, then S4 shows them read-only.
AC-50 (EC-49) Given a staff invitee reaching level 1 with a declared name that differs from the expected one, then ONB-04 BR-6 holds the acceptance and no identity review opens.
AC-51 (BR-9, EC-50) Given (V1) a PINFL that keys a dependant profile, when an account saves it, then DPR-09's claim offer shows and no review opens.
AC-52 (EC-30) Given the desk offline, when the PINFL is written in the daily donor log and back-entered before the close-out, then the level rises only when the back-entry commits, with the paper reference and original time.
AC-53 (BR-10, BR-20) Given a collision in which the reviewer finds that the values belong to the attempting account, when the reviewer opens a dispute case on the holding account, then that account moves to under_review with identity_disputed and its holder is told; once the values are removed from it, the attempting account's held values are bound and it reaches level_1.
AC-54 (BR-13 (a)) Given a level-0 account holder at the desk, when they decline the offer, then nothing is recorded on the account and the visit proceeds; given an account without DPR-01 names, when the registrar records the details, then the names are taken from the document with the desk source and the account reaches level_1 with desk_checked.
AC-55 (EC-20) Given a desk-checked donor whose surname changed after marriage, when the registrar records the new ID card with the same PINFL and birth date, then the new surname is recorded under DPR-01 BR-12 with the old one kept as previous, desk_checked stays and no review opens.
AC-56 (BR-10, EC-36) Given (V1) a PINFL bound to an account in account.deceased, when another account saves it, then the held message shows, the review opens with the USR-09 context and no notice is sent to the deceased account.
AC-57 (EC-48) Given (V1) a level-2 holder who adds a renewed passport, then ACC-04 moves the account to level_1 until re-verification, the holder is told and the PINFL binding stays.
```

## 14. Open questions

| # | Question | Recommended default | Owner |
|---|---|---|---|
| OQ-1 | [02 §8.4.1] lists a birth-date mismatch at the desk among the triggers of `level_1 → under_review`, while DPR-01 BR-12 sets only `account.identity_review`; DPR-01 BR-12 also sends an unexplained name to review at level 0, where [02 §8.4.1] has no such transition | BR-13: a birth date alone sets the flag; at level 0 a name mismatch records nothing; align the wording of [02 §8.4.1] | Lead product manager (owner of `02-lifecycles`) with the DPR-01 author |
| OQ-2 | Number formats of the new-format driving licence and the military document, and whether they print the PINFL (unverified) | Lenient patterns of BR-5; the PINFL is still asked | Product with legal, checking the issuing authorities' formats |
| OQ-3 | What "citizenship document" in Regulation 2556 Art. 12 covers, and which documents stateless persons and refugees hold | A non-citizen type with an issuing country or "Stateless" | Legal |
| OQ-4 | Should the holder of a bound value be told that someone tried to add it? | Yes, once per case, neutral (BR-10) | Product with the USR-02 author |
| OQ-5 | CFG-07 codes for ACC-03 outcomes | Add `declaration_withdrawn` (sys) for BR-21, `removed_at_holder_request` (per) for BR-17, and review outcomes `binding_confirmed`, `binding_corrected`, `binding_removed` (ver) to `account_access` | Owner of CFG-07 |
| OQ-6 | Add the proposed parameters of section 6 to [02 §16.6] | Adopt as proposed | Lead product manager |
| OQ-7 | Does the ordinary-data consent text list the PINFL and identity documents, or is a separate consent needed at S5? | Listed in the ordinary-data consent (PRA-01); re-consent before S5 for older versions (BR-8) | Legal with the `compliance_officer` |
| OQ-8 | Gates proposed to other owners: level 1 before a GAM-01 upload (GMA-08 Q-2) and RSP-01 matching of level-0 donors | As G-10 and G-3 | GAM-01 and RSP-01 authors |
| OQ-9 | Should staff roles need `desk_checked` before first use? | No at MVP: ONB-04's name check and the undertaking; revisit with PRA-06 recertification (V1) | Product with the ACC-07 author |

Rows this PRD depends on ([00 §5.5] RF-5):

| Row | Behaviour that depends on it | Default assumed | Owner | How the PRD stays changeable |
|---|---|---|---|---|
| [00 §6.2] PR-1, [02 §17 OI-18] | Level 1 for pledging, platform documents and Faxriy counting | Level 1, confirmed here with ACC-07 BR-5 | ACC-03 and ACC-07 | Minimums in ACC-07's access configuration (BR-22) |
| [02 §17 OI-08] | Review SLA | `identity_level.review_sla_working_days` as [02 §16.6] | ACC-03 with DPR-02, LCY-02, DEF-01, ELG-01 | Parameter |
| `OD-05` | A self-declared PINFL reveals no centre-held record to its holder (BR-23 (c)) | Existence, class and end date only; reason stays with the issuing centre; until settled, "deferred, contact issuing centre" | Ministry / State Personalization Center | DEF-01 applies the default between centres; BR-23 (c) stays stricter for unproven holders |
| `OD-09` | No health-data consent here; the e-signature route needs level 2 (G-19) | Tiered consent: ordinary data before the first visit, written or e-signed health-data consent at the desk or via OneID | Legal / State Personalization Center | PRV-01 and ACC-04 own any change |
| `OD-14` | Platform operates the binding; centres operate desk visit records | Platform operates accounts, requests, pledges, recognition; centres operate medical records, deferrals, results; Telegram, SMS gateways, maps and OneID/MyID are processors | Legal | Section 10 table |
| [03 U1] | Soft PINFL checks | Prompt only until the layout is confirmed | State Personalization Center | `identity.pinfl_layout_confirmed` (BR-4) |
| [03 U9], [03 U10] | Names in several spellings and patronymic styles | All variants accepted; LOC-02 matching | LOC-01 and LOC-02 owners | LOC-02 rules |
