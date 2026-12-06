# CFG-04 — Localisation workbench

| Field | Value |
|---|---|
| Feature ID | CFG-04 |
| Portal | Admin Portal |
| Area | Rules and Platform Configuration |
| Priority | V1 |
| Status | Draft |
| Depends on | LOC-01, LOC-03 |
| Related | LOC-02, LOC-04, CFG-02, CFG-03, CFG-05, CFG-06, CFG-07, CNT-01, CNT-02, PRA-01, PRA-03, GMA-01, GMA-02, SHD-01, SHD-03, CTR-01, HOS-01, ONB-02, ONB-03, ACC-05, ACC-07, NTF-01, PRV-03, PRV-04, PRA-05, GAM-07, PUB-09 |

## 1. Summary

CFG-04 is the Admin Portal workspace where the platform administrator [00 P9] gets every text Bedonor shows into every enabled language and script, accurately and with one vocabulary. At MVP the interface-string catalogue, articles and legal texts travel as reviewed files (LOC-01 BR-22, BR-24; CNT-01 BR-9; PRA-01). From V1 one workbench replaces those files. It offers in-browser editing of the LOC-01 catalogue, cross-owner missing-translation reports and readiness views, and tracked translator files and review sheets whose rows return to each owner's drafts. It also keeps a legal-term glossary, which turns the working Uzbek and Russian terms of the foundation documents into approved and checked terminology ([00 §1.4], [00 §6.1] UV-1). Finally, it manages the alphabet variants: Uzbek Latin in 1995 and 2026 spelling, derived Uzbek Cyrillic and, with LOC-04, Karakalpak. The workbench publishes nothing itself. Strings publish under LOC-01 BR-25, and content under its owner's change control. Reference services keep such tooling internal, but their history shows the cost of adding languages late. Canadian Blood Services' GiveBlood follows the device in English or French, Hong Kong Red Cross offers English and Traditional Chinese, and HSA added questionnaire languages only after launch (national-services research §2.2, §2.6, §2.7). Bedonor needs three donor languages in two Uzbek scripts from day one, Karakalpak and donor English in its first year [03 §8], and legal terms that match their acts.

## 2. Goals and non-goals

**Goals:**
- G1: Every text on an enabled surface is `approved` at each release's go-live. No release waits more than 10 working days for translation after its key list arrives (BR-5, BR-16).
- G2: [00 §6.1] UV-1 is closed within six months of V1. Every (legal) term of [00 §2] and every role name of [00 §4.3] has an `approved` glossary form in uz-Latn, uz-Cyrl and ru (BR-17, BR-21).
- G3: Fewer than 5% of imported rows are refused once a provider has delivered its second file (BR-11).
- G4: No exported file ever carries personal data (BR-2).
- G5: Readiness for Karakalpak and donor English (LOC-04) is visible and reachable without a code release (BR-16).

**Non-goals** (owner in brackets):
- **Localisation rules.** Language settings, formats, catalogue statuses and publication (LOC-01). Personal-data script conversion (LOC-02). The content model and its register (LOC-03). New locales (LOC-04).
- **Owner editors and approvals:**
  - CNT-01, CNT-02, CFG-02, CFG-05 and CFG-07;
  - GMA-01 and GMA-02;
  - PRA-01 and PRA-03;
  - ONB-02 and ONB-03;
  - SHD-01, SHD-03, CTR-01 and HOS-01.
- **Not offered at all:**
  - machine translation (OQ-10);
  - portal accounts for external translators (OQ-3);
  - translation of text written by donors, requesters, organisations or centres.

## 3. Users and roles

| Role [00 §4.3] | Persona | In CFG-04 ([00 §4.6 M50]) |
|---|---|---|
| `platform_admin` | [00 P9] | Edits strings; prepares catalogue changes and approves those of others (BR-5); builds and imports platform files; records review references; maintains the glossary, orthography table and `loc.*` settings |
| `compliance_officer` | — | Builds and imports legal files of PRA-01 and PRA-03 texts under [00 §4.6 M56] (PRA-01 BR-7); reads the rest; records legal references if OQ-2 is adopted |
| `centre_admin`, `centre_physician`, `super_admin` | [00 P8], [00 P7] | Read the overview, glossary and previews (M50); `super_admin` receives "No second approver available" Tasks (ACC-07 BR-21) |
| External translators and reviewers | No account | Work on files off-platform; named in review references (BR-12) |

## 4. User stories

1. As a platform administrator [00 P9], I want a release's new keys translated and reviewed in uz-Cyrl and ru without hand-passed spreadsheets, so that the release is not held up.
2. As a platform administrator, I want one agency file to mix strings, reason texts and badge names, with each returned row landing in its owner's draft.
3. As a platform administrator, I want refused rows to say why ("Placeholder {date} missing"), so that the agency can fix them in one round.
4. As a compliance officer, I want legal texts to travel in files that only my role can import, so that legal wording never changes outside PRA-01.
5. As the lead product manager, I want one approved Russian label for the regular-donor status, and a list of every text that uses another one (GAM-07 Q-5).
6. As a donor who reads Cyrillic [00 P2], I want proofread Uzbek Cyrillic rather than raw transliteration, so that names like Is'hoq read correctly [03 §8].
7. As a platform administrator, I want stale files and rewritten placeholders refused, never applied silently.

## 5. How it works

### 5.1 Entry points
- The Admin Portal menu item "Localisation workbench", which replaces LOC-01's "Localisation" page.
- Tasks for approvals, held rows, overdue files and glossary conflicts.
- "Open in workbench" on CFG-06's readiness report.
- LOC-01's fallback alert.

### 5.2 Main flow
Scenario: a release's new interface strings.

1. A release adds 46 keys (LOC-01 BR-23). The Overview shows "Release R: 46 keys missing in uz-Cyrl and ru".
2. In Strings, the administrator filters by the release and runs "Derive Cyrillic" (LOC-02). The 46 uz-Cyrl texts are `unreviewed` and marked derived (BR-4).
3. "New file" builds a ru translation file from "release R, missing" with a default due date (BR-10). The XLSX goes to the agency outside the platform.
4. The administrator imports the returned file (BR-11). 44 rows are accepted as `unreviewed`, 1 is refused ("Placeholder {date} missing") and 1 is warned ("Glossary: use 'отвод' for deferral").
5. The administrator fixes the refused row in the editor, and corrects or acknowledges the warning (BR-19).
6. Review sheets go to native reviewers: ru for language review, uz-Cyrl for proofreading. When they are imported with review references, the accepted rows become `approved` (BR-12).
7. "Prepare change" turns the release's rows into the catalogue `config_change` draft. The administrator previews each locale and submits (BR-5).
8. Another `platform_admin` approves with step-up. The version is active from the next load (LOC-01 BR-25), and CFG-06 may switch the release on (LOC-01 BR-23).

