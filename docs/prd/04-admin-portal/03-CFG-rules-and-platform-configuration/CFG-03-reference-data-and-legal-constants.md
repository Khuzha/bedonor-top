# CFG-03 — Reference data and legal constants

| Field | Value |
|---|---|
| Feature ID | CFG-03 |
| Portal | Admin Portal |
| Area | Rules and Platform Configuration |
| Priority | MVP |
| Status | Draft |
| Depends on | SHD-03 |
| Related | DPR-06, GAM-06, GAM-07, SCH-01, DNR-06, GMA-02 (depend on it); RUL-01, CFG-01, CFG-02, CFG-05, CFG-07, SHD-01, LOC-01, LOC-02, ACC-01, ACC-03, ACC-07, USR-03, APT-01, PUB-03, ONB-01, ONB-02, ONB-03, ONB-04, ONB-05, SCH-04, STK-01, STK-02, STK-04, SAF-01, SAF-04, ELG-01, LCY-01, CNT-01, CNT-03, OPS-01, OPS-02, ANA-01, DRV-08, USR-05 |

## 1. Summary

CFG-03 is the Admin Portal workspace where the platform administrator [00 P9] keeps the reference data other features compute from [00 §2.15 Reference data]: the SHD-03 catalogue; the regular-donor rule of Presidential Resolution PP-348 (09.08.2022) item 4(в); the Faxriy donor thresholds and reward of Law 402-II "On donation of blood and its components" (2002, last amended 30.12.2025) Art. 21 and Cabinet Resolution 202 (23.07.2014); the donor guarantees of Labor Code ZRU-798 Art. 283; the legal constants BRV and MROT [00 §2.15 Legal constant]; the holiday calendar [00 §2.15 Holiday calendar]; the +998 code lists and emergency numbers; and the register of product parameters that other PRDs hand to it. Every value is versioned with a source, an effective date and a second approver, and readers take the version in force on a date, so a decree changes one dated value, never a PRD or a typed amount ([01 §13] R-BEN-02). CFG-03 also proposes the `config_change` machine that other editors reuse. Through its readers it serves donors [00 P2], desk staff [00 P6], physicians [00 P7] and centre directors [00 P8]. DonorSearch and the American Red Cross keep donation-type catalogues and NHS Give Blood shows bank-holiday opening; none computes statutory amounts from dated state constants.

## 2. Goals and non-goals

**Goals**

- G1: every BRV, MROT, benefit or recognition change is in force from its act's date: on time when the act is published at least two working days ahead, otherwise by a back-dated legal change (BR-8).
- G2: no so'm amount is typed anywhere; every amount shown or printed is computed from dated constants (BR-14).
- G3: next year's calendar is approved at least `reference_data.calendar_publish_lead_days` before 1 January, every year (BR-23).
- G4: every change has a maker, a different checker, a source and a date; any item's value on any past date can be reproduced (BR-4, BR-10).
- G5: at least 95% of calendar impact Tasks are closed before the affected date (BR-24).

**Non-goals** (owner in brackets): the catalogue model and reader rules (SHD-03); geography (SHD-01, own editor); other rule-profile values (RUL-01 releases; CFG-01 from V1); deferrals and questionnaires (CFG-02); templates, quiet hours, country calling codes and SMS settings (CFG-05); feature flags (CFG-06); reason codes (CFG-07); facility types and capabilities (CTR-01, CTR-05); hospitals (HOS-01); official handles and trusted domains (CNT-02); recognition logic and donor messages (GAM-06, GAM-07); tiers and badges (GMA-01, GMA-02); centre hours, holiday opening and slot exceptions (ONB-02, ONB-05, SCH-01); national campaigns (CNT-03, V1); documents and registers (DNR-06, RPT-05); the meaning, default and range of a registered product parameter or [02 §16] timer (its owner, BR-28); money, which Bedonor never handles ([01 §13] R-BEN-01).

## 3. Users and roles

| Role | In CFG-03 | [00 §4.6 M50] |
|---|---|---|
| `platform_admin` [00 P9] | Maker or checker, never both on one change (BR-4); confirms reviews (BR-30); maps unrecognised values (BR-29) | full |
| `centre_admin` [00 P8] | Read-only Blood Center Portal page (BR-36); receives new-value notices and impact and reconciliation Tasks | read |
| `centre_physician` [00 P7] | Read-only Blood Center Portal page | read |
| `super_admin` | Reads everything, restricted files included; is tasked when no checker exists and grants one in USR-03 | read |
| `compliance_officer` | Reads everything; restricts an evidence file holding personal data, a privacy action, not an edit (BR-33) | read |
| `system` | Previews, estimates, activation, reminders and Tasks | — |
| Every other role | Meets the values only through reading features | none |

The Ministry of Health, the RBTC and legal counsel never log in: their acts and sign-offs arrive as evidence [01 §17].

## 4. User stories

1. As a platform administrator [00 P9], I enter a decreed MROT with its act so that meal allowances change on the act's date.
2. As the checker, I see old and new values, the act, computed amounts and impact counts, so that a typo never reaches a donor.
3. As a platform administrator, I enter a decree published late and it applies from its date, while signed close-outs keep their amounts.
4. As a centre director [00 P8], I get one Task listing the plans on a newly declared day off, so that I can rebook or open the site.
5. As a physician [00 P7], I read the shelf lives and slot defaults in force.
6. As a donor [00 P2], I see the Faxriy reward from today's BRV and, before a decreed rise, "From DATE: AMOUNT".
7. Unhappy path: as the only administrator on duty, I cannot approve my own change; the super administrator is asked to assign a checker.
8. Unhappy path: as a checker, I see "Counts not available", acknowledge it and approve a decree due tomorrow.
9. Unhappy path: as a compliance officer, I restrict a scan that names a donor without invalidating the version.

## 5. How it works

### 5.1 Entry points

- Admin Portal "Configuration › Reference data": Overview, Catalogue, Recognition, Guarantees and constants, Holiday calendar, Lists, Product parameters, Changes; beside SHD-01's Geography tab.
- Admin Portal Tasks and their Telegram notices (BR-34).
- Blood Center Portal "Rules and reference data", read-only (BR-36), which also hosts SHD-01's Geography tab and, from V1, CFG-01's Rule profile tab.
- No donor, bot or public entry point.

### 5.2 Main flow

A decree raises MROT; every item works alike.

1. The maker opens `constant.mrot_uzs`: value, status [01 §1.2], source, CNF-57, scheduled versions, history and the computed meal allowance.
2. "Propose change" opens a draft that holds the item (BR-5): value, effective date, the act cited per [00 §5.4] with a file or official link (BR-33), status and reason.
3. Each save validates (BR-11), derives the class and required evidence (BR-6) and refreshes the preview (BR-12). A move beyond `reference_data.unusual_change_percent` needs the tick "I have checked this value against the act".
4. "Submit": `config_change: draft → pending_approval`; every other usable `platform_admin` is tasked (BR-34).
5. A checker reviews difference, act, warnings and counts, then chooses "Approve" with step-up (ACC-05) or "Reject" with a code and comment (BR-32).
6. A future date gives `scheduled`, shown to readers as "From DATE: VALUE", and `system` makes it `active` at 00:00 Asia/Tashkent of that date; today or a permitted past date gives `active` at once (BR-7, BR-8). The previous version becomes `superseded`.
7. Readers take values by date and store the version used (BR-10), recompute and send their own messages (BR-13); `centre_admin` holders are told (BR-34).

### 5.3 Alternative flows

- **A1 Calendar year.** BR-23 tasks the administrators; "Generate next year" drafts the year with standing entries and estimates; the maker adds decreed and regional days; one approval publishes the year. Later decrees are single-entry changes.
- **A2 Announced date.** The maker sets a movable entry `official` on its announced date; impact Tasks cover the old and the new date (BR-21, BR-24).
- **A3 Confirmation, correction, early end.** A confirmed [01 §17] value (BR-31), a wrong value (BR-9) and an ended change (BR-32) follow their rules; "Copy to new draft" restarts from any ended change.
- **A4 Other items.** Catalogue entries (BR-15 to BR-19), synonyms (BR-29), registered parameters (BR-28) and reviews (BR-30) use the same flow; a missing checker (BR-4) and the launch seed (BR-25) follow their rules.

