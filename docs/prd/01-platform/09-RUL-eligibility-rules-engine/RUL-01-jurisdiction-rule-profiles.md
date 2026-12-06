# RUL-01 — Jurisdiction rule profiles

| Field | Value |
|---|---|
| Feature ID | RUL-01 |
| Portal | Platform (cross-cutting) |
| Area | Eligibility Rules Engine (RUL) |
| Priority | MVP |
| Status | Draft |
| Depends on | SHD-03 |
| Related | Build on it: RUL-02, RUL-03, RUL-04, ONB-05, DEF-04 (V1), CFG-01 (V1). Also: RUL-05, RUL-06 (V1), CFG-02, CFG-03, CFG-07, ELG-01, DPR-02, APT-02, APT-07, RSP-01, RSP-03, DNR-01 to DNR-04, DNR-07, DEF-01, LCY-02, GAM-06, GAM-07, CNT-01, PRV-03 |

## 1. Summary

RUL-01 is the Uzbekistan rule profile [00 §2.5 Rule profile]: one versioned store of every medical, legal and recognition value Bedonor applies, each with its act and article, verification status, confirmation item [00 §2.15 Confirmation item] and effective date [00 §2.15 Effective date], together with the rule codes and source registry of [01]. Version 1 is seeded from [01] [00 §2.15 Seeded configuration]. RUL-01 answers every rule question with the version in force at the question's time, applies the stricter values a centre sets in ONB-05 and returns a rule evaluation [00 §2.5 Rule evaluation] that names the rules behind each decision, so a screening screen, a refused booking or a self-check can say why. Until CFG-01 ships (V1), values change through releases that two platform administrators approve with the [01 §17] sign-off, so a Ministry of Health order changes configuration, not software. It serves physicians [00 P7], station directors [00 P8], donors [00 P1, P2] and the platform administrator [00 P9]. Rules do change: Ministry of Health Regulation 2556 (registered 15.01.2014, amended 2016 and 2022) was amended again in 2021 and 2026, and Russia replaced Order 364 with RU-1166n in 2020. Blood-establishment systems such as WellSky compute "dynamic eligibility" from configurable rules, while DonorSearch, DonorUA and NHS Give Blood publish fixed rule pages (research: medical-rules, center-operations).

## 2. Goals and non-goals

**Goals**

- G1: version 1 holds every parameter of [01] (indexed in [00 §7.1]) with value, unit, level, act and article, status and CNF row; no value lacks a source.
- G2: every evaluation names its profile version, and every decision other than `clear` names at least one rule with its source.
- G3: no value in force is looser than its legal floor, and no change takes effect without two administrators and the [01 §17] sign-off.
- G4: a release is in force at 00:00 Asia/Tashkent on its date, with affected donors recomputed by 06:00.

**Non-goals** (owner): interval and cap logic (RUL-02); deferral codes and classes (RUL-03, CFG-02); desk thresholds (RUL-04, DNR-03); questionnaires (RUL-05); volumes and clearances (RUL-06, DEF-06, V1); the physician's decision block (DNR-02); editors (CFG-02, CFG-03; CFG-01 at V1 with simulation and reference profiles); centre tightening (ONB-05); donor result wording (ELG-01, DPR-02, LCY-02); the catalogue (SHD-03); lifecycle timers ([02 §16]).

## 3. Users and roles

| Role | In RUL-01 | Rights [00 §4.6 M50] |
|---|---|---|
| `platform_admin` [00 P9] | Makes releases or approves another administrator's; records confirmations | Full |
| `centre_physician` [00 P7], `centre_admin` [00 P8] | Read S5; see contributing rules at the desk; receive change notices; `centre_admin` tightens values in ONB-05 [00 §4.6 M38] | Read |
| `super_admin`, `compliance_officer` | Read everything, evidence included; receive change notices | Read |
| `donor`, `guest` [00 P1, P2] | See plain-language explanations inside host features; donors receive the notices of BR-9 | None |
| Other roles | Contributing rules only inside host features; requesters, hosts and hospital users never see them | None |
| `system` | Resolves versions, evaluates, activates | — |

The Ministry of Health, the RBTC and legal counsel sign evidence outside the platform.

## 4. User stories

1. As a centre physician, I see the rule, value and article behind every warning, so I trust it and override only with a reason.
2. As a platform administrator, I turn a Ministry letter answering a CNF item into a dated release that a colleague approves.
3. As a station director, I see our tightened value beside the national one, and the national value takes over once it is as strict.
4. As a donor whose booking is refused, I see the rule and the first date I can book.
5. Unhappy path: as the checker, a release looser than a legal floor without an amending act is refused before I can approve it.
6. Unhappy path: as a physician without connection, I screen with the printed rule card, and my back-entry is checked against the version of the original time.
7. Unhappy path: as a donor booked on a date when a stricter rule starts, I am told in advance and can choose another date.

## 5. How it works

### 5.1 Entry points

- Every feature that applies a rule asks RUL-01 (section 9).
- Admin Portal "Rules › Rule profile" (S1 to S4); Blood Center Portal "Rules and reference data › Rule profile" tab (S5), which CFG-01 extends at V1.
- The "Why?" panel (S6) in host features; links in change notices.

### 5.2 Main flow

**A. Evaluation**, for example APT-02 checking a whole-blood booking for 14.03.2027 10:00 at a site of the Samarqand viloyati station:

