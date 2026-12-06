# LOC-03 — Multilingual content model

| Field | Value |
|---|---|
| Feature ID | LOC-03 |
| Portal | Platform (cross-cutting) |
| Area | Localization and Multiscript Data |
| Priority | MVP |
| Status | Draft |
| Depends on | LOC-01 |
| Related | Build on it: CFG-02, CFG-07, CNT-01, CTR-01, GMA-01, HOS-01, ONB-02, PRA-01, PRA-03, PUB-02; from V1 CFG-04, LOC-04. Also: LOC-02, NTF-03, CFG-03, CFG-05, CFG-06, CNT-02, SHD-01, SHD-03, ACC-03, ACC-07, GMA-02, GMA-03, ONB-03, PUB-03, PUB-10, APT-01, REQ-04, DNR-09, USR-01, PRV-03; from V1 CFG-01, CNT-03, SHD-07, GRW-06, HOS-03 |

## 1. Summary

LOC-03 is the single model for every text Bedonor keeps as data and shows in more than one language: reason texts, deferral copy, badge and tier names, articles and blocks, banners, legal texts, centre names and notices, hospital and region names, role and enumeration labels, request-card texts and, from V1, event descriptions. For each such field it fixes the required locales, the translation status of each locale text and how it becomes final, the checks that keep an item's locales equivalent, how an item is resolved for a reader and falls back as a whole, and what editors see when a translation is missing or outdated, so that editors always see what is missing and the public never sees a mixed-language page. LOC-03 holds no content and publishes nothing: owner features edit and publish under their own change control and call LOC-03 for statuses, checks, readiness and rendering; LOC-01 supplies locales, fallback chains and the interface-string catalogue, LOC-02 derives Uzbek Cyrillic and CFG-04 adds the workbench at V1. It serves readers such as [00 P2], who reads Uzbek Cyrillic, and [00 P3], who reads Russian, and the people who keep the texts, [00 P9] for platform content and [00 P8] for a station's own notices. DonorSearch serves centres in 17 countries with one Russian content set, one title and text per centre notice and banner (research: donorsearch §2.7, §2.17); Canadian Blood Services' GiveBlood follows the device in English or French, Hong Kong Red Cross offers English and Traditional Chinese, and HSA added questionnaire languages only after launch (national-services §2.2, §2.6, §2.7). The research asks for Uzbek Latin, Uzbek Cyrillic, Russian and English copy and badge names from day one (donorsearch §4; gamification §4.4; national-services §4).

## 2. Goals and non-goals

**Goals:**
- G1 No gaps: no `reviewed` unit is published below its floor in a required locale (BR-12), and runtime fallbacks of such units for a locale they required stay below 1 per 10,000 unit renders (BR-23).
- G2 No mixing: zero units rendered with fields from two locales and zero unmarked fallback prose units on pages, checked by automated rendering tests on every release (BR-21, BR-22).
- G3 Visible gaps: every registered field shows its status per locale in its owner editor and in the coverage report from MVP (BR-26, BR-27).
- G4 Fast catch-up: a median of at most 5 working days from a source change until every required locale of platform content is `approved` again (BR-8, BR-27).
- G5 Complete register: at go-live every per-locale field of an MVP feature has a register entry and no other field holds per-locale text (BR-2).

**Non-goals** (owner in brackets): language settings, effective locale, fallback chains, formats and the interface-string catalogue (LOC-01); script conversion and name matching (LOC-02); each owner's editor, versions, approvals, effective dates and publication (CNT-01, CNT-02, CFG-02, CFG-05, CFG-07, GMA-01 to GMA-03, PRA-01, PRA-03, ONB-02, ONB-03, CTR-01, SHD-01, SHD-03, HOS-01; from V1 CFG-01, CNT-03, GRW-06); template keys, sensitivity classes and message rendering (NTF-03); SMS letters (CFG-05); translator files, the legal-term glossary and the workbench (CFG-04, V1); Karakalpak and donor English (LOC-04, V1); plain-language variants (PUB-06, V1). Machine translation and translation of text people write for others are never offered.

## 3. Users and roles

| Role [00 §4.3] | Persona | In LOC-03 |
|---|---|---|
| `platform_admin` | [00 P9] | Writes platform content in owner editors under the owner's matrix row; derives Cyrillic; reviews texts they did not write; runs the coverage report ([00 §4.6 M50] full); receives Tasks, digests and alerts |
| `compliance_officer` | — | Writes and reviews legal texts in PRA-01 and PRA-03 (M56); reads the coverage report (M50 read) |
| `centre_admin` | [00 P8] | Writes the centre's own names, notices and texts (ONB-02, ONB-03; M38) and sees how readers of other languages will get them; reads the coverage report, with only its own centre's counts (M50 read) |
| `centre_physician`, `super_admin` | [00 P7] | Read the coverage report (M50 read) |
| Nominated external reviewers | No account | Native-speaker, legal and RBTC reviewers whose reviews editors record (BR-9) |
| Every reader, `guest` included | [00 P1]–[00 P4], [00 P6] | Reads content in their effective locale with whole-unit fallback and marks ([00 §4.6 M01]) |
| `system` | — | Computes statuses, staleness, readiness, fallback, logs and alerts |

From V1 `centre_coordinator` writes centre event texts (SCH-05) and `hospital_dept_user` department templates (HOS-03) as authors. LOC-03 grants no capability of its own (BR-30).

## 4. User stories

1. As a donor who reads Cyrillic [00 P2], I want reasons, badges and articles in proofread Uzbek Cyrillic, never half in Latin.
2. As a relative reading Russian [00 P3], I want a notice the station wrote only in Uzbek to be shown and clearly marked, not hidden.
3. As a platform administrator [00 P9], I want each editor to tell me which languages are missing, unreviewed or outdated, and why I cannot submit.
4. As a platform administrator, I want an edit to the Uzbek text to flag the Russian and Cyrillic texts for checking, so that no translation silently drifts.
5. As a second administrator, I want to record that I reviewed a colleague's Russian text, while nobody reviews their own work.
6. As a station director [00 P8], I want to write a notice in Uzbek only and see what Russian readers will get before I publish.
7. As a compliance officer, I want a legal text never to fall back part-way, and the language a person accepted kept on record.
8. As a platform administrator, I want an alert when published content starts falling back in a language it required, so that I close the gap quickly.

## 5. How it works

### 5.1 Entry points
LOC-03 has no editing menu of its own. It appears in every owner editor of a registered field (E1, E2); in owners' submission and publication commits (BR-12); wherever a unit is rendered: pages, the mini app, bot and email messages, SMS, printouts and documents (BR-20 to BR-25); on the Admin Portal's Localisation page (LOC-01) as the tab "Content" (E4), which CFG-04 replaces at V1; in Tasks, digests and alerts (section 9); and in imports of seed, CNT-01 and legal files (BR-28).

### 5.2 Main flow
Scenario: the person-facing explanation of a CFG-07 reason code, a `reviewed` prose field.
1. A `platform_admin` opens a CFG-07 change set and writes the explanation in uz-Latn, the source locale. LOC-03 normalises the text, checks tokens, length, letters and contacts (BR-14 to BR-17) and stores revision 1; uz-Cyrl and ru show "Missing" and the unit "Not ready".
2. "Derive Cyrillic" fills uz-Cyrl through LOC-02's content mode: `unreviewed`, marked "Converted automatically" (BR-18).
3. The administrator types the ru text: `unreviewed`, based on source revision 1.
4. A second `platform_admin` reads the texts side by side and presses "Mark reviewed" for uz-Latn, uz-Cyrl and ru; each becomes `approved` with a `language` reference naming the reviewer and source revision 1 (BR-9).
5. CFG-07's "Submit" runs the readiness check (BR-12); CFG-07's checker approves; the check runs again at commit and the version takes effect under CFG-07's rules (BR-13).
6. A uz-Cyrl reader sees the approved Cyrillic text and a Russian reader the Russian one; nobody sees a mix (BR-20, BR-21).
7. Later a new change set edits the uz-Latn text: the approved ru and uz-Cyrl texts become `stale` with "Check: source changed" and the diff, and CFG-07's editors get one Task. The editor updates ru and presses "Derive Cyrillic" again (the new text is `unreviewed`); the change set cannot be submitted until both are reviewed again (BR-8, BR-18, BR-27).

