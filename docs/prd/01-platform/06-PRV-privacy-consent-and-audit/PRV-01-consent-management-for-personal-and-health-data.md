# PRV-01 — Consent management for personal and health data

| Field | Value |
|---|---|
| Feature ID | PRV-01 |
| Portal | Platform (cross-cutting) |
| Area | Privacy, Consent and Audit (PRV) |
| Priority | MVP |
| Status | Draft |
| Depends on | ACC-01, PRA-01 |
| Related | Depend on this feature: ACC-06, NTF-02, PRV-02, PRV-04, PRV-05, DPR-08, DPR-09, LCY-05, GRW-06, DEF-08, DEF-09, GMA-03, GMA-04. Read or call it: ACC-03, ACC-04, ACC-05, ACC-07, BOT-01, BOT-04, BOT-06, DNR-01, DNR-02, DNR-07, DNR-09, DPR-01, DPR-03, DPR-05, ELG-01, LCY-01, LCY-02, LCY-04, RSP-01, RSP-05, RSP-06, OUT-01, OUT-02, NTF-01, NTF-03, NTF-05, GAM-02, GAM-03, GAM-05, GAM-06, GAM-07, GMA-01, PUB-09, REQ-01, ONB-02, USR-01, USR-02, SAF-04, CFG-07, PRV-03, RPT-05, DRV-07, GRW-01 |

## 1. Summary

PRV-01 decides which consent each use of a person's data rests on, records every consent decision in one consent log that serves as evidence [00 §2.12 Consent], checks the consent at the moment of every use, asks again when a legal text changes and applies withdrawals at once. Consent has two tiers that follow the identity levels [00 §4.2]. The ordinary-data consent [00 §2.12 Ordinary-data consent] is accepted at registration with a phone proved by a one-time code (ACC-01, BOT-01); until the first centre visit everything Bedonor holds about a person is ordinary data plus two self-statements marked unconfirmed. The health-data consent [00 §2.12 Health-data consent] is signed on a printed form at the first visit, after the desk has checked an identity document (DNR-01, DNR-02), or from V1 with the OneID electronic signature at identity level 2 (ACC-04); it is valid at every connected centre and never stands between a person and a donation. Separate opt-ins [00 §2.12 Opt-in] cover the public profile and leaderboards and call-ups by centres at MVP, and impact messages, partner offers, emergency rare-donor calls, research and referral progress from V1; the per-object consents of other features go into the same log. PRA-01 owns the words and their versions; PRV-01 owns purposes, decisions, checks and effects. Today qonber.uz registers donors with no consent text at all [03 §12]; DonorUA requires explicit consent to processing, and RoktoLagbe and eRaktKosh minimise what they hold (matching-platforms research, section 2.15); European blood services give written data-protection information and take a signed declaration at the visit (medical-rules research, section 2.6), which is the model for the desk capture here.

## 2. Goals and non-goals

- **Goals:**
  - Every use of data for a consent-based purpose is preceded by a PRV-01 check committed with the action; the monthly audit sample (PRV-03) finds zero uses without a covering consent.
  - At least 95% of first attendances at centres that record screening in Bedonor end with the health-data consent recorded as signed or declined, never "not asked", from the first month.
  - At least 85% of donors with a verified donation hold an active health-data consent six months after launch (baseline reviewed then).
  - 100% of withdrawals stop new uses at commit and clear public surfaces within `consent.public_removal_max_hours`.
  - Zero staff-recorded entries without a form serial; zero entries given by a person under `eligibility.age.min_years` [01 §4.1]; zero health-data consents given by a tap, a one-time code or a keypress while `OD-09` keeps its default.
  - Withdrawing an opt-in never takes more steps than giving it; median time from a desk recording to the profile update under one minute.
- **Non-goals** (owner in brackets): the words, versions, approval, change notices, print layout and the officers' register of texts (PRA-01); the registration screens (ACC-01, BOT-01) and the screening screen that hosts the desk block (DNR-02); deletion, correction and the data-rights screen (ACC-06; PRA-02 from V1); messaging preferences, STOP and quiet hours (NTF-02, SHD-08); which staff role sees which field (PRV-02); the audit trail (PRV-03); the retention schedule and register of processing (PRV-04, V1); patient consent, representation, attestation and takedown (PRV-05); the visibility toggles of the public profile (DPR-08); the testing consent and declaration of the questionnaire (DNR-02, RUL-05, CFG-02); staff undertakings and centre agreements (PRA-03); the State Register filing, a launch-gate document owned by legal [00 §2.12 State Register filing].

## 3. Users and roles

| Actor | Persona | In PRV-01 |
|---|---|---|
| Any account holder: `donor` [00 role donor], `requester` [00 role requester], staff acting as private users | [00 P1, P2, P3, P4] | Gives, reads and withdraws own consents and opt-ins ([00 §4.1] rule 9); sees own history and copies of the texts |
| `guest` [00 role guest] | [00 P3] | Gives the per-object guest consent of a request (REQ-01 BR-29); no other entry |
| `centre_physician` [00 role centre_physician] | [00 P7] | Prints and records the health-data consent in screening ([00 §4.6 M17]) and other signed forms (BR-24) |
| `centre_nurse` [00 role centre_nurse] (proposed role, [00 §6.2] PR-2) | none | Prepares the form; records signed forms as a transcription right (proposed, BR-24) |
| `centre_registrar` [00 role centre_registrar] | [00 P6] | Prints forms at check-in; records signed forms, including opt-ins and withdrawals (proposed, BR-24); reconciles serials on S7 |
| `centre_admin` [00 role centre_admin] | [00 P8] | Voids desk entries after the close-out (BR-25); receives superseded-form Tasks (PRA-01 E-6); reads the centre's serial list |
| `compliance_officer` [00 role compliance_officer] | none | Reads one person's log through the PRA-01 register after choosing a purpose ([00 §4.6 M56]); records verified written withdrawals that reach ACC-06 ([00 §4.6 M57]); approves configuration changes (section 6) |
| `support_agent` [00 role support_agent] | [00 P10] | Sees statuses as USR-01 BR-22 shows them and explains the routes; never records a decision ([00 §4.6 M42, M57]) |
| `platform_admin`, `super_admin` | [00 P9] | Aggregates only ([00 §4.6 M56] read) |
| `family_proxy` (V1); parent (V2) | none | A proxy records nothing for a dependant (BR-14); a parent is the giver of the LCY-05 keys |
| `system` | — | Runs checks, marks re-consent, ends entries on account events and retirements |

## 4. User stories

1. As a first-time donor from a region [00 P1], I want to register with one agreement that covers only what is needed to plan a visit, so that I hand over no health details before I meet a doctor.
2. As a first-time donor at the desk, I want the health-data consent explained in my language and signed on paper, so that I know what Bedonor will show and to whom.
3. As a regular donor [00 P2], I want one switch to appear on leaderboards and another to let nearby centres call me, so that I choose each use separately.
4. As a donor who changed my mind, I want to withdraw my health-data consent online without travelling, and to see what stops and what the centre keeps by law.
5. As a donor who declined at the desk, I want to keep donating, booking and pledging, so that a privacy choice never costs me the chance to give blood.
6. As a mother who manages requests for her child [00 P4], I want the consents I gave for each request listed with the request, so that I can find and withdraw them.
7. As a physician [00 P7], I want the consent block in the screening screen with the current form ready to print, so that capture takes seconds and never delays a donation.
8. As a registrar [00 P6], I want to record a signed form from its serial even after an outage, so that the paper and the platform agree.
9. As a support agent [00 P10], I want to see whether a consent is in force without seeing where the person donated, and to explain how to withdraw, so that I help without overstepping.
10. As a compliance officer, I want every decision with the exact words, channel, method and time, so that I can prove consent to the person or to the regulator.
11. As an elderly donor who cannot write, I want to sign with a mark that staff witness, so that I am not excluded.
12. As a person whose relative calls support to "switch everything off" for me, I want nothing to change until I decide myself.

## 5. How it works

### 5.1 Entry points

| Entry | Opens |
|---|---|
| Registration on the web, in the bot and, through the bot, the mini app (ACC-01 S7, BOT-01 BR-11); USSD from V2 (BOT-06) | Ordinary-data consent, terms and privacy notice, written with the account (BR-9) |
| "Settings → Privacy and consents" in the donor portal and the mini app; bot menu "Privacy" (deep link to the mini app); the restricted screens of a suspended or banned account | S1 |
| Opt-in offers of owner features at the moments of section 7.3 | S3 |
| A gated action of a key whose entry is `reaccept_pending` (section 7.4) | S2 |
| A feature that needs a health purpose the person lacks | The owner's explanation built from BR-16 |
| Check-in and screening at a connected centre (DNR-01, DNR-02) | S6, the desk consent block |
| Blood Center Portal "Desk → Consent forms" | S7 |
| "Stop these" in a message sent under an opt-in | Withdraws that opt-in (BR-21) |
| ACC-06 data-rights screen; a written request to the operator | S4 or the written route (BR-22); account deletion |
| Claim of a centre or imported record (DNR-01, DNR-07) | The claim step shows record-held entries (BR-27) |
| From V1, "Sign with OneID" on S1 | S8 |

### 5.2 Main flow

A first-time donor [00 P1], from registration to the first visit and after:

1. Registration (ACC-01 or BOT-01) shows summaries and full texts of `consent.ordinary_data`, `terms.user` and `notice.privacy` (PRA-01). On "Agree and create account" PRV-01 writes three entries in the commit that creates the account (BR-9). No health question is asked.
2. DPR-01's setup collects ordinary data; the donor may self-declare a blood group, shown as "Not confirmed" (BR-6). At the end of setup S3 offers the call-ups opt-in: "May blood centres near you call or message you when your blood group is needed?". "Yes, they may" writes `consent.optin.call_up`; "Not now" writes nothing and starts the re-offer pause (BR-12).
3. Until the first visit, matching, alerts and reminders run only on ordinary data, the self-declared group and donation facts (BR-5, BR-7).
4. At the first attendance the registrar checks the identity document (DNR-01). S6 shows "Health-data consent: not given yet". The form `consent.health_data` is printed in the language the donor picks, with a serial, and handed over at check-in or in screening.
5. In `attendance.in_screening` [02 §7.1] the donor reads the summary and full text (staff read them aloud on request) and signs and dates the form beside the questionnaire declaration. The recorder scans or types the serial and selects "Signed".
6. PRV-01 commits an `active` entry (method `paper_signature`, channel `desk_paper`, serial, signed date, recorder). From this commit the health purposes of section 7.2 open: the express-typed group of the visit reaches the profile and the card (DPR-01 BR-17, DPR-03), group matching uses it (RSP-01), and other connected centres see it when the donor checks in, books or pledges there. The donor receives the confirmation of section 9.
7. The signed form stays in the centre's records with the day's questionnaires ([00 §5.3] DP-5).
8. Months later the donor opens a leaderboard (GAM-05) and turns on the public profile on S3; `consent.optin.public_profile` is written and the security notice goes out (BR-12).
9. PRA-01 activates a `reaccept` version of `consent.ordinary_data`. PRV-01 marks the donor's entry `reaccept_pending`; the next booking shows S2 first; "Agree and continue" writes the new entry, the old one becomes `superseded` and the booking proceeds (BR-18).
10. At any time S1 shows each consent with its version and date, copies of the texts and the history; an opt-in switches off with one tap; the health-data consent is withdrawn on S4 with step-up (BR-20).

### 5.3 Alternative flows

