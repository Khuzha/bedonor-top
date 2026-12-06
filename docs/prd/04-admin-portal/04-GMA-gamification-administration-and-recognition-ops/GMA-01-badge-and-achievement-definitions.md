# GMA-01 — Badge and achievement definitions

| Field | Value |
|---|---|
| Feature ID | GMA-01 |
| Portal | Admin Portal |
| Area | Gamification Administration and Recognition Ops |
| Priority | MVP |
| Status | Draft |
| Depends on | LOC-03, SHD-05 |
| Related | GAM-03, GMA-06 (V1), which build on it; GAM-02, GAM-06, GMA-02, GMA-03, SHD-03, RUL-01, RUL-02, DEF-01, DPR-01, DPR-08, CTR-01, CTR-05, CFG-06, CFG-07, LOC-01, LOC-02, PRV-03; V1: GAM-09, DRV-08, GRW-01, GRW-05, GRW-08, DEF-04, DEF-08, OUT-03, OUT-04, LOC-04 |

## 1. Summary

GMA-01 is the Admin Portal catalogue of badges [00 §2.9 Badge] and the rulebook that gives each badge criterion one meaning. A platform administrator [00 P9] defines a badge series (family, one criterion type from a closed list, levels or a yearly edition, conditions, progress type, claim deadline, display rules, images and four-language names) and publishes it through a dated change that a second administrator approves; series can be paused, extended and archived, never redefined under donors who hold them. GAM-03 runs `badge_award` [02 §12.1] on these definitions on every channel; from V1 the editor adds simulation [00 §2.15 Simulation]. Without GMA-01 every badge needs a software release, and badges drift into rewarding paid or too-frequent donation, imitating the state Faxriy badge or exposing a blood group. DonorSearch runs 93 definitions with progress types, claiming, four pinned badges and archiving (research: donorsearch §2.11); the American Red Cross uses badge families and segment programmes such as "Universal Hero" (research: american-red-cross §2.11, §2.13); NHS Give Blood awards badges at credit milestones (research: gamification §2.3).

## 2. Goals and non-goals

**Goals**
- G1 The MVP seed (section 7.3) is live at launch, every name `approved` in four languages.
- G2 A weekly sample finds no award contradicting its definition and inputs, no live reserved term, no self-approved change and no group-revealing badge public against the donor's toggle.
- G3 Median submission-to-decision time of 2 working days or less; a protective pause effective within 1 minute.
- G4 With GAM-03, at least 20% of earned awards claimed within 30 days (DonorSearch: 18-20%; research: gamification §2.3).

**Non-goals:** donor surfaces, the evaluator, claiming, pins, the feed and donor messages (GAM-03); visibility toggles (DPR-08); share cards (GRW-08, V1); tiers and award ladders (GAM-02, GMA-02, GAM-04); leaderboards and anti-gaming review (GAM-05, GMA-03); evidence review (DNR-08, GMA-08); campaign windows and bonus rules (GMA-06, V1) and seasonal content (GAM-09, V1); the legal statuses (GAM-06, GAM-07) and the degree certificates of Presidential Resolution PP-348 (09.08.2022) App. 1 item 11.3 (CNF-55); anything of value ([02 §12.1.2] invariant 7; GRW-06).

## 3. Users and roles

| Role | In GMA-01 | Rights |
|---|---|---|
| `platform_admin` [00 P9] | Drafts and submits; approves others' changes; pauses, archives, loads the seed | [00 §4.6 M52] full |
| `platform_moderator` [00 P10] | Reads definitions while working `badge_award.pending_review` items (GMA-03) | M52 read; M53 |
| `super_admin` | Reads definitions and history; never approves | M52 read |
| `donor`, `guest`, staff [00 P1, P2] | Published names, "how to earn" lines and images through GAM-03 and DPR-08 | M09 |
| `system` | Validates, activates versions, opens editions, starts evaluation runs | — |

Other roles have no rights here; `platform_analyst` (V1) sees only suppressed aggregates (ANA-02; [00 §4.7 SG-11]).

## 4. User stories

1. As a platform administrator [00 P9], I want to publish a badge once in four languages, so that every channel shows the same badge.
2. As a platform administrator, I want "faxriy", "doimiy" or "faol donor" refused in any script, so that no badge sounds like a legal status or a paid donation.
3. As a platform administrator, I want to stop a misbehaving badge at once, without a second approver.
4. As a donor on the way to the Faxriy title [00 P2], I want no rule change ever to take away a badge I hold.
5. As a donor deferred during pregnancy, I want my streak to wait instead of breaking.
6. As a first-time donor [00 P1] who keeps my blood group private, I want group badges never shown publicly.
7. As a platform administrator (V1), I want to see how many donors a draft would reach before I submit it.

## 5. How it works

### 5.1 Entry points
Admin Portal › Recognition › Badges (catalogue, series editor, change review); Admin Portal Tasks, with a Telegram notice through NTF-01 when the administrator's chat is linked; "Open definition" on a GMA-03 `badge_award.pending_review` item (read-only).

### 5.2 Main flow
1. "New badge": the administrator picks a family and a criterion type and fills that type's parameters, levels or edition, conditions, claim, review and display settings, texts (uz-Cyrl derived by LOC-02, then reviewed) and images (BR-3 to BR-21).
2. The editor restates the rule in plain words ("Earned at 15 counted donations of any type; paid, autologous and unverified donations do not count"); from V1 a simulation is attached (BR-25).
3. Validation passes and the maker submits with an effective time: `config_change: draft → pending_approval` (BR-22, BR-24).
4. Another administrator reviews the difference, the plain-words rule, card and bot-message previews in every language and script and the checklist, then approves with step-up or rejects with a code (BR-23).
5. At the effective time the version activates, the evaluation run starts and maker and checker get the activation report (BR-26); GAM-03 shows the series.

### 5.3 Alternative flows
- **A1** Text, image or display change (kind `text_only`): effective on approval; no award moves.
- **A2** After the first earning: add a level, set an unopened edition's threshold, or archive and replace (BR-16, BR-27).
- **A3** Protective pause by one administrator (BR-28); **A4** yearly editions open at 00:00 on 1 January (BR-8); **A5** launch seed (BR-29).
- **A6** Activation blocked: revalidation fails at the effective time; the change stays `scheduled` with the flag `activation_blocked`, the previous version stays live and administrators are alerted daily until a corrective change activates or the change is cancelled.