### 5.3 Alternative flows
- **A. Owner content.** A ru file holds CNT-01 blocks, CFG-07 reason texts and GMA-01 badge names. Each item enters its owner's working version or is held (BR-8, BR-9). Owners publish in their own editors.
- **B. Legal texts.** A `compliance_officer` builds a legal file of PRA-01 keys. Its rows enter PRA-01 drafts, where PRA-01's effect floor and checker apply (PRA-01 BR-7 to BR-9).
- **C. Glossary decision.** Legal settles the Russian label of the regular-donor status (GAM-07 Q-5). The administrator records the approved form, the forbidden variant and the legal reference. On activation, conflicts are listed and owners get Tasks (BR-18, BR-20).
- **D. Alphabet.** Once the 2026 letters are published [03 U9], the administrator fills, previews and publishes the orthography table. The display switch stays with LOC-01 BR-21 (BR-22).
- **E. New locale.** LOC-04 registers Karakalpak and donor English. Readiness tracks their launch lists, and enabling stays with LOC-01 BR-2 (BR-16).
- **F. Rollback.** "Restore previous version" runs LOC-01 BR-25's protective restore (BR-5).
- **G. Cutover at V1.** The active catalogue version and every status carry over. An unsubmitted LOC-01 draft becomes the working copy; a pending one is decided first. Files from before V1 are refused (BR-11).

### 5.4 States and transitions
CFG-04 owns no machine and adds no state ([00 §5.5 RF-3]). It uses four things:
- **`config_change`**, as CFG-03 proposes it (CFG-03 open question 1; LOC-01 OQ-1). It covers catalogue versions, glossary versions, the orthography table and settings.
  - Main path: `draft` → `pending_approval` → `scheduled` or `active` → `superseded`.
  - Other ends: `rejected`, `withdrawn` or `cancelled`.
- **LOC-01's text statuses** `missing`, `unreviewed`, `approved` and `stale` (LOC-01 §5.4). LOC-03 applies them to content (CFG-07 Q-6), and CNT-01's `outdated` is read as `stale` (OQ-5).
- **Owners' version states**, read only to show where a row went: `content_version.draft` and `content_version.pending_review` (CNT-01), `catalogue_version` (CFG-02), and PRA-01 versions.
- **`role_assignment.active`** ([02 §10.3]), required for every write.

The working copy and translator files are records, not machines. A file's label is computed from its dates and row results:

| Label | Condition |
|---|---|
| "Open" | Nothing imported |
| "Partly imported" | Some rows imported |
| "Imported" | Every row accepted or refused |
| "Closed" | Closed by its creator |
| "Expired" | Exported more than `loc.translator_file.expiry_days` ago |

### 5.5 Screens and key UI elements
- **Overview**
  - Coverage by locale and surface, with drill-down to owner and key group.
  - Readiness cards (BR-16).
  - Open files, held rows, glossary conflicts, overdue `unreviewed` texts, recent fallbacks and pending changes.
  - Empty state: "Nothing waiting for you".
- **Strings**
  - A filtered key list, and an editor with locales side by side.
  - Placeholders appear as locked chips, alongside plural tabs, counters, glossary highlights and suggestions.
  - Actions: "Derive Cyrillic", "Record review", "Prepare change" (with "Only rows edited by me"), and "Versions" with "Restore previous version".
  - "Preview" by locale and display spelling, with "Show keys" and "+40% length" (LOC-01 BR-27).
- **Content**
  - LOC-03 fields by owner and object, with status per locale and glossary warnings.
  - Actions: "Add to file" and "Open in owner editor".
  - Centre content appears only as counts.
- **Files**
  - A file list, a "New file" wizard, and a file page with downloads, import history and per-row results.
  - Actions: "Import", "Apply held rows" and "Close file".
  - Errors include "File not recognised: column TARGET missing", "This file was not exported here", "File expired on DD.MM.YYYY" and "Import in progress by NAME".
- **Glossary**
  - Entries by domain, an entry editor, and versions with a diff.
  - Reports: "Conflicts" and "Changes to working terms".
  - Export as XLSX or PDF.
- **Alphabets**: the orthography table with its preview, the display status, script pairs, and a variants view per text.
- **Settings and Fallback log**
  - Each parameter with its value, history and any scheduled change.
  - Fallback entries, with "Open key" and "Add to file".
- **Common errors**: "Changed by NAME at HH:MM; reload", "Not saved, retry", "No second approver available" and "You cannot approve a change you edited".

## 6. Business rules

**Scope**
- **BR-1 No new publication path.**
  - From V1, CFG-04 replaces LOC-01's Localisation page and the MVP file routes (LOC-01 BR-22, BR-24; CNT-01 BR-9; PRA-01's reviewed files).
  - It supplies the translator files and reports that CFG-05 and CFG-07 expect at V1.
  - Strings publish only under LOC-01 BR-25, as BR-5 applies it. Content publishes only through its owner's change control.
- **BR-2 What may be translated and exported.**
  - Only LOC-01 catalogue keys, glossary forms and fields of LOC-03's register of translatable fields appear (OQ-4).
  - The following are never editable or exported:
    - personal data;
    - text written by donors, requesters, organisations or centres, such as requests, stories, profiles, messages, and event and virtual-campaign descriptions;
    - fields that an owner locks to an official source in a locale, such as CTR-01 BR-5's uz-Latn and ru names, and the official uz-Cyrl questionnaire of Ministry of Health Regulation 2556 (registered 15.01.2014, amended 2016 and 2022) App. 1 (CFG-02 BR-17; [01 §7.1] R-QST-09);
    - centre-owned content (ONB-02, ONB-03), which appears only as counts.
  - A row whose text holds a phone number, email, handle or web address outside `loc.contact_allowlist` stays out of files. It is listed as "Contact data: translate in the owner editor".

