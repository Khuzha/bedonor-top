# GMA-03 — Leaderboard configuration and moderation

| Field | Value |
|---|---|
| Feature ID | GMA-03 |
| Portal | Admin Portal |
| Area | Gamification Administration and Recognition Ops |
| Priority | MVP |
| Status | Draft |
| Depends on | PRV-01, SHD-01 |
| Related | Build on it: GAM-05, PUB-09. Also: GAM-01, GAM-02, GAM-03, GAM-06, GMA-01, GMA-08, DNR-07, DNR-08, DPR-01, DPR-08, PRA-01, SHD-03, SHD-05, CTR-01, CTR-05, CFG-06, CFG-07, CNT-02, RPT-03, SAF-02, SAF-03, SAF-05, TRS-01, USR-02, USR-04, USR-06, ACC-05, ACC-07, PRV-03; V1: CTR-04, ACC-09, GRW-02, GRW-08, GMA-06, GMA-07, USR-09, TRS-03, ANA-01..ANA-03, DRV-05, DRV-07, DRV-08; V2: GRW-03, ANA-04 |

## 1. Summary

GMA-03 is the Admin Portal rulebook and control room for every public list of donors [00 §2.9 Leaderboard]. Platform administrators [00 P9] set the scopes (country, region, city, district, mahalla, centre; organisation from V1), periods (rolling 12 months, calendar year, all time), filters, minimum-participant thresholds [00 §2.9 Minimum-participant threshold], list length, tie rule and row content, and steer each calendar-year `leaderboard_period` [02 §12.6]. Platform moderators [00 P10] execute hide-on-request within 24 hours, exclude donors found gaming and work the anti-gaming review queue [00 §2.9 Anti-gaming review], which keeps suspicious jumps out of public counts until checked ([02 §7.5] C-6). GMA-03 also owns the platform's one minimum cell size [00 §2.9 Cell-size suppression]. GAM-05 draws the lists; GMA-03 decides what they show and to whom. DonorSearch's Top-100 has periods, scopes, filters and an opt-out but no size thresholds (research: donorsearch §2.10); the American Red Cross and Kızılay rank teams and clubs (research: gamification §2.6). Bedonor adds opt-in by default, thresholds down to the mahalla, review before public counts move and no indexing or export, because health data is special data under Personal Data Law ZRU-547 (2019) Art. 25 (research: gamification §4.2; uzbekistan-context §2.13).

## 2. Goals and non-goals

**Goals**

- G1 Privacy: the daily check (BR-16) finds no view shown below its threshold, no row without the opt-in and no blood group without its toggle.
- G2 Every hide request completed within 24 hours of receipt; median under one hour.
- G3 95% of anti-gaming items decided within `badge_award.review_sla_working_days`; under 1 in 1,000 public rows later found to rest on a reversed record.
- G4 Each calendar-year list completed within `leaderboard_period.finalising_days` plus 5 working days.
- G5 Views above threshold reported monthly per scope type and region (baseline after three months).

**Non-goals:** list screens, "your place", list messages and share cards (GAM-05; GRW-08, V1); opt-in capture and visibility toggles (PRV-01, PRA-01, DPR-08); what the ledger admits and evidence decisions (SHD-05, DNR-08, GMA-08); badge and tier definitions (GMA-01, GMA-02); honour lists and statistics (CTR-04, V1; PUB-09), which apply these rules; referral contests, campaign challenges, teams and leagues (GMA-07, GMA-06, V1; GRW-03, V2), whose periods obey these rules; sanctions and fraud cases (USR-04, SAF-04, TRS-01; TRS-03, V1); geography (SHD-01); kill switches (CFG-06).

## 3. Users and roles

| Role | In GMA-03 | Rights |
|---|---|---|
| `platform_admin` [00 P9] | Settings, protective changes, unit switches, periods; reads queue and registers | [00 §4.6 M52] full; M53 read |
| `platform_moderator` [00 P10] | Decides review items, completes hides, excludes, decides appeals against other moderators' exclusions | M53 full; M52 read |
| `support_agent` [00 P10] | Logs hide requests; tells donors their status (USR-06) | M53 read |
| `super_admin` | Reads settings and history | M52 read |
| `compliance_officer` | Co-approves lowering K or the floor (proposed, Q-3) | Proposed note to M52 |
| `donor`, `guest` [00 P1, P2] | See lists (GAM-05); opt out or hide (PRV-01, DPR-08); appeal an exclusion | M09 |
| `regional_coordinator`, `platform_analyst` (V1) | Read lists and aggregates under these rules | M40, M59; [00 §4.7 SG-11] |
| `system` | Computes participation, thresholds and holds; opens items; moves periods | — |

Centre roles have no rights here; a centre's list shows to its staff exactly as to the public.

## 4. User stories

1. As a platform administrator [00 P9], I want to switch on a region's mahalla lists once its mahalla list is loaded, with a colleague approving.
2. As a platform administrator, I want to raise a threshold or switch a list off alone and at once when a small list is shown to identify people.
3. As a platform moderator [00 P10], I want each suspicious jump on one screen with its records and evidence, so that I decide within the SLA.
4. As a regular donor [00 P2] who phoned support, I want to vanish from every list, last year's final list included, within a day.
5. As a first-time donor [00 P1] keeping his blood group private, I never want to appear in a blood-group view.
6. As a donor whose 20 historical donations were verified at once, I want my own counters updated now and to know why the public list lags.
7. As a donor excluded after review, I want a plain reason and another platform moderator's review on appeal.
8. As a visitor to a small district's list, I want "Not enough donors take part here yet" instead of three aliases.

## 5. How it works

### 5.1 Entry points