- **A1 Declined at the desk.** The recorder selects "Declined". The visit goes on and the physician decides as for anyone. Centre data of the visit stay with the centre and BR-17 applies. Later check-ins show "Declined on DATE"; staff offer the form again only when the donor asks (BR-10).
- **A2 Withdrawal online.** S1 → "Withdraw" under "Health data" opens S4, which lists what stops and what continues; step-up (ACC-05); commit; the effects of BR-20; confirmation (section 9).
- **A3 Withdrawal at a desk.** Staff print the key's withdrawal variant (a print variant proposed to PRA-01); the person signs; the recorder records it from the serial (BR-24).
- **A4 Opt-ins in the bot.** A bot message that shows an opt-in's summary with "Read in full" and a "Turn on" button records a tap with channel `donor_bot`; every message sent under an opt-in carries "Stop these" (BR-21). The privacy settings themselves open in the mini app.
- **A5 Health-data re-consent.** When `consent.health_data` changes with effect `reaccept`, the earlier scope continues; S6 shows "Re-consent needed: version N" and the new form is offered at the next attendance; from V1 the donor may sign it with OneID (BR-18).
- **A6 Written request.** A letter or a ticket asking to withdraw reaches ACC-06's manual route; the `compliance_officer` matches the person and records the withdrawal with method `written_request` (BR-22).
- **A7 Unregistered walk-in.** A person without an account signs at the desk; the entry's subject is the centre record that DNR-01 creates. When the person registers and claims the record by PINFL or document number, the entry moves to the account and the claim step shows it (BR-27).
- **A8 Requests and other objects.** REQ-01, PRV-05, ONB-02 and DNR-07 ask their consents on their own screens; PRV-01 records each with subject, giver and object and returns the reference (BR-13).
- **A9 OneID (V1).** At `identity_level.level_2` S1 offers "Sign with OneID"; ACC-04 returns the signature; PRV-01 records method `electronic_signature`, channel `oneid` (BR-11).
- **A10 Account events.** Suspension, ban, pending deletion, deletion, merge and death follow BR-26 to BR-28.
- **A11 Desk without a connection.** Pre-printed forms with serials; back-entry before the site's close-out; effects from recording (section 8, degraded-connection table).
- **A12 Text retired.** When PRA-01 retires a key, its entries end at the retirement date and the person is told (BR-19).

### 5.4 States and transitions

`02-lifecycles` defines no consent machine. PRV-01 keeps a status on every log entry and proposes it to the owner of `02-lifecycles` as the machine `consent` (OQ-1); until then the values below are entry statuses, not lifecycle states. Words follow [02 §1.2]: `active` means in force; `withdrawn` means the person took the consent back.

