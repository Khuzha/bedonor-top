# CFG-01 — Rule profile editor and simulation

| Field | Value |
|---|---|
| Feature ID | CFG-01 |
| Portal | Admin Portal |
| Area | Rules and Platform Configuration (CFG) |
| Priority | V1 |
| Status | Draft |
| Depends on | RUL-01, RUL-02, RUL-04 |
| Related | CFG-02, CFG-03, CFG-05, CFG-07, ONB-05, APT-02, APT-03, APT-07, RSP-03, LCY-02, DEF-01, DEF-03, DEF-04, CNT-01, GMA-01, GMA-03 |

## 1. Summary

CFG-01 is the Admin Portal editor of the Uzbekistan rule profile [00 §2.15 Rule profile] that RUL-01 seeds: volumes, intervals, annual caps, age, measurement and vital-sign thresholds, apheresis clearances, retest timers, plasma quarantine and aftercare. A platform administrator [00 P9] drafts a change set with the sign-off that [01 §17] names and a simulation [00 §2.15 Simulation]; a second administrator approves it as a dated version. Readers switch on the effective date, and donors whose next-eligible dates move are told ([02 §8.2] rule 8). Russian, UK and EU reference profiles sit alongside for comparison [01 §3.5]. Blood-establishment systems such as WellSky compute eligibility from configurable rules, and Russia's 2020 move from Order 364 to RU-1166n shows how often rules change; DonorSearch, DonorUA and NHS Give Blood have no such editor. Without CFG-01 every Ministry order needs a software release.

## 2. Goals and non-goals

**Goals**

- 100% of rule changes go live as approved, dated versions with sign-off, two administrators and a simulation.
- Median time from evidence to version in force within `rule_profile_editor.min_notice_days` plus 5 working days, without a release.
- Zero effective values looser than a legal floor; activation outcomes within 10% of the simulation for 95% of changes.

**Non-goals** (owner): evaluation (RUL-01); date calculation (RUL-02); desk checks (RUL-04, DNR-03); deferral durations (CFG-02); recognition rules, constants, shelf lives and slot defaults (CFG-03); centre tightening (ONB-05); new parameters (RUL-01 releases); ending plans (APT-03, APT-07, RSP-03); interval-end notices (LCY-02); budgets and templates (CFG-05).

## 3. Users and roles

| Role | In CFG-01 |
|---|---|
| `platform_admin` [00 P9] | Maker or checker, never both on one change set; the only editor [00 §4.6 M50] |
| `centre_physician` [00 P7], `centre_admin` [00 P8] | Read S10; receive change notices |
| `super_admin`, `compliance_officer` | Read everything, drafts and evidence included; receive change notices |
| `donor` [00 P1, P2] | No access; receives the notices of BR-18 and BR-19 |
| Guests, requesters, centre and platform moderators, other roles | No access |

The Ministry of Health, the RBTC and legal counsel sign evidence outside the platform.

## 4. User stories

1. As a platform administrator, I turn an RBTC letter into a dated, evidenced change and see whom it affects.
2. As the checker, I see difference, evidence, warnings and a fresh simulation together, so that a typo never reaches a desk.
3. As a centre physician, I am told before thresholds or intervals change.
4. As a donor, I learn when my next date moves and can move a visit the new rule forbids.

## 5. How it works

### 5.1 Entry points

Admin Portal "Rules › Rule profile"; the "Rule profile" tab of CFG-03's read-only Blood Center Portal page "Rules and reference data"; deep links in section 9 messages. No donor or public entry point.

### 5.2 Main flow

Example: the RBTC confirms CNF-08 with a new `interval.plasma_to_plasma_days`.

1. The maker opens "New change set" and edits the parameter, seeing the value in force, floor, level, source, status, CNF row and reference values (BR-3, BR-13).
2. The maker sets the date (BR-7), attaches evidence (BR-4), runs the simulation, marks changed scenarios "intended" (BR-21 to BR-23) and sets the SMS option (BR-20).
3. Submit: `config_change: draft → pending_approval`; other platform administrators get a Task.
4. The checker reviews the refreshed simulation (BR-8), acknowledges warnings (BR-9) and approves with step-up: `→ scheduled`.
5. From approval RUL-01 evaluates dates from the effective date with the new version (BR-15); centres get the change notice, affected donors a heads-up (BR-18); CNT-01 flags content (CNT-01 BR-20).
6. At 00:00 Asia/Tashkent on the effective date the version activates (BR-12); readers recompute (BR-15), notices follow (BR-19) and maker and checker get the activation report.