### 5.3 Alternative flows
- **Centre text** (`author_provided`): a notice published in ONB-02 in uz-Latn only reaches Russian readers whole in uz-Latn, marked "Shown in O'zbekcha (lotin)", and Cyrillic readers as derived text marked "Converted automatically" (BR-10, BR-22).
- **Owner and external reviews:** CNT-01's reviews and proofread, CNT-02's "Cyrillic reviewed" tick and CFG-02's RBTC sign-off count as references; editors may record reviews done outside the platform (BR-9).
- **Translation-only change:** an en badge name added after publication keeps the other locales' references (BR-13).
- **Official source:** CTR-01's uz-Latn and ru names and CFG-02's official uz-Cyrl questions are locked to their sources (BR-11).
- **Labels kept by file:** role, state and staff enumeration labels use LOC-01's file route until CFG-04 edits them at V1 (BR-29).
- **New locale (V1) and alphabet switch:** when LOC-04 makes a locale required, published versions stay live as gaps (BR-13); the 2026 display never changes stored texts (BR-19).
- **Text people write:** request instructions stay as written under "Written by the family", converted between Uzbek scripts by LOC-02, never translated (BR-4; REQ-04 BR-12).

### 5.4 States and transitions
LOC-03 owns no machine and adds no state ([00 §5.5 RF-3]). Each locale text of a registered field carries one of LOC-01's translation statuses (LOC-01 §5.4), applied to content as follows:

| Status | Meaning for content | Becomes |
|---|---|---|
| `missing` | No text in this locale | `unreviewed` when typed, derived or imported without a reference; `approved` when imported with a reference, recorded from an official source or published by its author (BR-10, BR-11, BR-28) |
| `unreviewed` | Text without a valid review for its current text and source revision | `approved` once it holds the review kinds its entry needs (BR-9); re-derived and still `unreviewed` when its source changes and it is `derived`; `stale` when its source changes and a person typed or edited it |
| `approved` | Reviewed for its current text and source revision | `unreviewed` when its own text is edited; `stale` when its source changes |
| `stale` | Made from an older source revision; still shown where published | `unreviewed` or `approved` when updated or reviewed again; its former status when "No change in meaning" is confirmed (BR-8) |

Each text also carries a provenance marker: `typed`, `derived` (by LOC-02, unseen), `hand_edited` (derived, then edited), `imported`, `seeded` or `official`; CFG-04 adds `suggested` and `converted_2026` at V1. Unit readiness is computed, never stored or set by hand.

LOC-03 reads and never changes: owners' version states, such as CNT-01's proposed `content_version` (in `content_version.pending_review` and `content_version.scheduled` only uz-Cyrl and en may change, CNT-01 BR-13), CFG-07 change sets, CFG-02 catalogue versions and PRA-01 and PRA-03 versions; the `config_change` statuses CFG-03 proposes (`draft`, `pending_approval`, `scheduled`, `active`) for the `loc.content.*` parameters; `role_assignment.active` [02 §10.3], which every write and review needs, references already recorded surviving a later `role_assignment.expired` or `role_assignment.revoked`; and from V1 `event: draft → published` [02 §11.2], at which SHD-07 runs the readiness check on centre-written event texts.

### 5.5 Screens and key UI elements
- **E1 Locale panel** (inside every owner editor): one column or tab per locale in LOC-01 BR-4 order (uz-Latn, uz-Cyrl, ru, en; Karakalpak from V1) with "Required" or "Optional"; a status chip ("Missing", "Not reviewed", "Reviewed", "Check: source changed"); a marker ("Converted automatically", "Edited after conversion", "From official source", "Imported", "Seed"); a character counter; tokens as locked chips; "Show changes" with the source diff on `stale` texts; the actions "Derive Cyrillic" (or "Derive Latin"), "Mark reviewed", "Record external review" and, after a source edit, "No change in meaning"; warnings with "Acknowledge" and a reason. Errors name field, locale and rule ("ru: placeholder {date} missing").
- **E2 Unit readiness line:** "Ready in uz-Latn, uz-Cyrl, ru" or "Not ready: ru explanation missing; uz-Cyrl public text not reviewed", with the consequence for optional locales ("Russian readers will see this notice in O'zbekcha (lotin), marked").
- **E3 Preview:** every enabled locale, with fallback units marked and listed; owner previews reuse it (ONB-02 S5, PUB-03 S9, CNT-01).
- **E4 Content tab** (Localisation page; full for `platform_admin`, read-only for other M50 readers): coverage by owner, register group and locale (missing, check, not reviewed and overdue after `loc.unreviewed_max_days`, review-required not reviewed, acknowledged warnings) with "Open in owner editor"; centre-written content as counts per centre, a `centre_admin` seeing only its own; the read-only register; the content fallback log; export of the coverage list (references and statuses, never texts) as XLSX or UTF-8 CSV whose cells never start with a formula character. Empty: "Every required text is reviewed". Error: "Coverage could not be refreshed; showing the result of HH:MM".
- **E5 Reader marks:** "Shown in LANGUAGE" above a prose or legal unit in another locale, with the language's own name; "Converted automatically" on Cyrillic converted at render or derived and unreviewed; for a legal text missing in the reader's locale, "This text is not available in LANGUAGE. Shown in LANGUAGE." with a button per available locale.

## 6. Business rules

**Register and kinds**

- **BR-1 Scope.** A text is LOC-03 content when it is stored as data, read by people and kept per locale; every such field is in the register (BR-2). Interface strings shipped with releases are LOC-01 catalogue keys (LOC-01 BR-22) and personal names belong to LOC-02's person classes. Where another PRD calls a string "final through LOC-03", it means `approved` under BR-9, whichever store holds it: LOC-01 applies the same review rule to its catalogue (LOC-01 BR-23, BR-24).
- **BR-2 Register of translatable fields.** Each field has one entry with the attributes of section 7. The register changes only with releases, is read-only in the Admin Portal and is seeded with section 7's groups. A field outside it holds no per-locale text and never appears in files or coverage (CFG-04 BR-2). This answers CFG-04 OQ-4.
- **BR-3 Kinds.** `name`: proper names of places, facilities, organisations and countries. `label`: a one-line text naming a value (reason labels, badge and tier names, role, document-type and enumeration labels, category names). `prose`: sentences and paragraphs (explanations, guidance, descriptions, notices, articles, blocks, banners). `template`: a text with placeholders a feature fills at render (NTF-03 templates, REQ-04 card texts, GMA-03 notices). `legal`: a text people accept or are bound by (PRA-01, PRA-03), one unit with all its sections.
- **BR-4 Modes.** `reviewed`: written by platform staff; every required locale reaches its floor before publication (BR-12). `author_provided`: written by the organisation that owns the object about itself (a centre at MVP; hospital departments and organisations from V1); uz-Latn is required unless the owner requires more, and the author's published text counts as reviewed (BR-10). `official_source`: a locale transcribed from an official source and locked (BR-11). `as_written`: one text in the writer's language, never translated, derived or exported, shown under the owner's attribution label with LOC-02's view conversion (LOC-02 BR-23, BR-24; REQ-04 BR-12), with the writer's effective locale recorded so that the text declares its language. Only `official_source` may cover some locales of a field and not others (CTR-01 BR-5: uz-Latn and ru locked, uz-Cyrl `reviewed`).

**Locales**

