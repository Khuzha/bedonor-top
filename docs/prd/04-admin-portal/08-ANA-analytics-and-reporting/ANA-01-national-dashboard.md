# ANA-01 — National dashboard

| Field | Value |
|---|---|
| Feature ID | ANA-01 |
| Portal | Admin Portal |
| Area | Analytics and Reporting (ANA) |
| Priority | V1 |
| Status | Draft |
| Depends on | RPT-01, STK-01, SHD-04 |
| Related | Built on it: PUB-09 (V2), ANA-02, ANA-03, ANA-04 (V2). Reads: SHD-01, SHD-03, SHD-05, SHD-07, SCH-05, DNR-01, DNR-04, RSP-03, HOS-01, ACC-01, DPR-01, USR-02, CTR-01, CTR-02, CTR-05, ONB-01, ONB-03, STK-02, OUT-03, CNT-03, CNT-05, CFG-03, CFG-06, GMA-03. Also: CTR-03, CTR-04, ACC-07, PRV-03, PRV-04, NTF-01, LOC-01, LOC-03, CFG-04; V2: HOS-05, RPT-04 |

## 1. Summary

ANA-01 is the national dashboard [00 §2.16 National dashboard]: one set of national and regional figures, defined once, built every night from verified records and read by every other report. It shows donations and donations per 1,000 population by region; registered donors and active donors (statistic) [00 §2.1 Active donor (statistic)]; blood requests that went live, were fulfilled and how fast they found their first pledge; days of supply and need levels by region; the share of donations collected at mobile sessions; and progress against the 2030 targets of Presidential Resolution PP-19 (20.01.2026) [03 §1]. It serves platform analysts, platform administrators [00 P9], regional coordinators and station directors [00 P8]. Its prints go to the Ministry of Health and the Republican Blood Transfusion Center (RBTC).

The problem it solves: national progress is measured today from press figures, and the only public stock data is qonber.uz's partly stale table [03 §12]. Once centres record on Bedonor, the same figures can come from the ledger every morning. That only works if three things hold: one definition is used everywhere, small numbers never single anyone out, and every reader can see how much of the country Bedonor covers. Reference platforms do parts of this. NHSBT reports business-plan KPIs (stock days by group, donor base, collections) and a Green-to-Red stock framework. Canadian Blood Services publishes days of inventory per group. DonorUA and DonorSearch publish counters, and Russia's national donor registry takes daily uploads from connected organisations (research center-operations §2.9, §2.12, §2.13). Unlike them, every ANA-01 figure says "Recorded on Bedonor" and shows its coverage, because Bedonor is the record system at some centres and only an engagement layer at others (`OD-13`).

## 2. Goals and non-goals

**Goals**
- G1 The build for the previous day is published by `analytics.build_deadline_time` on at least 99% of days, and no screen ever mixes two builds.
- G2 No count between 1 and K − 1 (K = `disclosure.min_cell_size_count`) reaches any screen or print; every build passes the suppression check before publication.
- G3 In every build, each additive figure for the nation equals the sum of the 14 regions plus "Region not recorded".
- G4 PUB-09, ANA-02, ANA-03, ANA-04 and CTR-04 show the same value as ANA-01 for the same figure, scope, period and as-of date in 100% of daily comparisons.
- G5 Within three months of V1, every active `platform_admin` and `regional_coordinator` opens the dashboard at least once a week (proposed).

**Non-goals** (owner in brackets)
- Centre KPIs and screens such as show rate, deferral rate and moderation SLA (RPT-01); centre donor-base segments (RPT-02).
- League tables of centres and regions; breakdowns by blood group, sex or age; scheduled reports to the Ministry; file exports (ANA-03).
- Funnels, cohorts, first-time donor counts, no-show and deferral rates, channel attribution (ANA-02). First-time counts are excluded here because pre-platform donations are not in the ledger, so early figures would overstate them.
- Open data, API and widgets (ANA-04); public figures (PUB-09).
- Nudges about stale stock, missing close-outs and moderation backlog (CTR-03); regional coordinator workflows (CTR-04).
- Stock entry and need-level derivation (STK-01, STK-02); shortage declarations (OUT-03, CNT-03); inter-centre stock visibility (HOS-05, V2).
- Statutory exports and the electronic blood-products accounting system (RPT-04, V2).
- PP-19's reserve target in litres: STK-01 holds units and days, not litres.

## 3. Users and roles

| Role (persona) | In ANA-01 | Rights |
|---|---|---|
| `platform_analyst` | Reads every screen at aggregate level. Records official reference figures, annotations, holds and restatement notes. Re-runs the latest build. Prints. | [00 §4.6 M59] full; M34 read, aggregates only |
| `platform_admin` [00 P9] | Reads every screen, including site rows of stock, and receives build alerts. Changes `analytics.*` and `target.pp19.*` in CFG-03 and population in SHD-01, never in ANA-01. | M59 read; M34 read |
| `super_admin`, `compliance_officer` | Read aggregates; `compliance_officer` reviews definitions versions and suppression failures | M59 read; M34 none, so no site rows of stock |
| `regional_coordinator` | Reads the national figures and every region. Sees stock days only nationally and for its own region (with site rows). | M59 read; M34 read, own region |
| `centre_admin` [00 P8] | Opens the dashboard from the Blood Center Portal and reads the national figures and every region. Sees stock days nationally only. | M59 read |
| Every other role | No access; the public sees PUB-09 (V2) | M59 none |
| `system` | Builds, refreshes, checks, adds system annotations and raises Tasks | — |

The Ministry of Health and RBTC officials hold no Bedonor role. They receive prints (BR-23) and, from ANA-03, scheduled reports (OQ-6). ANA-01 confirms [00 §6.2] PR-4, the aggregate-only `platform_analyst`, as ACC-07 did.

## 4. User stories

1. As a platform analyst, I want every national figure built nightly from verified records under one definition, so that the Ministry, the public page and our comparison reports never disagree.
2. As a platform administrator [00 P9], I want to see which regions are below the PP-19 path and where Bedonor's coverage is thin, so that I can plan the regional rollout.
3. As a regional coordinator, I want my region's donations per 1,000, requests fulfilled and time to first pledge beside the other regions, and my sites' days of supply, so that I know where to act.
4. As a station director [00 P8], I want my region in the national picture without seeing other centres' stock.
5. As a compliance officer, I want no small number on any screen or print, so that no donor or patient can be singled out.
6. As a platform analyst, I want to enter the Ministry's published annual figures, so that progress against PP-19 uses official numbers with Bedonor's coverage beside them.
7. Unhappy paths:
   - As a reader, when last night's build failed, I want the previous figures clearly dated, never a blank or half-built screen.
   - As a platform analyst, when a back-entered batch changes a closed month, I want to see the change and explain it in a dated note.
   - As a regional coordinator, when my region's station is suspended, I want to see that coverage stopped rather than an unexplained drop in donations.

## 5. How it works