1. APT-02 asks in context `planning`, with the slot start as reference time, the donation type and the site (BR-11).
2. RUL-01 takes the version in force at that time, scheduled versions included (BR-6).
3. It resolves each value: the version's value, the stricter sex reading while sex is unverified (BR-12), then the centre's stricter value (BR-15).
4. The owners' logic (RUL-02 dates, RUL-03 deferrals, RUL-04 thresholds) yields contributing rules, each given a decision by level, context and fact provenance (BR-13).
5. RUL-01 returns the most restrictive decision, the earliest date and flags; APT-02 books or refuses, shows S6 and stores the reference and version (BR-7).

**B. Release**, for example the Ministry of Health confirming a lower whole-blood cap for men (CNF-16):

1. A `platform_admin` creates a release setting `cap.whole_blood_per_year.male_count` [01 §3.4], attaches the letter and picks a date at least `rule_profile_editor.min_notice_days` ahead (BR-19).
2. The integrity check (BR-20) and review package (BR-21) run: the change is Stricter, with counts of plans to be ended, dates moving and centre values superseded.
3. Submit: `config_change: draft → pending_approval`; the other administrators get a Task.
4. A second `platform_admin` approves with step-up: `→ scheduled`. Centres get the change notice, donors with affected plans a heads-up, and questions dated from the effective date use the new value (BR-6, BR-9).
5. At 00:00 on the date the check reruns and `UZ-n` activates (`scheduled → active`; the previous version `→ superseded`); activation duties run (BR-8); CNF-16 shows confirmed; centre values no longer stricter show "Superseded by the national value" (ONB-05 BR-25).

### 5.3 Alternative flows

- **Self-check:** ELG-01 and ELG-03 (V1) ask in `self_check`; the versions in force at "Start" stay for the session (CFG-02 BR-7).
- **Desk:** DNR-01 to DNR-04 ask in `desk`; `physician_decides` opens DNR-02's decision block (BR-16).
- **Urgent tightening or restore:** effective on approval (BR-19).
- **Confirmation only:** a default confirmed unchanged (for example CNF-08) closes its CNF row without a version.
- **Editors:** CFG-02, CFG-03 and, from V1, CFG-01 create versions under BR-4 to BR-10.
- **Back-entry, imports, offline sessions:** the version of the original time (BR-6, BR-7).

### 5.4 States and transitions

RUL-01 owns no machine of [02 §2.1] and adds none [00 §5.5 RF-3]. A release is a `config_change` of kind `release`, the workflow that CFG-03 proposes to the owner of [02] (CFG-03 open question 1) and CFG-01 uses, with its flags `base_changed` and `activation_blocked`. A profile version's standing is the state of the change that created it.

| State | Meaning for a release | Allowed transitions | Who or what triggers | Side effects |
|---|---|---|---|---|
| `draft` | Being prepared; holds its parameters | → `pending_approval`; discarded by the maker or after `rule_profile_editor.draft_expiry_days` | Maker, `system` | Parameters freed on discard |
| `pending_approval` | Read-only, awaiting a checker | → `scheduled`; → `active` (urgent); → `rejected`; → `withdrawn` | Checker; maker | Task and reminders [personal, T] |
| `scheduled` | Approved; answers for its dates (BR-6) | → `active` at the effective time; → `cancelled` | `system`; two `platform_admin` accounts | Change notice; donor heads-ups (BR-9) |
| `active` | The version in force, `UZ-n` | → `superseded` | `system` | Activation duties (BR-8); activation report |
| `superseded` | Answers for its period and for records that store it | None | `system` | None |
| `rejected`, `withdrawn`, `cancelled` | Ended without effect | None; "Copy to new release" | Checker; maker; two `platform_admin` accounts | Maker told; "change withdrawn" to warned donors |

RUL-01 moves no other machine: owners recompute `donor_status` ([02 §8.1.2] invariant 2) and dates ([02 §8.2] rule 8) and end plans (`appointment.cancelled_by_centre`, `walk_in_intent.cancelled`, `pledge.released`) under CFG-01 BR-15.

### 5.5 Screens and key UI elements

- **S1 Overview:** version in force, scheduled versions, open releases, families with their writer (BR-4) and open CNF rows; search by name or label in four languages.
- **S2 Parameter:** dictionary entry (BR-3), values in force and scheduled, history with maker, checker and evidence, readers, and the number of centres tightening it.
- **S3 Releases:** changes, evidence, integrity report, review package and acknowledgements; "Submit", "Withdraw", "Approve" (step-up), "Reject" (code, comment), "Cancel" and "Copy to new release"; approval actions are hidden from the maker and co-editors.
- **S4 Sources and confirmations:** the acts of [01 §1.1] with amendments and reading dates; CNF rows with owner, default, status (open, confirmed, changed) and evidence.
- **S5 Blood Center Portal tab:** national, centre and effective values with level and article; scheduled versions; "Print rule card" with version, date, screening thresholds, intervals and caps, centre values marked and a watermark with centre, user and time ([00 §5.3] DP-5).
- **S6 "Why?" panel:** staff see code, value used, "Centre rule" with the national value, level, article, status and "Awaiting confirmation" for an open CNF row; donors see plain-language lines only (BR-17).
- **Messages:** "Could not check the rules; nothing has changed" (BR-18); "Not saved, retry" ([00 §5.3] DP-1); "Changed by NAME at HH:MM; reload" ([02 R-4]); "No second approver available"; "No releases waiting".

## 6. Business rules

**Profile and contents**