### 5.4 States and transitions

`02-lifecycles` has no configuration machine, so CFG-03 proposes `config_change` to its owner, the lead product manager, from the words of [02 §1.2] plus `scheduled`, `superseded` and `rejected` (open question 1); other editors reuse it with their own flags and no new state. Here one change covers one item, except a `calendar_year` change, which covers one year's entries.

| State | Meaning | Allowed transitions | Who or what triggers | Side effects |
|---|---|---|---|---|
| `draft` | Being prepared; content visible to its maker only; holds the item (BR-5) | → `pending_approval` with no blocking error; discarded by the maker, or by `system` after `reference_data.draft_expiry_days` without an edit | Maker, `system` | Item released on discard; Notify maker [personal, T] |
| `pending_approval` | Read-only, awaiting a checker | → `scheduled` (future date); → `active` (today or a permitted past date); → `rejected`; → `withdrawn` by the maker, or by `system` when the maker's role ends (BR-4) | Checker, maker, `system` | Task; reminder every `reference_data.approval_reminder_working_days` [personal, T] |
| `scheduled` | Approved, before its date | → `active` at 00:00 of its date; → `cancelled` (BR-32) | `system`; two `platform_admin` accounts | Readers show "From DATE: VALUE"; Notify maker [personal, T] |
| `active` | The version in force for its item | → `superseded` when another version of the item takes effect | `system` | Readers recompute ([02 R-10]); notices and Tasks (BR-34) |
| `superseded` | Answers for its period and for records that stored it | None | `system` | None |
| `rejected`, `withdrawn`, `cancelled` | Ended without effect, with a CFG-07 `config_change_decision` code | None; "Copy to new draft" | Checker; maker or `system`; two `platform_admin` accounts | Notify maker [personal, T] |