### 5.3 Alternative flows

- **Urgent tightening or restore:** effective on approval (BR-7, BR-11).
- **Descriptive, confirmation and reference changes:** no simulation, effective on approval; a confirmation closes its CNF item in S8 without a version (BR-3, BR-24).
- **Ad-hoc check** of a fictitious donor (BR-22) and **comparison** of two dates.

### 5.4 States and transitions

`02-lifecycles` has no configuration machine. CFG-01 uses `config_change`, which CFG-03 proposes and CFG-05, CFG-07 and GMA-01 use: one change set per `config_change`, flags `base_changed` and `activation_blocked`, no added state or transition.

| State | Meaning | Allowed transitions | Who or what triggers | Side effects |
|---|---|---|---|---|
| `draft` | Being edited; holds locks | → `pending_approval`; discarded by the maker or after `rule_profile_editor.draft_expiry_days` | Maker, `system` | Locks released on discard |
| `pending_approval` | Read-only, awaiting a checker | → `scheduled`; → `active` (urgent and non-rule kinds); → `rejected`; → `withdrawn` | Checker, maker, `system` | Task, reminders [personal, T] |
| `scheduled` | Approved, before its date | → `active` at 00:00; → `cancelled` | `system`; two `platform_admin` accounts | Change notice; heads-ups |
| `active` | In force | → `superseded` | `system` | Recomputation; notices; report |
| `superseded` | Answers for its period and for records that store it | None | `system` | None |
| `rejected`, `withdrawn`, `cancelled` | Ended without effect | None; "Copy to new draft" | Checker; maker; two `platform_admin` accounts | Maker told [personal, T]; "change withdrawn" after heads-ups |

### 5.5 Screens and key UI elements

- **S1 Overview:** version in force, scheduled timeline, open change sets and confirmations; families edited elsewhere marked with their editor.
- **S2 Parameter, S3 Interval matrix** (previous type by row, next by column, split sex cells, floors): BR-2 attributes, reference values, history.
- **S4 Change set, S6 Review:** changes marked Stricter, Looser or Neutral, evidence, simulation, notices; the review adds acknowledgements, "Approve" (step-up) and "Reject" (code, comment), hidden from maker and co-editors.
- **S5 Simulation, S7 Reference profiles, S8 Confirmations, S9 Activation report** (actual against estimate).
- **S10 Blood Center Portal tab:** values in force with the centre's ONB-05 values, scheduled versions and a printable card with version, date and watermark ([00 §5.3] DP-5).
- **States:** "Computing"; "Simulation unavailable, try again"; "Not saved"; "Changed by NAME at HH:MM; reload" ([02 R-4]).

## 6. Business rules

**Scope**

- **BR-1 Ownership.** One evaluating profile, Uzbekistan. Editable: `donation_type.*` volumes and yields, `interval.*`, `cap.*`, `eligibility.*`, `clearance.*`, `result.*`, `quarantine.*` and numeric `adverse.*` and `aftercare.*` ([01 §2.2], [01 §3], [01 §4], [01 §8.2], [01 §9.2], [01 §14]). Read-only: `deferral.*` (CFG-02 BR-12) and the items of CFG-03 BR-1, `eligibility.heavy_work.min_rest_hours` and slot defaults included. Same-date versions of the three editors activate in approval order. New parameters, units, formulas, enumeration values and donation types are RUL-01 releases.
- **BR-2 Attributes.** Each version holds value, unit, level [01 §1.5], legal floor, source [00 §5.4], status [01 §1.2], CNF row, centre-tightenable flag (direction set by RUL-01), application kind (BR-16), staff and donor texts, effective date and version ([01 §1.3] item 5).

**Change control**