- Admin Portal › Recognition › Leaderboards (S1 to S7) and Tasks, with Telegram notices through NTF-01; hide requests from the support console (USR-06) and privacy reports on a row (SAF-02).
- Hooks: verifications and claims (SHD-05, DNR-07, DNR-08, GMA-08), GMA-01 review policies, SHD-01 changes, CTR-01 merges and closures, CFG-06 switches, account cascades [02 §15.2].

### 5.2 Main flow

**A. Change settings.** (1) A `platform_admin` edits S1. (2) The impact preview counts, per scope type, the views that would show or be suppressed ("fewer than K" below K; no names). (3) Loosening goes `config_change: draft → pending_approval` for another `platform_admin` (BR-23); tightening applies at once (BR-24). (4) GAM-05 applies it at the next render.

**B. Run a calendar-year list.** (1) The system creates next year's period in `leaderboard_period.scheduled` (BR-11). (2) It is `active` from 00:00 on 1 January and `finalising` from 23:59 on 31 December, when position reviews open (BR-20). (3) It is `completed` by the system or a `platform_admin` (BR-13) and `archived` after `leaderboard_period.archive_after_days`.

**C. Review a suspicious jump.** (1) A BR-19 trigger holds records and opens an item, or joins the donor's open item. (2) A `platform_moderator` reviews it in S4. (3) They clear it, ask for information or record manipulation (BR-21).

**D. Hide on request.** (1) A request hides every row of the donor at once (BR-17). (2) A `platform_moderator` confirms in S5, within 24 hours of receipt, that no surface shows a row; the donor is told (section 9).

### 5.3 Alternative flows

- **A1 Protective change** by one `platform_admin`, reviewed afterwards (BR-24).
- **A2 One unit.** A mahalla, district, city or centre list is switched off at once, for example at a mahalla committee's request; switching it back on is loosening (BR-23).
- **A3 Exclusion** from a review decision or a TRS-01 finding (BR-22).
- **A4 Cancellation.** A `platform_admin` cancels a period with a CFG-07 `recognition_change` code (`period_misconfigured`, `period_abuse`); from `active` or `finalising` a second `platform_admin` approves.
- **A5 Death reported.** Hidden at once, nothing sent to the account; support records the report (USR-09 from V1).

### 5.4 States and transitions

GMA-03 adds no machine. It drives `leaderboard_period` [02 §12.6] (owner GAM-05), moves `badge_award: pending_review → earned` or `→ cancelled` [02 §12.1] and proposes `donation: verified → reversed` for false evidence [02 §7.2]; exclusions are appealed through `appeal` [02 §13.3]. Settings use `config_change` as CFG-03 proposes it (`draft → pending_approval → active`, or `→ scheduled → active`, later `superseded`; or `rejected`, `withdrawn`, `cancelled`), as GMA-01 and SHD-01 do. Hides, holds and exclusions are dated records whose force derives from dates [00 §5.5 RF-3]; review items are Tasks [02 §1.5].

| `leaderboard_period` state | GMA-03's part | Trigger | Side effects |
|---|---|---|---|
| `scheduled` | Created with the rules in force; editable; cancellable | `system`; `platform_admin` | None to donors (GAM-05 announces) |
| `active` | Counting, tie and place rules frozen; privacy settings keep applying | `system` | Standings follow admitted changes |
| `finalising` | Position reviews open; standings labelled provisional (GAM-05) | `system` at the end date or on re-opening (BR-13) | Task to platform moderators |
| `completed` | Final standings frozen; correction window runs | `system` or `platform_admin` (BR-13) | GAM-05 publishes; PUB-09 and CTR-04 may read |
| `cancelled` | Coded reason (A4) | `platform_admin` | None: the calendar-year list is not an opt-in contest |
| `archived` | Rows anonymised, aggregates kept | `system` | Anonymisation (PRV-04) |

### 5.5 Screens and key UI elements

- **S1 Settings.** Scope types × enabled, minimum participants, periods, filters, audience; global values of section 6 with display switches (photo, real name, blood group); pending change with difference and impact; history; "Propose change", "Protective change".
- **S2 Units.** Search an SHD-01 unit or CTR-01 centre; per period "Shown", "Fewer than K participants" or "Switched off" with reason.
- **S3 Periods.** Per year: state, dates, participants, open items, end of the correction window; "Complete", "Re-open" (inside the window), "Cancel".
- **S4 Review queue.** Items by due time with type, trigger, alias and SLA. The item page shows each record's source, type, collection date, centre, verifier role and flags, the evidence through the DNR-08 or GMA-08 viewer, the trigger and the rank effect ("would enter the first 10 of Samarqand viloyati, 2027"), with "Clear", "Ask for information" and "Manipulation found". Never deferrals, results, screening values or paid records. Empty: "Nothing to review".
- **S5 Hides and exclusions.** Per account: receipt time, channel, requester type, surface checklist and completion; exclusions with code, dates and appeal status.
- **S6 Preview.** Any view, suppressed ones included, marked "Not public", watermarked, no download; each opening audited. **S7 Disclosure monitor:** the daily check, failures first.

Loading keeps the last data shown with its time. Errors: "This item has changed; reload" [02 R-4]; "Not saved"; "You cannot approve your own change".

## 6. Business rules

**Who appears and what counts**

