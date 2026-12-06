# CFG-02 — Deferral catalogue and questionnaire editor

| Field | Value |
|---|---|
| Feature ID | CFG-02 |
| Portal | Admin Portal |
| Area | Rules and Platform Configuration (CFG) |
| Priority | MVP |
| Status | Draft |
| Depends on | RUL-03, RUL-05, LOC-03 |
| Related | RUL-01, RUL-02, CFG-01, CFG-03, CFG-04, CFG-05, CFG-06, CFG-07, SHD-01, SHD-03, LOC-01, LOC-02, ACC-07, USR-03, USR-06, PRV-02, PRV-03, DEF-01, DEF-02, DNR-02, DNR-07, DNR-09, ELG-01, ELG-03, APT-05, BOT-03, LCY-02, PUB-02, CNT-01, ONB-05, SCH-07, OPS-01 |

## 1. Summary

CFG-02 is the Admin Portal editor in which `platform_admin` [00 P9] changes two versioned catalogues: the deferral catalogue of RUL-03 (the TD, TS, PD and PL codes of [01 §5] and [01 §6], their `deferral.*` parameters, classes and texts, and the malaria-area list) and the questionnaire of RUL-05 (the official form of Ministry of Health Regulation 2556 (registered 15.01.2014, amended 2016 and 2022) App. 1, the pre-check questions and the answer mappings of [01 §7]). Each change set is validated, run against sample answers, signed off as [01 §17] requires, approved by a second administrator and activated as a numbered version at 00:00 Asia/Tashkent; records keep the version they were made under. Ministry of Health orders and Republican Blood Transfusion Center (RBTC) letters thus apply without a software release, and centre physicians [00 P7] get notice, printable forms and a review list of the active deferrals a change touches. Donor-selection rules change often (the UK's JPAC guidelines through numbered change notifications, UK source [01 §1.1], R; RU-1166n replaced an earlier Russian order), while DonorSearch, DonorUA and NHS Give Blood show rules to donors but expose no editor.

## 2. Goals and non-goals

**Goals**

- G1: Every activated version comes from an approved change set with the required sign-off, two administrators and, where BR-26 applies, a passing sample-answer run (the guarantee ELG-01 G4 relies on).
- G2: Every deferral, visit and self-check resolves to the version it was made under for as long as it is kept (BR-7).
- G3: A change expressible with existing attributes takes effect on its date without a release; median time from submission to decision is at most 3 working days.
- G4: No published text is missing, unapproved or mixed-script in a required language (BR-15).
- G5: 90% of change-review Tasks (BR-8) are resolved within `catalogue_editor.review_task_due_working_days`.

**Non-goals** (owner)

- Applying, reviewing, ending and notifying deferrals (DEF-01, LCY-02; only `centre_physician` decides [00 §4.7 SG-1]); serving and signing questionnaires and recording the testing consent (DNR-02, PRV-01, ELG-01; APT-05 and BOT-03 from V1).
- New attributes, duration types, events, answer types, surfaces or enumeration values (RUL-03, RUL-05 and RUL-01 releases); other rule values (RUL-01 seed, CFG-01 from V1); donation types (SHD-03 through CFG-03); operational reason codes (CFG-07); templates (CFG-05); the timers of [02 §16].
- Centre tightening of deferral durations and mappings, not offered at MVP (ONB-05 Q-4); articles and the public deferral table (CNT-01, PUB-02); bulk translation (CFG-04, V1); travel, medicine and vaccine lookups (ELG-03, V1; open question 7).

## 3. Users and roles

| Role | Persona | In CFG-02 | [00 §4.6 M50] |
|---|---|---|---|
| `platform_admin` | [00 P9] | Maker or co-editor; checker of sets they neither made nor edited; requests or confirms cancellations; maintains sample answers | full |
| `centre_physician`, `centre_admin` | [00 P7, P8] | Read active and scheduled versions, differences and printable forms on the Blood Center Portal; receive change notices; physicians also receive change-review Tasks (DEF-01) | read |
| `super_admin` | — | Reads everything; receives "No second approver available" Tasks and blocked-activation alerts | read |
| `compliance_officer` | — | Reads everything, drafts and sign-off files included; receives privacy alerts; may require a sign-off file to be replaced (E-17) | read |
| Other roles, donors, guests | [00 P1, P2] | No access; they meet the published content through DNR-02, ELG-01, LCY-02 and PUB-02 | none |

The Ministry of Health, the RBTC, legal counsel and, for fasting wording, a religious adviser sign outside the platform; their documents are uploaded as sign-off (BR-6).

## 4. User stories

1. As a platform administrator, I want to turn an RBTC letter into a change set, see which centres' deferrals it touches and export a review pack, so that rules change only with evidence.
2. As the checker, I want the difference, warnings, sample results, impact and sign-off on one screen, so that nobody changes a medical rule alone.
3. As a centre physician, I want notice, printable forms and my centre's affected deferrals before the date, so that I can decide on each.
4. As a platform administrator, I want an urgent safety tightening to take effect at once, even over pending changes.
5. As the checker, I want to reject a set with a coded reason when its sign-off does not match, so that the maker continues from a copy.
6. As the compliance officer, I want an alert before a class change or a change to the testing consent or declaration; and a version that fails its checks at 00:00 must stay blocked, never half-applied.

## 5. How it works

### 5.1 Entry points

- Admin Portal "Rules › Deferral catalogue and questionnaire": tabs "Deferral reasons", "Questionnaire", "Malaria areas", "Sample answers", "Change sets" and "Confirmations"; "New change set" on every list and item page.
- Blood Center Portal: read-only tabs "Deferral catalogue" and "Questionnaire" on CFG-03's page "Rules and reference data", with "Print forms" and "Report a problem" (a USR-06 ticket naming the item and version).
- Deep links in section 9 messages and from DEF-01, DNR-09 and CNT-01. No donor, bot or public entry point.

### 5.2 Main flow

Example: the Ministry of Health and the RBTC answer CNF-31 with a new `deferral.sexual_risk_months`.

1. The maker opens "New change set" (title, reason, source); each item touched is based on its latest version, scheduled changes included, and locked to the set (BR-2).
2. The maker edits. Each save is validated (BR-9 to BR-22) and audited, warnings need a comment, texts show their LOC-03 status (BR-15), and the system sets the kind (BR-5) and marks each change Stricter, Looser or Neutral (BR-25).
3. The maker reviews the difference and impact (BR-24), runs the sample answers (BR-26) and exports a review pack (difference, impact counts, sample results) for signature.
4. With sign-off attached (BR-6) and an effective time set (BR-4), the maker submits: `config_change: draft → pending_approval`. Other platform administrators get a Task, and `compliance_officer` a privacy alert where section 9 says so.
5. A checker (BR-3) acknowledges each warning on a fresh run and approves with step-up confirmation (`→ scheduled`, or `→ active` on approval), or rejects with a `config_change_decision` code (CFG-07) and a comment. Approval sends the change notice, makes forms printable (BR-27) and tells CNT-01 which codes changed or retired (CNT-01 BR-20).
6. At 00:00 Asia/Tashkent on the date the system revalidates (BR-23), applies the difference and numbers the new version (BR-1); readers switch (BR-7), DEF-01 creates the change-review Tasks (BR-8), and the activation notice and report follow at 08:00.

### 5.3 Alternative flows

- **Text or metadata set:** no sign-off for staff labels, search terms, order, notes or the knowledge-base flag; medical texts need RBTC text approval (BR-6). Effective on approval or on a date.
- **Urgent set:** tightenings or a restore only, justified and signed off; effective on approval, marked "Urgent", and able to override locks (BR-25).
- **Restore:** "Restore from version N" pre-fills chosen items with version N's content and cites its sign-off. Records made under the faulty version keep it and are counted per centre in the activation report.
- **Confirmation:** when a CNF owner confirms a default that no reader uses differently, a confirmation set attaches the document, closes the CNF row and sets the item's status to V [01 §1.2]; a checker approves it and no version is created. A confirmed malaria list or a changed value is a rule set.
- **Reject, withdraw, discard, cancel:** "Copy to new draft" carries content, sign-off, cases and comments into a new set linked to the rejected one; the maker may withdraw a pending set or discard a draft, and idle drafts expire (BR-2). A scheduled set is cancelled when one platform administrator requests it with a `config_change_decision` code and another confirms with step-up; centres get "Change withdrawn".
- **Launch seed:** version 1 of both catalogues loads from seeded configuration [00 §2.15 Seeded configuration]: [01 §5.2] to [01 §6.2] with the classes of [01 §5.4]; [01 §7.2] to [01 §7.4] with Regulation 2556 App. 1 as amended 12.12.2022; the RBTC's sample answers; the country list. Its maker is `system`; a platform administrator approves it with the RBTC's routine medical sign-off [01 §1.2] and CNF-40 and CNF-41 recorded, before CFG-06 opens the first region.
- **From V1:** CFG-04 imports translations only into change sets (CFG-04 BR-8, BR-9): rows for an item in another administrator's open set are held for that maker, the rest open a text set "Translation FILE-ID".

### 5.4 States and transitions

`02-lifecycles` has no configuration machine. CFG-02 uses `config_change`, which CFG-03 proposes (CFG-03 open question 1) and CFG-01, CFG-05 and CFG-07 use; it replaces the `catalogue_version` machine of earlier drafts (CFG-07 Q-1; open question 5). One change set is one `config_change`, touching one or both catalogues, with the flags `base_changed` and `activation_blocked`; no state or transition is added. A version is in force from its activation to the next of its catalogue, and a code is in use from the version that adds it to the one that retires it; neither has a machine.

| State | Meaning | Allowed transitions | Who or what triggers | Side effects |
|---|---|---|---|---|
| `draft` | Being edited; locks its items | → `pending_approval` with no blocking error, `base_changed` cleared and a passing run where BR-26 needs one; discarded by the maker, or by `system` after `catalogue_editor.draft_expiry_days` idle | Maker, co-editors, `system` | Locks released on discard; Notify maker [personal, T] |
| `pending_approval` | Read-only; awaits a checker | → `scheduled`; → `active` (on approval, BR-4); → `rejected` (code, comment); → `withdrawn` (maker, or `system` when the maker loses the role) | Checker, maker, `system` | Task and reminders to other administrators [personal, T]; privacy alert [personal, T] |
| `scheduled` | Approved; waits for 00:00 on its date | → `active` after revalidation (BR-23); → `cancelled` | `system`; two `platform_admin` holders | Change notice [personal, T]; forms printable; CNT-01 told |
| `active` | Its versions are in force | → `superseded` once every version it created is superseded | `system` | Readers switch; DEF-01 Tasks; activation notice and report [personal, T] |
| `superseded` | Its versions answer for their period and their records | None | `system` | None |
| `rejected`, `withdrawn`, `cancelled` | Ended without effect | None; "Copy to new draft" | Checker; maker or `system`; two `platform_admin` holders | Locks released; Notify maker [personal, T]; "Change withdrawn" to centres after a cancelled scheduled set |

### 5.5 Screens and key UI elements

- **Overview:** per catalogue the version in force, scheduled and open sets (makers, locked items), blocked activations and open CNF rows.
- **Item lists and pages** (deferral reasons, questions, malaria areas): search in either script and every apostrophe form (LOC-02); every attribute, parameter (value, unit, source, status, floor), text with its LOC-03 status, usage counts (BR-24) and version history; "Edit in change set"; question "Preview" per surface, variant and language.
- **Sample answers:** cases, expected results and last run; "Try with sample answers" runs an unsaved case.
- **Change set:** difference, validation, warnings with comments, impact, sample run, sign-off, effective time and comments. "Approve" and "Reject" are hidden from the maker and co-editors; "Withdraw" is the maker's; scheduled sets offer "Request cancellation", "Confirm cancellation" and "Retry activation". **Print preview** per variant and edition; **Confirmations** lists CNF rows with owners and linked sets.
- **Blood Center Portal tabs:** active and scheduled versions ("From DD.MM.YYYY"), differences, all texts and "Print forms"; never drafts, sign-off files, impact counts or sample cases.
- **States:** "Computing impact"; "Validation unavailable, try again" (submission and approval disabled); "Not saved"; "Changed by NAME at HH:MM; reload" ([02 R-4]); "No second approver available"; "Activation blocked: REASON".

## 6. Business rules

**Versions and change control**

- **BR-1 Catalogues and versions.** The deferral catalogue holds codes with their attributes, parameters and texts, and the malaria-area list; the questionnaire holds questions, variants, options, follow-ups, mappings and the printable layout. One version of each is in force at a time. Versions are numbered from 1, the seed, in activation order: activation applies a change set's difference to the version in force and gives the result the next number.
- **BR-2 Change sets and locks.** Every change is a change set. An item (a code with its parameters and texts; a question with its options, follow-ups and mappings; a malaria-area row) is in at most one open (`draft` or `pending_approval`) set; an item that a scheduled set changes may be changed again only by a set taking effect later or by an urgent one (BR-25). Two sets of one catalogue cannot be scheduled for the same date, and a set touching both catalogues activates both or neither. A draft idle for `catalogue_editor.draft_expiry_days` is discarded after a warning three days before. Nothing published is edited; versions, sets and sign-off files are never deleted, and sample cases are retired, never deleted.
- **BR-3 Maker and checker.** Approval needs a `platform_admin` who neither made nor edited the set, with step-up confirmation ([00 §4.7 SG-3, SG-4]; [00 §6.2 PR-9]; ACC-07 BR-21), and covers exactly the reviewed content; of two simultaneous checkers the first commit wins ([02 R-4]). No other role approves, `super_admin` included; without an eligible checker the set waits and `super_admin` gets a "No second approver available" Task (USR-03). Role and undertaking are checked at every commit (SG-5, SG-6); a maker who loses either has their open sets withdrawn by `system`.
- **BR-4 Effective time.** A set takes effect at 00:00 Asia/Tashkent on a date, or "on approval" at the approval minute. A rule set's date is at least `catalogue_editor.min_notice_days` calendar days after approval: the maker picks a date or "Earliest allowed", and a date that is too close at approval makes approval fail with the earliest date (the checker then rejects with `wrong_effective_date`). "On approval" is allowed for text, metadata, confirmation, settings and urgent sets. Nothing takes effect in the past.
- **BR-5 Kinds.** A rule change alters what an item decides: a code's existence, retirement, source, duration type, parameter values (BR-12), events, linked code, applies-to, class, restricted-topic flag, origin, physician exception or self-check flag; a question's existence, official text, answer type, options, follow-ups, look-back, flags, variants, surfaces, filters or mappings; a malaria row's existence, status, sub-areas, validity or confirmation. Texts, search terms, order, notes and the knowledge-base flag are text or metadata changes. The system sets the kind; one rule change makes the whole set a rule set.
- **BR-6 Sign-off.** Each rule change carries dated sign-off (body, reference, date, files) from the item's CNF owner [01 §17], else the RBTC; a change that follows or needs a legal act (BR-10, BR-13, BR-17) also cites the act (number, date, article or item) with Ministry of Health sign-off. Class changes need the RBTC and legal (CNF-33), tightenings the RBTC only. Medical texts (personal reason, public and staff guidance, plain-language, "Why we ask", advice and translations of official questions) need RBTC text approval per language ([01 §7.1] R-QST-08, R-QST-09); fasting wording (PQ-12) also a religious adviser's (CNF-40, CNF-41). A foreign source never suffices [00 §5.4 LC-7]. A wrong body or a future date blocks submission, naming the owner required. A restore cites the restored version's sign-off.
- **BR-7 Records keep their version.** A deferral stores its code and catalogue version [02 §8.3]; a visit the questionnaire version and variant on entering `attendance.in_screening` [02 §7.1]; a self-check, a `deferral.self_declared` record and a home draft (APT-05, V1) the versions in force when they started (ELG-01 BR-2, BR-26); an SCH-07 package (V1) those in force on the session date, scheduled ones included. Rule attributes on a record never change. Labels and donor texts render from the latest active version, but a text that a later version stops using (a class A reason text after a class change) stays available to the records that need it, and issued documents (DNR-06) keep theirs.
- **BR-8 Change-review Tasks.** CFG-02 never changes a deferral. When an activated version changes a code's duration type, duration parameter, events, linked code or applies-to, or retires it with a replacement, DEF-01 gives each issuing centre's `centre_physician` holders one Task for the activation, listing by code the centre's `deferral.active` records whose end, end rule or covered types would differ (all of them for a retired code), due after `catalogue_editor.review_task_due_working_days`. Per record the physician lengthens the end (an audited edit), supersedes it with a record under the new version (`deferral: active → ended`, reason `superseded`), reinstates it where the act allows ([01 §5.1] R-DEF-03), or leaves it to run out, which is the default. Permanent records are listed for information only ([02 §8.3] invariant 4); self-declared ones are not listed. A closed or suspended centre's records go to its successor (CTR-01), else into the activation report's counts.

**Deferral reasons**

- **BR-9 Codes.** A code is TD, TS, PD or PL, two digits and an optional lower-case letter (TD-01a): unique for all time, never renamed, reused or moved between families. A retired code stays in later versions and shows "(retired)" on records; it cannot be applied, mapped, self-checked or added to a sample case. A retirement may name a replacement code, which DEF-01 offers in review.
- **BR-10 Families and classes.** PD codes are permanent and cite Regulation 2556 App. 2 Section I; TD codes cite Section II and are fixed, event-based, until normalised or pending review; TS codes take any type but permanent; PL codes are permanent, indefinite (PL-05) or permanent for named types (PL-06). Every PD and PL code and every code flagged restricted-topic (seeded: TD-10, TD-12, TD-22, TS-09, TS-10, TS-14, TS-19, TS-20) is class C [01 §5.4] and cannot be lowered. Adding or retiring a PD code needs the amending act; retiring a PL code needs its CNF owner's sign-off (the Ministry of Health's for PL-01). A condition the law moves between Sections I and II is retired and replaced by a code of the new family (E-25, E-26). A class change applies to deferrals recorded from its effective date; existing records keep their stored class (LCY-02 BR-3).
- **BR-11 Duration types** [01 §5.1]. Fixed: a duration parameter above zero, a start event and optionally a linked code it never ends before (TD-06b after TD-06a). Until normalised: a minimum parameter. Until confirmed: a retest parameter or none. Event-based: an end event or an enumeration parameter (`deferral.prison_release_rule`, `deferral.low_weight_height_rule`). Pending review, indefinite and permanent: no parameter; only a physician ends them ([01 §6.3] R-PRM-03). Events come from RUL-03's lists and a linked code must be in use; new events, types or units are RUL-03 releases. Dates follow the parameter's unit ([01 §1.4] R-DATE-02 to R-DATE-05).
- **BR-12 Parameters edited here.** CFG-02 edits every `deferral.*` parameter of [01 §5.2] and [01 §5.3]: durations and minimums, `deferral.malaria_area.floor_months`, `deferral.stay_abroad.trigger_months`, `deferral.brucellosis_fractionation_exception`, `deferral.prison_release_rule` and `deferral.low_weight_height_rule` (values from RUL-01's supported list). Each change becomes a RUL-01 parameter version at the set's effective time; CFG-01 shows them read-only (CFG-01 BR-1). A parameter two codes share (`deferral.malaria_history_years`: TD-11a and TS-18) changes both, and the difference names both. Read-only here, naming their editor: `result.indeterminate_retest_after_days`, `result.alloantibody_retest_after_days` [01 §8.2] and `eligibility.platelets.antiplatelet_free_days` [01 §5.3] (RUL-01 seed; CFG-01 from V1). The timers `deferral.review_due_working_days` and `deferral.self_declared_default_days` [02 §16.6] are not edited here.
- **BR-13 Legal floors.** A value sourced from an act (status V) never goes below the act, a ranged value stays in range (`deferral.malaria_area_months` not below `deferral.malaria_area.floor_months`) and no floor is lowered, unless the set cites the amending act and article ([01 §1.5] R-OVR-01). Lengthening needs only BR-6 sign-off; values with status R or P move either way with their CNF owner's sign-off.
- **BR-14 Applies-to.** "All types" or SHD-03 donation types that are in force or not yet in force on the effective date, never Closed ones; a set of types makes the code type-limited ([01 §5.1] R-DEF-02; [02 §8.3]).
- **BR-15 Texts.** A text counts only when its LOC-03 status is `approved` against the current source (LOC-01 §5.4); a required text that is `missing`, `unreviewed` (LOC-02 derivations included) or `stale` blocks submission. Required: every code's staff label in uz-Latn, uz-Cyrl, ru and en; public guidance ("Must not donate if", "May donate when") in uz-Latn, uz-Cyrl and ru for codes flagged knowledge base or self-check; a personal reason text in those three for class A codes (class B and C use the fixed wordings of [00 §5.1]); for questions on a self-service surface, plain-language and "Why we ask" texts in those three, and for official questions RBTC-approved uz-Latn and ru translations; option labels in every required language. Durations and dates appear only as `{duration}` and `{end_date}`: other variables are refused, and a numeral with a time unit ("6 oy") warns. Mixed-script words, phone numbers, handles, e-mail and web addresses are refused (LOC-01 BR-24).
- **BR-16 Malaria areas.** The list holds countries (ISO 3166-1 alpha-2; names in four languages; up to 20 aliases per language) with a status (none, whole country, listed sub-areas), sub-areas, validity, source and a confirmed flag, read by TD-11b and PQ-06; and the Uzbek districts (SHD-01 codes) whose climate allows malaria, read by DEF-02 for testing from V1 ([01 §8.1]). Rows for one country or sub-area never overlap in validity. The foreign part is seeded "unconfirmed" from WHO's list of malaria-endemic countries (R, unverified) and the Uzbek part starts empty (CNF-29). Unconfirmed rows show to staff as "Unconfirmed (RBTC)" and are never offered to donors (ELG-01 E-9; ELG-03 BR-3) until an RBTC-signed rule set confirms them.

**Questionnaire**

- **BR-17 Official form.** Every questionnaire version holds every App. 1 question and field ([01 §7.2], [01 §7.3]) in App. 1 order in both variants (first-time or lapsed; regular), with the uz-Cyrl official text exactly as published (Latin look-alike letters refused). Adding, removing or rewording one needs the amending act and Ministry of Health sign-off, plus RBTC sign-off for its mappings. The App. 1 physician block prints as fixed layout; its fields are DNR-02's and DNR-03's.
- **BR-18 Consent, declaration and pre-fill.** Q-20 and D-01 are mandatory, on the on-site and print surface only, and never pre-filled; refusal or absence stops the donation ([01 §7.1] R-QST-02, R-QST-03; [01 §4.4] R-SCR-07). The regular variant pre-fills only questions flagged for it, never a "today" look-back, and still shows every official question for confirmation ([01 §7.1] R-QST-07).
- **BR-19 Mappings suggest.** A mapping links an option, or an option plus a follow-up value, to effects: deferral codes, physician review (TS-13), stop, an extra test of [01 §8.1], advice, record only, or a rule check ([01 §4.4] R-SCR-01, R-SCR-08; [01 §3.1] R-INT-07). It never applies a deferral ([01 §7.1] R-QST-05). It may raise the class of a code it suggests (Q-10 raises TS-13 to C), never lower it.
- **BR-20 Mapped codes.** A mapped code is in use in every deferral catalogue version in force alongside the questionnaire version and is not of laboratory or self-declared origin; mappings on a self-service surface target only codes flagged self-check. A fixed code starts from a date follow-up, else the answer date ([01 §1.4] R-DATE-07).
- **BR-21 Look-back.** An official question's window is a number with a unit, "today", "current", "ever" or "none", as App. 1 states. A pre-check question's window is the duration of its mapped code (the longest of several), rendered from the parameter so that it moves with it (ELG-01 BR-2). A warning shows when a question looks back less than a fixed code it maps to and no other question covers that code ([01 §7.5]).
- **BR-22 Surfaces and filters.** Surfaces are on-site and print, self-check (ELG-01) and, from V1, home (APT-05) and bot (BOT-03). Official questions appear on site and in print in both variants; pre-check questions only on pre-visit surfaces ([01 §7.1] R-QST-06). A negatively phrased question (Q-02) reaches a self-service surface only with approved plain-language text and its trigger on the option that states the meaning (R-QST-08). Free-text questions (Q-21) never reach the self-check or bot, and a question that can suggest a class B or C code never reaches the bot (ELG-01 BR-22). Sex filters fit only women's questions, donation-type filters only pre-check questions. On a self-service surface no trigger option maps to advice or record only alone, except on questions flagged "on the day" (seeded PQ-12 to PQ-14; ELG-01 BR-8), so that a deferring answer never reads as eligible (ELG-01 G4).

**Activation, safety and audit**

- **BR-23 Activation revalidates.** Activation re-runs every blocking validation against the version it builds on, the SHD-03 types and the RUL-01 parameters. On a blocking error the set stays `scheduled` with `activation_blocked`, nothing of it applies, and administrators are alerted at once and daily at 09:00 until "Retry activation" (one `platform_admin`, step-up) passes or the set is cancelled. Technical failures retry automatically before any new record commits.
- **BR-24 Counts only.** Impact and usage figures are counts by code, centre and region (active deferrals, those whose end would differ, deferrals recorded in the last 12 months, mappings, sample cases, CNT-01 articles), never donor identities (PRV-02); a cell below `disclosure.min_cell_size_count` (GMA-03) reads "fewer than K". CFG-02 never messages donors.
- **BR-25 Base changes and urgency.** When another set of the same catalogue is scheduled, activated or cancelled, open sets based on an earlier state get `base_changed`: the maker reviews the rebased difference with conflicts marked, and validation and the sample run repeat before submission or approval. Each change is marked Stricter (a longer duration or minimum, a later linked end, wider applies-to, a stricter class, a new code, question, mapping or malaria row, a longer look-back), Looser (the reverse, a retirement, a removal, pre-fill switched on) or Neutral (everything else). An urgent set (justification of 20 to 1,000 characters) holds only Stricter or Neutral changes, or a restore; it may take effect on approval and include items locked elsewhere, giving open sets on them `base_changed` and scheduled sets that change them `activation_blocked` (cancel and redo).
- **BR-26 Sample answers.** The library holds fictitious cases (variant, surface, sex, donation types, answers with dates relative to the check date, and the expected suggestions or self-check outcome), seeded with the RBTC's sample answers and at least one case per self-service trigger option. A rule set touching the questionnaire or a mapped or self-checked code is submitted and approved only with a passing run on its current content: no case errs; no case expecting a code returns none; every changed result is marked "intended" with a comment; every self-service trigger option has a case; and the run is younger than both `catalogue_editor.sample_run_max_age_hours` and the last edit, or it re-runs when the review opens. Administrators edit cases under audit, and the checker sees the cases changed since the set's base. Case names and notes refuse 14-digit and +998 numbers.
- **BR-27 Printable forms.** From approval each questionnaire version offers forms per variant and edition: uz-Cyrl (official text), uz-Latn and ru (the RBTC-approved translation beside the official text), and en from V1 (LOC-04). Forms follow App. 1 order, include the physician block and carry on every page a footer with catalogue, variant, edition, effective date and time, the version number once active, and page number [00 §5.3 DP-5]. Blank forms hold no personal data.
- **BR-28 Audit.** Every save (old and new values), transition, sign-off upload and view, export, sample run, case edit, form generation, cancellation step, retry, activation and Task trigger is audited with actor, role, scope and time (PRV-03; [02 R-2]; [00 §4.7 SG-13]).

**Configurable parameters.** `catalogue_editor.*` are proposed feature settings, like CFG-01's `rule_profile_editor.*`, neither rule-profile nor lifecycle parameters [00 §5.5 RF-2]; they change through a settings change set (maker and checker, effective on approval).

| Name | Default | Range | Who can change |
|---|---|---|---|
| `catalogue_editor.min_notice_days` | 7 calendar days | 1-60 | `platform_admin`, maker and checker |
| `catalogue_editor.draft_expiry_days` | 30 days idle | 7-90 | Same |
| `catalogue_editor.approval_reminder_working_days` | 2, then every working day | 1-5 | Same |
| `catalogue_editor.review_task_due_working_days` | 10 | 5-30 | Same; proposed to DEF-01 (open question 6) |
| `catalogue_editor.sample_run_max_age_hours` | 24 | 1-72 | Same |
| `catalogue_editor.attachment_max_mb` | 10 per file | 1-25 | Same |
| `deferral.*` parameters of BR-12 | As in [01 §5.2], [01 §5.3] | The floors of BR-13 | `platform_admin` through rule sets with BR-6 sign-off |
| Read only: `disclosure.min_cell_size_count` | 10 | — | GMA-03 |

## 7. Data

| Field | Type | Required | Validation / allowed values | Notes (personal data; visible to) |
|---|---|---|---|---|
| Change set | ID CS-YYYY-NNN; title (120); reason (20-1,000); source (500); kind (system-set: rule, text, confirmation, restore, settings, seed); catalogues; effective time (date, "Earliest allowed", "On approval"); urgent flag and justification (20-1,000); `base_changed`, `activation_blocked`; `config_change_decision` code and comment (1,000) | Yes; justification if urgent | BR-2 to BR-5, BR-25 | Maker, co-editors, checker and cancellers with times are staff personal data; platform roles only |
| Sign-off | Body (Ministry of Health, RBTC, legal, religious adviser); reference (60); date; act number, date and article or item; up to 5 PDF, JPG or PNG files within `catalogue_editor.attachment_max_mb`; items covered | Rule changes and medical texts (BR-6) | Date not in the future; other types or sizes refused, naming the allowed ones | May name officials, never donors; platform roles only; each view audited |
| Code | Code; family; status (in use, or retired with version and replacement); source (act and article or item, or a source code of [01 §1.1]); status V, R or P [01 §1.2]; CNF row; duration type; parameters; start and end events; linked code; applies-to; class; restricted-topic flag; origin (physician, laboratory, system rule, self-declared); physician exception with source (TD-09); self-check and knowledge-base flags | Yes, per BR-11 | BR-9 to BR-14; self-check off for laboratory or self-declared origin | M50 read roles |
| Code texts | Staff label (80) and staff guidance (500) in four languages; personal reason (300) and two public guidance texts (1,000 each) in three; search terms (20 per language, 40 characters each) | BR-15 | BR-15; duplicate search terms warn | Read by LCY-02, ELG-01, PUB-02, DNR-09 |
| Question | Code (Q-nn, Q-Hn, Q-On, Q-Wn, Q-Pn, D-nn, PQ-nn), unique for all time; set (official, pre-check); section; order; flags (negatively phrased, women's, mandatory, pre-fill, on the day); variants; surfaces; sex and donation-type filters | Yes | BR-17, BR-18, BR-22 | Read by DNR-02, ELG-01 |
| Question texts | Official uz-Cyrl (500, official questions only); translations in uz-Latn, ru, en (500); plain-language (300) and "Why we ask" (500) in uz-Latn, uz-Cyrl, ru, optionally per variant | Official text for official questions | BR-15, BR-17, BR-22 | |
| Answer model and look-back | Type (yes/no, single or multiple choice, date, number with unit, free text, acknowledgement); up to 12 options; follow-ups (date, exact or month and year; kind choice); look-back (number with unit, today, current, ever, none, or "From mapped code" for pre-check questions) | Yes | BR-15, BR-21 | Date follow-ups give start dates (BR-20) |
| Mapping | Question; condition (option, or option plus follow-up value or range); effect; targets; class floor; advice text (300) in three languages | No | BR-19, BR-20, BR-22 | |
| Malaria row; testing district | Country (ISO 3166-1 alpha-2), names, aliases, status, sub-areas, valid from and to, source (500), confirmed flag; SHD-01 district code with validity and source | Country, status, valid from, source; district code, from, source | BR-16 | Read by ELG-01, DNR-02; ELG-03 and DEF-02 from V1 |
| Sample case | Name (80); variant; surface; sex; types; answers; expected result; note (300); last run | Yes | BR-26 | Fictitious; platform roles only |
| Version | Catalogue; number; effective date and time; change set; superseded at | System | BR-1 | M50 read roles |

Reference data: SHD-03 donation types and their derived availability (through CFG-03); SHD-01 districts and successors; ISO 3166-1 countries with names in four languages, seeded here; RUL-03 start and end events, each saying whether a condition can be "still ongoing" (ELG-01 BR-5); RUL-01's parameter dictionary (units, supported values, floors); the tests of [01 §8.1]; CFG-07's `config_change_decision` codes; [01 §17]; LOC-01 text statuses. Seeded at MVP [00 §2.15 Seeded configuration]: version 1 of both catalogues (section 5.3), the sample library, the country list and the default settings; the `result.*` and `eligibility.*` values that codes read stay in the RUL-01 seed until CFG-01 (V1).

## 8. Edge cases and error handling

| # | Scenario | Expected behaviour |
|---|---|---|
| E-1 | Two administrators save the same field of one set | The later save is refused: "Changed by NAME at HH:MM; reload" ([02 R-4]) |
| E-2 | Only one usable platform administrator, or all others edited the set | The set waits; `super_admin` gets one "No second approver available" Task to assign another (USR-03; ACC-07 BR-21) and never approves |
| E-3 | Two checkers approve at once | The first commit wins; the other sees "Decided by NAME" |
| E-4 | A maker loses the role or the undertaking lapses with sets open | `system` withdraws them (BR-3); "Copy to new draft" keeps their content |
| E-5 | Another version of the catalogue is scheduled, activated or cancelled under an open set | `base_changed`; conflicts shown; the maker re-confirms (BR-25) |
| E-6 | A draft is left idle | Warning three days before `catalogue_editor.draft_expiry_days`, then discarded with its locks released |
| E-7 | A safety issue concerns an item locked in a routine draft or scheduled set | Urgent set over the lock: the draft gets `base_changed`, the scheduled set `activation_blocked` (BR-25) |
| E-8 | Two sets of one catalogue ask for the same date | The second is refused: "Date taken by CS-…; choose another date" (BR-2) |
| E-9 | At approval the picked date no longer leaves the notice period | Approval fails with the earliest date; reject with `wrong_effective_date` and copy, or use "Earliest allowed" (BR-4) |
| E-10 | Validation, impact or the sample run is unavailable | "Validation unavailable, try again" disables submission and approval; an urgent set may be approved while impact computes, its counts joining the activation report |
| E-11 | Bedonor is down at 00:00 | Activation on recovery, before any new record commits; nothing back-dated |
| E-12 | A code picker opened before 00:00 commits after it | The new version applies: a retired code is refused ("This code was retired; choose another"); a changed end date shows before saving |
| E-13 | One catalogue of a two-catalogue set fails at activation | Neither activates (BR-2, BR-23) |
| E-14 | SHD-03 closes a donation type named in applies-to | Scheduled set: `activation_blocked`. Active code: an administrator Task; DEF-01 applies the code to its remaining types; a code left with none cannot be applied until fixed |
| E-15 | A visit in screening, a home draft (APT-05, V1) or a self-check spans an activation | The visit keeps its version; DNR-02 matches drafts by question code and shows changed questions unanswered; an unsaved self-check result is withdrawn (ELG-01 BR-26) |
| E-16 | An offline session (SCH-07, V1) runs across an urgent activation | Records keep the downloaded version; after sync DEF-01 lists for the physician those the new version would have flagged ([02 R-8]) |
| E-17 | A sign-off file contains donor data | The maker confirms at upload that files are official and free of donor data; `compliance_officer` may mark a file "Replace", blocking approval until a new one is attached; the old file stays restricted for audit |
| E-18 | A sign-off from the wrong body or dated in the future, or a lowered class on a PD, PL or restricted-topic code | Blocked, naming the owner or rule (BR-6, BR-10) |
| E-19 | A compromised administrator account submits a harmful change | It still needs another administrator, step-up and sign-off; `compliance_officer` and centres are told; `super_admin` suspends the account (USR-03) and an urgent restore follows |
| E-20 | SHD-01 renames, merges or splits a testing district | Readers follow the SHD-01 BR-16 successors at once; a Task asks for a metadata set recording them; for a split the RBTC names the successors that keep testing |
| E-21 | A country is renamed, changes its ISO code or splits | New rows from that date; old rows get a valid-to date; records keep the names in force at capture |
| E-22 | A code to be retired is mapped by a questionnaire version in force or scheduled | Blocked unless the same set removes those mappings |
| E-23 | A code with active deferrals is retired | Allowed; records run to their end shown "(retired)"; with a replacement they enter DEF-01 Tasks (BR-8) |
| E-24 | A shared parameter changes (TD-11a and TS-18) | Difference, impact and Tasks name both codes (BR-12) |
| E-25 | A duration lengthens, or the law moves a condition to the permanent list (TD retired, PD added) | Records unchanged; Tasks; the physician lengthens or supersedes with the new code |
| E-26 | The law moves a condition off the permanent list (for example PD-08 under CNF-36) | PD-08 is retired with the new TD code as replacement; PD-08 records stay `deferral.active` and permanent, listed for information only (open question 2) |
| E-27 | A code's class changes | Existing records keep their class and last approved reason text (BR-7, BR-10); new records take the new class; `compliance_officer` is alerted |
| E-28 | A legacy import (DNR-07) names a retired code | CFG-02 returns the version in force on the issue date; the record is accepted only inside the code's in-use period |
| E-29 | A rule is needed for one region only (a local outbreak) | No regional catalogue: physicians use TS-13 or existing codes; a regional rule needs a RUL-03 release (as CFG-01 E-15) |
| E-30 | A text is `missing`, `unreviewed` or `stale`, holds `{centre}`, a +998 number, a web address or a mixed-script word, or the official uz-Cyrl text carries Latin look-alike letters | Blocked, naming field and language (BR-15, BR-17); "6 oy" only warns |
| E-31 | Donor English and Karakalpak become required with LOC-04 (V1) | Versions in force stay valid and readers fall back per LOC-01; a set touching a text then needs the new languages |
| E-32 | RBTC approval of uz-Latn or ru question texts is missing at go-live | Official uz-Cyrl text on site; self-service surfaces off in that language (ELG-01 BR-24; open question 3) |
| E-33 | Paper forms of an older version are used after activation [00 §5.3 DP-5] | The footer identifies the version; back-entry records it [00 §5.3 DP-6]; DNR-02 shows the physician which questions changed |
| E-34 | The Blood Center Portal tabs are unavailable at a centre | Printed forms of the version in force stay valid; nothing is back-entered in CFG-02 |
| E-35 | A new self-service trigger option has no sample case, or cases are edited while a set is open | Submission blocked until a case covers it; cases changed since the base are listed for the checker and audited (BR-26) |

## 9. Notifications and integrations

| Message | Trigger | Recipient | Class | T or B | Channels | Timing and notes |
|---|---|---|---|---|---|---|
| Approval needed; reminder | `config_change: draft → pending_approval` | Other `platform_admin` holders | `personal` | T | Admin Portal Task; Telegram (NTF-01); email | At once; reminders after `catalogue_editor.approval_reminder_working_days`, then each working day at 09:00 |
| No second approver available | BR-3 | `super_admin` | `personal` | T | Admin Portal Task; Telegram | Once per set |
| Decision, withdrawal, discard, base changed, expiry warning | `→ scheduled`, `→ active`, `→ rejected`, `→ withdrawn`, discard; BR-25; three days before expiry | Maker, co-editors | `personal` | T | Admin Portal; Telegram | At once (expiry warning at 09:00); code and comment |
| Change notice | Approval of any questionnaire change or deferral-catalogue rule change; `scheduled → cancelled` | `centre_physician` and `centre_admin` of `centre.active` centres; `compliance_officer`; `super_admin` | `personal` | T | Blood Center Portal notice; staff bot (ONB-06); email | At approval; catalogue, date, summary, link; "Urgent" or "Change withdrawn" |
| Activation notice and report | Scheduled `→ active` at 00:00 | Same staff; the report to maker and checker | `personal` | T | Same; report in the Admin Portal | 08:00 on the effective day; Tasks per centre, retries, restored-record counts |
| Privacy alert | Submission and approval of a class change, a restricted-topic flag change, or a change to Q-20 or D-01 | `compliance_officer` | `personal` | T | Admin Portal; email | At once; old and new values |
| Activation blocked | BR-23 | `platform_admin` holders; `super_admin` | `personal` | T | Admin Portal; Telegram; email | At the failure, then daily at 09:00 |
| Change-review Task | BR-8 | The issuing centre's `centre_physician` holders | `personal` | T | Blood Center Portal Task; staff bot | Sent by DEF-01 after activation; the bot names codes and counts, never a donor |

Staff messages name no donor and carry no medical information about anyone; `personal` is the stricter class [00 §5.1 MS-1, MS-3], and bot messages go only to verified linked chats [00 §5.1 MS-5].

- **Calls:** RUL-01 (parameter versions); RUL-03 and RUL-05 (models, events, publication); LOC-01, LOC-02, LOC-03 (statuses, derivation, cross-script search); SHD-01; SHD-03 through CFG-03; CFG-07; ACC-05 (step-up); ACC-07 (four eyes); USR-03; NTF-01, NTF-03; PRV-03; GMA-03.
- **Triggers:** DEF-01 change-review Tasks; CNT-01 BR-20 (`rule_changed`, `code_retired`) at approval.
- **Read by:** DEF-01, DNR-02, DNR-07, DNR-09, ELG-01, LCY-02, PUB-02, CNT-01 and CFG-05 (class, read-only); from V1 APT-05, BOT-03, ELG-03, SCH-07, DEF-02, CFG-04 (imports through change sets) and OPS-01 (configuration history). USR-06 receives "Report a problem" tickets.

## 10. Permissions and privacy

- **Capability** [00 §4.6 M50]: `platform_admin` full; `centre_physician`, `centre_admin`, `super_admin` and `compliance_officer` read; others none. Centre roles see active and scheduled versions only, never drafts, sign-off files, impact counts or sample cases. Medical values change only after the sign-off of [01 §17].
- **Safeguards** [00 §4.7]: four eyes (SG-3, BR-3); step-up for approval, cancellation confirmation and "Retry activation" (SG-4); an accepted undertaking (SG-5); role and scope at every commit (SG-6); audit (SG-13, BR-28).

| Data | Kind | Legal basis under Personal Data Law ZRU-547 (2019) | Operator |
|---|---|---|---|
| Catalogue content, versions, sample cases | Not personal; cases fictitious | — | Platform |
| Makers, checkers, comments, audit entries | Staff personal data | Staff role contract and accepted undertaking (PRA-03) | Platform (OD-14) |
| Sign-off files naming officials | Officials' personal data | Agreement with the RBTC and centres (PRA-03), else official correspondence; legal confirms under OD-14 | Platform |
| Impact and usage counts | Suppressed aggregates of centre-operated medical records | The centres' basis for their records; the platform counts as their processor; not personal once suppressed | Centres (records), platform (counts), per OD-14 |

CFG-02 holds no donor health data: answers and deferrals stay with their owners under PRV-01 and DEF-01 (Health Law 265-I Art. 45; ZRU-547 Art. 25), so no donor consent is involved. Versions, change sets, sign-off files, sample cases and audit entries are kept while any record may reference them and at least as long as donor account cards (Regulation 2556 Art. 17 [03 §1]), as PRV-04 (V1) records; deleted staff accounts are pseudonymised in them (ACC-06).

## 11. Localization and regional notes

- The official questionnaire text is uz-Cyrl as published and stays on every signed form ([01 §7.1] R-QST-08, R-QST-09); uz-Latn and ru translations need RBTC approval, and a LOC-02 derivation starts `unreviewed`.
- Staff labels exist in uz-Latn, uz-Cyrl, ru and en, donor texts in uz-Latn, uz-Cyrl and ru; donor English and Karakalpak arrive with LOC-04 (V1), and until then English question translations are staff-facing and need language review only.
- Search matches either script, every apostrophe form and both Latin alphabets [03 §8] [03 U9]; Russian uses отвод, донация and анкета [00 §1.4]; working terms stay (unverified) until LOC-03 and CFG-04 review [00 §6.1 UV-1].
- LOC-01 BR-17 formats `{duration}` (plurals, in the unit the source states) and `{end_date}` (DD.MM.YYYY) [03 §9] [03 U11].
- Times are Asia/Tashkent: activation at 00:00, notices at 08:00, reminders and alerts at 09:00, working days from CFG-03's calendar ([00 §5.6 WR-7]; [02 R-5]).
- One national catalogue; testing districts by SHD-01 code; country names in four languages; texts and sample cases refuse +998 numbers.

## 12. Analytics and success metrics

- **Events** (no personal identifiers): `catalogue_change_submitted` (kind, catalogues, urgent); `catalogue_change_decided` (outcome, code, working days); `catalogue_version_activated`; `catalogue_activation_blocked` (reason); `catalogue_sample_run` (cases, changed, failed); `catalogue_validation_error` (rule); `catalogue_review_pack_exported`; `catalogue_forms_printed` (edition); DEF-01's `review_task_created` and `review_task_resolved`.
- **KPIs:** the goals of section 2; zero activations without sign-off or with a failing run; zero restores per quarter; share of rule changes noticed at least `catalogue_editor.min_notice_days` ahead; open CNF rows falling each quarter; TS-13 suggestions per question and "Report a problem" tickets as signals of catalogue gaps.

## 13. Acceptance criteria

1. **AC-1 (BR-1, BR-2)** Given questionnaire version 4 in force and set A scheduled for 01.12.2026, when A activates, then version 5 is version 4 plus A's difference, version 4 is superseded, and neither version nor A can be edited or deleted.
2. **AC-2 (BR-2, E-8, E-13)** Given TD-07 in A's draft, when B adds TD-07 to another set or schedules the same catalogue for A's date, then each is refused naming A's set; given a two-catalogue set whose questionnaire part fails at 00:00, then neither catalogue changes.
3. **AC-3 (BR-2, E-6)** Given a draft idle three days short of `catalogue_editor.draft_expiry_days`, then its maker is warned at 09:00; three days later it is discarded and its items unlocked.
4. **AC-4 (BR-3, E-2 to E-4)** Given a set made by A and edited by B, then neither sees "Approve"; C approving without step-up is refused; C and D approving at once record one approval; with no eligible checker `super_admin` gets one Task; when A loses the role, A's open sets become `withdrawn`.
5. **AC-5 (BR-4, E-9)** Given `catalogue_editor.min_notice_days` of 7 and approval on 10.11.2026, when a rule change is dated 15.11.2026, then approval fails with "Earliest 17.11.2026"; "Earliest allowed" schedules it for 17.11.2026; a staff-label fix approved "on approval" is in force that minute.
6. **AC-6 (BR-5, BR-6, E-18)** Given only a Russian staff label changed, then the kind is text and no sign-off is asked; a changed look-back needs RBTC sign-off; changed PQ-12 wording needs RBTC and religious-adviser references; a CNF-31 duration signed by legal only, a sign-off dated tomorrow or only an RU-1166n reference blocks submission naming the owner.
7. **AC-7 (BR-7, E-12)** Given TD-01c retired from 01.12.2026, when a physician commits it at 00:01, then it is refused with "This code was retired; choose another"; a TD-01c deferral committed at 23:59 keeps its version, end rule and class and shows later label fixes; a visit in `attendance.in_screening` since 23:50 keeps its questionnaire version.
8. **AC-8 (BR-7, BR-10, E-27)** Given a class A TD-03 record and a version making TD-03 class B, when the donor's status renders, then the record keeps class A wording and its last approved reason text, new TD-03 records are class B, and `compliance_officer` was alerted at submission and approval.
9. **AC-9 (BR-8, E-25)** Given 12 active TD-01b records at centre X and 3 at Y, when a longer `deferral.tattoo_piercing_needle_months` activates, then each centre's physicians get one Task (12 and 3 records) due after `catalogue_editor.review_task_due_working_days`, and no end date changes until a physician acts.
10. **AC-10 (BR-8, BR-10, E-26)** Given PD-08 retired under an amending act with a new TD code as replacement, when the version activates, then PD-08 records stay `deferral.active` and permanent and appear in the Tasks as information, with no end or supersede action.
11. **AC-11 (BR-9, E-22, E-23)** Given retired TD-20, then creating TD-20 or renaming TS-13 is refused; given TS-19 mapped in the active questionnaire, then retiring it alone is blocked and passes when the same set removes the mappings; a code with active records can be retired and its records show "(retired)".
12. **AC-12 (BR-10, E-18)** Given a PD code set to class B, TD-10 set to class B, a PD code given a fixed duration, a new PD code without an amending act, or class B to A without legal sign-off, when submitted, then each is blocked naming the rule.
13. **AC-13 (BR-11)** Given a fixed code without a start event, an until-normalised code without a minimum, an end event outside RUL-03's list, or TD-06b linked to a retired code, when saved, then each is blocked.
14. **AC-14 (BR-12, E-24)** Given TS-10, then its retest parameter is read-only naming CFG-01; a `deferral.alcohol_hours` change effective 01.12.2026 creates a RUL-01 version effective 01.12.2026 00:00; a `deferral.malaria_history_years` change names TD-11a and TS-18 in difference, impact and Tasks; an unsupported `deferral.prison_release_rule` value is refused.
15. **AC-15 (BR-13)** Given `deferral.malaria_area_months` below `deferral.malaria_area.floor_months`, or the floor lowered, without an amending act, then submission is blocked; a longer `deferral.tattoo_piercing_needle_months` with RBTC sign-off passes.
16. **AC-16 (BR-14, BR-23, E-14)** Given applies-to naming a Closed type, then submission is blocked; given a scheduled set whose named type closes before its date, when 00:00 passes, then it stays `scheduled` with `activation_blocked`, the old version stays in force, alerts repeat daily at 09:00, and "Retry activation" passes only once the error is gone.
17. **AC-17 (BR-15, E-30)** Given a class A code without an `approved` uz-Cyrl personal reason text, or with an `unreviewed` LOC-02 derivation, then submission is blocked naming field and language; a class B code offers no reason text; "6 oy kuting" warns; `{centre}`, a +998 number, a web address or a Latin letter in the official uz-Cyrl text is refused.
18. **AC-18 (BR-16)** Given seeded unconfirmed malaria rows, when ELG-01 or ELG-03 reads the list, then those rows are not offered and staff see "Unconfirmed (RBTC)"; overlapping validity for one country is refused; once an RBTC-signed confirmation activates, the rows are offered.
19. **AC-19 (BR-17, BR-18)** Given Q-11 reworded or Q-17 removed without an amending act, Q-20 made optional, pre-filled or published to the self-check, or Q-01 pre-filled in the regular variant, when submitted, then each is blocked.
20. **AC-20 (BR-19, BR-20)** Given a TS-13 mapping with class floor A, a mapping to TS-09, a self-check mapping to a code not flagged self-check, or PQ-09 mapped to a code that a catalogue version due in force with the questionnaire retires, when submitted, then each is blocked.
21. **AC-21 (BR-21)** Given Q-11 as the only question mapping TD-10, then a look-back warning shows; given PQ-09 with "From mapped code", when a new `deferral.hiv_contact_months` activates, then PQ-09's window shows the new value from that date.
22. **AC-22 (BR-22)** Given Q-02 on the self-check without approved plain-language text, a sex filter on Q-05, Q-21 on the self-check, Q-12 on the bot, or a self-check trigger option mapped only to advice on a question not flagged "on the day", when submitted, then each is blocked; PQ-12 mapped to advice passes.
23. **AC-23 (BR-24)** Given an impact report, then it shows counts by code, centre and region, cells below `disclosure.min_cell_size_count` read "fewer than K" and no donor identifier appears; when any version activates, then CFG-02 sends no donor message.
24. **AC-24 (BR-25, E-5, E-7)** Given a routine draft and a scheduled set both changing TD-03, when an urgent tightening of TD-03 is approved, then it is in force at once, the draft shows `base_changed` with TD-03 in conflict and the scheduled set gets `activation_blocked`; an urgent set holding a shorter duration is refused.
25. **AC-25 (BR-26, E-35)** Given a self-check trigger option without a case, a case expecting a code that returns none, a changed case not marked "intended", or a run older than `catalogue_editor.sample_run_max_age_hours`, then submission and approval are refused and a stale run re-runs when the review opens; cases changed since the base are listed for the checker; a case named with a 14-digit number is refused.
26. **AC-26 (BR-27, E-33)** Given a scheduled questionnaire version, when a centre prints the ru edition, then every page shows the official uz-Cyrl text with the ru translation beside it, the physician block and a footer with catalogue, variant, edition, effective date and time and page; after activation the footer adds the version number.
27. **AC-27 (BR-28)** Given any save, sign-off view, export or transition, when it commits, then the audit holds actor, role, scope, time and old and new values.
28. **AC-28 (E-1, E-10)** Given A and B editing one field, when B commits after A, then B is refused with "Changed by A at HH:MM; reload"; with the validation service down, "Submit" and "Approve" are disabled with "Validation unavailable, try again".
29. **AC-29 (E-11, E-15, E-16)** Given an outage across 00:00 on an effective date, then activation runs before the first new commit; given a visit in screening and an APT-05 draft when an urgent version activates, then the visit keeps its version and DNR-02 shows changed questions unanswered; given an SCH-07 package downloaded before an urgent version, then its records keep that version and DEF-01 lists for the physician those the new version would have flagged.
30. **AC-30 (E-17, E-19)** Given a sign-off file marked "Replace" by `compliance_officer`, then approval is refused until a new file is attached; given a set from a compromised account, then it still needs another administrator with step-up and sign-off, and `compliance_officer` gets the privacy alert at submission.
31. **AC-31 (E-20, E-21, E-28, E-29)** Given a testing district merged by SHD-01, then readers use the successor and a Task asks for a metadata set; a renamed country gets a new row while records keep the earlier name; for a DNR-07 query on an issue date, CFG-02 returns the version in force then and whether the code was in use; no item offers a regional scope.
32. **AC-32 (E-31, E-32, E-34)** Given LOC-04 makes donor English required while a version without English texts is in force, then that version stays valid with LOC-01 fallback and a new set touching such a text requires English; given ru question texts not RBTC-approved at launch, then on-site screens show the official uz-Cyrl text and the ru self-check stays off; with the Blood Center Portal tabs down, printed forms of the version in force stay usable.
33. **AC-33 (launch and alternative flows)** Given go-live, when CFG-06 opens the first region, then version 1 of both catalogues is active with maker `system`, a platform administrator as checker, the RBTC routine sign-off and a passing sample run recorded; a confirmed CNF default closes its row, shows status V and creates no version; "Copy to new draft" keeps content, sign-off, cases and comments; a cancellation request leaves the set scheduled until a second administrator confirms with step-up.

## 14. Open questions

**Rows this PRD depends on** [00 §5.5 RF-5]

| Row | Behaviour that depends on it | Default assumed | Owner | How the PRD stays changeable |
|---|---|---|---|---|
| `OD-05` | Other centres see the class this editor sets | "Existence, class and end date only; reason stays with the issuing centre; until settled, 'deferred, contact issuing centre'" | Ministry / State Personalization Center | DEF-01 payload; class field (BR-10) |
| `OD-14` | Operators in section 10 | "Platform operates accounts, requests, pledges, recognition; centres operate medical records, deferrals, results; Telegram, SMS gateways, maps and OneID/MyID are processors" | Legal | Section 10 table |
| CNF-33 | Class of every code (BR-10) | As in [01 §5.2], [01 §5.3], [01 §5.4] | RBTC + legal | Rule sets with that sign-off |
| CNF-29, CNF-30 | Malaria areas and stays abroad (BR-16) | "6 months; list maintained in CFG-02"; "Continuous stay, 6 months from return" | RBTC; Ministry of Health | `deferral.malaria_area_months`, `deferral.stay_abroad_months`, `deferral.stay_abroad.trigger_months`; malaria rows |
| CNF-40, CNF-41 | Pre-fill, plain language, pre-check and fasting questions (BR-18, BR-22, BR-26 seed) | As in [01 §7.1], [01 §7.4] | RBTC; fasting wording also a religious adviser | Rule and text sets |
| CNF-26 to CNF-28, CNF-31, CNF-32, CNF-34 to CNF-37 | Single codes' durations, scope and mappings | The defaults of [01 §17] | Ministry of Health, RBTC or both, as [01 §17] names | Rule sets with that owner's sign-off |
| CNF-23, CNF-38, CNF-43 | PL codes adopted from RU-1166n | As in [01 §17] | RBTC | Retirement with RBTC sign-off (BR-10) |
| [00 §6.2 PR-9] | Maker and checker (BR-3) | Confirmed in ACC-07 BR-21 | ACC-07 | — |

**Questions for the product owner**

1. Keep `deferral.*` in CFG-02 after CFG-01 ships at V1? Recommended: yes, read-only in CFG-01 (CFG-01 BR-1 and its question 2). Owner: product.
2. May a physician supersede a permanent deferral whose condition the law has made temporary (E-26)? Recommended: yes, after physician review, as a change to [02 §8.3] invariant 4; until then records stay permanent. Owner: lead product manager (02-lifecycles) with the RBTC.
3. What do digital surfaces show when uz-Latn or ru question texts lack RBTC approval at go-live? Recommended: on-site screens show the official uz-Cyrl text and the physician completes the form on request ([01 §7.1] R-QST-01); self-service surfaces stay off in that language (ELG-01 BR-24). Owner: RBTC with product.
4. Should `compliance_officer` co-approve class loosening, an M50 change? Recommended: not at MVP; the privacy alert suffices. Owner: product with legal.
5. Adopt `config_change` in 02-lifecycles for CFG-02, with `base_changed` and `activation_blocked`, retiring `catalogue_version`? Recommended: yes (CFG-03 open question 1; CFG-07 Q-1). Owner: lead product manager.
6. Register `catalogue_editor.review_task_due_working_days` with DEF-01 rather than reuse `deferral.review_due_working_days`, which times pending-review deferrals [02 §16.6]? Recommended: yes. Owner: DEF-01 with the 02-lifecycles owner.
7. Host ELG-03's lookups (medicines, vaccines, country aliases) on a "Lookups" tab of the deferral catalogue from V1, with `travel_check.unmatched_term_min_count` among these settings (ELG-03 OQ-7, OQ-8)? Recommended: yes. Owner: product.
8. Seed the malaria list from WHO's list as unconfirmed, or leave it empty until the RBTC supplies one? Recommended: the WHO list, staff-only until confirmed (BR-16). Owner: RBTC (CNF-29).
9. Should a class tightening also hide the reason text on existing class A records? Recommended: no at MVP (LCY-02 BR-3); revisit with legal. Owner: legal with the RBTC (CNF-33).