### 5.4 States and transitions

`02-lifecycles` has no configuration machine; GMA-01 uses the `config_change` machine that CFG-03 proposes (reused by CFG-05, CFG-07, SHD-01 and LOC-01), adding the flag `activation_blocked` and the kind `text_only` (Q-1). "Paused" is the series attribute `awarding_paused`, not a state.

| State | Meaning | Allowed transitions | Who or what triggers | Side effects |
|---|---|---|---|---|
| `config_change.draft` | Being edited; holds the series lock | → `pending_approval` when valid; discarded by the maker or after `badge_catalogue.draft_expiry_days` | Maker (`platform_admin`), `system` | Lock released on discard |
| `config_change.pending_approval` | Read-only, awaiting a checker | → `active` (on approval) or `scheduled`; → `rejected`; → `withdrawn` | Checker; maker | Task; reminder every `badge_catalogue.approval_reminder_working_days` [personal, T] |
| `config_change.scheduled` | Approved, waiting for 00:00 of its date | → `active`; → `cancelled` | `system`; two `platform_admin` accounts | Daily alert while `activation_blocked` [personal, T] |
| `config_change.active` | The version in force, one per series | → `superseded` | `system` | Evaluation run (BR-26) |
| `config_change.superseded`, `.rejected`, `.withdrawn`, `.cancelled` | Kept to explain awards, or ended without effect | None; "Copy to new draft" | `system`; checker; maker | Maker told of decisions [personal, T] |

GMA-01 never sets a `badge_award` state; GAM-03's evaluator applies [02 §12.1] unchanged. A version publishing a series or level brings accounts that meet it to `earned`, or to `pending_review` under the review policy or a GMA-03 hook, with cause `configuration`; archiving moves `in_progress → cancelled` while `earned` and `claimed` stay ([02 §12.1.2] invariant 6); a window's end moves `in_progress → lapsed` at 23:59; while `awarding_paused` is set nothing enters `earned` or `pending_review`; input changes re-evaluate under the version in force and revoke only as BR-15 allows.

### 5.5 Screens and key UI elements
- **S1 Catalogue:** series by family with status (Draft, Scheduled, Live, Live and paused, Archived), version, release, holders, 30-day earnings (national counts) and open change; filters; search in either script (LOC-02). Empty: "No badges yet. Load the launch catalogue or create a badge."
- **S2 Series editor:** tabs Criteria (with the plain-words rule), Levels, Texts, Images, Display and claim, Simulation (V1), Versions; unsaved edits warn; a lost connection shows "Not saved".
- **S3 Change review:** difference, rule, previews, checklist, simulation (V1); "Approve" (step-up) and "Reject" (code, comment), absent for maker and co-editors. **S4 Pause dialog:** reason and step-up; a "Resume" banner while paused.
- Read-only S1 and S2 for `platform_moderator` and `super_admin`. Errors: inline validation naming field and locale; "Locked by NAME since TIME"; "This change was decided by someone else" ([02 §1.6] R-4); "Validation unavailable, try again".

## 6. Business rules

**Catalogue**
- **BR-1 National catalogue.** One national catalogue under [00 §4.6 M52]; centres and regions define no badges; CFG-06 rollout gates GAM-03 surfaces, never evaluation.
- **BR-2 Families.** One family of [00 §2.9 Badge] per series. MVP: donor path, first donation, active donor of the year, streaks, anniversaries, loyalty to one centre, request responder, segment, behaviour. V1: seasonal (GAM-09), plasma-retest returner (DEF-04), team (GRW-05), volunteer (DRV-08), referral (GRW-01).
- **BR-3 Keys, levels, editions.** Keys are snake_case, at most 40 characters, never reused. A series has 1 to 20 levels with strictly increasing whole-number thresholds, or a yearly edition; each level and edition is one award, held once ([02 §12.1.2] invariant 4).
- **BR-4 Holders.** Accounts with a donor profile; V1 volunteer and referral series also admit adult accounts without one (DRV-08 BR-28; Q-7). Path-counter series need identity level 1 ([02 §7.5] C-5; GAM-06 BR-15). Dependants (DPR-09, V1) earn on their own ledger ([02 §7.5] C-11).

**Criteria**
- **BR-5 Closed list of criterion types.** One type per series, set by parameters only: no formulas, named accounts or manual awards.

| Type | Counts | Parameters | Progress | From |
|---|---|---|---|---|
| `count` | Counted donations (BR-6) | Scope: all, recognition family (SHD-03 BR-17) or type codes; weights; window | Pieces | MVP |
| `path_counter` | A GAM-06 counter (whole blood or component) | Path levels of [01 §12.3] | Pieces | MVP |
| `streak` | Consecutive eligibility windows with a donation (BR-9) | Types; window days; grace; maximum grace | Pieces | MVP |
| `anniversary` | Years since the first counted donation (BR-10) | — | Percent | MVP |
| `centre_loyalty` | Qualifying years at one centre (BR-11) | Donations per year | Pieces | MVP |
| `request_response` | Visits in `pledge.credited` [02 §4.1] | — | Pieces | MVP |
| `behaviour` | Behaviour events (BR-12) | Kind; cap per rolling 365 days | Pieces | MVP; two kinds V1 |
| `volunteer` | DRV-08 shifts or approved hours | Measure; window | Pieces | V1 |
| `referral` | Invitees with a second counted donation (GRW-01) | — | Pieces | V1 |
| `team_event` | Joint donations, all verified ([02 §11.2.2] invariant 9) | Minimum participants | None | V1 |

  Conditions on any type: a segment (BR-13), a minimum identity level, a minimum of own counted donations, and "count from" all history (default) or the effective date.