- **BR-1 One evaluating profile.** Only the Uzbekistan profile (`UZ`, Asia/Tashkent) evaluates, for every person and donation, whatever the citizenship or where a self-reported donation took place. There is no regional profile: regional differences are centre values (ONB-05) or lists that name places (CFG-02's malaria-area list, CNF-29). Reference profiles arrive with CFG-01 and never evaluate (CFG-01 BR-24).
- **BR-2 Contents.** The profile holds every dotted parameter of [01] ([00 §7.1]); the rule codes of [01] ([00 §2.15 Rule code]), whose deferral and questionnaire content stays with RUL-03 and RUL-05; the source registry of [01 §1.1] with each act's amendments ([00 §5.4] LC-3); and the confirmation register of [01 §17]. Timers of [02 §16] are not profile parameters.
- **BR-3 Dictionary and versions.** Each parameter has a dictionary entry: name and family ([01 §1.3]); value type (integer, decimal, flag, enumeration, list, mapping, day of the year, so'm amount); unit; allowed range or values; boundary, inclusive or exclusive as [01] words the act (weight: Regulation 2556 Art. 24, CNF-06); sex pair; stricter direction; legal floor where [01] states one; level [01 §1.5]; tightenable flag (BR-15); application kind (BR-8); writer (BR-4); readers ([01 §16]); staff label and donor text keys (LOC-03). Only a release changes an entry or adds a parameter, unit, value, rule code or source. A value exists only as an immutable parameter version holding value, level, floor, source code with act and article, status V, R or P [01 §1.2], CNF and OD rows, effective time and originating change ([01 §1.3] item 5). A version without a source is refused; an R value names its foreign source, which is never the legal basis of an Uzbekistan rule ([00 §5.4] LC-7).
- **BR-4 Writers.** Releases change every family until it has an editor; from then its values change only there and releases change structure only. At MVP CFG-02 writes the `deferral.*` durations (CFG-02 BR-12) and CFG-03 the items of CFG-03 BR-1; from V1 CFG-01 writes those of CFG-01 BR-1. `recognition.faxriy.counts_paid`, fixed by Law 402-II "On donation of blood and its components" (2002, last amended 30.12.2025) Art. 21, changes only by a release carrying an amending act. Nothing else writes the profile.

**Versions and time**

- **BR-5 Profile versions.** Each activation (the seed, a release, an editor change) creates the next version, `UZ-1`, `UZ-2` and so on, a full snapshot of the values in force; changes effective at the same time activate in approval order. Versions take effect at 00:00 Asia/Tashkent on their date [02 R-5], or on approval for urgent tightenings, restores and the kinds CFG-02 and CFG-03 allow. Only CFG-03's legal class may be back-dated (CFG-03 BR-8).
- **BR-6 Reference time.** RUL-01 answers with the version in force at the reference time, scheduled versions included: the moment of the action for check-in, screening, recording and self-checks; the visit's start for a plan (its slot time, else 00:00 of its date); the step's original time for paper back-entry and offline records ([00 §5.3] DP-6, DP-9; [02 R-8]); the claimed date for imported and self-reported donations. A pinned version (a self-check session; an offline package, SCH-07, V1) answers until the session ends.
- **BR-7 Stored records.** Callers store the evaluation reference and version with what they record, and a record is never re-judged by a later version. Version 1 answers for every reference time before launch, and such questions get at most `advisory`, so old imports (DNR-07) and self-reports are flagged, never refused, by RUL-01. Labels display from the latest version; values and levels from the version used.
- **BR-8 Activation duties.** On activation RUL-02 recomputes affected donors' dates ([02 §8.2] rule 8) and `donor_status` follows; APT-02, APT-07 and RSP-03 re-validate plans from the effective time and end those now before a hard date with `not_eligible_on_date`, never a reliability event (CFG-01 BR-15); ONB-05 BR-25 and CNT-01 BR-20 run. Running clocks follow the application kind: safety holds (`quarantine.plasma.min_hold_days`, `result.*` retest timers, `clearance.*` validities) take the later end of old and new; donor windows (`aftercare.illness_report_window_days`) take the longer; schedules (`quarantine.plasma.recall_reminder_days`) change only steps not yet due; counting rules (`recognition.*`) recompute from the effective date ([02 R-10]); amounts (`constant.*`) apply by the record's event date (CFG-03 BR-10); every other value applies to questions after the effective time.
- **BR-9 Donor notices.** The heads-up, "change withdrawn" and date-change notices of CFG-01 BR-18 to BR-20 follow every rule change whatever its route; RUL-01 sends them for releases.
- **BR-10 Blocked versions.** A version failing the integrity check at its effective time stays `scheduled` with `activation_blocked`; the previous version answers, and `platform_admin` and `super_admin` are alerted daily until "Activate now" (step-up) or cancellation. A blocked or cancelled version stops answering at once; plans validated with it are re-validated and kept if still valid.

**Evaluation**

- **BR-11 Question and answer.** A question names a context (BR-13), reference time, one donation type or all, the site for an action at a centre and, optionally, a pinned version. RUL-01 reads facts from their owners (DPR-01, SHD-05, DEF-01, DNR-03) unless the caller supplies them (self-check answers, a measurement being entered). The answer gives a reference, the versions used and, per type, a decision, the earliest date when dated, flags (`verify_at_desk`, `physician_at_desk`, `centre_rule`) and every rule not passed; a full trace is given on request. Identical questions get identical answers, and every decision other than `clear` names a rule with its source.
- **BR-12 Fact provenance.** Hard: data recorded by a connected centre (donations, deferrals, measurements, the identity document checked at the desk) and `identity_level.level_2` data (V1). Declared identity: date of birth and sex apply as given, but each sex-specific value takes the stricter member of its pair until sex is verified ([01 §3.1] R-INT-08; [02 §8.2] rule 6). Soft: self-reported donations, self-declared deferrals, home questionnaire answers (V1) and self-declared weight and height ([01 §1.5] R-OVR-03).
- **BR-13 Decision.** From least to most restrictive: `clear`, `advisory`, `physician_decides`, `stop`. Contexts follow the readers of [02 §8.2]: `self_check` (ELG-01, ELG-03); `outreach` (home dates, matching, alerts, segments, recall, interval-end notices); `planning` (bookings, intents, pledges); `desk` (check-in to recording). Each contributing rule takes the decision the table below gives for its level, its facts and the context. A type's decision is the most restrictive of its rules; its earliest date is the latest end of its `stop` rules, or none when one is undated. A rule whose fact is missing never passes: "Not checked: FACT missing" is `advisory` with "Checked at the desk" outside the desk and `stop` at the desk until the fact is recorded. Self-check answers are advice and block nothing else ([01 §5.1] R-DEF-05).

| Rule (BR-13) | `self_check` | `outreach` | `planning` | `desk` |
|---|---|---|---|---|
| L1, hard or declared facts | `stop` | `stop` | `stop`: refused | `stop`, no override |
| L2, hard or declared facts | `physician_decides` | `physician_decides` | `physician_decides`: allowed with `physician_at_desk` | `physician_decides`: only the exception the act allows, with a written justification |
| L3, hard or declared facts | `stop` | `stop` | `stop`: refused | `physician_decides`: override for the visit with a justification |
| L1 to L3 on a soft fact | As its level | As its level (the soft date) | `advisory` with `verify_at_desk` | `advisory`: information |
| L4 | `advisory` | `advisory` | `advisory` | `advisory` |

- **BR-14 Seeded levels (proposed).** A parameter takes the level [01] gives it. Otherwise: a value equal to a legal floor or maximum of Law 402-II or Regulation 2556 (status V) is L1; a Bedonor value stricter than a stated floor is L3 while the floor stays L1 (`interval.plasma_to_plasma_days` above `interval.plasma_to_plasma.floor_days` [01 §3.3]); a value without a floor and with status R or P is L3; recognition, benefit, constant, shelf-life and slot parameters have no level.
- **BR-15 Centre values.** For a question naming a site, a tightenable parameter's effective value is the stricter of the national value and the value the site's centre has in force or scheduled at the reference time (ONB-05 BR-23); the part beyond the national value is L3 at that centre (ONB-05 BR-24), and the rule shows "Centre rule" with both values. Questions without a site, such as the donor's home dates, use national values. Tightenable parameters are those of ONB-05 BR-21, which RUL-01 confirms (ONB-05 Q-3), except legal floors such as `interval.plasma_to_plasma.floor_days`, which bound other values and never apply alone. A release cannot clear a tightenable flag while a centre value is in force or scheduled (CFG-01 BR-14). Centre values count only while ONB-05 BR-7 lets the centre's sites act.
- **BR-16 The physician decides.** No evaluation is a medical decision (Regulation 2556 Art. 21; [00 §4.7 SG-1]; [02 R-11]). DNR-02 records an acceptance, exception or override with the evaluation reference, rule, reason and date ([01 §1.5] R-OVR-02; [00 §2.5 Physician override]). An L1 `stop` has no override path.
- **BR-17 Explanations and disclosure.** Staff see rule code, national, centre and effective values, level, article, status and "Awaiting confirmation" for an open CNF row. Donors see plain-language lines with values rendered from parameters, never typed numbers ([00 §5.5] RF-2), statuses or CNF rows. A deferral rule follows its reason's class [01 §5.4] and [02 §8.1.2] invariant 5: class C, or a reason held by another centre (`OD-05`), yields only "Please contact your centre"; class B only "Deferred until DATE; your centre can explain". Requesters, invitees, hosts and other centres never receive contributing rules ([02 R-12]).
- **BR-18 Unavailable answer.** No caller treats an unanswered rule as passed: `planning` refuses with "Could not check the rules; nothing has changed"; `self_check` shows "We cannot check right now; try again later"; `outreach` skips the donor for that run; the desk shows "Rules unavailable" and the physician works from the printed rule card and paper questionnaire ([00 §5.3] DP-2), entered later under BR-6.

**Change control**

- **BR-19 Releases.** A release is one `config_change` of kind `release`: one profile, one or more changes, one effective time.
  - A parameter sits in at most one open change across releases and editors; a release that changes nothing is refused ("Nothing changes").
  - Each changed value carries the dated sign-off of its CNF owner, else the RBTC's routine sign-off [01 §1.2]; a value looser than its floor, a lowered floor or a level allowing more override also needs the amending act with number, date and article ([01 §1.5] R-OVR-01).
  - The maker is a `platform_admin`; a different `platform_admin` who did not edit it approves with step-up ([00 §4.7 SG-3, SG-4]); without one, "No second approver available" shows and `super_admin` gets a Task.
  - It takes effect at least `rule_profile_editor.min_notice_days` after approval; an urgent tightening or restore, justified in 20 to 1,000 characters, on approval; a loosening is never urgent.
  - Rejection needs a CFG-07 `config_change_decision` code and a comment; cancelling a scheduled release needs two `platform_admin` accounts with step-up; nothing is rolled back, and a restore is a new version.
  - A default confirmed unchanged closes its CNF row with the evidence and creates no version.
- **BR-20 Integrity check.** Every version, whatever its route, is checked before approval and again at activation, all or nothing: types, units, values and boundaries (BR-3); minimums below maximums and the ordered chains of CFG-01 BR-13; no value looser than its floor without the act; one value in force per parameter; an interval for every pair of donation types SHD-03 offers and a value for every parameter a catalogue entry references (SHD-03 BR-2, BR-4); level, source and status on every version; donor texts in uz-Latn, uz-Cyrl and ru.
- **BR-21 Review package.** The checker sees each change marked Stricter, Looser or Neutral by its direction, the evidence, the integrity report and counts recomputed when the review opens: donors whose hard or soft next-eligible date moves, per type; plans to be ended; centre values superseded. Counts are national, regional and per centre, cells below `disclosure.min_cell_size_count` show "fewer than K", and no donor is listed or exported. A change beyond `rule_profile_editor.unusual_change_percent`, plans to be ended and superseded centre values each need an acknowledgement.
- **BR-22 Seed and launch.** Version 1 is [01] as approved for launch: each parameter with its default, status and CNF row, source "seed" and no lower date bound. It activates only with the RBTC's dated routine sign-off of the whole seed and legal's review of `recognition.*`, `benefit.*` and `constant.*`; open CNF rows keep their defaults ([00 §5.5] RF-1) and do not block launch. The `matching.*` conversion parameters that SHD-03 BR-16 proposes for [01] enter version 1 with status P, marked "proposed". From launch the profile is the system of record for values, and the owner of [01] updates [01] after each release (proposed).

**Configurable parameters**

| Name | Default | Who can change |
|---|---|---|
| Every parameter of [01] and its dictionary entry | As [01] | The writer of BR-4, with the evidence of BR-19 |
| `rule_profile_editor.min_notice_days` (proposed by CFG-01; read by releases from MVP) | 14 days | `platform_admin`, maker and checker |
| `rule_profile_editor.unusual_change_percent`, `.draft_expiry_days`, `.approval_reminder_working_days`, `.attachment_max_mb` (same) | 50; 30 days; 2; 10 | Same |
| `disclosure.min_cell_size_count` (read) | As GMA-03 | GMA-03 |

## 7. Data

| Field | Type | Required | Validation / allowed values | Notes (personal data, visibility) |
|---|---|---|---|---|
| Profile | Code; names; kind; time zone | Yes | `UZ`; names up to 80 characters in four languages; evaluating (reference kinds from V1); Asia/Tashkent | Not personal |
| Dictionary entry | The attributes of BR-3 | Yes | Name: lowercase dotted path with a unit suffix [01 §1.3], unique, immutable; staff label up to 80 characters in four languages; donor text up to 300 characters in uz-Latn, uz-Cyrl and ru with `{value}` tokens | Names never translated |
| Parameter version | The attributes of BR-3 and the profile version | Yes | Source code from [01 §1.1]; article per [00 §5.4]; status V, R or P | Immutable |
| Rule entry | Code, family, level, owner feature, parameters read, text keys, source, status | Yes | Unique code | Logic stays with RUL-02 to RUL-06 |
| Source | Code, act, number, date, amendments, official language, reading date | Yes | [01 §1.1]; Regulation 2556 lists 2556-1 (2016), 3313 (2021), 2556-2 (2022) and 3831 (06.05.2026) | Public acts |
| Confirmation item | CNF ID, item, default, owner, status, evidence, date | Yes | [01 §17]; open, confirmed or changed | Evidence may name officials; platform roles only |
| Profile version | `UZ-n`, effective and activation times, change reference | Yes | Sequential, immutable | Not personal |
| Release | Title (120), reason (20 to 1,000), changes, evidence (up to 5 PDF, JPEG or PNG files within `rule_profile_editor.attachment_max_mb`), date or "on approval", urgent justification, reports, counts, acknowledgements, maker, checker, times, flags | Yes | BR-19 to BR-21 | Maker and checker are staff personal data |
| Question | Context, reference time, type, site, pinned version, supplied facts with provenance | Per call | BR-11, BR-12 | May hold health data; not kept by RUL-01 |
| Answer | Reference, versions, per type decision, earliest date, flags; per rule code, national, centre and effective values, level, decision, end date, provenance, article, status, CNF row, text keys, deferral class | Per call | BR-11 to BR-17 | Stored only by callers |

Reference data: SHD-03 donation types and offer list; ONB-05 centre values; CTR-01 and ONB-03 sites; CFG-07 codes; LOC-03 texts; the regions of [03 §3].

## 8. Edge cases and error handling

| # | Scenario | Expected behaviour / business handling |
|---|---|---|
| E-1 | Two administrators change one parameter | The second change is refused naming the open one; a version scheduled meanwhile flags pending changes to it `base_changed`, voiding their counts until re-confirmed (BR-19; [02 R-4]) |
| E-2 | Act already in force at approval | Never back-dated: a tightening goes urgent; a loosening waits for the notice, the stricter value applying meanwhile (BR-5) |
| E-3 | Platform down at 00:00 of an effective date | Check and activation run on recovery; answers already given for that date used the scheduled version (BR-6) |
| E-4 | Urgent tightening during desk hours | Visits already in `attendance.in_screening` keep their version; the desk shows "Rules changed at HH:MM", and the physician may evaluate again |
| E-5 | Tenfold typo or unit confusion | Acknowledgement and counts (BR-21); if live, an urgent restore; records keep their version, and S1 counts them per centre |
| E-6 | SHD-03 needs a new donation type | A release adds its interval pairs and references first; the catalogue change waits (SHD-03 BR-4; BR-20) |
| E-7 | Sex unverified or missing | Stricter pair members (BR-12); a change to male values moves nothing for that donor |
| E-8 | Back-entry, import, old self-report; offline session across an activation (V1) | Version of the original time or the pinned one; pre-launch at most `advisory`; at sync, records the new version would refuse are listed for the physician (BR-6, BR-7; [02 R-8]) |
| E-9 | National value becomes as strict as a centre value | National applies; the centre value shows superseded and applies again if the national value later loosens (ONB-05 BR-25) |
| E-10 | Centre suspended or closed | Its values apply only to the staff-side questions ONB-05 BR-7 allows |
| E-11 | Ministry order for one region | No regional profile: that region's centres tighten in ONB-05; a regional loosening cannot exist (BR-1) |
| E-12 | Unknown or retired parameter asked for | Unavailable (BR-18), never passed; `platform_admin` alerted |
| E-13 | Recomputation fails midway | Questions use the new version on demand; recomputation resumes; notices wait per donor |
| E-14 | Compromised administrator account | Second administrator, step-up and evidence still needed; change notices also reach `compliance_officer` and `super_admin`; urgent restore |
| E-15 | Evidence holds donor data | The maker confirms each file is official correspondence; a `compliance_officer` who marks a file as holding donor data blocks approval until it is replaced |
| E-16 | Person under 18 at a desk | `eligibility.age.min_years` [01 §4.1] is L1: `stop`, no override; ACC-01 blocks registration earlier |
| E-17 | Deferral issued by another centre | Staff see existence, class and end date; until `OD-05` is settled, "deferred, contact issuing centre"; donors per BR-17 |
| E-18 | Release and editor change effective the same date | Two versions in approval order; that date's answers reflect both (BR-5) |
| E-19 | Retroactive legal value (CFG-03) | Derived recognition states and computed amounts recompute from its date; issued documents keep their version (CFG-03 BR-8, BR-10) |

**Degraded connection and paper fallback** (staff surfaces)

| Step | Degraded | Offline or platform unavailable | Paper fallback | Back-entry and reconciliation |
|---|---|---|---|---|
| Read values | S5 shows the last loaded values with version and time | Printed rule card | Card printed at each activation and kept in each screening room | None |
| Desk evaluation | Shown only when the answer arrives ([00 §5.3] DP-1) | "Rules unavailable"; the physician decides and acknowledges "deferral status unknown" (DP-2) | Paper questionnaire and daily donor log (DP-5) | Evaluated with the version of the original time; conflicts go to the physician (DP-6, DP-7) |
| Approve a release | Shown approved only when confirmed | Not possible; activation waits for recovery | None | None |

## 9. Notifications and integrations

| Message | Trigger | Recipient | Class | T or B | Channels | Notes |
|---|---|---|---|---|---|---|
| Approval needed; reminders; no second approver | `config_change: draft → pending_approval`, then every `rule_profile_editor.approval_reminder_working_days`; BR-19 | Other `platform_admin` accounts; `super_admin` | `personal` | T | Admin Portal Task; Telegram (NTF-01) | Title, date |
| Release decided | → `scheduled`, `active`, `rejected`, `withdrawn` or `cancelled` | Maker | `personal` | T | Task; Telegram | Code and comment on rejection |
| Rule change notice | → `scheduled`; → `active`; `scheduled → cancelled` | `centre_physician`, `centre_admin` of `centre.active` centres; `compliance_officer`; `super_admin` | `personal` | T | Blood Center Portal notice; staff bot (ONB-06); email | Parameters, old and new values, date, "Print the new rule card"; urgent marked |
| Activation blocked; activation report | BR-10, daily; activation | `platform_admin`, `super_admin`; maker and checker | `personal` | T | Admin Portal; Telegram | Report compares outcomes with the counts |
| Heads-up; change withdrawn | BR-9 (CFG-01 BR-18) | Donor | `personal` | T | Bot, SMS fallback | Type, plan date, earliest date, "Choose another date" |
| Date-change notice | Activation (CFG-01 BR-19, BR-20) | Donor | `personal` | B (recall) | Bot; SMS only as CFG-01 BR-20 allows | No reason, code or result |

No message carries donor data to staff, or a reason, code or result to a donor ([00 §5.1] MS-1, MS-3, MS-4); bot messages carry the official-handle footer (MS-7).

**Calls:** SHD-03, ONB-05, CTR-01, ONB-03, DPR-01, SHD-05, DEF-01, DNR-03, LOC-03, NTF-01, NTF-03, ACC-05, CFG-07, GMA-03, PRV-03. **Called by:** RUL-02 to RUL-05, ELG-01, DPR-01, DPR-02, APT-02, APT-07, RSP-01, RSP-03, DNR-01 to DNR-04, DNR-07 to DNR-09, DEF-01, GAM-06, GAM-07, GMA-01, GMA-08, LCY-01, LCY-02, ACC-01, BOT-01, SCH-01, STK-04, CNT-01, PUB-02, CFG-02, CFG-03; from V1 RUL-06, ELG-03, CFG-01, DEF-04, DEF-06, SCH-07, OPS-01.

## 10. Permissions and privacy

- **Rights** [00 §4.6 M50]: `platform_admin` full; `centre_physician`, `centre_admin`, `super_admin` and `compliance_officer` read; others only through host features. Centre roles see S5 without drafts or evidence; scope is checked at every action. Safeguards [00 §4.7 SG-1, SG-3, SG-4, SG-6, SG-13] apply, and medical values change only after the [01 §17] sign-off.

| Data | Kind | Legal basis | Operator |
|---|---|---|---|
| Profile, dictionary, versions, sources, CNF register | Not personal | None needed | Platform |
| Makers, checkers, audit; officials named in evidence | Staff and officials' personal data | Staff role contract and undertaking (PRA-03); official correspondence | Platform (`OD-14`) |
| Facts in questions | Personal data; health data for measurements, deferrals and answers | The calling feature's basis: the consent tiers of PRV-01 under Personal Data Law ZRU-547 (2019) Art. 25; medical secrecy under Health Law 265-I Art. 45 | Centres for medical records and deferrals; the platform for accounts and self-checks (`OD-14` default) |
| Answers stored with records | As the record | As the record | As the record |
| Counts | Anonymised and suppressed | Not personal | Platform |

- RUL-01 keeps no facts or answers after replying; callers store what they acted on (BR-7), and a desk evaluation is audited within the caller's staff action (PRV-03).
- Versions, releases, evidence and audit are kept while any record may reference them, at least as long as donor account cards under Regulation 2556 Art. 17 [03 §1] (PRV-04, V1).
- Audit events (PRV-03, [02 R-2]): every `config_change` transition, value change with before and after, evidence and count views, confirmation, activation, block, restore and rule card print.

## 11. Localization and regional notes

- Staff labels in uz-Latn, uz-Cyrl (derived by LOC-02, reviewed), ru and en; donor texts in uz-Latn, uz-Cyrl and ru, with donor English and Karakalpak from LOC-04 (V1); both Uzbek Latin alphabets searchable ([03 §8], [03 U9]).
- Parameter names and rule codes are never translated. S2 and S4 quote the article in the act's official text (Regulation 2556 in Uzbek Cyrillic, [01 §7.1] R-QST-09) and mark other languages as working translations; Russian uses донация, отвод and интервал, never отвод for a waiting period.
- Asia/Tashkent, DD.MM.YYYY, decimal comma and space-grouped thousands ([03 §9], [03 U11]); date arithmetic per [01 §1.4]; citations per [00 §5.4].

## 12. Analytics and success metrics

- **Events** (no personal identifiers): `rule_release_submitted`, `rule_release_decided` (outcome, code, working days), `rule_version_activated` (number, route), `rule_activation_blocked`, `rule_integrity_failed` (check), `rule_evaluation` (daily counts by context, decision, type and centre rule), `rule_unavailable`, `rule_override_recorded` (rule code, from DNR-02), `rule_card_printed`.
- **KPIs:** goals G1 to G4; open CNF rows over time; median days from an owner's letter to the version in force; physician overrides per 1,000 desk evaluations by rule (often-overridden rules go back to the RBTC, [00 P7]); share of `planning` refusals overturned at the desk; zero restores per quarter.

## 13. Acceptance criteria

1. **AC-1 (BR-1, BR-2, E-11)** Given a foreign donor with a self-reported donation abroad, when APT-02 evaluates, then the `UZ` profile answers; given a Ministry order for one region, then no regional profile can be created.
2. **AC-2 (BR-3, BR-4)** Given a release with a version lacking a source article, a value outside its range, or a change to `deferral.alcohol_hours` or `constant.brv_uzs`, when submitted, then it is refused naming the field or the editor (CFG-02, CFG-03); a value citing RU-1166n saves only with status R and a CNF row; `recognition.faxriy.counts_paid` without an amending act is refused.
3. **AC-3 (BR-5 to BR-7)** Given a version effective 01.03.2027 lengthening `interval.plasma_to_plasma_days`, when bookings for 05.03.2027 and 27.02.2027 are evaluated on 15.02.2027, then the first uses the new version and the second the old; a donation recorded on 27.02.2027 keeps the old version afterwards; a legacy record of 2012 above a volume maximum gets `advisory`, never `stop`.
4. **AC-4 (BR-6, E-8)** Given an urgent tightening approved at 14:00, when a 10:40 collection is back-entered at 16:00, then the earlier version applies.
5. **AC-5 (BR-8, BR-9)** Given an approved release forbidding a booking after its date, then the donor gets one heads-up; at activation the booking ends with `not_eligible_on_date` and no reliability event; if the release is cancelled first, "The planned change was withdrawn" is sent and moved plans stay moved; plasma held since 15.01.2027 keeps the later end when a longer `quarantine.plasma.min_hold_days` activates.
6. **AC-6 (BR-10, E-3)** Given a scheduled release referencing a donation type retired before its date, when 00:00 passes, then it stays `scheduled` with `activation_blocked`, the old version answers, alerts repeat daily and bookings validated with it are re-validated.
7. **AC-7 (BR-11)** Given the same question twice, then both answers are identical except the reference; any decision other than `clear` lists a rule with its source.
8. **AC-8 (BR-12, E-7)** Given a donor who declared male sex, when whole-blood dates are evaluated in `planning`, then the female pair members apply; after the desk records sex from the ID card, male values apply.
9. **AC-9 (BR-13)** Given a donor aged 62 without approval, when booking, then `physician_decides` with `physician_at_desk` and the booking is allowed; given a self-reported donation 30 days ago, then booking whole blood gives `advisory` with `verify_at_desk`, matching gives `stop` until the soft date and `self_check` gives `stop` worded as advice; given a centre-recorded donation 30 days ago, then the booking is refused with the earliest date; given no haemoglobin recorded, the desk gets `stop` "Not checked: haemoglobin missing".
10. **AC-10 (BR-14, BR-16)** Given a donor at the desk after `interval.plasma_to_plasma.floor_days` but before `interval.plasma_to_plasma_days`, then `physician_decides`, and DNR-02 stores an override with reference, rule, reason and date; before the floor, `stop` with no override.
11. **AC-11 (BR-15, E-9, E-10)** Given a centre value of `cap.whole_blood_per_year.male_count` stricter than the national value, when booking at its site, then it applies as "Centre rule" with both values while DPR-02 home dates use the national value; when a release makes the national value as strict, the centre value shows superseded; a release clearing the parameter's tightenable flag while the centre value is scheduled is refused; no centre value exists for `interval.plasma_to_plasma.floor_days`.
12. **AC-12 (BR-17, E-17)** Given a class C deferral, when the donor's booking is refused, then the donor sees only "Please contact your centre"; a deferral of another centre shows staff existence, class and end date only; a requester never receives contributing rules.
13. **AC-13 (BR-18, E-12)** Given RUL-01 cannot answer, when a donor books, then "Could not check the rules; nothing has changed" shows and nothing is stored; the desk shows "Rules unavailable"; an unknown parameter never passes.
14. **AC-14 (BR-19, E-1, E-2)** Given A's release, when A approves, then no action exists; B without step-up is refused; a parameter in another open change, a date sooner than `rule_profile_editor.min_notice_days` or an urgent loosening is refused with the reason; CNF-08 confirmed unchanged closes its row without a version.
15. **AC-15 (BR-20)** Given a systolic minimum at or above its maximum, a value looser than its floor without the act, a missing interval pair or a missing uz-Cyrl donor text, when submitted, then the whole release is refused naming each failure.
16. **AC-16 (BR-21, E-5)** Given a tenfold change, then approval needs an acknowledgement; a region with fewer than K affected donors shows "fewer than K"; no donor can be listed or exported.
17. **AC-17 (BR-22)** Given no recorded RBTC sign-off of the seed, then version 1 cannot activate; with it, every parameter of [00 §7.1] is present with status and CNF row, and the `matching.*` parameters show "proposed".
18. **AC-18 (section 10)** Given a `centre_registrar`, when S5 opens, then access is refused; a `centre_physician` sees S5 without drafts or evidence; a `platform_moderator` cannot open S1.
19. **AC-19 (E-4, E-18)** Given an urgent tightening at 11:00 and a visit in `attendance.in_screening` since 10:50, then the desk shows "Rules changed at 11:00" and the visit keeps its version; given a CFG-02 change and a release effective the same date, then they activate in approval order and the date's answers reflect both.
20. **AC-20 (E-6, E-16, E-19)** Given SHD-03 adding a donation type before a release has added its interval pairs, then the catalogue change cannot activate; given a 17-year-old at the desk, then `stop` with no override; given a back-dated `constant.mrot_uzs` version, then derived amounts recompute from its date and issued documents keep their version.
21. **AC-21 (E-13 to E-15)** Given recomputation stopped halfway, then later questions still use the new version and recomputation resumes; given any approved release, then `compliance_officer` and `super_admin` receive the change notice; given evidence a `compliance_officer` marks as holding donor data, then the release cannot be approved until the file is replaced.

## 14. Open questions

| Row | Behaviour that depends on it | Default assumed | Owner | How the PRD stays changeable |
|---|---|---|---|---|
| CNF-01 to CNF-65 | Every unconfirmed value of the seed | The defaults of [01 §17] | Per row: Ministry of Health, RBTC or legal | A release or the family's editor; a confirmation closes the row (BR-19) |
| `OD-05` | What other centres' deferrals show | Existence, class and end date only; reason stays with the issuing centre; until settled, 'deferred, contact issuing centre' | Ministry / State Personalization Center | BR-17 wording keyed to the decision |
| `OD-08` | Conversion parameters seeded as proposed | Quota stored in units; per-component conversion from the catalogue; family sees donors needed | Ministry / RBTC with hospitals | `matching.*` parameters (BR-22) |
| `OD-10` | Quarantine values and running clocks | Rule-profile parameters seeded with the 120/150/170-day schedule until confirmed | RBTC | `quarantine.plasma.*` and application kinds (BR-8) |
| `OD-14` | Operators in section 10 | Platform operates accounts, requests, pledges, recognition; centres operate medical records, deferrals, results; Telegram, SMS gateways, maps and OneID/MyID are processors | Legal | Section 10 table |

1. **Q-1 Workflow.** Adopt `config_change` in [02] with the kind `release` (with CFG-03 open question 1)? Recommended: yes. Owner: lead product manager.
2. **Q-2 Release settings.** Should releases read CFG-01's `rule_profile_editor.*` settings from MVP rather than a separate set? Recommended: yes, one notice period for every route. Owner: lead product manager with CFG-01.
3. **Q-3 Seeded levels.** Confirm BR-14 for each parameter to which [01] gives no level. Recommended: as BR-14. Owner: RBTC with the RUL-02, RUL-04 and RUL-06 authors.
4. **Q-4 Vocabulary.** Add "rule-profile release" and "profile version" to [00 §2.15], and register the `matching.*` parameters in [01 §2] (SHD-03 open question 5)? Recommended: yes. Owner: lead product manager.
5. **Q-5 System of record.** Make the platform profile authoritative from launch, with [01] revised after each release (BR-22)? Recommended: yes, within 10 working days of each activation. Owner: lead product manager.
6. **Q-6 Historical rules.** Evaluate pre-launch records only against version 1, at most `advisory`, instead of reconstructing earlier acts such as the cap of Law 402-II Art. 19 before its 2016 amendment? Recommended: version 1 only. Owner: RBTC.