**Strings**
- **BR-3 Working copy.**
  - Catalogue edits go to one shared working copy, which is not a `config_change`.
  - Each save passes LOC-01 BR-24's row checks and BR-11's additions, and is normalised (LOC-01 BR-20), attributed and audited.
  - A save over a text that changed since it was opened is refused: "Changed by NAME at HH:MM; reload" ([02 R-4]).
  - Translator notes of up to 500 characters sit beside the release's context note and are exported with it.
  - Keys, sources, context, placeholders and flags come only from release key lists (LOC-01 BR-23). Retired keys are read-only.
- **BR-4 Statuses and derived Cyrillic.**
  - Statuses follow LOC-01 §5.4. A typed, derived, suggested or imported text without a review reference is `unreviewed`.
  - `approved` needs a `language` reference for the current source. On review-required keys, it also needs the `legal` or `medical` reference that the key's flag names (BR-12).
  - "Derive Cyrillic" (LOC-02) marks uz-Cyrl texts as derived. A person's edit marks them hand-edited.
  - When uz-Latn changes, derived texts are re-derived as `unreviewed`. Hand-edited texts become `stale` with "Check" and are never overwritten (as in ONB-02 BR-4 and CFG-07 E-6).
- **BR-5 Preparing and publishing a change.**
  - **Selection.** A `platform_admin` selects working-copy rows (all ready rows, a release, a filter, or "Only rows edited by me") and creates the catalogue `config_change` draft. At most one is in `draft` or `pending_approval` (LOC-01 §5.4).
  - **Locking.** The change's rows lock until it ends. Imported rows for its keys are held "In pending change" (BR-9) and can be applied after the decision. Other rows stay editable and imports continue (OQ-1).
  - **Makers and checker.** Every account that saved or imported a text in the selection since the active version is a maker. The checker is another `platform_admin` who is none of them, approving with step-up (ACC-07 BR-21; LOC-01 BR-25).
  - **Submission.** It needs LOC-01 BR-25's conditions on the resulting version, and every warning in the selection fixed or acknowledged (BR-19).
  - **Rollback.** After LOC-01's protective restore, the replaced rows are marked "Rolled back" and cannot be resubmitted unchanged.
- **BR-6 Source corrections.**
  - English sources change with releases. A `platform_admin` may also correct one here, as a new source version.
  - "Meaning changed" makes every other locale `stale`.
  - "Meaning unchanged" keeps the other statuses only if the checker confirms it in the diff. It is not offered on review-required keys (LOC-01 BR-23).
- **BR-7 Other owners' key groups.**
  - CFG-05's term lists (CFG-05 BR-11), CNT-02's presets and ONB-02's phone labels are edited in Strings. They publish only through their owner's change control (CFG-05 BR-14).
  - "Copy from glossary" proposes an entry's forbidden variants for CFG-05's discouraged list.

**Content**
- **BR-8 Owner content.**
  - CFG-04 never edits owner content in place. Imported rows go into the owner's working version: its draft, change set or new version.
  - There the owner's checks, review requirements, maker and checker and effective dates apply. These are CFG-02's "texts enter only through a change set", CFG-07 BR-5, CNT-01 BR-8 to BR-13, GMA-01 BR-19, CFG-05 BR-14 and PRA-01 BR-7 to BR-9.
  - Before an import is confirmed, CFG-04 shows each owner's consequence per item, and the importer may exclude items. Example: "Returns version N to draft and voids its approvals", for a ru change to a CNT-01 version in `content_version.pending_review` (CNT-01 BR-13).
  - Review sheets set LOC-03 statuses only. Owner approvals stay in the owner feature: CNT-01's medical, legal and religious-adviser approvals, and the CFG-02 BR-6 sign-offs, including RBTC approval of questionnaire translations ([01 §7.1] R-QST-08, R-QST-09).
- **BR-9 Owner drafts and held rows.**
  - A content row joins the owner's open working version if the importer made that version.
  - If none is open and the owner allows a text-only version by the importer's role, CFG-04 opens one titled "Translation FILE-ID", effective on approval.
  - Otherwise the row is held with a reason: "Open draft by NAME", "In pending change", "Owner locked" or "No editor for this field". The draft's maker gets a Task, or the owner's editors if there is no draft.
  - Held rows are re-checked against the current source when applied. "Apply held rows" is open to the importer or the draft's maker. Held rows are dropped when their file expires.

**Files**
- **BR-10 Translator files and review sheets.**
  - **Header.** A file has:
    - a purpose: translation, or review of one kind;
    - one target locale;
    - one editor group;
    - a due date, by default `loc.translator_file.due_working_days` working days ahead (Asia/Tashkent; CFG-03 holiday calendar);
    - an optional translator organisation of up to 120 characters;
    - at most `loc.translator_file.max_rows_count` rows; a larger selection is refused with "Split the selection".
  - **Editor groups.** Platform files hold catalogue keys, glossary forms and platform-owned content; `platform_admin` builds and imports them. Legal files hold PRA-01 and PRA-03 texts; `compliance_officer` builds and imports them ([00 §4.6 M56]). No file mixes the two.
  - **Rows.** One row per key and plural form, or per content segment. Each row carries:
    - row ID, owner, object and field;
    - source text and version, with context, notes, places of use and maximum length;
    - locked placeholders and tokens;
    - glossary entries;
    - the current target text and its status;
    - the translator's columns.
  - **Format.** XLSX or UTF-8 CSV. No cell begins with a formula character (LOC-01 BR-24). Every export is audited with its row list.
- **BR-11 Import.**
  - **Eligible files.** Only files exported here and not closed or expired can be imported, by a holder of the file's group role. Only one import per file runs at a time. Files from before CFG-04's go-live are refused: "Export a new file".
  - **Row matching.** Rows match by row ID. A row that is not in the file is refused: "Not part of this file". An unreadable file, or one missing a required column, is refused whole.
  - **Row checks:**
    - LOC-01 BR-24's checks. Words split at hyphens for the mixed-script check, so "Rh-фактор" passes.
    - Invisible and direction-control characters are refused.
    - 2026 spelling is handled by BR-23.
    - Karakalpak letters in uz-Latn text warn [03 §8].
    - Glossary checks run (BR-19).
  - **Structured items** (CNT-01 tokens, blocks and links; PRA-01 sections) import whole or not at all.
  - **Accepted rows** go to the working copy (strings, glossary forms) or to the owner's version (BR-9). Their status follows LOC-01 BR-24:
    - `approved`, with a review reference for the current source;
    - `stale`, if the source changed after export;
    - otherwise `unreviewed`.
  - **Other rows** are held (BR-9) or refused with a reason. When a file is imported again, the later import wins per row.