### 5.1 Entry points
- Admin Portal › Analytics › "National dashboard" (Milliy ko'rsatkichlar paneli / Национальная панель показателей), landing on S1.
- Blood Center Portal › Reports › "National figures" for `centre_admin`, which opens the same screens within BR-22.
- The CTR-04 regional views (V1), with the regional coordinator's region selected.
- The alerts and Tasks of section 9, and links to a screen copied by colleagues (BR-23).

### 5.2 Main flow
1. At `analytics.daily_build_time`, `system` starts the build for the as-of date D (yesterday, ending at 23:59 Asia/Tashkent). It reads the sources of section 9 as committed at that moment.
2. It computes every figure of section 7.1 for every scope and period under the current definitions version. It recomputes the flow figures of provisional periods and records the point-in-time figures for D (BR-16 to BR-18).
3. It applies suppression and runs the suppression and additivity checks (BR-20, G3). Any final period that moved by more than `analytics.restatement_note_min_percent` opens a restatement Task (BR-18).
4. If every check passes before `analytics.build_deadline_time`, the build is published whole and the previous one is superseded. PUB-09, ANA-02 to ANA-04 and CTR-04 read the new build.
5. A reader opens S1. The header shows:
   - the scope: national, or the reader's own region for a `regional_coordinator`;
   - the period: R12 by default;
   - "As of DD.MM.YYYY" and the definitions version;
   - the coverage strip: regions with full coverage out of 14, the share of the population they hold, and the number of connected centres.
6. The reader opens a region (S2, then S3), a topic tab (S4 to S7) or the methodology (S8). Every figure links to its definition.
7. Current-supply panels refresh every `analytics.current_refresh_minutes` and show each site's last-updated time (BR-17).
8. The `platform_analyst` maintains reference figures, annotations and holds in S9 and answers restatement Tasks with notes in S8.

### 5.3 Alternative flows
- **A1 Coverage gaps.** A region with no connected centre, or one connected mid-period, shows counts with "Connected since DD.MM.YYYY" and no rate (BR-6, BR-14).
- **A2 Build withheld.** A build that fails a check or misses the deadline is withheld. The last good build stays, the alert goes out, and after `analytics.max_build_age_hours` a banner appears (BR-16).
- **A3 Manual rebuild.** After a data fix, the `platform_analyst` re-runs the latest as-of date (BR-16).
- **A4 New definitions version.** History is recomputed and an annotation is added (BR-19).
- **A5 First enablement.** History is backfilled from launch (BR-27).
- **A6 Hold.** A figure shows "Under review" (BR-26).
- **A7 No official figure.** Target progress uses Bedonor figures with a coverage warning (BR-15).
- **A8 Switched off.** While CFG-06 switches ANA-01 off, screens show "The national dashboard is switched off" and builds continue, so history has no gap [02 R-7].

### 5.4 States and transitions
ANA-01 owns no machine in `02-lifecycles`. Build status is a feature-local attribute (OQ-12):

| Status | Meaning | Allowed transitions | Who/what triggers | Side effects |
|---|---|---|---|---|
| `building` | Build for D running | → `published`; → `withheld` | `system` at `analytics.daily_build_time`, or a manual rebuild | Readers keep the last published build |
| `published` | Passed every check; what readers see | → `superseded` | `system` | The previous published build becomes `superseded`; every reader switches at once |
| `withheld` | Failed a check or missed the deadline | None (a new build is started) | `system` | Alert (section 9); the last good build stays |
| `superseded` | Replaced by a newer build | None | `system` | Kept for history, labelled with its definitions version |

Reference figures are `active`, `replaced` or `withdrawn`, and holds are `in_force` or `ended`; both are also feature-local values. Every change is audited [02 R-2].

ANA-01 reads these states and never changes them:
- `donation.verified`, `donation.archived` and `donation.reversed` [02 §7.2]; `attendance.completed` and `attendance.under_collected` [02 §7.1];
- `request.active`, `request.partially_covered`, `request.covered`, `request.fulfilled`, `request.expired`, `request.closed`, `request.cancelled` and `request.archived` [02 §3.1]; `pledge.pledged` and `pledge.waitlisted` [02 §4.1];
- `account.active`, `account.locked`, `account.pre_member`, `account.deleted`, `account.deceased` and `account.merged` [02 §10.1];
- `centre.active`, `centre.suspended` and `centre.closed` [02 §9.1]; `site.active`, `site.temporarily_closed` and `site.closed` [02 §9.2];
- `need_level.critical`, `need_level.needed`, `need_level.sufficient` and `need_level.unknown` [02 §14.1]; `shortage.active` [02 §14.2].

### 5.5 Screens and key UI elements

| Screen | Shows | Actions | Empty, loading and error states |
|---|---|---|---|
| S1 Overview | Tiles for: donations (R12, YTD); donations per 1,000 (R12) with the target marker; active donors (statistic); registered donors; requests fulfilled (YTD) and fulfilment rate (R12); median time to first pledge (R90) and the share within threshold; mobile collection share (R12); supply now (sites at critical per group, national days of supply per product). Each tile shows its change on the same period a year earlier when both periods have full coverage, plus provisional and hold marks | Scope and period selectors; open details; print; copy link | "First build in progress"; "Figures are not up to date" (BR-16); "fewer than K"; "Under review" |
| S2 Regions | The 14 regions in [03 §3] order, then "Region not recorded". Columns: connected since, donations, per 1,000, active and registered donors, requests live and fulfilled, median time to first pledge, mobile share, critical sites now, red-cell days of supply (when in scope). An optional map shades regions by donations per 1,000 only, with labels and a legend | Sort; open S3; map or table | "Not yet on Bedonor"; "Connected since"; "Not in your scope" |
| S3 Region detail | S1's figures for one region, with series; connected centres (facility type, go-live date, record system or engagement layer); a site × group grid of need levels in words with last-updated time and manual marker; days of supply by product and group (BR-22); active shortage declarations | Switch region; print | "No indicator" for facilities without a public need level |
| S4 Donations and donors | Monthly series since launch, weekly series for the last 26 weeks, and breakdowns by type group, basis, replacement link and setting. Registered donors at each month end; active donors (statistic) with and without an account | Choose the series and breakdown | "Not measured" for mobile share where BR-11 applies |
| S5 Requests | Requests that went live, fulfilled, outcome mix, covered-from-stock share; time to first pledge (median, 90th percentile, share within threshold) by urgency and replacement; counts that went live with family pledges or from the desk | Choose period and breakdown | Suppressed medians show "fewer than K" |
| S6 Supply | Days of supply (product × group) for the nation and, in scope, by region with stale and no-baseline counts; need-level counts (region × group) with site lists; site-day distribution; active shortage declarations and national alerts | Choose product, group and period | "Incomplete"; "Unknown"; "Now, updated HH:MM" |
| S7 PP-19 targets | Per target: value and year, official figure with source, Bedonor figure, coverage ratio, path value for this year, and status (above path, below path, no official figure) | Print | "Bedonor coverage only: not a national figure" |
| S8 Methodology and quality | Definitions with versions; coverage per region (connected centres, stances, population value, year and source, mobile measurement); data-quality items; corrections log; build history with check results | Add a restatement note (`platform_analyst`) | — |
| S9 Reference figures and annotations | Lists and forms for BR-24 to BR-26 | Create, replace, withdraw, hold or end a hold (`platform_analyst`); everyone else reads | "This item has changed; reload" [02 R-4] |

Charts always come with a table and never rely on colour alone. Need levels are written in words.

## 6. Business rules

**Scope and sources**
- **BR-1 One national source.** ANA-01 owns the definitions of section 7.1 and the daily build. PUB-09, ANA-02, ANA-03, ANA-04 and CTR-04's regional headline figures read the published build for the same as-of date and never recompute a section 7.1 figure under another definition. A new or changed definition is a change to this PRD, reviewed by `compliance_officer` and published as a definitions version (BR-19).
- **BR-2 Scopes.**
  - Figures exist for the nation and for the 14 first-level units of [03 §3], plus a "Region not recorded" row whenever an additive figure has records whose region cannot be found.
  - Site rows exist only for need levels, which are public [02 §14.1], and for stock where BR-22 allows them.
  - There are no figures by district, mahalla, centre, sex, age or the donor's blood group.
- **BR-3 Fixed periods.**
  - The periods are: weeks starting on Monday [03 §9]; calendar months, quarters and years; year to date; since launch (the first go-live of any centre); R90 (the 90 days ending on the as-of date); and R12.
  - R12 runs from the day after the same date one year earlier to the as-of date. For an as-of date of 29 February it starts on 1 March of the previous year ([01 §1.4] R-DATE-04).
  - There is no free date range. Current periods are marked "to date".

**Definitions**
- **BR-4 Donations.**
  - **Counted:** centre-recorded ledger records created from `attendance.completed`, allogeneic, free or paid (Law 402-II "On donation of blood and its components" (2002, last amended 30.12.2025) Art. 8). The record must be in `donation.verified`, or in `donation.archived` after an account deletion.
  - **Not counted:** `under_collected` and autologous records; `donation.reversed`; self-reported or claimed legacy records; offline records until they sync [02 R-8].
  - A multicomponent procedure counts once ([02 §7.5] C-3).
  - The flag `excluded_from_counts` and unit fate are ignored, so no laboratory result ever moves a national figure.
  - Donations are dated by collection date ([02 §7.5] C-2).
  - Breakdowns:
    - type group: whole blood; plasma; platelets; other apheresis, meaning RC1, RC2, GRN and MCA of [01 §2.1];
    - basis: free or paid;
    - replacement: the `replacement` flag;
    - setting: fixed site or mobile session.
- **BR-5 Region of collection.**
  - A donation's region is the region that the site's SHD-01 district belonged to on the collection date. For an attendance at a mobile session, the venue's district is used instead.
  - Later geography changes never move past records ([03 §7]), and nothing is derived from a city name ([03 §3]).
- **BR-6 Donations per 1,000.**
  - Rate = donations ÷ population × 1,000, to one decimal, for R12 and complete calendar years only.
  - **Population:** each region uses its SHD-01 population value with the latest reference year not later than the period's end year. A value older than `analytics.population_max_age_years` shows "Population of YYYY". A region without a value shows "Population not set", and a Task goes to `platform_admin` once per region and reference year.
  - **National rate:** uses the sum of the 14 regional values and shows "Population incomplete" if any region lacks one. It is shown twice: over all regions, and over "Connected regions" (regions with full coverage, BR-14, for the whole period).
  - **Partial coverage:** a region without full coverage for the whole period shows its count with "Connected since DD.MM.YYYY" and no rate.
- **BR-7 Registered donors.** Counted on the as-of date: accounts in `account.active` or `account.locked` that have a donor profile (DPR-01), excluding `account.pre_member` (V2). Each counts once after a merge (USR-02) and is placed in its profile region. This is a point-in-time figure (BR-17).
- **BR-8 Active donors (statistic).**
  - **Count:** distinct persons with at least one BR-4 donation collected in R12, or in the calendar year.
  - **Who is a person:** an account if there is one; otherwise the PINFL, or else the document number, on the centre's person record (DNR-01). A record anonymised by `donation.archived` counts as one person.
  - **Region:** the profile region (DPR-01); for a person without one, the region of collection of their latest counted donation.
  - **Split:** "With a Bedonor account" and "Centre record only".
- **BR-9 Requests and outcomes.**
  - **Region:** the hospital's region (HOS-01). If the hospital has none, the responsible centre's region is used and a data-quality item is raised.
  - **Went live:** the request's first entry into `request.active` falls in the period.
  - **Fulfilled:** the request entered `request.fulfilled` in the period and, at build time, is in `request.fulfilled` or `request.archived` with outcome `fulfilled` ([02 §3.3]).
    - A fulfilment reversed within `request.reopen_window_hours` drops out at the next build.
    - An `expired` request that reaches its target within `request.crediting_window_days` counts on the date it is fulfilled.
  - **Outcome mix:** requests that went live and then reached `request.fulfilled`, `request.expired` or `request.closed` in the period, shown as `fulfilled`, `partially_fulfilled`, `unfulfilled` and "Covered from stock" (closing reason `covered_from_stock`).
    - `duplicate_merged` closures and `request.cancelled` are excluded.
    - Other closing reasons, including the compassionate closure, are never itemised.
  - **Fulfilment rate:** fulfilled ÷ (outcome mix − covered from stock).
  - **Breakdowns:** urgency (`request.urgent`), `request.replacement`, and origin (online, or `request.desk_authored`).
- **BR-10 Time to first pledge.**
  - **Cohort:** requests that went live in the period, had no open or credited pledge visit at their first entry into `request.active`, and are not `request.desk_authored`.
  - **Time:** from that entry to the first pledge visit's entry into `pledge.pledged` (from creation or from `pledge.waitlisted`).
  - **Figures:**
    - the median and the 90th percentile over requests with a pledge;
    - the share with a first pledge within `analytics.first_pledge_threshold_urgent_minutes` (urgent requests) or `analytics.first_pledge_threshold_standard_hours` (standard requests);
    - the count still live without a pledge, and the count that ended without one.
  - **Shown separately:** requests that went live with family pledges (REQ-05), and desk-authored requests.
- **BR-11 Mobile collection share.**
  - Share = BR-4 donations collected at a session of an event of type `mobile_session` (SHD-07, SCH-05) ÷ all BR-4 donations, for the same scope and period.
  - It is measured only for periods during which CFG-06 had SCH-05 enabled for the region throughout; otherwise the region shows "Not measured". The national share covers measured regions only and is labelled so.
- **BR-12 Days of supply** [00 §2.8 Days of supply].
  - **Calculation:** per product family that STK-01 tracks and per ABO and RhD group, days of supply = Σ available quantity ÷ Σ average daily issue, both as STK-01 holds them.
  - **Sites included:** those with data fresher than `need_level.stale_after_hours` and a baseline set. Sites left out are listed as "Stale" or "No baseline".
  - **Display:** "Incomplete" when the left-out sites exceed `analytics.stock_incomplete_percent` of the scope's stock-keeping sites; "Unknown" when none remain.
  - **Sites of suspended or closed centres** are left out [02 §9.1].
- **BR-13 Need levels and shortages.**
  - Each site's current level per group is shown with its last-updated time and any manual marker (STK-02). Levels are never merged into a regional or national colour ([02 §14.1.2] invariant 6; a national alert declared under CNT-03 appears as a banner, never as a colour); regional rows show counts of sites per level, with the site list.
  - Facilities without a public need indicator (CTR-05, `OD-04`) show "No indicator", not "Unknown".
  - **Site-day distribution:** for each group, the share of site-days at each level over the period, using the level in force at 23:59 each day from STK-02's audited changes.
  - Active shortage declarations (`shortage.active`, OUT-03) and national alerts (CNT-03) are shown with their level and scope. They never change a figure.
- **BR-14 Coverage.**
  - A region has full coverage on a day when a centre in `centre.active` had a site there in `site.active` or `site.temporarily_closed`. The go-live day counts.
  - Every Bedonor figure is labelled "Recorded on Bedonor".
  - S3 and S8 list each region's connected centres with facility type, go-live date and system-of-record stance (`OD-13` default). Facilities that record nothing on Bedonor add nothing (`OD-04` default).
- **BR-15 PP-19 targets.** S7 compares national figures with the PP-19 targets held as `target.pp19.*`:
  - **Targets compared:**
    - donations per 1,000 (BR-6), for R12 and the last complete year;
    - donations per year (BR-4), by calendar year;
    - donors, read as active donors (statistic) (BR-8). This is Bedonor's reading under [00 §5.4] LC-5, pending the Ministry (OQ-2);
    - mobile collection share (BR-11), only while `target.pp19.mobile_collection_share_percent` is set.
  - **Shown for each target:**
    - the official reference figure (BR-24) for the same scope and period;
    - the Bedonor figure;
    - the coverage ratio (Bedonor ÷ official);
    - the path value for the current year, a straight line from the official figure for `target.pp19.baseline_year` to the target in `target.pp19.target_year`.
  - Without an official figure, progress uses the Bedonor figure with "Bedonor coverage only: not a national figure". Without an official figure for the baseline year, no path is drawn.
  - Targets are national. In S2, regions show the per-1,000 target only as a reference line.

**Build, freshness and corrections**
- **BR-16 Daily build.**
  - At `analytics.daily_build_time`, the build computes every figure as of 23:59 the previous day, Asia/Tashkent [00 §5.6 WR-7], from data committed at its start.
  - **Withheld:** a build that fails a check, or is not published by `analytics.build_deadline_time`, is withheld. The last good build stays with its own as-of date, and the section 9 alert goes out.
  - **Stale banner:** once the build shown is older than `analytics.max_build_age_hours`, counted from its as-of time, every screen shows "Figures are not up to date".
  - **Manual rebuild:** the `platform_analyst` may re-run the latest as-of date when no build is running. It follows the same checks.
- **BR-17 Point-in-time, flow and current figures.**
  - **Point-in-time** figures (registered donors, days of supply, need levels, coverage) are recorded by each build for its as-of date and never recomputed.
  - **Flow** figures (donations, active donors (statistic), requests, time to first pledge, mobile share, site-days) are recomputed for every provisional period.
  - **Current** panels ("Now, updated HH:MM") refresh every `analytics.current_refresh_minutes` outside the build. Their history comes from the builds.
- **BR-18 Provisional periods and restatements.**
  - A period is "Provisional" until `analytics.provisional_days` after it ends. This covers back-entry from paper [00 §5.3] DP-6, offline sync, `pledge.retro_claim_window_days`, `request.crediting_window_days` and `event.attribution_window_days`.
  - Later changes still enter the next build. If a change moves a final national or regional figure by more than `analytics.restatement_note_min_percent`, a restatement Task asks the `platform_analyst` for a dated note in the corrections log.
- **BR-19 Definitions versions.** A new version (definition change, a decided OD row, a changed counting rule) recomputes the history of the figures it touches. Screens show "Definitions version N from DD.MM.YYYY" and the series get a system annotation. Superseded builds keep their own version label.

**Privacy and access**
- **BR-20 Suppression** [00 §2.9 Cell-size suppression].
  - **Which counts:** counts of people and of person-linked events (donations, donors, requests, pledges) from 1 to K − 1, where K = `disclosure.min_cell_size_count` (GMA-03 BR-16), show "fewer than K". Zero shows 0.
  - **Derived figures:** a rate, share, median or percentile built on fewer than K units, or on a suppressed count, also shows "fewer than K".
  - **Secondary suppression:** the additive relationships of a build are regions to the nation; breakdown categories to their total; and months to quarters, quarters to years and months to year to date. When a relationship holds exactly one suppressed cell, its smallest other non-zero cell shows "hidden"; this repeats until no relationship holds exactly one.
  - **Check:** the build proves that no suppressed value can be recovered from these relationships; a failure withholds the build.
  - **Exempt:** organisational figures (centres, sites, stock quantities, days of supply, need levels) are not suppressed.
- **BR-21 Aggregates only.** No screen lists people, requests, donations or pledges, opens a record or offers a search, and ACC-07 refuses record-level requests ([00 §4.7 SG-11]). Besides the screens, the only output is the print (BR-23); files and feeds belong to ANA-03 and ANA-04.
- **BR-22 Role views** ([00 §4.6 M59], M34).
  - **National-scope roles** see every scope. Among them, only `platform_admin` sees site rows of stock.
  - **`regional_coordinator`** sees every figure for every region, except stock days, which it sees nationally and for its own region with site rows.
  - **`centre_admin`** sees every figure for every region, except stock days, which it sees nationally only.
  - **Need levels** per site are shown to every reader.
  - **Checks:** role and scope are checked at every view ([00 §4.7 SG-6]); out-of-scope cells show "Not in your scope". Only `platform_analyst` writes (BR-24 to BR-26).
- **BR-23 Print and links.**
  - "Print or save as PDF" renders the current screen with its suppression, the as-of date, the definitions version and "Recorded on Bedonor — not official national statistics". It carries a watermark with the viewer's name, role and the time ([00 §5.3] DP-5), and each print is audited.
  - "Copy link" shares the screen address; the person who opens it sees it only within their own rights.

**Inputs kept in ANA-01**
- **BR-24 Official reference figures.**
  - The `platform_analyst` records published official figures for comparison, with: the metric (donations, donations per 1,000, donors), scope, calendar year or month, value, issuing body, document title or number, publication date and an optional link.
  - A new figure for the same metric, scope and period replaces the old one, which stays in history.
  - Official figures are never added to or blended with Bedonor figures, and are shown as "Official: SOURCE".
- **BR-25 Annotations.**
  - The `platform_analyst` adds dated annotations to series: a date or range, a scope, and text in uz-Latn and ru of up to 300 characters with no personal data.
  - The system adds annotations for:
    - the go-live of each region's first connected centre;
    - definitions versions;
    - national alerts (CNT-03) and mass-casualty emergencies (CNT-05);
    - Donor Week days from the CFG-03 calendar (Presidential Resolution PP-348 (09.08.2022)).
- **BR-26 Holds.**
  - The `platform_analyst` marks one figure for one scope "Under review", with a reason category (data incident, definition query, source correction) and an end date no later than `analytics.hold_max_days`, renewable.
  - Every reader sees the mark, and readers of the build (PUB-09) receive the flag with the value. Holds never change values.
- **BR-27 Backfill and handover.**
  - When CFG-06 first enables ANA-01, `system` builds every as-of date since launch: flow figures from the ledger and audited transitions, and point-in-time figures from STK-01 history, STK-02 changes and account and profile history.
  - What cannot be rebuilt shows "Not available before DD.MM.YYYY".
  - RPT-01's interim national counters stay available until the `platform_analyst` records a reconciliation with them (OQ-4).
- **BR-28 Audit.** Prints, reference figures, annotations, holds, manual rebuilds and definitions versions write PRV-03 entries with actor, role, scope, time, and before and after values. Viewing aggregates is not a sensitive read.
- **BR-29 Display.** Numbers use the locale's grouping and decimal sign [03 §9]. Rates and shares show one decimal; durations show minutes below 120 minutes and hours to one decimal above that; days of supply show one decimal. Dates are DD.MM.YYYY and times use the 24-hour clock.

**Configurable parameters.** The `analytics.*` values are ANA-01 configuration, not rule-profile parameters or lifecycle timers. The names are proposed for [00 §7] ([00 §5.5 RF-2]) and are edited in CFG-03 under its BR-28 by `platform_admin`, with maker and checker. The `target.pp19.*` values are legal values from PP-19, proposed for [01] and edited in CFG-03 as legal changes with the act attached. Until CFG-03 lists them, they are seeded configuration [00 §2.15 Seeded configuration] (OQ-1).

| Parameter | Default | Range | Who can change |
|---|---|---|---|
| `analytics.daily_build_time` | 03:00 | 00:30-05:00 | `platform_admin` |
| `analytics.build_deadline_time` | 05:30 | After the build time and before PUB-09's `public_stats.refresh_local_time` | `platform_admin` |
| `analytics.max_build_age_hours` | 30, counted from the as-of time | 30-96, so the banner never shows before a normal build is due | `platform_admin` |
| `analytics.current_refresh_minutes` | 15 | 5-60 | `platform_admin` |
| `analytics.provisional_days` | 21 | 14-60, never shorter than the windows BR-18 lists | `platform_admin` |
| `analytics.restatement_note_min_percent` | 1 | 0.5-10 | `platform_admin` |
| `analytics.first_pledge_threshold_urgent_minutes` | 60 | 15-360 | `platform_admin` |
| `analytics.first_pledge_threshold_standard_hours` | 24 | 4-72 | `platform_admin` |
| `analytics.population_max_age_years` | 2 | 1-5 | `platform_admin` |
| `analytics.stock_incomplete_percent` | 50 | 10-90 | `platform_admin` |
| `analytics.hold_max_days` | 14 | 1-60 | `platform_admin` |
| `target.pp19.donations_per_1000_count` | 30 | Positive | `platform_admin` (legal change) |
| `target.pp19.donations_per_year_count` | 1 000 000 | Positive | `platform_admin` (legal change) |
| `target.pp19.donors_count` | 900 000 | Positive | `platform_admin` (legal change) |
| `target.pp19.mobile_collection_share_percent` | Not set until the Ministry confirms the reading (OQ-2) | 1-100 | `platform_admin` (legal change) |
| `target.pp19.target_year` | 2030 | Year | `platform_admin` (legal change) |
| `target.pp19.baseline_year` | 2025 | Year before the target year | `platform_admin` (legal change) |

Parameters read but not owned:
- `disclosure.min_cell_size_count` (GMA-03);
- `need_level.stale_after_hours` [02 §16.12];
- `request.reopen_window_hours` and `request.crediting_window_days` [02 §16.1];
- `pledge.retro_claim_window_days` [02 §16.2];
- `event.attribution_window_days` [02 §16.9];
- `public_stats.refresh_local_time` (PUB-09).

## 7. Data

### 7.1 Metric catalogue (definitions owned)

| Key | Metric | Rule | Kind | Scopes | Periods | Breakdowns | Suppressed |
|---|---|---|---|---|---|---|---|
| `donations` | Donations | BR-4, BR-5 | Flow | National, region | All | Type group, basis, replacement, setting | Yes |
| `donations_per_1000` | Donations per 1,000 | BR-6 | Flow rate | National (all regions; connected regions), region | R12, calendar year | — | Derived |
| `registered_donors` | Registered donors | BR-7 | Point-in-time | National, region | As-of date; month ends | — | Yes |
| `active_donors` | Active donors (statistic) | BR-8 | Flow window | National, region | R12, calendar year | With account; centre record only | Yes |
| `requests_live`, `requests_fulfilled` | Requests that went live; fulfilled | BR-9 | Flow | National, region | All | Urgency, replacement, origin | Yes |
| `request_outcomes` | Outcome mix; fulfilment rate | BR-9 | Flow | National, region | Month, quarter, year, YTD, R12 | Urgency, replacement | Yes; rate derived |
| `time_to_first_pledge` | Median; 90th percentile; share within threshold | BR-10 | Flow | National, region | R90, month, quarter, year, YTD | Urgency, replacement | Derived |
| `mobile_share` | Mobile collection share | BR-11 | Flow | National (measured), region | R12, month, quarter, year, YTD | — | Derived |
| `days_of_supply` | Days of supply | BR-12 | Current; point-in-time | National, region, site (BR-22) | Now; daily history | Product, group | No |
| `need_levels` | Need levels; site-days | BR-13 | Current; point-in-time; flow | Site; region and national counts | Now; daily history; R90, month, quarter, year | Group | No |
| `coverage` | Coverage | BR-14 | Point-in-time | National, region | As-of date | — | No |
| `pp19_progress` | PP-19 targets | BR-15 | Derived | National | Calendar year, R12 | — | Derived |

### 7.2 Owned records (no personal data)

| Record | Fields | Validation | Notes |
|---|---|---|---|
| Build | As-of date; started and finished times; status (section 5.4); definitions version; parameter values used (K, thresholds); check results; for each value: metric key, scope (national, region ISO code or site), period, breakdown, value, display form, provisional flag, hold flag | One `published` build per as-of date | Display forms: exact; "fewer than K"; "hidden"; "Not yet on Bedonor"; "Connected since"; "Not measured"; "Population incomplete"; "Population not set"; "Population of YYYY"; "Incomplete"; "Unknown"; "No indicator"; "Not available before"; "Under review" |
| Reference figure | Metric; scope; period; value; issuing body; document title or number; publication date; link; status; author; time | Value positive, rates up to one decimal; period not in the future; body and document required; link https only | BR-24 |
| Annotation | Date or range; scope; text uz-Latn and ru; origin (system or manual); author | Text up to 300 characters; refused if it contains a phone number, a 14-digit number or a document number pattern [03 §4] | BR-25; uz-Cyrl derived (LOC-02) |
| Hold | Metric; scope; reason category; start; end; status; author | End within `analytics.hold_max_days` | BR-26 |
| Corrections log entry | Date; metric; scope; period; old and new value; note in uz-Latn and ru; author | Note up to 500 characters, same pattern check | BR-18 |

### 7.3 Reference data read
- Regions, districts with their history, and population (value, reference year, source; V1) from SHD-01.
- Facility types and regions from CTR-01; centre go-live dates and system-of-record stances from ONB-01 and CTR-02; capability policy from CTR-05.
- Donation types and product families from SHD-03; hospital regions from HOS-01.
- Targets and the calendar from CFG-03; enablement dates for ANA-01 and per-region SCH-05 from CFG-06.
- Labels and definition texts in the four staff locales from LOC-03, seeded as definitions version 1.

## 8. Edge cases and error handling

| # | Scenario | Expected behaviour / business handling |
|---|---|---|
| E-1 | Region without a connected centre | Donations "Not yet on Bedonor", no rate; donors (profile region) and requests (hospital region) still shown |
| E-2 | Region goes live mid-period | Counts from the go-live date with "Connected since DD.MM.YYYY"; rates only for fully covered periods (BR-6) |
| E-3 | The region's only connected centre is suspended or closed | Coverage ends that day and is shown in the strip; its sites leave the stock aggregates and their levels show `need_level.unknown` [02 §9.1]; past donations stay |
| E-4 | Site `temporarily_closed` | Still counts for coverage; its levels show unknown as STK-02 sets them; its stock counts as stale once past `need_level.stale_after_hours` |
| E-5 | Population missing, or older than `analytics.population_max_age_years` | "Population not set" for the region and "Population incomplete" nationally, with a Task to `platform_admin`; or "Population of YYYY" |
| E-6 | Paper back-entry or offline mobile-session sync days later | Placed by collection date; quietly updates a provisional period; changes to a final period follow BR-18 |
| E-7 | Donation reversed, or an attendance outcome corrected after the period is final | The next build lowers the figure; restatement Task above the threshold; a corrections log entry |
| E-8 | Collection at 23:58 on 31 December, recorded offline with device time | Counted in the earlier year (Asia/Tashkent date [02 R-5], [00 §5.3] DP-9) |
| E-9 | Mobile session in Jizzax viloyati under a site in Samarqand viloyati | Counted in Jizzax viloyati (BR-5) |
| E-10 | SHD-01 moves a district to another region | Past records keep the region valid on their date; a system annotation is added; no history is rewritten |
| E-11 | Hospital missing a region, or the request transferred to another region's centre | Hospital region if known, otherwise the responsible centre's region with a data-quality item; a transfer changes nothing |
| E-12 | Fulfilment reversed within `request.reopen_window_hours`; an expired request fulfilled by late credits | Leaves the fulfilled count at the next build; counted on its fulfilment date (BR-9) |
| E-13 | Request went live with invitation pledges, is desk-authored, or was re-opened | Left out of the time to first pledge and counted separately; re-opening never changes the first go-live time |
| E-14 | Compassionate closure, takedown or `request.hidden_from_public` | Counted only in aggregates; never itemised; no public trace |
| E-15 | Duplicate requests merged | The closed duplicate is left out of the outcome mix; its pledges count on the surviving request |
| E-16 | Accounts merged, deleted or deceased | Registered donors change from that day; stored month ends are not rewritten; donations and active donors (statistic) keep the person through the centre record or the anonymised record (BR-8) |
| E-17 | Same person donates at two centres without an account, or is a foreigner without a PINFL | One person by PINFL, or by document number; unlinked duplicates count twice until DNR-01 or DNR-07 links them (noted in S8) |
| E-18 | Stock stale, or a site without a daily-issue baseline | Left out and listed; "Incomplete" or "Unknown" (BR-12) |
| E-19 | Private plasma centre, or another facility with no indicator or no recording | "No indicator"; anything it does record counts with its basis; S8 carries the coverage note (`OD-04`) |
| E-20 | Manual need level, active shortage declaration or national alert | Shown with the manual marker and expiry, or as a banner; no figure changes (BR-13) |
| E-21 | SCH-05 not enabled in a region for the whole period | Mobile share "Not measured"; the national share covers measured regions and says so |
| E-22 | Build fails a check, runs late, or a manual rebuild is requested during a build | Withheld; last good build and alert; the request is refused with "A build is running" |
| E-23 | Small counts in weekly or regional cells | "fewer than K" plus secondary "hidden"; derived ratios suppressed (BR-20) |
| E-24 | A hold expires, or the figure is corrected under it | The hold ends at its end date with a notice beforehand (section 9); values were never changed by it |
| E-25 | Two analysts edit the same reference figure | The first commit wins; the second sees "This item has changed; reload" [02 R-4] |
| E-26 | Reference figure for a future period, or annotation text with a phone number | Refused with the validation message |
| E-27 | `regional_coordinator` opens another region's stock; a role ends while a screen is open | "Not in your scope"; the next action is refused and the screen closes ([00 §4.7 SG-6]) |
| E-28 | `platform_analyst` asks for a list of records behind a figure | Refused; aggregates only (ACC-07 EC-29) |
| E-29 | Backfill finds no stock history before a date | "Not available before DD.MM.YYYY" for those figures (BR-27) |
| E-30 | An OD row is decided, for example `OD-03` | A definitions version recomputes history with an annotation (BR-19) |
| E-31 | Region searched as "Toshkent" | Toshkent shahri (UZ-TK) and Toshkent viloyati (UZ-TO) are always shown with full names and ISO codes |

## 9. Notifications and integrations

ANA-01 sends no message to donors or requesters. Staff notices contain no figures and no personal data, are transactional, sit outside the contact budget, and arrive in each recipient's staff language (LOC-01). They use the `personal` class as the floor for staff notices on linked channels, as OPS-02 does, and never carry health content [00 §5.1].

| Message | Trigger | Recipient | Class | T or B | Channels | Notes |
|---|---|---|---|---|---|---|
| Build withheld or late | BR-16 | Every `platform_analyst` and `platform_admin` | `personal` | T | Admin Portal notice; Telegram | As-of date, failed check, date of the last good build |
| Suppression check failed | BR-20 | Same, plus `compliance_officer` | `personal` | T | Admin Portal notice; Telegram | Names the relationship, never values |
| Hold ending | BR-26 | Hold author | `personal` | T | Admin Portal notice; Telegram | 24 hours before the end |
| Restatement Task | BR-18 | `platform_analyst` queue | — | — | Admin Portal Task | Not a message |
| Population Task | BR-6 | `platform_admin` | — | — | Admin Portal Task | Once per region and reference year |

**Reads:**
- the ledger and attendances (SHD-05, DNR-04), desk person records (DNR-01) and events (SHD-07, SCH-05);
- requests and pledges (SHD-04, RSP-03), and hospitals (HOS-01);
- accounts, profiles and merges (ACC-01, DPR-01, USR-02);
- the registry, centres and sites (CTR-01, CTR-02, ONB-01, ONB-03) and the capability policy (CTR-05);
- stock and need levels (STK-01, STK-02), and shortages and alerts (OUT-03, CNT-03, CNT-05);
- geography and population (SHD-01) and catalogues (SHD-03);
- targets, the calendar and parameters (CFG-03), enablement (CFG-06), K (GMA-03), and labels (LOC-03).

**Writes:** the audit trail (PRV-03) and notices (NTF-01).

**Read by:** PUB-09 (V2), ANA-02, ANA-03, ANA-04 (V2) and CTR-04 for regional headline figures (OQ-11). RPT-01 aligns its centre figures with section 7.1 (OQ-4).

## 10. Permissions and privacy

- Access follows section 3 and BR-22. Every staff role needs a second factor and an accepted undertaking ([00 §4.7 SG-4, SG-5]), and the kill switch overrides grants (SG-7).
- **Inputs:** ANA-01 reads personal data, including health data, in place. A donation record implies that a person was found fit to donate (Personal Data Law ZRU-547 (2019) Art. 25; Health Law 265-I Art. 45).
- **Outputs:** no output holds a person-level value, an identifier or free text about a person. Suppression (BR-20) and aggregates-only (BR-21) keep outputs anonymised statistics.

| Data | Personal? | Legal basis under ZRU-547; operator | Retention |
|---|---|---|---|
| Ledger, attendances, desk person records | Yes, health data | Read under the anonymised-statistics ground [00 §2.12 Legal basis] (ZRU-547 Art. 18, unverified, [00 §5.4] LC-6) and the purposes for which each record is held; the recording centres are operators of medical records and the platform processes them under the PRA-03 agreement (`OD-14` default) | Owners' schedules (PRV-04); Ministry of Health Regulation 2556 (registered 15.01.2014, amended 2016 and 2022) Art. 17 keeps centre records after an account deletion; ANA-01 copies nothing |
| Accounts, profiles, requests, pledges | Yes, personal data | Same statistics ground; the platform operator (`OD-14` default) | Owners' schedules; ANA-01 copies nothing |
| Builds, reference figures, annotations, holds, corrections | No: suppressed aggregates and organisational data | Not personal data | For the life of the platform, as statistical history |
| Staff names on audit entries and print watermarks | Staff data | Staff contract and undertaking (ACC-08, PRA-03) | PRV-03 periods |

- **Deletion:** an account deletion changes point-in-time figures from that day only. Stored month ends are statistics and are not rewritten.
- **Medical secrecy:** no figure is broken down by deferral, result, reaction or the donor's blood group. Closure reasons other than "Covered from stock" are never shown.
- **Audit:** BR-28.

## 11. Localization and regional notes
- Staff locales are uz-Latn (default), uz-Cyrl, ru and en (LOC-01). Labels and definitions come from LOC-03, with legal terms checked in CFG-04.
- "Active donors (statistic)" always carries its qualifier, so it is never confused with the paid "active" donor of Regulation 2556 Art. 1 ([00 §2.17], [01 §2.3]). "Faxriy" and "regular" are never used in metric names.
- Region names follow [03 §3] in each locale with ISO codes; Toshkent shahri and Toshkent viloyati are always distinct (E-31).
- Numbers use grouping spaces and decimal commas, dates are DD.MM.YYYY, and weeks start on Monday [03 §9] ([03 U11]). All times are Asia/Tashkent with no daylight saving.
- Annotations and notes are entered in uz-Latn and ru, and LOC-02 derives uz-Cyrl. Karakalpak is not a staff locale.
- Ramadan, summer and Donor Week change seasonal patterns. The system annotations (BR-25) let readers see them instead of mistaking them for trends.

## 12. Analytics and success metrics
- **Events:**
  - `ana_build_completed`: duration, status, failed check;
  - `ana_view`: role, screen, scope, period;
  - `ana_print`: role, screen;
  - `ana_reference_figure_saved`, `ana_hold_set`, `ana_hold_ended`, `ana_annotation_added`, `ana_rebuild_requested`;
  - `ana_restatement_task`: metric, change in percent.
- **KPIs:**
  - G1 to G5;
  - median build duration;
  - restatements per quarter (target: fewer than three national ones);
  - share of regions with population for the current reference year (target: 14 of 14);
  - share of stock-keeping sites left out as stale or without a baseline (falling);
  - weekly active readers by role.

## 13. Acceptance criteria

| AC | Covers | Given | When | Then |
|---|---|---|---|---|
| AC-1 | BR-1, G4 | PUB-09's snapshot and ANA-03's report are built from the ANA-01 build of 11.03.2028 | Both show donations for Navoiy viloyati, 2028 to date | Both equal ANA-01's value, including its display form |
| AC-2 | BR-2, BR-21 | Any reader | Opens any screen | No district, mahalla, centre, sex, age or donor blood-group breakdown and no record list is offered; "Region not recorded" appears only when unattributed records exist |
| AC-3 | BR-3 | As-of 15.03.2028; as-of 29.02.2028 | R12 is computed | 16.03.2027 to 15.03.2028; 01.03.2027 to 29.02.2028; no custom range control exists |
| AC-4 | BR-4 | Samarqand viloyati in November 2027 has a completed free whole-blood record, a paid plasma record, a record archived after an account deletion, an under-collected record, an autologous record, a verified self-report and a reversed record | The build runs | Donations = 3: the free whole-blood record, the paid plasma record and the archived record; the other four are not counted |
| AC-5 | BR-4 | A record flagged `excluded_from_counts` after a confirmed result | The build runs | It still counts; no figure changes |
| AC-6 | BR-5, E-9, E-10 | A mobile-session collection in Jizzax viloyati under a Samarqand site; a district later moved by SHD-01 | Builds run before and after the move | The collection counts in Jizzax viloyati; earlier records keep their original region; an annotation marks the change |
| AC-7 | BR-6 | A region with 42 400 donations in R12, population 4 000 000 for the current year and full coverage | The build runs | Rate 10,6 per 1,000 |
| AC-8 | BR-6, E-5 | One region lacks a population value; another's latest value is older than `analytics.population_max_age_years` | The build runs | The first shows "Population not set" and one Task goes to `platform_admin`; the national rate shows "Population incomplete"; the second shows its rate with "Population of YYYY" |
| AC-9 | BR-6, BR-14, E-1, E-2 | A region whose first connected centre went live on 10.05.2027, and a region with no connected centre | Builds as of 30.04.2028 and 09.05.2028 | First region: count with "Connected since 10.05.2027" and no rate, then the rate; second region: donations "Not yet on Bedonor", while its registered donors and requests show |
| AC-10 | BR-7, E-16 | Five accounts with donor profiles, in `account.active`, `account.locked`, `account.suspended`, `account.pending_deletion` and `account.merged` | The build for D runs | Registered donors = 2; a merge executed after D leaves D's stored value unchanged |
| AC-11 | BR-8, E-17 | A person without an account donated at two centres in R12 under one PINFL; a foreign donor without a PINFL donated twice under one passport number | The build runs | Two active donors, both "Centre record only", each in the region of their latest donation |
| AC-12 | BR-9, E-14, E-15 | 1 200 fulfilled, 300 partially fulfilled, 200 unfulfilled, 200 covered from stock and 100 duplicate-merged requests ended in the period; some of the unfulfilled closed with the compassionate closure | The build runs | The outcome mix totals 1 900; fulfilment rate 70,6%; no other closing reason, compassionate closure included, is itemised anywhere |
| AC-13 | BR-9, E-12 | A request fulfilled on 05.06.2027 and reversed within `request.reopen_window_hours`; another expired and fulfilled by a late credit on 20.06.2027 | The next builds run | The first leaves the fulfilled count; the second counts on 20.06.2027 |
| AC-14 | BR-10, E-13 | 400 urgent requests in the cohort, 300 with a first pledge within `analytics.first_pledge_threshold_urgent_minutes`; also one request with family pledges at go-live and one desk-authored | The build runs | Within-threshold share 75,0%; the other two appear only in their separate counts |
| AC-15 | BR-11, E-21 | CFG-06 enabled SCH-05 in Andijon viloyati on 15.03.2027 | Q1 and Q2 2027 are viewed | Q1 "Not measured"; Q2 shows the share; the national share says which regions it covers |
| AC-16 | BR-12, E-18 | A region with three stock-keeping sites, one stale, under the default `analytics.stock_incomplete_percent` | The supply panel refreshes | Days of supply come from two sites with "Stale: 1"; if a second site is stale or has no baseline ("No baseline: 1"), the aggregate shows "Incomplete"; with none left, "Unknown" |
| AC-17 | BR-13, E-19, E-20 | For O RhD positive, site A is critical and site B sufficient; site C belongs to a private plasma centre; a manual level is in force at A; a shortage declaration for O RhD negative is active | S3 opens | "1 critical, 1 sufficient" with both rows and A's manual marker and expiry; C shows "No indicator"; no regional colour exists; the declaration shows as a banner and no figure changes |
| AC-18 | BR-13 | A region with sites A and B; for O RhD positive, A was critical at 23:59 on 10 of the 30 days of June and B on none | Site-days for June are viewed | The region's critical share for O RhD positive is 16,7% (10 of 60 site-days) |
| AC-19 | BR-14, E-3, E-4 | A region's only connected centre is suspended on 01.08.2027; in another region the only site is `site.temporarily_closed` from the same day | Builds run | The first region's coverage ends on 01.08.2027 in the strip and S8, its sites leave the stock aggregates and July donations are unchanged; the second region keeps coverage and its site's levels show unknown |
| AC-20 | BR-15 | An official figure of 10,0 per 1,000 for 2025 and the default `target.pp19.donations_per_1000_count`, `target.pp19.baseline_year` and `target.pp19.target_year` | S7 opens in 2027 | Path value for 2027 = 18,0; status compared with the latest official figure; the coverage ratio is shown |
| AC-21 | BR-15 | No official figure for 2027, and later none for the baseline year either | S7 opens | The Bedonor figure shows with "Bedonor coverage only: not a national figure"; without the baseline figure no path is drawn; the mobile target is absent while unset |
| AC-22 | BR-16, E-22 | The build started at 03:00 on 12.03.2028 fails the suppression check | A reader opens S1 at 08:00 that day | S1 shows the build as of 10.03.2028 with that date and "Figures are not up to date", as it is older than `analytics.max_build_age_hours`; the alerts of section 9 were sent |
| AC-23 | BR-16, E-22 | A build is running | The analyst requests a rebuild | Refused with "A build is running"; when idle the rebuild runs the same checks |
| AC-24 | BR-17 | A merge executed today; donations for this month | Today's build runs | Last month's stored registered-donor value is unchanged; this month's donations are recomputed; the current panel shows "Now, updated HH:MM" |
| AC-25 | BR-18, E-6, E-7 | October 2027 is provisional until 21.11.2027 | Back-entries on 10.11.2027 and 25.11.2027 each change the national October figure by 2% | The first updates quietly; the second updates the figure and opens a restatement Task |
| AC-26 | BR-19, E-30 | `OD-03` is decided in a way that changes the donations definition | Definitions version 2 is published | History is recomputed; screens show "Definitions version 2 from DD.MM.YYYY"; an annotation is added; old builds keep version 1 |
| AC-27 | BR-20, E-23 | K = 10; one region has 7 requests fulfilled and the national total is shown | The build runs | That cell shows "fewer than 10", the smallest other non-zero region shows "hidden", the check passes, and no median over fewer than 10 requests is shown |
| AC-28 | BR-20 | Days of supply of 2,3 at one site | `platform_admin` views it | Shown exactly, without suppression |
| AC-29 | BR-22, E-27 | A `regional_coordinator` of Xorazm viloyati | Opens Buxoro viloyati; later the role ends while S6 is open | Donations and requests shown; stock days "Not in your scope"; Xorazm site rows shown; after the role ends the next action is refused and the screen closes |
| AC-30 | BR-22 | A `centre_admin` and a `platform_analyst` | Open S6 | The centre administrator sees national days of supply only; the analyst sees regional aggregates without site rows |
| AC-31 | BR-23 | Any reader | Prints S7 | The print carries the as-of date, version, "Recorded on Bedonor — not official national statistics" and the viewer's watermark; an audit entry is written; a copied link opened by a donor account is refused |
| AC-32 | BR-24, E-25, E-26 | The analyst enters 2026 donations for the nation with source details; another analyst saves at the same time; a 2029 figure is attempted in 2027 | Saving | The first save wins; the second sees "This item has changed; reload"; the future period is refused; a later figure replaces the first, which stays in history |
| AC-33 | BR-25, E-26 | The analyst types an annotation containing "+998 90 123 45 67" | Saving | Refused; a valid annotation shows on the series alongside system annotations for go-live and Donor Week |
| AC-34 | BR-26, E-24 | A hold on donations for Navoiy viloyati for 7 days | Readers and PUB-09 read the build | Everyone sees "Under review"; PUB-09 receives the flag; the author is told 24 hours before the end; values are unchanged |
| AC-35 | BR-27, E-29 | First enablement with stock history starting 01.12.2026 | Backfill runs | Flow figures from launch; days of supply before 01.12.2026 show "Not available before 01.12.2026"; RPT-01's interim national export stays available until the reconciliation is recorded |
| AC-36 | BR-28 | A print, a hold, a reference figure and a rebuild | Each completes | Each writes a PRV-03 entry with actor, role, scope, time, and before and after values |
| AC-37 | BR-29, E-8, E-31 | Locale ru; a collection at 23:58 on 31.12.2027 synced on 02.01.2028 | S4 opens | 2027 includes it; numbers read "1 234 567" and "10,6"; Toshkent shahri and Toshkent viloyati appear separately with ISO codes |
| AC-38 | BR-21, E-28 | A `platform_analyst` | Requests the records behind a figure | Refused; only aggregates exist |
| AC-39 | BR-9, E-11 | A request for a hospital without a region, and a request transferred after approval to a centre in another region | The build runs | The first counts in the responsible centre's region with a data-quality item in S8; the second stays in its hospital's region |

## 14. Open questions

Rows this PRD depends on [00 §5.5 RF-5]:

| Row | Behaviour that depends on it | Default assumed | Owner | How the PRD stays changeable |
|---|---|---|---|---|
| `OD-03` | Paid donations in the donations figure (BR-4) | In the ledger, excluded from leaderboards and Faxriy counts, shown with a 'paid' chip | Ministry / RBTC / product | Statistics count paid donations with a basis split; another decision is a definitions version (BR-19) |
| `OD-02` | Replacement split of donations (BR-4) | They are free donations and count; flagged for review | Ministry / RBTC | The flag is kept on records; the breakdown only |
| `OD-04` | "No indicator" and coverage notes (BR-13, BR-14) | Profile only; no request moderation, public need indicator, appeals or donor recruitment unless licensed for it | Ministry / RBTC | CTR-05 read at each build |
| `OD-13` | Record-system and engagement-layer labels (BR-14) | Record system for stations without a BECS and for hospital blood departments; engagement layer elsewhere | RBTC with each centre | Stance read per centre |
| `OD-14` | Operators in section 10 | Platform operates accounts, requests, pledges, recognition; centres operate medical records, deferrals, results; Telegram, SMS gateways, maps and OneID/MyID are processors | Legal | Section 10 table |
| [02 §17] OI-01, OI-17, OI-19 | Request windows (BR-9, BR-18); freshness window (BR-12); multicomponent counted once (BR-4) | [02 §16.1]; [02 §16.12]; rule C-3 | SHD-04 and others; STK-02; GAM-02 and GAM-06 | Parameters and definitions versions |
| [00 §6.2] PR-4 | Aggregate-only `platform_analyst` | Confirmed, as in ACC-07 | ACC-07, ANA-01 | — |
| [03 U13], [03 U3] | Replacement share and facility counts as context | Unverified; ANA-01 measures only credited replacement donations and reads CTR-01 entries, not counts | RBTC | Methodology text in S8 |

Product questions:

| # | Question | Recommended default | Owner |
|---|---|---|---|
| OQ-1 | Homes of the new names | `analytics.*` proposed for [00 §7] and added to CFG-03 BR-28; `target.pp19.*` proposed for a new section of [01] beside [01 §13], edited in CFG-03 as legal changes | Owners of 00 and 01; CFG-03 author |
| OQ-2 | How PP-19 should be read: is "donors" active donors; is the mobile target a share or an increase; are there yearly milestones? | Active donors (statistic); mobile target unset; straight-line path from 2025 | Ministry of Health with RBTC |
| OQ-3 | Should PUB-09 adopt this PRD's definitions? | Confirm PUB-09 BR-3 and BR-5. Change BR-4's active donors to persons (BR-8). PUB-09 reads holds and `analytics.provisional_days` instead of its own value | PUB-09 author |
| OQ-4 | How do RPT-01 and ANA-01 align? | RPT-01 uses section 7.1 at centre scope and retires its interim national counters after the BR-27 reconciliation | RPT-01 author |
| OQ-5 | What must STK-01 hold for BR-12? | Per site, product and group: available quantity, daily-issue baseline (or a group split) and timestamped history from launch | STK-01 author |
| OQ-6 | Ministry access | No viewer role at V1; prints and ANA-03 scheduled reports | Product with the Ministry of Health |
| OQ-7 | Cross-region stock for `centre_admin` and `regional_coordinator` | As BR-22 until HOS-05 (V2) decides inter-centre stock visibility | ACC-07 author with HOS-05 author |
| OQ-8 | Population source and timing | The official annual estimate by region, loaded in the first quarter through SHD-01 with its source (source unverified) | Product with legal |
| OQ-9 | Does mobile collection include fixed collection points away from the main site? | No: mobile sessions only | RBTC |
| OQ-10 | Legal ground for statistics computed from centre-operated records | As section 10 | Legal |
| OQ-11 | Should CTR-04's regional headline figures embed ANA-01's region view? | Yes | CTR-04 author |
| OQ-12 | Should build status become a machine in `02-lifecycles`? | No: a feature-local attribute | Owner of 02-lifecycles |
