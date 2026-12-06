# CNT-01 — Knowledge base and public content CMS

| Field | Value |
|---|---|
| Feature ID | CNT-01 |
| Portal | Admin Portal |
| Area | Content and Communications (CNT) |
| Priority | MVP |
| Status | Draft |
| Depends on | LOC-03, PUB-02 |
| Related | USR-07 (V1) and CNT-04 (V2) depend on this feature; PUB-01, PUB-03, PUB-04, ELG-01, LCY-01, LCY-02, GAM-06, GAM-07, APT-01, REQ-04, REQ-05, NTF-03, CNT-02, CFG-02, CFG-03, CFG-06, CFG-07, RUL-01, RUL-03, LOC-01, LOC-02, LOC-04, USR-06, PRV-03 |

## 1. Summary

CNT-01 is the Admin Portal back office where the platform operator writes, reviews and publishes the knowledge base (bilimlar bazasi / база знаний) that `PUB-02` renders: articles, FAQ entries, pages and reusable blocks in Uzbek Latin, Uzbek Cyrillic and Russian, with English ready for `LOC-04`. Each change is a new version that passes its category's reviews (medical, legal, religious adviser or a second administrator) before the system publishes it under permanent addresses with redirects. Rule values are tokens and deferral content stays generated from the catalogue (`RUL-03`, edited in `CFG-02`), so articles cannot contradict the rules or the self-check (`ELG-01`). Platform administrators [00 P9] run it. NHS Give Blood, the American Red Cross and DonorSearch run comparable A–Z knowledge bases, FAQs and journals (research reports nhs-give-blood §2.1; american-red-cross §2.17; donorsearch §2.17); unlike NHS Give Blood, Bedonor keeps eligibility rules in one place (nhs-give-blood §4).

## 2. Goals and non-goals

**Goals**

- Valid approvals on 100 % of published items in reviewed categories; no re-review overdue beyond 30 days.
- No typed money amount published (the `CFG-03` target).
- `PUB-02`'s launch list live in uz-Latn, uz-Cyrl and ru before the knowledge base opens.
- Median submission to publication within 7 working days; takedowns live within `content.publish_lag_max_minutes`.
- Rule changes reach readers on their effective date without a new version.

**Non-goals** (owner in brackets): rendering, the A–Z index, search, the deferral-table layout, the stamp and the print view (PUB-02); legal texts (PRA-01); banners and the official handles and trusted domains lists (CNT-02); deferral copy (CFG-02); rule values and constants (RUL-01, CFG-03); interface strings (LOC-01); templates and sending (NTF-03, NTF-05); centre facts (PUB-03); the help centre (USR-07, V1); stories (CNT-04, V2); the translation workbench (CFG-04, V1).

## 3. Users and roles

| Role | Persona | In CNT-01 |
|---|---|---|
| `platform_admin` | [00 P9] | Full ([00 §4.6 M55]): writes, translates, submits, records or gives reviews of versions it did not edit, closes, restores; keeps categories, redirects and the reviewer and term lists |
| Nominated reviewers (no account) | — | Physicians nominated in writing by the RBTC, Bedonor's legal counsel and a religious adviser agreed with the RBTC sign review copies (BR-11) |
| `super_admin`, `platform_moderator`, `centre_admin`, `centre_coordinator`, `regional_coordinator` (V1) | [00 P8], [00 P10] | Read ([00 §4.6 M55]): published and past versions and stamps; never drafts |
| `support_agent` | [00 P10] | Attaches "Report a problem" tickets to items (USR-06, [00 §4.6 M42]) |
| Everyone, `guest` included | [00 P1]–[00 P4], [00 P6] | Reads public pages ([00 §4.6 M01]) |
| `system` | — | Lint, review copies, scheduled publication, rule-change detection, link checks |

## 4. User stories

1. As a platform administrator [00 P9], I want rule values as tokens, so that articles follow a rule change on its effective date.
2. As a nominated RBTC physician, I want a review copy highlighting changes and typed values, so that I sign the right version quickly.
3. As a second platform administrator, I want the diff before approving, so that no single account publishes alone.
4. As a platform administrator, I want an instant takedown with a redirect, so that a harmful error disappears within minutes.
5. As a relative [00 P3] scanning an old poster, I want to reach the current replacement-donation explainer even if it moved.
6. As a desk registrar [00 P6], I want to print dated advice with a QR code for donors without smartphones.
7. As the only administrator on duty, I want takedown to work although nothing new can be published alone.

## 5. How it works

### 5.1 Entry points

Admin Portal → Content → Knowledge base; tasks and Telegram notices (section 9); a read-only library for M55 read roles; "Attach to content item" on USR-06 tickets.

### 5.2 Main flow