| Status | Meaning | Allowed transitions | Who or what triggers | Side effects |
|---|---|---|---|---|
| `scheduled` | Early acceptance of an approved version not yet in force (PRA-01 BR-21) | → `active` at 00:00 of the version's date; → `void` (reason `version_cancelled`) when PRA-01 cancels the version; → `withdrawn` before the date | `system`; the person | None until the date; the earlier entry stays `active` meanwhile |
| `active` | The decision is in force for the scope of its version | → `superseded`; → `withdrawn`; → `ended`; → `void` (staff-recorded entries only, BR-25). The flag `reaccept_pending` may be set and cleared | Person (accept, withdraw); recorder; `compliance_officer` (BR-22); `system` (account events, retirement) | Purposes open or close at commit (BR-15); messages of section 9 |
| `superseded` | Replaced by a later acceptance of the same key by the same subject | None | `system`, on the new acceptance | None |
| `declined` | The person said no to a key offered with a decision screen or form (the desk health-data consent, a re-consent, an owner's yes-or-no screen) | None | Person; recorder | Evidence only; an earlier `active` entry keeps its scope |
| `withdrawn` | The person took the consent back | None; a new decision creates a new entry | Person; recorder; `compliance_officer` | Effects of BR-20 or BR-21; confirmation |
| `ended` | Stopped by an event other than the person's withdrawal | None | `system` | Reasons `account_deleted`, `merged`, `account_archived`, `key_retired`, `object_ended`, `health_consent_withdrawn`; from V2 `majority` |
| `void` | Recorded in error, or an early acceptance of a cancelled version | None | Recorder or `centre_admin` (BR-25); `system` | Effects reversed; the subject is told |

The flag `reaccept_pending`, set by `system` when a `reaccept` version of the key activates (PRA-01 BR-19) and cleared by a new acceptance, a withdrawal or an end, never removes the scope the entry already covers.

PRV-01 changes no state of another machine. It reads `account` [02 §10.1] (`active`, `locked`, `suspended`, `banned`, `pending_deletion`, `deleted`, `merged`, `deceased`, `archived`, `pre_member`), `identity_level` [02 §8.4] (`level_0`, `level_1` with the flag `desk_checked`, `level_2`, `under_review`), `attendance` [02 §7.1] (`checked_in`, `in_screening`), `deferral.active` [02 §8.3] and `donor_status` [02 §8.1] for the safety minimum, and `donation.unclaimed` [02 §7.2].

### 5.5 Screens and key UI elements

- **S1 Privacy and consents** (web and mini app; also one of the restricted screens of [02 §10.1]). Four blocks and a link:
  - "Your account": `consent.ordinary_data`, `terms.user` and `notice.privacy` with version, date and channel; "Read"; "Download copy" (PRA-01 BR-18); "Close my account" (ACC-06).
  - "Health data": a status line ("Given on DATE at CENTRE", "Not given yet", "Declined on DATE", "Withdrawn on DATE", "New version to sign at your next visit"); a plain explanation of what the consent allows and that it is signed at a centre; "Withdraw" (S4); from V1 "Sign with OneID" at level 2.
  - "Your choices": one switch per opt-in of the release with a one-line purpose and "More". MVP: "Show me on leaderboards and my public profile" and "Centres near me may call or message me when my blood group is needed".
  - "For requests and pages": per-object consents with their object and a link to the owner's screen.
  - "History" (S5). While loading, the last loaded state shows with "Updating"; on failure "We could not load your consents. Try again" shows and no switch can be changed.
- **S2 Updated text.** Title, change note, summary with "Read in full", "Agree and continue", "Not now", and the action that is waiting ("To book, please review the updated terms").
- **S3 Opt-in offer.** One opt-in, its summary, "Read in full", "Yes" and "Not now"; nothing pre-selected; at most one offer per sign-in session.
- **S4 Withdraw health-data consent.** "What stops": the confirmed group on your profile and card, matching on your confirmed group, group badges, health messages, a public blood group. "What continues": your centre keeps its records by law; your donations, documents and recognition; waiting periods; your open plans; the safety check that keeps you from being asked to donate while a centre has asked you to wait. Step-up, "Withdraw", "Keep my consent".
- **S5 History.** Entries newest first: date and time, text name, version, decision, channel and method; for staff-recorded entries the centre, never the staff member's name; a copy of each version.
- **S6 Desk consent block** (Blood Center Portal; placed by DNR-02 in screening and by DNR-01 at check-in). The status line of S1 plus "Re-consent needed: version N"; actions "Print form" (locale picker, versions in force only), "Record signed" (serial by scan or typing, signed date defaulting to today, tick "Signed with a witnessed mark"), "Record declined" and "Record withdrawal". Messages: "Serial already recorded at HH:MM", "Serial not found", "Changed online at HH:MM; confirm with the donor", "You cannot record your own consent", "Not saved: keep the paper and enter it before the close-out".
- **S7 Consent forms** (Blood Center Portal, per site and day). "Print blank forms" with a number of copies and a locale; the serials printed, recorded, voided and still unrecorded; "Enter from paper" for back-entry; "Void" with a reason (BR-25).
- **S8 Sign with OneID** (V1). Summary and full text, "Sign with OneID", the result; on failure "OneID did not confirm the signature; nothing was saved".

Channel matrix ([00 §5.2]; PRV-01 is a PLT feature used on every donor surface):

| Step | Web | Telegram bot | Telegram mini app | SMS | Desk |
|---|---|---|---|---|---|
| Entry: privacy settings | Complete (S1) | Handoff → mini app (menu "Privacy") | Complete | None | Assisted (staff read the status on S6) |
| Identify the person | Complete (signed in; step-up for S4, ACC-05) | Complete (linked chat) | Complete (launch data, BOT-04) | None | Assisted (identity document, DNR-01) |
| Ordinary-data consent at registration | Complete (ACC-01) | Complete (BOT-01 BR-11) | Handoff → bot | None; keypress over USSD from V2 (BOT-06) | None ([00 §4.7 SG-9]) |
| Give or withdraw an opt-in | Complete | Partial: "Turn on" and "Stop these" under messages; the switches open in the mini app | Complete | Notify (a link in messages sent under the opt-in) | Assisted (signed form, BR-24) |
| Give the health-data consent | None at MVP; Complete from V1 with OneID at level 2 (S8) | None | None at MVP; Complete from V1 (S8) | None | Assisted (signed printed form, BR-10) |
| Withdraw the health-data consent | Complete (S4, step-up) | Handoff → mini app | Complete (S4) | None | Assisted (signed withdrawal form) |
| Re-consent to a changed text | Complete (S2) | Partial: summary and "Read in full"; acceptance in the mini app | Complete (S2) | None (PRA-01 never sends change notices by SMS) | Assisted for printable keys |
| History and copies | Complete (S5) | Handoff → mini app | Complete | None | Assisted (staff read the status) |
| Recovery when a step fails | Complete (retry; "Text temporarily unavailable", PRA-01 BR-1) | Complete ("this is no longer possible" with the current status, [02 R-4]) | Complete | Notify | Assisted (paper and back-entry) |

## 6. Business rules

**Consent model**

- **BR-1 One consent log.** PRV-01 is the only writer and keeper of consent decisions: acceptances, declines and withdrawals of every PRA-01 key in the families consent and opt-in, terms of use, and community and request rules; displays of the privacy notice and of the "Updated on" notice (PRA-01 BR-20); and the declarations and acknowledgements that owner features hand it (for example ACC-03 BR-8, ELG-01 BR-13, REQ-01 BR-18). Each entry holds the fields of section 7.1, which extend PRA-01 BR-22. Owner features keep only the entry reference, never their own copy of a decision. Entries are append-only: a correction voids an entry and may add a new one (BR-25); nothing is edited, and nothing is deleted before the end of retention (BR-30).
- **BR-2 Four kinds of consent.** (a) The ordinary-data consent (`consent.ordinary_data`): one per account, accepted at registration. (b) The health-data consent (`consent.health_data`): one per person, valid at every connected centre and for every purpose its version lists, and not signed again at later visits unless a `reaccept` version is due or the person asks after a decline or a withdrawal (BR-10). (c) Opt-ins (`consent.optin.*`): one optional use each, each withdrawable without touching the others. (d) Per-object consents and declarations of owner features, recorded here and enforced by their owners (BR-13). The testing consent (question Q-20) and the declaration D-01 [01 §7.3] are not PRV-01 entries: they are signed with the questionnaire at every donation and stay with the attendance (DNR-02), and a "no" stops the donation (R-SCR-07 [01 §4.4]; R-QST-02, R-QST-03 [01 §7.1]).
- **BR-3 Purposes and scope.** Every use of personal data appears in the purpose catalogue (section 7.2) with the consent that covers it or the other basis it rests on. A consent covers a purpose only when the version the person accepted lists it in its consent scope (PRA-01 section 7); the entry keeps a snapshot of that scope. A purpose is added, widened or moved to another operator only through a new PRA-01 version of the covering key, which PRA-01 BR-9 makes `reaccept`; until a person re-consents, the change does not apply to their data.
- **BR-4 Tiers follow identity levels.** The table is binding:

| Consent | Identity needed when it is given | How it is given at MVP | From V1 |
|---|---|---|---|
| Ordinary-data consent and terms | A phone proved by a one-time code or by Telegram-linked verification (ACC-01): `identity_level.level_0` [02 §8.4] | Tap on the web, in the bot, in the mini app | Keypress over USSD (V2, BOT-06, proposed) |
| Opt-ins | An account in `account.active` at any level | Tap; signed desk form (BR-24) | — |
| Per-object consents | As the owner sets it: a phone proved by a code for a guest or a patient (REQ-01, PRV-05); level 1 for a publication consent (PRV-05) and a record claim ([02 §7.2.2] invariant 8) | As the owner sets it | — |
| Health-data consent | The identity document checked at the desk for the attendance at which it is signed (DNR-01; Ministry of Health Regulation 2556 (registered 15.01.2014, amended 2016 and 2022) Art. 12) | Signed printed form (BR-10) | OneID electronic signature at the level set by `consent.health_online_min_identity_level`, seeded at `identity_level.level_2` (BR-11) |

An account in `identity_level.under_review` acts as level 0 for online consents that need a level (ACC-03); at the desk the identity document decides ([02 §8.4.2] invariant 6; BR-27).
- **BR-5 Pre-visit minimisation.** Until a health-data consent is `active` for a person, Bedonor uses for its own purposes only ordinary data about them, donation facts (BR-7) and the self-statements of BR-6, and holds centre-recorded health data only as the centre's processor (BR-17 (a)). No feature asks for, stores or derives any other health data online: no questionnaire answers, symptoms, medicines, diagnoses or measured values. The self-check evaluates its answers and keeps none (ELG-01); health-related reason codes are not offered (CFG-07 BR-10, SAF-04); the home questionnaire (APT-05, V1) needs the health-data consent. This applies the `OD-09` default and Personal Data Law ZRU-547 (2019) Art. 25, under which health data are special data processed only with written or electronic-document consent [00 §2.12 Health data].
- **BR-6 Self-statements.** Two self-statements rest on the ordinary-data consent, are marked unconfirmed and are displayed as `health` class, to the person only and behind sign-in [00 §5.1]: the self-declared blood group (DPR-01; the level "Self-declared" of [01 §8.4]) and the reason-free self-deferral pause (ELG-01 BR-13). The setting `consent.self_statement_basis` holds `ordinary` for both. If legal rules either to be health data under `OD-09` (DPR-01 OQ-6; ELG-01 section 10), the `compliance_officer` moves that item to `health` through a configuration release published with a PRA-01 version: from then the item can be saved only with an `active` health-data consent, and values held by people without one stop being used at once and are deleted after the people are told (section 9).
- **BR-7 Donation facts.** The date, donation type, site, free or paid basis, credited case and event code of a verified donation are donation facts. Bedonor uses them under the ordinary-data consent (purposes `service`, `matching`, `recognition`) for history, documents, waiting periods, tiers, badges other than group badges, regular-donor status, Faxriy counters and milestones (DPR-04, RUL-02, GAM-02 to GAM-07), whether or not a health-data consent exists. This is the reading that a donation fact states no health status, as USR-02 and GMA-08 apply it (proposed; legal confirms under `OD-09`, OQ-3). The health-data consent text also names recognition (PRA-01 CT-9), so GAM-02, GAM-04 and GMA-01 hold under either reading; GAM-06 Q-7 is answered: counting continues after a withdrawal. The immune-plasma line stays health data (GAM-06).
- **BR-8 Outside consents never count.** Centres' own paper consents (the answer to question Q-P2 [01 §7.2] included), consents carried in legacy registries (DNR-07) and consents given to other systems are not Bedonor consents. They neither give nor withdraw any entry; a person who holds only such consents holds none here until they decide on a PRA-01 text.

**Capture**

- **BR-9 Registration.** The ordinary-data consent is written only in the commit that creates the account (ACC-01 BR-17): one entry each for `consent.ordinary_data` (accept), `terms.user` (accept, keeping the version of the incorporated `rules.community`) and `notice.privacy` (shown), with version, locale, variant shown and channel. An acceptance given earlier in a channel's flow is held with the unfinished registration and written with the account, or discarded with it (ACC-01 BR-16, BOT-01 BR-11). Nothing is pre-ticked, and no health-data consent and no opt-in is taken at registration. Version 1 of `consent.ordinary_data` lists identity data (PINFL, document type and number, names as on the document) among its data categories, so that ACC-03 needs no re-consent at launch (ACC-03 OQ-7; a requirement on the PRA-01 seed).
- **BR-10 Health-data consent at the desk (MVP).**
  - (a) It is offered at the person's first attendance at a connected centre that records screening in Bedonor, at later attendances until the person has signed or declined it, and once for each `reaccept` version while the entry is `reaccept_pending`. Its place is the screening room in `attendance.in_screening` [02 §7.1], beside the questionnaire declaration; the form may be handed over from `attendance.checked_in`.
  - (b) Staff print the version of `consent.health_data` in force (PRA-01 BR-17) in the locale the person chooses; the print carries a form serial. The person reads it or has it read aloud, then signs and dates it, or declines.
  - (c) A recorder of BR-24 records "Signed", with the serial and the signed date, or "Declined".
  - (d) Declining never stops or delays the donation: the physician decides on medical grounds alone ([02 R-11]; [02 §15.1] CS-6), the centre records the visit under its duties (Regulation 2556 Arts. 12, 17), and BR-17 applies.
  - (e) After a decline (of the consent or of a new version) or a withdrawal, later check-ins show the decision and its date ("Declined on DATE", "Withdrawn on DATE"), and staff offer the form again only when the person asks. The person may ask at any attendance and, from V1, sign online (BR-11).
  - (f) At centres that do not record screening in Bedonor (the engagement-layer stance of `OD-13`), the same block is offered at check-in (DNR-01).
- **BR-11 Health-data consent online (V1).** An account at the level set by `consent.health_online_min_identity_level` may sign `consent.health_data` with the OneID electronic signature (ACC-04) on S8; the entry keeps the signature reference. An account below that level is told "Verify your identity with OneID first" (ACC-04). Until `OD-09` is decided otherwise, no tap, one-time code or keypress ever gives a health-data consent (PRA-01 BR-16). If the decision admits another method, the `compliance_officer` changes the key's methods (a PRA-01 `metadata` change) and `consent.health_online_min_identity_level`, and no other rule of this PRD changes.
- **BR-12 Opt-ins.**
  - (a) Off until the person turns them on; never pre-ticked; never a condition for an account, a booking, a pledge, a donation, a document or any recognition.
  - (b) Given by a tap on S1 or S3, by a bot button under a message that shows the opt-in's summary with "Read in full" (PRA-01 BR-16), or by a signed desk form (BR-24).
  - (c) Features offer an opt-in only at the moments of section 7.3. After "Not now" no feature offers the same opt-in to that person for `consent.optin_reoffer_days`, and no sign-in session shows more than one offer; the switch on S1 is always available.
  - (d) Opt-ins that use health data (`consent.optin.rare_donor_call`, `consent.optin.research`, V1) can be given only while a health-data consent is `active`, and they end with it (BR-20).
  - (e) Turning `consent.optin.public_profile` on online sends the security notice of section 9.
  - (f) Showing the confirmed blood group publicly is a DPR-08 toggle within the purpose `public_group` of the health-data consent; PRV-01 records each change of that toggle as an entry of kind `choice`, for evidence (GMA-03 Q-9).
- **BR-13 Per-object consents and declarations.** Owner features decide when to ask and what each unlocks; PRV-01 records them with subject, giver and object (section 7.1) and returns the reference. Seed keys at MVP: `consent.guest_request` (REQ-01), `consent.patient`, `consent.publication` and `declaration.requester` (PRV-05, REQ-01), `rules.requests` (REQ-01), `consent.contact_publication` (ONB-02 BR-9), `consent.record_claim` (DNR-07) and the acknowledgements of ACC-03 and ELG-01; from V1 the nomination consent (GMA-04), proxy consent (DPR-09), typing consent (DRV-07) and volunteer keys (DRV-08); from V2 the parental keys (LCY-05). They are never re-asked for existing objects; new objects and resubmissions take the version in force (PRA-01 BR-19). They are withdrawn through the owner's route (for example the takedown of PRV-05, the withdrawal of ONB-02 BR-9), which records the withdrawal here.
- **BR-14 Nobody consents for another.**
  - (a) The giver is the subject, except where an owner feature allows a legal representative for a patient (PRV-05) or, from V2, a parent for a pre-member (LCY-05); the giver and the relationship are recorded.
  - (b) Staff record only what the person signed (BR-24), and the `compliance_officer` only what the person wrote (BR-22); a phone call, a relative's word or a support chat never creates or changes an entry ([00 §4.7 SG-9]).
  - (c) A `family_proxy` (V1) never gives, declines or withdraws a consent or opt-in for a dependant; the dependant signs at a desk (DPR-09).
  - (d) No entry is recorded from a person younger than `eligibility.age.min_years` [01 §4.1]: ZRU-547 Art. 21 requires a parent's written consent for minors, and donor registration is refused under 18 (ACC-01 BR-14). LCY-05 (V2) is the only route for 16- and 17-year-olds.
  - (e) A staff member never records an entry whose subject or giver is themselves (an extension of [00 §4.7 SG-2], proposed, OQ-5).

**Checks**

- **BR-15 Consent check.** A feature may use data for a purpose only if, when the action commits ([02 R-4]), the subject holds an `active` entry whose scope covers the purpose, or the purpose rests on the other basis the catalogue names. Processes that run over many people (matching, segments, call lists, sends, public lists) check every person at each run and again at send or render time ([02 §14.3.2] invariant 3; [02 §12.6.2] invariant 1). A check returns one result: `allowed`; `not_given`; `declined`; `withdrawn`; `reconsent_needed` (the accepted version does not cover the purpose, or a pending `reaccept` version is the first to cover it); `blocked_by_account` (BR-26); or `text_unavailable` (PRA-01 BR-1). A decision takes effect for every check that commits after it.
- **BR-16 When a check fails.** For an opt-in purpose with `not_given` or `declined`, the owner may show S3 within BR-12 (c); after `withdrawn`, no offer is made for `consent.optin_reoffer_days`. For a health purpose, the owner shows "Your centre keeps this information. To see it in Bedonor, sign the health-data consent at your next visit" (from V1 with "Sign with OneID" at the required level). `reconsent_needed` opens S2; `text_unavailable` follows PRA-01 BR-1. If a check cannot be completed because the consent service does not answer, opt-in and health purposes are refused ("Temporarily unavailable") and never assumed, while service purposes of an `account.active` account continue, since the ordinary-data consent ends only through a recorded deletion (BR-21). No check ever gates a donation at a centre ([02 §15.1] CS-6).
- **BR-17 Without a health-data consent.** While a person holds no `active` health-data consent (never given, declined, withdrawn or ended):
  - (a) Health data that centres record about the person stay in the recording centre's record, which the centre keeps under its duties (Regulation 2556 Arts. 12, 17) as operator (`OD-14` default); the platform holds them only as that centre's processor and copies none of them to platform surfaces (DPR-01 BR-17).
  - (b) The health purposes of section 7.2 return `not_given`, `declined` or `withdrawn`: no confirmed group on the profile, card or certificate (DPR-01, DPR-03, DPR-05); no confirmed group or centre eligibility in matching, call-up cards, segments or shortage appeals (RSP-01, OUT-01, OUT-02, NTF-05, CNT-03); no group badges (GAM-03); no public blood group (DPR-08); no `health`-class message (LCY-01, LCY-02; DPR-07, ELG-04 and ELG-05 from V1); no (h) reason codes, sign-language need or class A self-deferral source code (CFG-07 BR-10, SAF-04, DNR-09, ELG-01); no other-centre view of the confirmed group (PRV-02).
  - (c) Safety minimum. The existence and end date of a centre deferral in `deferral.active` [02 §8.3], never its code, class or reason, still (1) keep the person out of matching, request alerts, call-ups, segments and recall; (2) turn a booking, walk-in intent or pledge inside the deferral into "Please contact your centre before planning a donation" ([02 §8.1.2] invariant 5); and (3) show connected centres at check-in only the form of the `OD-05` default, "deferred, contact issuing centre" until it is settled ([01 §8.3] N-07). This use rests on the centres' duty to keep deferred people from donating (Regulation 2556 App. 2, Arts. 13, 41) with the platform as their processor: a proposed reading, (unverified), owner legal with the `OD-05` owners (OQ-4).
  - (d) The person's own status view stays as LCY-02 shows it, behind sign-in and the second factor, because it is their own data (ZRU-547 Art. 31); no automated message about it is sent (LCY-02 OQ-4).
  - (e) Donation facts, waiting periods and self-statements keep working (BR-6, BR-7), and the person may self-declare a group again (DPR-01 BR-33).

**Changes to texts**

- **BR-18 Re-consent.** When PRA-01 activates a `reaccept` version of a key (PRA-01 BR-19), PRV-01 sets `reaccept_pending` on every `active` entry of an earlier version whose subject did not accept the new one in advance. The entry keeps covering the scope of its own version; only the widened scope waits. Before an action that the key gates (section 7.4), S2 shows the change note, the summary and the full text. "Agree and continue" writes the new entry, makes the old one `superseded` and resumes the action. "Not now" leaves the action undone and the person where they were; the first refusal of each version is logged as `declined`, and the prompt returns at the next gated action. Transactional messages, open commitments and donation are never gated (PRA-01 BR-19). For `consent.health_data` the new form is offered at the next attendance (BR-10) and, from V1, online (BR-11); a person who declines it keeps the earlier scope.
- **BR-19 Early acceptance and retirement.** An acceptance made between a version's approval and its date (PRA-01 BR-21) is `scheduled`: it becomes `active` at 00:00 of the date (Asia/Tashkent, [02 R-5]) or `void` if PRA-01 cancels the version, and a withdrawal made before the date stands (PRA-01 E-19). When PRA-01 retires a key (PRA-01 BR-13), its `active` entries end with reason `key_retired` at the retirement date, every use that rested on them stops, and the people are told (section 9).

**Withdrawal**

- **BR-20 Withdrawing the health-data consent.**
  - (a) Routes: S4 online with step-up (ACC-05), for a consent given on paper or, from V1, by electronic signature; a signed withdrawal form at any connected centre's desk (BR-24); a written request (BR-22); from V1 the OneID electronic signature. ZRU-547 Art. 21 provides that a consent is withdrawn in the same form in which it was given; Bedonor reads this as a floor that a route at least as secure may meet, since withdrawal only reduces processing (proposed reading; owner legal, OQ-2).
  - (b) It takes effect at commit, with no cooling-off, and BR-17 applies from then.
  - (c) Open pledges, appointments, walk-in intents and requests continue, because they rest on the ordinary-data consent.
  - (d) Opt-ins that need the health-data consent end at the same commit with reason `health_consent_withdrawn`.
  - (e) What the platform copied for its own purposes (the profile and card group, group badges, a public blood group) leaves every platform surface and reader at commit and every public surface within `consent.public_removal_max_hours` (BR-23); nothing is removed from any centre's record.
  - (f) It is not deletion: the account stays `account.active` ([02 §10.1.2] invariant 5).
  - (g) The confirmation of section 9 lists what stopped and what continues.
- **BR-21 Withdrawing opt-ins and the other consents.**
  - (a) An opt-in is withdrawn by one tap wherever it can be given (S1, the owner's screen), by "Stop these", which every message sent under an opt-in carries (a requirement on NTF-03 templates), or by a signed desk form; no step-up is asked. The use stops for every check that commits afterwards; public surfaces clear within `consent.public_removal_max_hours`; what was already delivered stays with the person (for example partner codes, GRW-06 BR-20). "Stop these" on an opt-in that is already off shows "This is already off" and records nothing.
  - (b) The ordinary-data consent and the terms end only with the account: "Close my account" on S1 opens ACC-06's deletion, with `account.deletion_cooling_off_days` [02 §16.8]; both stay `active` until the deletion is executed.
  - (c) Per-object consents follow BR-13.
- **BR-22 Written requests.** A withdrawal sent in writing (a letter, an email, or a ticket from the signed-in account through USR-06) reaches ACC-06's manual route ([00 §4.6 M57]). The `compliance_officer` matches it to the subject by PINFL or document number, or by a confirming reply from the account's verified destination, and records it within `consent.written_withdrawal_working_days` of receipt, with method `written_request`, channel `written` and the document reference; it takes effect at recording and the person is told (section 9). A request that cannot be matched changes nothing and is answered through ACC-06. `support_agent` explains the routes and records nothing (BR-14).
- **BR-23 Public removal.** After a withdrawal or an end that affects public display (the public-profile opt-in, the public blood group, an account condition of BR-26), the person's rows, labels and platform-hosted cards leave every public surface within `consent.public_removal_max_hours`, completed and archived lists included ([02 §12.6.2] invariants 1 and 2). Copies the person shared themselves are theirs.

**Desk recording**

- **BR-24 Desk recording.**
  - (a) Recorders: `centre_physician`, `centre_nurse` and `centre_registrar` of the site, for any PRA-01 key whose methods include `paper_signature` (PRA-01 BR-2). Recording a signed form is a transcription, separate from the decision rights of [00 §4.6 M17] (proposed, OQ-5). At MVP the desk records `consent.health_data` and its withdrawal and the opt-ins `consent.optin.public_profile` and `consent.optin.call_up` and their withdrawal, so the seed versions of these two opt-in keys list `paper_signature` among their methods (a requirement on the PRA-01 seed); from V1 also the keys that LCY-04, GMA-04, DRV-07 and DRV-08 allow.
  - (b) Preconditions: the person is in an attendance from `attendance.checked_in` on the same day, or, for a withdrawal or an opt-in outside a visit, the recorder checks an identity document and enters its type and number on S7; the person signs in front of the recorder.
  - (c) A serial is generated at print, for a named person or as a blank form for a degraded day (S7). Each serial records one decision, once; an unknown or already recorded serial is refused.
  - (d) The version and the locale come from the serial. A form of a version no longer in force is recorded as signed; if its successor is `reaccept`, the entry gets `reaccept_pending` at once and the centre's `centre_admin` gets the Task of PRA-01 E-6.
  - (e) If the person made an online decision on the same key after the attendance began (for a back-entry, after the start of the signed date), recording is refused with "Changed online at HH:MM; confirm with the donor", and only a new signature can be recorded.
  - (f) A person who cannot write signs with a mark that the recorder witnesses and notes on the form and on S6 (proposed; owner legal, OQ-6).
  - (g) A form signed while the same version is already `active` is recorded: the new entry becomes `active` and the old one `superseded`, and no effect is repeated.
  - (h) The signed paper stays in the centre's records (Regulation 2556 Art. 17; [00 §5.3] DP-5); Bedonor keeps no scan at MVP.
  - (i) Every staff-recorded decision is confirmed to the person (section 9).
- **BR-25 Corrections.** A staff-recorded entry made for the wrong person or with the wrong decision is voided with a code of the proposed CFG-07 family `consent_correction` (OQ-1): by its recorder before the site's close-out (RPT-05), afterwards only by the centre's `centre_admin` with a reason of 20 to 500 characters (proposed). Voiding reverses the entry's effects (BR-17 applies again when no other health-data consent is `active`), tells the subject (section 9) and is audited. Staff never void an online decision, and a change of mind is never a void: the person records a new decision (BR-20, BR-21).

**Account events**

- **BR-26 Account conditions** ([02 §10.1]).
  - `account.active`: every decision is allowed. `account.locked`: consents already given keep working, and new decisions wait until the person can sign in again.
  - `account.suspended`, `account.banned`: S1 is one of the restricted screens; withdrawals are allowed; new consents and opt-ins return `blocked_by_account` ("Available when your account is active again"); PRA-01 sends no change notice (PRA-01 E-10).
  - `account.pending_deletion`: `active` entries stay `active` until execution; withdrawals are allowed; nothing new is given; a cancelled deletion leaves every entry as it was.
  - `account.deleted`: every entry ends with reason `account_deleted` and is pseudonymised (BR-30).
  - `account.merged`: BR-28.
  - `account.deceased` (V1): entries are frozen, nothing new is recorded and no messaging purpose returns `allowed` (the death cascade, [02 §15.2]); a death reported in error unfreezes them; at `account.archived` they end with reason `account_archived`.
  - `account.pre_member` (V2): only the LCY-05 keys, with the parent as giver.
- **BR-27 Record claims.** Entries whose subject is a centre record (an unregistered walk-in, an account not yet bound at the desk, a visit made while the account was `identity_level.under_review`) move to the account that claims the record by PINFL or document number (DNR-01; DNR-07 with `consent.record_claim`; ACC-03), keeping their dates. The claim step lists them ("You signed the health-data consent at CENTRE on DATE; it now applies to your account") with "Withdraw". Records in `donation.unclaimed` [02 §7.2] open no platform purpose.
- **BR-28 Merges.** When a duplicate account becomes `account.merged` (USR-02), the surviving account keeps, for each key, the most recent decision of either account, and at equal times the more restrictive one; the merged account's entries end with reason `merged` and point to the surviving entry; nobody is notified (PRA-01 E-11). A merge reversed within `account.merge_reversal_days` [02 §16.8] gives each account back its own entries; decisions made on the surviving account since the merge stay with it.

**Evidence, visibility and retention**

- **BR-29 Who sees the log.** The person sees every own entry with date, channel, version and a copy of the text (S5, PRA-01 BR-18). The `compliance_officer` reads one person's entries only through the PRA-01 register after choosing a purpose, and exports evidence there (PRA-01 BR-23). `support_agent` sees the view of USR-01 BR-22: versions and dates, the health-data consent only as "Given on DATE", "Withdrawn on DATE" or "None", opt-ins on or off with dates. Centre staff see the health-data consent status and the call-ups opt-in in DNR-09 within PRV-02 scope and on S6, and their own site's serials on S7. `platform_admin` and `super_admin` see aggregates only. Nobody exports the consent data of many persons ([00 §4.7 SG-8]).
- **BR-30 Retention.** Entries are kept while their subject exists (account, centre record or object). After `account.deleted` they are pseudonymised [00 §2.12 Pseudonymisation] and kept for `consent.evidence_retention_years` after the later of the deletion and the entry's end, then deleted, unless a legal hold applies [00 §2.12 Legal hold] (PRV-04, PRA-02). PRV-04 (V1) replaces these seeds. Signed paper forms follow the centre's records (Regulation 2556 Art. 17); text versions are kept by PRA-01.
- **BR-31 Operators and processors.** Each purpose of section 7.2 names its operator and processor categories under the `OD-14` default; consent texts name processors by category and the privacy notice names them one by one (PRA-01 OQ-5). A new operator, receiving third party or processor category for a purpose, or a new storage location outside Uzbekistan (ZRU-547 Art. 27-1, [03 §1]), needs a PRA-01 version, which PRA-01 BR-9 makes `reaccept` (BR-3).
- **BR-32 Messages.** PRV-01 sends only the messages of section 9: all `personal` class and transactional, none budgeted, none with health content, sent only to verified destinations ([00 §5.1] MS-1, MS-5); the cascades of [02 §15] override them ([00 §5.1] MS-6).

**Configurable parameters and settings.** The `consent.*` names are proposed for [02 §16] with the consent machine (OQ-1). At MVP they are seeded configuration without an editor: a change is a configuration release prepared by one `compliance_officer` and approved by another ([00 §4.7 SG-3]), and it is audited. The catalogues of sections 7.2 to 7.4 are seeded the same way.

| Name | Default | Who can change | Used in |
|---|---|---|---|
| `consent.public_removal_max_hours` (proposed) | 24, the hide-on-request time of [02 §12.6.3] | `compliance_officer`, approved by a second `compliance_officer` | BR-20, BR-21, BR-23 |
| `consent.optin_reoffer_days` (proposed) | 90 | Same | BR-12, BR-16 |
| `consent.written_withdrawal_working_days` (proposed) | 1 | Same; legal checks it against the statutory terms PRA-02 tracks (V1) | BR-22 |
| `consent.evidence_retention_years` (proposed) | 5, until PRV-04 sets the schedule (V1) | Same; PRV-04 from V1 | BR-30 |
| `consent.health_online_min_identity_level` (proposed setting, V1) | 2 (`identity_level.level_2`) | Same, after an `OD-09` decision | BR-4, BR-11 |
| `consent.self_statement_basis` (proposed setting) | `ordinary` for the self-declared group and for the reason-free self-deferral pause | Same, after legal's ruling | BR-6 |
| `eligibility.age.min_years` [01 §4.1] | As [01 §4.1] | Rule profile (RUL-01) after medical sign-off | BR-14 |
| `account.deletion_cooling_off_days`, `account.merge_reversal_days` [02 §16.8] | As [02 §16.8] | ACC-06; USR-02 | BR-21, BR-28 |
| `legal_text.notice_days` (PRA-01, proposed) | As PRA-01 sets it | PRA-01 | BR-18 |

## 7. Data

### 7.1 Consent log entry

| Field | Type | Required | Validation / allowed values | Notes (PII; visible to whom) |
|---|---|---|---|---|
| Entry reference | Identifier | Yes | Generated | Owner features keep it |
| Subject | Reference to an account, a centre record, a verified phone with its object (guest, patient, contact holder), an object, or from V1 a dependant profile | Yes | Exactly one | Personal; BR-29 |
| Giver | `subject`, `legal_representative`; V2 `parent`; relationship code of PRV-05 or LCY-05 | Yes | Other than `subject` only where an owner allows it (BR-14) | Personal |
| Key, version, locale, integrity code | PRA-01 references | Yes | Version in force and renderable at commit, or scheduled for an early acceptance (PRA-01 BR-14) | Not personal |
| Kind | `consent`, `optin`, `terms`, `notice_shown`, `declaration`, `acknowledgement`, `choice` | Yes | From the key's family | — |
| Decision | `accept`, `decline`, `withdraw`, `shown` | Yes | Allowed by the kind | — |
| Status; flag `reaccept_pending` with its date | Enumeration (section 5.4); flag | Yes | Section 5.4 | Person; `compliance_officer` |
| End or void reason | Enumeration | When `ended` or `void` | `account_deleted`, `merged`, `account_archived`, `key_retired`, `object_ended`, `health_consent_withdrawn`, V2 `majority`; for `void`, `version_cancelled` or a `consent_correction` code | — |
| Variant shown | `full`, `summary`, `print`, `sms` | Yes | PRA-01 BR-22 | — |
| Channel | `web`, `mini_app`, `donor_bot`, `desk_paper`, `sms_code`, `written`; V1 `oneid`; V2 `ussd` (proposed) | Yes | Allowed by the key | — |
| Method | `tap`, `one_time_code`, `paper_signature`, `written_request`; V1 `electronic_signature`; V2 `keypress` (proposed) | Yes | An acceptance uses one of the key's methods (PRA-01 BR-2), and for `consent.health_data` never `tap`, `one_time_code` or `keypress` while `OD-09` keeps its default; a withdrawal of any key may use `tap` (with step-up for `consent.health_data`), `paper_signature` or `written_request` (BR-20 to BR-22) | — |
| Form serial or signature reference | Text, up to 40 characters | Paper and electronic signature | Unique; recorded once (BR-24) | Staff of the centre; `compliance_officer` |
| Signed with a mark | Yes or no | Paper | BR-24 (f) | — |
| Signed date | Date, DD.MM.YYYY | Paper | Not in the future and not before the serial's print date | — |
| Committed at; effective from | Date and time, Asia/Tashkent | Yes | Effective from equals committed at, or the version's date for an early acceptance | — |
| Early | Yes or no | Yes | PRA-01 BR-21 | — |
| Entered from paper; recorded offline (V1) | Flags with the original time | When applicable | [00 §5.3] DP-6, DP-9; [02 R-8] | Staff; audit |
| Recorder | Staff account, role, site | Staff-recorded entries | BR-24 (a); never the subject or the giver | The person sees the centre only |
| Step-up reference | Reference | Online withdrawal of `consent.health_data` | ACC-05 | Audit only |
| Document reference; receipt date | Text; date | `written_request` | BR-22 | `compliance_officer` |
| Source | Feature and context: screen, attendance, request, message, claim | Yes | — | Audit; analytics in aggregate |
| Related object | Reference | Per-object kinds | — | As the owner sets it |
| Scope snapshot | Purposes, data categories, operators and processor categories of the accepted version | Yes | Copied from the PRA-01 consent scope at commit | Read by BR-15 |
| Supersedes; superseded by | Entry references | When applicable | Same subject and key | — |

Derived values, never stored by readers: the consent state per subject and key (the latest entry's status and flag) and the check result per subject and purpose (BR-15).

### 7.2 Purpose catalogue (seed)

| Purpose | Covered by | What it allows | Main readers |
|---|---|---|---|
| `service` | Ordinary-data consent and terms | Account, sign-in, security and support; the donor profile's ordinary data; venues, bookings and walk-in intents; requests, pledges and masked contact; documents | ACC-01 to ACC-05, DPR-01, APT-01, APT-02, APT-07, REQ-01, RSP-03, USR-06 |
| `matching` | Ordinary-data consent | Matching and invitations from location, availability, willing types, waiting periods and the self-declared group shown as "Not confirmed" | RSP-01, RSP-05, RSP-06, NTF-05 |
| `notifications` | Ordinary-data consent, within NTF-02 preferences | Service messages, reminders, alerts and news | NTF-01, NTF-02, APT-04, LCY-01 |
| `recognition` | Ordinary-data consent; also named in the health-data consent (PRA-01 CT-9) | Donation facts for history, tiers, badges other than group badges, regular-donor status, Faxriy counters and milestones (BR-7) | DPR-04, GAM-01 to GAM-07, RPT-03 |
| `identity_and_safety` | Ordinary-data consent and terms | PINFL and documents, one person one account, duplicate checks, scam prevention, reports and sanctions | ACC-03, SAF-01 to SAF-05, USR-02, USR-04, TRS-01 |
| `analytics` | Ordinary-data consent | Aggregated or pseudonymised statistics, published only above the cell-size rules (GMA-03) | RPT-01, REQ-04, the ACC-01 source tags; ANA-01 (V1) |
| `health_record` | Health-data consent | The centre-recorded group, Rh, Kell and phenotype with their confirmation level [01 §8.4] and measurements on the profile, card and group certificate | DPR-01, DPR-03, DPR-05 |
| `health_status` | Health-data consent | `health`-class notices; result screens (V1) | LCY-01, LCY-02; DPR-07, ELG-04, ELG-05 (V1) |
| `health_matching` | Health-data consent | The confirmed group and centre eligibility in matching, call-up cards, segments and shortage appeals | RSP-01, OUT-01, OUT-02, NTF-05, CNT-03 |
| `health_recognition` | Health-data consent | Group badges; with its opt-in, the rare-donor registry (V1) | GAM-03; DEF-08 (V1) |
| `public_group` | Health-data consent, while the DPR-08 toggle is on (BR-12 (f)) | The confirmed group on the public profile and lists | DPR-08, GAM-05, GMA-03 |
| `cross_centre` | Health-data consent | Connected centres where the person checks in, books or pledges see the confirmed group and, once `OD-05` is settled, what it allows of deferrals; without the consent they see only the safety minimum | DNR-01, DNR-09, PRV-02 |
| `health_self_reports` | Health-data consent | (h) reason codes, a sign-language need, class A self-deferral source codes; the home questionnaire and reaction or illness self-reports (V1) | CFG-07, SAF-04, DNR-09, ELG-01; APT-05, ELG-04 (V1) |
| Opt-in purposes | Their opt-in | Section 7.3 | Section 7.3 |
| `centre_record` | No consent: the centres' duties (Regulation 2556 Arts. 12, 17) | The centre's own visit, screening, donation and deferral records | DNR-01 to DNR-04, DEF-01 |
| `safety_minimum` | No consent: BR-17 (c), proposed reading | Existence and end date of an active centre deferral, for exclusion and refusals | RSP-01, RSP-03, APT-02, APT-07, NTF-05, DNR-01 |
| `consent_evidence` | No consent: the duty to prove consent and its withdrawal (ZRU-547 Art. 21) | This log | PRV-01, PRA-01 |

### 7.3 Opt-in catalogue (seed)

| Key | Release | Needs | Offered at | Read by | After withdrawal |
|---|---|---|---|---|---|
| `consent.optin.public_profile` | MVP | — | First leaderboard visit (GAM-05); first badge or tier (GAM-03, GAM-02); DPR-08 settings; S1; desk form | DPR-08, GAM-05, GMA-03, PUB-09, REQ-03 pledge lists; GRW-02 and GRW-08 (V1) | Rows, labels and cards leave public surfaces (BR-23); pledge lists show "A donor" |
| `consent.optin.call_up` | MVP | — | End of donor setup (DPR-01); availability settings (RSP-06); S1; desk form | DNR-09 BR-3, OUT-01, OUT-02, PRV-02 | Out of call lists at the next build; "Call" and "Message" refused at the action (DNR-09) |
| `consent.optin.impact` | V1 | — | LCY-04 S2; the NTF-02 recognition section; LCY-01; desk form (LCY-04 OQ-5) | LCY-04 | Entries hidden; no pushes |
| `consent.optin.partner_offers` | V1 | A verified donation to use it (GRW-06) | GRW-06; S1 | GRW-06 | No evaluation, claims or offer messages; codes held stay |
| `consent.optin.rare_donor_call` | V1 | `active` health-data consent | DEF-08 invitation; desk form | DEF-08, OUT-01 | Off the call list; ends with the health-data consent |
| `consent.optin.research` | V1 | `active` health-data consent | S1, once a study is approved by the RBTC and the `compliance_officer` | Approved studies only | Out of new extracts; pseudonymised extracts already made stay with the study |
| `consent.optin.referral_progress` | V1 | — | GRW-01 S2, S3, S6 (GRW-01 OQ-3) | GRW-01 | The referrer sees nothing further |
| `consent.optin.pre_member_volunteering` | V2 | The parent as giver (LCY-05) | LCY-05 | DRV-08, LCY-05 | As LCY-05 sets it |

Consent keys of later releases, created with their features: the typing-result consent of DRV-07 (V1), a limited health-data consent with purpose `typing_result` that covers only the group from a typing event and is withdrawn like the health-data consent (DRV-07 BR-7); and the health-record cross-check of DEF-09 (V2), which needs its own key (proposed to PRA-01 with DEF-09), `identity_level.level_2` and an `active` health-data consent, and is never a condition for donating.

### 7.4 Gating map (seed, written into PRA-01 key metadata)

| Key | Actions gated while `reaccept_pending` (BR-18) |
|---|---|
| `consent.ordinary_data`, `terms.user` | Donor setup and profile edits (DPR-01); identity data (ACC-03); bookings and walk-in intents (APT-02, APT-07); pledges (RSP-03); new requests and resubmissions (REQ-01); turning on an opt-in |
| `notice.privacy` | None: a notice is shown, never accepted (PRA-01 BR-3) |
| `consent.health_data` | Uses of the widened scope only; the new form is offered at the next attendance (BR-10) |
| Each opt-in | Its own feature's uses of the widened scope |
| Per-object keys | Nothing for existing objects (PRA-01 BR-19) |

### 7.5 Reference data

PRA-01 keys, versions, consent scopes, methods and print variants, including the withdrawal print variant proposed to PRA-01 (OQ-12); the proposed CFG-07 family `consent_correction` with `recorded_for_wrong_person`, `wrong_decision_recorded` and `duplicate_entry` (OQ-1); the operator and processor categories of the `OD-14` default; LOC-01 locales; the seeds of section 6 and sections 7.2 to 7.4.

## 8. Edge cases and error handling

| # | Scenario | Expected behaviour / business handling |
|---|---|---|
| EC-1 | A key cannot be rendered in the person's locale | The action needing it is unavailable ("Text temporarily unavailable") and officers get a Task (PRA-01 BR-1); nothing is recorded; a donation at the desk is never affected |
| EC-2 | The version changes between display and tap, on the web or under a bot message | Refused with "This text was updated. Please read the new version." and the new summary shown (PRA-01 BR-14); with an editorial successor the version shown is recorded |
| EC-3 | The same opt-in is switched on two devices at once | The first commit wins; the other device shows the current state ([02 R-4]) |
| EC-4 | A form signed during a visit is recorded after the person decided online on the same key during that visit | Refused with "Changed online at HH:MM; confirm with the donor"; only a new signature can be recorded (BR-24 (e)) |
| EC-5 | A serial is unknown, mistyped or already recorded | "Serial not found" or "Serial already recorded at HH:MM"; nothing is written (BR-24 (c)) |
| EC-6 | The paper form is of a superseded version | Recorded as signed; `reaccept_pending` at once when the successor is `reaccept`; Task to the `centre_admin` (BR-24 (d)) |
| EC-7 | A form is recorded for the wrong person or with the wrong decision | Voided under BR-25; effects reversed; the right person's form can then be recorded; the subject of the voided entry is told |
| EC-8 | The person declines the health-data consent at the first visit | The visit continues; data stay with the centre; "Declined on DATE" at later check-ins; no automatic re-offer (BR-10 (d), (e)) |
| EC-9 | The person refuses the testing consent (Q-20) or the declaration D-01 | No donation (R-SCR-07); the attendance ends `attendance.left_without_donating` with reason `declined_consent` [02 §7.1]; no PRV-01 entry; the health-data consent is unaffected (BR-2) |
| EC-10 | The person cannot write | Signs with a mark witnessed by the recorder (BR-24 (f)) |
| EC-11 | The person cannot read the form's language, or sees poorly | Another locale in force is printed; staff read the text aloud; the locale signed is recorded; messages use the account's language (BR-10 (b)) |
| EC-12 | An unregistered walk-in signs | The entry's subject is the centre record; it moves to the account at a claim (BR-27) |
| EC-13 | A level-0 account signs and the registrar binds no PINFL or document | The entry stays on the visit's centre record and moves when the account binds the same PINFL or document (BR-27) |
| EC-14 | The account is `identity_level.under_review` at the desk | The document decides; the entry attaches to the centre record of the visit and moves to the account if the review confirms it (BR-4, BR-27) |
| EC-15 | The desk is degraded or offline, or the platform is unavailable | Paper with pre-printed serials; nothing unconfirmed is shown as saved; back-entry before the close-out; effects from recording (table below) |
| EC-16 | A mobile session works offline (V1, SCH-07) | Entries carry device time and the recorded-offline flag and apply in time order after sync ([02 R-8]) |
| EC-17 | The person withdraws the health-data consent during an attendance | The visit continues under the centre's duties; the platform's health purposes stop from the commit (BR-20) |
| EC-18 | The person withdraws while holding pledges, bookings, intents or requests | They continue; matching continues on ordinary data (BR-20 (c)) |
| EC-19 | The person's blood group is public when they withdraw | Removed from platform readers at commit and from public surfaces within `consent.public_removal_max_hours` (BR-20 (e), BR-23) |
| EC-20 | A rare-donor or research opt-in is on when the health-data consent ends (V1) | The opt-in ends with reason `health_consent_withdrawn` and the person is told (BR-12 (d)) |
| EC-21 | The person taps "Not now" on an opt-in offer | No feature offers it again for `consent.optin_reoffer_days`; at most one offer per sign-in session; S1 still works (BR-12 (c)) |
| EC-22 | The account is suspended or banned | Withdrawals allowed; new consents return `blocked_by_account`; no change notices (BR-26) |
| EC-23 | The account is in `account.pending_deletion`, then the deletion is cancelled | Entries stay as they were; withdrawals were possible meanwhile; nothing new was given (BR-26) |
| EC-24 | The deletion is executed | Entries end `account_deleted`, are pseudonymised and kept for `consent.evidence_retention_years`; centre paper stays (BR-26, BR-30) |
| EC-25 | Duplicate accounts are merged, then the merge is reversed | Per key the most recent decision, ties to the more restrictive; a reversal restores each account's entries (BR-28) |
| EC-26 | The account is marked deceased (V1), then the report proves wrong | Entries frozen, then unfrozen; ended at archiving (BR-26) |
| EC-27 | PRA-01 retires a key | Entries end `key_retired`; uses stop; the person is told (BR-19) |
| EC-28 | A version accepted early is cancelled by PRA-01, or the person withdraws before its date | The early acceptance becomes `void`; a withdrawal before the date stands (BR-19) |
| EC-29 | The person keeps choosing "Not now" on S2 | The gated action stays undone; one `declined` entry per version; the earlier scope, transactional messages and open plans continue (BR-18) |
| EC-30 | A donor looks for an online way to give the health-data consent at MVP | S1 explains the desk signature; no online route exists (BR-4, BR-10) |
| EC-31 | `OD-09` is decided to admit a checkbox with a one-time code | A PRA-01 `metadata` change and `consent.health_online_min_identity_level` open the route; no rule changes (BR-11) |
| EC-32 | Legal rules a self-statement to be health data | `consent.self_statement_basis` moves the item; values of people without a health-data consent stop being used and are deleted after a notice (BR-6) |
| EC-33 | A staff member tries to record their own form | "You cannot record your own consent"; a colleague records it (BR-14 (e)) |
| EC-34 | Someone asks support by phone to withdraw | Support explains S1, S4, the desk and the written route and records nothing (BR-14 (b), BR-22) |
| EC-35 | A relative tries to give or withdraw for an elderly parent; a proxy tries for a dependant (V1) | Refused; the parent or the dependant signs at a desk (BR-14 (b), (c)) |
| EC-36 | A person under `eligibility.age.min_years` is at a desk, or an account turns out to belong to a minor | Nothing is recorded; the account follows ACC-01 BR-15 and its entries end with the closure (BR-14 (d)) |
| EC-37 | Question Q-P2 is answered "No" | No platform effect; staff show how to switch off call-ups or record a signed withdrawal (BR-8) |
| EC-38 | A legacy record arrives with an old paper consent | Not a Bedonor consent; the health-data consent is offered at the next attendance (BR-8, BR-10) |
| EC-39 | The centre where consents were signed is later suspended or closed | Entries stay valid at every connected centre; the paper follows the centre's records rules (BR-2, BR-30) |
| EC-40 | A segment build or a match runs while a withdrawal commits | Send-time and render-time checks exclude the person after the commit (BR-15) |
| EC-41 | "Stop these" is tapped on an opt-in that is already off | "This is already off"; nothing recorded (BR-21 (a)) |
| EC-42 | The consent service cannot answer a check | Opt-in and health purposes refused; service purposes continue; desk donation unaffected (BR-16) |
| EC-43 | A person whose health-data consent is `active` signs the same version again, for example when the status was unknown offline | New entry `active`, old one `superseded`, no effect repeated (BR-24 (g)) |
| EC-44 | `OD-05` or `OD-14` is decided differently from its default | PRA-01 publishes new versions with their BR-9 floor; the changed use applies to each person from their re-consent (BR-3, BR-31) |
| EC-45 | The chat link is broken, or the number is outside +998 without a chat | Confirmations fall back to SMS where it can reach the number, otherwise they show at the next sign-in (NTF-01; ACC-01 BR-25) |
| EC-46 | The person changes their mind at the desk right after a recording | A new decision is recorded (a withdrawal form or S4), never a void (BR-25) |

**Offline and low-literacy** ([00 §5.2] OL-1 to OL-6):

- **OL-1 No connection.** Consents are given and withdrawn on paper at any connected centre's desk and entered later (BR-24); the QR card (DPR-03) carries no consent; online decisions need a connection.
- **OL-2 No smartphone.** The desk path covers the health-data consent, the MVP opt-ins and their withdrawal; confirmations reach a feature phone by SMS; dependants sign their own forms from V1 (DPR-09); registration over USSD comes in V2 (BOT-06).
- **OL-3 Shared phone.** Messages never carry consent details or health content ([00 §5.1]); the health-data consent cannot be given online at MVP and its withdrawal needs step-up (ACC-05); turning on the public profile sends a notice; a family member who switches an opt-in off only reduces processing, and the person can turn it back on ([03 U5]).
- **OL-4 Low literacy.** Summaries come before full texts; staff read forms aloud; a witnessed mark replaces a signature (BR-24 (f)); one decision per screen, with words and icons; nothing is ever given by default, by silence or by a pre-ticked box; plain-language variants from V1 (PUB-06).
- **OL-5 Language and script.** Texts in uz-Latn, uz-Cyrl and ru at MVP, donor English and Karakalpak from V1 (LOC-04); the person chooses the locale of the printed form; the uz-Latn text prevails (PRA-01 BR-8); SMS in GSM-7 Latin unless the person chose Cyrillic letters ([00 §5.1] MS-4).
- **OL-6 Data cost and slow networks.** S1, S2 and S5 are text only; copies of texts download only on request; the bot carries summaries and links.

**Degraded connection and paper fallback** ([00 §5.3]; the desk part of PRV-01):

| Step | Degraded | Offline or platform unavailable | Paper fallback | Back-entry and reconciliation |
|---|---|---|---|---|
| See the consent status at check-in | The last loaded status with its time | "Consent status unknown"; offer the form, since a second signature does no harm (BR-24 (g)) | — | At back-entry an `active` entry of the same version becomes `superseded` |
| Print the form | Print from the loaded page; otherwise use pre-printed blank forms (S7) | Pre-printed blank forms with serials | The blank form, kept with the day's questionnaires ([00 §5.3] DP-5) | The serial carries version and locale; a form without a Bedonor serial is not recorded, and the person signs a serial form at the next visit |
| Record "Signed" or "Declined" | Shown as saved only when confirmed, otherwise "Not saved" ([00 §5.3] DP-1) | Not recorded | The signed form; "Declined" noted on the paper questionnaire | Entered before the site's close-out with the signed date, the original time, the recorder and "entered from paper" ([00 §5.3] DP-6, DP-9); conflicts under BR-24 (e); effects from recording (DP-8); the close-out lists unrecorded serials printed for named persons that day (RPT-05) |
| Record a withdrawal form | As above | Not recorded; the person is told the withdrawal applies once entered, the same day, or may use S4 | The signed withdrawal form | As above; until entered the consent stays `active` |
| Staff bot | The staff bot (ONB-06) records no consent at MVP ([00 §5.3] DP-4) | — | — | — |
| Mobile session (V1) | — | Recorded offline under SCH-07 with device time | As at fixed sites | Applied after sync in time order ([02 R-8]) |

## 9. Notifications and integrations

| Message | Trigger | Recipient | Class | T or B | Channels | Notes |
|---|---|---|---|---|---|---|
| Consent saved | Entry `active` for `consent.health_data` (desk or OneID) | The subject, when it is an account | `personal` | T | Linked bot; SMS fallback in neutral words ("Your consent from DATE at CENTRE is saved in Bedonor"); inbox from V1 (NTF-04) | Once per entry; link to S1 |
| Consent withdrawn | Entry `withdrawn` for `consent.health_data` | Subject | `personal` | T | Linked bot; SMS fallback; inbox from V1 | What stopped and what continues, including any opt-in that ended with it, with no health detail |
| Decision recorded by staff | Any desk or written-request entry, and any void | Subject | `personal` | T | Linked bot; SMS fallback | Names the text in plain words, the centre and the date, never the staff member; "If this was not you, contact support" (USR-06) |
| Public profile on | `consent.optin.public_profile` becomes `active` online | Subject | `personal` | T | Linked bot; inbox from V1 | "Turn off" link |
| Choice ended | Entries `ended` with reason `key_retired` | Subject | `personal` | T | Linked bot; inbox from V1 | Opt-ins ended by a withdrawal are named in "Consent withdrawn" instead; nothing is sent for `account_deleted`, `merged` or `account_archived` |
| Self-statement no longer kept | `consent.self_statement_basis` moves an item to `health` (BR-6) | People holding the item without an `active` health-data consent | `personal` | T | Linked bot; inbox from V1 | Sent before deletion |
| Superseded form recorded | BR-24 (d) | `centre_admin` of the centre | — | Task | Blood Center Portal | Count per day (PRA-01 E-6) |
| Paper entries pending | Unrecorded serials printed for named persons at the close-out | Physician in charge [00 §4.4] | — | Task | Blood Center Portal (RPT-05) | [00 §5.3] DP-6 |

No message is budgeted or of `health` class, and the cascades of [02 §15] override them all ([00 §5.1] MS-6). Change notices for texts are PRA-01's (PRA-01 BR-20); deletion notices are ACC-06's.

- **Calls:** PRA-01 (texts, versions, scopes, methods, print, integrity codes, copies), ACC-05 (step-up), ACC-04 (V1 electronic signature), ACC-06 (deletion and the written route), NTF-01 and NTF-03 (messages), PRV-03 (audit), LOC-01 (locales), DNR-01 (identity check of the attendance), RPT-05 (close-out), CFG-07 (codes), USR-02 (merge events).
- **Called by:** at registration ACC-01, BOT-01 and, from V2, BOT-06; for per-object entries REQ-01, PRV-05, ONB-02, DNR-07, ACC-03, ELG-01; for desk capture DNR-01, DNR-02; for checks every reader of sections 7.2 and 7.3, among them DPR-01, DPR-03, DPR-05, DPR-08, RSP-01, RSP-05, OUT-01, OUT-02, NTF-05, NTF-02, LCY-01, LCY-02, GAM-03, GAM-05, GMA-03, PUB-09, DNR-09, PRV-02, SAF-04, CFG-07, CNT-03; for display USR-01 and PRA-01's register; from V1 LCY-04, GRW-06, GRW-01, DEF-08, DRV-07, DRV-08, GMA-04, DPR-09, APT-05, ELG-04, DPR-07; from V2 LCY-05 and DEF-09.

## 10. Permissions and privacy

| Action | Who |
|---|---|
| Give, read and withdraw own consents and opt-ins | The account holder ([00 §4.1] rule 9) |
| Give per-object consents | As the owner feature sets it (guest, patient, legal representative, contact holder) |
| Print forms and record signed forms | `centre_physician` ([00 §4.6 M17]); `centre_nurse` and `centre_registrar` (proposed, OQ-5) |
| Void staff-recorded entries | The recorder before the close-out; `centre_admin` after it (proposed) |
| Record written withdrawals | `compliance_officer` ([00 §4.6 M57]) |
| Read one person's log | The person; `compliance_officer` after choosing a purpose ([00 §4.6 M56]) |
| Read statuses | `support_agent` (USR-01 BR-22); centre staff in DNR-09 and S6 within PRV-02 scope |
| Read aggregates | `platform_admin`, `super_admin`, `compliance_officer` |
| Change the seeded configuration | A `compliance_officer`, approved by another |

- **Safeguards:** no consent on another's behalf ([00 §4.7 SG-9]); no staff entry about oneself (SG-2 extension, proposed); maker and checker for configuration (SG-3); step-up for an online health-data withdrawal and a second factor for every staff action (SG-4); no bulk export of persons (SG-8); every grant of access audited (SG-13).
- **Personal and health data.** The log is ordinary personal data and states no medical fact. A health-data consent entry reveals that the person attended a centre, so its centre and date are shown only to the person, the `compliance_officer` and centre staff within PRV-02 scope, out of respect for medical secrecy under Health Law 265-I Art. 45; `support_agent` sees only the status.
- **Legal basis and operator** ([00 §5.4] LC-8):

| Data flow | Legal basis | Operator | Processors |
|---|---|---|---|
| Consent log entries: decisions, versions, scopes, channels, methods, serials, times, givers | The duty to prove a consent and its withdrawal (ZRU-547 Art. 21); article mapping by legal in the PRV-04 register (unverified) | Platform operator (`OD-14` default) | Hosting as legal decides (`OD-14`) |
| Recorders named in desk entries | The staff undertaking (PRA-03) | Platform operator | None |
| Signed paper forms | The centre's records duty (Regulation 2556 Art. 17) | Recording centre | None |
| Ordinary-data purposes | Ordinary-data consent (ZRU-547 Art. 21) | Platform operator | Telegram, SMS gateways, maps; email when switched on (`OD-14` default) |
| Self-statements | Ordinary-data consent, shown as health class; (unverified) under `OD-09` (DPR-01 OQ-6) | Platform operator | None |
| Health purposes | Written or electronic health-data consent (ZRU-547 Arts. 21, 25; `OD-09` default) | Centres for their medical records; platform operator for platform uses (`OD-14` default) | Telegram and SMS gateways carry neutral notices only |
| Safety minimum | The centres' duties (Regulation 2556 App. 2, Arts. 13, 41); proposed reading, (unverified) | Recording centre; platform as processor | None |
| Opt-in uses | Each opt-in (ZRU-547 Art. 21) | Platform operator; a centre for the call-ups it makes | As for ordinary-data purposes |
| Per-object consents | As the owner PRDs state | As the owner PRDs state | As the owner PRDs state |

- **Transfers.** Consent texts state Telegram's processing outside Uzbekistan and any other storage abroad (PRA-01 CT-5; ZRU-547 Art. 27-1, [03 §1]). Whether data that connected centres see under call-ups and `cross_centre` is a transfer needing the ZRU-547 Art. 31 notice is OQ-8; the default treats it as processing by operators bound by PRA-03 agreements.
- **Minors.** No entry from a person under `eligibility.age.min_years` (BR-14 (d)); LCY-05 (V2) only.
- **Retention.** BR-30; paper with the centre; text versions with PRA-01.
- **Audit** (PRV-03, [02 R-2]): every entry written, its status changes and voids with codes; prints of named and blank forms with serials; back-entries with original times; staff and officer look-ups of a person's log with the purpose; configuration changes with before and after values; check refusals counted per purpose and reader, without persons.

## 11. Localization and regional notes

- Working terms, (unverified) until native-speaker and legal review ([00 §6.1] UV-1): Privacy and consents (Maxfiylik va roziliklar / Конфиденциальность и согласия); consent (rozilik / согласие); withdraw consent (rozilikni qaytarib olish / отозвать согласие); opt-in (alohida rozilik / отдельное согласие); health-data consent (sog'liq haqidagi ma'lumotlarga rozilik / согласие на обработку данных о здоровье); call-ups (chaqiruvlar / вызовы доноров).
- Every text and form exists in uz-Latn, uz-Cyrl and ru at MVP, with donor English and Karakalpak from V1 (LOC-04); the person picks the form's locale and the locale signed is recorded; the uz-Latn text prevails (PRA-01 BR-8). Kaa texts must exist before kaa opens in Karakalpakstan (UZ-QR).
- Printed forms show the name in the order Familiya Ism Otasining ismi [03 §8], from DPR-01 in the form's script (LOC-02); messages use the given name.
- Dates are DD.MM.YYYY and times use the 24-hour clock in Asia/Tashkent ([00 §5.6] WR-7): versions take effect at 00:00 local time and "Changed online at HH:MM" shows local time whatever the device clock.
- SMS confirmations use GSM-7 Latin with plain apostrophes unless the person chose Cyrillic letters, and carry no health term ([00 §5.1] MS-4).
- Families mobilise for patients and elders often lack smartphones [03 §13]: relatives cannot consent for an adult (BR-14), and the desk path serves people without a phone. Some women prefer to discuss health matters with a female staff member or through family [03 §13], [03 U15]: centres offer the explanation of the form by a staff member the person is comfortable with where one is available; this is guidance, not a rule.
- Consent rules are the same in every region; regional rollout (CFG-06) only decides where the features that read them are live.

## 12. Analytics and success metrics

- **Events:** `consent_recorded` (key, kind, decision, channel, method, early, recorder role); `consent_withdrawn` (key, route); `consent_ended` (reason); `consent_voided` (code); `reconsent_prompt` (key, outcome); `optin_offer` (key, owner feature, outcome); `consent_check_refused` (purpose, result, reader, counted without persons); `desk_form_printed` (named or blank, locale); `desk_backentry` (delay in hours); `public_removal_completed` (latency).
- **KPIs:** the goals of section 2; health-data consent coverage among donors with a verified donation, per region and centre; first-attendance capture rate per centre, with outliers reviewed with the `centre_admin`; decline rate per centre; median desk recording time; opt-in and withdrawal rates for call-ups and the public profile; re-consent completion within 30 days, with PRA-01; zero `allowed` results for health purposes without an `active` entry in the monthly audit sample; zero unrecorded named serials at close-out.

## 13. Acceptance criteria

```
AC-1 (BR-1, BR-9) Given a donor-path registration on the web, when "Agree and create account" commits, then the log holds exactly three entries for the new account (consent.ordinary_data accept; terms.user accept with the rules.community version; notice.privacy shown), each with version, locale, variant, channel web and the commit time, and no opt-in or health-data entry; given the account creation fails, then no entry exists.
AC-2 (BR-1, BR-13) Given a guest request sent with a correct one-time code, then PRV-01 holds a consent.guest_request entry whose subject is the verified phone with the request and whose method is one_time_code, and REQ-01 stores only the entry reference.
AC-3 (BR-1, BR-25, EC-7) Given a desk entry recorded for the wrong person, when its recorder voids it before the close-out, then it shows void with its consent_correction code, no other field has changed, the right person's form can be recorded, and the voided entry's subject receives "Decision recorded by staff".
AC-4 (BR-2, EC-9) Given a donor who answers "No" to Q-20, then no donation happens, the attendance ends attendance.left_without_donating with reason declined_consent, no PRV-01 entry is written and the health-data consent status is unchanged.
AC-5 (BR-8, EC-37, EC-38) Given a Q-P2 answer "No" recorded at a visit, then consent.optin.call_up is unchanged; given a legacy record carrying a note of an old paper consent, when the person claims it, then no health-data consent exists and S6 shows "Not given yet" at the next attendance.
AC-6 (BR-3, BR-15) Given an accepted version of consent.ordinary_data whose scope lacks a purpose, when a feature checks that purpose, then the result is reconsent_needed and S2 opens before the feature's step.
AC-7 (BR-4, BR-10, EC-30) Given an MVP donor without a health-data consent, then S1 shows "Not given yet" with the desk explanation, and no web, bot or mini-app screen offers a way to give it.
AC-8 (BR-4, BR-11, EC-31) Given V1 and an account at identity_level.level_1, when the donor opens "Sign with OneID", then "Verify your identity with OneID first" shows; at identity_level.level_2 a confirmed OneID signature writes an active entry with method electronic_signature, channel oneid and the signature reference; after an OD-09 decision, adding a method to consent.health_data and changing consent.health_online_min_identity_level opens that route with no other change.
AC-9 (BR-5) Given an account without a health-data consent, when it completes the self-check or a late cancellation, then no answer is stored and no (h) code is offered; given V1, then APT-05 asks for the health-data consent before storing a home questionnaire.
AC-10 (BR-6, EC-32) Given a level-0 donor who self-declares A RhD-positive, then the value is kept on the ordinary-data consent, shown as "Not confirmed" only on authenticated screens and never in SMS or bot text; when consent.self_statement_basis moves the self-declared group to health, then values of people without a health-data consent stop being used at once, those people are told and the values are deleted after the notice.
AC-11 (BR-7) Given a donor without a health-data consent and with five verified free donations, then history, waiting periods, the tier and Faxriy counters reflect all five, and no group badge is earned.
AC-12 (BR-10, EC-8) Given a first attendance, when the recorder selects "Declined", then screening continues to the physician's decision, a declined entry exists, DPR-01 receives none of the visit's centre attributes, and at the next check-in S6 shows "Declined on DATE" without any prompt.
AC-13 (BR-10, BR-24) Given a first attendance in attendance.in_screening and a form printed with a serial, when a recorder records "Signed", then an active entry holds the serial's version and locale, method paper_signature, channel desk_paper, the signed date and the recorder; the express-typed group of the visit appears on the profile within one minute; "Consent saved" reaches the donor; and Bedonor stores no image of the paper form.
AC-14 (BR-10) Given a centre with the engagement-layer stance of OD-13, then the consent block appears at check-in with the same actions.
AC-15 (BR-12, BR-16, EC-21) Given a donor who tapped "Not now" on the call-ups offer, or who withdrew that opt-in, then no feature offers it again within consent.optin_reoffer_days, the S1 switch still works, and no sign-in session shows more than one opt-in offer.
AC-16 (BR-12, BR-20, EC-20) Given V1 and a donor without an active health-data consent, then the rare-donor opt-in cannot be turned on; given a donor holding both, when the health-data consent is withdrawn, then the opt-in becomes ended with reason health_consent_withdrawn in the same commit and "Consent withdrawn" names it.
AC-17 (BR-12) Given S3 for the public profile, then nothing is pre-selected; when the donor taps "Yes", then the entry is active and "Public profile on" reaches the linked chat; no booking, pledge, document or recognition requires any opt-in.
AC-18 (BR-12, EC-2) Given a bot message showing the call-ups summary with "Read in full", when the donor taps "Turn on", then an entry with channel donor_bot and method tap is written; if a reaccept version took effect after the message was sent, the tap is refused and the new summary is shown.
AC-19 (BR-12, BR-13) Given a donor with an active health-data consent who switches on the DPR-08 blood-group toggle, then a choice entry is written; given a live request whose rules.requests v1 was accepted, when v2 activates, then the request is not re-asked and its resubmission records v2.
AC-20 (BR-14, EC-35) Given a relative who asks support to withdraw the health-data consent of an elderly parent, then no entry changes; given V1 and a proxy on a dependant's profile, then consents are read-only with "The donor signs at a centre".
AC-21 (BR-14, EC-33) Given a registrar who is the subject, when they try to record the form, then "You cannot record your own consent" shows and nothing is written.
AC-22 (BR-14, EC-36) Given an identity document showing an age below eligibility.age.min_years, then no entry can be recorded; given an account later confirmed as a minor's, then its entries end with the closure of ACC-01 BR-15.
AC-23 (BR-15, EC-40) Given a segment built at 10:00 that includes a donor, when the donor withdraws the call-ups opt-in at 10:01 and the send runs at 10:05, then no call-up reaches the donor.
AC-24 (BR-15, EC-3) Given the public-profile switch changed on two devices at the same moment, then exactly one decision commits and the other device shows the current state with "this is no longer possible".
AC-25 (BR-16, EC-42) Given the consent check cannot be answered, when a leaderboard renders or a call list builds, then the person is excluded, an appointment reminder of an active account is still sent, and a donation at the desk proceeds.
AC-26 (BR-16, EC-1) Given consent.optin.call_up without a uz-Cyrl version in force, when a uz-Cyrl donor reaches the offer, then "Text temporarily unavailable" shows and nothing is recorded.
AC-27 (BR-17) Given a donor without a health-data consent whose group was confirmed by a centre laboratory, then profile, card and matching show only a self-declared group, if any, as "Not confirmed"; no group badge exists; no health-class message is sent; the profile explains "Your centre keeps this information. To see it in Bedonor, sign the health-data consent at your next visit"; and another connected centre sees no confirmed group at check-in.
AC-28 (BR-17) Given the same donor with a centre deferral in deferral.active, then they receive no request alert or call-up, a booking inside the deferral returns "Please contact your centre before planning a donation", and another connected centre sees "deferred, contact issuing centre" at check-in.
AC-29 (BR-17) Given the same donor signed in with the second factor, then the status view shows the deferral as LCY-02 shows it, and no message about it is sent.
AC-30 (BR-18, EC-29) Given terms.user v3 with effect reaccept in force and a donor on v2, when the donor taps "Book", then S2 shows first; "Not now" leaves no booking and writes one declined entry for v3, and a second refusal writes none; an existing appointment's reminders continue; "Agree and continue" makes v3 active and v2 superseded and opens the booking.
AC-31 (BR-18) Given consent.health_data v2 (reaccept) adding a purpose and a donor on v1, then the v1 purposes keep working, the new purpose returns reconsent_needed and S6 shows "Re-consent needed: version 2"; when the donor declines at the desk, then v1 stays active with its scope.
AC-32 (BR-19, EC-28) Given an early acceptance of a version dated 01.12.2026, then the entry is scheduled and becomes active at 00:00 on 01.12.2026; if PRA-01 cancels the version on 30.11.2026, then the entry is void; a withdrawal made on 28.11.2026 still stands on 01.12.2026.
AC-33 (BR-19, EC-27) Given the retirement of an opt-in key effective 01.03.2027, then at 00:00 that day its active entries are ended with key_retired, readers stop using them, and each person receives "Choice ended".
AC-34 (BR-20, EC-18, EC-19) Given a donor with an active health-data consent, a public blood group, an open pledge and a booking, when they withdraw on S4 after step-up, then the entry is withdrawn at commit, profile and card lose the confirmed group, group matching stops, the public blood group is gone within consent.public_removal_max_hours, the pledge and the booking continue, the account stays account.active, the donor may self-declare a group again, and "Consent withdrawn" lists what stopped and what continues.
AC-35 (BR-20, EC-17) Given a donor in attendance.in_screening who withdraws on S4, then the attendance continues to its outcome, the centre keeps the visit in its record, and nothing of the visit reaches the profile.
AC-36 (BR-21, EC-41) Given an active consent.optin.call_up, when the donor taps "Stop these" under a call-up message, then the opt-in is withdrawn without step-up; a second tap shows "This is already off" and writes nothing.
AC-37 (BR-21) Given S1, when the donor taps "Close my account", then ACC-06's deletion opens; during account.pending_deletion the ordinary-data consent stays active; at execution it becomes ended with account_deleted.
AC-38 (BR-22, EC-34) Given a letter withdrawing the health-data consent with a PINFL that matches an account, when the compliance officer records it, then the entry is withdrawn with method written_request, the document reference and the receipt date, within consent.written_withdrawal_working_days of receipt, and the person is told; no support_agent screen has a control that records a decision.
AC-39 (BR-23) Given a donor on the completed calendar-year list and on a team page, when they withdraw the public-profile opt-in, then within consent.public_removal_max_hours they appear on no public list or page, completed and archived lists included.
AC-40 (BR-24) Given a registrar and a person without an attendance today, when the registrar records a signed call-ups form without an identity document, then it is refused; with a document type and number, it is recorded; a centre_coordinator has no recording control.
AC-41 (BR-24, EC-5) Given a serial already recorded, then a second recording is refused with "Serial already recorded at HH:MM"; given a serial never printed, then "Serial not found".
AC-42 (BR-24, EC-6) Given a form printed as consent.health_data v3 and signed after v4 (reaccept) took effect, then the entry records v3 with reaccept_pending set at once and the centre_admin Task count rises by one.
AC-43 (BR-24, EC-4) Given a donor who withdrew online at 10:20 during an attendance that began at 09:40, when staff record at 10:30 a form signed at 09:50, then recording is refused with "Changed online at 10:20; confirm with the donor".
AC-44 (BR-24, EC-10) Given a donor who cannot write, when the recorder ticks "Signed with a witnessed mark", then the entry records the mark and the recorder as witness.
AC-45 (BR-10, EC-11) Given a donor whose account language is ru and who chooses a uz-Cyrl form, then the entry records uz-Cyrl and "Consent saved" is in Russian.
AC-46 (BR-24, EC-43) Given an active v3 entry, when a v3 form signed offline is back-entered, then the new entry is active, the old one superseded, and no message or profile copy is repeated.
AC-47 (BR-25) Given a staff-recorded entry after the site's close-out, when its recorder tries to void it, then it is refused; the centre_admin voids it with a code and a reason of 20 to 500 characters; its effects are reversed and its subject is told.
AC-48 (BR-26, EC-22) Given an account.suspended holder on S1, then withdrawals work and turning on an opt-in shows "Available when your account is active again".
AC-49 (BR-26, EC-23) Given account.pending_deletion, then opt-ins cannot be turned on but can be turned off; when the deletion is cancelled, every entry is as before.
AC-50 (BR-26, BR-30, EC-24) Given a deletion executed on 01.02.2027, then every entry is ended with account_deleted and holds no direct identifier, and each is deleted consent.evidence_retention_years after the later of the deletion and its end unless a legal hold exists; the centre's paper forms are unaffected.
AC-51 (BR-26, EC-26) Given V1 and an account.deceased holder, then no entry can be recorded and no messaging check returns allowed; when the report is reversed, the entries return unchanged; at account.archived they end with account_archived.
AC-52 (BR-27, EC-12, EC-13, EC-14) Given a health-data consent signed by an unregistered walk-in, when the person registers and claims the record by PINFL, then the entry moves to the account with its dates, the claim step shows it with "Withdraw", and the health purposes open; the same holds for an entry made while an account was level 0 without a binding or under identity review.
AC-53 (BR-28, EC-25) Given accounts A and B of one person, A having withdrawn the call-ups opt-in on 10.01.2027 and B having given it on 12.01.2027, when they merge, then the survivor's opt-in is active; with both decisions at the same moment it is withdrawn; after a reversal within account.merge_reversal_days each account has its own entries back.
AC-54 (BR-29) Given a support agent in USR-01, then the health-data consent shows only as "Given on DATE", "Withdrawn on DATE" or "None", without a centre; given a platform_admin, then no person's entries can be opened; given a compliance_officer, then a person's entries open only after a purpose is chosen, and the look-up is audited.
AC-55 (BR-30) Given an active account, then S5 shows all its entries, withdrawn, declined, superseded and void ones included, for the life of the account.
AC-56 (BR-3, BR-31, EC-44) Given a new processor category for the purpose notifications, when the version is drafted, then PRA-01 requires effect reaccept, and the new processor category is not used for a person until that person accepts the new version.
AC-57 (BR-32, EC-45) Given a donor whose chat is telegram_link.broken, when a desk recording commits, then "Decision recorded by staff" goes by SMS in GSM-7 Latin without health terms; every PRV-01 message is personal and transactional; nothing is sent to account.deleted accounts.
AC-58 (EC-15) Given the desk offline, when a recorder enters a signed form, then S6 shows "Not saved" and nothing is shown as saved; the form is back-entered before the close-out with its signed date and "entered from paper"; until then the close-out lists the serial and the physician in charge has a Task.
AC-59 (EC-16) Given V1 and an offline mobile session, when two entries for one person sync, then they apply in device-time order with the recorded-offline flag.
AC-60 (EC-39) Given consents signed at a centre that later becomes centre.closed, then the entries stay active and keep working at other connected centres.
AC-61 (BR-25, EC-46) Given a donor who changes their mind right after signing, when the recorder opens "Void", then the codes offered cover recording errors only, and the recorder records a signed withdrawal form instead.
AC-62 (section 10) Given any entry write, status change, void, form print, back-entry or staff look-up of a person's log, then PRV-03 holds an audit entry with actor, role, scope, time and reason.
```

## 14. Open questions

| # | Question | Recommended default | Owner |
|---|---|---|---|
| OQ-1 | Should `02-lifecycles` adopt a `consent` machine with the statuses and flag of section 5.4, [02 §16] the `consent.*` parameters, and CFG-07 the family `consent_correction`? | Yes, as written | Lead product manager (owner of `02-lifecycles`) with the CFG-07 author |
| OQ-2 | May a consent given on paper be withdrawn online with step-up, given that ZRU-547 Art. 21 says "in the same form"? | Yes: withdrawal only reduces processing, so no paper is required | Legal |
| OQ-3 | Are donation facts ordinary data usable for history and recognition without a health-data consent (BR-7)? | Yes, as USR-02, GMA-08 and GAM-06 read it; otherwise recognition moves under `health_recognition` and GAM-02 to GAM-07 read that purpose | Legal with the State Personalization Center (`OD-09`) |
| OQ-4 | What is the legal basis of the safety minimum for people without a health-data consent (BR-17 (c))? | The centres' duties under Regulation 2556 App. 2, Arts. 13, 41, with the platform as processor; it runs as written meanwhile, because stopping it would invite deferred people to donate | Legal with the Ministry of Health and the State Personalization Center (`OD-05`) |
| OQ-5 | May `centre_registrar` and `centre_nurse` record signed forms, with [00 §4.6 M17] keeping the decision rights, and is the SG-2 extension of BR-14 (e) adopted? | Yes to both, as a note or row added to [00 §4.6] through ACC-07 | ACC-07 author with ONB-04 |
| OQ-6 | Is a mark witnessed by staff a valid signature for a person who cannot write? | Yes, with the witness recorded | Legal |
| OQ-7 | Is one "Agree and create account" for the terms and the ordinary-data consent valid under ZRU-547 Art. 21 (ACC-01 BR-16)? | Yes, because every optional use is a separate opt-in and the entries are recorded separately | Legal |
| OQ-8 | Is data that connected centres see under call-ups and `cross_centre` processing by operators bound by PRA-03 agreements, rather than a transfer to a third party needing the ZRU-547 Art. 31 notice? | Yes | Legal (`OD-14`) |
| OQ-9 | How long is consent evidence kept after deletion? | `consent.evidence_retention_years` = 5 until PRV-04 sets it | Legal through PRV-04 |
| OQ-10 | Adopt the proposals other PRDs addressed to PRV-01: `consent.optin.referral_progress` (GRW-01 OQ-3); the purpose `typing_result` (DRV-07); giver and subject with the parental keys (LCY-05); channel `ussd` and method `keypress` (BOT-06 OQ-3); desk-recorded impact opt-ins (LCY-04 OQ-5) and nomination consents counting from recording (GMA-04 Q-10); the impact opt-in off by default unless legal finds a duty (LCY-04 OQ-1) | Adopt as sections 7.1 and 7.3 state | Lead product manager with each owner; legal for the methods |
| OQ-11 | Does showing one's confirmed blood group publicly need more than the purpose `public_group` and the DPR-08 toggle (GMA-03 Q-9)? | No: the written consent names the use and the toggle records the choice | Legal (`OD-09`) |
| OQ-12 | Should every printable consent key in PRA-01 carry a withdrawal print variant? | Yes | PRA-01 author |

Rows this PRD depends on ([00 §5.5] RF-5):

| Row | Behaviour that depends on it | Default assumed | Owner | How the PRD stays changeable |
|---|---|---|---|---|
| `OD-09` | Health-data consent only on paper at MVP and by OneID from V1; self-statements on the ordinary-data consent | "Tiered consent: ordinary data before the first visit, written or e-signed health-data consent at the desk or via OneID" | Legal / State Personalization Center | Key methods (PRA-01 metadata), `consent.health_online_min_identity_level`, `consent.self_statement_basis` |
| `OD-14` | Operators and processors per purpose (section 7.2, BR-31) | "Platform operates accounts, requests, pledges, recognition; centres operate medical records, deferrals, results; Telegram, SMS gateways, maps and OneID/MyID are processors" | Legal | Consent scopes of PRA-01 versions (BR-3, BR-31) |
| `OD-05` | What other centres see, with and without the health-data consent (purpose `cross_centre`, BR-17 (c)) | "Existence, class and end date only; reason stays with the issuing centre; until settled, 'deferred, contact issuing centre'" | Ministry / State Personalization Center | PRV-02 payload; a new `consent.health_data` version |
| `OD-13` | Where the desk block appears (BR-10 (f)) | "Record system for stations without a BECS and for hospital blood departments; engagement layer elsewhere" | RBTC with each centre | The centre's recorded stance (ONB-01) |
| [00 §6.2] PR-2, PR-5 | `centre_nurse` as a recorder; `compliance_officer` as the role for written withdrawals and configuration | As proposed | ACC-07, ONB-04, PRA-03 | Role keys only |
| [02 §17 OI-11] | Deletion cooling-off before the ordinary-data consent ends | `account.deletion_cooling_off_days` [02 §16.8] | ACC-06 with PRA-02 | Parameter |
| [02 §17 OI-09] | Merge reversal of entries | `account.merge_reversal_days` [02 §16.8] | USR-02 | Parameter |
| [03 U5], [03 U15] | Shared phones and family or gender contact preferences behind OL-3 and the desk explanation | Messages carry no consent content; step-up for an online health-data withdrawal; explanation by a staff member the person is comfortable with where available | Product | Section 8 and section 11 |