- **BR-1 Participation.** A donor has a row only while, at each render: the leaderboard opt-in (PRV-01; text `consent.optin.public_profile`, PRA-01) is held; the account is `account.active` or `account.locked`; the identity is not `identity_level.under_review`; no hide (BR-17) or exclusion (BR-22) is in force; and the donor has a publicly admitted record (BR-3) in the view's scope and period. Pre-members (LCY-05, V2) never appear; other account states follow [02 §15.2].
- **BR-2 What counts.** Only records the leaderboard column of [02 §7.5] admits, by collection date (C-2), once and unweighted (C-3): never paid donations (`OD-03` default); free replacement donations count (`OD-02` default); nothing from a facility whose CTR-05 entry does not count recognition (`OD-04` default).
- **BR-3 Public admission.** A held record (BR-19) counts at once in the donor's own counters and in no public count: rows, ranks, participant numbers, the public tier (GAM-02 BR-10, confirmed here as GAM-02 Q-1 asks), public profile counts (DPR-08) and team rankings (GRW-02, V1). The donor sees only "Your public counts update after a routine check".
- **BR-4 Silent exclusion.** A record marked `excluded_from_counts` ([02 §7.5] C-4) leaves public counts only after the permanent deferral has been shown to the donor ([02 §8.1]), as GAM-02 BR-9 does for tiers; it is never labelled and never re-opens a period (Health Law 265-I Art. 45).
- **BR-5 Ranking.** Ranks are computed among participants only. Higher count first; equal counts share a rank and the next rank skips (1, 2, 2, 4); within a tie the donor whose record reached the count earlier comes first, then alias in LOC-01 collation. A changed tie rule applies only to periods not yet active.
- **BR-6 Membership.** Country: every participant. Region, city, district and mahalla: the DPR-01 home location in force `leaderboard.location_settle_days` earlier, or the first recorded (DPR-01 BR-14, E-21). A city is a `shahar` district or Toshkent shahri (SHD-01 BR-2); a unit that is both city and district, or city and region, has one list. Mahalla lists need a mahalla on the profile. Centre: records collected at the CTR-01 entry, its sites, mobile sessions and entries `merged_into` it, plus certificate-verified records whose claim names it. Organisation (V1): members who chose to appear (ACC-09). A completed period keeps membership as at its end date.

**Configuration**

- **BR-7 Scope types.** Seeded as below; blood-group views and display stay off until Q-9 is settled.

| Scope type | From | Minimum participants | Periods | Filters | Audience |
|---|---|---|---|---|---|
| Country, region | MVP | Floor | 12 months, calendar year, all time | Type, sex, age band; blood group after Q-9 | Public |
| City, district | MVP | Floor | All three | Type | Public |
| Mahalla | MVP, where SHD-01 holds the district's mahalla list | Mahalla minimum | 12 months, calendar year | Type | Signed-in account holders |
| Centre | MVP, CTR-05 entries that count recognition | Floor | All three | Type | Public |
| Organisation | V1 (ACC-09) | Floor | 12 months, calendar year | Type | Members |

- **BR-8 Thresholds.** A view (unit, period, filter) shows only when its participants reach the scope type's minimum, never set below `leaderboard_period.min_participants_count`. Below it nobody outside platform roles sees rows, ranks or a place: viewers read "Not enough donors take part here yet" with a link to the next wider list; a participant sees only their own count.
- **BR-9 Filters.** Type: SHD-03 donation types. Sex: DPR-01 sex. Age band: from the date of birth on the view date. Blood group: only participants whose DPR-08 group toggle is on and whose group is lab-confirmed ([01 §8.4]); others are left out, never shown as unknown. Rows never display sex or age; because a filtered view reveals membership of its group, these filters exist only at region and country.
- **BR-10 Periods.** Rolling 12 months: collection dates after the same date one year earlier ([01 §1.4] R-DATE-04) up to today. All time: every counted record. Calendar year: that year's `leaderboard_period`; the other two have no period object [02 §12.6].
- **BR-11 Calendar-year period.** One per year, created `leaderboard_period.schedule_lead_days` before 1 January with the rules in force, or at go-live for the current year with 1 January as start; boundaries 00:00 and 23:59 Asia/Tashkent [02 §12.6.3].
- **BR-12 Frozen and living rules.** At `active` the counting, tie and "your place" rules freeze ([02 §12.6.2] invariant 6). Privacy settings (scope types, units, thresholds, filters, audience, display switches, K) never freeze: they apply at the next render in every state, `completed` and `archived` included.
- **BR-13 Completion and correction.** After `leaderboard_period.finalising_days` the system completes a period for which no review item was opened; otherwise a `platform_admin` completes it once none is open. Completion freezes every shown unit's unfiltered and per-type standings; sex, age and group views of completed periods are not kept. Within `leaderboard_period.correction_window_days`, a reversal, an anti-gaming finding or an upheld appeal against a decision that changes a final count re-opens the period (`leaderboard_period: completed → finalising`, `system`), and a `platform_admin` completes it again after recomputation. Records verified after completion count only in rolling and all-time lists. After the window, a row removed by a hide, exclusion or cascade leaves its rank unused and no other row moves.

**Display and publication**

- **BR-14 Row content.** Alias, public tier chip (GAM-02 BR-11) and count by default; real name, photo and blood group only under their DPR-08 toggles and while the matching display switch is on. Never PINFL, phone, birth date, sex, age, centre outside centre lists, paid records, deferrals, identity level, sanctions or holds.
- **BR-15 No index, export or broadcast.** List pages and share links tell search engines not to index them and stay out of sitemaps and PUB-05 ([02 §12.6.2] invariant 7). No role exports rows. Rows never appear in Telegram channel posts, broadcasts, banners, SMS or email; announcements link to the list, and CNT-02's `top_donors` widget shows guests a link, not rows. A view shows at most `leaderboard.top_length_count` rows; lower places only as a participant's own place.
- **BR-16 Minimum cell size and daily check.** Outside a person's own screens, every count shown or published reads "fewer than K" for 0 < c < `disclosure.min_cell_size_count` (K) and 0 for zero; figures derived from a suppressed count are suppressed, and where a total is shown with one suppressed cell a second is suppressed (PUB-09 BR-9, BR-10 apply this in full). Owners may use a higher K, never a lower one; readers include PUB-09, CTR-04, ANA-01..ANA-04, DRV-05, DRV-07, DRV-08, GMA-01 simulation counts (V1), SAF-04 and CFG-07. A daily check re-tests the day's rendered views against BR-1, BR-8, BR-9 and this rule; a failure switches the scope type off protectively (BR-24) and alerts platform administrators.