1. A `platform_admin` creates an item (BR-1, BR-2); similar titles in either script are listed (LOC-02). Version 1 opens in `content_version.draft` with its category's review requirements (BR-10).
2. The author writes uz-Latn or ru with tokens, blocks and links (BR-3 to BR-7), generates and proofreads uz-Cyrl, completes ru (BR-8, BR-9) and previews each language at phone and desktop width, "as of" any date.
3. "Submit" runs the checks of BR-15 and moves the version to `content_version.pending_review`, issuing review copies and tasks (BR-11).
4. A `platform_admin` who did not edit the version records each signed review or gives the editorial review.
5. On the last approval the system publishes (`content_version.published`) or waits for the set time (`content_version.scheduled`); the previous version becomes `content_version.superseded`, and addresses, code map and stamp update (BR-16, BR-22, BR-23, BR-26).

### 5.3 Alternative flows

- **New version:** copies the published version as its base, and review copies show the diff. Translation-only fixes, returns, takedown, restore and rule changes follow BR-13, BR-14, BR-17 and BR-20.
- **Blocks:** embedded by key in items, PUB-01, REQ-04, REQ-05, APT-01, GAM-07 and NTF-03 templates such as LCY-01's thank-you.
- **Seed import at go-live:** items with recorded sign-offs become version 1 `published`; others wait in `pending_review` as launch-list gaps.

### 5.4 States and transitions

`02-lifecycles` has no machine for editorial content, so this PRD proposes `content_version` (open question 1), built from the shared vocabulary [02 §1.2] and the precedents `event.published` [02 §11.2] and `broadcast.scheduled` [02 §14.3]. Transitions are audited ([02 R-2]) and checked at commit ([02 R-4]); returns carry a code of the proposed `CFG-07` family `content_review_return`, closures and cancellations one of `content_closure` ([02 R-3]; open question 4).

| State | Meaning | Allowed transitions | Who/what triggers | Side effects |
|---|---|---|---|---|
| Draft / `draft` | Being written; administrators only | → `pending_review`; → `cancelled` | Owner, any `platform_admin` | Lint |
| Pending review / `pending_review` | Awaiting reviews; uz-Latn and ru locked | → `published` or `scheduled` (last approval); → `draft` (returned or withdrawn); → `cancelled` | Non-editor `platform_admin`; owner; `system` | Notify reviewers or owner [personal, T]; reminders |
| Scheduled / `scheduled` | Approved, awaiting its time | → `published`; → `draft` (edit, outdated base, failed check, closure); → `cancelled` | `system`, owner | Notify owner of a failure [personal, T] |
| Published / `published` | Live and public; one per item | → `superseded`; → `closed` | `system`; any `platform_admin` | Feed: PUB-02 page, lists, code map, stamp, redirects |
| Superseded / `superseded` | Replaced; read-only history | None | `system` | None |
| Closed / `closed` | Taken down | None (BR-17 restores through a new version) | Any `platform_admin` | Feed: page removed; Notify administrators [personal, T] |
| Cancelled / `cancelled` | Discarded unpublished | None | Owner, any `platform_admin` | None |

Flags never change a state ([02 §1.1]): `review_due` on published versions (reason `validity`, `rule_changed`, `code_retired` or `manual`), `base_outdated` on working versions and `link_broken` on any version.

### 5.5 Screens and key UI elements

- **Content list:** filters (state, flag, category, owner, language status, review date, dependency tag, parameter or code), script-tolerant search, launch-list completeness, bulk "Flag for review" and "Export for translation"; the empty state offers the seed import.
- **Item overview:** addresses, redirects, versions, stamp, code map, where used, tickets; "New version", "Close", "Restore", "Re-confirm review", "Point-in-time view".
- **Editor and preview:** language tabs; "Insert" (value, amount, deferral block, block, contact, link, call to action); "Generate Cyrillic"; lint panel; "Saved HH:MM" or "Not saved"; preview by language, width and "as of" date, watermarked "Preview — not published" and never indexed.
- **Reviews and settings:** "Download review copy", "Record decision", "Approve", "Return"; categories, reviewers, term list and `content.*` values.

## 6. Business rules

**Items and content**