- **BR-3 Change sets.** Every edit is a change set: one profile, one or more parameters, one effective time. A parameter sits in one open set at most and has one version per date; published versions are never edited or deleted. Kinds: rule change (value, level, floor, flag), restore, descriptive, confirmation (no version), reference (BR-24).
- **BR-4 Evidence.** Rule changes attach dated sign-off from the parameter's CNF owner, else the RBTC's routine sign-off [01 §1.2]; the Ministry of Health's amending act (number, date, article) is needed only under BR-5. A foreign source never suffices ([00 §5.4] LC-7). Donor texts need RBTC review and LOC-03 approval.
- **BR-5 Floors and levels.** A value looser than its legal floor, a lowered floor or a level allowing more override needs the amending act in the same set ([01 §1.5] R-OVR-01); values stricter than the floor need only BR-4's sign-off ([01 §3.1] R-INT-11).
- **BR-6 Maker and checker.** Effect only after step-up approval by a `platform_admin` who neither made nor edited the set ([00 §4.7 SG-3, SG-4]), confirming [00 §6.2] PR-9; no other role approves. Without a second active administrator, "No second approver available" shows and `super_admin` gets a Task (USR-03); a maker losing the role has open sets withdrawn (SG-6).
- **BR-7 Effective time.** Rule changes take effect at 00:00 Asia/Tashkent at least `rule_profile_editor.min_notice_days` after approval; urgent tightenings and restores (justified in 20-1,000 characters) and other kinds on approval. Nothing is back-dated; evaluations before the activation minute keep the earlier version.
- **BR-8 Simulation gate.** Submission needs a passing scenario run (BR-22); approval needs a run and impact (BR-23) on the current draft, base and library, younger than `rule_profile_editor.simulation_max_age_hours` and re-run when the review opens. While the impact computes or the service is down, only an urgent tightening with a passing run may be approved; its impact joins the activation report.
- **BR-9 Acknowledgements.** The checker acknowledges each warning: a change beyond `rule_profile_editor.unusual_change_percent`, a value outside every reference profile, plans to be ended, centre values superseded, SMS above the CFG-05 budget, another set citing the same act.
- **BR-10 Ending.** Rejection needs a `config_change_decision` code (CFG-07) and comment; the maker may withdraw; cancelling a scheduled set takes two `platform_admin` accounts with step-up; "Copy to new draft" keeps content and evidence.
- **BR-11 Base changes and restores.** A version of one of its parameters scheduled, cancelled or activated meanwhile flags a pending set `base_changed`, voids its simulation and needs re-confirmation. Nothing is rolled back: "Restore" makes a new version; records made under a wrong version keep it and S9 counts them per centre.
- **BR-12 Activation.** Activation revalidates against the profile and the SHD-03 catalogue; on a blocking error (for example a retired donation type) the set stays `scheduled` with `activation_blocked`, the old version stays, and administrators are alerted daily until "Activate now" (step-up) or cancellation.

**Validation**

- **BR-13 Checks.** Units and types per RUL-01; supported enumeration values only; every minimum below its maximum; `eligibility.age.min_years` < `eligibility.age.routine_max_years` ≤ `eligibility.age.physician_approval_max_years` ≥ `eligibility.age.first_time_max_years`; standard volumes within maximums; `interval.plasma_to_plasma_days` ≥ `interval.plasma_to_plasma.floor_days`; `quarantine.plasma.recall_reminder_days` ascending between `quarantine.plasma.retest_sample_min_days_after_donation` and `quarantine.plasma.decision_deadline_days`; `aftercare.reaction_check_day` ≤ `aftercare.self_report_window_days`; an interval for every type pair SHD-03 offers.
- **BR-14 Tightenable flag.** Switching it off is blocked while a centre value is in force or scheduled (ONB-05 BR-21); switching it on needs RBTC sign-off.

**How versions apply**

