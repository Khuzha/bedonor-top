# PRA-01 — Consent texts, terms and privacy notices management

| Field | Value |
|---|---|
| Feature ID | PRA-01 |
| Portal | Admin Portal |
| Area | Privacy and Compliance Administration (PRA) |
| Priority | MVP |
| Status | Draft |
| Depends on | LOC-03 |
| Related | PRV-01 (depends on this feature); PRA-03, ACC-01, ACC-07, BOT-01, REQ-01, PRV-05, SAF-01, CFG-05, CFG-06, CFG-07, LOC-01, LOC-02, ONB-02, DNR-02, CNT-02; V1: PRA-02, PRV-04, LOC-04 |

## 1. Summary

PRA-01 is the Admin Portal library in which the compliance officer ([00 role compliance_officer], confirmed by ACC-07 BR-5) keeps every legal text that Bedonor shows, sends, prints or asks members of the public to accept: the consent texts and opt-ins of PRV-01 [00 §2.12 Consent, Opt-in], the terms of use, the privacy notice, the community and request rules, the scam warning [00 §2.14 Scam warning] and the declarations that features ask for. Each text is a key with numbered versions in uz-Latn, uz-Cyrl, ru and en, approved by a second person, in force from an effective date [00 §2.15 Effective date], compared in a diff view and marked with the re-acceptance it requires. Surfaces render legal texts only from PRA-01, so none ships in code and every acceptance resolves to the exact words shown. Agreements and undertakings are PRA-03's documents in the same "Legal texts" workspace. Today qonber.uz registers donors with no consent text at all [03 §12]; DonorUA requires explicit consent to processing, and Friends2Support and Blood Link publish fixed "no agents, no money" warnings (matching-platforms research, sections 2.14 and 2.15).

## 2. Goals and non-goals

**Goals**

- 100% of end-user legal texts on web, mini app, bots, SMS, printouts and documents render from a PRA-01 key, checked at each release against the key registry.
- 100% of versions in force have a legal sign-off, approved texts in every required locale and a checker other than the maker; every acceptance resolves to key, version, locale and integrity code.
- At least 80% of affected active accounts re-accept within 30 days of a `reaccept` change; no region opening or locale enablement fails late for a missing text.

**Non-goals** (owner in brackets): agreements and undertakings, their versions, acceptance, standings and register (PRA-03); recording, withdrawing and enforcing consents and the per-person consent log (PRV-01); the official questionnaire with the testing consent Q-20 [01 §7.3] (CFG-02); where scam warnings appear and the anti-scam safeguards (SAF-01); the bot footer and official handles (CFG-05, CNT-02); articles (CNT-01); interface strings (LOC-01); data-subject requests and transfer notices (PRA-02, V1); the register of processing and the retention schedule (PRV-04, V1); the State Register filing, a launch-gate document owned by legal [00 §2.12 State Register filing].

## 3. Users and roles

| Role | Persona | In PRA-01 |
|---|---|---|
| `compliance_officer` | none | Creates keys, drafts versions (maker), approves another officer's version (checker), searches the register and exports evidence: the full rights of [00 §4.6 M56] |
| `super_admin` | none | Read (M56); receives "No second approver available" Tasks; second approver only if PRA-03 Q-3's note to M56 is adopted |
| `platform_admin` | [00 P9] | Read (M56); uses readiness when planning regions (CFG-06) and locales (LOC-01) |
| `centre_admin` | [00 P8] | Read (M56) of the printable versions its centre uses; receives print notices |
| Centre desk staff | [00 P6, P7] | No M56 access; print the current consent form through DNR-02 |
| Account holders and guests | [00 P1, P2, P3, P4] | Read public texts and accept through owner features; account holders receive change notices |

## 4. User stories

1. As a compliance officer, I want to draft a version in every locale with a change note and a diff against the version in force, so that the checker and the public see exactly what changed.
2. As the checker, I want diff, topic map, scope, sign-off and impact on one screen, so that I approve only what I have checked.
3. As a donor [00 P2], I want notice of a terms change and one screen on what changed, in my language, so that my next booking holds no surprise.
4. As a centre administrator [00 P8], I want to know when to print a new consent form, so that my desk never uses a superseded one.
5. As a compliance officer, I want to prove which words a person accepted, in which language and channel, so that I can answer the person or the regulator.
6. As a platform administrator [00 P9], I want every legal text confirmed in every locale before a region opens, so that launch is not blocked late.

## 5. How it works

### 5.1 Entry points

Admin Portal "Compliance > Legal texts", section "End-user texts" (tabs "Texts", "Changes", "Register", "Readiness"), beside PRA-03's section "Agreements and undertakings" in one workspace as PRA-03 Q-8 proposes; Blood Center Portal "Help > Legal texts" for `centre_admin`; the public "Legal documents" page, linked from CNT-02's `trust_and_legal` widget and every collection point; deep links in the messages of section 9.

### 5.2 Main flow

1. The maker opens "New version" on a key; the draft copies the version in force and holds the key (BR-6).
2. Per locale the maker edits the full text, summary and change note ("Derive Cyrillic" fills uz-Cyrl through LOC-02 for review), then the topic map, consent scope, effect, date and urgent flag; every save runs the checks of BR-15.
3. The maker reads the diff and the effect floor (BR-9), attaches the legal sign-off and submits: `config_change: draft → pending_approval`.
4. The checker (BR-7) approves that exact version with step-up, or rejects it with a `config_change_decision` code (CFG-07) and a comment. Approval leads to `scheduled`, or to `active` for an editorial version taking effect at approval (BR-10), and freezes the texts with their integrity codes.
5. For `notify` and `reaccept` versions, approval sends the notices (BR-20), publishes "Upcoming changes" (BR-18) and opens early acceptance (BR-21); printable keys print "Use from DD.MM.YYYY" (BR-17).
6. At 00:00 Asia/Tashkent on the date the version activates (BR-12) and its predecessor becomes `superseded`; for `reaccept`, PRV-01 starts gating (BR-19).