- **BR-1 Types and keys.** `article` (in the A–Z), `faq_entry` (an anchor in its category's FAQ), `page` (outside the A–Z, placed by PUB-01) and `block` (no address; embedded by key). Keys never change and are never reused; types are fixed after the first publication.
- **BR-2 Categories.** One active category per item, with names and slugs per language (LOC-03), review requirements and order; a category with live items cannot be retired; slug changes redirect (BR-22).
- **BR-3 Deferral content stays generated.** Deferral blocks (the table, a code set or one code) render at view time from RUL-03 as CFG-02 approved them (CFG-02 BR-15), for codes CFG-02 marks for the knowledge base. Reasons, durations and guidance are never typed or edited here.
- **BR-4 Values as tokens.** Rule values appear only as parameter tokens [01 §1.3] resolved on the viewing date (Asia/Tashkent) from the RUL-01 version in force; amounts only as CFG-03 tokens (`meal_allowance_uzs`, `faxriy_reward_uzs`, `brv_uzs`, `mrot_uzs`; [01 §13] R-BEN-02); formats follow LOC-01. A numeral with a money word (so'm, сўм, сум, UZS) blocks submission; one with a unit of time, volume, weight or frequency needs a token or an acknowledged reason, such as [01 §15] advice without a parameter.
- **BR-5 Contacts and links.** Typed phone numbers, emails and Telegram handles block submission: contacts are tokens from CNT-02's official handles or CFG-03's public numbers, and centre facts are links (PUB-03, APT-01). Links may target item keys, the destinations of ELG-01, APT-01, APT-02, APT-07, REQ-01, PUB-04 and ACC-01, or CNT-02's trusted domains; they are checked at submission, at publication and every `content.link_check_interval_hours`, and a dead one sets `link_broken`.
- **BR-6 Wording and people.** A term list seeded from [00 §2.17] and [00 §5.6] WR-10 and WR-11 blocks promises of blood for a named patient [00 §2.2 Directed donation], money between users and "points" before V2, and needs an acknowledgement for its warning terms. No identifiable patient or donor appears (Health Law 265-I Art. 45). Images need alt text and a source, an identifiable adult a release reference; minors and patients are refused; location metadata is removed.
- **BR-7 Required statements.** Medical-category items show the fixed block `disclaimer-medical` ("The centre physician decides on the day"; Ministry of Health Regulation 2556 (registered 15.01.2014, amended 2016 and 2022) Art. 21). Readings of an act ([00 §5.4] LC-5) and OD or CNF defaults are stated as such and tagged with the row. Fasting content never rules on whether donating breaks the fast [03 §13].

**Languages**

- **BR-8 Required languages.** Submission needs uz-Latn, uz-Cyrl and ru at final LOC-03 status and in parity (the same tokens, blocks, links and call to action); en is optional and public once LOC-04 (V1) enables it (`loc.enabled_locales.<surface>`). A missing language falls back whole along `loc.fallback_chain.<locale>`; pages never mix languages.
- **BR-9 Scripts and files.** uz-Cyrl is generated by LOC-02, counts after a proofread and turns `outdated` when uz-Latn changes. uz-Latn is normalised (LOC-01 BR-20) and displayed through `loc.uz_latn.display_orthography` (LOC-01 BR-21; open question 7). Until CFG-04 (V1) translations travel as files; an import that alters a token, block or link is refused whole.

**Review**

- **BR-10 Review requirements.** Categories set the review types a version needs; items may add types, never drop them; the seeded medical requirements are permanent. A category without medical, legal or religious-adviser review needs an editorial review.

| Category | Covers | Reviews |
|---|---|---|
| `who-can-donate` | Basic eligibility, documents, the first visit | Medical |
| `deferrals` | Text around deferral blocks | Medical |
| `donation-types` | Whole blood and apheresis | Medical |
| `blood-groups` | Compatibility in plain words (M-06 [01 §10.6]) | Medical |
| `prepare-and-aftercare` | Before and after donating [01 §15] | Medical |
| `fasting-and-ramadan` | Fasting guidance (PQ-12 [01 §7.4]) | Medical and religious adviser |
| `rights-and-recognition` | Release from work, meal allowance, family entitlement, the Faxriy title ([01 §12], [01 §13]) | Legal |
| `replacement-donation` | Replacement donation, never as directed donation | Medical |
| `myths-and-faq` | Myths and common questions | Medical |
| `using-bedonor` | Registration, the bot, booking, requests, safety | Editorial |

- **BR-11 Recording reviews.** Nominated reviewers work outside the platform on a review copy: uz-Latn and ru side by side, changes and typed values highlighted, tokens with names and today's values, a six-character code that changes with any uz-Latn or ru change, and the watermark "Draft — not for publication". A `platform_admin` who did not edit the version records reviewer, decision, date signed, languages, the returned code (refused unless current), evidence and comments, or gives the editorial review in the portal. Editors are accounts that changed uz-Latn or ru content, tokens, blocks, links or images (proposed under [00 §4.7 SG-2, SG-3]; open question 3).
- **BR-12 Coverage and validity.** A type is met when its valid approvals together cover uz-Latn and ru; uz-Cyrl is covered by the proofread and en by a translation check. Approvals last `content.review.medical_validity_months` (medical, religious adviser) or `content.review.legal_validity_months` from signature; re-confirming an unchanged version renews them.
- **BR-13 What voids approvals.** A change to uz-Latn or ru text, tokens, blocks, links or images returns the version to `draft` and voids its approvals; in `pending_review` and `scheduled` only uz-Cyrl and en may be corrected, with a new proofread or check. A new version equal to its base in uz-Latn and ru keeps the valid approvals and needs only an editorial review.
- **BR-14 Returns.** A return needs a `content_review_return` code and a comment; the version goes to `draft` with all approvals void.

**Publication**

- **BR-15 Publication conditions.** Submission needs languages complete and in parity, no blocking finding, acknowledged warnings, resolvable tokens and codes, and valid links and time; publication re-checks these plus valid approvals and a base equal to the current published version. The system publishes on the last approval or at the set time; a failure returns the version to `draft` with the reasons. No override exists.
- **BR-16 Supersession.** Publication supersedes the previous version; other working versions on that base get `base_outdated`, and scheduled ones return to `draft`.
- **BR-17 Takedown and restore.** Any one `platform_admin` closes a published item with a `content_closure` code and either a redirect (to an item, the category or the A–Z index) or the removed notice; it leaves public surfaces within `content.publish_lag_max_minutes` and its scheduled versions return to `draft`. A referenced block closes after a warning, and its users render without it. "Restore" copies a closed version into `pending_review` with its valid approvals, plus an editorial review by someone other than the restorer ([02 R-6]).
- **BR-18 Scheduling.** Times lie within `content_version.schedule_max_days`, in Asia/Tashkent. A time passed before the last approval publishes at that approval; one missed in an outage publishes on recovery with the actual time; wording tied to a rule change uses 00:00 ([02 R-5]).
- **BR-19 No messages, no bypass.** Publication messages no donor; urgent public information goes through CNT-02 (CNT-05 from V1). A CFG-06 flag (proposed; open question 8) opens the knowledge base only when PUB-02's launch list is published in all three languages.

**Changes, addresses and outputs**

- **BR-20 Rule changes.** When a RUL-01 (CFG-01 from V1), CFG-02 or CFG-03 version effective on E is accepted, owners of items using its tokens or codes get a task naming E and those items get `review_due` (`rule_changed`); tokens switch at E. Changes only to `constant.brv_uzs`, `constant.mrot_uzs` or guidance texts set no flag. A retired parameter or code shows a neutral link to the deferral table, sets `review_due` (`code_retired`) and blocks new submissions.
- **BR-21 Review due.** `review_due` (`validity`) is set `content.review.due_notice_days` before an approval lapses, and (`manual`) when items are flagged singly or by dependency tag. Flags never unpublish; overdue items create weekly tasks for the owner and every `platform_admin` until a new version or a re-confirmation clears them.
- **BR-22 Addresses.** One slug per language (declared as alternates, LOC-01 BR-10) and a permanent short address from the key, which opens the reader's language and serves QR codes, messages and templates. Slugs stay reserved to their item; slug changes, merges and closures create permanent redirects; chains collapse and loops are refused.
- **BR-23 Code map.** An article may name the deferral (TD, TS, PD, PL; [01 §5], [01 §6]) and pre-check (PQ; [01 §7.4]) codes it explains, with one primary article per code; ELG-01, LCY-02 and PUB-02 link codes there, otherwise to the deferral table.
- **BR-24 Message-safe blocks.** Plain text, bullets, tokens and short-address links, at most 700 characters per language; NTF-03 embeds them in bot and inbox messages, never in SMS ([00 §5.1] MS-4); a new version changes only later messages.
- **BR-25 Reported problems.** PUB-02's "Report a problem" opens USR-06 prefilled with key, version and language; a `support_agent` who attaches the ticket creates an owner task carrying only the ticket ID.
- **BR-26 Stamp and history.** PUB-02 receives per item and language: version and publication date; the last-updated date (the later of publication and the latest effective date of a changed embedded value); for reviewed categories the approval date, institution and next review date, with names only where consent is recorded; the short address and version date for print. The point-in-time view shows any past date's version with that date's values.
- **BR-27 Time, saving and ownership.** Working days skip weekends and CFG-03 holidays (Asia/Tashkent). Edits save automatically; a stale save is refused with a diff, and the first committed action wins ([02 R-4]). An item whose owner leaves `role_assignment.active` [02 §10.3] shows "Owner needed" and its tasks go to every `platform_admin`.

`content.*` values are feature settings edited by `platform_admin` under audit, as in CNT-02; `content_version.*` timers are proposed for [02 §16]. Categories and the term and reviewer lists are edited by `platform_admin` under audit.

| Parameter | Default | Who can change |
|---|---|---|
| `content_version.review_reminder_working_days` | 5 | Owner of `02-lifecycles` (proposed) |
| `content_version.schedule_max_days` | 365 | Owner of `02-lifecycles` (proposed) |
| `content.review.medical_validity_months` | 12 | `platform_admin` with RBTC agreement |
| `content.review.legal_validity_months` | 12 | `platform_admin` with legal counsel |
| `content.review.due_notice_days` | 30 | `platform_admin` |
| `content.publish_lag_max_minutes` | 5 | `platform_admin` |
| `content.link_check_interval_hours` | 24, shared with CNT-02 | `platform_admin` |

## 7. Data

| Field | Type | Required | Validation / allowed values | Notes |
|---|---|---|---|---|
| Key, type, category, owner | Text, enumeration, reference, account | Yes | Key a–z, 0–9 and hyphen, 3–60, never reused | Internal |
| Review requirements, dependency tags, code map | Sets | Requirements | BR-10; OD-nn, CNF-nn, act and article; BR-23 | Tokens add their parameters |
| Title, summary, slug (per language) | Text | Title; summary for articles and pages; slug if addressable | 5–120; 40–300; ASCII a–z, 0–9 and hyphen, 3–80 | Public; link previews |
| Body (per language) | Rich text with tokens and embeds | Yes | 20,000 characters; FAQ answer 2,000; block 3,000; message-safe block 700 | Public |
| Keywords, sources, related items, call to action | Lists | No | 20 keywords of 40 characters; act and article ([00 §5.4]) or a trusted domain; 5 keys; one destination | Public |
| Images | Files | No | Up to 10 JPEG, PNG or WebP files of 2 MB; alt text per language, source, release reference | Metadata removed |
| Language status, change note, lint findings | Enumeration, text, list | Change note from version 2 | LOC-03 statuses plus `outdated`; 10–500 characters; acknowledgement reasons | Internal |
| Review record | Record | Per required type | Type, reviewer, decision, code, date signed, languages, evidence (PDF, JPEG or PNG up to 10 MB), comments, return code, recorder, valid until | Personal data |
| Nominated reviewer | Record | Per reviewer | Name, position, institution, review types, nomination reference, active dates, name consent | Personal data |
| Redirect | Record | System | Source, target, reason, hits | |

**Reference data and seeds (MVP).** Read: the rule profile (seeded from files until CFG-01, V1), the catalogue and its knowledge-base flags (CFG-02), constants and holidays (CFG-03), LOC-03 statuses, CNT-02's lists and the proposed CFG-07 families. Seeded here: the BR-10 categories; the term list from [00 §2.17] with Uzbek and Russian forms by native editors ([00 §6.1] UV-1); the reviewers in the RBTC's nomination letter; `disclaimer-medical`; blocks other PRDs name (`aftercare-first-day`, `aftercare-apheresis`, `what-happens-next-whole-blood`, `what-happens-next-apheresis`, `replacement-explainer` for LCY-01; `what-to-bring` for APT-01; the GAM-07 teaser); the GAM-06 and GAM-07 articles; and PUB-02's launch list: who can donate, the deferral-table introduction, preparation and aftercare, fasting and Ramadan, donation types, benefits and law, myths and FAQ.

## 8. Edge cases and error handling

| # | Scenario | Expected behaviour / business handling |
|---|---|---|
| E-1 | Concurrent edits or actions | Stale save refused with a diff; first committed action wins (BR-27) |
| E-2 | Typo found after approval | uz-Cyrl or en fixed in place; uz-Latn or ru back to `draft`, reviewers see a one-word diff (BR-13) |
| E-3 | Reviewers of two types disagree | Both must approve; either return sends it to `draft` |
| E-4 | A nomination ends mid-review | Recorded approvals stand until they lapse; new recordings naming that reviewer are refused |
| E-5 | One `platform_admin` on duty | Nothing can be reviewed or restored, so nothing publishes; takedown works; `super_admin` can grant the role (USR-03) |
| E-6 | Urgent fix while another version is scheduled | The scheduled one returns to `draft` with `base_outdated` (BR-16) |
| E-7 | Outage at a publish time | Published on recovery with the actual time (BR-18) |
| E-8 | Rule or constant changing on a future date | Preview "as of" the date and schedule wording for 00:00; amounts change unflagged (BR-20) |
| E-9 | Effective date passes during review of new wording | Tokens already show the new value; `review_due` stays until publication |
| E-10 | Seeded item without sign-off | Waits in `pending_review` as a launch-list gap |
| E-11 | Old QR code to an item closed without redirect | Removed notice with A–Z, search and self-check links, marked gone (PUB-02) |
| E-12 | A reported problem contains health details | It stays in the USR-06 ticket; CNT-01 holds the ticket ID only |
| E-13 | Apostrophe and alphabet variants [03 U9]; a translation file altering a token | Normalised and searchable; import refused whole (BR-9) |
| E-14 | CNT-02 removes a trusted domain | Its links get `link_broken`; new submissions with it are blocked |
| E-15 | Connection drops while editing | "Not saved"; text kept in the browser and saved on reconnection |
| E-16 | Information needed within the hour | No bypass: CNT-02 or CNT-05 (BR-19) |
| E-17 | Duplicate topics | Similar titles shown at creation; merge by closing one with a redirect |
| E-18 | Centre hours or phones typed in | Phones blocked (BR-5); reviewers return other centre facts |
| E-19 | LOC-04 enables en while items lack it | Whole-item fallback (BR-8) |
| E-20 | A photo release is withdrawn | Close at once or publish a version without the image (BR-17) |

## 9. Notifications and integrations

CNT-01 sends nothing to donors or the public (BR-19); its staff messages name items, never personal data.

| Message | Trigger | Recipient | Class | T or B | Channels | Notes |
|---|---|---|---|---|---|---|
| Review needed; reminder | → `pending_review`; then every `content_version.review_reminder_working_days` | Owner (external copies); other `platform_admin` holders (editorial) | `personal` | T | Admin Portal task; Telegram via NTF-01 | Never to editors |
| Returned, published, failed | BR-14; → `published`; BR-15 failure | Owner and editors | `personal` | T | Task; Telegram | Reasons |
| Rule change | BR-20 | Owners of affected items | `personal` | T | Task; Telegram | Effective date |
| Item closed | → `closed` | All `platform_admin` holders | `personal` | T | Telegram; task | Reason, users of the item |
| Weekly digest | Mondays 09:00 | Owners; overdue items to all administrators | `personal` | T | Task; Telegram | Review due, broken links, ticket IDs |

**Integrations.** Calls LOC-01, LOC-02, LOC-03, RUL-01, RUL-03, CFG-03, CFG-06, CFG-07, CNT-02, USR-06, NTF-01, NTF-03 and PRV-03. Read by PUB-02 (pages, stamp, code map, redirects), PUB-01, CNT-02 (featured card, `knowledge_highlights`), ELG-01 and LCY-02 (code map), LCY-01, APT-01, GAM-06, GAM-07, REQ-04, REQ-05, NTF-03 and BOT-01; from V1 by PUB-05, PUB-06, LOC-04, CFG-04 and USR-07 (help articles in its own categories); at V2 by CNT-04 (stories with consent records).

## 10. Permissions and privacy

Rights follow section 3 ([00 §4.6 M55], M01); staff actions need an active assignment, the accepted undertaking and a second factor, checked at action time ([00 §4.7 SG-4, SG-5, SG-6]); switches override grants ([00 §4.7 SG-7]). Legal bases under the Personal Data Law ZRU-547 (2019) ([00 §5.4] LC-8); operator: the platform (`OD-14` default).

| Data | Legal basis | Visible to | Retention |
|---|---|---|---|
| Content, versions, redirects (no personal data, BR-6) | None needed | Public when published; M55 read roles | Life of the platform |
| Authors, editors, recorders | Contract: staff role and undertaking (PRA-03) | `platform_admin`; audit roles | With the version record and PRV-03 audit |
| Nominated reviewers and evidence | The review arrangement with the RBTC or counsel; public names only with consent (ZRU-547 Art. 21) | `platform_admin`; the public sees the institution | With the version record, as accountability for medical content (proposed for PRV-04, V1) |
| Image release references | Consent in the release (ZRU-547 Art. 21) | `platform_admin` | While a version uses the image (E-20) |

No health data is processed, so medical secrecy (Health Law 265-I Art. 45) and ZRU-547 Art. 25 are not engaged. Published content is `public` class [00 §5.1]; a message-safe block takes its message's class. Audit (PRV-03): every transition, saves with diffs, imports, proofreads, review recordings, closures, restores, redirects, flags, and list and parameter changes.

## 11. Localization and regional notes

- uz-Latn is the default source; generated uz-Cyrl is proofread for the pitfalls of [03 §8]; ru uses the terms of [00 §1.4] (донация, отвод, явка); labels here are working terms ([00 §6.1] UV-1).
- o' and g' use the official characters; apostrophe forms and both Latin spellings match in search [03 U9].
- Tokens render DD.MM.YYYY, 24-hour Asia/Tashkent times, a space between thousands, a decimal comma and so'm, сўм or сум [03 §9].
- ASCII slugs and short addresses survive SMS; titles and summaries feed Telegram link previews [03 §6]; deep links open in the mini app (BOT-04).
- Content is national: region names follow [03 §3], centre facts stay on PUB-03, and Karakalpak and donor English come with LOC-04 (V1).
- Tone is official and non-emotive ([00 §5.6] WR-10); Ramadan content is practical, never a religious ruling; myths content answers beliefs such as "donating takes something away" [03 §13].

## 12. Analytics and success metrics

Events: item created; version submitted, returned (reason), published (working days in review), closed (reason); review recorded (type, decision); `review_due` set and cleared; lint acknowledged (rule); link broken; redirect hit; ticket attached.

| KPI | Target |
|---|---|
| Reviewed-category items with valid approvals | 100 %; overdue re-reviews resolved within 30 days |
| Typed money amounts published | 0 |
| Median submission to publication | ≤ 7 working days |
| Takedown live | ≤ `content.publish_lag_max_minutes` |
| Language parity of published items | 100 % |
| Broken links and attached tickets resolved | Within 7 days |

## 13. Acceptance criteria

| # | Given | When | Then | Covers |
|---|---|---|---|---|
| AC-1 | A complete `using-bedonor` article | Submitted; a second administrator approves | `published`, prior version `superseded`, live within `content.publish_lag_max_minutes` | Main flow |
| AC-2 | A published item; a closed item's key | Key edited; key reused | Both refused | BR-1 |
| AC-3 | A category with live items | Retired; slug changed | Refused; redirect created | BR-2 |
| AC-4 | An article embedding TD-07 | CFG-02 approves new guidance; the block is edited; an unflagged code is embedded | New text without a new version; read-only; refused | BR-3 |
| AC-5 | A draft with `interval.whole_blood_to_whole_blood.male_months`, a numeral with "so'm" and one with "kun" | Submitted; a new parameter version takes effect | Amount blocks; day count needs a token or acknowledgement shown to reviewers; token shows the new value from that date | BR-4 |
| AC-6 | A typed phone, an @handle, an untrusted link, a link to item `tattoo` | Submitted; `tattoo`'s slug changes; CNT-02 removes a trusted domain | First three block; item link follows; removed-domain links `link_broken` | BR-5, E-14, E-18 |
| AC-7 | "Your blood will go to the patient"; "save a life"; a child's photo; a photo with location | Saved or uploaded | Blocked; acknowledgement needed; refused; location removed | BR-6 |
| AC-8 | A medical item tagged `OD-02` | Previewed; disclaimer removal tried | Disclaimer shown and fixed; item listed under `OD-02` | BR-7 |
| AC-9 | Unproofread uz-Cyrl; ru lacking a token; no en; LOC-04 later enables en | Each submitted; an en reader opens the third | Refused; refused; accepted, then shown whole in the fallback language | BR-8, E-19 |
| AC-10 | A curly apostrophe after "o"; an import altering a token | Save; import; search with the revised spelling | U+02BB stored; import refused; item found | BR-9, E-13 |
| AC-11 | `prepare-and-aftercare`; a `fasting-and-ramadan` version with medical approval only | Medical requirement removed; approval recorded | Refused; stays `pending_review` until the religious-adviser approval | BR-10 |
| AC-12 | X edited the ru text | X records a sign-off; Y records an old code; Y records the current code | Refused; refused; accepted | BR-11 |
| AC-13 | ru-only and uz-Latn-only medical approvals signed on D | Recorded; validity minus `content.review.due_notice_days` passes; re-confirmed | Satisfied; `review_due` (`validity`); cleared without a new version | BR-12, BR-21 |
| AC-14 | A version in `pending_review` | ru sentence changed; uz-Cyrl typo fixed; new version changing only uz-Cyrl | `draft`, approvals void; state kept with proofread; editorial review only | BR-13, E-2 |
| AC-15 | Medical approval given, legal pending | Legal return without reason, then with | Refused; `draft`, medical approval void | BR-14, E-3 |
| AC-16 | A token's parameter retired after submission | Last approval recorded | `draft`, failure listed, owner notified | BR-15 |
| AC-17 | Version 5 `scheduled`, 6 `draft`, both on published 4 | Version 7 publishes | 4 `superseded`; 5 `draft` with `base_outdated`; 6 flagged | BR-16, E-6 |
| AC-18 | A published article with a scheduled successor; block `aftercare-first-day` used by LCY-01 | Article closed with a redirect; block closed after the warning; Y restores the article | Redirect live in time, successor `draft`; LCY-01 renders without the block; copy awaits an editorial review by someone other than Y | BR-17, E-20 |
| AC-19 | A publish time | Beyond `content_version.schedule_max_days`; valid but during an outage | Refused; published on recovery with the actual time | BR-18, E-7 |
| AC-20 | A launch-list item missing ru | Another item publishes; the CFG-06 flag is switched on | No donor message; switch-on refused listing the gap | BR-19, E-16 |
| AC-21 | A profile version effective on E affecting item X; a new `constant.mrot_uzs`; a retired code in item Y | Accepted; X previewed "as of" E; E passes before X's new wording | X task and `review_due` (`rule_changed`), new value from E, flag kept; amounts unflagged; Y neutral link, `code_retired`, code blocked | BR-20, E-8, E-9 |
| AC-22 | Items tagged `OD-02`; a lapsed approval | Bulk flag; next Monday | `review_due` (`manual`); lapsed item still published, in overdue tasks | BR-21 |
| AC-23 | An article with slug A | Slug becomes B; another item takes A; redirect B → A; ru reader opens the short address | Redirect; refused; refused; ru version | BR-22 |
| AC-24 | TD-07 primary in article P | Q claims it; P closed | Refused naming P; ELG-01 then links the deferral table | BR-23 |
| AC-25 | A message-safe block | Image or 701 characters added; SMS template embeds it; new version | Refused; refused; only later messages change | BR-24 |
| AC-26 | A ticket mentioning a health detail | A support agent attaches it to an item | Owner task with the ticket ID only | BR-25, E-12 |
| AC-27 | A reviewer without name consent | PUB-02 reads the stamp; a past date is viewed | Institution and dates only; that date's version and values | BR-26 |
| AC-28 | A reminder over a weekend and a holiday; two editors; owner's role revoked | Due date computed; both save; revocation | Both days skipped; second save refused with a diff; "Owner needed", tasks to all administrators | BR-27, E-1 |
| AC-29 | One active `platform_admin` | Approves own version; closes an item | Refused; closure works | E-5 |
| AC-30 | A seed with one unsigned item; a nomination ended yesterday | Import; a decision naming that reviewer | Unsigned item `pending_review` as a gap; recording refused, earlier approvals kept | E-4, E-10 |
| AC-31 | An item closed with the removed notice | Old QR code opened | Removed notice with A–Z, search and self-check links, marked gone | E-11 |
| AC-32 | An open editor; a Cyrillic-titled item | Connection drops and returns; the same title typed in Latin | "Not saved", then saved; similar item listed | E-15, E-17 |

## 14. Open questions

**Rows this PRD depends on** ([00 §5.5] RF-5)

| Row | Behaviour | Default assumed | Owner | How it stays changeable |
|---|---|---|---|---|
| `OD-14` | Operator of content and reviewer data | "Platform operates accounts, requests, pledges, recognition; centres operate medical records, deferrals, results; Telegram, SMS gateways, maps and OneID/MyID are processors" | Legal | Section 10; PRV-04 (V1) |
| `OD-02` | Articles on replacement donations | "They are free donations and count; flagged for review" | Ministry / RBTC | Tag and bulk `review_due` |
| `OD-03` | Articles on paid donations | "In the ledger, excluded from leaderboards and Faxriy counts, shown with a 'paid' chip" | Ministry / RBTC / product | Tag and bulk `review_due` |
| CNF-64, CNF-65 | Preparation and aftercare copy | As in [01 §15]; `aftercare.illness_report_window_days`, `aftercare.reaction_check_day` [01 §14.4] | RBTC | Medical review; tokens |
| CNF-41 | Fasting guidance | As in [01 §7.4] | RBTC with a religious adviser | Religious-adviser review |
| CNF-53 to CNF-55 | Regular-donor, Faxriy and certificate statements | `recognition.regular_donor.window` [01 §12.1]; separate counters; no certificates until confirmed | Ministry of Health | Legal review; tokens |
| CNF-56 to CNF-59 | Constants, meal, work and tax statements | Defaults of [01 §17] | Legal (CNF-57 with the RBTC) | Computed amounts (BR-4) |
| [03 U9] | uz-Latn spelling | Old and revised spellings valid | LOC-01 owner with legal | BR-9 |

**Questions for the product owner**

| # | Question | Recommended default | Decision owner |
|---|---|---|---|
| 1 | Add `content_version`, its flags and timers to `02-lifecycles`, and "content item", "content block" and "review copy" to [00 §2.16]? | Yes, as in section 5.4 | Lead product manager |
| 2 | Medical reviewers: recorded sign-offs only, or in the portal through a designation on `centre_physician` with an M55 note? | Recorded sign-offs at MVP; revisit with CFG-04 at V1 | Product with the RBTC and the ACC-07 owner |
| 3 | Adopt "no review or recording by an editor" and the second person for editorial-only categories in [00 §4.7 SG-2, SG-3]? | Yes; takedown stays single-person | ACC-07 owner |
| 4 | Which CFG-07 families? | `content_review_return` (medical or legal inaccuracy, unclear, translation mismatch, tone, outdated, other); `content_closure` (harmful error, outdated, merged, duplicate, legal request, rule withdrawn, abandoned draft) | CFG-07 owner |
| 5 | How long do approvals stay valid? | 12 months for every type | RBTC; legal counsel |
| 6 | Do public stamps name reviewers? | Institution and date; names only with consent | Product with legal |
| 7 | Does LOC-01 BR-21 (1995 storage, display setting) apply to content? | Yes | LOC-01 and LOC-03 owners |
| 8 | Which CFG-06 flag opens the knowledge base? | A national flag refusing switch-on while the launch list has gaps | CFG-06 owner |
| 9 | Who names the religious adviser? | The RBTC, in writing, recorded on the nominated reviewer list | RBTC with product |