- **BR-15 Evaluation date decides.** RUL-01 answers for date D with the version in force on D, scheduled ones included; records keep their version and are never re-judged. On activation RUL-02 recomputes ([02 §8.2] rule 8), `donor_status` follows ([02 §8.1.2] invariant 2), and APT-02, APT-07 and RSP-03 re-validate plans from the effective date ([02 §6.3] invariant 1), ending those now before a hard date (`appointment.cancelled_by_centre`, `walk_in_intent.cancelled`, `pledge.released`) with `not_eligible_on_date`, never a reliability event (SAF-04 BR-4). CFG-01 itself moves no machine and edits no record.
- **BR-16 Running clocks.** Safety holds (`quarantine.plasma.min_hold_days`, `quarantine.plasma.retest_sample_min_days_after_donation`, `result.*` retest timers, `clearance.*` validities) take the later end of old and new; donor windows (`aftercare.self_report_window_days`, `aftercare.illness_report_window_days`) the longer; schedules change only steps not yet due. DEF-01, DEF-03 and DEF-04 task the issuing centre with running records whose dates differ; no deferral changes.
- **BR-17 Centre values.** The stricter of national and centre value applies (ONB-05 BR-23); a version making a centre value redundant triggers ONB-05 BR-25.

**Donor notices**

- **BR-18 Heads-up.** When a rule change is scheduled, or activated if urgent, each donor whose plan from the effective date it makes ineligible gets one heads-up [personal, T]: type, plan date, earliest new date and "Choose another date" (APT-03, APT-07, RSP-03). Deferred donors get none. If the version is cancelled they get "The planned change was withdrawn" [personal, T]; moved plans stay moved.
- **BR-19 Date-change notice.** On activation a donor whose soft next-eligible date [02 §8.2] moves for a willing type (RSP-06) gets one notice per activation date [personal, B (recall)], except when the date has arrived (LCY-02 BR-14 applies), the change ended the donor's plan, a valid plan of that type follows the new date, the donor is deferred, self-deferred or in `donor_status.age_limit_reached`, or LCY-02 BR-21 applies. It leaves at `quiet_hours.end_time`, counts in `contact_budget.recall.*`, follows NTF-02's "reminders" purpose, is re-checked before sending, replaces a pending notice and reaches dependants via their `family_proxy` (DPR-09).
- **BR-20 Content.** Non-emotive ([00 §5.6] WR-10): "The national donation rules changed on DATE. Your next possible date for TYPE is DATE." Never "deferral", never a reason or result. Bot and inbox (NTF-04); SMS only while `sms.budgeted_fallback.recall`, the set's SMS option and the CFG-05 budget allow, as one GSM-7 Latin segment.

**Simulation**

- **BR-21 Library.** Fictitious sample donors only (sex and its verification, birth date, donations with type, date, volume, under-collection and verification, deferrals, clearances, measurements, plans, evaluation dates, expected answers), seeded with the boundaries of [01 §1.4] and [01 §3.1], every age bound, the haemoglobin venous band, vital-sign bounds and quarantine retests. Names and notes refuse 14-digit and +998 numbers. `platform_admin` edits it under audit; GMA-01 BR-25 reads it.
- **BR-22 Runs.** Each scenario is evaluated under the version in force on the effective date and under the draft: Unchanged, Changed or Error. A run passes with no error and every Changed scenario marked "intended" with a comment. Ad-hoc scenarios are kept only if added.
- **BR-23 Impact.** Counts only, nationally, by region and by centre, cells below `disclosure.min_cell_size_count` shown "fewer than K" ([00 §2.9 Cell-size suppression]): dates moving per type; entries into and exits from `donor_status.eligible`, `.waiting_period`, `.prospective`, `.age_limit_reached` and the flag `age_approval_needed`; plans to be ended; centre values superseded; `plasma_held` donations [02 §7.3] and running clocks affected; notices by channel and SMS segments. No donor is listed or exported.

**Reference profiles, launch and audit**

- **BR-24 Reference profiles.** Russia, United Kingdom and EU (with Ukraine where [01 §3.5] groups them), seeded from [01 §3.5] and the reference columns of [01 §4.1] and [01 §4.2]; changes need a foreign source and a checker. They never evaluate or reach donors; "Copy to draft" copies a value without evidence.
- **BR-25 Launch.** At V1 CFG-01 imports the history (seed as version 1 with statuses and CNF rows, RUL-01 releases, CFG-02 and CFG-03 versions), the reference profiles and the library with expected answers from a first run; nothing is re-approved.
- **BR-26 Audit and access.** Every transition, value change, evidence view, run, impact view, restore, copy, library edit and confirmation is audited (PRV-03, [02 R-2]). Centre roles see S10 only.

