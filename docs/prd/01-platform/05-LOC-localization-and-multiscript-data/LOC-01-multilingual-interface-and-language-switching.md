# LOC-01 — Multilingual interface and language switching

| Field | Value |
|---|---|
| Feature ID | LOC-01 |
| Portal | Platform (cross-cutting) |
| Area | Localization and Multiscript Data |
| Priority | MVP |
| Status | Draft |
| Depends on | None |
| Related | LOC-02, LOC-03, NTF-02, NTF-03, CFG-02, CFG-03, CFG-05, CFG-06, CFG-07, BOT-01, BOT-04, ONB-06, ACC-01, ACC-08, PUB-03, PUB-10, SHD-01, SHD-03, CNT-01, CNT-02, PRA-01, REQ-01, DNR-01, DNR-09, MOD-01, USR-06; from V1 LOC-04, CFG-04, PUB-06, GRW-08, NTF-06, DPR-09, DNR-06, USR-09 |

## 1. Summary

LOC-01 lets every person use Bedonor in the language and script they read. Donor, requester and guest surfaces (public web, the Donor and Recipient Portal on the web and in the mini app, the donor bot, documents and messages) run in Uzbek Latin (default), Uzbek Cyrillic and Russian; staff surfaces (Blood Center Portal, staff bot, Admin Portal) add English [03 §8]. It owns the language settings, their resolution and switching and their use in messages and documents; formats, alphabetical order and blood-group notation; the Uzbek Latin character rules, including the revised alphabet of September 2026 with old spellings accepted [03 U9]; and the interface-string catalogue, maintained by file with approved publication until the workbench (CFG-04, V1). [00 P1] reads Uzbek Latin, [00 P2] prefers Cyrillic, [00 P3] and [00 P6] mix Uzbek and Russian. Lifeblood and NHS Give Blood are English-only, Canadian Blood Services' GiveBlood follows the device language and HSA's English app later added languages to its questionnaire only; Bedonor ships three donor languages from day one and never infers script from region.

## 2. Goals and non-goals

**Goals:** G1, every enabled locale complete and `approved` on every surface at go-live, with no key, raw placeholder or blank ever shown (BR-2, BR-26); G2, a choice made in any channel reaches every donor channel by the next screen or message (BR-8); G3, fewer than 10% of guests switching within their first minute (BR-6); G4, at least 99% of SMS segments to people whose `sms_letters` is `latin` sent in GSM-7, one-time codes excluded (BR-12, with OPS-02); G5, the revised alphabet switched on by one dated setting without retranslation (BR-21).

**Non-goals** (owner): two-script personal data and cross-script matching (LOC-02); content, reason, deferral and questionnaire texts (LOC-03, CNT-01, CFG-07, CFG-02); legal texts (PRA-01); templates and bot profiles (NTF-03, CFG-05); other message preferences (NTF-02); Karakalpak and donor English (LOC-04, V1); the workbench (CFG-04); accessibility conformance (PUB-06); interpreter needs (DNR-09); machine translation.

## 3. Users and roles

| Role [00 §4.3] | Personas | In LOC-01 |
|---|---|---|
| `guest` | [00 P1, P3] | Gets a resolved language, the language bar and the switcher |
| `donor`, `requester`; from V1 `family_proxy`, `team_champion`, `org_lead`, `event_volunteer` | [00 P1, P2, P3, P4] | Set their own language and SMS letters from any channel ([00 §4.1] rule 9) |
| Centre and platform roles; from V1 `hospital_dept_user`, `regional_coordinator` | [00 P6, P7, P8, P9, P10] | Choose a staff language, English included. [00 §4.6 M15] roles (every centre role except `centre_inventory`) see a donor's language on the staff donor record, `centre_moderator` a requester's (MOD-01); `centre_registrar` records the language of a desk record without an account (DNR-01) |
| `platform_admin` | [00 P9] | Runs the catalogue and `loc.*` settings, a second `platform_admin` approving ([00 §4.6 M50]); `centre_admin`, `centre_physician`, `super_admin` and `compliance_officer` read the Localisation page (M50) |
| `support_agent` | [00 P10] | Changes a person's settings only at the holder's request ([00 §4.6 M42]) |

## 4. User stories

1. As a relative opening a request link at night [00 P3], I want my language at once and Russian one tap away without losing what I typed, and a shared link to preview in my language.
2. As a donor who reads Cyrillic [00 P2], I want screens, bot messages and documents in Uzbek Cyrillic.
3. As a registrar [00 P6], I want the Blood Center Portal in Russian while my own reminders stay in Uzbek Latin, and donors' certificates printed in their language.
4. As a platform administrator [00 P9], I want rejected rows explained, only complete versions published and a broken release undone in one step at night.
5. As a donor, I want nobody but me, or support at my request, to change my language.

## 5. How it works

### 5.1 Entry points
The switcher ("Til / Язык") on every screen of every portal and the mini app; the guest language bar; the first Start and /language in the donor bot (BOT-01) and staff bot (ONB-06); the language step of registration (ACC-01) and staff invitations (ACC-08); Settings and the preference centre (NTF-02); document language pickers (PUB-10); desk records (DNR-01); the support console (USR-06); the Admin Portal page "Localisation".

### 5.2 Main flow
1. A guest opens a public page, share link or the mini app; the system resolves the language (BR-6), renders the whole screen in it and shows the language bar unless the guest chose the language earlier.
2. The guest switches; the screen re-renders with entries kept (BR-9) and the choice is remembered on the device.
3. At registration (ACC-01) the language step is pre-selected; the account enters `account.active` [02 §10.1] with `interface_language` set (BR-8) and `sms_letters` `latin`.
4. Linking Telegram (BOT-01) from a chat with another language raises one question (BR-7).
5. Screens, messages and documents then use the account language (BR-11 to BR-18); a change in any channel applies everywhere and the linked bot confirms it (BR-8, section 9).

### 5.3 Alternative flows
- **Staff.** Invitees pick a language at acceptance, English included (ACC-08); on staff surfaces the switcher sets `staff_language` (BR-3).
- **Without an account.** The desk (DNR-01, MOD-06) or a guest request (REQ-01) records a language that messages and documents use until an account exists (BR-11, BR-13).
- **Support.** The holder asks from a verified channel and the agent records a reason (BR-28).
- **Catalogue release.** Export, translation, import report, preview, submission, second approval, activation from the next load; protective rollback if faulty (BR-22 to BR-26).
- **New locale; alphabet switch.** A locale is enabled per surface once BR-2's gate passes (LOC-04 at V1); after sign-off and an approved table, `loc.uz_latn.display_orthography` is scheduled to `2026` and CNT-02 announces it (BR-21).