### 5.3 Alternative flows

- **New key:** created with its metadata (BR-2) and given a version in force before any feature uses it.
- **Editorial correction:** effect `none`, in force at approval or on a later date, no notices.
- **Rejected or cancelled version:** "Copy to a new draft"; there is no return transition.
- **Defect in a version in force:** no rollback; a new version with at least the BR-9 floor, urgent if needed (BR-10). The register lists who accepted the defective version, and from V1 a PRA-05 incident follows when processing lacked a valid basis.
- **Bundle, cancellation, retirement, launch seed:** BR-11, BR-13, BR-5.

### 5.4 States and transitions

`02-lifecycles` has no version machine. PRA-01 uses `config_change`, proposed by CFG-03 and used by CFG-05, CFG-07, LOC-01 and PRA-03, with the meanings PRA-03 gives them (open question 1). One change is one version of one key; transitions are audited ([02 R-2]) and checked at commit ([02 R-4]).

| State | Meaning | Allowed transitions | Who or what triggers | Side effects |
|---|---|---|---|---|
| `draft` | Being written; one open change per key (BR-6) | → `pending_approval` when BR-4, BR-6 and BR-8 pass; discarded by the maker or after `legal_document.draft_expiry_days` without an edit | Maker, `system` | Notify maker on discard [personal, T] |
| `pending_approval` | Read-only, awaiting a checker | → `scheduled`; → `active` (editorial, at approval); → `rejected` with a code; → `withdrawn` by the maker | Checker, maker | Task; reminder after `legal_document.approval_reminder_working_days` [personal, T] |
| `scheduled` | Approved and frozen; printable; advance acceptance open | → `active` at 00:00 of the effective date; → `cancelled` until 23:59 of the day before (BR-13) | `system`; a `compliance_officer` with a checker | Notices (BR-20); "Upcoming changes" (BR-18) |
| `active` | In force; one per key | → `superseded` | `system` | Surfaces switch; gating for `reaccept` (BR-19) |
| `superseded` | Kept for evidence and copies | None | `system` | None |
| `rejected`, `withdrawn`, `cancelled` | Ended without effect | None; "Copy to a new draft" | As above | Maker told [personal, T]; on cancellation early acceptances become void (BR-21) |

PRA-01 adds the flag `activation_blocked` (BR-12); effect and urgency are attributes of a version. Keys have no machine: a key is "in use" or "retired" (BR-13).

### 5.5 Screens and key UI elements

- **S1 Texts:** keys with family, version in force and its date, scheduled version, open draft, locale status, review due and readiness; "New text key", "New version"; the empty state offers the seed import (BR-5).
- **S2 Key page:** metadata, version timeline with makers, checkers and sign-offs, acceptance summary; "Confirm current", "Retire".
- **S3 Editor:** language tabs (uz-Latn; uz-Cyrl with "Derive Cyrillic"; ru; en; kaa from V1) with translation status; topic map; consent scope; effect with its floor; date; sign-off; previews per surface (web, mini app, bot, SMS, print) marked "Preview — not in force"; "Submit for approval" disabled with its reasons (for example "Topic CT-7 not mapped", "Earliest effective date 24.11.2026"); "Saved at HH:MM", "Not saved, retry" or "Changed by another user at HH:MM; reload".
- **S4 Diff:** two versions in one locale (word level, moved paragraphs marked), two locales of one version side by side, consent scope old against new; "Export PDF".
- **S5 Approval:** diff, topic map, scope, sign-off and impact (accounts by acceptance status and channel; centres printing the key); "Approve" (step-up) and "Reject"; the maker and editors see "Waiting for a second approver".
- **S6 Register** (BR-23); **S7 Readiness** (BR-25); **S8 Blood Center Portal "Legal texts":** printable versions in force and scheduled, with the banner "New form from DD.MM.YYYY"; **S9 Public "Legal documents"** (BR-18).
- **On every surface:** "Text temporarily unavailable" when no version can be rendered (BR-1).

## 6. Business rules

**Catalogue**

- **BR-1 Single source, fail closed.** Every end-user legal text renders from the version in force of its PRA-01 key; no surface hard-codes, copies or paraphrases one, or falls back to built-in wording. If no version can be rendered in the needed locale, the gated action is unavailable ("Text temporarily unavailable") and the compliance officers get a Task. As for account restrictions, donating at a centre is never gated ([02 §15.1] CS-6). PRA-03's documents render from PRA-03.
- **BR-2 Keys.** A key has a dotted identifier unique for all time and never renamed or reused; titles per locale; a family; audience surfaces (LOC-01 BR-1); the owner features and the actions they gate; allowed acceptance methods; incorporated keys; a printable flag with signature fields; a review interval. Creating a key or changing its metadata is a `config_change` of kind `metadata` approved under BR-7.
- **BR-3 Families.**

| Family | Mode | Recorded by | Effects allowed (BR-9) |
|---|---|---|---|
| Consent and opt-in | Given and withdrawn in the same form (Personal Data Law ZRU-547 (2019) Art. 21); health data in writing or as an electronic document (ZRU-547 Art. 25) | PRV-01 | `none`, `notify`, `reaccept` |
| Terms of use; community and request rules | Accepted | PRV-01 | `none`, `notify`, `reaccept` |
| Privacy notice | Shown; the version shown is logged where its owner logs it (ACC-01 BR-16) | Owner feature through PRV-01 | `none`, `notify` |
| Scam warning | Shown, in a short and a full variant | None | `none` |
| Declaration | Made per action, stored with the object | Owner feature through PRV-01 | `none` |