- **BR-12 Review references and sheets.**
  - **References.** A reference holds a kind (`language`, `legal` or `medical`), organisation, reviewer name, date and an optional signed document. It covers listed rows at their current source and text. A signed document is stored only after the uploader confirms that it shows no one else's personal data.
  - **Sheets.** A sheet carries the source, target, glossary entries and LOC-01 BR-27's checklist. The checklist covers "Siz" and "вы", Russian wording independent of the reader's sex, no suffix on a placeholder, and a non-emotive tone ([00 §5.6 WR-10]). Reviewer columns are accept, corrected text and comment.
  - **Import with a reference.** Accepted rows become `approved` if the kinds suffice. Corrected rows take the reviewer's text with that status. Comment-only rows keep their text and status and show the comment.
  - **Legal references.** A `platform_admin` records them from a sheet signed by the compliance officer or legal counsel, or a `compliance_officer` records them if OQ-2 is adopted.
  - **Medical references.** These come from RBTC reviewers named in writing, as in CNT-01's seed.
- **BR-13 No self-review.** A reference naming a workbench user is refused for rows that user typed, derived or imported.
- **BR-14 Expiry and closure.**
  - A file expires `loc.translator_file.expiry_days` after export. Imports are then refused, and its held rows are dropped with a Task to the creator.
  - The creator may close a file earlier.
  - Files and results stay in the audit.

**Coverage and readiness**
- **BR-15 Coverage.** For each locale, surface, owner, key group, release and status, the workbench counts and lists:
  - `missing` and `stale` texts;
  - `unreviewed` texts older than `loc.unreviewed_max_days`;
  - review-required texts that are not `approved`;
  - uz-Cyrl texts marked "Check";
  - held rows;
  - fields without an editor;
  - recent fallbacks (LOC-01 BR-26).

  Any list can become a file.
- **BR-16 Readiness.**
  - One view gathers the owners' own checks:
    - for a locale on a surface: LOC-01 BR-2, plus LOC-04's launch lists for Karakalpak and donor English;
    - for a region: CFG-06, CFG-05 BR-29 and PRA-01 BR-5;
    - for a release: LOC-01 BR-23.
  - CFG-04 decides nothing; enabling stays with LOC-01 BR-2 and CFG-06.

**Glossary**
- **BR-17 Entries.**
  - An entry has a stable key and a domain: legal, medical, service, product, role or script pair.
  - It has an English concept and definition, and a source in [00 §5.4] style. For example, the Faxriy title cites Law 402-II "On donation of blood and its components" (2002, last amended 30.12.2025) Art. 21.
  - Per locale, it has one approved form with inflection stems, plus forbidden variants, allowed and forbidden contexts, notes, a LOC-01 status and review references.
  - Forms are stored in 1995 spelling (LOC-01 BR-21). A retired entry names its replacement.
  - Every form needs a `language` reference. Legal-domain forms also need a `legal` one, and medical-domain forms a `medical` one.
- **BR-18 Versions.**
  - Glossary edits use a working copy and publish as whole `config_change` versions, as in BR-5, with a second `platform_admin` (ACC-07 BR-21).
  - Checks use the active version from activation. No text changes automatically.
- **BR-19 Checks and warnings.**
  - **Required forms.** On every save and import, an active entry applies when its concept occurs in the source text, by its English term or by the source locale's approved stems. The target must then contain an approved stem and no forbidden variant. Matching ignores case and apostrophe forms (LOC-01 BR-19).
  - **Reserved words.** These warn outside their allowed contexts ([00 §2.17], [01 §12.3], [01 §1.6]):
    - faxriy and почётный;
    - doimiy, регулярный and постоянный;
    - faol or активный, when said of donors.
  - **Effect.** Warnings, including BR-11's Karakalpak warnings, never block a save or import. Each one must be fixed or acknowledged with a reason before submission (BR-5), and the checker sees the reason.
  - **Owner content.** For owner content, warnings show in the import result and in Content. Owners may enforce them in their editors (OQ-8).
- **BR-20 Conflicts.**
  - When a version changes an approved form or adds a forbidden variant, the active texts in conflict are listed per owner.
  - Each owner's editors get one Task per version.
  - Centre-owned content is listed for information only.
- **BR-21 Seed and foundations.**
  - **Seed.** The V1 seed holds, as `unreviewed`:
    - the (legal) and (research) terms of [00 §2];
    - the role and designation names of [00 §4.3] and [00 §4.4];
    - [00 §2.17] and [00 §5.6 WR-11];
    - the terms of [01 §1.6];
    - the reserved words of [01 §12.3].
  - **Known conflicts** open as entries that list their candidates:
    - "регулярный донор" [00 §2.1] against "постоянный донор" [01 §1.6] (GAM-07 Q-5);
    - "faxriy ro'yxat" (PUB-09 OQ-8);
    - "faol" in a yearly badge name (GMA-01 Q-8).
  - **Foundation terms.** An approved form that differs from a foundation working term is listed under "Changes to working terms". The lead product manager updates [00] under [00 §1.5]; CFG-04 never edits foundation documents.