**Moderation**

- **BR-17 Hide-on-request.** A request to hide a donor, through support (USR-06), a privacy report on a row (SAF-02), a support ticket raised for a donor at a desk or a relative's call, hides all the donor's rows at once (`system`) with the CFG-07 code `hidden_on_request` (proposed by PUB-09) and the requester type. A `platform_moderator` completes it within 24 hours of receipt (fixed rule, [02 §16.10]) across live, completed and archived lists, honour lists (CTR-04, PUB-09), share cards (GRW-08) and cached pages. A hide blocks display and never changes the opt-in [00 §4.7 SG-9]. The donor lifts it with "Show me again" and step-up (ACC-05); once a donor has lifted a hide asked by someone else, only the donor can hide again, and the lifted request counts as unfounded for SAF-02. Self-service opt-out and DPR-08 toggles need no item.
- **BR-18 Review queue.** One queue holds `badge_award.pending_review` items (GMA-01 review policies and BR-19), record holds (BR-19) and position reviews (BR-20), each due within `badge_award.review_sla_working_days` (Q-4); a breach alerts platform administrators and the hold stays. Nobody decides an item about their own account [00 §4.7 SG-2] or about records they verified in GMA-08 (proposed).
- **BR-19 Hold triggers.** Outside records are records verified from a certificate (DNR-08, GMA-08) or claimed from a legacy import in the app (DNR-07). Records are held when: (a) verified with `bulk_claim`; (b) `leaderboard.jump_count` or more outside records of the donor are verified within `leaderboard.jump_window_days`; (c) outside records would bring the donor into the first `leaderboard.review_top_count` places of a country or region view; (d) counted records exceed a `cap.*` limit [01 §3.4] for the donor's sex over the window of [01 §1.4] R-DATE-06, whatever their source; (e) the account carries an open duplicate-evidence case or an open anti-gaming flag raised by a `suspected_forgery` decision (GMA-08 BR-21, DNR-08, GAM-06); a flag stays open until its item is decided. (a) to (c) hold the triggering records, (d) that type's records in the window, (e) every outside record. A report alleging false counts (SAF-02) opens an item without a hold.
- **BR-20 Position reviews.** At `finalising`, each position within the first `leaderboard.review_top_count` of a country or region unfiltered or per-type view that rests on an outside record or an open flag gets an item; `system` clears the rest.
- **BR-21 Decisions.** "Clear" admits the records and moves `badge_award: pending_review → earned`. "Ask for information" asks the donor to bring the original certificate to a named connected centre or upload a clearer copy, or tasks the recording or importing centre's `centre_admin`; after `leaderboard.review_info_wait_days` the item is decided on what is known. "Manipulation found" needs a CFG-07 code and a note of 10 to 500 characters and applies the chosen effects: a proposed `donation: verified → reversed` with `false_evidence` for certificate-verified records, approved by a second `platform_moderator` (GMA-08 BR-22); identity review (USR-02) and a Task to the importing centre for a wrongly claimed import; a Task to the recording centre for a centre-recorded anomaly, held until that centre corrects or confirms it; `badge_award: pending_review → cancelled` with `anti_gaming_finding`; an exclusion (BR-22); a report to TRS-01 (sanctions stay with USR-04). Suspicion alone never removes recognition: without evidence the item is cleared.
- **BR-22 Exclusions.** A `platform_moderator` may exclude a donor from every list and period for a duration from `leaderboard.exclusion_durations`, with `anti_gaming_finding` or `period_abuse` (CFG-07 `recognition_change`); "indefinite" needs a second `platform_moderator`. An exclusion is not a sanction and changes no private counter, tier, badge, regular-donor status or Faxriy progress. The donor is told, with the generic explanation for internal-only codes, and may lodge an appeal against the decision [02 §13.3] within `appeal.window_days`, decided by another `platform_moderator` within `appeal.decision_working_days` (`OD-12` default). An upheld appeal returns the rows at once (BR-13 for completed periods).

**Control of settings**

- **BR-23 Four eyes for loosening.** Switching on a scope type, unit, period, filter, audience or display switch, lowering a threshold or K, lengthening lists and changing the tie rule for future periods are `config_change` items approved with step-up by another `platform_admin` ([00 §4.7 SG-3, SG-4]; ACC-07 BR-21). Lowering K or the floor also needs `compliance_officer` co-approval (proposed, Q-3) and stays within the ranges below.
- **BR-24 Protective tightening.** One `platform_admin` may at once switch any of those off, raise a threshold or K, or shorten lists, with step-up and a reason (ACC-07 BR-22); another `platform_admin` reviews it within `leaderboard.protective_review_working_days`, then daily reminders run and `super_admin` is told.
- **BR-25 Switches and rollout.** CFG-06's GAM-05 switch hides every list and moves no state [02 R-7]. A region where CFG-06 has not enabled GAM-05 has no region, city, district or mahalla lists; its participants still count in country and centre lists.
- **BR-26 Geography and centres.** Unit settings follow SHD-01 BR-16. Participants whose district is flagged `needs_update` after a split appear only in region, country and centre lists until they choose. A centre `merged_into` another joins the survivor's list; a closed centre's lists are withdrawn; completed lists name units as captured, with "(now: …)" (SHD-01 BR-18).
- **BR-27 Audit.** Settings changes and decisions, protective actions, unit switches, hides (received, applied, completed, lifted), holds, item decisions, exclusions, period transitions, previews and check failures are audited with actor, role, time and before and after values ([02 §1.6] R-2; PRV-03).