- **BR-4 Mandatory topics.** A version is submitted only when every mandatory topic of its family is mapped to a clause of the uz-Latn text, and the checker confirms the map; dropping a topic needs a note giving the legal reason. The list is Bedonor's reading of ZRU-547 Arts. 21, 25, 27-1 and 31 (unverified; owner legal).

| Family | Mandatory topics |
|---|---|
| Consent and opt-in | CT-1 the operator or operators (`OD-14`) and contacts; CT-2 purposes from PRV-01's list; CT-3 data categories; CT-4 third parties receiving the data, and processor categories; CT-5 storage or transfer outside Uzbekistan (ZRU-547 Art. 27-1 [03 §1]); CT-6 retention; CT-7 withdrawal in the same form and what it changes; CT-8 rights of access, correction and deletion (ZRU-547 Art. 31); `consent.health_data` adds CT-9 recognition among the purposes (GMA-01, GAM-02) and CT-10 cross-centre visibility under `OD-05` |
| Privacy notice | PN-1 operator and contacts; PN-2 each data flow with purpose, legal basis and operator ([00 §5.4] LC-8); PN-3 who sees what (ACC-07, PRV-02); PN-4 processors and storage locations; PN-5 retention; PN-6 rights and how to use them (ACC-06, USR-06); PN-7 medical secrecy (Health Law 265-I Art. 45); PN-8 the State Register entry once filed; PN-9 complaints and the regulator, the State Personalization Center [03 §1]; PN-10 staff accounts and the audit of their actions (PRV-03) |
| Terms of use | TU-1 operator and service; TU-2 adults only (ACC-01); TU-3 no money between users (SAF-01); TU-4 no guarantee of donors, and hospitals treat patients whether or not donors come; TU-5 medical decisions stay with centre physicians ([02 R-11]); TU-6 the incorporated community rules; TU-7 sanctions and appeals against decisions (SAF-04); TU-8 changes, notice and re-acceptance; TU-9 closing the account (ACC-06); TU-10 governing law and the prevailing language |
| Community and request rules | CR-1 truthful requests, declarations and profiles (PRV-05); CR-2 no money, paid donors or "transport money" (SAF-01); CR-3 no one else's contact or health details in public text (SAF-05, PRV-02); CR-4 respectful conduct; CR-5 pledges, cancellations and no-shows (RSP-03, SAF-04); CR-6 reporting and blocking (SAF-02) |
| Scam warning | SW-1 Bedonor never asks for money or card details; SW-2 one-time codes are never shared; SW-3 official handles only; the short variant carries SW-1 and SW-2 (BOT-01 BR-2) |
| Declaration | DC-1 what is declared; DC-2 the consequences of a false statement (PRV-05) |

- **BR-5 Launch seed.** Version 1 of every MVP key of section 7 is loaded from legal's reviewed files and approved here with its sign-off; CFG-06 opens no region until they are `active`. Keys of later features are approved before their release.

**Versions and approval**

- **BR-6 Version content.** As in PRA-03 BR-4: per locale the full text, a summary labelled "Summary for convenience; the full text applies" (every family but scam warnings), a change note from version 2, and the short or SMS variant where needed; plus effect, date, bundle, urgent flag, topic map, consent scope (consents) and the legal sign-off. At approval every locale text freezes with PRA-03's integrity code; approved versions are never edited and nothing is deleted. A key holds at most one version in `draft`, `pending_approval` or `scheduled`, and a scheduled date is never edited.
- **BR-7 Maker and checker.** Only a `compliance_officer` makes or edits versions and keys. The checker is another `compliance_officer`, or a `super_admin` if PRA-03 Q-3 is adopted, who neither made nor edited that version and approves it with step-up ([00 §4.7 SG-3, SG-4]; ACC-07 BR-21). With no eligible checker the version waits with "No second approver available" and a Task goes to the `super_admin`s; the second person is never waived.
- **BR-8 Languages.** Required: uz-Latn, uz-Cyrl and ru; en and kaa become required for keys on donor surfaces when LOC-04 enables them there (V1) and are optional before. Each required text is `approved` in LOC-03, and `missing`, `unreviewed` or `stale` blocks submission (LOC-01); uz-Cyrl may start from the LOC-02 transliteration and is reviewed like a translation. Legal texts never fall back within a page (LOC-01 BR-2) and never change with the display orthography (LOC-01 BR-18). Every text other than uz-Latn states that the uz-Latn text prevails (PRA-03 Q-2, ONB-01 Q-7). Readers may switch locale on the text; the locale accepted is recorded.
- **BR-9 Effect floor.** The system computes the lowest effect the maker may choose. In a consent's scope, a new purpose, data category, operator, receiving third party or transfer abroad, or a longer retention, is `reaccept`. Any other change of meaning is at least `notify`. `none` is only for spelling, formatting or translation fixes that change no meaning, which the checker confirms.
- **BR-10 Effective dates.** Versions take effect at 00:00 Asia/Tashkent ([02 R-5]), never before the approval day and never retroactively. `notify` and `reaccept` versions take effect no earlier than `legal_text.notice_days` after the approval day; a late approval is refused with "Earliest DD.MM.YYYY". `none` versions take effect at approval or on a later date. An urgent version, required by a new act, a regulator's instruction or a security problem, carries a justification of 20 to 1,000 characters citing the act and article or the instruction ([00 §5.4] LC-1) and takes effect at the first 00:00 after approval.
- **BR-11 Bundles.** Versions of several keys may form a bundle with one date; they are approved, activated, blocked and cancelled together, and each person receives one notice for the bundle.
- **BR-12 Activation.** At the effective moment the system checks that the version covers every locale then enabled on its surfaces and that its incorporated keys are in force, then activates it and supersedes the predecessor. On failure it stays `scheduled` with `activation_blocked`, the predecessor stays in force, and officers are alerted daily until "Activate now" (step-up) or cancellation. After an outage it activates on recovery, before any acceptance, and is never back-dated.
- **BR-13 Cancellation and retirement.** A scheduled version can be cancelled with a checker under BR-7 until 23:59 of the day before its date, with a `config_change_decision` code; early acceptances become void and everyone notified gets a cancellation notice. A key is retired by a version of kind `retirement`, submitted only after its owner features confirm they no longer use it; from its date the key renders only in the history and the register, acceptances stay as evidence, and for a consent PRV-01 ends the processing that rested on it.