**Alphabets**
- **BR-22 Orthography table.**
  - LOC-01 BR-21's table is edited here. It maps 1995 letters and letter pairs to 2026 letters, with case forms, contexts and an exception word list.
  - It publishes through `config_change` with a `legal` reference to the published act and a `language` reference. It is refused while any 2026 letter of the act is unmapped.
  - Its preview counts affected texts per owner and shows sample diffs. It also lists ambiguous words for the exception list, such as a pair that is two letters (Is'hoq [03 §8]).
  - The display switch stays with LOC-01 BR-21.
- **BR-23 2026 spelling in input.**
  - Uzbek Latin typed or imported in 2026 spelling is converted to 1995 storage by the active table. It is saved as `unreviewed` with "Converted from 2026 spelling".
  - Without an approved table, such text is refused: "Write in 1995 spelling until the table is approved".
- **BR-24 Script pairs and variants.**
  - Approved script pairs are Latin and Cyrillic forms that LOC-02's rules convert wrongly, such as ye or e, s'h, x or h, and ц [03 §8]. LOC-02 reads them when it derives content Cyrillic (OQ-6), and never applies them to personal names.
  - The variants view shows per text:
    - the stored uz-Latn and its 2026 preview;
    - uz-Cyrl, marked derived or hand-edited;
    - Karakalpak variants as LOC-04 defines them;
    - CFG-05's SMS texts, read-only.

**Settings, suggestions and rights**
- **BR-25 Settings and fallback log.**
  - Each LOC-01 `loc.*` parameter and each parameter below changes as one `config_change` under LOC-01 BR-25.
  - `loc.enabled_locales.<surface>` also passes LOC-01 BR-2's gate.
  - `loc.uz_latn.display_orthography` needs LOC-01 BR-21's product-owner and legal sign-offs.
  - The fallback log shows LOC-01 BR-26's entries for `loc.fallback_log_days`.
- **BR-26 Suggestions.**
  - For an empty or `stale` target, the editor and files offer `approved` texts in that locale with an identical source, same key group first.
  - An accepted suggestion is `unreviewed`, marked "From KEY".
  - Nothing is filled automatically, and no machine translation is offered.
- **BR-27 Rights and safeguards.**
  - Rights follow section 3, [00 §4.6 M50] and, for legal files, M56.
  - Writes need an active assignment, an accepted undertaking and a second factor ([00 §4.7 SG-4, SG-5]). Approvals need step-up, and roles are checked at commit (SG-6).
  - When a maker's assignment becomes `expired` or `revoked`, their pending change is withdrawn and its rows unlock. Their working-copy texts stay attributed with unchanged statuses.

**Configurable parameters.** The new names below are proposed for [02 §16] under [00 §5.5 RF-2] (OQ-9). They are seeded at CFG-04 go-live and changed under BR-25.

| Parameter | Default | Who can change |
|---|---|---|
| `loc.translator_file.due_working_days` | 10 | `platform_admin` with a second approver |
| `loc.translator_file.expiry_days` | 60 | Same |
| `loc.translator_file.max_rows_count` | 5,000 | Same |
| `loc.held_rows.reminder_working_days` | 5 | Same |
| From LOC-01: `loc.unreviewed_max_days`, `loc.fallback_log_days`, `loc.contact_allowlist`, `loc.enabled_locales.<surface>`, `loc.fallback_chain.<locale>`, `loc.uz_latn.display_orthography` | As LOC-01 | As LOC-01 |

## 7. Data

| Field | Type | Required | Validation / allowed values | Notes (PII? visible to whom?) |
|---|---|---|---|---|
| Working text | Key, locale, plural form, text, status, derived or hand-edited mark, source version, editor, time, translator note (up to 500) | Per edited text | LOC-01 BR-24; BR-3, BR-11 | Not personal; the editor's identity is staff data |
| Review reference | Kind (`language`, `legal`, `medical`); organisation (2-120); reviewer name (2-120); date, not in the future; signed document (PDF, JPG or PNG, up to 10 MB); rows covered | Kind, organisation, date | BR-12, BR-13 | Name and signature are personal; `platform_admin`, `compliance_officer` |
| Translator file | ID (TF-YYYY-NNNN), purpose, review kind, group, target locale, selection, due date, translator organisation (up to 120), creator, export time, imports (time, importer, counts), closed time | All but organisation | BR-10, BR-14 | Staff identities only |
| File row | Row ID (TF-YYYY-NNNN/n), owner, object, field, plural form, source locale, text and version, notes, limits, placeholders, glossary entries, target text and status, result and reason | Yes | BR-10, BR-11 | No personal data (BR-2) |
| Held row | File row, imported text, reason, held and applied times | Yes | BR-9 | — |
| Glossary entry | Key (snake_case, unique); domain; English concept (2-120) and definition (up to 500); source; per locale: form (1-120), stems (up to 10), forbidden variants (up to 20), contexts, notes (up to 500), status, references; replacement | Key, domain, concept, uz-Latn form | BR-17 | Not personal; M50 readers |
| Acknowledgement | Text, warning, reason (10-300), account, time | Per kept warning | BR-19 | Staff data; shown to the checker |
| Orthography row | 1995 sequence, 2026 letter (both cases), context, exception words | Yes | BR-22 | — |
| Change record | `config_change` (CFG-03), with makers, checker and rows | Yes | BR-5, BR-18, BR-25 | Staff data |

**Reference data read:**
- locales, surfaces, fallback chains and plural rules (LOC-01);
- LOC-03's register;
- release key lists (LOC-01 BR-23);
- owners' version states;
- the CFG-03 holiday calendar;
- `loc.contact_allowlist`;
- LOC-02 conversion;
- LOC-04 locales.

**Seeded at go-live:**
- the active catalogue with its statuses;
- the glossary seed (BR-21);
- the orthography table, empty until the act's letters are published [03 U9];
- the four parameters above.

## 8. Edge cases and error handling

| # | Scenario | Expected behaviour / business handling |
|---|---|---|
| 1 | Two administrators edit one text | First save wins; the second gets "Changed by NAME at HH:MM; reload" (BR-3) |
| 2 | Two administrators edited rows of one release | "Only rows edited by me" splits the release into two changes, each approved by the other (BR-5) |
| 3 | Only one active `platform_admin` | "No second approver available"; `super_admin` gets a Task (ACC-07 BR-21) |
| 4 | A row for a key in a pending change | Held "In pending change" and applied after the decision; other rows import (BR-5, BR-9) |
| 5 | Source changed after export, once or more | Imported `stale` with the current source shown (BR-11) |
| 6 | A renamed placeholder, "{centre}ga", markup, a missing ru "few" form, 41 characters on a 40-character key, a zero-width or right-to-left mark, or a Latin word with a Cyrillic "е"; also "Rh-фактор" | Each refused with its reason; "Rh-фактор" accepted, split at the hyphen (BR-11) |
| 7 | Karakalpak "ı" or "ń" in uz-Latn text | Warning to fix or acknowledge before submission (BR-11, BR-19) |
| 8 | 2026 spelling before the table is approved | Refused with guidance (BR-23) |
| 9 | Rows reordered, sheet renamed, a row added for a review-required key | Matched by row ID; the added row is refused "Not part of this file" (BR-11) |
| 10 | Unreadable file; required column deleted; file from before V1 or from elsewhere | Refused whole with the reason (BR-11) |
| 11 | Two people import one file at once | "Import in progress by NAME"; the second waits (BR-11) |
| 12 | File expired with held rows | Import refused; held rows dropped; Task to the creator (BR-14) |
| 13 | Owner retired the object after export (archived badge, retired code) | Row refused "Object retired" |
| 14 | CFG-02 change set open by another administrator | Rows held for that maker to apply (BR-9) |
| 15 | ru text for a CNT-01 version in `content_version.pending_review` | Consequence shown; the importer confirms or excludes it (BR-8) |
| 16 | One token altered in an article block | Whole article refused; other items proceed (BR-11) |
| 17 | A `platform_admin` selects PRA-01 texts | Not offered: "Legal texts travel in legal files" (BR-10) |
| 18 | A text holds a centre's mobile number | Left out of the file, listed under "Contact data" (BR-2) |
| 19 | Personal data found in an exported file | The creator closes the file and reports a possible breach to PRA-05 (V1) |
| 20 | Reviewer is the administrator who typed the rows; a signed document shows other people's data | Reference refused for those rows (BR-13); the uploader confirms each document, and `compliance_officer` may require a replacement |
| 21 | uz-Latn changes after a hand-edited uz-Cyrl | uz-Cyrl becomes `stale` with "Check" and is not overwritten (BR-4) |
| 22 | A glossary change creates 300 conflicts | Listed per owner, one Task each; nothing changes automatically (BR-20) |
| 23 | Legitimate rephrasing triggers a glossary warning | Acknowledged with a reason that the checker sees (BR-19) |
| 24 | Protective restore after a faulty release | Rows marked "Rolled back"; refused if resubmitted unchanged (BR-5) |
| 25 | Maker's assignment revoked while their change is pending | Change withdrawn; rows unlock (BR-27) |
| 26 | Due date on a holiday; administrator abroad | Next working day (CFG-03); times shown as "Tashkent time" (LOC-01 BR-15) |
| 27 | Connection lost while editing | "Not saved, retry"; the text stays on screen; nothing partial is stored |
| 28 | A field whose owner has no editor yet | Refused "No editor for this field"; counted in coverage (BR-9, BR-15) |
| 29 | Enabling kaa is requested while its launch list has gaps | Readiness lists the gaps; LOC-01 BR-2 refuses (BR-16) |

## 9. Notifications and integrations

| Message | Trigger | Recipient | Class | T or B | Channels | Timing and notes |
|---|---|---|---|---|---|---|
| File due tomorrow; overdue | Due date | File creator | `personal` | T | Admin Portal Task; Telegram (NTF-01) | 09:00 the working day before and on the first overdue day, then in LOC-01's Monday digest |
| Held rows waiting | BR-9 | Draft's maker, else owner editors | `personal` | T | Task; Telegram | On hold; reminder after `loc.held_rows.reminder_working_days` |
| File expired with held rows | BR-14 | Creator | `personal` | T | Task | Once |
| Glossary conflicts | BR-20 | Owner editors | `personal` | T | Task; Telegram | Once per owner per version |
| Approval needed, decided or overdue; no second approver | BR-5, BR-18, BR-22, BR-25 | Other `platform_admin` holders; maker; `super_admin` | `personal` | T | Task; Telegram | As in LOC-01 section 9 |

All messages go to staff in their `staff_language` (LOC-01 BR-11). They carry keys, counts and file IDs but never donor data, and they sit outside the contact budget ([00 §5.1 MS-2]).

**Calls:**
- LOC-01 to LOC-04;
- CFG-03 (calendar and `config_change`) and CFG-06;
- owner features for drafts and consequences: CNT-01, CNT-02, CFG-02, CFG-05, CFG-07, GMA-01, GMA-02, SHD-01, SHD-03, CTR-01, HOS-01, ACC-07 (role names), PRA-01 and PRA-03;
- NTF-01, ACC-05 (step-up), ACC-07 and PRV-03.

**Called by:**
- CFG-06 and LOC-04, for readiness;
- LOC-02, for script pairs;
- owner editors, for glossary warnings (OQ-8).

## 10. Permissions and privacy

- **Rights.** As in section 3 and BR-27. M50 readers see coverage, the glossary and previews, but cannot export, import or edit.
- **No donor, patient or health data.** Previews are synthetic and files exclude personal data (BR-2), so Health Law 265-I Art. 45 and Personal Data Law ZRU-547 (2019) Art. 25 are not engaged.

| Data | Kind | Legal basis and operator ([00 §5.4 LC-8]) | Retention |
|---|---|---|---|
| Texts, versions, glossary, table, file rows | Not personal | — | While any record or document may cite the version |
| Staff identities on saves, imports, references, acknowledgements and changes | Staff ordinary personal data | The staff role's contract and undertaking (ACC-08, PRA-03); operator: the platform (`OD-14` default) | As the audit trail (PRV-03; PRV-04 schedule); pseudonymised after account deletion (ACC-06) |
| External reviewers' names and signed documents | Ordinary personal data | The translation or review contract, or the RBTC's written nomination, on ZRU-547's contract ground (Art. 18 per the research, (unverified)); operator: the platform | As long as the version they approve |

- **Transfers.** Sending a file to a translator transfers no personal data, so no ZRU-547 Art. 31 notice applies. A file found to hold personal data is handled as a PRA-05 incident (V1).
- **Audit (PRV-03)** records:
  - every save, with before and after values;
  - every export, with its row list;
  - every import, with per-row results;
  - references, acknowledgements, held-row applications and file closures;
  - every `config_change` transition ([02 R-2]).

## 11. Localization and regional notes

- **Interface language.** The workbench runs in the Admin Portal locales uz-Latn, ru and en (LOC-01 BR-1), in each user's `staff_language`. Edited texts always show in their own locale and script.
- **Uzbek Latin storage.** Uzbek Latin is stored with U+02BB and U+02BC in 1995 spelling and displayed through `loc.uz_latn.display_orthography` (LOC-01 BR-20, BR-21). Search accepts both spellings (LOC-01 BR-19).
- **2026 alphabet.** The research suggests adopting the 2026 alphabet for new strings. The display switch does that without retyping texts [03 U9].
- **Russian.** The glossary seed keeps the service terms of [00 §1.4]: донация, отвод, явка.
- **Karakalpak.** Karakalpak forms, variants and readiness arrive with LOC-04 for Qoraqalpog'iston Respublikasi [03 §3]. Script is never inferred from region (LOC-01 BR-5).
- **Dates and working days.** Dates are DD.MM.YYYY in Asia/Tashkent. Due dates count working days by the CFG-03 calendar ([00 §5.6 WR-7]).
- **Working labels.** These stay unverified until approved in the glossary:
  - Localisation workbench (lokalizatsiya ish stoli / рабочее место локализации);
  - translator file (tarjimon uchun fayl / файл для переводчика);
  - review sheet (tekshiruv varag'i / лист проверки);
  - legal-term glossary (huquqiy atamalar lug'ati / глоссарий юридических терминов);
  - held rows (kutilayotgan qatorlar / отложенные строки).

## 12. Analytics and success metrics

**Events.** No event carries personal data or text content.

| Event | Fields |
|---|---|
| `loc_wb_text_saved` | Key group, locale, statuses before and after, derived |
| `loc_wb_change_prepared` | Rows, locales |
| `loc_wb_file_exported` | Purpose, group, locale, rows by owner |
| `loc_wb_file_imported` | Accepted, stale, held, and refused by reason |
| `loc_wb_review_recorded` | Kind, rows |
| `loc_wb_glossary_warning` | Entry, acknowledged |
| `loc_wb_glossary_version` | — |
| `loc_wb_conflict_task` | — |
| `loc_wb_orthography_preview` | Affected counts |

**KPIs:**
- G1 to G5 (section 2).
- Median time from export to `approved`, per locale and provider.
- Refused rows by reason, per provider.
- No glossary conflict open for more than 20 working days.
- Overdue `unreviewed` texts below 2% of all texts.
- Runtime fallbacks below 1 per 10,000 screen views (shared with LOC-01).

## 13. Acceptance criteria

1. **AC-1 (BR-1, flow G)** Given CFG-04 goes live, when Localisation is opened, then the workbench shows the active catalogue version with every status unchanged. Importing a file from before go-live is refused with "Export a new file".
2. **AC-2 (BR-2, edge 18)** Given a ru file is built from "all missing", then it excludes all of the following:
   - a story field flagged as personal;
   - a CTR-01 ru name locked to its official source;
   - an ONB-02 notice, which is counted under its centre instead;
   - a CNT-01 block with an unlisted phone number, which is listed under "Contact data" instead.
3. **AC-3 (BR-3, edge 1)** Given A and B open one text, when A saves and then B saves, then B gets "Changed by A at HH:MM; reload". A's save is audited with before and after values. Retired keys are read-only, and a 501-character note is refused.
4. **AC-4 (BR-4, edge 21)** Given a derived uz-Cyrl text and a hand-edited one, when their uz-Latn changes, then the derived text is re-derived as `unreviewed` and the hand-edited one becomes `stale` with "Check". Separately, a legal-flagged key with only a `language` reference stays `unreviewed`.
5. **AC-5 (BR-5, edges 2, 3)** Given A edited 30 rows of a release and B edited 16, when A prepares "Only rows edited by me", then B can approve with step-up and A cannot. A change holding both editors' rows, with no third administrator, shows "No second approver available", and `super_admin` gets a Task.
6. **AC-6 (BR-5, BR-9, edge 4)** Given a pending change containing key K, when a row for K is imported, then that row is held "In pending change" while the other rows import, and it is applicable after the decision.
7. **AC-7 (BR-5, BR-19, edge 24)** Given a selection with an unacknowledged warning, when it is submitted, then submission is refused, naming the key and the warning. After a protective restore, the replaced rows show "Rolled back" and are refused if resubmitted unchanged.
8. **AC-8 (BR-6)** Given a "meaning unchanged" correction on a key that is not review-required, when the checker reviews it, then the other locales keep their statuses only once the checker confirms. The option is absent on review-required keys, and "meaning changed" makes the other locales `stale`.
9. **AC-9 (BR-7)** Given a CFG-05 discouraged list was edited in Strings, when a catalogue change is prepared, then the list's rows are excluded and need a CFG-05 change. "Copy from glossary" proposes forbidden variants for that list.
10. **AC-10 (BR-8, edges 15, 16)** Given a ru file with a CNT-01 article in `content_version.pending_review` and a CFG-07 explanation, when it is imported, then "Returns version N to draft and voids its approvals" is shown. If the article is excluded, only the explanation enters a CFG-07 change set. An article with an altered token is refused whole while the other items import.
11. **AC-11 (BR-9, edges 14, 28)** Given B opened a CFG-02 change set, when A imports deferral texts, then the rows are held "Open draft by B", B gets a Task, and the rows are re-checked when B applies them. Given no draft is open, the import instead opens a "Translation TF-…" change set. A field without an editor is refused with "No editor for this field".
12. **AC-12 (BR-10, edges 17, 26)** Given a `platform_admin` builds a file, then PRA-01 texts are not offered. Only a `compliance_officer` builds and imports legal files. A 5,001-row selection is refused with "Split the selection". The due date defaults to 10 working days, skipping holidays. No exported cell begins with "=", "+", "-" or "@".
13. **AC-13 (BR-11, edges 6, 9)** Given a returned file containing each of the following rows, when it is imported, then each row is refused with its reason, except "Rh-фактор", which is accepted:
    - "{sana}" in place of "{date}";
    - "{centre}ga";
    - bold markup;
    - a missing "few" form;
    - 41 characters on a 40-character key;
    - a zero-width space;
    - a mixed-script word;
    - "Rh-фактор";
    - an added row, refused as "Not part of this file".
14. **AC-14 (BR-11, edges 5, 10, 11)** Given row 4's source changed after export, when the file is imported, then row 4 imports as `stale` and shows the current source. A file without its TARGET column is refused whole, a file not exported here is refused, and a second concurrent import shows "Import in progress by NAME".
15. **AC-15 (BR-11, BR-23, edges 7, 8, 13)** Given a uz-Latn row with "ı", when it is imported, then it imports with a warning to acknowledge. Text in 2026 spelling before the table is approved is refused with "Write in 1995 spelling until the table is approved". A row for a badge archived after export is refused with "Object retired".
16. **AC-16 (BR-12)** Given a ru review sheet is imported with a `language` reference, then:
    - accepted rows become `approved`;
    - corrected rows take the reviewer's text as `approved`;
    - comment-only rows keep their status and show the comment;
    - a legal-flagged key stays `unreviewed` until a `legal` reference covers it.
17. **AC-17 (BR-13, edge 20)** Given A typed 10 rows and B typed 10 others, when A records a reference naming A, then it is refused for A's rows and accepted for B's. A signed document is stored only after the uploader confirms it.
18. **AC-18 (BR-14, edge 12)** Given a file was exported 61 days ago and has held rows, when it is imported, then it is refused with "File expired on DD.MM.YYYY", its held rows are dropped and the creator gets a Task.
19. **AC-19 (BR-15, BR-16, edge 29)** Given LOC-04 asks to enable kaa on `donor_portal` with 12 launch-list texts missing, then readiness lists them by owner and LOC-01 BR-2 refuses the change. The region and release views show the owners' checks without overriding them.
20. **AC-20 (BR-17, BR-18)** Given a legal-domain form has only a `language` reference, then it stays `unreviewed`. A glossary version made by A and approved by B with step-up drives checks from its activation, and no text changes.
21. **AC-21 (BR-19, edge 23)** Given an entry maps deferral to ru "отвод" and forbids "отстранение", when a ru text uses "отстранение", then the save succeeds with a warning naming the entry. Submission then needs a fix or an acknowledgement with a reason, which the checker sees. Separately, "faxriy" in a badge name warns as a reserved word.
22. **AC-22 (BR-20, edge 22)** Given a version forbids one Russian label of the regular-donor status, when it activates, then the texts using that label are listed per owner and each owner's editors get one Task. No text changes.
23. **AC-23 (BR-21)** Given go-live, then the glossary holds the [00 §2] legal terms, role names and reserved words as `unreviewed`. The regular-donor entry shows both Russian candidates. Approving a form that differs from its foundation term lists it under "Changes to working terms".
24. **AC-24 (BR-22)** Given the act's letters with one 2026 letter unmapped, then the table cannot be submitted. The preview lists "Is'hoq" as ambiguous and counts affected texts per owner. Approving the complete table leaves `loc.uz_latn.display_orthography` unchanged.
25. **AC-25 (BR-23, BR-24)** Given an approved table, then 2026-spelled uz-Latn text is stored in 1995 spelling as `unreviewed`. LOC-02 uses an approved script pair for content Cyrillic but never for a person's name. The variants view shows CFG-05's SMS text read-only.
26. **AC-26 (BR-25)** Given a proposal to add en to `loc.enabled_locales.donor_portal` before LOC-04 is ready, then LOC-01 BR-2 refuses it. Separately, a change to `loc.translator_file.expiry_days` needs a second administrator.
27. **AC-27 (BR-26)** Given an empty ru target whose source equals that of an `approved` text, then a suggestion is offered. Once accepted, it is `unreviewed` with "From KEY". Nothing is filled automatically.
28. **AC-28 (BR-27, edge 25)** Given a `centre_physician`, then the overview, glossary and previews are readable and every write is refused. Given a maker revoked while their change is pending, then the change is withdrawn and its rows unlock.
29. **AC-29 (sections 9 and 10, edges 19, 27)** Given a file is due tomorrow, then at 09:00 Asia/Tashkent its creator gets a Task and a Telegram message carrying only the file ID and counts. Every export, import, reference and acknowledgement is audited. A save made while the connection is lost stores nothing partial.

## 14. Open questions

**Rows this PRD depends on** ([00 §5.5 RF-5])

| Row | Behaviour that depends on it | Default assumed | Owner | How the PRD stays changeable |
|---|---|---|---|---|
| `OD-14` | Operator of staff and reviewer data | "Platform operates accounts, requests, pledges, recognition; centres operate medical records, deferrals, results; Telegram, SMS gateways, maps and OneID/MyID are processors" | Legal | Section 10 names the operator; no rule depends on it |
| [00 §6.1] UV-1 | Final Uzbek and Russian terms | Working terms until approved here | Lead product manager with legal and native speakers | Glossary entries (BR-17, BR-21) |
| [03 U9] | 2026 letters and date | 1995 storage; table empty until the act is published | Product owner with legal | Orthography table (BR-22, BR-23) |
| R-QST-09, CNF-40 | Questionnaire translations | Official uz-Cyrl locked; uz-Latn and ru need RBTC approval | RBTC | CFG-02 sign-offs (BR-2, BR-8) |
| CNF-64 | Donor-facing copy | Medical review before publication ([01 §15]) | RBTC | Owner approvals stay in CNT-01 (BR-8) |

**Questions for the product owner**

| # | Question | Recommended default | Owner |
|---|---|---|---|
| OQ-1 | Confirm three refinements of LOC-01 §5.4, BR-24 and BR-25: the working copy, partial selection, and imports while a change is pending? | Yes | LOC-01 owner |
| OQ-2 | May `compliance_officer` record `legal` references and approve legal-domain glossary forms here, as a note to M50? ACC-07 P-14 kept M50 unchanged at MVP | Yes from V1; until then `platform_admin` records them from signed sheets | ACC-07 owner with legal |
| OQ-3 | Portal accounts for external translators and reviewers? | No at V1: files and signed sheets. This also answers CNT-01 question 2 for translations | Product with the RBTC |
| OQ-4 | Will LOC-03's register supply owner, source locale, required locales, review kinds, editor role, limits, official-source locks, exportable and personal-data flags, and each owner's consequence message? | Yes | LOC-03 owner |
| OQ-5 | One status for "translated from an older source"? CNT-01 says `outdated` | `stale`, which CNT-01 may label "Outdated" | LOC-03 and CNT-01 owners |
| OQ-6 | Should LOC-02 read approved script pairs when deriving content Cyrillic? | Yes, for content only | LOC-02 owner |
| OQ-7 | Offer XLIFF for agencies' tools? | No at V1: XLSX and CSV only. Revisit if a contracted agency requires it | Product owner |
| OQ-8 | Should owner editors show and enforce glossary warnings? | Yes for CNT-01, CFG-05, CFG-07, GMA-01 and PRA-01 | Their owners |
| OQ-9 | Add the four new parameters to [02 §16], and add "translator file", "review sheet", "legal-term glossary" and "working copy" to [00 §2.15]? | Yes | Lead product manager |
| OQ-10 | Allow machine-translated drafts for non-legal, non-health texts? | No, as in LOC-01's non-goals. Revisit after a year, and never for review-required keys | Product owner |