**Configurable parameters** (proposed feature settings like CFG-02's `catalogue_editor.*`, [00 §5.5] RF-2):

| Name | Default | Who can change |
|---|---|---|
| `rule_profile_editor.min_notice_days` | 14 | `platform_admin`, maker and checker |
| `rule_profile_editor.simulation_max_age_hours` | 24 | Same |
| `rule_profile_editor.unusual_change_percent` | 50 | Same |
| `rule_profile_editor.draft_expiry_days` | 30 | Same |
| `rule_profile_editor.approval_reminder_working_days` | 2 | Same |
| `rule_profile_editor.attachment_max_mb` | 10 | Same |
| Rule-profile parameters of BR-1 | As [01 §2.2, §3, §4, §8.2, §9.2, §14] | Same, with BR-4 evidence |
| Read: `disclosure.min_cell_size_count`; `quiet_hours.end_time`, `sms.budgeted_fallback.recall`, `contact_budget.recall.*` | Owners' values | GMA-03; CFG-05 |

## 7. Data

| Field | Type | Required | Validation / allowed values | Notes (personal data, visibility) |
|---|---|---|---|---|
| Change set | Title (120), reason (20-1,000), kind, profile, effective date or "on approval", urgent flag and justification | Yes | BR-3, BR-7 | Maker, checker and times are staff personal data |
| Parameter change | Old and new value, level, floor, flag; computed direction | At least one | BR-5, BR-13, BR-14 | |
| Evidence | Body, reference, date, act and article; up to 5 PDF, JPG or PNG files within `rule_profile_editor.attachment_max_mb` | BR-4 | — | May name officials, never donors |
| Texts | Staff label (80) in four languages; donor text (300) in uz-Latn, uz-Cyrl, ru with `{value}` | Labels | LOC-03 | |
| Run and scenario | Fingerprint, base, library version, data time, answers, counts; scenario inputs and expected answers | Rule changes | BR-21 to BR-23 | Counts only |
| SMS option; flags | Boolean (on); `base_changed`, `activation_blocked` | Yes | — | |
| Reference value | Profile, parameter, value, unit, source code, status | Yes | BR-24 | Public sources |

Reference data: RUL-01's parameter dictionary (units, directions, supported values, application kinds, readers), SHD-03 through CFG-03, [01 §17], CFG-07 codes, ONB-05 centre values, [03 §3] regions.

## 8. Edge cases and error handling

| # | Scenario | Expected behaviour / business handling |
|---|---|---|
| E-1 | Two administrators edit one parameter | The lock names its holder (BR-3); commits re-check state ([02 R-4]) |
| E-2 | A Ministry act already in force at approval | Never back-dated: a tightening goes urgent; a loosening waits, the stricter value applying meanwhile |
| E-3 | Platform down at 00:00 | Activation on recovery; RUL-01 resolves by date, so later evaluations used the new version |
| E-4 | Urgent activation during desk hours | Visits in `attendance.in_screening` keep their version; check-in shows "Rules changed at HH:MM" |
| E-5 | Unit confusion or tenfold typo | Unusual-change warning, changed scenarios, mass counts; if live, urgent restore (BR-11) |
| E-6 | Lengthened interval breaks plans | Heads-up, then plans ended at activation (BR-15); requesters see counters only ([02 §4.1]) |
| E-7 | Upper age lowered or raised | Lowered: `age_limit_reached` with its own message and plan endings, no CFG-01 notice; raised: date-change notice |
| E-8 | `eligibility.age.min_years` changed | Needs the act (BR-5); ACC-01 and BOT-01 apply it from its date |
| E-9 | Quarantine hold lengthened, retest timer shortened | Running holds take the later end; running retest dates stay (BR-16) |
| E-10 | Offline mobile session (SCH-07) across activation | Records keep the downloaded version; at sync a physician Task lists those the new version would refuse ([02 R-8]) |
| E-11 | Paper back-entry or legacy import (DNR-07) | Validated with the version of the original date ([00 §5.3] DP-6) |
| E-12 | Donor with unverified sex | Stricter female values apply ([01 §3.1] R-INT-08); male-value changes move nothing |
| E-13 | Evidence containing donor data | The maker confirms files are official; `compliance_officer` may require replacement |
| E-14 | Compromised administrator account | Second administrator, step-up and evidence still needed; every centre, `compliance_officer` and `super_admin` notified; PRA-06 alerts |
| E-15 | Ministry order for one region | No regional profile; centres tighten through ONB-05, else a RUL-01 release |
| E-16 | Recomputation fails midway | Evaluations use the new version on demand; recomputation resumes; each notice waits for its donor; S9 shows progress |

## 9. Notifications and integrations

| Message | Trigger | Recipient | Class | T or B | Channels | Notes |
|---|---|---|---|---|---|---|
| Approval needed, reminders, decisions | `config_change: draft → pending_approval`, then every `rule_profile_editor.approval_reminder_working_days`; decisions; BR-6 | Other platform administrators; maker; `super_admin` | `personal` | T | Admin Portal Task; Telegram (NTF-01) | Title, kind, date, code |
| Change notice | Rule change `→ scheduled`, `→ active`, `scheduled → cancelled` | `centre_physician`, `centre_admin` of `centre.active` centres; `compliance_officer`; `super_admin` | `personal` | T | Blood Center Portal notice, staff bot (ONB-06), email | Values, date; urgent marked |
| Activation blocked; activation report | BR-12, daily; activation day | Administrators, `super_admin`; maker and checker | `personal` | T | Admin Portal; Telegram | |
| Heads-up; change withdrawn | BR-18 | Donor or `family_proxy` | `personal` | T | Bot, SMS fallback, inbox | Type, plan date, earliest date |
| Date-change notice | BR-19 | Donor or `family_proxy` | `personal` | B (recall) | Bot, inbox; SMS per BR-20 | Types and dates |

No message names a reason, code or result, and staff messages carry no donor data ([00 §5.1] MS-1, MS-3, MS-6 to MS-8).

**Calls:** RUL-01, RUL-02, SHD-03, ONB-05, LOC-03, NTF-01, NTF-03, ACC-05, USR-03, PRV-03, CFG-07. **Triggers:** APT-02, APT-07, RSP-03, DEF-01, DEF-03, DEF-04, CNT-01, ONB-05, LCY-02. **Read by:** every reader of the profile through RUL-01.

## 10. Permissions and privacy

- **Capability** [00 §4.6 M50]: `platform_admin` full; `centre_physician`, `centre_admin`, `super_admin`, `compliance_officer` read; others none. Medical values change only after [01 §17] sign-off; safeguards SG-3 to SG-6 and SG-13 of [00 §4.7] apply.

| Data | Kind | Legal basis | Operator |
|---|---|---|---|
| Profiles, versions, library | Not personal; scenarios fictitious | — | Platform |
| Makers, checkers, audit; officials in evidence | Staff and officials' personal data | Staff role contract and undertaking; official correspondence (PRA-03) | Platform (`OD-14`) |
| Impact counts | Anonymised statistics from centre-operated medical records | Computed within the donor service consented under PRV-01; not personal once suppressed | Platform |
| Donor notices | Personal data derived from the donation history, no medical content | Consent to the service and messaging (PRV-01, NTF-02) under Personal Data Law ZRU-547 (2019) Art. 25; content respects Health Law 265-I Art. 45 | Platform (`OD-14`) |

No record-level donor data is shown. Versions, change sets, evidence, runs and audit entries are kept while any record may reference them, at least as long as donor account cards under Ministry of Health Regulation 2556 (registered 15.01.2014, amended 2016 and 2022) Art. 17 [03 §1], as PRV-04 records; deleted staff accounts are pseudonymised (ACC-06). Audit events: BR-26.

## 11. Localization and regional notes

- Staff labels in uz-Latn, uz-Cyrl (LOC-02, reviewed), ru and en; donor texts in uz-Latn, uz-Cyrl and ru, with donor English and Karakalpak from LOC-04; both Latin alphabets searchable ([03 §8], [03 U9]).
- S2 quotes the source article in the act's Uzbek Cyrillic; Russian uses донация, отвод, интервал, never отвод for a waiting period.
- Locale number formats, DD.MM.YYYY and Asia/Tashkent ([03 §9], [03 U11], [00 §5.6] WR-7); month arithmetic per [01 §1.4] R-DATE-03; impact rows by [03 §3] regions; notices in the donor's language and script (LOC-01).

## 12. Analytics and success metrics

- **Events** (no personal identifiers): `rule_change_submitted`, `rule_change_decided` (outcome, code, working days), `rule_version_activated`, `rule_activation_blocked`, `rule_simulation_run` (changed, errors), `rule_notice_sent` and `rule_notice_skipped` (reason), `rule_restore_created`.
- **KPIs:** section 2 goals; zero restores per quarter; share of ended plans warned at least `rule_profile_editor.min_notice_days` ahead; notice delivery rate; support tickets about rule changes within 14 days of activation.

## 13. Acceptance criteria

1. **AC-1 (BR-1 to BR-3, E-1)** Given `deferral.alcohol_hours` or a slot default, when an administrator opens it, then it is read-only naming its editor, and editable parameters show BR-2's attributes; given P in A's draft, when B adds P to another set or proposes a second version for an occupied date, then it is refused naming A's set or the date.
2. **AC-2 (BR-4, BR-5)** Given a value below the floor of `eligibility.hb.male_min_g_per_l` or `interval.whole_blood_to_whole_blood.female_months`, or L1 moved to L2, without the amending act, when submitted, then it is blocked; when a stricter `eligibility.hb.male_min_g_per_l` or a new `interval.platelets_to_red_cells_single_days` (CNF-10) carries RBTC sign-off, then it passes; when only a copied RU-1166n value is cited, then it is refused.
3. **AC-3 (BR-6, BR-10)** Given A's set, when A or a co-editor tries to approve, then no action exists; when B approves without step-up, then it is refused; when A is the only active administrator, then `super_admin` gets a Task; when A loses the role, then the set is withdrawn; when a rejection lacks a `config_change_decision` code or one administrator alone cancels a scheduled set, then it is refused.
4. **AC-4 (BR-7, E-2)** Given approval on 10.11.2026, when a date less than `rule_profile_editor.min_notice_days` later is chosen, then it is refused with the earliest date; when an urgent tightening is approved, then it applies at once; when urgent is set on a plain loosening, then it is refused; when a label correction is approved, then it applies at once without simulation.
5. **AC-5 (BR-8, BR-9)** Given a draft without a passing run, when submitted, then it is refused; given a run older than `rule_profile_editor.simulation_max_age_hours` or than the last edit, when the review opens, then it re-runs and approval waits; given plans to be ended and an unusual change, when approving, then each needs an acknowledgement; given the service down, when approving, then only an urgent tightening with a passing run succeeds.
6. **AC-6 (BR-11, BR-12, E-5)** Given a pending change to P, when another version of P is scheduled, then `base_changed` blocks approval until re-confirmation and a new run; when an urgent restore is approved, then it applies at once and earlier records keep their version; given a set whose donation type is retired before its date, when 00:00 passes, then it stays `scheduled` with `activation_blocked` and daily alerts.
7. **AC-7 (BR-13, BR-14)** Given a systolic minimum at or above its maximum, broken age ordering, a reminder after the decision deadline, a missing type pair, or the tightenable flag of `cap.whole_blood_per_year.male_count` switched off under a centre value, when saved, then each is blocked naming the rule.
8. **AC-8 (BR-15)** Given a version from 01.03.2027 lengthening `interval.plasma_to_plasma_days`, when bookings for 05.03.2027 and 27.02.2027 are validated, then the first uses the new version and the second the old one, and a donation of 27.02.2027 is never re-judged.
9. **AC-9 (BR-18, E-6)** Given a plan after the effective date that the version forbids, when the version is approved, then the donor gets one heads-up; when it activates with the plan unchanged, then the plan ends with `not_eligible_on_date` and no reliability event; given a deferred donor, then no heads-up is sent; when the version is cancelled, then "The planned change was withdrawn" is sent.
10. **AC-10 (BR-19, BR-20)** Given a soft date moved later, when the version activates, then one [personal, B] notice without medical words leaves at `quiet_hours.end_time`; given an arrived date, then LCY-02's notice goes instead; given a later valid plan, a deferral or `contact_restricted`, then none is sent; given two versions on one date, then one is sent; given the SMS option off or the budget spent, then only bot and inbox carry it.
11. **AC-11 (BR-16, BR-17, E-9)** Given plasma held since 15.01.2027, when a lengthened `quarantine.plasma.min_hold_days` activates on 01.03.2027, then the hold ends at the later date and DEF-04 tasks the centre; when a retest timer is shortened, then no running date or deferral changes; when a version equals a stricter centre value, then ONB-05 marks it superseded.
12. **AC-12 (BR-21 to BR-23)** Given a scenario name with a 14-digit or +998 number, when saved, then it is refused; when a run has an error or an unmarked Changed scenario, then it fails; when a region has fewer than K affected donors, then "fewer than K" shows, and no view lists or exports donors.
13. **AC-13 (BR-24 to BR-26, E-13)** Given the Russia profile, when donors are evaluated or S10 opens, then it is never used or shown; when V1 goes live, then the seed shows as version 1 with statuses and CNF rows; when a `centre_registrar` opens S10, then it is refused, and a `centre_physician` sees no drafts or evidence; when a set is approved, then the audit holds old and new values, evidence, maker and checker.
14. **AC-14 (E-3, E-4, E-10, E-11)** Given an outage over 00:00, when service resumes, then evaluations after 00:00 used the new version; given a visit in screening, when an urgent version activates, then the visit keeps its version; when offline or back-entered records arrive, then they keep their date's version, with a physician Task at sync.
15. **AC-15 (E-7, E-8, E-12, E-14 to E-16)** Given the upper age lowered, when it activates, then donors enter `age_limit_reached` without a CFG-01 notice, and when raised, they get one; given unverified sex, when a male value changes, then no date moves; given the other scenarios, when they occur, then section 8 holds.

## 14. Open questions

**Rows this PRD depends on** ([00 §5.5] RF-5)

| Row | Behaviour that depends on it | Default assumed | Owner | How the PRD stays changeable |
|---|---|---|---|---|
| `OD-10` | Quarantine values and running holds (BR-16) | "Rule-profile parameters seeded with the 120/150/170-day schedule until confirmed" | RBTC | `quarantine.*` rule changes |
| `OD-14` | Operators (section 10) | "Platform operates accounts, requests, pledges, recognition; centres operate medical records, deferrals, results; Telegram, SMS gateways, maps and OneID/MyID are processors" | Legal | Section 10 table |
| CNF-01, CNF-03, CNF-06 to CNF-25 | Volumes, intervals, caps, age, vital signs, haemoglobin, apheresis thresholds | Defaults of [01 §17] | RBTC; Ministry of Health for CNF-06; both for CNF-07, CNF-14, CNF-18 | Rule changes with the owner's sign-off (BR-4) |
| CNF-42, CNF-43, CNF-46, CNF-48, CNF-49, CNF-52, CNF-61 to CNF-63, CNF-65 | Result timers, quarantine, adverse reactions, aftercare | Defaults of [01 §17] | RBTC; Ministry of Health for CNF-46 and CNF-62 | Same |
| [00 §6.2] PR-9 | Maker and checker for rule changes | Confirmed here (BR-6) | ACC-07 | — |

**Questions for the product owner**

1. Adopt CFG-03's `config_change` in `02-lifecycles` for CFG-01 with `base_changed` and `activation_blocked`? Recommended: yes. Owner: lead product manager.
2. Keep `deferral.*` in CFG-02 after V1 (CFG-02 open question 1)? Recommended: yes, read-only here. Owner: product.
3. Add CFG-01 to the users of `config_change_decision`, plus a non-health `shared_system` code for plans ended by a rule change? Recommended: yes; `not_eligible_on_date` meanwhile. Owner: CFG-07.
4. Exclude plans ended by a rule change from RPT-01's short-notice cancellation rate? Recommended: yes. Owner: RPT-01.
5. Should an RBTC physician approve inside the platform instead of uploaded sign-off? Recommended: not at V1, as it changes [00 §4.6 M50]. Owner: product with the RBTC.
6. Simulate on de-identified real histories? Recommended: no; fictitious scenarios and suppressed counts suffice (Health Law 265-I Art. 45; ZRU-547 Art. 25). Owner: product with legal.
7. Confirm BR-16's application kinds, above all for quarantine holds. Recommended: as written. Owner: RBTC.
8. CFG-01 owns the scenario library that GMA-01 reads, and adds the US and Belarus columns of [01 §3.5] only on request? Recommended: yes. Owner: product.