| Parameter or setting | Default | Who can change |
|---|---|---|
| `disclosure.min_cell_size_count` (K; proposed by PUB-09, owned here) | 10; range 5 to 50 | `platform_admin`: raise alone (BR-24); lower by `config_change` with `compliance_officer` (BR-23) |
| `leaderboard_period.min_participants_count` (floor; proposed by PUB-09, owned here) | 10; range 5 to 50 | Same |
| Mahalla minimum participants | 15 | `platform_admin`: raise alone; lower by `config_change` |
| Other scope types' minimum participants | The floor | Same |
| `leaderboard.top_length_count` | 100 | `platform_admin`: shorten alone; lengthen by `config_change` |
| `leaderboard.location_settle_days` | 30 | `platform_admin` by `config_change` |
| `leaderboard.jump_count`; `leaderboard.jump_window_days` | 3; 30 | Same |
| `leaderboard.review_top_count` | 10 | Same |
| `leaderboard.review_info_wait_days` | 14 | Same |
| `leaderboard.protective_review_working_days` | 2 | Same |
| `leaderboard.exclusion_durations` | 90 days; 365 days; indefinite | Same |
| `leaderboard_period.schedule_lead_days` | 31 | Same |
| Age bands | 18-24, 25-34, 35-44, 45-54, 55 and over | Same |
| `leaderboard_period.finalising_days`, `leaderboard_period.correction_window_days`, `leaderboard_period.archive_after_days`, `badge_award.review_sla_working_days` | As [02 §16.10] (confirmed here, OI-14) | `platform_admin` by `config_change`; defaults owned by 02-lifecycles |
| `appeal.window_days`, `appeal.decision_working_days`; `cap.*` | As [02 §13.3.3] (`OD-12`); rule profile [01 §3.4] | Read only here |

The `leaderboard.*` settings and `leaderboard_period.schedule_lead_days` are proposed for [02 §16.10] (Q-1). Working days run Monday to Friday outside the CFG-03 holiday calendar.

## 7. Data

| Field | Type | Required | Validation / allowed values | Notes |
|---|---|---|---|---|
| Scope-type setting: type, enabled, minimum participants, periods, filters, audience | Enumerations; integer | Yes | BR-7, BR-8; not below the floor | Versioned by `config_change`; no personal data |
| Global settings and display switches | Integers; enumerations; flags | Yes | Ranges of section 6 | As above |
| Unit switch: SHD-01 unit or CTR-01 entry, periods, reason, actor, time, reviewer | Codes; text of 20 to 500 characters | Yes | BR-23, BR-24, BR-26 | Staff personal data |
| Period: year, start, end, frozen rules, state, completing and re-opening actors | Dates; references | Yes | BR-11, BR-13 | [02 §12.6] |
| Final standing: period, unit, view, rank, account reference, count | References; integers | Yes | BR-5, BR-13 | Personal data (recognition); anonymised at archive |
| Hide: account, receipt time, channel, requester type (donor, other person, relative reporting a death), requester contact, applied, completed and lifted times, surface checklist | Reference; times; enumerations; text | Yes; contact when not the donor | BR-17 | Requester contact deleted at completion |
| Hold: account, records, trigger (a) to (e), placed and released times, item | References; enumeration | Yes | BR-19 | Internal |
| Review item: type, account, trigger, due time, label (open, waiting for information, decided), outcome, CFG-07 code, note, reviewer, evidence references | Enumerations; text of 10 to 500 characters | Yes | BR-18 to BR-21 | Evidence stays in DNR-08 or GMA-08; links only |
| Exclusion: account, code, from, until or indefinite, second platform moderator, appeal reference, lift time and reason | Reference; dates | Yes | BR-22 | Kept as fraud-prevention data, as [02 §15.2] keeps sanctions |

Reference data read: SHD-01 units and changes; CTR-01 entries with `merged_into`; CTR-05 entries; SHD-03 types; CFG-07 `recognition_change` and `record_change` codes; LOC-01 collation; the CFG-03 holiday calendar. Seeded at MVP: BR-7 and the section 6 table; no period exists before go-live.

## 8. Edge cases and error handling