- **BR-5 Required locales.** Unless the owner's PRD says otherwise, a field shown on donor surfaces requires uz-Latn, uz-Cyrl and ru, and a field shown only on staff surfaces requires the locales enabled there (`loc.enabled_locales.<surface>`, LOC-01 BR-1). Other enabled locales are optional; donor English and Karakalpak stay optional until LOC-04 makes an entry require them. uz-Latn is always required; an owner may narrow the set, never below it, and states why (CTR-01 BR-5 leaves en optional).
- **BR-6 Source locale and revisions.** Each field of a unit version has one source locale, chosen when the version is created: uz-Latn by default, ru for `reviewed` prose written first in Russian, uz-Cyrl for the official questions (CFG-02 BR-17). Each save of the source raises its revision, and every other text records the revision it was made from. A derived uz-Cyrl text follows uz-Latn and is `stale` whenever that uz-Latn text is.

**Statuses and review**

- **BR-7 Statuses.** Every text has one LOC-01 status and one marker (section 5.4). Owners may word them their own way ("Outdated" in CNT-01, the "Cyrillic reviewed" tick in CNT-02) but store and report these values; CNT-01's `outdated` is `stale`. This settles CFG-04 OQ-5 and answers CFG-07 Q-6 and LOC-01 OQ-1.
- **BR-8 Source changes.** When a source text changes, every other text based on an older revision becomes `stale` and shows the diff, except that a `derived` text not yet approved is re-derived and stays `unreviewed` (LOC-02 BR-19); typed, hand-edited and approved texts are never overwritten. The editor may declare the edit "No change in meaning" (spelling, punctuation, formatting): the other texts keep their status once another holder of the field's edit right (the owner's checker where it has one) confirms it in the diff, and count as `stale` until then. The declaration is not offered on entries whose review kinds include `legal` or `medical`.
- **BR-9 Review and approval.** A text is `approved` when its references cover its current text and source revision for every kind its entry requires: always `language`, plus `legal` (PRA-01, PRA-03, CNT-01's legal categories) or `medical` (CFG-02, CNT-01's medical categories, CFG-01 donor texts from V1), including the RBTC approval of questionnaire translations (R-QST-09 [01 §7.1]). A reference is recorded (a) by "Mark reviewed" from an account holding the field's edit right in `role_assignment.active`, ticking the locales reviewed; (b) by such an editor for an external review, with kind, organisation (2-120 characters), reviewer name (2-120), date (not in the future, Asia/Tashkent) and an optional signed document; or (c) by the owner's own review step where its PRD maps it: CNT-01's recorded reviews for uz-Latn and ru and its proofread for uz-Cyrl (CNT-01 BR-11, BR-12), the "Cyrillic reviewed" tick (CNT-02 BR-3; CNT-03 from V1), CFG-02's sign-off (CFG-02 BR-6). Nobody reviews a text they typed, derived, edited or imported in its current revision (as CFG-04 BR-13), and a review is refused when the text changed after the reviewer opened it: "Text changed; review again".
- **BR-10 Author-provided texts.** The owning organisation reviews its own words: a text typed or kept by an editor of the object becomes `approved` when the owner publishes it, with a `language` reference naming the organisation. A `derived` uz-Cyrl text nobody kept stays `unreviewed`, may be published and is marked "Converted automatically" (ONB-02 BR-4 (c)).
- **BR-11 Official-source texts.** A locale locked to an official source (CTR-01 BR-5's names; the official uz-Cyrl questions of Ministry of Health Regulation 2556 (registered 15.01.2014, amended 2016 and 2022) App. 1, CFG-02 BR-17) is `approved` when the owner records the source in the change. It is never derived, translated, suggested or imported from translator files, and never changes with the display orthography (BR-19).

**Readiness and publication**

- **BR-12 Readiness check.** Owners run it on save (for information), at submission and again at the publication commit. A unit version is ready when, in every required locale, each field of the unit and of each embedded unit has text; is at its floor, which is `approved`, or `unreviewed` with an acknowledgement of 10-300 characters where the entry allows it (as GMA-01 BR-19 does for descriptions) but never for `legal` entries, entries with `legal` or `medical` review kinds or official-source locks; is neither `stale` nor awaiting a "No change in meaning" confirmation; and passes BR-14 to BR-17. `file_route` entries use LOC-01 BR-25's floor instead. Failures are named by field, locale and rule. There is no override.
- **BR-13 Owners publish.** LOC-03 publishes nothing; effective dates, makers and checkers, scheduling and rollback stay with the owner. A published version keeps the required locales it was published under: a locale required later shows as a coverage gap, never unpublishes it and never counts as a runtime gap (BR-23). Owners of `reviewed` content offer a translation-only change (non-source locales only) that keeps the source texts' references: CNT-01 BR-13's version equal to its base, a CFG-07 change set and, from V1, CFG-04's "Translation FILE-ID" versions (CFG-04 BR-9).

**Text rules**

- **BR-14 Tokens and parity.** The entry lists the tokens a field accepts: typed placeholders (`{centre}`, `{date}`), CNT-01's value, amount, contact, block, link and call-to-action tokens (CNT-01 BR-3 to BR-5), and image references with per-locale alt text. All locales of a unit carry exactly the same placeholders, value and amount tokens, block keys, link targets, contact tokens and calls to action, in any order; anchor and alt texts are translated. A token with letters attached ("{centre}ga") is refused (LOC-01 BR-24). Digits that differ between the locales of a unit warn "Numbers differ: 3 in uz-Latn, 6 in ru" until acknowledged. Derivation copies tokens unchanged (LOC-02 BR-20).
- **BR-15 Format and length.** Formats: `line` (one line, no formatting), `text` (paragraph breaks) and `rich` (paragraphs, two heading levels, lists, bold and link tokens; pasted formatting is stripped and no markup is stored). Limits count characters as shown, o' and g' as one, and apply to every locale unless the entry sets a per-locale limit. A field with counts holds one text per plural category of its locale (LOC-01 BR-17); a missing category is a missing text. Images carry no words, digits excepted (as GMA-01 BR-21), unless the owner registers a per-locale image field.
- **BR-16 Letters and script.** uz-Latn is normalised under LOC-01 BR-20 and stored in 1995 spelling; until LOC-01's orthography table is approved, a letter found only in the 2026 alphabet is refused with "Write in 1995 spelling until the table is approved" (CFG-04 BR-23 converts it from V1). A word mixing Latin and Cyrillic letters is refused, words being split at hyphens ("Rh-фактор" passes), and so are invisible and direction-control characters. Two warnings need an acknowledgement that the owner's checker sees: more than `loc.content.wrong_script_warn_percent` of a text's letters in the wrong alphabet for its locale ("This looks like the wrong alphabet"), and a prose text identical to another locale's ("Same as the uz-Latn text").
- **BR-17 Contacts and personal data.** In `reviewed`, `official_source` and `template` texts, phone numbers, emails, @handles and web addresses outside `loc.contact_allowlist` are refused; contacts enter as tokens (CNT-01 BR-5). Registered content holds no personal data unless its entry is flagged, and no MVP entry is. Owners keep their own wording checks (CFG-07 BR-7, GMA-01 BR-20, CNT-01 BR-6, SAF-05 on centre text) and, from V1, CFG-04's glossary warnings (CFG-04 BR-19).

**Derivation and alphabet**

- **BR-18 Deriving the other script.** Editors of entries that allow it offer "Derive Cyrillic" and, where the source is uz-Cyrl, "Derive Latin", in LOC-02's content mode (LOC-02 BR-19 to BR-21). A derived text is `unreviewed` and marked `derived`; derivation never approves; Russian and English are never derived. `name` and `author_provided` fields derive uz-Cyrl on save when it is empty.
- **BR-19 Display orthography.** uz-Latn content is shown through `loc.uz_latn.display_orthography` (LOC-01 BR-21) when its entry says `convert`, the default; this answers CNT-01 question 7. Entries set to `as_stored` never change on screen: legal texts, official-source locales, names their owners maintain (SHD-01, CTR-01, SHD-03, HOS-01) and texts placed in issued documents (PUB-10). When the display switches, each owner with published `convert` units gets one proofreading Task listing them (LOC-01 section 9).

**Rendering**

- **BR-20 Resolving a unit.** A unit is the set of fields that render together, as the owner declares: a reason code's person-facing texts; a badge level's name, "how to earn" line, description and alt text; an article's title, summary, body and embedded blocks; a notice's title and text, any added free text being its own unit. A unit renders in the reader's effective locale (LOC-01 BR-4; `staff_language` on staff surfaces) when every field of it and of its embedded units that has published text in any locale has published text there; otherwise the whole unit moves along its policy: (a) `chain`, for labels, prose and templates: `loc.fallback_chain.<locale>`, a uz-Latn step for a uz-Cyrl reader, or the reverse, being converted at render (LOC-02 BR-22 (a)); (b) `script_preserving`, for names: `loc.content.name_fallback_chain.<locale>`, so that Russian readers get Cyrillic and English readers Latin, as SHD-01 BR-4 does for mahallas; (c) `strict`, for legal texts: the text and its acceptance controls render whole in the first chain locale with an approved text, with the E5 notice and a choice of available locales, and PRA-01 and PRA-03 record the locale accepted. Fallback never crosses fields: a missing person-facing text never borrows a staff label, guidance or note of the same object, and the owner's generic wording applies (CFG-07 BR-8; CFG-02 BR-15 for class B and C reasons). A unit with no text anywhere in its chain is left out under the owner's empty state, never shown blank or as a key (LOC-01 BR-26).
- **BR-21 No mixed-language pages.** The public never sees a mixed-language page, which means: (1) no unit renders with fields from two locales; (2) every unit shown in a locale other than the page's carries its mark and declares its language for assistive technology (BR-22; LOC-01 BR-27); (3) a `reviewed` unit falls back for a locale it required at publication only as a logged gap (BR-23); (4) a message is one unit and falls back whole, unmarked (LOC-01 BR-11; CFG-07 BR-6); (5) `as_written` text appears only under its owner's attribution label. Interface strings around units follow LOC-01 BR-2 and BR-26.
- **BR-22 Marks and indexing.** On pages, in the mini app, on printouts and in documents, a prose or legal unit in another locale carries "Shown in LANGUAGE" in the page's locale with the language's own name (as PUB-03 BR-4 and APT-01 apply it); Cyrillic prose from a derived unreviewed text or converted at render carries "Converted automatically". Names, labels and messages carry no mark. A page whose main unit renders in a fallback locale is not indexed at that locale's address and is left out of its alternates (LOC-01 BR-10); PUB-02, PUB-03 and REQ-04 apply this.
- **BR-23 Runtime gaps.** Every fallback is logged without personal data (section 7) for `loc.fallback_log_days`. When more than `loc.content.fallback_alert_units_per_hour` distinct `reviewed` units fall back on one surface within an hour for a locale they required at publication, `platform_admin` holders get one alert. Variables are formatted by LOC-01 BR-15 to BR-18 and LOC-02 BR-22 (b); a missing value makes the owner show its empty or error state.
- **BR-24 Composition.** Sentences are whole per-locale templates with placeholders and plural forms, never separately translated fragments joined together or a value with a suffix or case attached (LOC-01 BR-17, BR-27). Structured objects (a request card, a need level, an earned badge) render from their fields through such templates, so that readers of every locale get the same facts (REQ-04 BR-13).
- **BR-25 Channels.** Bot and email messages embed units through NTF-03 at send time in the message's language (LOC-01 BR-11). SMS embed only `line` and `text` fields whose entry allows SMS, in their SMS-safe form (CFG-05 BR-8; LOC-01 BR-12), never `rich` fields (CNT-01 BR-24). Printouts and documents use the document's language (LOC-01 BR-13) with the fallback and marks of pages.

**Editors, coverage, imports and seeds**

- **BR-26 What editors see.** Every owner editor of a registered field shows E1 and E2, including the consequence for readers of optional locales; owners may restyle them but never drop a status, marker, failure or consequence.
- **BR-27 Coverage and Tasks.** E4 counts and lists, per owner, register group, locale and status: missing, `stale`, `unreviewed` older than `loc.unreviewed_max_days`, review-required texts not approved, acknowledged warnings and recent fallbacks. A source change that makes required texts of a published or submitted unit `stale` creates one Task for the owner's editors per unit version, naming the locales. Each Monday at 09:00 Asia/Tashkent a digest per owner goes to `platform_admin` holders and, for legal texts, to `compliance_officer` holders. From V1 CFG-04's views replace E4 (CFG-04 BR-15).
- **BR-28 Imports.** Every import of content texts (go-live seeds; CNT-01 files under CNT-01 BR-9; PRA-01 and PRA-03 legal files; CFG-04 files from V1) applies LOC-01 BR-24's row checks and BR-14 to BR-17. Structured units (CNT-01 tokens, blocks and links; PRA-01 sections) import whole or not at all. Rows import as `approved` with a review reference for the current source revision, `stale` if the source changed after export, otherwise `unreviewed`, marked `imported` or `seeded`; a later import wins per row. `author_provided`, `as_written`, official-source-locked and personal-data entries are never exported or imported through translator files.
- **BR-29 Seeds and labels kept by file.** Content seeded before its editor exists ([00 §2.15 Seeded configuration]) carries its statuses and references. Working terms of the foundation documents seed as `unreviewed` until native-speaker review and, for (legal) terms, legal review ([00 §1.4]; [00 §6.1] UV-1), so owners' readiness and CFG-06's regional readiness list them before go-live. `file_route` entries are their own key groups of LOC-01's catalogue, published under LOC-01 BR-22, BR-24 and BR-25 until CFG-04 edits them (CFG-04 BR-7). Wording questions left to LOC-03 (GAM-02 Q-3, GAM-07 Q-5, GMA-01 Q-8, GMA-03 Q-8, BOT-06 OQ-7) are settled by that review and, from V1, kept as CFG-04 glossary entries (CFG-04 BR-21).

**Rights and audit**

- **BR-30 Rights.** LOC-03 grants nothing: writing, deriving, reviewing and acknowledging need the owner's edit right ([00 §4.6]: M50 for CFG-02, CFG-03, CFG-07 and the reference data of SHD-01 and SHD-03; M51 for CFG-05; M52 for GMA-01 to GMA-03; M55 for CNT-01 and CNT-02; M56 for PRA-01 and PRA-03; M38 for ONB-02 and ONB-03; M39 for CTR-01; M41 for HOS-01), an accepted undertaking and a second factor, checked at commit ([00 §4.7 SG-4, SG-5, SG-6]). E4 follows M50: `platform_admin` full; `centre_admin` (own centre's counts), `centre_physician`, `super_admin` and `compliance_officer` read, without export.
- **BR-31 Audit.** PRV-03 records every text save with before and after values, status change, derivation, review reference, acknowledgement, "No change in meaning" declaration and confirmation, coverage export, import with row results and register release.