Flags: `base_changed` (another version of the item took effect or was corrected under an open change; approval waits for the maker's re-confirmation, BR-5), `corrected` (BR-9) and `retroactive` (BR-8). Every transition is audited and checked against the state at commit ([02 R-2], [02 R-4]). CFG-03 moves no state of another machine (BR-13); for previews it only counts states of `regular_donor_status` [02 §12.3], `faxriy_progress` [02 §12.4], `appointment` [02 §6.1], `walk_in_intent` [02 §6.2] and `pledge` [02 §4.1].

### 5.5 Screens and key UI elements

- **Overview:** versions taking effect within 30 days; open changes by state and age; overdue reviews; calendar status of this year and next ("Approved", "Due DATE", "Overdue"); the unrecognised-values count. Empty: "Nothing waiting for you".
- **Item page:** value, unit, effective date, source, status, CNF or OD row, computed amounts, scheduled versions, history with maker, checker, evidence and decision; "Propose change", "Propose correction", "Confirm value". Items outside BR-1 read "Changed through the rule profile (RUL-01)"; `recognition.faxriy.counts_paid` reads "Fixed by Law 402-II Art. 21".
- **Catalogue:** SHD-03 entries with availability, flags and dates; "Unrecognised values" (value set, string, count) with "Map to code" and "Mark invalid".
- **Holiday calendar:** Monday-first year grid and list; filters by type, date status, pattern and region; "Generate next year", "Add entry"; impact per centre, site and date.
- **Lists; Product parameters:** codes and emergency numbers; the BR-28 register with owner, unit, default, range, constraints and value; rows without a range read "No range set by OWNER".
- **Change review:** difference, evidence, acknowledgements, warnings, refreshed preview; "Approve" (step-up) and "Reject" (code, comment), hidden from the maker and editors; "Sign-off sheet" exports difference, evidence list and preview as PDF or CSV for outside signature.
- `super_admin` and `compliance_officer` see every page without actions, except BR-33's restriction.
- **Errors:** "Not saved, try again" keeping the input ([00 §5.3] DP-1); "Another change to this item is open (NAME, since DATE)"; "You cannot approve a change you made or edited"; "No second approver available"; "This item has changed; reload" ([02 R-4]); "Outside the allowed range MIN-MAX"; "Needs a RUL-01 release".

## 6. Business rules

**Scope**

- **BR-1 Editable items.** At MVP:
  - SHD-03 entries and attributes as its parameter table assigns, synonyms included (BR-29);
  - `matching.<component>.units_per_donation_count`, `matching.red_cells.red_cells_double_units_per_donation_count` and `matching.max_units_per_donation_count` (SHD-03, proposed for [01 §2]; open question 5);
  - `recognition.regular_donor.*` [01 §12.1]; `recognition.faxriy.*` except `recognition.faxriy.counts_paid`, and `constant.brv_uzs` [01 §12.2];
  - `constant.mrot_uzs`, `benefit.*` and `eligibility.heavy_work.min_rest_hours` (Ministry of Health Regulation 2556 (registered 15.01.2014, amended 2016 and 2022) Art. 49) [01 §13];
  - `donation_type.<token>.slot_minutes`, `donation_type.plasma.first_donation_slot_minutes` [01 §2.2] and `shelf_life.*` [01 §11];
  - the holiday calendar, the lists of BR-26 and BR-27, the register of BR-28; from V1 the lists of BR-35.

  Parameter changes become versions of the RUL-01 profile ([01 §1.3] item 5); CFG-01 (V1) shows these items read-only.
- **BR-2 Read-only.** Every other rule-profile value, such as `donation_type.whole_blood.max_volume_ml` (RUL-01; CFG-01 from V1); entry codes; the free and paid bases ([01 §2.3] R-CAT-01); the ABO, RhD and Kell value sets; `recognition.faxriy.counts_paid`, fixed by Law 402-II Art. 21.
- **BR-3 Catalogue structure.** Products, product variants and antigens may be added. A new donation type, requestable component or compatibility table, a value-set change, or a product needing a `shelf_life.*` parameter that does not exist needs a RUL-01 release (SHD-03 BR-4). Codes are immutable and never reused; entries close (BR-15), never delete.

**Change control**

- **BR-4 Maker and checker.** A change takes effect only when a checker approves that exact version with step-up: a usable `platform_admin` at commit who neither made nor edited it ([00 §4.7 SG-3, SG-4, SG-6]; ACC-07 BR-21). Comments are not edits; accounts bound to one PINFL or document (ACC-03) are one person. CFG-03 has no single-person action (ACC-07 BR-22). Without an eligible checker the change waits ("No second approver available") and `super_admin` holders are tasked to grant one (USR-03). When a maker's role ends, `system` discards their drafts and withdraws their pending changes; given approvals stand.
- **BR-5 One open change.** An item has at most one change in `draft` or `pending_approval`; a `calendar_year` change holds every entry of its year. Scheduled versions with different dates may coexist. When another version of the item takes effect or is corrected under an open change, it is flagged `base_changed` and cannot be approved until the maker re-confirms its values.
- **BR-6 Classes.** Derived from the item, never lowered; each change also records the status V, R or P [01 §1.2] and any CNF or OD row.
  - **Legal:** constants, `recognition.*`, `benefit.*`, `eligibility.heavy_work.min_rest_hours`, the recognition family, days off, moved working days, emergency numbers, register parameters their owner marks legal. Evidence: the act or official source cited per [00 §5.4], with a file or official link (BR-33).
  - **Medical:** shelf lives, slot defaults, availability, channel flags, serving types and ticks, sources, irradiation, conversion, new products, variants and antigens, register parameters their owner marks medical. Evidence: a dated sign-off by the [01 §17] owner, else the RBTC ([00 §4.6] note M50), as a signed file.
  - **Descriptive:** names, short names, descriptions, ideal groups, synonyms, display order, observances, phone codes, other register parameters. Evidence: a reason; donor-facing descriptions also need the medical review of SHD-03 BR-28.
- **BR-7 Effective dates.** A version applies from 00:00 Asia/Tashkent of its date ([02 R-5]); an item has one version per date, corrections apart. Parameter and catalogue changes carry an effective date: legal ones any date (BR-8), medical ones a date from the approval day on, applied from approval when approved later. Calendar, list, synonym, register and descriptive changes have no effective date and apply on approval; a calendar entry describes its own dates. Same-day versions of several items take effect in approval order.
- **BR-8 Retroactivity.** Only legal changes may carry a past date, with the maker's reason; `system` flags `retroactive` every legal version dated before its approval day. A back-dated version governs only until the item's next existing version and may precede its first version (open question 8). A calendar entry approved after its own date is flagged "entered after the date".
- **BR-9 Corrections.** A correction replaces one version's value for that version's whole period, with the item's class and evidence; the replaced version becomes `superseded` with `corrected`. Unlocked computations recompute. Locked records keep their stored version: signed RPT-05 close-outs and the DNR-04 records they lock, and from V1 issued DNR-06 documents; each affected centre gets one reconciliation Task listing them, acted on through the owner feature.
- **BR-10 Value on a date.** The value on D is that of the latest version effective on or before D; with none, "not available" and no amount. Records use their event date: the donation date for meal and benefit lines and certificates; for expiry estimates the clock-start date, which is the collection date, or the washing or thaw date for those clocks (SHD-03 BR-14; STK-04 BR-8). Explainers use today and add "From DATE: VALUE" for a scheduled version. Readers store the version used.
- **BR-11 Validation.** Only values a reader supports are offered; any other needs the reader's PRD revised first. A move of more than `reference_data.unusual_change_percent` from the version in force needs the maker's confirmation and warns the checker.

| Item | Values offered |
|---|---|
| `recognition.regular_donor.window` | `rolling_12_months`; `calendar_year` only as a legal change once CNF-53 is decided (GAM-07 BR-3) |
| `recognition.regular_donor.types` | `all_allogeneic`, or a non-empty set of allogeneic SHD-03 types |
| `recognition.regular_donor.relatives` | A non-empty subset of `parents`, `spouse`, `children`, `siblings`, `parents_in_law` |
| `recognition.regular_donor.counts_paid`, `recognition.regular_donor.counts_replacement`, `benefit.paid_release_exam_day`, `benefit.paid_release_donation_day` | true or false |
| `recognition.faxriy.mixed_counting`; `recognition.faxriy.awarded_once` | `separate` only (GAM-06 BR-2); true only (Resolution 202 item 4; GAM-06 BR-10) |
| `recognition.faxriy.award_day` | A day and month, never 29 February |
| `recognition.faxriy.reward_brv_multiple`; `benefit.meal_allowance_percent_of_mrot` | Above 0, two decimals; at most 1,000 and 100 |
| Recognition thresholds (`*_count`); `constant.*` | Whole numbers from 1; whole so'm above 0 |
| Other `benefit.*`; `eligibility.heavy_work.min_rest_hours` | Whole numbers from 0, at most 30 days, 36 months or 72 hours |
| Slot defaults | Multiples of 5 from 15 to 240 minutes; first-donation plasma not below plasma |
| `shelf_life.*`; `matching.*` | Whole numbers above 0, extended platelets not below platelets; whole numbers from 1, the maximum not below any other |

- **BR-12 Preview.** Computed at submission and refreshed when a checker opens the change; counts only, never names:
  - recognition: donors whose `regular_donor_status` (`not_regular`, `regular`, `expiring`, `lapsed`) or `faxriy_progress` (`in_progress`, `application_ready`) would change ([02 §12.3], [02 §12.4]), with statuses flagged `includes_replacement` counted apart;
  - constants and benefits: old and new BR-14 amounts today and on the effective date;
  - calendar, per site and changed date: appointments in `appointment.requested`, `appointment.booked`, `appointment.reminded` or `appointment.confirmed` [02 §6.1]; intents in `walk_in_intent.declared` or `walk_in_intent.expected_today` [02 §6.2]; pledge visits in `pledge.pledged` or `pledge.confirmed` served by neither [02 §4.1]; published slots (SCH-01);
  - catalogue: the open references of BR-15 and BR-16; corrections and back-dating: records that recompute and locked records (BR-9).

  A source that does not answer shows "Counts not available"; the checker may approve after an audited acknowledgement.
- **BR-13 No state moves.** CFG-03 moves no state of another machine and messages no donor, requester or member of the public; readers recompute ([02 R-10]) and send their own messages under the contact budget (SHD-08). `faxriy_progress.nominated`, `faxriy_progress.consolidated`, `faxriy_progress.awarded` and issued documents never change through it.

**Computed amounts**

- **BR-14 Formulas.** Meal allowance on D = `constant.mrot_uzs` × `benefit.meal_allowance_percent_of_mrot` ÷ 100 (PP-348 item 4(г)); Faxriy reward on D = `constant.brv_uzs` × `recognition.faxriy.reward_brv_multiple` (Resolution 202 item 3¹). Inputs are those in force on D; a missing input gives "not available". Results round up to the whole so'm (open question 2) and reach NTF-03 and CNT-01 only as the tokens `meal_allowance_uzs`, `faxriy_reward_uzs`, `brv_uzs` and `mrot_uzs`, formatted by LOC-01. Meal or cash is ONB-05 BR-33 (CNF-57).

**Catalogue**

- **BR-15 Closing.** After its available-until date an entry takes no new booking, intent, pledge, request, stock line, recording or self-report; existing references keep their code. An end date before the last future reference needs the checker's acknowledgement of the counts and tasks the centres concerned.
- **BR-16 Availability.** Donation types are `standard`, `centre_opt_in` (apheresis default, CNF-04) or `not_offered`; centres enable only `centre_opt_in` types, within CTR-05 (ONB-05). `not_offered` stops new bookings and intents from its date and tasks centres holding later ones, which act through SCH-04.
- **BR-17 Recognition family.** Whole blood, component or none selects the Faxriy counter ([01 §12.4], CNF-54); AUT is always none.
- **BR-18 Conversion snapshot.** Requests and replacement cases keep the conversion version used at approval or desk creation (`OD-08`; MOD-01, MOD-02, MOD-06).
- **BR-19 Attribute effects.** Slot defaults reach only new or reset SCH-01 setups; shelf lives apply by the clock-start date of BR-10, never over a label expiry ([01 §11] R-SHL-01); ideal groups never gate booking or matching ([01 §10.6] M-02).

**Holiday calendar**

- **BR-20 Entries.** Types: `public_holiday` and `additional_day_off` (non-working); `moved_working_day` (worked as a named weekday); `observance_period` and `observance_day` (no working-day effect). Each entry has a key, names, a week pattern (`all`, `five_day`, `six_day`), a scope (national or a list of [03 §3] regions, never narrower) and a date status (BR-21).
  - Standing entries recur yearly until closed: the fixed-date holidays of Labor Code Art. 208 [03 §10]; the movable `ramazon_hayiti`, `qurbon_hayiti` and period `ramadan`, estimated per year by the tabular Hijri calendar; the period `donor_week`, the second Monday of each month and the six days after (PP-348; open question 9); the day `world_blood_donor_day`, taken from `recognition.faxriy.award_day` and changed only through it.
  - Year entries belong to one year: estimated or official dates of movable entries, decreed additional days off and moved working days, regional days off, per-month `donor_week` overrides.

  Readers find observances by key (ELG-01, LCY-01, CFG-05, SCH-01; CNT-03 from V1). A day off is never `site.temporarily_closed` ([02 §9.2.1]); holiday opening is ONB-05 BR-16's.
- **BR-21 Estimated dates.** Movable entries are `estimated`, shown "expected", until the maker records the announced date as `official` ([03 U12]); other entries are `official`. At each `reference_data.estimated_date_reminder_days` offset before an estimated date every `platform_admin` is tasked to check for the announcement. A `ramazon_hayiti` that is not the day after `ramadan` ends warns maker and checker without blocking.
- **BR-22 Working days.** A day is non-working for pattern P in region R when a public holiday or additional day off of pattern P or `all`, national or scoped to R, falls on it; a moved working day of pattern P or `all` in scope makes it working, with the hours of the weekday it is worked as. Platform working days, used by every platform timer such as `identity_level.review_sla_working_days`, are Monday to Friday minus national five-day non-working days plus national five-day moved working days (open question 3). Centre working time ([02 R-5]) is ONB-05 BR-34's: six-day pattern for sites open on Saturdays, else five-day, in the site's region, with holiday opening per ONB-05 BR-16 and BR-26. Observances never change working days. Whether decrees distinguish the patterns is (unverified; owner legal).
- **BR-23 Next year.** `reference_data.calendar_draft_lead_days` before 1 January every `platform_admin` gets "Prepare calendar YEAR"; "Generate next year" creates the `calendar_year` draft with standing entries for review and movable dates, `ramadan` and Donor Weeks pre-filled as estimated. Approval is due `reference_data.calendar_publish_lead_days` before 1 January, with a weekly overdue Task after that. Until a year is approved, readers use its standing entries and system estimates, shown "expected"; nothing is blocked.
- **BR-24 Impact.** A calendar change never cancels, moves or closes anything. Every centre with plans or published slots on a changed date gets one Task per change, listing per site and date the BR-12 plans and slots; urgent within `reference_data.calendar_short_notice_days`. Centres act through SCH-04, SCH-01 or ONB-05; a Task closes itself when no plans remain on its dates. Running working-day timers recompute; no due date moves earlier.

**Seed**

- **BR-25 Launch seed.** Every item starts as version 1, source "seed", with its status and CNF row: the values of [01 §2.2, §11, §12, §13]; the SHD-03 catalogue; the constants of [03 §1] from 01.09.2026 (CNF-56, CNF-57); the standing calendar entries; 2026 year entries compiled by legal from the 2026 decrees and seeded as official (open question 16), and the 2027 estimates of [03 §10]; the lists of BR-26 and BR-27; the BR-28 register with its owners' defaults. A seed value failing BR-11 stops the load with a report naming it; go-live waits for a corrected seed. Earlier BRV and MROT values become back-dated versions once legal supplies their dates (open question 8).

**Lists, parameters and reviews**

- **BR-26 Phone codes.** Two lists seeded from [03 §5]: mobile codes with the operator's name and landline area codes with the area (unverified, [03 U5]). A code has two digits, sits on one list only and is `active` or `retired`; moving it between lists is one edit. ACC-01 BR-3 and ONB-02 check +998 numbers against them: an unknown or retired code gets ACC-01's one-time "Please check the number", and existing accounts and contacts never change. Operator names never drive routing or price (OPS-02).
- **BR-27 Emergency numbers.** Each entry has a purpose key (seed `medical`), a number of 2 to 6 digits, a scope (national or [03 §3] regions), labels per language, a source and a status `unverified` or `confirmed`; one entry per purpose and scope is active. A reader asks for purpose, region and date and gets the region's entry, else the national one, in force at sending (LCY-01 BR-19; NTF-03 and CNT-01 through the token `emergency_number.<purpose>`). The last active national entry of a purpose is retired only by a change that replaces it. The seed 103 is (unverified; owner Ministry of Health; open question 10).
- **BR-28 Product parameters.** A parameter is editable here only once registered: its owner PRD names CFG-03 BR-28 and states unit, default, range and any constraint on another parameter; the register changes only by a seeded release that follows the owner PRDs. At MVP it holds those of APT-01 (`venue_finder.*`), PUB-03 (`public_pages.*`), ONB-01 to ONB-05 (including `centre_profile.*`, `site.*` and `centre_settings.*`), SCH-01 (`capacity.*`), STK-01 (`stock.*`), STK-02 (`need_level.*`), SAF-01 and section 6 (`reference_data.*`); from V1 those of SAF-04, DPR-06 and ANA-01. [02 §16] timers become editable only this way (open question 11). A name without a stated range, or of an unreleased owner, is read-only. A value outside its range or breaking a constraint is refused at drafting and again at approval. A parameter takes the class its owner states (legal for ANA-01's `target.pp19.*`), else descriptive; the owner keeps its meaning and decides when a new value applies.
- **BR-29 Synonyms.** A normalised string of one value set maps to one code or to "invalid" (SHD-03 BR-21); the list shows only strings SHD-03 BR-21 lets through, never a record or a person. A mapping affects later normalisation only. Seeded synonyms and seeded mappings to unknown (Bombay, Oh, conflicting indicators) are read-only. A mapping to an ABO, RhD or group value shows maker and checker "This text will set a blood group on future imports" and needs their acknowledgement (open question 12). "Mark invalid" removes a string that may hold personal data from the list for good.
- **BR-30 Review.** `constant.brv_uzs`, `constant.mrot_uzs` and `benefit.meal_allowance_percent_of_mrot` are due for review `reference_data.constant_review_interval_days` after their last version or confirmation; a Task opens on the due day and the review is overdue from the next day. "Confirm current" records reviewer, date and source checked, without a change.

**Confirmation, ending, evidence, notices, centre page**

- **BR-31 Confirmation.** When the owner of a [01 §17] row confirms a value unchanged, an approved `confirm` change with the owner's evidence creates a version with the same value, the new status and the CNF row marked confirmed, effective on the approval day; it is refused when another version of the item takes effect that day. No centre notice is sent.
- **BR-32 Ending a change.** Rejection, withdrawal and cancellation carry a CFG-07 `config_change_decision` code and a 10 to 1,000-character comment; `system` withdrawals use `other` with "Maker's role ended" (open question 7). A scheduled change is cancelled when one `platform_admin` requests it with a code and another confirms with step-up; until then it stays `scheduled`, and if its date comes first only a new change reverses it.
- **BR-33 Evidence.** Legal evidence is a 20 to 500-character citation plus up to five PDF, JPEG or PNG files of up to 10 MB each, or a link on a CNT-02 trusted domain; medical evidence is a signed file with the signatory's name, organisation and date. The maker confirms per file that it is an official document without donor or patient data. Files stay with their version and are never edited. A `compliance_officer` may restrict a file holding personal data: only `compliance_officer` and `super_admin` then see it, a `platform_admin` attaches a redacted copy without a new approval, since the value is unchanged, the `compliance_officer` deletes the original, and the version stays valid; each step is audited.
- **BR-34 Staff notices.** Messages go only to staff (section 9): Admin Portal or Blood Center Portal Tasks plus a Telegram notice to a linked chat through NTF-01, never SMS. Tasks appear at once; Telegram notices produced between `quiet_hours.start_time` and `quiet_hours.end_time` (CFG-05) wait for the end time. A centre gets at most one impact or reconciliation Task per change; no reminder repeats more than once a working day.
- **BR-35 Lists hosted from V1.** The event volunteer role catalogue (DRV-08 BR-4) and the reserved-terms list for organisation names (USR-05 Q-10) live here with their owners' fields, descriptive class, versions and approvals (open question 15).
- **BR-36 Blood Center Portal page.** `centre_admin` and `centre_physician` holders see, read-only, the constants with amounts, guarantees, recognition values, slot defaults, shelf lives, the SHD-03 catalogue view, emergency numbers and the calendar of their centre's regions and patterns, each with effective date, source, status and scheduled version. They never see platform staff names, drafts, pending changes or medical sign-off files ("Signed off by ORGANISATION on DATE" instead). "Print code card" and "Print calendar" give A4 sheets with version, print time and watermark and no personal data ([00 §5.3] DP-5).

**Configurable parameters** (`reference_data.*` are new, proposed for [02 §16] with `config_change` under [00 §5.5] RF-2 and registered under BR-28; SHD-01 reuses the first two)

| Parameter | Unit | Default | Range | Who can change |
|---|---|---|---|---|
| `reference_data.draft_expiry_days` | days without an edit | 30 | 7-90 | `platform_admin`, maker and checker |
| `reference_data.approval_reminder_working_days` | platform working days | 2 | 1-10 | Same |
| `reference_data.unusual_change_percent` | percent | 50 | 10-500 | Same |
| `reference_data.calendar_draft_lead_days` | days before 1 January | 90 | 61-180, above the publish lead | Same |
| `reference_data.calendar_publish_lead_days` | days before 1 January | 60 | 30-120 | Same |
| `reference_data.calendar_short_notice_days` | days | 14 | 3-60 | Same |
| `reference_data.estimated_date_reminder_days` | days before the date, list | 30 and 7 | 1-60, at most three | Same |
| `reference_data.constant_review_interval_days` | days | 90 | 30-365 | Same |
| Items of BR-1 | As [01 §2.2, §11, §12, §13], SHD-03 | Seeded | BR-11 | Same, with BR-6 evidence |
| Other registered parameters | Their owners' | Their owners' | Their owners' | Same (BR-28) |

## 7. Data

CFG-03 holds no donor, patient or health data.

**Change record (`config_change`)**

| Field | Type | Required | Validation / allowed values | Notes (PII; visible to) |
|---|---|---|---|---|
| Change ID | Text | Yes | System-assigned, unique | M50 roles |
| Item | Reference | Yes | One parameter, catalogue entry, calendar entry or year, list entry, register parameter or synonym | — |
| Kind | Enumeration | Yes | `create`, `edit`, `close`, `confirm`, `correction`, `calendar_year`, `synonym` | — |
| Values before and after | Typed per item | After: yes; before: edits | BR-11 | — |
| Class | Enumeration | Yes, derived | `legal`, `medical`, `descriptive` | BR-6 |
| Effective date | Date | Parameters, catalogue entries | 00:00 Asia/Tashkent; past only for legal | BR-7, BR-8 |
| Reason | Text | Yes | 20-500 characters | Staff only |
| Source citation; evidence | Text; files or link | Legal, medical | BR-33 | Officials' names; restricted files to `compliance_officer`, `super_admin` |
| Medical sign-off | Name, organisation, date | Medical | Date not after submission | Staff only |
| Status; CNF or OD row | Enumeration; text | Yes; if any | V, R, P [01 §1.2] | — |
| Acknowledgements | Flags with time and account | When raised | BR-11, BR-12, BR-15, BR-29 | Audit |
| Transitional note (V1) | Yes or no | `recognition.faxriy.*` legal changes | Applies to pending nominations (GMA-04 BR-26) | — |
| Decision; cancellation request | CFG-07 code, comment; requester, confirmer, times | On ending | BR-32 | Staff only |
| Maker, editors, checker; times | Accounts; date-times | Yes | BR-4 | Staff personal data; platform roles only |
| Impact snapshot | Counts | At submission and decision | BR-12 | No names |
| State; flags | Enumeration; booleans | Yes | Section 5.4 | — |

**Version.** Each approved change gives its item one version: number, value and unit, effective-from date, source, status, CNF or OD row, change ID and flags ([01 §1.3] item 5); it ends where the next version starts.

**Catalogue attributes:** as SHD-03 sections 7.1 to 7.7 define and seed them, classed by BR-6; product-quality reasons (SHD-03 section 7.7, V1) are descriptive and internal-only; the "reserve" tag stays inactive until the Ministry decides (CNF-05).

**Calendar entry**

| Field | Type | Required | Validation / allowed values | Notes |
|---|---|---|---|---|
| Key | Text | Yes | Lowercase letters, digits and `_`, up to 40 characters | BR-20 |
| Type | Enumeration | Yes | `public_holiday`, `additional_day_off`, `moved_working_day`, `observance_period`, `observance_day` | BR-20 |
| Standing or year | Enumeration; year | Yes | `standing`, or a year from 2026 | BR-20 |
| Recurrence | Enumeration | Standing entries | `fixed_date`, `hijri_estimate`, `second_monday_week`, `from_parameter` | `from_parameter` only for `world_blood_donor_day` |
| Date or period | Date or range | Year entries | 1 to 40 days | May cross 31 December |
| Works as weekday | Enumeration | `moved_working_day` | Monday to Saturday | SCH-01, APT-01 |
| Pattern; scope | Enumerations | Yes | `all`, `five_day`, `six_day`; national or [03 §3] ISO codes | BR-22 |
| Date status | Enumeration | Yes | `estimated`, `official` | BR-21 |
| Names | Text per language | Yes | uz-Latn, ru, en up to 80 characters; uz-Cyrl derived (LOC-02) and reviewed | Public (APT-01, PUB-03) |
| Source | Text | Non-working and moved days | Labor Code Art. 208, or the decree's name, number and date; 20-500 characters | Public |
| Entered after the date | Flag | System | Set when approved after the entry's date | BR-8 |

**Lists and records**

| Record | Fields and validation | Notes |
|---|---|---|
| Phone code | Two digits, unique across both lists; kind `mobile` or `landline`; operator or area up to 60 characters; `active` or `retired`; source | OPS-02 reads operator names |
| Emergency number | Purpose key; 2-6 digits; scope; labels in uz-Latn, ru, en up to 60 characters; source; `unverified` or `confirmed`; one active per purpose and scope | Public through donor messages |
| Register parameter | Name; owner; unit; default; range or allowed values; constraints; class; release; value in force and version | Staff only |
| Synonym | Value set; normalised string up to 30 characters; mapped value or `invalid`; count when listed; seeded flag | No personal data |
| Review | Item; reviewer; date; source checked (20-500 characters); outcome `confirmed` or `change_opened` | Staff personal data |

## 8. Edge cases and error handling

| # | Scenario | Expected behaviour / business handling |
|---|---|---|
| E-1 | Two administrators open one item | The first draft holds it; commits check the current state (BR-5, [02 R-4]) |
| E-2 | Self-approval, also through a second account of the same person; no other usable administrator | Refused; the change waits and `super_admin` is tasked (BR-4) |
| E-3 | Decree published after its effective date | Legal change with that past date; locked records reconcile (BR-8, BR-9) |
| E-4 | Activation on the approval day | Computations made earlier that day keep their stored version (BR-10) |
| E-5 | Second version for one date | Refused unless a correction (BR-7) |
| E-6 | Wrong value active | Correction; the audit keeps both values (BR-9) |
| E-7 | Tenfold MROT typo | Maker's confirmation, checker's warning (BR-11) |
| E-8 | Date before the first version | "Not available", no amount (BR-10) |
| E-9 | Bookings in a year without an approved calendar | Standing entries and estimates, shown "expected" (BR-23) |
| E-10 | Hayit announced on another day than estimated | Official date wins once approved; impact Tasks for both dates; donors hear only if the centre acts through SCH-04 (`appointment.cancelled_by_centre`) (BR-21, BR-24) |
| E-11 | Day off declared two days ahead | Urgent Tasks; sites unchanged until the centre acts; MOD-07 keeps its rules (BR-24) |
| E-12 | Saturday worked by five-day organisations | Counts for five-day sites and platform timers; six-day sites ignore it (BR-22) |
| E-13 | Regional day off | Only sites and centre timers in the listed regions (BR-22) |
| E-14 | Closing an entry with future references | Checker acknowledges counts; references run on; centres tasked (BR-15) |
| E-15 | New donation type, component or compatibility edit, or a product needing a new shelf-life parameter | "Needs a RUL-01 release" (BR-3) |
| E-16 | Value no reader supports, such as `recognition.faxriy.mixed_counting` other than `separate` | Not offered (BR-11) |
| E-17 | Threshold change moves thousands of donors | Preview counts; GAM-06 and GAM-07 send their own notices under their quiet-hour and cap rules (SHD-08); CFG-03 sends nothing to donors (BR-12, BR-13) |
| E-18 | `OD-02` decided against replacement donations | Legal change of `recognition.regular_donor.counts_replacement`; the preview counts `includes_replacement` statuses; GAM-07 recomputes ([02 §12.3.2] invariant 3) |
| E-19 | Missing translation | Refused until uz-Latn, ru and en exist; uz-Cyrl derived for review (LOC-02) |
| E-20 | Attachment with a donor's personal data | Restricted, redacted copy attached, original deleted (BR-33) |
| E-21 | Maker loses the role | Drafts discarded, pending changes `withdrawn`; approved ones stand (BR-4) |
| E-22 | Donation at 23:58 before a change, recorded from another time zone; administrator working abroad | The Asia/Tashkent date decides; screens say "Tashkent time" ([01 §1.4] R-DATE-01; LOC-01 BR-15) |
| E-23 | Offline mobile session (SCH-07, V1) | At sync, unlocked computations use the event date's version ([02 R-8]) |
| E-24 | Ramadan across the new year | Belongs to its start year; shown in both (BR-20) |
| E-25 | "Reserve" tag inactive | Kept on existing records; refused on new ones (SHD-03 BR-25) |
| E-26 | Activation delayed by an outage | Readers resolve by date; the state catches up; notices go once (BR-10) |
| E-27 | Unknown or retired phone code | ACC-01 check prompt; accounts unchanged; OPS-02 reports unknown codes (BR-26) |
| E-28 | Emergency number changed while a message waits | The number in force at sending (BR-27) |
| E-29 | Unregistered parameter, one without a range, or an out-of-range value | No edit action, or refused (BR-28) |
| E-30 | Synonym already mapped, or seeded | Refused; a non-seeded mapping is edited instead (BR-29) |
| E-31 | Version takes effect under a pending change | `base_changed`; the maker re-confirms (BR-5) |
| E-32 | Blood Center Portal page unavailable | Printed code card and calendar ([00 §5.3] DP-5); impact Tasks wait in the portal; nothing to back-enter |
| E-33 | Maker withdraws while the checker approves | First commit wins; the other sees "This is no longer possible" ([02 R-4]) |
| E-34 | Back-dated version before an existing later version | Governs only until the later version's date (BR-8) |
| E-35 | Two future versions approved out of date order | Both stand; each takes effect on its date (BR-5) |
| E-36 | Preview source unavailable | "Counts not available"; approval after an audited acknowledgement (BR-12) |
| E-37 | Holiday falls on a weekend | No substitute day derived; a decreed one is entered as an additional day off (open question 13) |
| E-38 | Day off decreed for one district or city | Not offered; centres use SCH-01 exceptions (open question 14) |
| E-39 | `ramazon_hayiti` not the day after `ramadan` ends | Warning only (BR-21) |
| E-40 | Unrecognised string that may be a name | "Mark invalid" removes it for good; no record changes (BR-29) |
| E-41 | Retiring the last national emergency number of a purpose | Refused unless the same change replaces it (BR-27) |
| E-42 | Owner narrows a range, or a constrained parameter moves first | Approval refused with "Outside the allowed range"; the bound must move first (BR-28) |
| E-43 | Medical sign-off withdrawn before activation | Two-person cancellation with `source_or_evidence_missing` (BR-32) |
| E-44 | Evidence file corrupt, over 10 MB or of another type | Refused with the reason; nothing saved (BR-33) |
| E-45 | Notices from a 00:00 activation; centre administrator without linked Telegram | Tasks at once; Telegram after quiet hours; never SMS (BR-34) |
| E-46 | Seed value fails validation | Load stops with a report; go-live waits (BR-25) |
| E-47 | Day off entered after its date | Accepted as legal and flagged; no due date moves earlier (BR-8, BR-24) |
| E-48 | Single decree while the year's change is pending | Refused until the maker withdraws and copies to a new draft, or the year is approved (BR-5) |
| E-49 | Year approval changes many dates for one centre; a site closes before the date | One grouped Task; it closes itself when no plans remain (BR-24) |
| E-50 | Confirmation on a day another version takes effect | Refused; confirm the newer version (BR-31) |
| E-51 | A RUL-01 release changes an item with an open change | The release's value is a version like any other; the change gets `base_changed` (BR-5) |
| E-52 | Two administrators collude on a wrong value | The audit keeps both names, values, evidence and warnings; OPS-01 reports and PRA-06 reviews (V1) surface it; a correction repairs it (BR-9; section 10) |

## 9. Notifications and integrations

| Message | Trigger | Recipient | Class | T or B | Channels | Timing and throttling | Intent |
|---|---|---|---|---|---|---|---|
| Approval needed; reminder | → `pending_approval`; every `reference_data.approval_reminder_working_days` | Every other usable `platform_admin` | `personal` | T | Admin Portal Task; Telegram | At once; Telegram after quiet hours | Item, maker, date, warnings |
| Change decided or ended | → `scheduled`, `active`, `rejected`, `withdrawn`, `cancelled`; draft discarded | Maker | `personal` | T | Same | Telegram after quiet hours | Outcome, code, comment |
| No second approver | BR-4 | `super_admin` holders | `personal` | T | Same | Once, then weekly | Item, maker, age |
| Calendar, estimated-date and review Tasks | BR-21, BR-23, BR-30 | Every `platform_admin` | `personal` | T | Same | Due day; overdue weekly | Year or entry, due date |
| New values in force | A constant, benefit, recognition, slot, shelf-life, catalogue or emergency-number version takes effect; a calendar year or entry is approved | `centre_admin` holders | `public` | T | Blood Center Portal notice; Telegram | One per change; Telegram after quiet hours | Values, amounts, dates; no staff names |
| Impact and reconciliation | BR-9, BR-15, BR-16, BR-24 | `centre_admin` holders of affected centres | `personal` | T | Blood Center Portal Task; Telegram with counts | One per centre per change; urgent within `reference_data.calendar_short_notice_days` | Counts per site and date; lists in the portal only |
| Evidence restricted | BR-33 | Maker and checker | `personal` | T | Admin Portal Task | At once | Attach a redacted copy |

No message reaches donors, requesters or the public (BR-13). Staff messages sit outside the contact budget (SHD-08; [00 §5.1] MS-2), use the recipient's `staff_language` (LOC-01 BR-3) and carry the official-handle footer (MS-7); NTF-03 assigns template keys.

**Calls:** RUL-01, SHD-03, LOC-01, LOC-02, LOC-03, CFG-07, NTF-01, NTF-03, ACC-03, ACC-05, ACC-07, USR-03, PRV-03; for previews GAM-06, GAM-07, SCH-01, SCH-03, RSP-03, SHD-04, STK-01.

**Read by:** working days and holidays: every timer of [02 §16] and its owners, notably ACC-03, ONB-01, ONB-05, SCH-01, SCH-04, APT-01, PUB-03, REQ-01, MOD-07, USR-02, CFG-05, CFG-07, CNT-01; observances: ELG-01, LCY-01, CFG-05, SCH-01, CNT-03 (V1); amounts: GAM-06, GAM-07, CNT-01, NTF-03, from V1 DPR-06, DNR-06, GRW-06, GMA-07; the catalogue: SHD-03's readers; phone codes: ACC-01, ONB-02, OPS-02; emergency numbers: LCY-01, CNT-01; the register: its owners; all versions: CFG-01 and OPS-01 (V1).

## 10. Permissions and privacy

- Access per section 3 and [00 §4.6 M50]; maker and checker (BR-4); second factor and step-up ([00 §4.7 SG-4]); accepted undertaking (SG-5); scope checked at commit (SG-6); staff roles need identity level 1 ([00 §4.3]).
- CFG-03 holds no donor, patient or health data and previews are counts, so Health Law 265-I Art. 45 and Personal Data Law ZRU-547 (2019) Art. 25 do not apply to its own data.

| Data | Personal? | Legal basis under ZRU-547; operator | Retention |
|---|---|---|---|
| Values, versions, calendar, lists, register | No | Not personal data; the platform (`OD-14` default) | Every version while any record cites it, at least as long as donor records under Regulation 2556 Art. 17 |
| Makers, editors, checkers, reviewers | Staff personal data | Staff contract and undertaking (ACC-08, PRA-03); the platform (`OD-14` default) | With the version and audit trail (PRV-03; PRV-04 from V1); pseudonymised on staff account deletion (ACC-06) |
| Evidence files and sign-offs | Names of officials and signatories | Published acts; the signing organisation's agreement (PRA-03); the platform | With the version |
| A file restricted for personal data | Personal data of the person named | None to keep it: restricted at once, deleted once replaced (BR-33) | Until deleted |
| Unrecognised strings | Not personal by design (SHD-03 BR-21); possible names removed (BR-29) | — | Until mapped or marked invalid |

- **Audit** (PRV-03, [02 R-2]): every transition with before and after values, class, evidence references, actor, role, time and reason; acknowledgements; reviews; synonym decisions; evidence uploads, restrictions and deletions; register changes; sign-off exports; prints; Tasks; the seed load.

## 11. Localization and regional notes

- Names and labels are entered in uz-Latn, ru and en; LOC-02 derives uz-Cyrl for review; Karakalpak comes with LOC-04 (V1); 2026 and earlier Uzbek spellings are both accepted ([03 §8], [03 U9]). Staff screens use the [00 §2.15] terms bazaviy hisoblash miqdori and mehnatga haq to'lashning eng kam miqdori.
- Whole so'm with spaced thousands (so'm, сўм, сум); DD.MM.YYYY; 24-hour times; Monday-first weeks; Asia/Tashkent without daylight saving ([03 §9], [03 U11]).
- Regions by [03 §3] ISO code and name: a UZ-QR day off reaches only Karakalpakstan's sites. Stations open on Saturdays [03 §2], hence two patterns; holidays move yearly ([03 §10], [03 U12]), hence estimated dates.
- Phone codes are the two digits after +998 [03 §5]; numbers display as +998 90 123 45 67 ([00 §5.6] WR-6). Acts are accepted in the language they were published in.

## 12. Analytics and success metrics

Events: `config_change` transitions by class and item kind; warnings and acknowledgements; reviews; Tasks; "not available" answers by item and reader; synonym decisions; register changes. KPIs: an act's version in force on its date whenever the act was published two working days ahead (100%); the calendar approved by its lead date every year; median submission-to-decision time at most 2 working days; 0 self-approved changes; at least 95% of impact Tasks closed before the affected date; 0 typed amounts in NTF-03 and CNT-01 checks; at least 90% of listed unrecognised strings resolved within 10 working days; no review overdue by more than 30 days.

## 13. Acceptance criteria

1. **AC-1 (BR-1, BR-2)** Given a `platform_admin`, when they open `constant.mrot_uzs`, `matching.max_units_per_donation_count` or `shelf_life.platelets_days`, then "Propose change" is offered; for `recognition.faxriy.counts_paid` or `donation_type.whole_blood.max_volume_ml`, no edit action exists.
2. **AC-2 (BR-3, E-15)** Given RBTC sign-off, when a pathogen-reduced platelet variant using `shelf_life.platelets_extended_days` is proposed, then it can be approved; a donation type, a compatibility edit, a reused code or a product needing a new shelf-life parameter gets "Needs a RUL-01 release".
3. **AC-3 (BR-4, E-2)** Given A's submitted change, when A or an account bound to A's PINFL approves, then it is refused and B can approve with step-up; with no other usable `platform_admin`, "No second approver available" shows and every `super_admin` is tasked.
4. **AC-4 (BR-4, E-21)** Given A's draft, pending change and approved change, when A's role ends, then the draft is discarded, the pending change is `withdrawn` with `other` and "Maker's role ended", and the approved change stays `scheduled`.
5. **AC-5 (BR-5, E-1, E-31, E-51)** Given A's MROT draft, when B opens MROT, then B cannot draft and sees A's name and date; when a version takes effect under A's pending change, whether approved here or from a RUL-01 release, then it is flagged `base_changed` and approval waits for A.
6. **AC-6 (BR-6, BR-33)** Given a shelf-life change without a signed RBTC file, or a BRV change with neither an act file nor a trusted-domain link, when submitted, then it is refused; a name fix with a 20-character reason is accepted.
7. **AC-7 (BR-7, E-5)** Given a version scheduled for 01.01.2027, when a second non-correction version for that date is proposed, then it is refused; a medical change proposed for 10.12.2026 and approved on 12.12.2026 applies from 12.12.2026.
8. **AC-8 (BR-7, BR-10, E-22, E-26)** Given a version effective 01.09.2027, when 00:00 Asia/Tashkent passes, then it is `active` and its predecessor `superseded`; a donation at 23:58 on 31.08.2027 recorded from any time zone uses the predecessor; after a delayed activation, readers still resolve by date and centre notices go once.
9. **AC-9 (BR-8, E-3, E-34)** Given an act effective five days ago, when its change is approved, then it applies from that date flagged `retroactive`; given versions from 01.09.2026 and 01.03.2027, a legal change dated 01.01.2027 governs only 01.01.2027 to 28.02.2027.
10. **AC-10 (BR-9, E-6)** Given a close-out signed with MROT version 3 and an unlocked computation using it, when version 3 is corrected, then it shows `corrected`, the computation recomputes, the close-out keeps version 3 and its centre gets one reconciliation Task.
11. **AC-11 (BR-10, E-8)** Given no MROT version on or before a date, when its allowance is requested, then "not available" returns; a scheduled BRV version adds "From DATE: AMOUNT" to the Faxriy explainer; a thaw clock uses the `shelf_life.*` version in force on the thaw date.
12. **AC-12 (BR-11, E-7, E-16)** Given MROT 1 360 000, when 13 600 000 is entered, then the maker must confirm and the checker is warned; `recognition.regular_donor.window` offers only `rolling_12_months` and, with legal evidence, `calendar_year`; `recognition.faxriy.mixed_counting` offers only `separate`; a first-donation plasma slot below the plasma slot is refused.
13. **AC-13 (BR-12, E-36)** Given a draft raising `recognition.regular_donor.min_donations_count`, when the checker opens it, then counts entering and leaving `regular_donor_status.regular` appear without names; if GAM-07 does not answer, then "Counts not available" shows and approval needs an audited acknowledgement.
14. **AC-14 (BR-13, E-17)** Given an approved recognition change, when it takes effect, then CFG-03 messages no donor, no `faxriy_progress.awarded` record or issued document changes, and GAM-06 and GAM-07 recompute.
15. **AC-15 (BR-14)** Given MROT 1 271 111 and 3 percent on a date, when that date's allowance is computed, then `meal_allowance_uzs` renders 38 134 (38 133.33 rounded up); BRV 440 000 with a multiple of 15 renders `faxriy_reward_uzs` 6 600 000.
16. **AC-16 (BR-15, E-14)** Given a product in active requests, when its available-until is set to tomorrow, then the checker must acknowledge the counts and centres are tasked; after that date only new requests, stock lines and recordings are refused.
17. **AC-17 (BR-16)** Given plasma apheresis `not_offered` from a date, when a booking for that date is attempted, then it is refused, and each centre holding later bookings gets one Task.
18. **AC-18 (BR-17, BR-18, BR-19)** Given AUT, when its family is edited, then only "none" is accepted; a request approved under conversion version 1 keeps its donors needed after version 2; a saved SCH-01 setup keeps its slot length after the default changes.
19. **AC-19 (BR-20, BR-22, E-12, E-13)** Given a national five-day moved working Saturday and a UZ-QR additional day off, when working days are counted, then platform timers and five-day sites count the Saturday, six-day sites ignore it, and only UZ-QR sites treat the day off as non-working.
20. **AC-20 (BR-21, E-10, E-39)** Given an estimated Ramazon hayiti, when each `reference_data.estimated_date_reminder_days` offset arrives, then every `platform_admin` is tasked; an official date one day later gives impact Tasks for both dates; a date that is not the day after `ramadan` ends warns without blocking.
21. **AC-21 (BR-23, E-9)** Given 2028 unapproved, when `reference_data.calendar_draft_lead_days` before 1 January arrives, then every `platform_admin` gets "Prepare calendar 2028" and "Generate next year" drafts it; after the publish lead date an overdue Task repeats weekly; meanwhile 01.01.2028 is a holiday and Ramazon hayiti 2028 shows "expected".
22. **AC-22 (BR-24, E-11, E-49)** Given a UZ-QR site with 12 bookings, 3 intents and 1 unbooked pledge visit on a date, when a UZ-QR day off on it is approved three days ahead, then only that centre gets one urgent Task showing 12, 3 and 1, no plan changes and no due date moves earlier; the Task closes itself when no plans remain.
23. **AC-23 (BR-25, E-46)** Given go-live, when the seed loads, then every item is version 1, source "seed", with status and CNF row; a value failing BR-11 stops the load with a report naming it.
24. **AC-24 (BR-30)** Given a BRV review due today, then a Task opens; "Confirm current" records reviewer, date and source and creates no change; a review not done by the next day shows overdue.
25. **AC-25 (BR-31, E-50)** Given CNF-56 confirmed with the act, when the `confirm` change is approved, then a BRV version with the same value, status V and the row confirmed takes effect that day with no centre notice; it is refused when another BRV version takes effect that day.
26. **AC-26 (BR-32, E-33, E-43)** Given a scheduled shelf-life change, when one administrator requests cancellation with `source_or_evidence_missing` and another confirms with step-up, then it is `cancelled`, and with the request alone it stays `scheduled`; when the maker withdraws while the checker approves, then the first commit wins.
27. **AC-27 (E-18)** Given a draft setting `recognition.regular_donor.counts_replacement` to false, when submitted, then an act is required and the preview counts the `includes_replacement` statuses that would end.
28. **AC-28 (E-19)** Given a calendar entry without a Russian name, when submitted, then it is refused; with uz-Latn, ru and en names, uz-Cyrl is derived for review.
29. **AC-29 (E-4, E-23)** Given an unlocked record computed with a superseded version, when recomputed, then the event date's version applies; a locked record only joins the reconciliation list.
30. **AC-30 (E-24, E-25)** Given `ramadan` estimated from 26.12.2030 to 24.01.2031, when either year is viewed, then it shows; a new record using the inactive "reserve" tag is refused while existing records keep it.
31. **AC-31 (BR-33, E-20, E-44)** Given an upload without the per-file confirmation, a 12 MB file or a DOCX, when uploaded, then it is refused; a file a `compliance_officer` restricts is visible only to `compliance_officer` and `super_admin`, a redacted copy can be attached, the original is then deleted and the version stays valid.
32. **AC-32 (BR-36, E-32, E-52, section 10)** Given a `centre_physician`, when they open "Rules and reference data", then values, sources and dates show without staff names or sign-off files; a `centre_registrar` is refused; a printed code card carries version, print time and watermark; each approved change's audit holds before and after values, evidence references, maker and checker.
33. **AC-33 (BR-26, E-27)** Given code 33 retired, when an existing 33 account signs in, then nothing changes; a new 33 number gets ACC-01's check once; a code proposed for both lists is refused.
34. **AC-34 (BR-27, E-28, E-41)** Given the national `medical` number changed at 10:00 and a UZ-QR entry, when aftercare messages go at 10:05, then a UZ-QR donation shows the UZ-QR number and a Tashkent donation the new national one; retiring the last national `medical` entry without a replacement is refused.
35. **AC-35 (BR-28, E-29, E-42)** Given `centre_profile.review_due_days` registered by ONB-02 with range 30-365 and kept below `venue_finder.profile_stale_after_days`, when 400 or a value above the stale value is proposed, then it is refused; with `site.archive_after_days` at 90, raising `site.reopen_window_days` to 90 is refused until the archive value rises first; a name without a range has no edit action; a range narrowed during review blocks the approval.
36. **AC-36 (BR-29, E-30, E-40)** Given "uchinchi guruh" mapped to ABO B after both acknowledged the blood-group warning, when later imports contain it, then they map it and stored records stay; remapping it to A or editing the seeded "IV" is refused; "Mark invalid" on a possible name removes it for good.
37. **AC-37 (BR-34, E-45)** Given a version taking effect at 00:00, when notices are produced, then portal Tasks appear at once and Telegram notices leave at `quiet_hours.end_time`; a `centre_admin` without linked Telegram gets only the Task, never an SMS.
38. **AC-38 (BR-20, BR-22, E-37, E-38, E-47)** Given a public holiday on a Sunday, then no substitute day appears unless an additional day off is entered; no district scope is offered; a day off entered two days late is accepted, flagged, and no running due date moves earlier.
39. **AC-39 (BR-5, BR-32, E-35, E-48)** Given versions for 01.06 and 01.03 approved in that order, then each takes effect on its date; while the 2027 year change is pending, a 2027 entry change is refused; a draft untouched for `reference_data.draft_expiry_days` is discarded and its maker told.
40. **AC-40 (BR-35)** Given V1, when the DRV-08 role catalogue or the USR-05 reserved terms are edited, then maker and checker apply with descriptive class, and owners read only versions in force.

## 14. Open questions

**Rows this PRD depends on** ([00 §5.5] RF-5)

| Row | Behaviour | Default assumed | Owner | How the PRD stays changeable |
|---|---|---|---|---|
| `OD-02` | Replacement donations in the regular-donor count | They are free donations and count; flagged for review | Ministry / RBTC | `recognition.regular_donor.counts_replacement` (E-18) |
| `OD-03` | Paid donations and Faxriy counts | In the ledger, excluded from leaderboards and Faxriy counts, shown with a 'paid' chip | Ministry / RBTC / product | Fixed by law here (BR-2); tiers in GMA-02 |
| `OD-08` | Unit-to-donor conversion | Quota stored in units; per-component conversion from the catalogue; family sees donors needed | Ministry / RBTC with hospitals | `matching.*`, medical class (BR-1, BR-18) |
| `OD-14` | Operator of change records | Platform operates accounts, requests, pledges, recognition; centres operate medical records, deferrals, results; Telegram, SMS gateways, maps and OneID/MyID are processors | Legal | Section 10 |
| CNF-02, -04, -05, -52, -53, -54, -56, -57, -58 | Slot defaults, apheresis offer, practice tags, shelf lives, recognition counting, BRV, MROT and meal or cash, work restrictions | Defaults of [01 §17] | RBTC, Ministry of Health or legal, per row | BR-1 items by class (BR-6); confirmation (BR-31) |
| [03 U2], [03 U5], [03 U12] | Meal allowance; operator codes; Islamic dates and moved days | Computed (BR-14); unknown codes checked once (BR-26); estimated until announced (BR-21) | Not named in [03 §14] | BR-14, BR-26, BR-21 |

**Questions for the product owner**

1. Adopt `config_change` in `02-lifecycles` for CFG-01, CFG-02, CFG-03, CFG-04, CFG-05, CFG-07, SHD-01, LOC-01, LOC-02, GMA-01, GMA-03, GMA-07, PRA-01, PRA-03, OPS-03 and CNT-03, with their flags and `system` withdrawal when a maker's role ends? Recommended: yes. Owner: lead product manager.
2. Rounding of computed amounts? Recommended: up to the whole so'm ([03 U2]). Owner: legal.
3. Working days of platform timers? Recommended: BR-22, as ACC-03, ONB-01, USR-02, CFG-05, CFG-07, CNT-01 and SHD-01 apply. Owner: product with legal.
4. A fallback checker when one `platform_admin` is active? Settled: none; ACC-07 BR-21 never waives the second person and tasks `super_admin`.
5. Add SHD-03's `matching.*` parameters, `matching.max_units_per_donation_count` included, to [01 §2]? Recommended: yes. Owner: lead product manager with the RBTC.
6. Geography maintenance: closed; SHD-01 ships its own editor at MVP on `config_change`.
7. Reason codes for ended changes: settled by CFG-07's `config_change_decision`; add `maker_role_ended` for `system` withdrawals? Recommended: yes; `other` with a note meanwhile. Owner: CFG-07.
8. Start dates of the earlier BRV and MROT values of [03 §1]? Recommended: from the decrees, before go-live, as back-dated versions. Owner: legal.
9. Which days are PP-348's Donor Week ("the second week of every month")? Recommended: the second Monday and the next six days, editable per month. Owner: RBTC.
10. Is 103 the national medical emergency number, Karakalpakstan included? Recommended: confirm and add it to [03]. Owner: Ministry of Health, through the platform administrator.
11. Who edits [02 §16] timers and other product parameters at runtime? Recommended and applied in BR-28: CFG-03, once the owner registers unit, default and range; seeded values until then. Owner: lead product manager (owner of `02-lifecycles`).
12. Should text mapped to ABO, RhD or group values be medical class with RBTC sign-off? Recommended: yes; until then descriptive as SHD-03 sets, with BR-29's safeguards. Owner: SHD-03 author with the RBTC.
13. Does a holiday falling on a weekend move the day off under Labor Code Art. 208 or yearly decrees? Recommended: never derive it; enter what each decree says. Owner: legal.
14. District- or city-level days off? Recommended: not at MVP; centres use SCH-01 exceptions and ONB-02 notices. Owner: product.
15. Host the DRV-08 volunteer role catalogue and the USR-05 reserved-terms list from V1? Recommended: yes (BR-35). Owner: CFG-03 owner with the DRV-08, USR-05 and TRS-03 authors.
16. The 2026 decreed days off, moved working days and official Islamic dates for the seed? Recommended: legal compiles them before go-live; without them 2026 shows only standing holidays. Owner: legal.