| # | Scenario | Expected behaviour / business handling |
|---|---|---|
| E-1 | Two decisions or approvals at once | First commit wins; the other sees "This item has changed; reload" [02 R-4] |
| E-2 | A hide arrives at 23:58 on 31 December | Applies in every state; the final standings never show the row (BR-13, BR-17) |
| E-3 | A hide drops a view below its threshold | Suppressed for everyone at the next render (BR-8) |
| E-4 | Someone hides a donor who wants to be shown | The donor is told and lifts it; that person cannot hide the donor again (BR-17) |
| E-5 | A relative reports a death before USR-09 exists | Hidden at once; nothing sent to the account (A5) |
| E-6 | Opt-out and back in around completion | Out before completion: not in the final standings; out after it: the frozen row returns at its rank |
| E-7 | Location changed to top a small mahalla list | Settle delay (BR-6); DPR-01 limits; repeated moves go to SAF-03 |
| E-8 | District split, mahalla merged, centre merged or closed | BR-26; the old unit's list ends at 00:00 of the change |
| E-9 | 25 historical donations verified in one bulk claim | Own counters at once; public counts and tier after review (BR-3, BR-19) |
| E-10 | One certificate on two accounts | Outside records of both held until GMA-08 decides and the item closes (BR-19 e) |
| E-11 | Centre-recorded records above an annual cap | Held; Task to the recording centre; the platform never reverses them (BR-21) |
| E-12 | SLA breached; the reviewer verified the evidence or is the donor | Alert with the hold kept; decision refused (BR-18) |
| E-13 | Exclusion appeal upheld after the correction window | Rows return to live lists; final standings stay; the donor is told |
| E-14 | Deferred donor; a permanent deferral excludes a counted donation | Deferred donors stay listed with no sign of it; the excluded donation leaves silently and late (BR-4, BR-14) |
| E-15 | Suspension ends after a period completed | Rows return; the period is not re-opened ([02 §12.6.2] invariant 5) |
| E-16 | Duplicate accounts merged | Survivor recomputed; holds and items move to it; duplicate rows removed [02 §15.2] |
| E-17 | Identity under review | Rows withheld until the review ends (BR-1) |
| E-18 | Ties at the list-length cut-off | The tie order decides who shows; tied donors below see their shared place (BR-5, BR-15) |
| E-19 | Recomputation or the daily check fails | Lists keep the last checked standings with "Updated DD.MM.YYYY HH:MM"; a failed view is withheld, never shown unchecked (BR-16) |
| E-20 | Only paid, private-plasma-centre or autologous donations | No row and no label (BR-2) |
| E-21 | Collected at 23:30 on 31 December, verified on 20 January | Counts in that year while `finalising`; after completion only in rolling and all-time lists (BR-13) |
| E-22 | Offensive or impersonating alias on a row | A privacy report hides the row at once (BR-17); the alias goes to SAF-05 and TRS-01 |
| E-23 | Scraping or mass viewing | Top rows only, mahalla lists signed-in only, SAF-03 rate limits (BR-7, BR-15) |
| E-24 | Region not yet enabled; GAM-05 switched off | BR-25 |

## 9. Notifications and integrations

| Message | Trigger | Recipient | Class | T or B | Channels | Notes |
|---|---|---|---|---|---|---|
| Rows hidden | Hide applied, except for a reported death | Donor | `personal` | T | Bot; web notice (inbox from V1, NTF-04); SMS fallback in GSM-7 Latin | Who asked (you or another person); "Show me again" link |
| Information needed | "Ask for information" | Donor | `personal` | T | Bot; web notice; SMS fallback with a link | Neutral: help confirm a donation record; no accusation |
| Excluded from leaderboards | Exclusion set | Donor | `personal` | T | Bot; web notice; SMS fallback | Explanation, end date, appeal route |
| Exclusion ended | Expiry or upheld appeal | Donor | `personal` | T | Bot; web notice | — |
| Staff Tasks | Approval, protective review, SLA breach, period ready, re-opening, request to a centre, check failure | `platform_admin`, `platform_moderator`, `centre_admin` | `personal` | T | Admin Portal or Blood Center Portal Tasks; Telegram through NTF-01 when linked | No donor names in Telegram |

GMA-03 sends nothing budgeted. Holds and clearances are silent (BR-3); reversal notices belong to SHD-05, badge notices to GAM-03, period and standings messages to GAM-05. Templates come from NTF-03 with the official-handle footer; cascades override every message ([00 §5.1] MS-1 to MS-8).

**Calls:** SHD-05, SHD-01, SHD-03, DPR-01, DPR-08, PRV-01, GAM-02, GMA-01, DNR-07, DNR-08, GMA-08, CTR-01, CTR-05, CFG-06, CFG-07, USR-02, USR-04, USR-06, SAF-02, SAF-03, SAF-05, TRS-01, ACC-05, NTF-01, NTF-03, PRV-03, LOC-01, LOC-02. **Called by:** GAM-05, GAM-02, GAM-03, DPR-08, CNT-02, RPT-03, GMA-01, GMA-08, SAF-04, PUB-09; from V1 CTR-04, GRW-02, GRW-08, GMA-06, GMA-07, ANA-01..ANA-03, DRV-05, DRV-07, DRV-08; from V2 GRW-03, ANA-04.

## 10. Permissions and privacy

- **Rights.** [00 §4.6] M52 and M53 as section 3; M09 for viewers; M40 and M59 from V1; [00 §4.7] SG-2, SG-3, SG-4, SG-7, SG-9, SG-11, SG-13.
- **Legal basis and operator** ([00 §5.4] LC-8). Rows (alias or name, photo, tier, count, scope) are ordinary personal data about recognition, as PUB-09 and GAM-06 read them, published only on the opt-in (ZRU-547 Art. 21; PRV-01) and the DPR-08 toggles. A blood group is health data (ZRU-547 Art. 25): it appears, or places a donor in a group view, only on the donor's DPR-08 toggle, whose form legal confirms under `OD-09` (Q-9). Review items process donation records and evidence links for the integrity of the recognition the donor consented to (PRV-01). A hide requester's details are ordinary data processed to carry out the request (ZRU-547 Art. 18; research reading, unverified, owner legal). Operator: the platform (`OD-14` default).
- **Confidentiality.** Under Health Law 265-I Art. 45 no list, row change, label or message implies a deferral, result or exclusion (BR-4, BR-14); reviewers see no medical data (PRV-02).
- **Retention.** Final standings anonymised at `leaderboard_period.archive_after_days`; holds and review items when the last period they touched is archived (proposed, PRV-04); exclusions for the account's life; hides while the account exists; requester contacts at completion; rows go with a deleted account [02 §15.2].
- **Audit.** BR-27; previews and S4 openings are reads of personal data [00 §4.7 SG-13].

## 11. Localization and regional notes