### 5.4 States and transitions
LOC-01 owns no machine and adds no state ([00 §5.5 RF-3]). It reads `account` [02 §10.1] and `telegram_link` [02 §10.2.2]:
- `account.active`, `account.locked`, `account.pending_deletion`: settings apply; while locked, /language in the linked bot still works.
- `account.suspended`, `account.banned`: restricted screens, notices and the switcher use the person's language; a change sends no message ([02 §10.1.2] invariant 6).
- `account.deleted` erases settings and change records (ACC-06); after `account.merged` the survivor keeps its own; `account.deceased` (V1) receives nothing and keeps settings for family documents (BR-13) until `account.archived` anonymises them; `account.pre_member` (V2) has its own (LCY-05).
- `telegram_link.linked` chats use the account language; entering it from `not_linked` or `pending_confirmation` raises the BR-7 question; `broken → linked` with the same chat asks nothing; after `linked → not_linked` the chat keeps the account language as its own choice.

Catalogue versions and `loc.*` settings use the `config_change` statuses CFG-03 proposes (`draft`, `pending_approval`, `scheduled`, `active`, `superseded`, `rejected`, `withdrawn`, `cancelled`; OQ-1): one catalogue change is open at a time; imports are refused while it is `pending_approval`; `display_orthography` always passes through `scheduled`; a rollback is a new change carrying an earlier version's content (BR-25); rows of a `rejected`, `withdrawn` or `cancelled` change can be copied into a new draft.

Each locale text carries a translation status, an attribute rather than a machine:

| Status | Meaning | Becomes |
|---|---|---|
| `missing` | No text; blocks enabling (BR-2) and submission (BR-25) | `unreviewed` on import or LOC-02 derivation (uz-Cyrl); `approved` on import with a review reference |
| `unreviewed` | No review for the current source; publishable except review-required keys | `approved` with a review reference; `stale` when the source changes |
| `approved` | Language review, plus compliance review or medical sign-off for review-required keys, against the current source | `stale` when the source changes |
| `stale` | Translated from an older source; still shown; review-required keys cannot publish | `unreviewed` or `approved` on re-import |

### 5.5 Screens and key UI elements
- **Switcher.** Globe icon and "Til / Язык" in a fixed place; languages by their own names in BR-4 order ("O'zbekcha (lotin)", its Uzbek Cyrillic label, "Русский", "English" on staff surfaces); no flags; keyboard and screen-reader operable; offline: "The language will change when you are back online".
- **Language bar** (guests). One line offering the other languages; choosing or closing it counts as a choice.
- **Ask-once question.** Two buttons, each in its own language ("Use Русский", "Keep O'zbekcha (lotin)").
- **Settings.** "Language"; "Language of staff tools" (staff); "Letters in SMS" (only where BR-3 allows); "Not yet available here; shown in LANGUAGE"; the last change with time and channel.
- **Staff views.** A language chip on the DNR-09 header, MOD-01's requester block and USR-06; a "Language" picker on DNR-01 desk records and ACC-08 invitations.
- **Localisation page** (`platform_admin`; read-only for other M50 readers). Coverage per locale, surface and key group; export; per-row import results ("Rejected: placeholder {date} missing"); preview in any locale and alphabet with "Show keys"; "Submit for approval", blocked with its reason ("3 texts missing in ru on donor_portal"); versions with "Restore previous version"; `loc.*` settings; the fallback log; "No changes to publish" and "File not recognised" states.

## 6. Business rules