**Rendering and acceptance**

- **BR-14 Version at commit.** An acceptance commits only if the version shown is still in force or its successor's effect is `none`; otherwise it is refused with "This text was updated. Please read the new version." and the new version is shown ([02 R-4]).
- **BR-15 Exact words.** Texts render exactly as approved, with no variables and no automatic transliteration. Formatting is limited to two heading levels, paragraphs, lists, bold, simple tables and links. Links go only to Bedonor pages and CNT-01's allowlisted domains, and contacts only come from `loc.contact_allowlist` (LOC-01) or the CFG-05 handles; anything else, images and raw markup block submission, while letters of the other script in a locale warn.
- **BR-16 Channels and methods.** Web, mini app and email show the summary above the full text; the donor bot shows the summary with "Read in full", opening the mini app (BOT-04) or the web page; SMS carries only the SMS variant, in GSM-7 Latin within two segments with a link and no health term (LOC-01 BR-11, [00 §5.1] MS-4), or in Cyrillic for people whose `sms_alphabet` is `cyrillic`; the short scam warning fits the bot footer (CFG-05 BR-19). A method the key does not allow is refused: until `OD-09` is decided otherwise, `consent.health_data` is signed on the printed form at the first visit (DNR-02) or, from V1, with the OneID electronic signature (ACC-04), never by a tap or a one-time code.
- **BR-17 Print.** Printable keys print their signature fields and, on every page, "KEY vN · LOCALE · from DD.MM.YYYY · page X of Y", in the donor's language (LOC-01 BR-12). Scheduled versions print with "Use from DD.MM.YYYY"; superseded versions cannot be printed.
- **BR-18 Copies and public history.** Every version yields a PDF copy per locale with its integrity code, which PRV-01 offers to the people who accepted it. Public keys (terms, privacy notice, rules, consent texts, scam warning) appear on S9 with the version in force and its date, previous versions with their periods and, from approval, scheduled versions with their change notes.
- **BR-19 Re-acceptance.** When a `reaccept` version activates, people whose acceptance in force is of an earlier version, and who did not accept in advance, are marked "re-acceptance pending", and PRV-01 asks for the new version before the key's gated actions. Transactional messages, open appointments, intents, pledges and requests continue, and donation is never barred. A consent keeps covering its earlier scope; the widened scope applies after re-consent. Declining new terms leaves the own-account rights of [00 §4.1] rule 9, deletion included (ACC-06). Texts accepted per object (`consent.guest_request`, `consent.patient`, `consent.publication`, `consent.contact_publication`, `consent.record_claim`, `rules.requests`, `declaration.requester`) are never re-asked for existing objects; new objects and resubmissions (REQ-01 BR-33) take the version in force.
- **BR-20 Notices.** Approval of a `notify` or `reaccept` version sends each concerned person one notice per effective date with the keys, change notes and "Review now" [personal, T]: by linked bot chat, else an in-app banner at the next sign-in, plus email where held; never SMS. Concerned persons are accounts in `account.active` or `account.locked` holding an acceptance in force of the key, or every such account for the terms and the privacy notice; others see the change at their next sign-in, guests get nothing, and [02 §15] cascades suppress notices ([00 §5.1] MS-6). The `centre_admin` of each centre printing the key is told at approval. After a `notify` version activates, the next sign-in shows "Updated on DD.MM.YYYY" once, logged as shown.
- **BR-21 Early acceptance.** Between approval and the date the new version can be accepted; the acceptance applies from the date, prevents the pending mark and becomes void if the version is cancelled.

**Register, reviews and readiness**

- **BR-22 Evidence fields.** Every acceptance, consent, decline and notice display that PRV-01 records for a PRA-01 key carries key, version, locale, integrity code, variant shown (full, summary, print, SMS), channel (web, mini app, donor bot, desk paper, SMS code, OneID), method (tap, one-time code, signature with form reference, electronic signature), subject (the account, or the verified phone or object where the owner allows people without an account), early or not, and time in Asia/Tashkent. Desk staff transcribe a signed form and never consent for a person ([00 §4.7 SG-9]).
- **BR-23 Register.** S6 counts, per key and version, acceptances, early acceptances, pending marks, declines, withdrawals and notices shown, by channel and locale, refreshed hourly. Only a compliance officer finds a person, after choosing a purpose; "Export evidence" gives that person's records with the exact texts as a watermarked PDF and a CSV. There is no bulk export of persons ([00 §4.7 SG-8]).
- **BR-24 Reviews.** Each key is reviewed every `legal_text.review_interval_days` ("Confirm current" records reviewer and date without a version). Review Tasks naming the affected keys also open when `OD-05`, `OD-09` or `OD-14` is decided; when the ACC-07 matrix, the SAF-04 ladder or PRV-01's purposes change; when a processor is added (OPS-03, V1) or retention changes (PRV-04, V1); and when a locale (LOC-04) or region (CFG-06) is planned.
- **BR-25 Readiness.** A surface and locale are ready when every key registered for the surface has a version in force in that locale; a region is ready when every key of the features enabled there is. LOC-01 does not enable a locale on a donor surface, and CFG-06 does not open a region, while readiness fails.
- **BR-26 Audit.** Every key and metadata change, edit, transition, sign-off view, export and person look-up is audited with before and after values, actor, role and reason ([02 R-2], PRV-03).