- Working titles, unverified until LOC-03 review: "Top donors" / "Donorlar reytingi" / "Рейтинг доноров". No title uses "faol" or "активный", since Ministry of Health Regulation 2556 (registered 15.01.2014, amended 2016 and 2022) Art. 1 makes "active donor" mean paid [00 §2.17], nor "faxriy", "doimiy" or "почётный" [01 §12.3]; the glossary's working term "reyting (eng faol donorlar)" needs replacing (Q-8).
- Unit names come from SHD-01 in the viewer's language and script; real names in the viewer's script through LOC-02; aliases as written. Admin screens follow the staff language (LOC-01).
- "Fewer than K" and the threshold notice are whole templates per language (LOC-03); Russian counts take plural forms (донация, донации, донаций), Uzbek the singular after numerals.
- Dates DD.MM.YYYY, period boundaries in Asia/Tashkent, thousands separated by spaces [03 §9]; Karakalpak (LOC-04, V1) falls back as LOC-01 sets.
- Mahalla lists are signed-in only and sex views exist only at region and country, because mahallas are close communities and some women prefer not to be singled out locally ([03 §13]; [03 U15]).

## 12. Analytics and success metrics

**Events:** `lb_settings_changed` (loosening or tightening), `lb_unit_switched`, `lb_view_suppressed` (scope type, period, filter; daily totals), `lb_hide_received` (channel, requester type), `lb_hide_completed` (minutes), `lb_hide_lifted`, `ag_item_opened` (type, trigger), `ag_item_decided` (outcome, working days, information asked), `lb_exclusion_set` (code, duration), `lb_exclusion_appeal_decided`, `lb_period_transition`, `disclosure_check` (result). No alias, name or individual count reaches analytics.

**KPIs:** G1 to G5; share of holds cleared (above 90% means the triggers are too wide); exclusion appeals upheld (under 20%); views above threshold by scope type and region; opt-in rate (with GAM-05); reports of identification through a list (zero).

## 13. Acceptance criteria

1. **AC-1 (BR-1, BR-8; E-3)** Given a district view with 10 participants and a floor of 10, when one withdraws the opt-in, then guests see "Not enough donors take part here yet" and a participant sees only their own count.
2. **AC-2 (BR-1; E-17)** Given participants in `identity_level.under_review` or `account.suspended`, and a pre-member, then none has a row; the suspended one returns when the sanction ends.
3. **AC-3 (BR-2; E-20)** Given one free whole-blood donation, two paid plasma donations, one autologous donation and one free donation at a private plasma centre, then the row counts 1 with no paid label; a donor with only paid donations has no row.
4. **AC-4 (BR-3, BR-19; E-9)** Given 25 records verified with `bulk_claim`, then own counters rise at once while rows, rank and public tier stay and "Your public counts update after a routine check" shows; after "Clear" the public counts rise.
5. **AC-5 (BR-4; E-14)** Given a counted donation marked `excluded_from_counts`, then no public count changes until the permanent deferral is shown to the donor; then it drops without a label and no period re-opens.
6. **AC-6 (BR-5)** Given counts 9, 7, 7 and 5, the second 7 reached earlier, then ranks read 1, 2, 2, 4 with the earlier one first; a non-participant with 12 changes no rank.
7. **AC-7 (BR-6; E-7)** Given a move from district A to B, then the donor stays in A's lists until `leaderboard.location_settle_days` have passed; Toshkent shahri has one list as city and region.
8. **AC-8 (BR-6, BR-26; E-8)** Given records at a site of centre C, at centre D `merged_into` C and on a certificate naming C, then all count in C's list; when C closes, its lists are withdrawn.
9. **AC-9 (BR-7, BR-9)** Given a district view, then only type filters exist; once Q-9 is settled, a region's "O Rh−" view holds only participants with the group toggle on and a lab-confirmed group, and no row shows sex or age.
10. **AC-10 (BR-10, BR-11; E-21)** Given go-live on 15.03.2027, then the 2027 period is `active` from 01.01.2027; a donation collected at 23:30 on 31.12.2027 and verified on 10.01.2028 counts in 2027; verified after completion, only in rolling and all-time lists.
11. **AC-11 (BR-12)** Given an active period, when the tie rule changes, then only periods not yet active use it; when the mahalla minimum is raised, completed mahalla lists below it disappear at the next render.
12. **AC-12 (BR-13, BR-20)** Given final top positions resting only on centre-recorded records, then the system completes the period after `leaderboard_period.finalising_days`; with an open position review, it stays `finalising` until the item is decided and a `platform_admin` completes it.
13. **AC-13 (BR-13; E-13)** Given a completed period, when a listed record is reversed inside `leaderboard_period.correction_window_days`, then it re-opens and is completed again after recomputation; after the window an exclusion removes the row, leaves its rank unused and moves no other row.
14. **AC-14 (BR-14, BR-15)** Given any list page, then it carries the no-index instruction, is absent from sitemaps and PUB-05, offers no export and shows at most `leaderboard.top_length_count` rows, none with PINFL, phone, sex, age or a hold; CNT-02's widget shows guests a link.
15. **AC-15 (BR-16)** Given K = 10, then counts 3 and 0 read "fewer than 10" and 0; with one suppressed region in a totalled column, a second reads "hidden"; a reader set to K = 5 is refused.
16. **AC-16 (BR-16; E-19)** Given a daily check that finds a mahalla view shown with 9 participants, then mahalla lists are switched off protectively and administrators alerted; given a failed recomputation, lists keep the last checked standings with their time.
17. **AC-17 (BR-17; E-2, E-6)** Given a hide logged by support at 10:00, then the donor's rows leave every list at once and the item is completed by 10:00 the next day at the latest, final and honour lists included; the opt-in is unchanged; "Show me again" with step-up restores them.
18. **AC-18 (BR-17; E-4, E-5, E-22)** Given a hide asked by another person, then the donor is told and can lift it, and that person's repeat request is refused; given a reported death, then nothing is sent to the account.
19. **AC-19 (BR-18; E-12)** Given an item about records platform moderator M verified in GMA-08, then M cannot decide it; past `badge_award.review_sla_working_days` administrators are alerted and the hold stays.
20. **AC-20 (BR-19; E-10, E-11)** Given three certificate-verified records within 30 days, a certificate on two accounts, or more whole-blood records in the R-DATE-06 window than the donor's `cap.*` limit, then the matching records are held; centre-recorded records only in the last case, with a Task to the recording centre.
21. **AC-21 (BR-21)** Given "Manipulation found" on certificate-verified records, then code and note are required, the reversal waits for a second platform moderator and the linked `badge_award.pending_review` becomes `cancelled`; an unanswered information request returns after `leaderboard.review_info_wait_days` for a decision.
22. **AC-22 (BR-22)** Given an exclusion with `anti_gaming_finding`, then the rows leave every list, private counters, tier and badges stay, and the donor gets the generic explanation and appeal route; "indefinite" without a second platform moderator is refused; an upheld appeal restores the rows at once.
23. **AC-23 (BR-23, BR-24, BR-27)** Given admin A's proposal to switch on mahalla lists, then A cannot approve it and B approves with step-up; A switching district lists off alone with a reason applies at once and gives B a review Task; lowering K without `compliance_officer` is refused; each step is audited with before and after values.
24. **AC-24 (BR-25, BR-26; E-8, E-24)** Given CFG-06's switch off, then no list renders and periods keep their states; given district D split into D1 and D2, then D's settings move as SHD-01 BR-16 sets and flagged participants appear only in region, country and centre lists.