- **BR-6 What counts.** Only records that [02 §7.5] and [01 §12.4] admit for donation-count badges, by collection date ([02 §7.5] C-2). Paid (`OD-03` default as [01 §12.4] applies it), autologous, `excluded_from_counts` and CTR-05-excluded facility records (`OD-04` default) never count; free replacement donations count (`OD-02` default); under-collected records feed only the attempted-donation behaviour. Earnings relying on a `bulk_claim` record or a C-6 jump enter `badge_award.pending_review` (GMA-03).
- **BR-7 Weights.** A `count` series may weight SHD-03 types 1 to 3 (default 1); a multicomponent procedure is one record with the MCA weight ([02 §7.5] C-3; OI-19). Weights never reach GAM-02, GAM-06 or GAM-07.
- **BR-8 Windows.** At MVP: none, or a calendar-year edition by collection date (Asia/Tashkent) opened at 00:00 on 1 January, whose award window adds `badge_catalogue.late_verification_allowance_days` (per series 0 to 60; Q-2). Its threshold must be reachable in one year under the stricter `interval.*` [01 §3.3] and `cap.*` [01 §3.4] values. Date ranges (GAM-09) and campaign windows (GMA-06) are V1.
- **BR-9 Streaks measured against eligibility.** Over the holder's counted donations of the series' types by collection date: after streak donation D, a window opens on the earliest date the intervals from D and the annual caps allow (R-INT-01 [01 §3.1] without deferral and clearance terms; rule-profile version of D's date; sex per R-INT-08) and lasts the window days, to 23:59. The first donation inside extends the streak and becomes D; one before the opening is skipped; one after the end restarts the streak at 1. With grace on, each day after the opening covered by a centre deferral of a series type (`deferral.active`, `ended` or `reinstated` [02 §8.3], never `cancelled`) or by a self-declared deferral from its creation (never backdated) moves the end one day, up to the maximum grace. Levels use the best streak. The evaluator reads only deferral existence, dates and covered types; no window or grace date reaches a donor surface.
- **BR-10 Anniversaries.** Level Y is met at 00:00 on the same date Y years after the first counted donation (R-DATE-04 [01 §1.4]: 29 February maps to 1 March), with the own-count condition.
- **BR-11 Loyalty to one centre.** A centre is a CTR-01 entry plus entries `merged_into` it (CTR-01 BR-14), with its sites and sessions. A year qualifies on its Nth counted donation there; level Y needs Y qualifying years, consecutive or not. The earning centre shows only to the holder; closures remove nothing.
- **BR-12 Behaviour events** ([02 §7.5] C-9). Kept appointment: `appointment.completed`. Attempted donation: `attendance.deferred_at_screening`, `attendance.aborted` or `attendance.under_collected`, never `attendance.left_without_donating`. Answered call-up (V1): a response attributed to a `shortage_appeal` or `recall` broadcast [02 §14.3] that reached check-in. Plasma retest (V1): R-QUA-04 [01 §9.3]. Events and credited visits tied to a paid donation or a CTR-05-excluded facility do not count (Q-5).
- **BR-13 Segments.** ABO and RhD conditions need the lab-confirmed level, weak D counting as RhD-positive (M-07 [01 §10.6]); Kell and antigens need the phenotype-established level (V1; CNF-45). Such series "reveal blood group": public only with the donor's blood-group toggle on ([02 §12.1.2] invariant 3; DPR-08), messaged only in the `health` class ([00 §5.1] MS-1) and revoked silently when the level drops (R-GRP-01 [01 §8.4]; DPR-01 BR-19, BR-20). Plasma and platelet segments are `count` series by type and reveal no group.
- **BR-14 Forbidden criteria.** No criterion reads regular-donor status, Faxriy state, tier, rank, deferral codes, classes or reasons, results, screening values, reactions, money, sign-in methods or activity unrelated to donating, volunteering or referring (research: gamification §4.2); none rewards donating more often than intervals allow ([02 §12.1.2] invariant 2).

**Awards, display and texts**
- **BR-15 Configuration never takes away.** No version, pause, archive, CTR-05 change or `OD-02` or `OD-03` decision moves an award out of `pending_review`, `earned` or `claimed`; they reach only `in_progress` ([02 §17] OI-22 applied to badges, narrowing the revocation of [02 §7.5] C-7; Q-11). GAM-03 revokes only when a relied-on input is reversed or removed ([02 §12.1.1]), with a CFG-07 `recognition_change` code. A [02 §7.5] C-4 exclusion never revokes, and shown progress does not fall before DPR-02 shows the permanent deferral (as GAM-02 BR-9 holds tiers).
- **BR-16 Frozen criteria.** From a series' first `pending_review`, `earned` or `claimed` award, its type, parameters, conditions and thresholds are frozen; texts, images, display, claim and review settings for later earnings, new top levels, unopened editions' thresholds and archiving remain possible.
- **BR-17 Claim and review.** Claim deadline: none (default), 1 to 365 days after earning, or, for windowed series, 1 to 90 days after the window ends; seasonal series default to `badge_award.seasonal_claim_deadline_days` [02 §16.10]; changes apply to later earnings. Review policy per level: "standard" (GMA-03 hooks) or "always", an anti-gaming hook sending every earning to `pending_review`.
- **BR-18 Display.** "Public allowed" (default) or "never public" (no pins, feed, share cards, public profile or team pages); "feed eligible" and "earning message" default on, read by GAM-03. Attempted-donation series are never public and silent, since they imply a screening outcome ([00 §5.1]).
- **BR-19 Texts.** Name (at most 40 characters), "how to earn" line (140) and optional description (600) per series and level in uz-Latn, uz-Cyrl, ru and en as LOC-03 content; Karakalpak with LOC-04 (V1), `loc.fallback_chain.<locale>` (LOC-01) until then. Names, "how to earn" lines and alt texts must be `approved` (LOC-01); descriptions may be `unreviewed` with acknowledgement. Names are unique per language among live series, plain text, with digits and an edition-year placeholder.
- **BR-20 Reserved terms.** After case folding, apostrophe normalisation (LOC-01 BR-17) and Latin-Cyrillic look-alike folding, submission and activation refuse texts containing a legal-status stem ([01 §12.3]; GAM-02 BR-12): regular, honorary, faxriy, doimiy, muntazam, регулярн-, постоянн-, почётн-, почетн-, фахрий, доимий, мунтазам; a paid-donation term, "active" meaning paid in Ministry of Health Regulation 2556 (registered 15.01.2014, amended 2016 and 2022) Art. 1 ([01 §1.6]; [00 §2.17]): paid, pullik, платн-, "faol donor", "активн- донор-", "active donor"; or a whole-word value term: pul, so'm, сўм, сум, деньги, money, cash, UZS, ball, балл, points ([02 §12.1.2] invariant 7). The list changes only by `config_change`. The checker acknowledges warnings for emotive wording ([00 §5.6] WR-10), a blood group named without a segment, and a yearly threshold equal to `recognition.regular_donor.min_donations_count` [01 §12.1] without the line "This badge is not the regular-donor status".
- **BR-21 Images.** Per level or edition: a square PNG of 512 to 1,024 pixels, at most 200 KB (Telegram and web), optional SVG, no words (digits allowed), alt text of at most 120 characters per language. The checker confirms it imitates no state award, emblem or flag, notably the official Faxriy badge (Cabinet Resolution 202 (23.07.2014) item 5 and App. 2; [01 §12.2]) or the PP-348 certificates (CNF-55), has no religious symbol and does not rely on STK-02 need-level colours.

**Publishing**
- **BR-22 One change per series.** Every creation, edit, level, edition threshold, archive and reserved-term change is one `config_change`; one open change per series holds its lock.
- **BR-23 Four eyes and effective time.** A change takes effect only after a `platform_admin` who neither made nor edited it approves with step-up ([00 §4.7 SG-3, SG-4]; [00 §6.2 PR-9]); `super_admin` and `platform_moderator` never approve. Rejection, withdrawal and cancellation carry a `config_change_decision` code (CFG-07; Q-6). Effect on approval or at 00:00 Asia/Tashkent of a later date, never retroactive; one scheduled version per series; a version due on 1 January activates before that day's editions open.
- **BR-24 Validation.** At submission and activation: complete, consistent parameters; SHD-03 codes in force; BR-3, BR-8 and BR-16 to BR-21 met; the input feature enabled in at least one region (CFG-06), otherwise draft only. Failure at activation sets `activation_blocked` (A6).
- **BR-25 Simulation (V1).** From V1 a criteria change needs an attached simulation ([00 §2.15 Simulation]): a passing run on the synthetic history library (every BR-6 exclusion, pregnancy grace, a leap-day anniversary, a merged centre, a group downgrade) and national counts of accounts that would be `in_progress`, `earned` and `pending_review`, refreshed when the review opens, with regional rows below `disclosure.min_cell_size_count` (GMA-03) shown as "fewer than K" and no identifiers. At MVP the checker relies on the plain-words rule, validation and the activation report.
- **BR-26 Evaluation run.** At activation the GAM-03 evaluator evaluates every account with an admitted input; awards it moves carry cause `configuration`: no individual message, an in-app "new" marker (Q-3). The run resumes without duplicates; maker and checker then get the counts per level. Before GAM-03 is live, activation only records the version.
- **BR-27 Archive.** Archiving a level, future editions or a series moves its `in_progress` awards to `badge_award.cancelled` (proposed code `definition_archived`, Q-6); earned awards stay claimable until their deadline, claimed ones stay as "Retired"; archived series are hidden from non-holders. Archives are final; replacements take new keys.
- **BR-28 Protective pause.** One `platform_admin` may set `awarding_paused` at once, with a reason and step-up: nothing enters `earned` or `pending_review`, progress continues, nothing is revoked, and the other administrators get a review Task due within `badge_catalogue.protective_review_working_days`. "Resume" (step-up) evaluates at once. Manipulation goes to GMA-03, never to a pause.
- **BR-29 Seed.** Before launch, version 1 of the MVP rows of section 7.3 loads as one change set approved by two administrators, names reviewed by native speakers ([00 §6.1] UV-1); V1 rows load as drafts.
- **BR-30 Audit.** Every `config_change` transition with before and after values, approval, step-up, pause, resume, validation refusal, simulation (V1), evaluation run and seed load is audited with actor, role and time ([02 §1.6] R-2; PRV-03).

| Parameter or setting | Default | Who can change |
|---|---|---|
| `badge_catalogue.draft_expiry_days` (proposed) | 30 | `platform_admin`, by `config_change` |
| `badge_catalogue.approval_reminder_working_days` (proposed) | 2 | Same |
| `badge_catalogue.protective_review_working_days` (proposed) | 2 | Same |
| `badge_catalogue.late_verification_allowance_days` (proposed) | 14; per series 0 to 60 | Same |
| Reserved-term list; per-series parameters | BR-20; section 7.3 | Same |
| `badge_award.seasonal_claim_deadline_days` [02 §16.10] | As [02 §16.10] | `platform_admin` here, with GAM-09 (OI-14) |
| Read only: `badge_award.claim_reminder_days`, `badge_award.deadline_reminder_days`, `badge_award.review_sla_working_days` [02 §16.10]; `disclosure.min_cell_size_count` (V1); `interval.*`, `cap.*` [01 §3.3, §3.4]; path levels [01 §12.3] | Their owners' values | GAM-03, GMA-03, RUL-01 (CFG-03; CFG-01 from V1) |

The `badge_catalogue.*` parameters are proposed for [02 §16.10] under OI-14; working days exclude weekends and the CFG-03 holiday calendar.

## 7. Data

### 7.1 Series fields

| Field | Type | Required | Validation / allowed values | Notes |
|---|---|---|---|---|
| Key; family; sort order | Text; enumeration; number | Yes | BR-2, BR-3 | Key seen by administrators only |
| Criterion type, parameters, conditions | Enumeration; typed groups | Yes; conditions optional | BR-5 to BR-13 | Public only as the "how to earn" line; a segment sets "reveals blood group" |
| Levels or edition | List of 1 to 20, or group | Yes | Threshold, image, review policy; allowance 0 to 60 days | BR-3, BR-8 |
| Progress type, claim deadline, display, holder scope | Enumerations; flags | Yes | BR-4, BR-5, BR-17, BR-18 | Read by GAM-03, DPR-08, GRW-08 |
| Texts, images, alt texts | Per locale and level | Yes | BR-19 to BR-21; LOC-03 status per text | Public once live |
| Release and input feature; awarding paused; version | Enumeration; flag with reason, actor, time; number | Yes; no; system | BR-24, BR-28 | Version stored on every award |

### 7.2 Change records, inputs and outputs
- **Change record** (`config_change`, CFG-03's fields): kind (create, criteria, text only, level, edition, archive, reserved terms), maker, co-editors, checker, effective time, state, flag, decision code and comment, validation result, simulation (V1), version, activation report. Staff names are staff personal data seen by platform roles only.
- **Evaluator inputs:** SHD-05 verification state, type, basis, collection date, facility and the flags `paid`, `replacement`, `under_collected`, `autologous`, `excluded_from_counts`, `bulk_claim`; DEF-01 deferral existence, dates and covered types; DPR-01 groups and confirmation levels; GAM-06 counters; `pledge`, `appointment`, `attendance` and (V1) `broadcast` states; CTR-01 lineage; CTR-05 entries; account state and identity level; `interval.*` and `cap.*` through RUL-02. Never screening values, results, reactions or deferral reasons. **Output to GAM-03:** per award, series key, level or edition, version, cause (`ledger`, `configuration`, `review`) and, for loyalty, the earning centre.
- **Seeded data assumed:** SHD-03 types, groups and recognition families; the RUL-01 rule profile (edited in CFG-03; CFG-01 from V1); CTR-01 and CTR-05 entries; CFG-07's `recognition_change` and `config_change_decision`; LOC-01 statuses and fallback chains; CFG-06 flags; from V1 a synthetic history library of fictitious donors.

### 7.3 Seed catalogue (version 1)

Thresholds are GMA-01 product seeds, except the path levels of [01 §12.3]; `donor_path` skips them and the Faxriy thresholds (`recognition.faxriy.whole_blood_count`, `recognition.faxriy.component_count` [01 §12.2]) so that no count earns two look-alike badges. At MVP laboratory groups reach profiles only through claimed imports with a laboratory typing (DPR-01 BR-16), so group segments are mostly earned from V1 (DEF-02).

| Family | Key | Criterion | Levels or edition | Display, claim, review |
|---|---|---|---|---|
| First donation | `first_donation` | `count`, all | 1 | Public; no deadline |
| Donor path | `donor_path` | `count`, all, weights 1 | 5, 15, 25, 50, 75, 100, 150, 200, 300 | Public; review "always" from 100 |
| Donor path | `whole_blood_path`, `component_path` | `path_counter`, identity level 1 | Path levels of [01 §12.3]: six awards (GAM-06 BR-15) | Public |
| Active donor of the year | `giving_year` | `count`, all, calendar-year edition, allowance 14 days | 3 per edition | Public; disclaimer line (BR-20) |
| Streaks | `whole_blood_rhythm` | `streak`, WB, window 90 days, grace on, maximum 730 days | 3, 5, 10 | Public |
| Anniversaries | `donor_years` | `anniversary`, 2 own counted donations | 1, 3, 5, 10, 15, 20, 30 years | Public |
| Loyalty to one centre | `centre_loyalty` | `centre_loyalty`, 2 per year | 3, 5, 10 years | Public, without the centre |
| Request responder | `request_responder` | `request_response` | 1, 3, 10 | Public |
| Segment | `plasma_donor`, `platelet_donor` | `count`, PL; `count`, PLT | 5, 25, 50, 100 | Public |
| Segment | `universal_red_cell_donor`, `rh_negative_club`, `universal_plasma_donor` | `count` of 1 with lab-confirmed O RhD-negative; RhD-negative; AB on PL donations | 1 | Reveals blood group; progress none |
| Behaviour | `kept_appointment` | `behaviour`, kept appointment, cap 12 | 1, 5, 10 | Public; not in the feed |
| Behaviour | `thank_you_for_coming` | `behaviour`, attempted donation | 1 | Never public; no earning message |

V1 drafts: `answered_call` (cap 6; 1, 5; not in the feed; OUT-03, OUT-04); `plasma_return` (1, 3; DEF-04); `rare_phenotype` (phenotype on the DEF-08 list; reveals blood group); `volunteer_first_shift`, `volunteer_hours` (10, 25, 50, 100 approved hours) and `volunteer_year` (edition at 10 hours) for any adult account (DRV-08); `referral` (1, 3, 5, 10; 2 own counted donations; GRW-01); `joint_donation` (3, 6, 10 participants; GRW-05). Seasonal series (summer, New Year, Navro'z, Ramadan, Donor Week) come with GAM-09 and GMA-06.

## 8. Edge cases and error handling

| # | Scenario | Expected behaviour / business handling |
|---|---|---|
| E-1 | Two administrators edit one series; a maker or co-editor tries to approve; two checkers decide at once | Second editor read-only ("Locked by NAME since TIME"); self-approval refused and audited; first committed decision wins ([02 §1.6] R-4) |
| E-2 | A threshold of 1 instead of 10 approved at MVP, without simulation | Activation report shows a mass earning; pause, archive the level, add a correct one; earned awards stay, silently (BR-15, BR-26, BR-28; Q-4) |
| E-3 | Reserved term with a Cyrillic look-alike ("faхriy") or apostrophe variant ("so‘m") | Refused, naming term and locale (BR-20) |
| E-4 | An image reported (SAF-02) as resembling the Faxriy badge | Pause, then a text-only change replacing it (BR-21, BR-28) |
| E-5 | A name `missing`, `unreviewed` or `stale` in one locale; a Karakalpak user before LOC-04 | Submission blocked; fallback chain text shown (BR-19) |
| E-6 | Volunteer series drafted before DRV-08 ships; SHD-03 closes a type a scheduled version uses | "Submit" disabled; `activation_blocked`, previous version stays (BR-24, A6) |
| E-7 | Threshold edit after earnings; archive while awards are `pending_review` | Refused ("Add a level, or archive and replace"); review continues, cleared awards stay claimable (BR-16, BR-27) |
| E-8 | December donation verified in January; 23:40 on 31 December recorded offline, synced in January (SCH-07, V1) | December edition within the allowance, otherwise every series but that edition; Asia/Tashkent collection date decides ([02 §1.6] R-5, R-8) |
| E-9 | Pregnancy deferral in a streak window; self-declared deferral entered after the window closed, backdated | End moved by covered days up to the maximum; no grace before creation (BR-9) |
| E-10 | Outside donation dated before its window; a man with unverified sex donating every 2 months | Skipped by the streak, counted elsewhere; every second donation extends the streak (BR-9) |
| E-11 | First counted donation, on 29 February, reversed | Anniversaries recompute, unmet levels revoked (`donation_reversed`); leap-day anniversaries fall on 1 March (BR-10) |
| E-12 | Centre merged or closed | Loyalty continues across `merged_into`; closure removes nothing (BR-11) |
| E-13 | Only paid donations; free donation at a private plasma centre; later CTR-05 change | Nothing counts; the change re-evaluates `in_progress` only (BR-6, BR-15) |
| E-14 | Group discrepancy for a "Rh-negative club" holder | Revoked silently and removed from public surfaces; own screens keep it until a physician records disclosure (BR-13; DPR-01 BR-20) |
| E-15 | Permanently deferred donor; [02 §7.5] C-4 exclusion | Nothing revoked; anniversaries continue; no text mentions it; shown progress does not fall (BR-15) |
| E-16 | Bulk claim of 25 old donations; repeated short visits to farm a behaviour badge | `pending_review` until GMA-03 clears (BR-6); rolling caps, patterns to GMA-03 and, from V1, TRS-03 (BR-12) |
| E-17 | Merge; suspended, banned or deceased accounts; executed deletion | Survivor evaluated once, duplicates revoked (`recomputed_after_merge`); restricted accounts keep and accrue awards, nothing public; deceased keep them for the family, nothing public; deletion removes them ([02 §15.2]) |
| E-18 | Evaluation run interrupted; version scheduled for 1 January on a yearly series | Resumes without duplicates or messages; version activates before the edition opens (BR-23, BR-26) |
| E-19 | Level-0 account with verified free whole-blood donations; `identity_level.under_review` | No path-counter badge until level 1, then at once; frozen under review as GAM-06 freezes counters (BR-4) |
| E-20 | Under-18 or Telegram-only users | No under-18 donor accounts (ACC-01); pre-members (LCY-05, V2) hold none; Telegram-only donors get every badge as PNG (BR-21) |
| E-21 | Administrator loses connection while editing | "Not saved"; nothing submitted; lock ends after `badge_catalogue.draft_expiry_days` |

## 9. Notifications and integrations

| Message | Trigger | Recipient | Class | T or B | Channels | Notes |
|---|---|---|---|---|---|---|
| Change awaiting approval; reminder | `config_change: draft → pending_approval`; every `badge_catalogue.approval_reminder_working_days` | Other `platform_admin` holders | `personal` | T | Admin Portal Task; Telegram (NTF-01) when linked | Series key and change kind |
| Decision; activation report | `→ active`, `scheduled`, `rejected`, `cancelled`; run complete | Maker; maker and checker | `personal` | T | As above | Code and comment; counts per level |
| Activation blocked | `activation_blocked` set; daily | Every `platform_admin` | `personal` | T | As above | Failed rule |
| Pause review | `awarding_paused` set | Every other `platform_admin` | `personal` | T | As above | Reason and actor |

GMA-01 sends nothing to donors: earned and reminder messages [personal, B] and revocation notices [personal, T] belong to GAM-03 ([02 §12.1.1]), which reads the earning-message switch (BR-18), the `health` class of group-revealing series (BR-13), the silent cause `configuration` (BR-26) and the silent revocations (BR-13, BR-15). Staff messages carry no donor data and, in Telegram, the official-handle footer ([00 §5.1] MS-1 to MS-8).

**Calls:** SHD-05, SHD-03, RUL-01, RUL-02, DEF-01, DPR-01, GAM-06, RSP-03, APT-02, DNR-04, CTR-01, CTR-05, CFG-06, CFG-07, LOC-01, LOC-02, LOC-03, NTF-01, PRV-03; V1: OUT-03, OUT-04, DRV-08, GRW-01, GRW-05, DEF-04, DEF-08, LOC-04. **Called by:** GAM-03, GAM-06, DPR-08, GMA-03; V1: GMA-06, GAM-09, GRW-08, ANA-02.

## 10. Permissions and privacy

- **Rights:** [00 §4.6] M52 (`platform_admin` full; `super_admin`, `platform_moderator` read), M53, M09; [00 §4.7] SG-3, SG-4 (four eyes, step-up), SG-7 (flags override), SG-11, SG-13.
- **Data:** definitions, texts and images hold no personal data and are public once live; change records are internal, staff names being staff personal data. The evaluator reads donation records and blood groups, health data and so special data under Personal Data Law ZRU-547 (2019) Art. 25; the editor never shows record-level data, the V1 simulation only suppressed aggregates.
- **Confidentiality:** under Health Law 265-I Art. 45 and PRV-02 the evaluator reads only the inputs of section 7.2; no name, image or rule implies a deferral, result or exclusion (BR-13, BR-18).
- **Legal basis and operator** ([00 §5.4] LC-8): the platform operates recognition (`OD-14` default). Evaluation rests on the donor's consent (PRV-01): the first-visit health-data consent (form per `OD-09`) must name recognition among its purposes, a requirement on PRA-01. Public display rests on the revocable DPR-08 toggles; staff data on the undertaking (PRA-03) and the audit duty (PRV-03).
- **Retention:** definitions, versions and change records last the platform's life so every award stays explainable; images stay while a holder exists; audit per BR-30, PRV-03 and, from V1, PRV-04.

## 11. Localization and regional notes

Working names of the MVP seed, (unverified) until native-speaker review through LOC-03 (CFG-04 from V1; [00 §6.1] UV-1); LOC-02 derives Uzbek Cyrillic. N is the level, YYYY the edition year.

| Key | English | uz-Latn | ru |
|---|---|---|---|
| `first_donation`; `donor_path` | First donation; Donor path N | Birinchi donatsiya; Donorlik yo'li N | Первая донация; Путь донора N |
| `whole_blood_path`; `component_path` | Whole-blood path N; Component path N | Butun qon yo'li N; Komponentlar yo'li N | Путь цельной крови N; Путь компонентов N |
| `giving_year`; `whole_blood_rhythm` | Giving year YYYY; In rhythm N | Saxovat yili YYYY; Maromda N | Год щедрости YYYY; В ритме N |
| `donor_years`; `centre_loyalty`; `request_responder` | N years of donation; One-centre loyalty N; Request response N | Donorlikda N yil; Bir markazga sodiqlik N; So'rovga javob N | N лет донорства; Верность центру N; Отклик на запрос N |
| `plasma_donor`; `platelet_donor` | Plasma donor N; Platelet donor N | Plazma donori N; Trombotsit donori N | Донор плазмы N; Донор тромбоцитов N |
| `universal_red_cell_donor`; `rh_negative_club`; `universal_plasma_donor` | Universal donor; Rh-negative club; Universal plasma donor | Universal donor; Rh-manfiylar klubi; Universal plazma donori | Универсальный донор; Клуб резус-отрицательных; Универсальный донор плазмы |
| `kept_appointment`; `thank_you_for_coming` | On time N; Thank you for coming | Belgilangan vaqtda N; Kelganingiz uchun rahmat | Точно по записи N; Спасибо, что пришли |

- "Active donor of the year" is never rendered with "faol" or "активный" (BR-20; Q-8).
- Names are noun phrases, so Russian needs no gendered verb; GAM-03 writes whole templates per language rather than inserting a name into a fixed Uzbek sentence, which would break suffixes.
- Uzbek Latin follows LOC-01 BR-17 and the 2026 alphabet of LOC-01 BR-18 [03 U9]; reserved-term checks cover both spellings and scripts.
- Dates are DD.MM.YYYY in Asia/Tashkent; editions follow the Gregorian year [03 §9]; no regional variants at MVP (BR-1).
- Images avoid national emblems, state award imagery and religious symbols; Ramadan series (V1) never suggest a ruling on donating while fasting [03 §13].

## 12. Analytics and success metrics

**Events** (no personal data): `badge_change_submitted`, `badge_change_decided` (outcome, code, working days), `badge_version_activated`, `badge_activation_blocked`, `badge_validation_refused` (rule, locale), `badge_evaluation_run` (duration, accounts, earned, failures), `badge_awarding_paused` and `badge_awarding_resumed`, `badge_series_archived`, `badge_simulation_run` (V1).

**KPIs:** G1 to G4; per series, monthly earnings, claim conversion, revocations per 1,000 awards and `pending_review` outcomes; no blocked activation older than 2 working days; live series without a new earner for 180 days flagged. Breakdowns come from ANA-02 (V1) under suppression.

## 13. Acceptance criteria

1. **AC-1 (BR-5, BR-22, BR-23, BR-26)** Given a valid `count` draft with levels 5 and 15 and approved texts, when another `platform_admin` approves with step-up, then the version is `config_change.active`, the run starts, S1 shows "Live" and maker and checker get the report.
2. **AC-2 (BR-23; E-1, E-21)** Given a change made by A and edited by B, then neither can approve, direct calls are refused and audited, `super_admin` and `platform_moderator` cannot approve, and the first of two simultaneous decisions stands; a lost connection shows "Not saved".
3. **AC-3 (BR-22, BR-23; E-18)** Given a past effective date, a second open change or a second scheduled version, then submission is refused; a version scheduled for 01.01.2028 on a yearly series is active before that edition opens.
4. **AC-4 (BR-6; E-13, E-16)** Given a free centre-recorded WB, a paid PL, an under-collected WB, an autologous donation, a pending self-report and a free donation at a CTR-05-excluded facility, then `donor_path` counts 1; a free replacement donation adds 1; an earning relying on a `bulk_claim` record enters `pending_review`.
5. **AC-5 (BR-7)** Given PL weighted 2, then three free plasma records count 6 and a multicomponent record adds its MCA weight once; GAM-02 tiers do not change.
6. **AC-6 (BR-8; E-8)** Given the 2027 `giving_year` edition with a 14-day allowance, a self-report collected on 20.12.2027 and verified on 10.01.2028 counts for 2027; verified on 20.01.2028 it misses the award lapsed at 23:59 on 14.01.2028 but counts for `donor_path`; a donation at 23:40 on 31.12.2027 synced from an offline session in January counts for 2027.
7. **AC-7 (BR-3, BR-8, BR-24)** Given an edition threshold unreachable in a year, a reused key or thresholds 5, 5, 10, then validation refuses each, naming the maximum or rule.
8. **AC-8 (BR-9; E-10)** Given a counted WB donation and the date E that intervals and caps allow after it, a next WB donation at E + 30 days makes the streak 2; at E + 95 days, with a 90-day window and no grace, a new streak of 1 starts and the best stays 2; a donation before E is skipped; for a man with unverified sex donating every 2 months, every second donation extends the streak.
9. **AC-9 (BR-9; E-9)** Given a `deferral.active` covering 120 days of an open window with grace on, the window ends 120 days later; without grace the streak restarts; a self-declared deferral created after the window ended gives no grace; no donor surface shows a window date.
10. **AC-10 (BR-10; E-11)** Given a first counted donation on 29.02.2028 and a second later, the 1-year level is met at 00:00 on 01.03.2029; with one counted donation it is not; reversing the first recomputes levels and revokes unmet ones.
11. **AC-11 (BR-11; E-12)** Given two counted donations in each of 2025, 2027 and 2028 at centre X, those of 2025 at a centre later `merged_into` X, then level 3 is met on the second 2028 donation, X shown only to the holder; X's closure removes nothing.
12. **AC-12 (BR-5, BR-12; E-16)** Given 13 kept appointments in a rolling 365 days, `kept_appointment` counts 12; an `appointment.completed` with a paid donation and an `attendance.left_without_donating` count nowhere; free `pledge.credited` visits count for `request_responder`.
13. **AC-13 (BR-13, BR-18; E-14)** Given an RhD-negative donor at the express-typed level, `rh_negative_club` is not met; at lab-confirmed it is, with `health`-class messages; a downgrade revokes it silently; with the toggle off nothing public shows it; `thank_you_for_coming` is never public and sends no earning message.
14. **AC-14 (BR-1, BR-5, BR-14)** Given the editor, no criterion offers a legal status, tier, rank, deferral data, results, money or account list, a seed row using one is refused, and centre and regional roles cannot open it.
15. **AC-15 (BR-15, BR-16, BR-27; E-7, E-13)** Given earned and claimed awards, when a version adds a level, a CTR-05 change applies or a level is archived, both keep their states, the archived level's `in_progress` awards become `cancelled` and `pending_review` items continue; a threshold edit is refused, a name edit accepted.
16. **AC-16 (BR-15; E-15)** Given a C-4 exclusion of the donation that completed `donor_path` 15, the award stays, no message goes and shown progress does not fall before the permanent deferral is shown.
17. **AC-17 (BR-17)** Given a "days after the window ends" deadline on a series without a window, submission is refused; a seasonal series (V1) without a deadline uses `badge_award.seasonal_claim_deadline_days`; reaching `donor_path` 100 enters `pending_review`; a shortened deadline leaves earlier awards unchanged.
18. **AC-18 (BR-19; E-5)** Given a name `unreviewed` in uz-Cyrl, submission is blocked; an `unreviewed` description needs acknowledgement; a Karakalpak user (V1) sees the fallback text.
19. **AC-19 (BR-20; E-3)** Given "Faxriy yo'l", "Доимий донор", "Faol donor 2027", "Активного донора", "faхriy" with a Cyrillic х, "100 ball" or "100 000 so‘m", submission and activation are refused naming term and locale, while "Football league" passes; a yearly threshold equal to `recognition.regular_donor.min_donations_count` without the disclaimer needs the checker's acknowledgement.
20. **AC-20 (BR-21; E-4)** Given a 300 × 300 PNG, a 350 KB PNG, an SVG without PNG or a missing alt text, upload or submission is refused; approval needs the ticked imagery checklist.
21. **AC-21 (BR-24; E-6)** Given a `volunteer` series while DRV-08 is off everywhere, "Submit" is disabled; a scheduled version whose type SHD-03 closed gets `activation_blocked` at 00:00, the previous version stays and the alert repeats daily.
22. **AC-22 (BR-25)** Given V1, "Submit" for a criteria change stays disabled until a passing library run is attached; national counts with "fewer than K" regional rows show no identifiers and refresh when the review opens; at MVP no Simulation tab exists.
23. **AC-23 (BR-26; E-2)** Given a new level 3,000 donors already meet, when it activates, 3,000 awards become earned with cause `configuration`, no individual message goes and the report shows 3,000; an interrupted run resumes without duplicates; a text-only change moves no award.
24. **AC-24 (BR-28)** Given a series paused by one administrator with a reason, within one minute nothing enters `earned` or `pending_review` while progress updates and the others have a review Task; "Resume" makes awards met meanwhile earned.
25. **AC-25 (BR-4; E-17, E-19, E-20)** Given an `identity_level.level_0` account with 12 verified free WB donations, no path-counter badge is met until level 1, then at once; after a merge the survivor is evaluated once and duplicates are revoked (`recomputed_after_merge`); a suspended donor keeps and accrues awards, nothing public; a V1 volunteer series reaches an adult account without a donor profile.
26. **AC-26 (BR-2, BR-29, BR-30)** Given launch day, version 1 of the MVP seed is live after approval by two administrators and V1 rows are drafts; every change, pause, refusal, run and seed load has an audit entry with old and new values, actor, role and time.

## 14. Open questions

| Row | Behaviour that depends on it | Default assumed | Owner | How the PRD stays changeable |
|---|---|---|---|---|
| `OD-02` | Replacement donations count (BR-6) | They are free donations and count; flagged for review | Ministry / RBTC | Flag `replacement`; `in_progress` re-evaluated |
| `OD-03` | Paid donations and visits (BR-6, BR-12) | In the ledger, excluded from leaderboards and Faxriy counts, shown with a 'paid' chip ([01 §12.4] extends it to badges) | Ministry / RBTC / product | Flag `paid`; re-evaluation |
| `OD-04` | Private plasma centres (BR-6) | Profile only; no request moderation, public need indicator, appeals or donor recruitment unless licensed for it | Ministry / RBTC | CTR-05 entry |
| `OD-09` | Consent purpose (section 10) | Tiered consent: ordinary data before the first visit, written or e-signed health-data consent at the desk or via OneID | Legal / State Personalization Center | PRV-01 purposes |
| `OD-14` | Operator of recognition (section 10) | Platform operates accounts, requests, pledges, recognition; centres operate medical records, deferrals, results; Telegram, SMS gateways, maps and OneID/MyID are processors | Legal | PRV-04 register |
| CNF-45 | Weak D and phenotype levels (BR-13) | As [01 §8.4] | RBTC | Segment conditions |
| CNF-53, CNF-54 (OI-20) | Exclusion rule C-4 (BR-15) | The donation behind the exclusion leaves counts silently | RBTC and Ministry of Health | No revocation |
| CNF-55 | Path badges, not degree certificates (BR-21, section 7.3) | Not issued by Bedonor until confirmed; path badges only | Ministry of Health | Seed rows |
| OI-14, OI-19, OI-22 | Timers and `badge_catalogue.*`; one count per multicomponent procedure (BR-7); no demotion by configuration (BR-15) | [02 §16.10] and section 6; one count; no demotion until the ledger moves | GAM-02 to GAM-07, GMA-01 to GMA-04, RPT-03 | Parameters; BR-15, BR-16 |

1. **Q-1 Configuration machine.** Adopt CFG-03's `config_change` in `02-lifecycles` with the flag `activation_blocked` and the kind `text_only`? Recommended: yes, as CFG-05 and CFG-07 do. Owner: lead product manager.
2. **Q-2 Edition award window.** [02 §12.1.3] lapses at 23:59 of the window's last day. Recommended: the collection window plus the BR-8 allowance. Owner: lead product manager with GAM-03.
3. **Q-3 Silent configuration earnings.** Narrows the "Notify donor" side effect of `badge_award.earned`. Recommended: in-app marker only, as GAM-02 BR-13 does for tiers. Owner: GAM-03.
4. **Q-4 Recall after a misconfiguration.** [02 §12.1.1] has no revocation cause for a wrong definition, and MVP has no simulation. Recommended: no recall; pause, archive and replace, with simulation mandatory from V1. Owner: GAM-03 with the owner of `02-lifecycles`.
5. **Q-5 Paid visits in behaviour badges.** [02 §7.5] C-9 is silent. Recommended: excluded, following `OD-03`. Owner: the `OD-03` owners.
6. **Q-6 Reason codes.** Recommended: CFG-07 adds `definition_archived` (ops) to `recognition_change` and lists GMA-01 as a user of `config_change_decision`. Owner: CFG-07.
7. **Q-7 Holders without a donor profile.** DRV-08 BR-28 proposes them. Recommended: volunteer and referral series only. Owner: GAM-03.
8. **Q-8 Yearly badge name.** "Faol" and "активный" mean paid in Regulation 2556 Art. 1. Recommended: "Giving year" ("Saxovat yili", "Год щедрости"), the glossary family name staying internal. Owner: LOC-03 review with legal.
9. **Q-9 Component streaks.** Plasma and platelet intervals allow much faster streaks. Recommended: whole-blood streaks only, reviewed after 12 months of data. Owner: product with the RBTC.
10. **Q-10 Grace from self-declared deferrals.** Repeated self-declarations could hold a streak open. Recommended: capped by the maximum grace days (seed 730, covering pregnancy and the period after delivery); review after 12 months. Owner: product with the RBTC.
11. **Q-11 Revocation after a policy change.** [02 §7.5] C-7 revokes awards whose basis no longer holds after an `OD-02`, `OD-03` or CTR-05 change. Recommended: badges keep `earned` and `claimed` awards and only `in_progress` awards are recomputed (BR-15), as OI-22 does for tiers. Owner: lead product manager (owner of `02-lifecycles`) with GAM-03.