**Configurable parameters** (new names proposed for [02 §16] under [00 §5.5 RF-2], OQ-2; seeded at deployment; changed through CFG-03's `config_change` under LOC-01 BR-25; edited in CFG-04 from V1)

| Parameter | Default | Who can change |
|---|---|---|
| `loc.content.name_fallback_chain.<locale>` | uz-Latn → uz-Cyrl (converted) → ru → en; uz-Cyrl → uz-Latn (converted) → ru → en; ru → uz-Cyrl → uz-Latn (converted) → en; en → uz-Latn → uz-Cyrl (converted) → ru | `platform_admin` with a second approver |
| `loc.content.fallback_alert_units_per_hour` | 10 | Same |
| `loc.content.wrong_script_warn_percent` | 50 | Same |
| Read from LOC-01: `loc.fallback_chain.<locale>`, `loc.enabled_locales.<surface>`, `loc.uz_latn.display_orthography`, `loc.contact_allowlist`, `loc.unreviewed_max_days`, `loc.fallback_log_days` | As LOC-01 | As LOC-01 |

## 7. Data

| Field | Type | Required | Validation / allowed values | Notes (PII? visible to whom?) |
|---|---|---|---|---|
| Register entry | Key; owner; object and field; kind; mode per locale; store (`owner_editor`, `file_route`); surfaces; required and optional locales; source locale; unit key and embedded units; format; minimum, maximum and optional per-locale maximum length; plural flag; tokens; review kinds; floor and whether acknowledgement is allowed; fallback policy; orthography display (`convert`, `as_stored`); derivation (none, to Cyrillic, to Latin); SMS, export and personal-data flags; import consequence message; releases added and retired | Yes, except retired | Key `owner.object.field` of lowercase letters, digits, dots and underscores, up to 80, never reused; consequence message up to 200 characters per locale | Not personal; M50 readers |
| Locale text | Unit reference (owner, object, owner version, unit key); register key; locale; plural category; text; status; marker; revision; based-on source revision; last change (account, or organisation and account for author content), time and channel | One per field, locale and plural category | BR-7 to BR-17 | Public once published unless the owner says otherwise; the editor's identity is staff data |
| Review reference | Kind (`language`, `legal`, `medical`); reviewer account, or organisation (2-120) and name (2-120), or the owning organisation (BR-10); date, not in the future; optional signed document (PDF, JPG or PNG up to 10 MB, stored once the uploader confirms it shows nobody else's personal data, as CFG-04 BR-12); texts covered with revisions; recorder and time | For `approved` | BR-9 | Names are personal; `platform_admin`, `compliance_officer`, the owner's editors |
| Acknowledgement | Rule (unreviewed floor, numbers differ, wrong alphabet, same text); reason (10-300); account; time | Where BR-12, BR-14 or BR-16 ask | — | Staff data; shown to the owner's checker |
| "No change in meaning" record | Source revision; declarer; confirmer; times | On declaration | Confirmer is not the declarer | Staff data |
| Language of written text | Writer's effective locale at writing, or "unknown" | For `as_written` fields | LOC-01 locales | Part of the owner's record |
| Content fallback log entry | Register key, unit reference, requested and rendered locale, surface, policy, marked, gap flag, time | Per fallback | — | No personal data; kept `loc.fallback_log_days` |
| Coverage snapshot | Daily counts per owner, group, locale and status | System | — | No personal data; analytics |

**Register groups at MVP.** The owner's PRD is authoritative for each group's locales, limits and reviews; this table seeds the register.

| Group | Owner and rule | Kind | Mode | Store | Notes |
|---|---|---|---|---|---|
| Message templates | NTF-03; CFG-05 BR-8, BR-14, BR-29 | `template` | `reviewed` | `owner_editor` | Whole-message fallback |
| Reason-code texts | CFG-07 BR-5 to BR-8 | `label`, `prose` | `reviewed` | `owner_editor` | One unit per code and audience |
| Deferral and questionnaire texts | CFG-02 BR-6, BR-15, BR-17 | `label`, `prose` | `reviewed` with `medical`; official questions `official_source` in uz-Cyrl | `owner_editor` | Official text `as_stored` |
| Reference-data names (donation types, products, holidays, constants) | CFG-03; SHD-03 | `label`, `name` | `reviewed` | `owner_editor` | ru typed |
| Geography names | SHD-01 BR-4 | `name` | `reviewed`, seeded from [03 §3] | `owner_editor` | `script_preserving`; `as_stored` |
| Centre registry names | CTR-01 BR-5 | `name` | uz-Latn and ru `official_source`; uz-Cyrl `reviewed` | `owner_editor` | `script_preserving`; `as_stored` |
| Centre and site names, addresses, landmarks | ONB-02 BR-4, BR-5; ONB-03 | `name` | `author_provided` | `owner_editor` | `script_preserving` |
| Centre notices and texts | ONB-02 BR-4 (d), BR-15, BR-16 | `prose` | `author_provided`; closure reason text from CFG-07 | `owner_editor` | Marked fallback |
| Hospital and department names | HOS-01 (proposed, OQ-8) | `name` | As CTR-01 | `owner_editor` | `script_preserving`; `as_stored` |
| Badge texts | GMA-01 BR-19, BR-21 | `label`, `prose` | `reviewed`; descriptions may be unreviewed with acknowledgement | `owner_editor` | Alt text in the unit |
| Tier names; leaderboard titles and notices | GMA-02, GAM-02; GMA-03 | `label`, `template` | `reviewed` | `owner_editor` | — |
| Knowledge base: items, blocks, categories | CNT-01 BR-2, BR-8, BR-9, BR-24 | `prose` (`rich`), `label` | `reviewed` with the category's reviews | `owner_editor`; CNT-01 files | Embedded blocks count |
| Banners and announcements | CNT-02 BR-3 | `prose` | `reviewed` | `owner_editor` | — |
| Legal texts, agreements and undertakings | PRA-01 BR-8; PRA-03 BR-6 | `legal` | `reviewed` with `legal` | `owner_editor`; legal files | `strict`; `as_stored` |
| Request-card and output texts | REQ-04 BR-13, BR-19 | `template` | `reviewed` | `file_route` | — |
| Role, designation and refusal-reason names; identity-document types | ACC-07; ACC-03 BR-5 | `label` | `reviewed`, review-required | `file_route` | Role keys never translated |
| Lifecycle state display names | Machine owners [02 §2.1] | `label` | `reviewed` | `file_route` | Display names of [02] |
| Staff enumeration labels | DNR-09; USR-01 | `label` | `reviewed` | `file_route` | en required |
| Requester and donor writing | REQ-01 and REQ-03 shown by REQ-04 BR-12; DPR-08 aliases | `prose`, `name` | `as_written` | The owner's record | Under "Written by the family" |

**From V1 and V2**, added by their owners' releases: rule-profile donor texts (CFG-01, `reviewed` with `medical`); national campaign calendar texts (CNT-03); partner offers (GRW-06); referral contest, share and volunteer texts (GMA-07, GRW-01, DRV-08); typing-event texts (DRV-07); country names (ELG-03, `name`); OPS-01 and ANA-01 labels; centre-written event texts (SHD-07, SCH-05, `author_provided`, checked at `event: draft → published`); department request templates (HOS-03, `author_provided`); organisation profiles (ACC-09, `author_provided`, proposed); virtual campaign and donor-created event texts and team names (GRW-04, GRW-05, GRW-02, `as_written`); at V2 PUB-09 list titles and notes and BOT-06 keywords.

**Reference data read:** LOC-01 locales, surfaces, fallback chains, plural rules and language self-names; LOC-02 conversion; CNT-01 token kinds; `loc.contact_allowlist`.

## 8. Edge cases and error handling

| # | Scenario | Expected behaviour / business handling |
|---|---|---|
| 1 | Two editors save the same text; a reviewer marks a text changed since they opened it | Later save refused: "Changed by NAME at HH:MM; reload" ([02 R-4]); review refused: "Text changed; review again" (BR-9) |
| 2 | An author tries to mark their own text reviewed, or a reviewer edits a word first | Refused for that revision; E1 shows "Needs another reviewer"; an external review can be recorded when no other editor is active (BR-9) |
| 3 | A reviewer's assignment ends after reviewing | References stand; new reviews need `role_assignment.active` (5.4) |
| 4 | The source changes while ru is in review; "No change in meaning" unconfirmed at submission or offered on a PRA-01 text | ru `stale` and the review refused; readiness fails until confirmed; not offered on legal texts (BR-8, BR-12) |
| 5 | A translator pastes the uz-Latn text into the ru field | "Same as the uz-Latn text" and wrong-alphabet warnings; the acknowledgement reaches the checker (BR-16) |
| 6 | A placeholder dropped or renamed; "{centre}ga"; "3 oy" against "6 месяцев" | Refused, naming the token; numbers warn until acknowledged (BR-14) |
| 7 | A translation adds a phone number, handle or unlisted link; a formula cell in an import file | Refused and audited (BR-17; LOC-01 BR-24) |
| 8 | Zero-width or direction-control characters; a Cyrillic "а" in a Latin word; 2026-only letters before the table is approved | Refused (BR-16) |
| 9 | The ru text exceeds the limit while uz-Latn fits; a Russian "few" plural form is missing | Refused, naming ru and the limit; the missing form counts as missing (BR-15) |
| 10 | The display switches to 2026 while units await review | Screens change; stored texts, reviews, legal texts and official names do not; proofreading Tasks (BR-19) |
| 11 | A `reviewed` unit lacks a required locale at runtime (data repair, faulty seed) | Whole-unit fallback, marked on pages, logged as a gap; alert above the threshold (BR-20, BR-23) |
| 12 | LOC-04 makes Karakalpak required for badge names | Published badges stay live; gaps in E4, not alerts; new versions need Karakalpak (BR-13) |
| 13 | An embedded block lacks en while its article has en | The article falls back whole, marked (BR-20) |
| 14 | A message's template exists in the locale but an embedded reason label does not | The whole message goes in the next chain locale, unmarked (BR-21) |
| 15 | A class B deferral has no personal reason text | The donor gets the [00 §5.1] wording, never the staff label or guidance (BR-20) |
| 16 | The staff undertaking is missing in en for an en staff member | The whole undertaking with its controls in ru, with the notice; PRA-03 records ru (BR-20 (c)) |
| 17 | A centre notice exists only in uz-Latn | ru: the whole notice in uz-Latn, marked; uz-Cyrl: derived Cyrillic, "Converted automatically" (BR-10, BR-22) |
| 18 | A closure notice's optional added text exists only in uz-Latn | Fixed title and CFG-07 reason in the reader's locale; the added text as its own marked unit (BR-20) |
| 19 | A mahalla name exists only in uz-Latn and uz-Cyrl | ru readers see uz-Cyrl, en readers uz-Latn, unmarked (BR-20 (b)) |
| 20 | LOC-02 conversion fails at render | The unit shows in uz-Latn marked "Shown in O'zbekcha (lotin)", never blank (BR-20, BR-22) |
| 21 | An `/en/` article address whose article has no en | The chain-locale article, marked; `/en/` not indexed and left out of alternates (BR-22) |
| 22 | An import row exported before a source change; a row for an ONB-02 notice; an altered token in one CNT-01 block | `stale`; refused as not exportable; the whole article refused while other items import (BR-28) |
| 23 | Seeded working terms still `unreviewed` at go-live | Owners' readiness and CFG-06's regional readiness list them; nothing needing `approved` publishes (BR-29) |
| 24 | A release retires a field, or adds a required field to existing objects | Retired texts stay read-only in history and no longer render; published versions render without the new field, new versions need it, E4 counts the gaps (BR-2, BR-13) |
| 25 | Coverage cannot be computed | E4 shows the last result with its time; Tasks and readiness are unaffected (5.5) |
| 26 | A Telegram-only donor on a shared phone reads a marked centre notice in the mini app | Same marks as on the web; nothing beyond a public page is shown (BR-22) |

**Offline and low-literacy.** OL-1: offline, loaded content keeps its language and marks, and printed notices and sheets carry their own language. OL-2: without a smartphone, the desk prints documents and notices in the person's language (LOC-01 BR-13; ONB-02 BR-15). OL-3: a shared phone shows nothing more than a public page. OL-4: marks name the language in words, never with a flag or code. OL-5: uz-Latn, uz-Cyrl and ru at MVP, Karakalpak and donor English from V1 (LOC-04), SMS in GSM-7 Latin unless Cyrillic was chosen. OL-6: a fallback unit costs no extra download; marks are text.

**Degraded connection and paper fallback** (centre editors, [00 §5.3]):

| Step | Degraded | Offline or platform unavailable | Paper fallback | Back-entry and reconciliation |
|---|---|---|---|---|
| Write or publish a centre notice or text | "Saved" only once confirmed, else "Not saved, retry" ([00 §5.3 DP-1]) | Not available | A printed notice at the site (ONB-02 BR-15 (f)) | Typed and published when back online; nothing is queued silently |

## 9. Notifications and integrations

| Message | Trigger | Recipient | Class | T or B | Channels | Timing and notes |
|---|---|---|---|---|---|---|
| Translations to update | A source change makes required texts of a published or submitted unit `stale` (BR-27) | The owner's editors: `platform_admin`, `compliance_officer` for legal texts, the centre's `centre_admin` for its own texts | `personal` | T | Admin Portal or Blood Center Portal Task; Telegram (staff bot for centre staff, ONB-06) | Once per unit version; names owner, unit and locales, never texts |
| Weekly content digest | Monday 09:00 Asia/Tashkent | `platform_admin`; `compliance_officer` for legal texts | `personal` | T | Task list; Telegram | Counts of missing, stale and overdue texts per owner, with links; skipped when empty |
| Content fallback alert | BR-23 threshold | `platform_admin` holders | `personal` | T | Admin Portal Task; Telegram | At most one per surface per hour |
| Proofreading Task | Display orthography switched (BR-19) | Each owner's editors | `personal` | T | Task | Once per owner, listing its units |
| Register release report | A release changes the register | `platform_admin` holders | `personal` | T | Task | Entries added and retired; units now below a new requirement |

None carries health content or personal data, counts against the contact budget (SHD-08) or reaches donors; the [02 §15] cascades override them ([00 §5.1 MS-6]); staff messages use `staff_language` (LOC-01 BR-11). **Calls:** LOC-01 (locales, chains, statuses, catalogue route, orthography), LOC-02 (derivation, conversion), CFG-03 (`config_change`), CFG-05 (SMS-safe form), NTF-01 and NTF-03 (Tasks, embedding), ACC-07 (rights), PRV-03 (audit). **Called by:** the owners of section 7; PUB-01 to PUB-04, PUB-10, APT-01, REQ-04, BOT-01, BOT-04 and ONB-06 when rendering; CFG-06 (readiness); from V1 CFG-04, LOC-04 and SHD-07.

## 10. Permissions and privacy

- **Rights.** BR-30; readers see published content under [00 §4.6 M01], drafts and statuses only within the owner's rights, E4 under M50.
- **No donor, patient or health data.** Registered content is general text about the service: deferral copy and articles describe rules, not a person, so the texts themselves do not engage Health Law 265-I Art. 45. A text shown to a person takes the sensitivity class of the message or screen that carries it ([00 §5.1]); LOC-03 never changes a class, and BR-20's no-crossing rule keeps a fallback from exposing more detailed medical wording.

| Data | Kind | Legal basis and operator ([00 §5.4 LC-8]) | Retention |
|---|---|---|---|
| Texts, statuses, register, fallback log, coverage | Not personal | — | Texts while any record or document cites their version; the log for `loc.fallback_log_days` |
| Staff identities on saves, reviews, acknowledgements and declarations | Staff ordinary personal data | The staff role's contract and undertaking (ACC-08, PRA-03); operator: the platform (`OD-14` default) | As the audit trail (PRV-03; PRV-04 schedule from V1); pseudonymised after `account.deleted` [02 §10.1] (ACC-06) |
| External reviewers' names and signed documents | Ordinary personal data | The review contract or the RBTC's written nomination, on the contract ground of Personal Data Law ZRU-547 (2019) (Art. 18 per the research, (unverified)); operator: the platform | As long as the version they cover |
| Language of `as_written` text | Part of the owner's record | The record's basis and operator (REQ-01, PRV-05) | The record's retention |

- **Transfers.** No text goes to an outside translation or conversion service (LOC-02 BR-28), so no transfer notice under ZRU-547 Art. 31 arises.
- **Audit (PRV-03).** As BR-31.

## 11. Localization and regional notes

- uz-Latn is the default and always required; uz-Cyrl is derived, then proofread wherever review is required, so that pitfalls such as Is'hoq never reach readers [03 §8]; Russian is typed by native speakers with the service terms ([00 §5.6 WR-4]) and never derived; English serves staff at MVP; Karakalpak and donor English arrive with LOC-04 (V1).
- Script is the reader's choice (LOC-01 BR-5); names fall back script-preserving, Cyrillic for Russian readers and Latin for English ones.
- Content is stored in 1995 spelling; the 2026 display (LOC-01 BR-21, [03 U9]) never changes legal texts, official names or issued documents. Legal texts state that the uz-Latn text prevails (PRA-01 BR-8); whether documents must always carry Uzbek is LOC-01 OQ-9 (unverified).
- Marks use a label form that takes no Uzbek suffix or Russian case (LOC-01 BR-27). Working terms (unverified, [00 §6.1] UV-1): "Shown in LANGUAGE" (Matn tili: LANGUAGE / Язык текста: LANGUAGE); "Converted automatically" (Avtomatik o'girilgan / Преобразовано автоматически); "Check: source changed" (Tekshiring: asl matn o'zgardi / Проверьте: исходный текст изменён); "Mark reviewed" (Tekshirildi deb belgilash / Отметить как проверенное).
- Dates are DD.MM.YYYY and times Asia/Tashkent ([00 §5.6 WR-7]).

## 12. Analytics and success metrics

Events carry no text, name or account identifier: `content_text_saved` (register key, locale, marker, status before and after), `content_review_recorded` (kind, internal or external, locales), `content_readiness_checked` (owner, result, failures by rule), `content_warning_acknowledged` (rule), `content_fallback_rendered` (register key, kind, requested and rendered locale, surface, marked, gap) and `content_import_row` (result).

KPIs: G1 to G5 as stated in section 2; median and 90th-percentile time from a source change to re-approval per owner; the share of derived uz-Cyrl texts approved without edits (shared with LOC-02 G2); marked-fallback impressions per locale and owner, which prioritise translation of centre texts and LOC-04's launch lists; the share of centre notices with a Russian text.

## 13. Acceptance criteria

1. **AC-1 (BR-1, BR-2)** Given the MVP release, then E4 lists every group of section 7 with owner, kind, mode, store and required locales, and a field outside the register has no locale columns and appears in no file or count.
2. **AC-2 (BR-5)** Given a CFG-07 explanation and a CFG-07 staff label, then the explanation requires uz-Latn, uz-Cyrl and ru with en optional, the staff label also requires en, and Karakalpak is absent before LOC-04.
3. **AC-3 (BR-6, BR-8)** Given ru approved on uz-Latn revision 3, when revision 4 is saved, then ru is `stale` with the diff, a derived unreviewed uz-Cyrl text is re-derived as `unreviewed`, a hand-edited one is kept as `stale`, and the unit is not ready.
4. **AC-4 (BR-8, edge 4)** Given a comma fix declared "No change in meaning", then ru counts as `stale` until another editor confirms in the diff and is `approved` again afterwards; PRA-01 texts never offer the declaration.
5. **AC-5 (BR-9, edges 1, 2)** Given A typed ru, then A's "Mark reviewed" is refused; B's marks make uz-Latn, uz-Cyrl and ru `approved` with references naming B and the source revision; B's review of a text B edited, or one A changed after B opened it, is refused; the later of two simultaneous saves gets "Changed by NAME at HH:MM; reload".
6. **AC-6 (BR-9)** Given an external review dated tomorrow, then it is refused; dated today with organisation and reviewer, the covered texts become `approved`; a signed document is stored only after the uploader's confirmation.
7. **AC-7 (BR-7, BR-9)** Given a derived uz-Cyrl CNT-02 headline, when a second administrator ticks "Cyrillic reviewed", then it is `approved`, and a later uz-Latn edit makes it `stale`, clearing the tick as CNT-02 BR-3 requires; a CNT-01 text shown as "Outdated" counts as `stale` in E4.
8. **AC-8 (BR-10, edge 17)** Given a `centre_admin` publishes a uz-Latn-only notice, then uz-Latn is `approved` naming the centre, uz-Cyrl is derived and published `unreviewed` and ru is `missing`; ru readers get the whole notice in uz-Latn under "Shown in O'zbekcha (lotin)", uz-Cyrl readers the Cyrillic text with "Converted automatically".
9. **AC-9 (BR-11)** Given CTR-01's ru name locked to its source, then nothing derives into it, an import row for it is refused, a change needs a recorded source and the 2026 display leaves it unchanged; the official uz-Cyrl questions offer only "Derive Latin".
10. **AC-10 (BR-12)** Given a badge level with an approved name and an unreviewed, acknowledged description, then it is ready; with an unreviewed name it fails, naming "name, uz-Cyrl: not reviewed"; an acknowledged unreviewed PRA-01 text still fails.
11. **AC-11 (BR-12, BR-13, edge 4)** Given a CFG-07 change set ready at submission, when its uz-Latn source is edited before the checker approves, then the publication commit is refused, naming ru and uz-Cyrl, and nothing takes effect.
12. **AC-12 (BR-13, edge 12)** Given badges published in four locales, when LOC-04's release makes Karakalpak required for badge names, then they stay live as gaps in E4, Karakalpak readers get the chain fallback without an alert, and a new version is not ready without Karakalpak.
13. **AC-13 (BR-13)** Given a published badge without en, when en is added as a translation-only change, then the other locales' references stay valid and only en needs review.
14. **AC-14 (BR-14, edge 6)** Given a uz-Latn text with `{date}`, then ru texts without it, with `{data}` or with "{centre}ga" are refused, naming the token; "3 oy" against "6 месяцев" warns until acknowledged; a CNT-01 ru body missing a link target is refused.
15. **AC-15 (BR-15, edge 9)** Given a 40-character label limit, then a 41-character ru label is refused, naming ru and 40, a 38-character uz-Latn label with two o' passes, a ru count string without its "few" form is `missing`, and pasted colour formatting in a `text` field is stripped.
16. **AC-16 (BR-16, edges 5, 8)** Given "Rh-фактор" in ru, then it is accepted; "Mаrkaz" with a Cyrillic а, a zero-width space and, before the table is approved, a 2026-only letter are refused; an 80% Latin ru text and a ru text equal to the uz-Latn one warn until acknowledged, and the checker sees the reason.
17. **AC-17 (BR-17, edge 7)** Given a translation containing "+998 90 123 45 67", "@somebot" or a web address outside `loc.contact_allowlist`, then it is refused; a CNT-01 contact token is accepted.
18. **AC-18 (BR-18)** Given a uz-Latn text with `{centre}` and "litseyda", when "Derive Cyrillic" runs, then uz-Cyrl is `unreviewed`, marked derived, with `{centre}` unchanged and "лицейда"; nothing derives into ru or en; a site name saved with an empty uz-Cyrl form gets a derived one.
19. **AC-19 (BR-19, edge 10)** Given the display switched to 2026, then a CNT-01 article shows 2026 spelling with its stored text and approvals unchanged, a PRA-01 text, a CTR-01 name, the official questions and a PUB-10 document do not change, and each owner with converted units gets one proofreading Task.
20. **AC-20 (BR-20)** Given a badge without an en name and an en staff reader, then name, "how to earn" line, description and alt text all render in ru, never the name in ru and the rest in en; a uz-Cyrl reader of a uz-Latn-only prose unit gets it converted, marked "Converted automatically".
21. **AC-21 (BR-3, BR-20, edge 19)** Given a mahalla named only in uz-Latn and uz-Cyrl, then ru readers see uz-Cyrl and en readers uz-Latn, unmarked.
22. **AC-22 (BR-20, edge 16)** Given the platform staff undertaking in uz-Latn and ru only, then an en staff member gets the whole undertaking with its controls in ru, with the notice and a uz-Latn button, and PRA-03 records the locale accepted.
23. **AC-23 (BR-20, edges 15, 18)** Given a class B deferral, then the donor sees the [00 §5.1] wording, never the staff label or guidance; given a closure notice whose added text is uz-Latn only, then ru readers see the fixed title and CFG-07 reason in ru and the added text as its own marked unit.
24. **AC-24 (BR-21, edge 14)** Given an en staff bot message whose template has en but whose embedded reason label lacks it, then the whole message is sent in ru, unmarked.
25. **AC-25 (BR-21, BR-22)** Given a ru venue page with a knowledge-base excerpt and a notice falling back to uz-Latn, then only the notice carries "Shown in O'zbekcha (lotin)" and declares uz-Latn, no unit mixes locales, and request instructions appear under "Written by the family" in their own language.
26. **AC-26 (BR-22, edge 21)** Given an `/en/` article address, once LOC-04 enables donor English, whose article lacks en, then the page shows the chain-locale article marked, is not indexable at `/en/`, and other locales' pages do not list `/en/` as an alternate.
27. **AC-27 (BR-23, edge 11)** Given eleven distinct `reviewed` units falling back in ru on `donor_portal` within an hour for a locale they required at publication, then `platform_admin` holders get one alert while ten trigger none, and log entries carry no personal data and expire after `loc.fallback_log_days`.
28. **AC-28 (BR-24, BR-25)** Given a request written in uz-Latn, then ru readers get its card through the ru templates; NTF-03 never puts a CNT-01 `rich` block in SMS and sends an SMS-allowed CFG-07 explanation with plain apostrophes.
29. **AC-29 (BR-26, BR-27)** Given ru texts of a published CFG-07 family turn `stale`, then CFG-07's editors get one Task per change set naming ru, E4 lists them and Monday's 09:00 digest counts them; a `centre_admin` sees only its own centre's counts; ONB-02's editor states the consequence of a missing ru text before publication.
30. **AC-30 (BR-28, edge 22)** Given a CNT-01 import file, then a row exported before a source change imports `stale`, a row with a current review reference imports `approved`, an article with one altered token is refused whole while other items import, and a row for an ONB-02 notice is refused.
31. **AC-31 (BR-29, edge 23)** Given role names seeded as `unreviewed` working terms, then the owners' readiness and CFG-06's regional readiness list them and they do not publish where `approved` is required, until a native-speaker review imported with a reference makes them `approved`.
32. **AC-32 (BR-30)** Given a `centre_admin` of centre A, then they publish A's notices, cannot edit or review CFG-07 texts or other centres' notices, and read E4 without export; a `centre_physician` reads E4; a `platform_admin` exports the coverage list without texts.
33. **AC-33 (BR-31)** Given a save, a review, an acknowledgement, a confirmed "No change in meaning", a coverage export and an import, then PRV-03 holds each with actor, role and time, and saves with before and after values.
34. **AC-34 (BR-3, BR-4)** Given request instructions (`as_written`), then no editor offers locale columns or derive actions for them, no export contains them, and they render under "Written by the family" declared in the writer's recorded locale; a `label` or `name` shown through fallback carries no mark while a `prose` unit does.
35. **AC-35 (BR-9, BR-27, edges 3, 25)** Given B reviewed ru and B's assignment is then revoked, then ru stays `approved` with B's reference and B can no longer mark texts reviewed; given coverage cannot be computed, then E4 shows the last result with its time and readiness checks still run.
36. **AC-36 (BR-20, BR-22, edges 13, 20, 26)** Given an en article embedding a block without en, then the whole article renders in the chain locale, marked; given LOC-02 conversion unavailable, then a uz-Cyrl reader of a uz-Latn-only notice gets it in uz-Latn marked "Shown in O'zbekcha (lotin)"; the mini app shows the same marks as the web.
37. **AC-37 (BR-2, BR-13, edge 24)** Given a release that retires a field, then its texts stay read-only in history and no longer render; given a release that adds a required field, then published versions render without it, new versions are not ready without it and E4 counts the gaps.

## 14. Open questions

| Row | Behaviour that depends on it | Default assumed | Owner | How the PRD stays changeable |
|---|---|---|---|---|
| `OD-14` | Operator of staff and reviewer identities | "Platform operates accounts, requests, pledges, recognition; centres operate medical records, deferrals, results; Telegram, SMS gateways, maps and OneID/MyID are processors" | Legal | Section 10 names the operator; no rule depends on it |
| CNF-40 | Translations and plain-language wording of the official questions | "Allowed with the official text kept on the signed form" | RBTC | `medical` review kind on CFG-02 entries; official uz-Cyrl `as_stored` (BR-9, BR-11) |
| [00 §6.1] UV-1 | Uzbek and Russian working terms, role names included | Seeded as `unreviewed` working terms | Native-speaker and legal review through LOC-03 and CFG-04 | BR-29 |
| [03 U9] | 2026 letters and switch date | 1995 storage and display; both spellings accepted | Product owner with legal | `loc.uz_latn.display_orthography` (LOC-01); BR-16, BR-19 |
| State-language duty (unverified; not in the foundation set) | Whether Uzbek must accompany other locales in legal texts and documents | uz-Latn always required; "the uz-Latn text prevails" (PRA-01 BR-8) | Legal (LOC-01 OQ-9) | Required locales per register entry |

| # | Question | Recommended default | Owner |
|---|---|---|---|
| OQ-1 | The inventory says "the public never sees mixed-language pages". May a page show a marked unit in another language (centre texts, optional locales) instead of hiding it? | Yes, as BR-21 and BR-22 define it: hiding a closure or schedule notice harms readers more than a marked Uzbek text | Product owner |
| OQ-2 | Add the `loc.content.*` parameters to [02 §16], and "translatable field register", "content unit", "translation status" and the "Shown in LANGUAGE" mark to [00 §2.15] under [00 §1.5]? | Yes, together with LOC-01 OQ-5 | Lead product manager |
| OQ-3 | Does an internal "Mark reviewed" by a second staff member suffice as language review for non-legal, non-medical platform texts at MVP? | Yes; contracted native-speaker review for the go-live seed and for `legal` and `medical` entries | Product owner |
| OQ-4 | Should LOC-01 BR-2's enabling gate also require entries flagged as blocking (legal texts, templates, person-facing reason texts) to be at their floor in the new locale? | Yes: LOC-03 supplies the list and LOC-04 flags entries for Karakalpak and donor English | LOC-01 and LOC-04 owners |
| OQ-5 | Should centre-written texts require Russian as well as uz-Latn? | No at MVP (ONB-02 BR-4 (d)); review marked-fallback impressions after three months | Product owner with the ONB-02 owner |
| OQ-6 | May an entry's required locales change at runtime rather than only with releases? | No at MVP; CFG-04 may edit required-locale flags from V1 | Lead product manager with the CFG-04 owner |
| OQ-7 | Default for `loc.content.wrong_script_warn_percent`, and should it block `prose`? | 50, warning only; review acknowledgements after three months | Product owner |
| OQ-8 | HOS-01 is not yet specified: treat hospital and department names like CTR-01's (uz-Latn and ru from an official source, uz-Cyrl derived and reviewed, en optional)? | Yes | HOS-01 owner |
| OQ-9 | CTR-01 BR-5 and ONB-02 BR-4 point to `loc.fallback_chain.<locale>` for missing name locales; this PRD reads that as the name chain, which gives English readers the uz-Latn name instead of the Russian one. Confirm? | Yes, matching SHD-01 BR-4 | CTR-01 and ONB-02 owners |