**Configurable parameters** (proposed for [02 §16] with `config_change`, [00 §5.5] RF-2)

| Name | Default | Who can change |
|---|---|---|
| `legal_text.notice_days` | 14 | `compliance_officer` with a checker (BR-7), audited |
| `legal_text.review_interval_days` | 365 | Same |
| `legal_document.draft_expiry_days`, `legal_document.approval_reminder_working_days` | As PRA-03 sets them for the whole workspace | Read here; owner PRA-03 |

## 7. Data

| Field | Type | Required | Validation / allowed values | Notes |
|---|---|---|---|---|
| Key identifier; titles | Text; text per locale | Yes | 3-60 characters of `a-z`, digits, `.` and `_`, unique for all time; titles up to 120 | Not personal |
| Key metadata | Enumerations and references | Yes | BR-2; methods: tap, one-time code, paper signature, electronic signature; signature fields: name, date, signature, document number | |
| Version number; kind | Integer; enumeration | Yes | From 1 per key; `text`, `metadata`, `retirement` | |
| Full text; summary; change note | Text per locale | BR-6 | Up to 40,000; 800 with at most eight bullets; 1,500 characters | The summary is what the bot shows |
| Short and SMS variants | Text per locale | Scam warning; keys sent by SMS | Up to 160; GSM-7 within 306 | BR-16 |
| Translation status; integrity code | Per locale | Yes | `approved` (BR-8); code set at approval | |
| Topic map | Topic code to clause | Yes | Every mandatory topic of BR-4, or a note | |
| Consent scope | Structured | Consents | PRV-01 purposes; data categories (ordinary, health); operators, receiving third parties and processor categories (`OD-14`); countries outside Uzbekistan; retention reference; withdrawal route | Compared by BR-9 |
| Effect; date; bundle; urgent, justification | Enumeration; date; reference; boolean and text | Yes; justification if urgent | `none`, `notify`, `reaccept`; BR-10 | |
| Legal sign-off | Name, position, date, PDF | Yes | PDF up to 10 MB | Personal data of the reviewer |
| Maker, editors, checker, decision code, comment, times | Accounts; CFG-07 code; text; date-times | Yes; comment on rejection | Comment 10-1,000 characters | Staff personal data |

Acceptance records belong to PRV-01 and carry the fields of BR-22.