**Locales and settings**
- **BR-1 Locales per surface.** `loc.enabled_locales.<surface>` enables `uz-Latn`, `uz-Cyrl`, `ru` and `en`: donor surfaces (`public_web`, `donor_portal` with the mini app, `donor_bot`, `donor_documents`, `donor_messages`) offer uz-Latn, uz-Cyrl, ru; centre surfaces (`centre_portal`, from V1 with the hospital department workspace of HOS-03 and HOS-04; `staff_bot`; `centre_staff_messages`) add en; platform surfaces (`admin_portal`, from V1 with CTR-04's regional views; `platform_staff_messages`) offer uz-Latn, ru, en. LOC-04 adds Karakalpak and donor English.
- **BR-2 Enabling gate.** Enabling a locale on a surface needs an approved `config_change` (BR-25), every catalogue key used there `approved` in it, CFG-05's readiness check for message surfaces (CFG-05 BR-29) and, on donor surfaces, PRA-01's legal texts in it. uz-Latn is never disabled. Disabling keeps stored choices: people get the BR-4 fallback with one notice and their language back on re-enabling.
- **BR-3 Personal settings.** `interface_language` covers donor surfaces and messages about the person's own activity: a donor locale, or `en` on accounts created from a staff invitation (ACC-01) until LOC-04, shown through BR-4 with "Not yet available here". `staff_language` (empty: same as `interface_language`) covers staff surfaces and staff work while the account holds a centre, hospital, regional or platform role assignment that is not terminal (`invited`, `active`, `blocked`, `suspended` [02 §10.3]), and is cleared when the last one ends. `sms_letters` is `latin` (default) or `cyrillic`, allowed while either language is uz-Cyrl or ru and used only for SMS in those languages, else reset with a notice. The switcher sets `staff_language` on staff surfaces, `interface_language` elsewhere.
- **BR-4 Effective locale and order.** A surface shows the first locale enabled on it from the governing setting (or the BR-6 result), then `loc.fallback_chain.<locale>`, which LOC-03 and NTF-03 share; a uz-Latn step for a uz-Cyrl reader is converted by LOC-02 (unconverted until LOC-02 is live). Switchers, pickers and editors list uz-Latn, uz-Cyrl, ru, en by their own names and scripts, without flags; BOT-01's first picker may put the Telegram language first (BOT-01 BR-6). Names take the effective locale's script (LOC-02).
- **BR-5 Personal choice only.** Region, district, centre, phone number or operator, name, PINFL, document, network location and other people's languages never set or suggest a person's language or script [03 §8]; only the signals of BR-6 and BR-7 do.

**Resolution and switching**
- **BR-6 Resolution without an account.** The first candidate that `loc.detection_map` maps to a locale enabled on the surface wins: (1) an explicit choice remembered on the device or for the unlinked chat; (2) the address's locale segment; (3) the share hint (BR-10); (4) the Telegram language (in the bot it only orders the picker); (5) the browser's languages; (6) uz-Latn. Addresses in a locale not live there (English on donor surfaces before LOC-04, Karakalpak) redirect to the resolved locale. Unless (1) decided, the language bar shows; choosing or closing it is an explicit choice. Device choices stay on the device; chat choices last `loc.unlinked_chat_choice_days` after the chat's last activity.
- **BR-7 Signed-in people.** The governing setting wins over device, address and hint; public pages redirect to its effective locale (BR-4). A different explicit device choice made before sign-in, or a different chat language when a chat links (`telegram_link: not_linked → linked` or `pending_confirmation → linked`; BOT-01 BR-7), raises one question: "Use" changes the setting (BR-8); "Keep" or closing overwrites the device or chat choice, so it never returns there. Detected languages never raise it.
- **BR-8 One donor language.** A new account takes the language in effect where it is created (ACC-01's language step, the bot chat, the guest-claim screen, the invitation acceptance). A change from any channel (switcher, /language, NTF-02, support under BR-28) reaches every donor surface and message from the next screen or send; sent messages stay as sent but their buttons answer in the current language; of simultaneous changes the later commit wins. This is LOC-01's reading of the inventory's "per user and per channel" (OQ-8).
- **BR-9 Switching in place.** Switching keeps entries, selections, position, open steps, sign-in and code timers and re-renders validation messages; typed text is never translated; offline, the switch waits for the connection; a version activated meanwhile applies from the next screen load.
- **BR-10 Public addresses and share hints.** Each indexable public page has one address per locale live on `public_web` (`/uz/` for uz-Latn, `/uz-cyrl/`, `/ru/`, `/en/` once live, then the same page-kind word and slugs; PUB-03 BR-2, CNT-01 BR-22) and declares its language, its other versions and the locale-free address as default. Share buttons add the sharer's effective locale as a hint that sets the link preview's language (PUB-03 BR-24) and ranks in BR-6; message deep links, printed QR codes and short codes carry none. Stored choices never redirect crawlers or preview fetchers; addresses and hints carry no personal data.

**Messages and documents**
- **BR-11 Message language.** NTF-03 renders each message at send time, scheduled ones included, in the effective locale of `interface_language` for the person's own activity (from V1 a proxy's own for a dependant, DPR-09), `staff_language` for staff work or, without an account, the language recorded with the object (guest request, REQ-01; staff invitation, the inviter's pick defaulting to their `staff_language`, ACC-08; desk record, DNR-01, MOD-06), else uz-Latn. A message missing its locale in any part (template, button, reason text, content block) falls back whole ([00 §5.1 MS-7]). Regional channel posts (NTF-06, V1) use the channel's language.
- **BR-12 SMS letters.** SMS use the template's GSM-7 Latin text in the message's language (Uzbek with plain apostrophes and 1995 spelling, also for uz-Cyrl readers; Russian romanised; English for staff; CFG-05 BR-8), and the Cyrillic text only when `sms_letters` is `cyrillic` and one exists ([00 §5.1 MS-4]). One-time codes follow ACC-01 BR-22 (the requesting screen's language, Cyrillic for uz-Cyrl and ru, one segment); Telegram words its own Gateway messages; other SMS to people without an account are GSM-7 Latin.
- **BR-13 Documents.** PUB-10 documents default to the holder's `interface_language`, else the desk record's language, else uz-Latn, and can be produced in any enabled donor locale under one verification code with identical facts, worded by their owners (PUB-10, DNR-06, PRA-01). Staff printing for a donor get the donor's language, staff printouts the printer's `staff_language` and the verification page the verifier's. From V1 a dependant's documents use the dependant's recorded language, else the proxy's (DPR-09), and a deceased donor's family chooses (USR-09). State-language duties are OQ-9.

**Formats and notation** (per [03 §9]; (unverified) until reviewed against CLDR [03 U11])
- **BR-14 Alphabetical order.** Name-sorted lists follow the effective locale: uz-Latn in Uzbek Latin alphabet order (o', g', sh, ch and ng as letters after z), uz-Cyrl in Uzbek Cyrillic order (ў, қ, ғ and ҳ after я), ru in Russian order (ё as е), en in English order; case and apostrophes count only within o' and g'; digits come first; ties use the uz-Latn name, then the code. Regions ([03 §3], SHD-01 BR-7), languages (BR-4) and blood groups (SHD-03 BR-22) keep their own order; under 2026 display the orthography table sets the uz-Latn order (BR-21).
- **BR-15 Dates and times.** Asia/Tashkent (R-DATE-01 [01 §1.4]): DD.MM.YYYY and 24-hour time in every locale; weeks from Monday; long dates "13-oktabr, 2026-yil", "13 октября 2026 г.", "13 October 2026"; "today", "tomorrow" and countdowns by the Tashkent date. Screens on a device in another time zone add "Tashkent time" (Toshkent vaqti / по ташкентскому времени) without converting; bot messages, SMS and documents never convert or label.
- **BR-16 Numbers, money, units, phones.** Thousands are grouped by a non-breaking space in every locale (plain in SMS), so "1,360" is never ambiguous; decimal comma, point in en ("1 360 000", "36,6"); whole so'm after the number with the locale's currency word [03 §9], "UZS" in en, computed from `constant.*` values (R-BEN-02 [01 §13]); unit symbols are catalogue strings; phones as +998 90 123 45 67 ([00 §5.6 WR-6]).
- **BR-17 Plurals and durations.** Count strings carry every plural category of their locale (ru one, few, many, other; Uzbek and en one, other, Uzbek nouns singular after numerals) and are never built by joining a number to a word. Durations show in the unit their source states (R-DATE-02 to R-DATE-04 [01 §1.4]), never converted; this formats CFG-02's `{duration}` and `{end_date}`.
- **BR-18 Blood groups.** "O(I) Rh−", "A(II) Rh+", "B(III) Rh−", "AB(IV) Rh+" in uz-Latn and en, group O as "0(I)" in uz-Cyrl and ru, with a true minus sign; "K−" or "K+" only where the owning feature shows a known Kell. Lists of all eight groups use the compact "O(I)+", "0(I)−"; unknown reads SHD-03's "Not known yet". Documents and screen readers add words; SMS use a hyphen ("O(I) Rh-"); typed groups map through SHD-03's synonyms (SHD-03 BR-21). The English form is OQ-3.

**Uzbek Latin text and input**
- **BR-19 Input and search.** Inputs and searches accept every apostrophe form, both Uzbek scripts, 1995 and 2026 spellings, a decimal comma or point with spaces ignored (two separators are refused with an example), day-first and ISO dates and times with ":" or "."; two-digit years are asked again, month-first is never assumed and a typed date is echoed in long form. Identifier fields read Cyrillic look-alikes as Latin (BOT-01 BR-28); names and free text stay as typed (LOC-02).
- **BR-20 Uzbek Latin characters.** o' and g' are stored with U+02BB and the tutuq belgisi with U+02BC [03 §8]: saving uz-Latn catalogue text, uz-Latn LOC-03 content (CNT-01 BR-9) or the Latin name, address and landmark fields LOC-02 designates (ONB-02) turns any apostrophe form after o or g (either case) into U+02BB and any other into U+02BC, except seeded exceptions. Plain apostrophes appear only in GSM-7 texts (BR-12).
- **BR-21 Revised alphabet.** Catalogue texts and uz-Latn templates are stored in 1995 spelling and shown through `loc.uz_latn.display_orthography` (`1995` or `2026`), changed only by a scheduled `config_change` effective at 00:00 Asia/Tashkent with product-owner and legal sign-off references, and refused while the seeded orthography table (filled once the act's letters are published [03 U9]) is empty or unapproved. From then screens, bot messages, email and new documents show catalogue texts, uz-Latn templates and LOC-03 content (CNT-01 open question 7) in 2026 spelling, and content owners get proofreading Tasks. People's text and data, approved PRA-01 texts, reference-data names (changed only by their owners, such as SHD-01), slugs, issued documents and SMS never change.

**Interface-string catalogue** (file-based until CFG-04, V1)
- **BR-22 Scope and file route.** One versioned catalogue holds the interface strings of every portal and both bots: screen texts, button and keyboard labels (BOT-02's included), bot dialogue and command descriptions (CFG-05 BR-18 leaves them here), printout labels, format words and screen-reader texts; not templates, LOC-03 content or legal, reason, deferral and questionnaire texts. Until CFG-04 it is maintained by file (BR-24), a route that also carries other features' file-kept texts as their own key groups (CFG-05's term lists, CFG-05 BR-11; CNT-02's presets; ONB-02's phone labels), published through the owner's change control where one exists (CFG-05 BR-14), else through BR-25.
- **BR-23 Keys and releases.** A key has an owner feature, an English source with a version, a context note, surfaces, typed placeholders, a plural flag, an optional maximum length and a review-required flag (legal, consent, safety or health wording); keys are never renamed or reused. A release that adds keys or changes a source goes live only once an active version holds their texts in every enabled locale; until then its feature switch stays off (CFG-06). Review-required keys whose source changed must be `approved` again first.
- **BR-24 Export, import and report.** A `platform_admin` exports rows per key and plural form (source, context, limits, text and status per locale) by locale, surface, status or key group, as XLSX or UTF-8 CSV whose cells never start with a formula character. Import refuses with a reason rows that are empty, have unknown keys, change placeholders, lack plural forms, exceed the length, contain markup, attach letters to a placeholder ("{centre}ga" breaks with names), mix Latin and Cyrillic in a word, or hold phone numbers, handles, emails or web addresses outside `loc.contact_allowlist`; unreadable files are refused whole. Accepted rows join the open draft, normalised (BR-20), as `approved` with a review reference for the current source, `stale` if from an older source, else `unreviewed`; later imports win per row. The coverage report lists per locale and surface the `missing`, `stale`, overdue `unreviewed` (`loc.unreviewed_max_days`) and unapproved review-required texts and recent fallbacks (`loc.fallback_log_days`), exportable as the next translator file.
- **BR-25 Publication and rollback.** A `platform_admin` submits the open draft as a `config_change`; another approves with step-up or rejects with a comment ([00 §4.7 SG-3] extended under [00 §6.2 PR-9]; SG-4). Submission needs a preview, no `missing` text on an enabled surface, every review-required key `approved` and an acknowledged `unreviewed` count; approval activates at once or at a set Asia/Tashkent time, from the next load or send. Any `platform_admin` may, with step-up, restore the version active just before (already approved) as a protective action that another reviews; older versions need approval. Without a second active `platform_admin`, submission shows "No second approver" and `super_admin` is told. `loc.*` settings follow the same flow.
- **BR-26 Runtime gaps.** No screen, message or document shows a key, raw placeholder or blank: a missing string takes the next text in its chain; a missing variable value makes the calling feature show its empty or error state. Gaps are logged by key, locale, surface and time without personal data; more than `loc.fallback_alert_keys_per_hour` distinct keys on one surface within an hour alerts `platform_admin` holders.

**Wording, rendering and people**
- **BR-27 Copy and rendering.** Donor copy uses "Siz" and "вы", Russian wording independent of the reader's sex and non-emotive glossary terms ([00 §5.6 WR-3, WR-4, WR-10]), placeholders where no Uzbek suffix attaches ("Markaz: {centre}") and lowercase Latin bot commands. Every character of the enabled locales renders without missing-glyph boxes (the platform supplies a font for its own screens and documents); layouts fit texts 40% longer than English without cutting words; pages, messages and switcher labels declare their language for assistive technology.
- **BR-28 Changes by others.** Only the holder changes their settings, or a `support_agent` in the USR-06 console at the holder's request from their verified number, linked chat or an authenticated ticket, recorded as acting on behalf with a reason ([00 §4.7 SG-9], ACC-07 BR-23); the holder is told in the new language. Nobody else can: registrars only record a desk record's language (DNR-01) and, from V1, proxies a dependant's (DPR-09).
- **BR-29 Rendering only.** Settings and recorded languages serve rendering, service and aggregate statistics only: never an audience criterion (NTF-05), matching factor (RSP-01), eligibility input, priority or proxy for ethnicity. Staff see a person's language only to serve them: DNR-09 for M15 roles, MOD-01's requester block for `centre_moderator`, and USR-06. Aggregates by language are suppressed below `disclosure.min_cell_size_count` (GMA-03, proposed in PUB-09).

**Configurable parameters** (new names proposed for [02 §16] under [00 §5.5 RF-2], OQ-5; seeded at deployment, changed through `config_change` under BR-25, edited in CFG-04 from V1)

| Parameter | Default | Who can change |
|---|---|---|
| `loc.enabled_locales.<surface>` | As BR-1 | `platform_admin` with a second approver, under BR-2 |
| `loc.detection_map` | `uz`, `uz-UZ`, `uz-Latn` → uz-Latn; `uz-Cyrl` → uz-Cyrl; `ru*` → ru; `en*` → en where enabled; `kaa` → uz-Latn until LOC-04; other codes unmatched (OQ-10) | Same |
| `loc.fallback_chain.<locale>` | uz-Latn → ru → en; uz-Cyrl → uz-Latn → ru → en; ru → uz-Latn → en; en → ru → uz-Latn | Same |
| `loc.uz_latn.display_orthography` | `1995` | Same, after product-owner and legal sign-off |
| `loc.contact_allowlist` | Official handles [00 §2.11 Official handle] from their list (owner open: CFG-05 OQ-7, CNT-02 OQ-5), USR-06 support contacts, the Bedonor web domain | Same; handles change only in their own list |
| `loc.unreviewed_max_days` | 14 | Same |
| `loc.fallback_alert_keys_per_hour` | 10 | Same |
| `loc.fallback_log_days` | 90 | Same |
| `loc.change_notice_coalesce_minutes` | 10 | Same |
| `loc.unlinked_chat_choice_days` | 30 (legal to confirm, section 10) | Same |

## 7. Data

| Field | Type | Required | Validation / allowed values | Notes (PII? visible to whom?) |
|---|---|---|---|---|
| `interface_language` | Locale | Yes | Donor locale; `en` per BR-3 | Ordinary personal data; self, `support_agent` and platform roles (M42); M15 roles and `centre_moderator` as a chip; never public |
| `staff_language` | Locale or empty | No | Staff-surface locale; non-terminal assignment | Self, `support_agent` |
| `sms_letters` | `latin`, `cyrillic` | Yes, default `latin` | `cyrillic` per BR-3 | Self, `support_agent`; read by NTF-01, NTF-03; shown in NTF-02 |
| Change record | Setting, old and new value, time, channel (web, mini app, donor bot, staff bot, registration, support), actor, reason for support | One per change | — | Self (latest), support console |
| Device choice | Locale | No | Explicit choices only | On the device only; no identifier |
| Unlinked chat choice | Locale | For chats that used the bot | BOT-01 picker | Personal (chat ID); moves to the account on linking; deleted per BR-6 |
| Object language | Locale | On guest requests, invitations, desk records | Effective locale at creation; inviter's pick | Read by NTF-03, PUB-10; staff who see the object |
| Share hint | Locale code | No | Enabled locale | In the link; not personal data |
| Key | Owner, English source and version, context (up to 500 characters), surfaces, typed placeholders, plural flag, maximum length, review flag | Yes, except length | Unique, never reused | Not personal data |
| Locale text; version | Text per plural form, status, review references (kind, organisation, date), source version; `config_change` record with maker and checker | Per key and enabled locale | BR-20, BR-24, BR-25 | Reviewer names only in the audit |
| Fallback log entry | Key, locale, surface, time | — | — | No personal data; `loc.fallback_log_days` |

**Reference data and seeds.** Locale labels, order and scripts; CLDR month and day names, plural rules, number symbols and the BR-14 orders, reviewed (OQ-4); currency words [03 §9] and unit symbols; apostrophe exceptions; the orthography table, empty until the act's letters are published [03 U9]; SHD-03 notation parts and screen-reader words. The launch catalogue is seeded by file import in uz-Latn, uz-Cyrl (translated or LOC-02-derived, then reviewed), ru and, for staff surfaces, en, all `approved` before go-live (BR-2).

## 8. Edge cases and error handling

| # | Scenario | Expected behaviour / business handling |
|---|---|---|
| 1 | Only unsupported browser languages (de, kk, tg); Karakalpak before LOC-04; Telegram "uz" for a Cyrillic reader | uz-Latn with the bar; one tap to switch (BR-6) |
| 2 | `/en/` donor address before V1; region, phone or network suggest a language | Redirect to the resolved locale; hints ignored (BR-5, BR-6) |
| 3 | Guest in Nukus whose phone is set to Russian | Russian from the browser; the region never decides (BR-5) |
| 4 | Cleared storage, private window, shared computer | Resolution restarts and the bar shows (BR-6) |
| 5 | Share link with a ru hint opened by a guest who chose uz-Latn; its Telegram preview | Page in uz-Latn; preview in Russian (BR-6, BR-10) |
| 6 | Signed-in uz-Latn donor opens a `/ru/` page | Redirected to `/uz/` (BR-7) |
| 7 | Two devices change language within the same second | The later commit wins (BR-8) |
| 8 | Switch mid-form or while a code timer runs | Entries and timer kept; the next code SMS follows the new choice (BR-9, BR-12, ACC-01 EC-30) |
| 9 | Scheduled message or old bot button after a change | Current language at send time; old buttons answer in it (BR-8, BR-11) |
| 10 | A message part lacks the locale | Whole message falls back (BR-11) |
| 11 | `cyrillic` letters, then a switch to uz-Latn; a template without a Cyrillic SMS text | Reset with notice; Latin sent (BR-3, BR-12) |
| 12 | Code requested on the ru sign-in screen; code by Telegram Gateway | Cyrillic, one segment (ACC-01 BR-22); Telegram's own wording (BR-12) |
| 13 | Staff-invited `en` account on donor screens before LOC-04 | Russian via the chain with "Not yet available here" (BR-3, BR-4) |
| 14 | Last staff role assignment revoked | `staff_language` cleared; donor language unchanged (BR-3) |
| 15 | uz-Cyrl reader opens the bot before Start | Telegram shows the uz-Latn profile (CFG-05 BR-18); Cyrillic from the picker on (BR-4) |
| 16 | Locale disabled in use; version or alphabet switch mid-session | Fallback plus notice; open screens change at the next load (BR-2, BR-9) |
| 17 | Alphabet switch with an empty or unapproved table | Refused (BR-21) |
| 18 | Import with a changed {date}, "{centre}ga", mixed scripts, markup or an unlisted number; overlapping imports; import while a version awaits approval | Rows refused with reasons; later import wins per row; "A version is awaiting approval" (BR-24, BR-25) |
| 19 | Maker approves own change; no second `platform_admin` | Refused; `super_admin` told (BR-25) |
| 20 | Faulty release floods fallbacks at night | Alert; one administrator restores the previous version; another reviews (BR-25, BR-26) |
| 21 | Release keys absent from the active version; review-required source changed | Feature switch stays off; fallback and alert if reached; re-approval first (BR-23) |
| 22 | Device without the U+02BB or ў glyph; device in another time zone | Platform font; "Tashkent time" on screens only (BR-15, BR-27) |
| 23 | "13/10/26", "05/06/2026", "1,5", "1 500", "1,500.5" typed | Year asked; 5 June echoed; 1.5; 1500; refused with an example (BR-19) |
| 24 | PINFL or short code typed with Cyrillic look-alikes | Read as Latin; names stay as typed (BR-19) |
| 25 | ru guest request claimed by a new account; by an existing uz-Latn account | New account starts in ru; the existing one keeps uz-Latn (BR-8, BR-11) |
| 26 | Registrar working in English prints for a ru desk record; ru disabled on documents | Printed in ru; if disabled, by the chain, any enabled locale selectable (BR-13) |
| 27 | A relative or centre staff ask support to change a donor's language | Refused unless the holder asks (BR-28) |
| 28 | Suspended account changes language; dormant number | Applied without a message; nothing personal to a dormant number ([02 §10.2.4] invariant 1) |
| 29 | Proxy (V1); family of a deceased donor (V1) | Proxy's language for messages, dependant's for documents; the family's choice (BR-11, BR-13) |
| 30 | Unlinked chat silent beyond `loc.unlinked_chat_choice_days` | Choice deleted; picker again at Start (BR-6) |

**Offline and low-literacy.** OL-1: offline, screens keep their language and a switch waits (BR-9); the QR card works in any language (DPR-03). OL-2: without a smartphone, the desk records a stated language and prints in it (BR-13). OL-3: on a shared phone the confirmation names only the new language. OL-4: languages appear by their own names in their own script, never as flags or codes; plain language from V1 (PUB-06), voice from V2 (NTF-07). OL-5: uz-Latn, uz-Cyrl and ru at MVP, Karakalpak and donor English from V1 (LOC-04); SMS in GSM-7 Latin unless Cyrillic was chosen. OL-6: switching reloads texts only.

**Degraded connection and paper fallback** (staff surfaces)

| Step | Degraded | Offline or platform unavailable | Paper fallback | Back-entry |
|---|---|---|---|---|
| Staff screens | Loaded texts stay; a new version waits for a full load | Staff bot continues in `staff_language` ([00 §5.3 DP-4]) | The centre's own paper forms ([00 §5.3 DP-5]) | None |
| Print for a donor | "Not printed" until confirmed ([00 §5.3 DP-1]) | Not available | The centre's paper certificate | Issued after back-entry in the donor's language (BR-13) |

## 9. Notifications and integrations

| Message | Trigger | Recipient | Class | T or B | Channels | Timing and notes |
|---|---|---|---|---|---|---|
| Language changed | `interface_language` or `staff_language` changed outside the chat that would carry it, or by support | Holder | `personal` | T | Linked donor bot (staff bot for `staff_language`); SMS only for support changes without a linked chat | Self-made: one message `loc.change_notice_coalesce_minutes` after the last change, only if the final language differs from the starting one; support: at once. In the new language, with how to undo and any `sms_letters` reset |
| Language not available | Locale disabled (BR-2) | Each affected holder | `personal` | T | Notice on the next screen; linked bot | Once per disabling |
| Approval needed, decided, reminder; protective rollback; no second approver | BR-25 | Other `platform_admin` holders, maker; `super_admin` for no approver | `personal` | T | Admin Portal task; Telegram | Keys and surfaces only; review Task for rollbacks |
| Fallback alert; unreviewed overdue | BR-26; BR-24 | `platform_admin` holders | `personal` | T | Same | At most one per surface per hour; overdue weekly, Monday 09:00 |
| Proofreading Task | Alphabet switch active (BR-21) | LOC-03 content owners | `personal` | T | Their task list | Once per item |

None carries health content or counts against the contact budget (SHD-08); the [02 §15] cascades override them ([00 §5.1 MS-6]); none reaches `account.suspended` or `account.banned` ([02 §10.1.2] invariant 6) or a dormant number. Staff messages use `staff_language`. **Calls:** LOC-02, CFG-03, CFG-05, CFG-06, PRA-01, SHD-03, NTF-01, PRV-03. **Called by:** every text-rendering feature, notably NTF-02, NTF-03, CFG-02, CFG-05, CFG-07, LOC-03, CNT-01, CNT-02, BOT-01, BOT-04, ONB-06, ACC-01, ACC-08, PUB-03, PUB-10, SHD-01, DNR-01, DNR-09, MOD-01, USR-06; from V1 GRW-08, NTF-06, CFG-04, LOC-04.

## 10. Permissions and privacy

- **Rights.** Holders own their settings ([00 §4.1] rule 9); `support_agent` changes them only at the holder's request (M42, BR-28); M15 roles, `centre_moderator` and USR-06 read the chip (BR-29); `platform_admin` runs the catalogue with a second approver (M50); other M50 readers see coverage, previews and versions without export or import.
- **Legal basis ([00 §5.4 LC-8]).** Settings, change records and recorded languages are ordinary personal data, never health data, and reveal nothing medical secrecy covers (Health Law 265-I Art. 45). Account settings and change records: ordinary-data consent (Personal Data Law ZRU-547 (2019) Art. 21; PRV-01), the platform operator as operator (`OD-14` default). Unlinked chat choices: the person's own request, as BOT-01 treats chat data before consent (ZRU-547 Art. 18 per the research, (unverified)), Telegram as processor. A desk record's language belongs to the centre's donor record (Ministry of Health Regulation 2556 (registered 15.01.2014, amended 2016 and 2022) Arts. 12, 17), the centre as operator (`OD-14`). Device choices and share hints identify nobody.
- **Retention.** Settings last as long as the account and are erased at `account.deleted` (ACC-06); change records follow PRV-04's schedule from V1; unlinked chat choices and fallback logs per their parameters; catalogue versions are kept (no personal data).
- **Audit (PRV-03).** Support changes (actor, role, request channel, reason, both values); every `config_change` transition; imports and exports; locale enabling and disabling; the alphabet switch; protective rollbacks.

## 11. Localization and regional notes

Script is a personal choice (BR-5); Telegram has no Uzbek Cyrillic or Karakalpak code, so the bot asks [03 §6], [03 §8]. Karakalpakstan users (Nukus station) choose among three languages until LOC-04 [03 §3]; foreign donors use Russian until donor English. Names follow [03 §8] in the reader's script (LOC-02); regions keep the [03 §3] order. Both Latin spellings stay valid during the transition [03 U9]; Uzbek Cyrillic is unaffected. Russian keeps the service terms ([00 §5.6 WR-4]).

## 12. Analytics and success metrics

Events (no names, numbers, chat or account IDs): `loc_resolved` (surface, BR-6 step, locale), `loc_switched` (surface, channel, from, to, seconds since first screen), `loc_mismatch_answered`, `loc_sms_letters_set`, `loc_fallback` (key, locale, surface), `loc_import` (rows by result), `loc_version` (transition), `loc_rollback`, `loc_orthography_switched`. KPIs: G1, G3 and G4 as stated in section 2, the G3 rate split by resolution step; runtime fallbacks below 1 per 10,000 screen views; locale mix per surface and region, cell-size suppressed, to plan LOC-04.

## 13. Acceptance criteria

1. **AC-1 (BR-1, BR-4)** Given launch configuration, then donor switchers list "O'zbekcha (lotin)", its Uzbek Cyrillic label and "Русский" in order, without English or flags; centre surfaces add English; the Admin Portal offers uz-Latn, ru, en.
2. **AC-2 (BR-2, edge 16)** Given a `missing` ru key on `donor_portal`, then enabling ru and submitting are refused; disabling ru gives its users uz-Latn with one notice and re-enabling restores ru; disabling uz-Latn is refused.
3. **AC-3 (BR-3, edges 11, 13, 14)** Given `staff_language` ru and `interface_language` uz-Latn, then the Blood Center Portal is Russian and reminders Uzbek Latin; revoking the last assignment clears `staff_language`; moving to uz-Latn with no other uz-Cyrl or ru setting resets `cyrillic` with a notice; a staff-invited `en` account sees donor screens in ru.
4. **AC-4 (BR-4)** Given a key missing in uz-Cyrl, then uz-Cyrl readers see its uz-Latn text in Cyrillic; missing in en, en staff see ru.
5. **AC-5 (BR-5, BR-6, edges 1-4)** Given a guest without a choice on a locale-free link, then browser "de, ru" gives ru, "de" or "kaa" uz-Latn and Telegram "uz" uz-Latn, each with the bar; network location or a +998 number changes nothing; closing the bar records a choice; cleared storage brings the bar back.
6. **AC-6 (BR-6, BR-10, edges 2, 5)** Given `/en/` on a donor page before LOC-04, then it redirects to the resolved locale; given a share link with a ru hint, a guest without a choice gets ru, one who chose uz-Latn keeps it, and the preview is Russian.
7. **AC-7 (BR-7, edge 6)** Given a uz-Latn account on a device where ru was chosen, then sign-in asks once; "Keep" or closing leaves uz-Latn for good on that device; "Use Русский" sets ru everywhere; a `/ru/` page redirects the signed-in account to `/uz/`.
8. **AC-8 (BR-8, edges 7, 9, 25)** Given a linked chat, when the language changes on the web, then the next screen, bot message and SMS use it, one confirmation follows after `loc.change_notice_coalesce_minutes`, old buttons answer in it and the later of two simultaneous changes wins; an account created by claiming a ru guest request starts in ru.
9. **AC-9 (BR-9, edge 8)** Given entries, a chosen slot and a running code timer, when switching, then all remain; offline the switch waits; a version activated meanwhile applies at the next load.
10. **AC-10 (BR-10)** Given a centre page live in three locales, then `/uz/`, `/uz-cyrl/` and `/ru/` share page-kind word and slug, each declares its language, the others and the locale-free default, and crawlers are never redirected.
11. **AC-11 (BR-11, edge 10)** Given a reminder scheduled before a switch to ru, then it goes in ru; a reason text missing in uz-Cyrl sends the whole message in the next locale; a ru guest request gets ru SMS; a ru administrator's invitation arrives in ru by default.
12. **AC-12 (BR-12, edge 12)** Given a ru account, then `latin` sends romanised GSM-7 and `cyrillic` Cyrillic; a code requested on the ru sign-in screen is Cyrillic in one segment; SMS under 2026 display keep 1995 spelling.
13. **AC-13 (BR-13, edge 26)** Given a uz-Cyrl donor, then certificates default to uz-Cyrl and are producible in ru and uz-Latn under one verification code; a registrar working in English prints a ru desk record's certificate in ru; the verification page follows the verifier.
14. **AC-14 (BR-14)** Given Chilonzor, G'uzor, Olmaliq, Shayxontohur and Zarbdor, then uz-Latn lists Olmaliq, Zarbdor, G'uzor, Shayxontohur, Chilonzor; ru sorts ё with е; regions keep the [03 §3] order everywhere.
15. **AC-15 (BR-15, edge 22)** Given 13.10.2026 18:05, then all locales show "13.10.2026" and "18:05", the uz-Latn long date is "13-oktabr, 2026-yil", and another time zone adds "Tashkent time" on screens only.
16. **AC-16 (BR-16)** Given 1360000 so'm and 36.6 °C, then ru shows "1 360 000 сум" and "36,6", en "1 360 000 UZS" and "36.6", SMS use plain spaces and phones read +998 90 123 45 67.
17. **AC-17 (BR-17)** Given 2 and 5 days and a 6-month deferral, then ru reads "2 дня", "5 дней", uz-Latn "2 kun", "5 kun", and `{duration}` shows months.
18. **AC-18 (BR-18)** Given O RhD-negative with a known negative Kell, then uz-Latn reads "O(I) Rh− K−", ru "0(I) Rh− K−", need lists "O(I)−", SMS "O(I) Rh-"; unknown Kell drops "K"; unknown groups read "Not known yet".
19. **AC-19 (BR-19, edges 23, 24)** Given "13/10/26", "05/06/2026", "1,5", "1 500" and "1,500.5", then the year is asked, 5 June is echoed, 1.5 and 1500 are read and the last is refused; look-alikes in a PINFL read as Latin; a 2026-spelling search finds 1995-spelled items.
20. **AC-20 (BR-20)** Given "o‘zbek", "o`zbek" and "o'zbek" saved as uz-Latn text, then all store U+02BB and "ma'lumot" U+02BC; the key's GSM-7 text keeps plain apostrophes.
21. **AC-21 (BR-21, edge 17)** Given an approved table and the switch at 01.01.2027, then screens loaded from 00:00 show 2026 spelling while people's text, PRA-01 texts, region names, slugs, issued documents and SMS stay unchanged and owners get proofreading Tasks; an empty table refuses scheduling.
22. **AC-22 (BR-22, BR-23, edge 21)** Given a release whose keys no active version holds, then CFG-06 keeps it off; a changed review-required source blocks it until re-approved; CFG-05 term lists imported by file still need CFG-05's checker.
23. **AC-23 (BR-24, edge 18)** Given rows with an unknown key, a removed {date}, "{centre}ga", a mixed-script word, markup or an unlisted number, then each is refused with its reason; valid rows take statuses per BR-24; unreadable files are refused; the report exports missing texts.
24. **AC-24 (BR-25, edges 19, 20)** Given administrator A's submission, then A cannot approve and B's approval activates it at the next load; A alone restores the previous version with step-up and B gets a review Task; without another `platform_admin`, `super_admin` is told.
25. **AC-25 (BR-26)** Given a key missing in ru at runtime, then its uz-Latn text shows, never the key; eleven distinct keys falling back on one surface within an hour alert `platform_admin` once.
26. **AC-26 (BR-27, edge 22)** Given ru screens and uz-Cyrl texts 40% longer than English on a device without the U+02BB glyph, then no wording depends on the reader's sex, nothing is cut or boxed and pages declare their language.
27. **AC-27 (BR-28, edge 27)** Given a request from the holder's linked chat, when support changes the language, then the audit holds actor, channel, reason and both values and the holder is told; a relative's request changes nothing; registrars set languages only on desk records.
28. **AC-28 (BR-29)** Given NTF-05, RSP-01 and RUL-02, then none uses language; `centre_inventory` sees no chip; a district language mix below the minimum cell size is suppressed.
29. **AC-29 (5.4, edges 28, 30)** Given `account.suspended` in ru, then restricted screens stay Russian and a change sends no message; `account.deleted` erases settings; `account.merged` keeps the survivor's; `telegram_link: broken → linked` asks nothing; a chat silent beyond `loc.unlinked_chat_choice_days` sees the picker again.
30. **AC-30 (section 9, edges 15, 29)** Given three changes within ten minutes ending at the starting language, then no confirmation is sent; a support change without a linked chat sends one SMS at once; nothing goes to a dormant number; a uz-Cyrl chat is Cyrillic from the picker on; from V1 a proxy gets a dependant's reminders in the proxy's language.

## 14. Open questions

| Row | Behaviour that depends on it | Default assumed | Owner | How the PRD stays changeable |
|---|---|---|---|---|
| `OD-14` | Operator of settings, change records and desk-recorded languages | "Platform operates accounts, requests, pledges, recognition; centres operate medical records, deferrals, results; Telegram, SMS gateways, maps and OneID/MyID are processors" | Legal | Section 10 names the operator; no rule depends on it |
| [03 U9] | Revised alphabet letters, order and date | 1995 display; both spellings accepted | Product owner with legal; letters from the published act | `loc.uz_latn.display_orthography`, orthography table |
| [03 U11] | Long dates, number formats, currency words | CLDR, reviewed (OQ-4) | Product owner with native-speaker reviewers | Seeded locale data |
| State-language duties (unverified; not in the foundation set) | Language of documents for employers and state bodies | Holder's language, uz-Latn always available (BR-13) | Legal (OQ-9) | Per-document setting in DNR-06 |

| # | Question | Recommended default | Owner |
|---|---|---|---|
| OQ-1 | Use CFG-03's `config_change` for versions and `loc.*`, and these translation statuses for LOC-03 content (CFG-07 Q-6)? | Yes, as CFG-05, CFG-07 and GMA-01 do | Lead product manager |
| OQ-2 | When does display switch to 2026 spelling; may people keep 1995? | 1995 at launch; switch on the date the act sets for state bodies' public texts once the table is approved; no personal choice; this meets the inventory's "2026 alphabet" | Product owner with legal |
| OQ-3 | English and uz-Latn blood-group form: "O(I) Rh−" or "O Rh−" (SHD-03 refers here)? | "O(I) Rh−", as BR-18 | Product owner with the RBTC |
| OQ-4 | Who confirms long dates, plurals, number formats and the BR-14 orders? | Contracted native speakers review CLDR values before go-live | Product owner |
| OQ-5 | Add `loc.*` to [02 §16] and the three settings and "translation status" to [00 §2.11] and [00 §2.13] under [00 §1.5]? | Yes | Lead product manager |
| OQ-6 | Default SMS letters for uz-Cyrl and ru readers? | `latin` for cost ([00 §5.1 MS-4]); review with OPS-02 data after three months | Product owner |
| OQ-7 | Segments `/uz/`, `/uz-cyrl/`, `/ru/`, `/en/`, or shorter codes some Uzbek sites use (unverified)? | BR-10's segments; later changes redirect | Product owner with PUB-03 |
| OQ-8 | The inventory says "selectable per user and per channel": one donor language for all channels? | Yes, with `sms_letters` and `staff_language` as the only separate settings; revisit if `loc_switched` shows channel back-and-forth | Product owner |
| OQ-9 | Must documents for employers or state bodies include Uzbek text under the state-language law (unverified)? | Holder's language with the uz-Latn version always available under the same code; DNR-06 adds "Uzbek always included" per document type if legal requires it | Legal with the DNR-06 owner |
| OQ-10 | Map Kazakh, Kyrgyz, Tajik, Turkmen and Turkish browser languages to ru? | No: skipped to the next language or uz-Latn; review `loc_switched` after three months | Product owner |