## 14. Open questions

| Row [00 §5.5 RF-5] | Behaviour that depends on it | Default assumed | Owner | How the PRD stays changeable |
|---|---|---|---|---|
| `OD-03` | Paid donations on lists (BR-2) | In the ledger, excluded from leaderboards and Faxriy counts, shown with a 'paid' chip | Ministry / RBTC / product | The `paid` flag stays on every record ([02 §7.5] C-7) |
| `OD-02` | Replacement donations on lists (BR-2) | They are free donations and count; flagged for review | Ministry / RBTC | The `replacement` flag (C-7) |
| `OD-04` | Lists of private plasma centres (BR-7) | Profile only; no request moderation, public need indicator, appeals or donor recruitment unless licensed for it | Ministry / RBTC | CTR-05 entry |
| `OD-09` | Blood-group views and display (BR-7, BR-9, BR-14) | Tiered consent: ordinary data before the first visit, written or e-signed health-data consent at the desk or via OneID | Legal / State Personalization Center | Filter and display switch (BR-23) |
| `OD-12` | Exclusion appeal terms (BR-22) | Configurable SLAs seeded with NHSBT-style values | Legal | `appeal.*` [02 §13.3.3] |
| `OD-14` | Operator of lists and review data | Platform operates accounts, requests, pledges, recognition; centres operate medical records, deferrals, results; Telegram, SMS gateways, maps and OneID/MyID are processors | Legal | Section 10 |
| CNF-53, CNF-54 (OI-20) | Silent exclusion (BR-4) | Rule C-4 as proposed | RBTC and Ministry of Health | [02 §7.5] |
| OI-14 | Leaderboard timers | [02 §16.10], confirmed here | GAM-02 to GAM-07, GMA-01 to GMA-04, RPT-03 | Parameters |

Questions for the product owner:

1. **Q-1 Parameter homes.** Register `disclosure.min_cell_size_count` and `leaderboard_period.min_participants_count` (PUB-09 OQ-3), the `leaderboard.*` settings and `leaderboard_period.schedule_lead_days` in [02 §16.10], owned by GMA-03? Recommended: yes. Owner: owner of 02-lifecycles.
2. **Q-2 Mahalla lists.** Minimum 15, signed-in audience, no all-time view? Recommended: yes, reviewed after six months of data. Owner: product owner with `compliance_officer`.
3. **Q-3 Co-approval.** Should `compliance_officer` co-approve lowering K or the floor (a note to [00 §4.6 M52] and SG-3)? Recommended: yes. Owner: ACC-07.
4. **Q-4 One SLA.** Use `badge_award.review_sla_working_days` for every anti-gaming item rather than a new parameter? Recommended: yes. Owner: owner of 02-lifecycles.
5. **Q-5 Reason codes.** Add to CFG-07 `recognition_change` the hide code `hidden_on_request` (PUB-09) and the lift reasons `lifted_by_donor`, `exclusion_expired` and `appeal_upheld`? Recommended: yes. Owner: CFG-07.
6. **Q-6 Location basis.** Current home after a settle delay rather than the home on each collection date? Recommended: current home (BR-6). Owner: product owner.
7. **Q-7 Default ranking.** All donation types unweighted with per-type views, although plasma donors may give up to `cap.plasma_procedures_per_year_count` [01 §3.4] procedures a year? Recommended: yes, reviewed with GAM-02 Q-4 after 12 months. Owner: product with RBTC.
8. **Q-8 Titles.** Replace "reyting (eng faol donorlar)" in [00 §2.9], since "faol" means paid? Recommended: "Donorlar reytingi". Owner: owner of 00-glossary-and-roles with LOC-03.
9. **Q-9 Group consent.** Does the DPR-08 group toggle meet ZRU-547 Art. 21 for publishing a blood group? Recommended: keep group views and the group display switch off until legal confirms under `OD-09`, then switch them on by `config_change`. Owner: legal.