**Seed keys at MVP** (version 1 from legal's files, BR-5)

| Key | Family | Shown and gated by | Notes |
|---|---|---|---|
| `consent.ordinary_data` | Consent, first tier | ACC-01, BOT-01, PRV-01 | [00 §2.12 Ordinary-data consent] |
| `consent.guest_request` | Consent | REQ-01 BR-29 | A guest's data for one request |
| `consent.health_data` | Consent, second tier | DNR-02, PRV-01 | Printable; methods by BR-16 |
| `consent.optin.public_profile` | Opt-in | DPR-08, GAM-05 | Leaderboard and public-profile visibility |
| `consent.optin.call_up` | Opt-in | PRV-01, NTF-02 | Read by OUT-02 registry searches |
| `consent.patient` | Consent by one-time code | PRV-05, REQ-01 | The patient's own consent, scopes request and publication |
| `consent.publication` | Consent | PRV-05, REQ-01 | Patient or legal representative; never a minor's photo [00 §2.12 Publication consent] |
| `consent.contact_publication` | Consent by one-time code | ONB-02 BR-9 | SMS variant (ONB-02 Q-9) |
| `consent.record_claim` | Consent | DNR-07 | Claiming imported records [02 §7.2] |
| `declaration.requester` | Declaration | PRV-05, REQ-01 BR-18 | The attestation |
| `terms.user` | Terms of use | ACC-01, BOT-01 | Incorporates `rules.community` |
| `rules.community` | Rules | RSP-03, SAF-02; PUB-09 (V2) | Public |
| `rules.requests` | Rules | REQ-01 | Accepted with each request |
| `notice.privacy` | Privacy notice | Every collection point; S9 | Summary at collection points (ACC-01, BOT-01 BR-10) |
| `warning.scam` | Scam warning | SAF-01, CFG-05, REQ-01, REQ-04 | Short in the bot footer; full on SAF-01's rules page |

Later keys, created with their features: impact, partner-offer, rare-donor-call and research opt-ins (LCY-04, GRW-06, DEF-08, PRV-01; V1); typing consent (DRV-07); volunteer rules, pool opt-in and photo declaration (DRV-08); nomination consent (GMA-04); proxy consent (DPR-09); parental consent (LCY-05, V2).

Reference data: PRV-01 purposes; LOC-01 surfaces and locales; `OD-14` operator and processor categories; CFG-07 `config_change_decision` codes; CNT-01's domain allowlist; `loc.contact_allowlist`; CFG-05 handles. Until PRV-04 (V1), consent texts state retention from the schedule legal supplies with the seed files; until CFG-04 (V1), translations arrive as reviewed files.

## 8. Edge cases and error handling

| # | Scenario | Expected behaviour |
|---|---|---|
| E-1 | Two officers save the same draft | The later save is refused with "Changed by another user at HH:MM; reload" ([02 R-4]) |
| E-2 | One compliance officer and no eligible `super_admin` | Nothing can be approved (BR-7); readiness shows the waiting version; the `super_admin`s get a Task |
| E-3 | A person opens `consent.ordinary_data` at 23:58 and taps "Agree" at 00:01, after a `reaccept` version activated | Refused and the new version shown (BR-14); with an editorial successor the version shown is recorded |
| E-4 | LOC-04 enables kaa on donor surfaces after a version was approved without kaa | At 00:00 the version stays `scheduled` with `activation_blocked`; the old version stays in force (BR-12) |
| E-5 | Bedonor is down at 00:00 | Activation on recovery, before any acceptance; nothing back-dated |
| E-6 | A centre keeps using printed forms of a superseded `consent.health_data` | Back-entry records the version in the footer as what was signed; if the successor is `reaccept`, PRV-01 marks the donor for re-consent at the next visit or online, and the `centre_admin` gets a Task with the count |
| E-7 | A bot user cannot open the mini app | "Read in full" opens the web page; acceptance needs the summary and the link to have been shown |
| E-8 | A person switches locale between reading and accepting | The accepted locale is recorded; all locales belong to one version |
| E-9 | A person withdrew a consent before a new version | No notice or prompt; consenting again shows the version in force |
| E-10 | Account in `account.suspended`, `account.banned` or `account.pending_deletion` | No notice; the change shows on the restricted screens; `account.deleted`, `account.deceased`, `account.merged` and `account.archived` get nothing (MS-6) |
| E-11 | Duplicate accounts are merged (USR-02) | The surviving account keeps the latest acceptance per key; the register recounts; no new notice |
| E-12 | A scheduled version is cancelled after notices went out | Cancellation notice to those notified; early acceptances shown as void |
| E-13 | Pasted text carries hidden formatting, a script or an outside link | Formatting stripped; scripts, outside links and unlisted contacts block submission (BR-15) |
| E-14 | A compromised officer account submits a harmful text | A second approver with step-up is still needed; every activation is announced to all officers and the `super_admin`s |
| E-15 | A past or retroactive date is requested | Refused (BR-10) |
| E-16 | An owner feature asks for a key without a version in force | The action is unavailable with a Task (BR-1); readiness fails where the feature is enabled (BR-25) |
| E-17 | The revised Latin alphabet takes effect (LOC-01 BR-18) | Texts stay unchanged; a review Task asks for `none` versions in the new spelling; both spellings stay valid [03 U9] |
| E-18 | A large re-acceptance wave | One notice per person; the prompt appears only at a gated action; the register shows progress |
| E-19 | Early acceptance, then the consent is withdrawn before the date | The withdrawal stands (PRV-01); nothing is marked on the date |
| E-20 | A rejected request is resubmitted after `rules.requests` changed | The version in force is accepted again with the resubmission (BR-19) |
| E-21 | A user abroad reads "from 01.12.2026" | Effective times are 00:00 Asia/Tashkent for everyone ([00 §5.6 WR-7]) |

## 9. Notifications and integrations

| Message | Trigger | Recipient | Class | T or B | Channels | Notes |
|---|---|---|---|---|---|---|
| Approval requested, reminder | `draft → pending_approval`; after `legal_document.approval_reminder_working_days` | Eligible checkers (BR-7) | `personal` | T | Admin Portal Task, Telegram, email | |
| Decision | Approved, rejected or cancelled | Maker, editors | `personal` | T | Same | Code and comment |
| No second approver | Submission without an eligible checker | `super_admin`s | `personal` | T | Admin Portal Task, email | ACC-07 BR-21 |
| Upcoming change | Approval of a `notify` or `reaccept` version or bundle | Persons of BR-20 | `personal` | T | Linked bot chat, else in-app banner; email where held; never SMS | One per person per date; quiet hours apply (CFG-05) |
| Change cancelled | `scheduled → cancelled` after notices | Everyone notified | `personal` | T | As notified | |
| New form | Approval of a printable version | `centre_admin` of centres printing it | `personal` | T | Blood Center Portal notice, staff bot (ONB-06), email | "Print from DD.MM.YYYY" |
| Activation done or blocked; review due | BR-12, BR-24 | Compliance officers; `super_admin`s for activations; `platform_admin` when readiness fails | `personal` | T | Admin Portal Task, email | Blocked: daily |

No message carries health information or counts against the contact budget (SHD-08); `personal` is the stricter class ([00 §5.1] MS-1). **Calls:** LOC-03, LOC-01, LOC-02, PRV-01, NTF-01, NTF-03, CFG-05 (GSM-7 check, quiet hours), CFG-07, CNT-01, ACC-05 (step-up), USR-03, PRV-03, BOT-04; shares the workspace and the integrity code with PRA-03. **Called by:** every surface rendering an end-user legal text, at MVP ACC-01, BOT-01, PRV-01, PRV-05, REQ-01, REQ-04, RSP-03, SAF-01, SAF-02, CFG-05, CNT-02, ONB-02, DNR-02, DNR-07, DPR-08, GAM-05, NTF-02, with LOC-01 and CFG-06 for readiness; from V1 ACC-04, PRA-02, PRV-04, DRV-07, DRV-08, GMA-04, LCY-04, GRW-06, DEF-08, DPR-09; PUB-09 (V2).

## 10. Permissions and privacy

- **Capability** [00 §4.6 M56]: `compliance_officer` full; `super_admin` and `platform_admin` read texts, versions, drafts, sign-offs and register counts, never person look-ups; `centre_admin` reads the printable versions its centre uses; other roles none. Public keys are public (BR-18).
- **Safeguards:** four eyes (SG-3, ACC-07 BR-21); step-up to approve, cancel and "Activate now" (SG-4); the officer's own undertaking (SG-5, PRA-03); scope checked at commit (SG-6); no bulk export of persons (SG-8); no consent on another's behalf (SG-9); `compliance_officer` is incompatible with `platform_admin` and `super_admin` (ACC-07 BR-26).

| Data | Kind | Legal basis under ZRU-547 | Operator (`OD-14` default) |
|---|---|---|---|
| Keys, versions, diffs, readiness | Not personal | None needed | Platform |
| Makers, checkers, editors, audit entries | Staff personal data | Contract: the staff undertaking (PRA-03) | Platform |
| Legal sign-offs naming reviewers | Personal data | Contract with the reviewer or their firm (legal confirms) | Platform |
| Acceptance records read by the register | Ordinary personal data | The duty to prove consent (ZRU-547 Art. 21) and the contract accepted in the terms; article mapping to be confirmed in the PRV-04 register (unverified) | Platform; the centre for the signed paper form it keeps |
| Notice routes; one person's evidence export | Ordinary personal data | Contract (service messages); legal duty and defence of claims, and from V1 data-subject requests (PRA-02) | Platform |

PRA-01 holds no health data: the health-data consent text describes processing and states nothing about anyone (Health Law 265-I Art. 45). Versions and sign-offs are never deleted, because signed forms and acceptances refer to them as long as those records last (donor account cards under Ministry of Health Regulation 2556 (registered 15.01.2014, amended 2016 and 2022) Art. 17 [03 §1]). Acceptance records follow PRV-04 (V1) and ACC-06; until then they are kept for the account's life and pseudonymised after deletion [00 §2.12 Pseudonymisation]. Evidence exports are generated on demand and not stored. Audit events: BR-26.

## 11. Localization and regional notes

- Working terms (unverified, [00 §6.1 UV-1]): terms of use (foydalanish shartlari / пользовательское соглашение), privacy notice (maxfiylik bildirishnomasi / уведомление о конфиденциальности), community rules (hamjamiyat qoidalari / правила сообщества); final wording through LOC-03 and the CFG-04 legal glossary (V1); Russian uses the terms of [00 §2.12] (персональные данные, согласие, оператор).
- uz-Latn is the source and the prevailing text; uz-Cyrl is derived by LOC-02 and reviewed for the pitfalls of [03 §8]; ru comes from a legal translator; kaa and donor en come with LOC-04 (V1), and kaa texts must exist before kaa opens in UZ-QR. Letters use U+02BB and U+02BC, SMS variants plain apostrophes (LOC-01 BR-11); dates are DD.MM.YYYY with the long forms of [03 §9] [03 U11].
- Plain summaries serve low-literacy readers; desk staff read the printed form aloud on request.

## 12. Analytics and success metrics

- **Events:** `config_change` transitions per key; failed checks by rule; notices per channel; prompts shown, accepted and declined; early acceptances; BR-14 refusals; BR-1 "text unavailable" events; exports and person look-ups; readiness failures.
- **KPIs:** the goals of section 2; median approval within 3 working days of submission; 100% of keys reviewed within their interval; zero BR-1 events in production per month; zero online acceptances of a superseded version after its successor's date; fewer than 5% of people reaching the ACC-01 consent step abandon it.

## 13. Acceptance criteria

```
AC-1 (BR-1, E-16) Given consent.optin.call_up without a uz-Cyrl version in force, when a uz-Cyrl donor opens the opt-in, then "Text temporarily unavailable" shows, nothing is recorded, officers get a Task, and a walk-in donation at the desk is unaffected.
AC-2 (BR-2, BR-13) Given the retired key consent.optin.research, when an officer creates a key with that identifier, then it is refused; a retirement without the owner features' confirmation cannot be submitted.
AC-3 (BR-4) Given a consent.health_data draft with CT-10 unmapped and no note, when submitted, then it is refused with "Topic CT-10 not mapped"; the checker sees the map on S5.
AC-4 (BR-6) Given terms.user with a scheduled version, when an officer starts a new draft, then it is refused; the scheduled date cannot be edited, only cancelled and copied.
AC-5 (BR-7, E-2) Given a version made by A and edited by B, when A or B approves, or C approves without step-up, then approval is refused; with no eligible checker, "No second approver available" shows and the super_admins get a Task.
AC-6 (BR-8) Given a notify version of notice.privacy whose uz-Cyrl text is unreviewed, when submitted, then it is blocked naming the locale; an approved ru text states that the uz-Latn text prevails.
AC-7 (BR-9) Given a consent.optin.call_up version adding the purpose analytics, when the maker sets notify, then it is refused with the floor reaccept; a spelling fix may be none once the checker confirms.
AC-8 (BR-10) Given approval on 10.11.2026 of a reaccept terms.user version dated 20.11.2026 with legal_text.notice_days 14, when approved, then it is refused with "Earliest 24.11.2026"; marked urgent with a cited instruction, it takes effect at 00:00 on 11.11.2026.
AC-9 (BR-11) Given a bundle of terms.user, notice.privacy and consent.ordinary_data dated 01.12.2026, when notice.privacy is blocked at 00:00, then none activates, and each person concerned received one notice for all three.
AC-10 (BR-12, E-4, E-5) Given a scheduled version without kaa after kaa was enabled on donor surfaces, when 00:00 passes, then it stays scheduled with activation_blocked, the old version renders and alerts repeat daily; after an outage, activation happens on recovery, before any acceptance, stamped with the real time.
AC-11 (BR-13, E-12) Given a scheduled version with notices sent and 120 early acceptances, when it is cancelled with a code and a checker on the day before its date, then the acceptances become void and notified people get a cancellation notice; on its date it can no longer be cancelled.
AC-12 (BR-14, E-3) Given a donor reading consent.ordinary_data v2 at 23:58 on 30.11.2026, when they tap "Agree" at 00:01 after v3 (reaccept) activated, then the acceptance is refused and v3 is shown; with an editorial v3, v2 is recorded.
AC-13 (BR-15, E-13) Given a draft with a phone number outside loc.contact_allowlist, a link outside the allowlist or an image, when submitted, then it is blocked; uz-Latn text with Cyrillic letters only warns.
AC-14 (BR-16) Given a donor in the bot, when consent.health_data is due, then no accept button appears and the bot points to the desk form (MVP) or OneID (V1); consent.ordinary_data shows the summary with "Read in full"; an SMS variant containing "oʻ" fails the GSM-7 check.
AC-15 (BR-17, E-6) Given consent.health_data v4 (reaccept) scheduled for 01.12.2026, when a centre prints on 25.11.2026, then the form shows "Use from 01.12.2026" and "consent.health_data v4 · uz-Latn · from 01.12.2026 · page 1 of 2"; v3 cannot be printed from 01.12.2026; a v3 form signed on 03.12.2026 is back-entered as v3 and the donor is marked for re-consent.
AC-16 (BR-18) Given terms.user v2 in force and v3 scheduled, when a guest opens "Legal documents", then v2 with its date, v3's change note under "Upcoming changes" and v1 with its period appear; a person who accepted v2 can download its PDF copy with the integrity code.
AC-17 (BR-19) Given a donor who accepted terms.user v2 with an open appointment and pledge, when v3 (reaccept) activates, then a new booking first shows v3 while the appointment, its reminders and the pledge continue; declining leaves own-account rights and deletion.
AC-18 (BR-19, E-20) Given rules.requests v1 accepted on a live request, when v2 activates, then the live request is not re-asked and its resubmission after a rejection takes v2.
AC-19 (BR-20, E-10) Given a notify version of notice.privacy, when approved, then active accounts with a linked chat get one bot notice, others an in-app banner and no SMS, suspended and deleted accounts nothing; after the date the next sign-in shows "Updated on DD.MM.YYYY" once, logged as shown.
AC-20 (BR-21, E-19) Given a donor who accepted a scheduled version in advance, when it activates, then they are not marked pending; if they withdrew the consent before the date, nothing is marked.
AC-21 (BR-22, BR-23) Given a person's records, when an officer chooses a purpose and exports evidence, then the PDF lists key, version, locale, integrity code, variant, channel, method and time with the exact texts, watermarked and audited; a platform_admin cannot find persons.
AC-22 (BR-24) Given OD-14 decided differently, when the decision is recorded, then a review Task lists notice.privacy, consent.ordinary_data and consent.health_data; a key unreviewed for legal_text.review_interval_days shows as overdue.
AC-23 (BR-5, BR-25) Given UZ-SA planned without an approved uz-Cyrl rules.community, when CFG-06 tries to open the region, then it is refused naming key and locale; at go-live every seed key has version 1 in force with its sign-off.
AC-24 (BR-26) Given any edit, transition, export or look-up, when it commits, then an audit entry with before and after values, actor, role and reason exists.
AC-25 (E-1, E-7 to E-9, E-11, E-14, E-15, E-17, E-18, E-21) Given each scenario, when it occurs, then its section 8 behaviour is observed.
```

## 14. Open questions

1. **Should `02-lifecycles` adopt `config_change` for PRA-01 with the flag `activation_blocked`, and [02 §16] add the `legal_text.*` parameters?** Recommended: yes, with CFG-03 open question 1 and PRA-03 Q-9. Owner: lead product manager.
2. **Who stores acceptance records: PRV-01, as ACC-01, BOT-01, ONB-02 and REQ-01 assume, or PRA-01, as PRA-03 Q-8 words it?** Recommended: PRV-01 writes and keeps them; PRA-01 defines their evidence fields and reads them for the register. Owner: product, confirmed in the PRV-01 PRD.
3. **Does a tap on the bot summary, with the full text one tap away, prove ordinary-data consent under ZRU-547 Art. 21?** Recommended: yes for ordinary data, never for health data (`OD-09`). Owner: legal.
4. **Is 14 days' notice enough for changing standard terms or consents, and does any act require more?** Unverified; recommended as the default. Owner: legal.
5. **Should consents name processors one by one or by category, with the named list in the privacy notice?** Recommended: by category, so that a new processor needs a `notify` version of the privacy notice instead of a mass re-consent. Owner: legal, with `OD-14`.
6. **Are the community rules accepted through the terms or separately?** Recommended: incorporated into the terms by reference, with the rules version recorded on each terms acceptance. Owner: legal with product.
7. **Which locale prevails when versions differ?** Recommended: uz-Latn, shared with PRA-03 Q-2 and ONB-01 Q-7. Owner: legal.

| Row | Behaviour that depends on it | Default assumed | Owner | How the PRD stays changeable |
|---|---|---|---|---|
| `OD-09` | Methods of `consent.health_data` (BR-16) | "Tiered consent: ordinary data before the first visit, written or e-signed health-data consent at the desk or via OneID" | Legal / State Personalization Center | Methods are key metadata (BR-2); a decision is a `metadata` change |
| `OD-14` | Operators and processors named in consents and the privacy notice (BR-4) | "Platform operates accounts, requests, pledges, recognition; centres operate medical records, deferrals, results; Telegram, SMS gateways, maps and OneID/MyID are processors" | Legal | Consent scope fields; a decision opens review Tasks (BR-24) and new versions take the BR-9 floor |
| `OD-05` | Cross-centre visibility stated in `consent.health_data` (CT-10) and `notice.privacy` | "Existence, class and end date only; reason stays with the issuing centre; until settled, 'deferred, contact issuing centre'" | Ministry / State Personalization Center | New text versions after the BR-24 review Task |
