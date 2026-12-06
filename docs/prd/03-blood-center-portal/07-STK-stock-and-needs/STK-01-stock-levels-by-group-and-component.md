# STK-01 — Stock levels by group and component

| Field | Value |
|---|---|
| Feature ID | STK-01 |
| Portal | Blood Center Portal |
| Area | Stock and Needs |
| Priority | MVP |
| Status | Draft |
| Depends on | ONB-03, SHD-03 |
| Related | STK-02 and RPT-01 depend on this feature, and from V1 STK-04, STK-05, CTR-03 and ANA-01; also ONB-01, ONB-02, ONB-04, ONB-05, ONB-06, CTR-01, CTR-02, CTR-05, ACC-05, ACC-06, ACC-07, CFG-03, CFG-06, MOD-01, RPT-05, NTF-01, NTF-03, PRV-02, PRV-03, PRA-03, LOC-01, LOC-02, LOC-03; V1: OUT-03, CTR-04, OPS-03, PRV-04, DEF-08, CFG-04, LOC-04; V2: HOS-05, RPT-04, PUB-09, ANA-04 |

## 1. Summary

STK-01 lets a centre record how much blood it holds, per site [00 §2.7 Site], product [00 §2.3 Component] and blood group, in four status buckets: untested or quarantine, available, reserved and issued. Every figure carries a mandatory count time; together they are the stock level of [00 §2.8 Stock level]. An average daily issue, configured per site, product and group as the demand baseline until real issue data exist, turns available units into days of supply [00 §2.8 Days of supply]. STK-01 keeps every count as history, reminds inventory staff before data go stale [00 §2.8 Stale stock data], accepts a file export from a centre's own system, tells ONB-03 whether a site being closed still holds stock, and hands the available figures and their freshness to STK-02, which publishes the only public derivative, the need level [00 §2.8 Need level]. Raw counts never leave staff surfaces [00 §4.6 M34 note]. Presidential Resolution PP-348 (09.08.2022) asks for live stock information [03 §1]; today qonber.uz shows per-facility counts of erythrocyte mass, frozen erythrocytes and "cryoprecipitate/albumin" by group with stock dates from July 2025 to October 2026 [03 §12], so freshness is the gap to close. STK-01 serves the inventory manager (`centre_inventory`, a role without a persona), the station director [00 P8], whose design cue is the freshness of every number, and the centre moderator [00 P6], who sees stock context beside requests. Reference practice (research): NHS Blood and Transplant publishes red-cell and platelet stock as days of stock per group on Monday, Wednesday and Friday against targets and a Green to Red status; eRaktKosh lists units by group and component with a "last updated" time but suffers stale rural data; DonorSearch and the Ukrainian UTCC publish a per-group need signal rather than counts; WellSky gives an at-a-glance product view (research nhs-give-blood §2.13, center-operations §2.9, matching-platforms §2.9, uzbekistan-context §2.7).

## 2. Goals and non-goals

**Goals**

- G1 Freshness: 60 days after a centre goes live, at 12:00 Asia/Tashkent on its working days, at least 90% of its stock-keeping sites have every tracked product counted within `need_level.stale_after_hours` [02 §16.12] (proposed target).
- G2 Containment: zero raw counts, days of supply or average daily issue on any public, donor, requester, hospital or partner surface, message, export or index, and none in any staff-bot message (checked at each release and quarterly).
- G3 Freshness shown: 100% of stock figures on staff surfaces carry their count time and age (BR-14).
- G4 Effort: median time from opening the form to saving a full update for a site with three tracked products under 3 minutes (proposed).
- G5 Onboarding: every opening site of a centre allowed to publish need levels goes live with a baseline (BR-22) or STK-02's manual level, or with CL-10 waived and its reason recorded (ONB-01 BR-11).
- G6 Clean closures: no site reaches `site.closed` through ONB-03 BR-13 while STK-01 shows stock held there (BR-29); zero exceptions in the audit.

**Non-goals** (owner in brackets)

- Need levels, their bands, manual levels and the one-tap level in the staff bot (STK-02).
- Expiry, shelf-life clocks and discards (STK-04, V1); unit identifiers, unit statuses, issue events and withdrawals (STK-05, DEF-07, V1); hospital orders and inter-centre stock visibility (HOS-05, V2).
- Shortage declarations and shortage appeals (OUT-03, V1, with CNT-03 and CNT-05); demand-based slot controls (SCH-02, V1).
- Reports and oversight: stock days in RPT-01; stale stock across centres (CTR-03, V1); regional views (CTR-04, V1); the national dashboard (ANA-01, V1); national accounting exports (RPT-04, V2).
- The product and group catalogue (SHD-03, CFG-03); sites and their closure (ONB-03), of which STK-01 only reports whether stock is still held (BR-29); capabilities (CTR-05); roles and scopes (ACC-07, ONB-04).
- BECS functions [00 §2.7 BECS]: manufacturing, labelling, crossmatch and issue stay in the centre's own system or on paper. Live connections to a BECS, or to the electronic blood-products accounting that Presidential Resolution PP-19 (20.01.2026) orders from 01.03.2027 [03 §1], are OPS-03 (V1), RPT-04 and HOS-05 (V2) matters; STK-01 never becomes a rival accounting system.

## 3. Users and roles

Rights follow [00 §4.6 M34]. Stock belongs to the site where it is kept (ACC-07 BR-8), so site-limited assignments see and change only their sites. Every centre role needs identity level 1, the role's current undertaking and a second factor (ACC-07 BR-6; [00 §4.7 SG-4, SG-5]), and scope is checked at the moment of every action (SG-6). A person with assignments at several centres works in one centre's context at a time (ACC-07 BR-12). "Full-rights users" below means `centre_inventory` and `centre_admin` whose scope covers the site.

| Actor | In STK-01 | Rights |
|---|---|---|
| `centre_inventory` | Sets up the site's stock settings; counts, enters and imports stock; corrects and voids updates in the window; adopts observed issue rates; clears stock before a permanent closure; receives reminders [00 role centre_inventory] | M34 full, own sites |
| `centre_admin` [00 P8] | As `centre_inventory` for the sites its assignment covers: the whole centre, or a site list under ONB-04 BR-1 (b); receives escalations, and the reminders of sites without inventory staff | M34 full |
| `centre_lab`, `centre_moderator` [00 P6], `centre_coordinator` | Read the board, settings and history of their sites, with authors shown by role; see the stock context panel in MOD-01 and, from V1, OUT-03 (BR-30) | M34 read |
| `regional_coordinator` (V1) | Reads the boards of centres in the viloyat through CTR-04 | M34 read |
| `platform_admin` [00 P9] | Reads any centre's board from its registry entry (CTR-01); changes the `stock.*` parameters through CFG-03 | M34 read |
| `platform_analyst` (V1) | Daily figures aggregated by region, product and group in ANA-01; no board | M34 read, aggregates only [00 §4.7 SG-11] |
| `centre_registrar`, `centre_nurse`, `centre_physician`, `platform_moderator`, `support_agent`, `super_admin`, `compliance_officer` | No STK-01 screen and no stock context panel, also when a `platform_moderator` approves a request on a centre's behalf (`OD-06`); `compliance_officer` reads the audit through PRV-03 | M34 none |
| `system` | Days of supply, freshness, daily figures, baselines, observed rates, the stock-held status, reminders | — |

Guests, donors, requesters, organisation leads and hospital department users [00 P1 to P5] never see STK-01 data; they see STK-02's need level where it is published.

## 4. User stories

1. As an inventory manager, I want to enter this morning's counts for all our products from the store register in one form, so that our need levels reflect today's shelves.
2. As an inventory manager, I want the current figure beside each field and a quick way to copy it, without being able to make old data look fresh by accident.
3. As a station director [00 P8], I want every number shown with the time it was counted, so that I never defend a three-day-old figure at the Ministry.
4. As a station director, I want to set the average daily issue per product and group from our issue journal, so that days of supply mean something before Bedonor has issue data of its own.
5. As an inventory manager at a centre with its own BECS, I want to upload its stock export, even when our spreadsheet saves it in Russian format, so that I do not type the same numbers twice.
6. As a centre moderator [00 P6], I want available units and days of supply for the requested component and groups beside a request, so that I can judge the situation and, from V1, propose a shortage declaration (OUT-03).
7. As a centre administrator, I want a collection point that keeps no blood to use the main building's stock, so that its venue page does not show "no current information" forever.
8. Unhappy: as an inventory manager, I want a staff-bot reminder before our need levels turn unknown, and a direct route to set a level by hand when I cannot count.
9. Unhappy: as an inventory manager who typed counts for the wrong site, I want to void the entry the same day with a note, so that wrong figures stop driving need levels.
10. Unhappy: as an inventory manager after an outage, I want to enter yesterday's paper count with its real count time, so that history is complete without making today's stock look fresh.
11. Unhappy: as one of two colleagues saving at the same moment, I want to be told that a newer count exists instead of silently overwriting it.
12. Unhappy: as a station director closing a collection point for good, I want to see which products still show stock there, so that no units are left on a site that becomes read-only.

## 5. How it works

### 5.1 Entry points

- The Blood Center Portal menu item "Stock" (zaxira / запасы), shown to roles with M34 rights where BR-1 holds; it opens S1 on the user's sites in the current working context.
- ONB-01 checklist item CL-10 "Stock baseline" and the ONB-03 BR-7 activation warning, which link to S4 and S2 for the site concerned.
- Staff-bot reminders, staff portal inbox items (NTF-01 BR-25) and portal Tasks (BR-23) with "Update stock" (S2) and "Set need levels" (STK-02).
- ONB-03's daily Task for a site whose permanent closure waits on stock (ONB-03 BR-13 (d)), which opens S1 with the stock-held list (BR-29).
- The stock context panel in the MOD-01 inbox and, from V1, in the OUT-03 declaration draft, linking to S1 (BR-30).
- A centre's registry entry in the Admin Portal (CTR-01), read-only for `platform_admin`; from V1, CTR-03 and CTR-04.

### 5.2 Main flow

1. During onboarding (`centre.onboarding`) a full-rights user opens S4 for each opening site in `site.draft`: states where its stock is kept (BR-6) and picks the tracked products (BR-4), the recorded buckets (BR-5) and, where known, product variants (BR-9). This is the stock granularity that ONB-05 leaves to STK-01 (ONB-05 Q-7).
2. They enter the average daily issue per tracked product and group from the centre's issue journal (BR-7).
3. They count the store and save a first update in S2 (BR-10 to BR-13). Once every tracked product has a fresh count and every average daily issue is set, the site has a baseline (BR-22) and CL-10 counts it as done.
4. After go-live the site counts on its own rhythm, typically each working morning. S2 lists the tracked products in catalogue order, the eight groups in the order of SHD-03 BR-22 (O−, O+, A−, A+, B−, B+, AB−, AB+) and the recorded buckets. Fields start empty; the current value and its count time appear in grey beside each, with "Copy current values" per product.
5. On "Save" the system validates (BR-11 to BR-17), stores an immutable update, makes it current for each included product unless it is an earlier record (BR-13, BR-14), computes days of supply (BR-15) and signals STK-02, which recomputes the site's need levels [02 §14.1].
6. S1 shows the user's sites: groups by tracked products, available units and days of supply per cell, the other buckets on demand, each product's count time and age, STK-02's level per group and stale marks.
7. Without a new count, the staff bot, the staff portal inbox and a Task remind inventory staff `need_level.stale_reminder_hours` after the oldest current count, inside opening hours (BR-23); at `need_level.stale_after_hours` STK-02 shows `need_level.unknown` [02 §14.1.1] and the `centre_admin`s covering the site are told.
8. Readers take what they need (BR-25): STK-02 the available figures and freshness; MOD-01 the context panel; RPT-01 the daily figures behind stock days (BR-24); ONB-03 the stock-held status (BR-29); from V1 CTR-03, CTR-04, ANA-01, STK-04 and STK-05.

### 5.3 Alternative flows

- **A1 Import.** In S5 the user downloads the site's template, or uses the centre's export in the same columns, uploads it, reviews the preview and commits it before the preview expires. One file gives one update per site, all or nothing (BR-20).
- **A2 Paper back-entry.** After an outage the user enters a paper count with channel "From paper", its original count time, the register reference and who counted; it becomes current only if no newer count exists (BR-13, BR-18).
- **A3 Correct or void.** Within `stock.correction_window_hours` of entry a full-rights user corrects an update or voids it with a note; after a void, the previous valid count is current again (BR-19).
- **A4 Stock kept elsewhere.** A collection point that sends all its blood to the main building is linked to it in S4; it has no lines of its own and readers use the source's figures (BR-6).
- **A5 Engagement-layer centre.** A centre that keeps its own BECS [00 §2.7 Engagement layer] (`OD-13`) usually records only `available` and imports a daily export; the rules are the same.
- **A6 Observed issue rate.** When the `issued` bucket has enough coverage, S4 shows observed rates beside the configured ones and a Task invites a review; adopting them is a person's choice (BR-8).
- **A7 Cannot count.** The reminder's "Set need levels" link opens STK-02's manual level, valid for `need_level.manual_valid_hours` [02 §16.12]; it keeps the published signal current while the counts stay stale internally [02 §14.1.2 inv. 2].
- **A8 Site temporarily closed.** Counts may continue for the internal record and to move stock out; reminders pause and STK-02 shows `need_level.unknown` [02 §9.2.1].
- **A9 Permanent closure.** When a `centre_admin` schedules a permanent closure (ONB-03 BR-13), S1 shows "Closing on DATE" with the products still holding stock. Staff move the units to another site, which counts them when they are shelved there (BR-10), and save a final count of zeros at the closing site, or remove a product with BR-4's tick. Once STK-01 shows "No stock held" (BR-29), ONB-03 can close the site; until then ONB-03's Task reaches `centre_inventory` every morning.

### 5.4 States and transitions

STK-01 owns no lifecycle machine [02 §2.1] and adds no state or transition [00 §5.5 RF-3]. Updates are immutable records; "current", "earlier record", "corrected", "correction" and "void" are derived labels (BR-13, BR-14, BR-19), and the stock-held statuses of BR-29 are derived reports; none of them is a lifecycle state. STK-01 reads these states:

| State read | Settings and entry | Reminders | What readers receive |
|---|---|---|---|
| `site.draft` in `centre.onboarding` or `centre.active` | Allowed, for the baseline | None | Baseline status for CL-10; nothing is published |
| `site.active` in `centre.active` | Allowed | BR-23 | Everything of BR-25 |
| `site.temporarily_closed` | Allowed, as the internal record and to move stock out (ONB-03 BR-11 (d)) | Paused, the stale notice included; an open Task stays open; when the site reopens, a due reminder goes at its first opening | Figures flagged "site temporarily closed"; STK-02 shows `need_level.unknown` [02 §15.4] |
| `site.closed`, `site.archived` | Refused; history read-only | Stopped; Task closed | Nothing current; STK-01 and STK-02 stop publishing the site (ONB-03 BR-13 (e)); history kept (BR-26) |
| `centre.suspended` | Read-only, as for all staff (ACC-07 BR-17) | Stopped | Figures flagged "centre suspended"; STK-02 shows `need_level.unknown` [02 §15.4] |
| `centre.closed` | No access for former staff | Stopped | Nothing current; history kept (BR-26) |

A closure through ONB-03 BR-13 waits for "No stock held" (BR-29); a closure caused by `centre: → closed` [02 §15.4] does not, and the last figures stay in history. A site re-opened within `site.reopen_window_days` [02 §16.7] (ONB-03 BR-14) keeps its settings and history; its products are stale until counted. A linked site (BR-6) follows its own state for settings, entry and reminders, and its readers follow BR-6 for the state of its source. The need-level states `need_level.unknown`, `need_level.sufficient`, `need_level.needed` and `need_level.critical` belong to STK-02; S1 only displays them.

### 5.5 Screens and key UI elements

- **S1 Stock board.** A site selector over the sites of the current working context in the user's scope (ACC-07 BR-12), with "All sites in scope" when the user covers more than one. Per site: name and number; "Stock kept at SITE" for linked sites; "Closing on DATE" with the stock-held list while a permanent closure is scheduled (BR-29); a freshness line ("2 of 3 products counted within the last N hours", N being `need_level.stale_after_hours`); a table with the eight groups as rows and tracked products as columns, each cell showing available units and days of supply in the user's number format ("12 · 4,0 kun" in uz-Latn, "12 · 4.0 days" in en; LOC-01 BR-16), or "—" with the reason when days cannot be computed (BR-15); a toggle for the other buckets. Each product header shows its count time and age ("24.10.2026 08:10, 3 h ago"); a stale product is hatched and labelled "Stale", never marked by colour alone. A last column shows STK-02's level per group with its time, or "—" when STK-02 does not answer. The all-sites view adds a total per product (BR-14). Actions for full-rights users: "Update stock", "Import", "Settings", "Print count sheet"; for every M34 role: "History" and read-only settings. Loading shows placeholder rows. Empty state: "Stock is not set up for this site", with "Set up stock" for full-rights users. Error: "Stock could not load. Try again."; an old view is never presented as current.
- **S2 Update stock.** Site; count time (now by default, always entered and shown in Asia/Tashkent whatever the device's time zone; "Counted earlier" opens a picker within BR-13, and a time before a product's current count shows the earlier-record notice of BR-13); channel (portal by default; "From paper" adds the register reference and "Counted by"); one block per tracked product with its variant (BR-9), eight rows and one field per recorded bucket, the current value and time in grey, and "Copy current values" and "Leave this product out" per block (BR-12). Errors sit at the field; warnings (BR-16) need a tick. On failure: "Not saved, try again", with the typed values kept [00 §5.3 DP-1]. S2 works at phone width, so it can be used in a phone browser over mobile data.
- **S3 History.** Per site and product: a timeline (count time, entered time, channel, author, values per group and bucket, labels) and a chart of available units and days of supply per group over 30 or 90 days. Full-rights users see authors by name and can filter by author; read roles see the role only. Inside the window: "Correct" and "Void" (BR-19). "Export CSV" for full-rights users (BR-26).
- **S4 Stock settings.** "Where is this site's stock kept?" (BR-6); tracked products with their variants (BR-4, BR-9); recorded buckets (BR-5); the average daily issue grid with source and date and, when available, the observed-rate panel with "Use observed values" and "Keep configured values" (BR-7, BR-8); the baseline status with missing items (BR-22). Read-only for read roles.
- **S5 Import.** "Download template" per site, as CSV or XLSX; upload of a file (BR-20); a validation report by row, column and reason in the user's language; a preview per site with warnings to tick and the time the preview expires; "Commit import" or "Discard".
- **S6 Count sheet.** A printable sheet per site: tracked products by group with a blank box per recorded bucket, the site number, date and time lines, "Counted by" and signature lines, print time and the printout watermark [00 §5.3 DP-5]. It holds no personal data.
- **Stock context panel** (placed by MOD-01 and, from V1, OUT-03; BR-30). For the site concerned: available units and days of supply of the products of the requested component (SHD-03 §7.3) for the accepted groups (all eight for `any`), each with its count time; "Stale" once a count's age reaches `need_level.stale_after_hours`; "Stock kept at SITE" for a linked site; a link to S1. MOD-01 owns its "convert to appeal" link.
- **Staff-bot message.** The site and its stale products with their count times and ages, never a figure (BR-3); buttons "Update stock" (opens S2 in the browser after sign-in) and "Set need levels" (STK-02).

## 6. Business rules

**Availability and scope**

- **BR-1 Capability.** STK-01 works for a site only while the CTR-05 capability "publish stock and need levels" [00 §2.7 Capability policy] holds for it. Following ONB-03 BR-4 (f), a department site takes the stricter of its centre's facility-type row and the `hospital_blood_department` row, and other sites take the centre's facility type, as the CTR-05 seed sets them. Under the `OD-04` default a private plasma centre has no stock screens. The capability is checked when a save, import commit, correction or void commits. When it is withdrawn, entry, import and reminders stop at once while settings and history stay readable, and BR-29 reports the site as "Not managed"; when it returns, everything resumes as it was [00 §4.7 SG-7]. STK-01 has no CFG-06 switch of its own; publication switches belong to STK-02.
- **BR-2 Centre and site states.** Settings and entry follow section 5.4. They are allowed in `site.draft`, `site.active` and `site.temporarily_closed` while the centre is in `centre.onboarding` or `centre.active`; in `site.temporarily_closed` they also let staff move stock out (ONB-03 BR-11 (d)). Otherwise they are refused with "Stock cannot be changed: SITE is closed" or "Stock cannot be changed: the centre is suspended", and former staff of a `centre.closed` centre have no access (ACC-07 BR-17; [02 §15.4]). States are checked when the save commits [02 §1.6 R-4]. A draft site's stock data are discarded with the draft (ONB-03 BR-14 (c)) or with a withdrawn onboarding (ONB-01 BR-16).
- **BR-3 Internal only.** Counts, days of supply, average daily issue, settings and history appear only on the staff surfaces of section 3 and inside RPT-01, CTR-03, CTR-04 and ANA-01 within their rights. They never reach public, donor, requester, hospital, organisation or partner surfaces, messages to such people, regional channels, share images, search indexes, public statistics (PUB-09) or open data (ANA-04) [00 §4.6 M34 note]. Staff-bot messages name products, count times and ages only, never a figure, because staff chats sit on personal phones. STK-02's need level is the only published derivative. Staff of one centre never see another centre's figures; HOS-05 (V2) owns any inter-centre visibility.

**Settings**

- **BR-4 Tracked products.** Per site, a full-rights user chooses the tracked products among SHD-03 products in force that belong to a component (SHD-03 §7.4; the seed, version 1, at launch): P-RBC, P-RBC-WSH, P-RBC-FRZ, P-WB, P-PLT, P-FFP, P-CRYO and P-GRN. Albumin (P-ALB) and immunoglobulin (P-IG) are plasma-derived medicinal products without a group (SHD-03 BR-14) and are not tracked, because stock is expressed in components [00 §2.3 Component] (question 9); autologous donation is never stocked (SHD-03 BR-10).
  - Adding a product starts a tracking period: the product is "not yet counted" until an update includes it.
  - Removing a product whose current figures are not all zero needs the tick "These units are no longer stored here"; its history stays.
  - A product tracked again starts a new tracking period: counts from before its removal stay in history and never become current again.
- **BR-5 Recorded buckets.** `available` is always recorded. `untested_or_quarantine` (default on), `reserved` (default off) and `issued` (default off) are switched per site and apply from the next update; history keeps the earlier values.
- **BR-6 Stock kept at another site.** A site may state that its stock is kept at another site of the same centre (default "Here").
  - Both sites must hold the BR-1 capability. The source must record its own stock ("Here") and be in `site.draft`, `site.active` or `site.temporarily_closed`. A source cannot be linked, and a linked site cannot be a source (no chains).
  - A linked site has no tracked products, average daily issue, updates or reminders. S1 shows it as "Stock kept at SITE", its baseline is the source's (BR-22), and readers receive the source's figures for it, flagged "stock source not yet open" while the source is in `site.draft` and "stock source temporarily closed" while it is in `site.temporarily_closed`; STK-02 derives its levels from them (question 4).
  - Linking a site that has its own lines needs the tick "Stop recording stock here", and its history stays. Unlinking returns the site to "Here" with nothing tracked.
  - When the source reaches `site.closed` or its draft is discarded (ONB-03 BR-14 (c)), the link ends: the linked site returns to "Here" with nothing tracked, and the `centre_admin`s covering it get a Task.
- **BR-7 Average daily issue.** For each tracked product and group, the average daily issue is the number of units issued per calendar day, weekends and holidays included. It is set per group because STK-02's bands are in days of supply per group [02 §14.1] (question 8). Values run from 0.0 to 999.9 with one decimal, shown with the locale's decimal sign (LOC-01 BR-16), and 0.0 means "no regular issue". The value is required for the baseline (BR-22). A change takes effect at its save time, is never back-dated, and is kept with its source ("configured", or "observed" with the window dates), author and time. Past figures keep the value in force at their reference time (BR-15).
- **BR-8 Observed issue rate.** Where `issued` is recorded:
  - An update with `issued` filled covers the period from the count time of the update it was based on (BR-17) to its own count time. The period counts only while both updates are non-void and in the same tracking period (BR-4).
  - Per product and group, over the covered periods that end within the last `stock.observed_issue_window_days`: observed rate = the sum of `issued` ÷ covered days, where covered days are the periods' elapsed hours ÷ 24; the rate is rounded to one decimal.
  - When covered days reach `stock.observed_issue_min_days`, S4 shows the observed rate beside the configured one and one Task opens for the site's full-rights users. Only a person adopts it ("Use observed values" per product, audited) or keeps the configured values; either closes the Task, and the next Task opens no sooner than `stock.observed_issue_window_days` later. The system never changes the rate by itself. From V1, STK-05 issue events may supply the observed rate under the same rule.
- **BR-9 Product variant.** For a product whose SHD-03 entry has variants (seed: P-RBC in CPD, CPDA-1 or additive solution; P-PLT standard, or extended with pathogen reduction or bacterial screening; new variants come only from CFG-03, SHD-03 BR-4), the site sets the variant it stocks. The default, and the value for a site that stocks several variants of the product, is `unknown`. Every stock line stores the variant set at the site at its count time, which gives each line the variant that SHD-03 open question 6 asks for without asking at every count; a change applies from the next update. STK-01 computes nothing from it. STK-04 (V1) reads it for shelf lives, `unknown` taking the shortest (SHD-03 BR-14; CNF-52, owner RBTC); splitting one line by variant is question 10.

**Counting and entry**

- **BR-10 Buckets.** Units are counted where they are physically stored at the count time, under their labelled or provisional group:
  - `untested_or_quarantine`: prepared units not yet released, awaiting laboratory results or held in plasma quarantine (`quarantine.plasma.enabled` [01 §9.2], CNF-48, `OD-10`);
  - `available`: released, in date and not reserved; the only bucket need levels read [02 §14.1.2 inv. 1];
  - `reserved`: released units set aside for a named hospital order or patient and still in the store; no patient reference is recorded;
  - `issued`: units issued for clinical use (to a hospital, including the hospital of a department site) since the count the update is based on (BR-17). This is a period figure, not a snapshot.

  Transfers to another site of the same centre or to another centre are not issued: the units leave the sender's buckets and enter the receiver's when shelved, and the sender counts units in transit until then. Units returned unused by a hospital enter `available` again once re-released, and `issued` is never reduced for them. Units collected at a mobile session are counted where they are stored, never on a mobile unit, because every stock figure belongs to exactly one site [02 §9.2.3 inv. 2]. Discarded and expired units are in no bucket; STK-04 (V1) records discards.
- **BR-11 Values.** Every value is a whole number of units [00 §2.3 Unit] from 0 to 99 999; spaces between thousands are ignored (LOC-01 BR-19). Decimals, negatives, volumes (millilitres, litres) and blanks in required fields are refused. There is no "unknown group" in stock.
- **BR-12 Composition of an update.** An update covers one site, one count time and one or more tracked products. Each included product has all eight groups. `available` is always required, and `untested_or_quarantine` and `reserved` are required where the site records them. `issued` is optional: it is filled for all eight groups of a product or left blank for all ("Fill issued for every group or leave it blank"), a blank meaning "not recorded this time". It is not asked for a product's first count in a tracking period or in an earlier record (BR-13). A product left out keeps its current figures and count time.
- **BR-13 Count time.** Every update carries a count time to the minute in Asia/Tashkent [01 §1.4 R-DATE-01], entered and shown in that zone whatever the device's time zone; by default it is the save time.
  - It may be set earlier, down to `stock.backentry_max_days` before now. A time more than `stock.future_tolerance_minutes` ahead of the server clock is refused.
  - A second non-void update of the same site and product with the same count time is refused: "A count for this time exists; correct it instead". A correction under BR-19 is not a second update.
  - An update whose count time is earlier than a product's current count is an **earlier record** for that product. S2 says so before saving: "Older than the current count of PRODUCT (TIME): it will be kept in history only". It is kept in history and counts in the daily figures of its day (BR-24), but never becomes current and changes neither freshness nor need levels.
  - A back-dated update newer than the current count becomes current even when it is already stale (BR-14).
- **BR-14 Current figures and freshness.** For each site and product, the current figures are those of the non-void update, among the updates of the product's tracking period that include it, with the latest count time, as last corrected (BR-19). The product's "last updated" time is that count time, never the entry time [00 §2.8 Stock level]. A product is stale once the age of its count reaches `need_level.stale_after_hours` [02 §16.12]; a product not yet counted in its tracking period is stale. Every stock figure on a staff surface shows its count time and age. The all-sites view totals each product over the sites in scope that record "Here" and track it, adds the units of fresh lines only, states "N of M sites included" per product and shows the oldest count time among the included lines.
- **BR-15 Days of supply.** Days of supply = available units ÷ average daily issue, rounded down to one decimal. This is how STK-01 reads the inventory's "counts or days of supply": units are entered and days derived (question 2).
  - They are not computed when the average daily issue is not set (`adi_not_set`) or is 0.0 (`no_regular_issue`), and readers receive the reason.
  - The average daily issue used is the one in force at the figure's reference time: now for current figures, the count time for history rows, 23:59 for daily figures (BR-24).
  - Totals divide summed available units by the summed average daily issue of the same fresh lines; lines whose average daily issue is not set are left out of both sums. When the summed average daily issue is 0.0, the total shows "—" with `no_regular_issue`.
- **BR-16 Plausibility.** Two warnings each need a tick before saving and never block:
  - **Large change:** an `available` value differs from the figure the update is based on by more than `stock.change_warning_percent` of that figure and by at least `stock.change_warning_min_units` units ("Large change for B+ red cells: 40 → 4. Check before saving.");
  - **Nothing changed:** every value of every included product equals the figure it is based on ("Nothing changed since DATE TIME. I counted the stock and it is unchanged.").

  The ticks are stored with the update. The warnings are not raised for an earlier record or a product's first count in a tracking period; for a correction they compare the corrected values with the values they replace.
- **BR-17 Concurrency.** A save carries, for each included product, the current update it was based on. If the current figures of any of those products changed in the meantime (a newer count, a correction or a void), the save is refused with "Someone changed this count at TIME. Review it, then save again"; the newer figures are shown and the typed values kept. The first committed change wins [02 §1.6 R-4]. A form submitted twice (a double tap or a browser retry) creates one update, and the repeat is answered "Already saved at TIME".
- **BR-18 Paper back-entry.** With channel "From paper" the user records the register reference (1 to 50 characters), the original count time and who counted: a staff member of the centre (by default the user), or "Not on Bedonor" with a position of 2 to 60 characters and no name. The update is flagged "entered from paper" [00 §5.3 DP-6, DP-9], and BR-13 decides whether it becomes current. Stock is not a record of the RPT-05 close-out, which reconciles attendances and collections, and Bedonor cannot know of a paper count before it is entered; so, as an exception to DP-6, pending stock back-entry never blocks a close-out (question 11).
- **BR-19 Corrections and voids.** Within `stock.correction_window_hours` of the original entry time, a full-rights user in scope may:
  - **correct** an update: the form opens with its values; the site, count time and included products cannot change, and BR-11, BR-12 and BR-16 apply to the new values. Saving creates a correction with a note of 10 to 300 characters that supersedes the original, and both stay in history labelled "corrected" and "correction";
  - **void** an update entered for the wrong site, product or time, with a note. It is labelled "void" and kept, with any corrections of it. For each of its products, the non-void update with the next latest count time in the tracking period becomes current again, which can make the product stale at once.

  If the update was current, STK-02 recomputes. When someone other than the author corrects or voids an update, the author is told (section 9). A void cannot be undone: the right values are entered as a new update, which may reuse the voided count time (BR-13). After the window an update cannot change, and a new count replaces it. An import is corrected or voided one site update at a time.
- **BR-20 Import.** A full-rights user uploads a file for sites in their scope; S5 offers a template per site (section 7.6).
  - **File:** CSV or XLSX (never .xls or a macro-enabled workbook) of at most 2 000 data rows and 1 MB, with the template's header row. A CSV file may be UTF-8, with or without a byte-order mark, or Windows-1251, the default of Russian-language spreadsheet software, separated by commas or semicolons as the header row shows; a file readable in neither encoding is refused.
  - **Mapping:** products map by SHD-03 code, or by name or short name in any locale after LOC-02 transliteration and case folding, and "cryoprecipitate/albumin" maps to P-CRYO (SHD-03 E-39); groups map by the synonyms of SHD-03 BR-21. Albumin, immunoglobulin, autologous and unmapped values are row errors.
  - **Values:** cells are read as values, never as formulas, and a cell holding an error value is a row error. Unit cells accept digits with spaces between thousands ("1 200"); a comma or point in a unit cell is a row error. Count times are DD.MM.YYYY HH:MM, YYYY-MM-DD HH:MM or a spreadsheet date-time, in Asia/Tashkent; any other form, month-first included, is a row error (LOC-01 BR-19).
  - **Site rules:** each site has exactly one count time in the file and follows BR-11 to BR-13 as a manual update does. These are also errors: a product not tracked at the site ("Add PRODUCT to the site's tracked products first"); a linked site (BR-6); a site outside the uploader's scope, of another centre or in a state that refuses entry (BR-2); a duplicate site, product and group.
  - **All or nothing:** any error rejects the whole file with a report by row. A valid file shows a preview per site with the BR-16 warnings to tick; the uploader commits it as one update per site with channel "Import".
  - **Commit:** BR-1, BR-2, BR-13, BR-17, BR-21 and BR-27 are checked again at commit. If any site fails, for example because it received a newer count after the preview, nothing is committed, the report names the site, and the file must be previewed again.
  - **Expiry and deletion:** a preview not committed within `stock.import_preview_valid_hours` is discarded. The file is deleted when the import is committed, discarded or expired; the audit keeps its name, size, checksum, row count and outcome.
- **BR-21 Catalogue.** Every line stores the SHD-03 product code and the version in force at its count time (SHD-03 BR-3). A product closed in CFG-03 cannot be newly tracked. Where it is already tracked, it shows "(no longer offered)" and stays countable so that its stock runs down to zero (SHD-03 BR-27), which STK-01 reads as the "existing references run on" of CFG-03 BR-15; it leaves the tracked list once a current update shows zero in every recorded bucket other than `issued`. If the catalogue cannot load, S2 and S5 use the last loaded version, and nothing shows as saved until the commit is confirmed (SHD-03 BR-31).

**Baseline, reminders and readers**

- **BR-22 Baseline.** A site has a baseline in either of two cases. It may be linked (BR-6) to a source that has one. Otherwise, at least one product is tracked, every tracked product and group has an average daily issue (0.0 allowed), and every tracked product has a current count younger than `need_level.stale_after_hours`. S4 lists what is missing. ONB-01 CL-10 (where STK-02's manual level is the alternative) and the ONB-03 BR-7 activation warning read this status. Because counts age, a baseline reached in onboarding lapses if go-live comes later than the freshness window: CL-10 returns to "In progress" and S4 shows "Count again before go-live".
- **BR-23 Reminders.**
  - **Due:** the reminder falls due when the oldest current count of a tracked product reaches `need_level.stale_reminder_hours`, or when a product not yet counted has been tracked that long, counted from the later of the start of its tracking period and the site's activation. One Task then opens for the site unless one is already open. "Stock count due" goes to every `centre_inventory` whose `role_assignment.active` assignment covers the site or, if none does, to the `centre_admin`s whose assignments cover it.
  - **Timing:** staff-bot messages and inbox items that would fall outside the site's opening hours (ONB-02) or on a non-working day of the holiday calendar (CFG-03 BR-22) carry a not-before time of the next opening (NTF-01 BR-2). Tasks appear at once.
  - **Repeat and escalation:** while the Task is open, the reminder repeats every `stock.stale_repeat_hours`, inside opening hours. When a tracked product turns stale, the `centre_admin`s covering the site are told once per stale episode, which runs from the first stale product until every tracked product is fresh again.
  - **Delivery:** messages go to the staff bot and the staff portal inbox (NTF-01 BR-13, BR-25); staff without a linked staff-bot chat get the inbox item and the Task. NTF-01 drops a message whose addressee no longer covers the site at send time.
  - **End:** the Task closes when every tracked product has a current count younger than `need_level.stale_reminder_hours`. It also closes when the site closes or is linked, the centre leaves `centre.active`, or BR-1 stops STK-01. Reminders and the stale notice pause while the site is `site.temporarily_closed`; when it reopens with a reminder due, the reminder goes at its first opening, and a stale episode still open then is notified once. None are sent for `site.draft`.
- **BR-24 Daily figures.** For each site, tracked product, group and calendar day, from the start of the product's tracking period:
  - the daily figure comes from the non-void update, as last corrected, with the latest count time at or before 23:59 Asia/Tashkent of that day, earlier records included, and carries that count time;
  - it is "missing" when no such update exists in the tracking period or its count is at least `need_level.stale_after_hours` old at 23:59, and "closed" when the site was in `site.temporarily_closed` at 23:59;
  - its days of supply use the average daily issue in force at 23:59 (BR-15);
  - a back-entry, correction or void recomputes the daily figures it touches, so a day's figure can change until `stock.backentry_max_days` plus `stock.correction_window_hours` have passed; readers always take the recomputed value.

  Stock days, the KPI of [00 §2.16 KPI] that RPT-01 and ANA-01 use, are the average days of supply of the daily figures that have days of supply, reported with the share of days missing, closed or without days of supply.
- **BR-25 Readers.** STK-01 provides, per site, product and group: the current buckets, count time, stale flag, variant, the average daily issue in force, days of supply or the reason they are absent, the channel, the site's stock source with its flags (BR-6), the state flags of section 5.4 and the baseline status (BR-22). It also provides the daily figures (BR-24) and, per site, the stock-held status (BR-29). It signals STK-02 on every update, correction and void, and on every change of tracked products, average daily issue or stock source; a signal STK-02 does not acknowledge is repeated until it does, and the saved update stands meanwhile. STK-01 sets no need level, declares no shortage and sends nothing to donors, requesters or the public [02 §14.1.2 inv. 4; 02 §14.2.2 inv. 1].
- **BR-26 History, export and retention.** Updates, corrections, voids and changes to settings and the average daily issue are kept with author, role, channel and times. Notes and paper references must not name a donor or patient; one that holds a run of nine or more digits, such as a phone number or PINFL, needs the tick "This names no donor or patient". Full-rights users export a site's history for a period as CSV with counts, times, channel, labels, notes, paper references and the author's role, never names; a text cell that begins with =, +, - or @ is prefixed with an apostrophe so that a spreadsheet never runs it. History is kept for `stock.history_retention_months`, aligned with the retention of other records under Ministry of Health Regulation 2556 (registered 15.01.2014, amended 2016 and 2022) Art. 17 [03 §1]. It is then reduced to monthly figures per site, product and group (average, lowest and highest available units and days of supply); PRV-04 (V1) confirms the schedule. When a staff account is deleted (ACC-06), its records show the role only.
- **BR-27 Safeguards and audit.** Every write checks at commit the role, its site scope, the working context (ACC-07 BR-12), the current undertaking and the BR-1 capability [00 §4.7 SG-5, SG-6, SG-7]. PRV-03 records every update, correction, void, import (with file metadata and outcome), export, settings change, adoption or dismissal of observed rates and change of stock source, with actor, role, scope, channel and time [00 §4.7 SG-13]. Reads are not audited, because stock holds no personal data beyond staff authorship. `platform_admin` cannot write stock, and nobody acts on a centre's behalf in STK-01.
- **BR-28 V1 sources.** From V1, a site that records units in STK-05 may have updates generated from unit statuses (channel "Units", owned by STK-05). They follow BR-10 to BR-17 and BR-21 to BR-26. STK-04 adds expiry and discards without changing these buckets.
- **BR-29 Stock held, for permanent closure.** STK-01 reports for each site, for ONB-03 BR-13 (d):
  - **"No stock held"** when the site keeps its stock at another site (BR-6), tracks no product, or has for every tracked product a fresh current count (BR-14) showing zero for every group in `available` and, where recorded, `untested_or_quarantine` and `reserved`;
  - **"Stock held"** otherwise, listing each product with a non-zero figure, a stale count or no count in its tracking period;
  - **"Not managed"** while BR-1 does not hold for the site; the last figures stay in history, and ONB-03 treats the site as holding no stock in Bedonor (question 12).

  `issued` never counts. The status recomputes on every update, correction, void and settings change. ONB-03 reads it and sends its daily Task; STK-01 sends no closure message of its own. Staff clear the status by moving units to another site, which counts them when shelved (BR-10), and saving a final count of zeros, or by removing a product with BR-4's tick.
- **BR-30 Stock context panel.** MOD-01 and, from V1, OUT-03 place the panel of section 5.5 only for viewers with M34 rights over the site concerned; everyone else sees no panel, including a `platform_moderator` approving a request on a centre's behalf (`OD-06`). The site concerned is the request's donation site (ONB-03 BR-10), read through its source when it is linked (BR-6), and for an OUT-03 draft each site the draft covers. The panel shows figures with their count times and never blocks, proposes or triggers a moderation decision or a shortage declaration [02 §14.2.2 inv. 1].

**Configurable parameters.** The `stock.*` parameters are new and proposed for [02 §16.12] under [00 §5.5 RF-2] (question 1). They are seeded at deployment; a `platform_admin` changes them through CFG-03 as product parameters within the ranges shown (CFG-03 BR-28), with a second `platform_admin` as checker (CFG-03 BR-4). A change applies to saves and timers from its approval, never to records already stored.

| Parameter | Default | Who can change (range) |
|---|---|---|
| `stock.backentry_max_days` | 7 | `platform_admin` (1-30) |
| `stock.future_tolerance_minutes` | 5 | `platform_admin` (0-30) |
| `stock.correction_window_hours` | 24, from the original entry | `platform_admin` (1-168) |
| `stock.change_warning_percent` | 50 | `platform_admin` (10-500) |
| `stock.change_warning_min_units` | 10 | `platform_admin` (1-1 000) |
| `stock.stale_repeat_hours` | 24 | `platform_admin` (12-72) |
| `stock.observed_issue_window_days` | 56 | `platform_admin` (28-180) |
| `stock.observed_issue_min_days` | 28 | `platform_admin` (14 up to the window) |
| `stock.import_preview_valid_hours` | 24 | `platform_admin` (1-72) |
| `stock.history_retention_months` | 60, aligned with Regulation 2556 Art. 17 | `platform_admin` after the `compliance_officer`'s recorded agreement (proposed); PRV-04 from V1 (60-120) |

Read, not owned: `need_level.stale_after_hours`, `need_level.stale_reminder_hours` and `need_level.manual_valid_hours` [02 §16.12] (STK-02; [02 §17 OI-17]); `site.reopen_window_days` [02 §16.7]; `quarantine.plasma.enabled` [01 §9.2]; `shelf_life.*` [01 §11], only through STK-04 (V1). The per-site settings of BR-4 to BR-9 are changed in S4 by full-rights users.

## 7. Data

No field holds health data. The only personal data are staff references (section 10). Every field below is visible to the M34 roles whose scope covers the site (section 3) unless its notes say otherwise, and none leaves staff surfaces (BR-3).

### 7.1 Site stock settings

| Field | Type | Required | Validation / allowed values | Notes |
|---|---|---|---|---|
| Site | ONB-03 site | Yes | A site of the centre; BR-1, BR-2 | Organisation data |
| Stock kept at | "Here" or a site | Yes | Default "Here"; BR-6 | |
| Tracked products | SHD-03 product codes | Unless linked | BR-4 | Shown in catalogue order |
| Tracked since | Date-time per tracked product | System | Set when the product is added; BR-4 | Starts the tracking period |
| Product variant | Code per tracked product that has variants | No | The SHD-03 variants of the product (seed working keys: P-RBC `cpd`, `cpda1`, `additive_solution`; P-PLT `standard`, `extended`) or `unknown`; default `unknown` | Copied onto each stock line (BR-9) |
| Recorded buckets | Set | Yes | `available` always; others per BR-5 | |
| Changed by, at | Staff reference; date-time | System | — | Audit (BR-27); name visible to full-rights users |

### 7.2 Average daily issue

| Field | Type | Required | Validation / allowed values | Notes |
|---|---|---|---|---|
| Site, product, group | References | Yes | A tracked product; one of the eight group codes (SHD-03 §7.5) | |
| Average daily issue | Decimal, one place | For the baseline | 0.0 to 999.9 units per calendar day | 0.0 = no regular issue |
| Source | `configured` or `observed` | Yes | `observed` only by adoption (BR-8), with the window dates | |
| Effective from; entered by | Date-time; staff reference | System | The save time, never back-dated | History kept (BR-26) |

### 7.3 Stock update

| Field | Type | Required | Validation / allowed values | Notes |
|---|---|---|---|---|
| Update ID | Identifier | System | Unique | Shown in history |
| Site | ONB-03 site | Yes | BR-2 | Never changes |
| Count time | Date-time, Asia/Tashkent, to the minute | Yes | BR-13 | The "last updated" time |
| Entered at | Date-time | System | — | Starts the correction window |
| Channel | `portal`, `paper`, `import`; `units` from V1 | Yes | BR-18, BR-20, BR-28 | |
| Paper reference | Text of 1 to 50 characters | With `paper` | BR-18; no donor or patient named | |
| Counted by | Staff reference, or "Not on Bedonor" with a position of 2 to 60 characters | With `paper` | BR-18 | Name visible to full-rights users; never a name for "Not on Bedonor" |
| Entered by | Staff reference with role | System | — | Name visible to full-rights users; role only for read roles and in exports |
| Based on | One update per included product | System | BR-17 | Also delimits the `issued` period (BR-8, BR-10) |
| Warning ticks | Large change; nothing changed | When raised | BR-16 | |
| Labels | Earlier record, corrected, correction, void; "current" is derived per product | System | BR-13, BR-14, BR-19 | Not lifecycle states |
| Note; link | Text of 10 to 300 characters; the corrected or voided update | When correcting or voiding | BR-19; no donor or patient named | |
| Import metadata | File name, size, checksum, row count; preview expiry; outcome (committed, discarded, expired, rejected) | With `import` | BR-20 | The file itself is deleted |

### 7.4 Stock line (one per included product and group)

| Field | Type | Required | Validation / allowed values | Notes |
|---|---|---|---|---|
| Product | SHD-03 code and version | Yes | BR-4, BR-21 | |
| Variant | Code | Where the product has variants | The site's setting at the count time (BR-9) | Read by STK-04 (V1) |
| Group | Group code | Yes | `o_neg`, `o_pos`, `a_neg`, `a_pos`, `b_neg`, `b_pos`, `ab_neg`, `ab_pos` (SHD-03 §7.5) | Never `any` or unknown |
| Untested or quarantine | Integer | Where recorded | 0 to 99 999 | |
| Available | Integer | Yes | 0 to 99 999 | Read by STK-02 |
| Reserved | Integer | Where recorded | 0 to 99 999 | No patient reference |
| Issued since the count it is based on | Integer | No; all eight groups or none | 0 to 99 999; not asked under BR-12 | A period figure |

### 7.5 Derived values

| Value | Form | Rule |
|---|---|---|
| Days of supply | Decimal with one place, or absent with `adi_not_set` or `no_regular_issue` | BR-15 |
| Stale flag; age | Yes/no; hours | BR-14 |
| Daily figure | Buckets, count time and status (figure, missing or closed) per site, product, group and date | BR-24 |
| Baseline status | Yes/no, with the missing items | BR-22 |
| Observed issue rate | Decimal, with covered days | BR-8 |
| Stock-held status | No stock held; stock held, with the products; not managed | BR-29 |

### 7.6 Import template

| Column | Content | Required |
|---|---|---|
| `site` | The site number printed on paper forms (for example R123456-02, ONB-03 BR-1) | Yes |
| `count_time` | DD.MM.YYYY HH:MM or YYYY-MM-DD HH:MM in Asia/Tashkent, or a spreadsheet date-time | Yes; one per site per file |
| `product` | SHD-03 code, name or short name | Yes |
| `group` | SHD-03 group code or synonym | Yes |
| `available` | Integer | Yes |
| `untested_or_quarantine`, `reserved` | Integer | Where the site records them; otherwise empty |
| `issued` | Integer | Optional; all eight groups of a product or none |

A header row with these names is required; the template's second sheet (XLSX) or a separate help file (CSV) explains each column in the user's language.

**Reference data:** SHD-03 products, variants, components and groups with their synonyms (§7.3 to §7.5); ONB-03 sites with their numbers, kinds and states; ONB-02 opening hours; the CFG-03 holiday calendar; CTR-05 capabilities; LOC-01 notation and number formats; ACC-07 roles, scopes and working context.

## 8. Edge cases and error handling

| # | Scenario | Expected behaviour / business handling |
|---|---|---|
| E-1 | Two users save the same site and product at once | The first commit wins; the second is refused, shown the newer figures and keeps its typed values (BR-17) |
| E-2 | A form is submitted twice (double tap, browser retry) | One update; the repeat gets "Already saved at TIME" (BR-17) |
| E-3 | Device clock ahead; count time in the future | Checked against the server clock in Asia/Tashkent and refused beyond `stock.future_tolerance_minutes` (BR-13) |
| E-4 | Yesterday's paper count entered after today's count | An earlier record: history and that day's daily figure only, no `issued`; today's count stays current (BR-12, BR-13, BR-24) |
| E-5 | A paper count older than `stock.backentry_max_days` | Refused: "Too old to enter; keep it in the register" (BR-13) |
| E-6 | The same count time entered twice (paper and portal) | The second is refused; the first is corrected instead (BR-13) |
| E-7 | Counts typed for the wrong site | Voided within the window; the previous count is current again and may be stale at once (BR-19) |
| E-8 | An error found after the correction window | Unchanged; the next count replaces it and history keeps both (BR-19) |
| E-9 | Available drops from 40 to 4 | Large-change warning with a tick; saved (BR-16) |
| E-10 | Every value copied unchanged | The "Nothing changed" tick is required; its share is a KPI (BR-16, section 12) |
| E-11 | Only platelets recounted at noon | A partial update; the other products keep their count times (BR-12, BR-14) |
| E-12 | Some groups left blank in an included product | Refused at the field: "Enter 0 if there are no units" (BR-12) |
| E-13 | Units whose group is provisional or unconfirmed | Counted under the provisional group; there is no unknown group (BR-10, BR-11) |
| E-14 | A register that counts plasma in litres | Units only [00 §2.3 Unit]; the centre converts by its bag size, and volumes are refused, also in imports (BR-11) |
| E-15 | Units sent to the department site and not yet shelved | Counted by the sender until the receiver counts them; transfers are never issued (BR-10) |
| E-16 | Two sites count the same units | No automatic de-duplication: totals show the sum and history shows both counts; the sites correct within the window (BR-10, BR-19) |
| E-17 | A collection point keeps no blood | Linked to the stocking site; it has no lines or reminders of its own (BR-6) |
| E-18 | The source of a link closes, or a chain is attempted | The link ends with a Task to the `centre_admin`s; linking a source, or linking to a linked site, is refused (BR-6) |
| E-19 | Average daily issue missing or 0.0 | Days shown as "—" with the reason, which readers also receive; a missing value keeps the baseline incomplete (BR-7, BR-15, BR-22) |
| E-20 | Average daily issue changed in the middle of the day | Current days recompute at once; history rows keep their own (BR-7, BR-15) |
| E-21 | Observed rate far from the configured one | Shown side by side; never switched automatically (BR-8) |
| E-22 | Import row for a product the site does not track | The whole file is rejected with the row report (BR-20) |
| E-23 | Import with "Криопреципитат/альбумин", "первая отрицательная" or "I−" | Mapped to P-CRYO and O−; "albumin" alone is a row error (BR-20) |
| E-24 | Import naming a site outside the uploader's scope, of another centre or linked | The whole file is rejected (BR-20; [00 §4.7 SG-6]) |
| E-25 | A manual count saved between preview and commit | Nothing is committed; the report names the site; preview again (BR-17, BR-20) |
| E-26 | Malformed file: unreadable encoding, missing header, more than 2 000 rows or 1 MB, two count times for one site, error cells, a macro-enabled workbook | Rejected with the reason; nothing stored (BR-20) |
| E-27 | A tracked product closes in the catalogue | Shown "(no longer offered)" and countable until all zero, then it leaves the list; it cannot be added elsewhere (BR-21) |
| E-28 | The catalogue cannot load | Last loaded version; "not saved" until the commit is confirmed (BR-21) |
| E-29 | Site temporarily closed | Counts allowed for the record and to move stock out; reminders paused; STK-02 shows unknown (BR-2, BR-23) |
| E-30 | Site closed or centre suspended while a form is open | Save refused at commit with the reason (BR-2) |
| E-31 | Capability withdrawn, for example after a facility type change | Entry, import and reminders stop; history stays readable; everything resumes when restored (BR-1) |
| E-32 | Role ended, scope narrowed or a new undertaking not yet accepted while a form is open | Save refused at commit; access blocked until the undertaking is accepted (BR-27) |
| E-33 | No `centre_inventory` covers the site; a staff member to be reminded has no linked staff-bot chat | Reminders go to the covering `centre_admin`s; unlinked staff get the inbox item and the Task (BR-23) |
| E-34 | Reminder due on a Sunday or on Navro'z [03 §10] | Sent at the next opening; STK-02 still turns unknown at `need_level.stale_after_hours` (BR-23) |
| E-35 | Nobody can count before the data go stale | The reminder offers STK-02's manual level; counts stay stale internally (A7) |
| E-36 | Staff inflate or deflate counts to steer need levels | Every write is audited with its author; large-change warnings; history can be filtered by author; manual levels need STK-02's reason codes; CTR-03 (V1) adds data-quality views (BR-16, BR-26, BR-27) |
| E-37 | Very large quarantine stock at the Republican Blood Transfusion Center | Up to 99 999 per line; more is refused (BR-11) |
| E-38 | Counts at 23:58 and at 00:01 the next day | The first day's daily figure uses 23:58 (BR-24) |
| E-39 | Engagement-layer centre with its own BECS (`OD-13`) | May record `available` only and import; the same rules apply (A5) |
| E-40 | Locale number formats ("1 200", "4,5", "4.5") | S2 ignores spaces in units and accepts a point or comma in the average daily issue (LOC-01 BR-19); imports accept "1 200" in unit cells (BR-11, BR-20) |
| E-41 | Go-live with CL-10 waived | The site goes live with `need_level.unknown` (ONB-01); reminders start at `site.active` (BR-23) |
| E-42 | Onboarding withdrawn, or a draft site discarded | The draft's stock settings and counts are discarded with it (BR-2) |
| E-43 | The inventory manager's account is deleted | Their records show the role only; audit follows PRV-03 (BR-26) |
| E-44 | A closed site is re-opened in error | Settings and history return; every product is stale until counted; reminders restart (section 5.4, BR-23) |
| E-45 | A permanent closure is scheduled while the site still records units | ONB-03 waits and sends its Task each morning; the units are moved, the receiving site counts them when shelved, and a zero count at the closing site gives "No stock held" (BR-29) |
| E-46 | A closing site tracks a product never counted, or its last all-zero count is stale | "Stock held" until a fresh zero count is saved or the product is removed with the tick (BR-4, BR-29) |
| E-47 | A centre closed through CTR-02 while its sites record stock | Its sites close by the cascade without the stock check [02 §15.4]; the last figures stay in history (section 5.4) |
| E-48 | Capability withdrawn from a site whose closure is scheduled | "Not managed"; ONB-03 does not wait on stock (BR-29, question 12) |
| E-49 | A link's source is still a draft, its draft is discarded, or it is temporarily closed | Draft: figures flagged "stock source not yet open"; discarded: the link ends with a Task; temporarily closed: figures flagged, and STK-02 follows question 4 (BR-6) |
| E-50 | A removed product is tracked again | A new tracking period: "not yet counted", and old counts never become current (BR-4) |
| E-51 | After an outage the newest count available is a four-day-old paper count | It becomes current but stale; need levels stay unknown until a fresh count (BR-13, BR-14) |
| E-52 | A user picks a count time before the current count without meaning to | S2 says the count will be kept in history only before saving (BR-13) |
| E-53 | `issued` filled for some groups of a product only | Refused: "Fill issued for every group or leave it blank" (BR-12) |
| E-54 | Units returned unused by a hospital | Back in `available` once re-released; `issued` is not reduced (BR-10) |
| E-55 | An update voided by mistake | Entered again as a new update, which may reuse the voided count time (BR-13, BR-19) |
| E-56 | A staff member works at two centres, and a reminder concerns the other centre | The link asks to switch working context; each centre's figures appear only in its own context (BR-27; ACC-07 BR-12) |
| E-57 | A `platform_moderator` approves a request on a centre's behalf at night (`OD-06`) | No stock context panel is shown (BR-30) |
| E-58 | A CSV saved by Russian-language spreadsheet software: Windows-1251, semicolons, "1 200" | Accepted and mapped (BR-20) |
| E-59 | A previewed import is never committed | Discarded after `stock.import_preview_valid_hours`; the file is deleted (BR-20) |
| E-60 | A note or paper reference begins with "=" | Stored as typed; neutralised in the CSV export (BR-26) |
| E-61 | Onboarding counts go stale before go-live | The baseline lapses and CL-10 returns to "In progress"; no reminders while the site is a draft (BR-22, BR-23) |
| E-62 | STK-02 is unavailable when an update saves | The update stays saved; the signal repeats until acknowledged; S1 shows STK-02's last level with its own time (BR-25) |
| E-63 | A site stocks red cells in both CPDA-1 and additive solution | Variant `unknown`, which takes the shortest shelf life from V1 (BR-9) |
| E-64 | Every line in a total has an average daily issue of 0.0 | The total shows "—" with `no_regular_issue` (BR-15) |
| E-65 | A device set to another time zone | Count times are entered and shown in Asia/Tashkent (BR-13) |
| E-66 | A site was temporarily closed for part of a reporting period | Those days are "closed", left out of stock days and reported in the missing share (BR-24) |
| E-67 | A late paper count or a correction changes a past day | The daily figure is recomputed; RPT-01 and ANA-01 read the new value (BR-24) |
| E-68 | A compromised or disgruntled account voids or floods updates | Each write is audited; authors are told of others' corrections and voids; a `centre_admin` reviews S3 by author and ends the account's sessions through ACC-05 (BR-19, BR-27) |

**Degraded connection and paper fallback** [00 §5.3]

| Step | Degraded | Offline or platform unavailable | Paper fallback | Back-entry and reconciliation |
|---|---|---|---|---|
| Count and enter stock (S2) | Pages are slow; nothing shows as saved until confirmed, and the typed values stay in the open form (DP-1); S2 also works in a phone browser over mobile data | Not recorded in Bedonor; on mobile data the staff bot still delivers reminders and STK-02's one-tap level (DP-4) | The centre's own stock register, or the S6 count sheet printed in advance (DP-5) | "From paper" with the original count time, reference and counter, within `stock.backentry_max_days`; current only if newest (BR-13, BR-18; DP-6, DP-9) |
| Import a file (S5) | The upload may time out; nothing is committed until confirmed | Not possible | The export file the centre keeps | Re-imported later with its own count times; BR-17 decides what becomes current |
| Correct or void (S3) | As for S2 | Not possible | A note in the register | Within the window; after it, a new count (BR-19) |
| Read stock context (S1, panel) | The last loaded view, with its load time and every count time; never shown as live | Not available; published need levels keep STK-02's freshness rules | The store register, by phone | None needed |
| Receive reminders | Delivered when Telegram reaches the staff member; the inbox item waits in the portal | Sent after recovery if still due | — | The Task stays open until a fresh count (BR-23) |
| Settings and average daily issue (S4) | As for S2 | Not possible | — | Entered online; takes effect at save time, never back-dated (BR-7) |
| Clear stock before a permanent closure (BR-29) | The status shown with its time | ONB-03 keeps waiting; the closure does not run on an unconfirmed status | The final zero count in the register | The zero count is entered from paper; the status recomputes and ONB-03 closes the site at the next check |

Stock figures never gate a donor-safety step, so DP-2 does not apply, and no ledger credit or donor message depends on them (DP-8).

## 9. Notifications and integrations

Every STK-01 message goes to staff and is transactional (T), sent through NTF-01 with NTF-03 templates in the addressee's `staff_language` (LOC-01 BR-3). Messages name no donor or patient and carry no figure (BR-3). They travel by staff bot (ONB-06) and the staff portal inbox (NTF-01 BR-13, BR-25), with a portal Task where the table says so; their keys allow neither SMS nor email. Their class is `personal`: the content is internal operational data with no health information about anyone and must never reach a public channel [00 §5.1]. STK-01 sends nothing to donors, requesters or the public [02 §14.1.2 inv. 4].

| Message | Trigger | Recipient | Class | T or B | Channels | Timing and throttling | Content |
|---|---|---|---|---|---|---|---|
| Stock count due | BR-23 due | `centre_inventory` covering the site, else the `centre_admin`s covering it | `personal` | T | Staff bot, staff portal inbox; Task | Inside the site's opening hours, else at the next opening; once per Task | Site, stale products, count times and ages; "Update stock", "Set need levels" |
| Stock count still due | The Task still open after `stock.stale_repeat_hours` | As above | `personal` | T | Staff bot, staff portal inbox | Every `stock.stale_repeat_hours`, opening hours only; stops when the Task closes | Same |
| Stock data stale | A tracked product reaches `need_level.stale_after_hours` | `centre_admin`s covering the site and the staff the Task went to | `personal` | T | Staff bot, staff portal inbox | Once per stale episode; opening hours only; paused while the site is temporarily closed | "Need levels for SITE now show 'no current information'" |
| Your count was corrected or voided | BR-19 by another user | The original author, while their assignment still covers the site | `personal` | T | Staff bot, staff portal inbox | At commit, inside opening hours | Site, count time, the other user's role, the note |
| Stock source ended | BR-6 | `centre_admin`s covering the linked site | `personal` | T | Staff portal inbox, staff bot; Task | At commit | Linked site, former source, "Set up stock or link another site" |
| Observed issue rates ready | BR-8 | Full-rights users of the site | `personal` | T | Staff portal inbox; Task | One open Task per site; the next no sooner than `stock.observed_issue_window_days` after it closes | Products and covered days |

NTF-01 drops any of these messages when the addressee no longer covers the site at send time (NTF-01 BR-13), and the suspension, deletion and death cascades override them ([00 §5.1 MS-6]). The closure Task of ONB-03 BR-13 (d) is ONB-03's message; STK-01 only supplies the stock-held list (BR-29).

**Calls:** SHD-03, CFG-03, ONB-02, ONB-03, CTR-05, ACC-07, ONB-04, STK-02 (levels shown on S1), NTF-01, NTF-03, ONB-06, PRV-03, LOC-01, LOC-02. **Called by:** STK-02, ONB-01 (CL-10), ONB-03 (BR-7, BR-13), MOD-01, RPT-01; from V1 OUT-03, CTR-03, CTR-04, ANA-01, STK-04, STK-05; from V2 HOS-05. **Outside systems:** file import only at MVP; connections to a centre's BECS belong to OPS-03 (V1).

## 10. Permissions and privacy

- **Rights** are those of section 3 ([00 §4.6 M34] and its note; ACC-07 BR-8 for site scope; ACC-07 BR-12 for the working context). Safeguards: second factor and undertaking [00 §4.7 SG-4, SG-5], scope at every action (SG-6), the capability policy above every role (SG-7), aggregates only for analysts (SG-11) and audit (SG-13).
- **Data, legal basis and operators** [00 §5.4 LC-8], under `OD-14`:

| Data | Class | Legal basis | Operator | Retention |
|---|---|---|---|---|
| Stock counts, variants, average daily issue, settings, history | Organisation operational data; neither personal nor health data | The platform agreement accepted by the centre's authorised signatory (PRA-03) | Centre for the content; platform for storage and for STK-02's derived publication | `stock.history_retention_months`, then monthly figures (BR-26) |
| Staff identities on updates, Tasks and audit entries; "Counted by" | Personal, ordinary | Staff undertaking and platform agreement: a contract ground of Personal Data Law ZRU-547 (2019) Art. 18, as the research reports it (unverified; owner: legal) | Platform (`OD-14`: the platform operates accounts) | As the record; PRV-03 for audit; the role only after account deletion (BR-26); a counter "Not on Bedonor" is stored as a position, never a name |
| Uploaded import files and previews | Organisation data | As for stock counts | Centre | Deleted at commit, discard or expiry of the preview (BR-20) |

- **No health data.** Counts by group describe products, never people. Reserved counts carry no patient reference, notes and paper references must not name a donor or patient (BR-26), and the figures stay internal, so the medical secrecy of Health Law 265-I Art. 45 is not engaged and no consent is needed. Printouts follow the minimum-data and watermark rule of PRV-02 [00 §5.3 DP-5].
- **Audit:** as BR-27. The CSV export is audited and neutralises spreadsheet formulas (BR-26).

## 11. Localization and regional notes

- Working labels (proposed; final through LOC-03 and, from V1, CFG-04): Stock (zaxira / запасы); Untested or quarantine (tekshirilmagan yoki karantinda / не исследовано или на карантине); Available (berishga tayyor / доступно к выдаче); Reserved (band qilingan / зарезервировано); Issued since the last count (oxirgi sanoqdan beri berilgan / выдано с прошлого подсчёта); Days of supply (zaxira kunlari / дни запаса) [00 §2.8]; Average daily issue (o'rtacha kunlik berish / среднесуточная выдача); Count time (sanash vaqti / время подсчёта); Stale (eskirgan / устарело); "Update stock" ("Zaxirani yangilash" / "Обновить запасы"); "No stock held" ("Zaxira yo'q" / "Запасов нет").
- Product names come from SHD-03 §7.4 (for example eritrotsit massasi / эритроцитная масса). Groups use the LOC-01 notation, "O(I) Rh−", written "0(I) Rh−" in ru and uz-Cyrl (SHD-03 §7.5). Staff work in uz-Latn, uz-Cyrl, ru or en from MVP [03 §8], and screens and messages follow `staff_language` (LOC-01 BR-3); Karakalpak arrives with LOC-04 (V1).
- Numbers use a space between thousands in every locale, a decimal comma in uz-Latn, uz-Cyrl and ru and a decimal point in en ("1 200", "4,0 kun", "4.0 days") (LOC-01 BR-16; [03 §9]; [03 U11]). S2 accepts either decimal sign and ignores spaces (LOC-01 BR-19). Imports accept the Latin, Cyrillic and Russian synonyms of SHD-03 BR-21, Roman-numeral groups, Cyrillic look-alike letters (О, А, В), Windows-1251 files and semicolon separators (BR-20).
- Times are Asia/Tashkent on the 24-hour clock, dates are DD.MM.YYYY and weeks start on Monday [03 §9]. Reminders follow each site's hours and the holiday calendar, including New Year, Navro'z and the movable holidays of [03 §10].
- Regional stations keep paper registers and work on unstable connections [03 §2]; S6, the phone-width S2 and the import serve them. The qonber.uz stock date "Zahira kuni" (research) corresponds to the count time.

## 12. Analytics and success metrics

- **Events** (no personal data; authors recorded as roles):
  - `stock_settings_changed` (site kind, change), `stock_adi_changed` (source, products) and `stock_source_changed`;
  - `stock_update_saved` (channel, products, buckets, earlier record or current, seconds from opening the form, warnings, nothing-changed tick), `stock_update_refused` (concurrency, validation, state, scope), `stock_update_corrected`, `stock_update_voided`;
  - `stock_import_validated` (rows, errors, encoding), `stock_import_committed` (sites) and `stock_import_expired`;
  - `stock_reminder_sent` (due, repeat, stale), `stock_stale_started`, `stock_stale_ended` (hours);
  - `stock_observed_rate_offered`, `stock_observed_rate_adopted`, `stock_observed_rate_kept`, `stock_history_exported`;
  - `stock_held_status_changed` (status, products) for sites with a scheduled permanent closure.
- **KPIs:**
  - G1 to G6;
  - median and 90th-percentile count age at 12:00 per site;
  - stale episodes per site per month, with their mean duration;
  - share of updates with the nothing-changed tick (above 50% at a site that issues daily suggests copying forward; proposed threshold);
  - corrections and voids per 100 updates;
  - share of offered observed rates reviewed within 14 days;
  - share of missing daily figures per region (RPT-01; CTR-03 and ANA-01 from V1);
  - days a permanent closure waited on "Stock held" (median).

## 13. Acceptance criteria

| # | Covers | Given | When | Then |
|---|---|---|---|---|
| AC-1 | BR-1 | A regional station allowed to publish stock and need levels, with a department site whose `hospital_blood_department` row does not allow it; a private plasma centre under the `OD-04` default | Their `centre_inventory` users sign in, and the station's user uploads a file naming the department site | The station shows "Stock" and S1 without the department site, and the file is rejected with a row error for it; the plasma centre has no stock menu or screen |
| AC-2 | BR-1, E-31 | A site with stock and a reminder due within the hour | CTR-05 withdraws the capability, then restores it | Entry, import and the reminder stop while history stays readable; after restoration, settings and history are unchanged and reminders resume |
| AC-3 | BR-2, BR-22, E-42 | A `site.draft` in `centre.onboarding` | Settings, the average daily issue and a count are saved; later the onboarding is withdrawn | Everything is saved, nothing is published, and CL-10 counts the site as done; after the withdrawal, the draft's stock data are gone |
| AC-4 | BR-2, E-30 | S2 open for a site | The site reaches `site.closed` (or the centre `centre.suspended`) before "Save" | The save is refused with the matching message and nothing is stored; S1 is read-only; a former staff member of a `centre.closed` centre cannot open S1 |
| AC-5 | BR-2, BR-23, E-29 | A `site.temporarily_closed` site with a reminder due | Its inventory manager saves a count | The count is saved as the internal record, no reminder is sent, and STK-02 receives the "site temporarily closed" flag |
| AC-6 | BR-3 | Fresh counts at a public site, and a reminder due there | A guest opens its venue page; a donor opens the dashboard and bot status; staff of another centre open its S1 by link; the staff-bot reminder is rendered | Only STK-02's level and its time appear; no count, days of supply or average daily issue appears in any page, message or export, and the reminder names products, count times and ages only; the other centre's staff are refused |
| AC-7 | BR-4 | S4 of a site that tracks P-FFP with non-zero current figures | The user looks for P-ALB and removes P-FFP | P-ALB is not offered; the removal needs the tick, and P-FFP's history stays |
| AC-8 | BR-5 | `reserved` is off | The user switches it on | The next S2 requires `reserved` for every group of each included product; earlier updates are unchanged |
| AC-9 | BR-6, E-17 | A collection point linked to a main building that has a baseline | CL-10 recomputes and the reminder clock runs | The collection point has a baseline and gets no reminder; readers receive the main building's figures for it |
| AC-10 | BR-6, E-18 | Collection point A linked to main building B | B reaches `site.closed`; separately, a user tries to link B to site C | The link ends, A shows "Stock is not set up" and the `centre_admin`s covering A get a Task; linking B, a source, is refused |
| AC-11 | BR-7, BR-15, E-19 | O− P-RBC with 9 available | The average daily issue is set to 2.5, then to 0.0, then cleared | Days show 3.6; then "—" with `no_regular_issue`; then "—" with `adi_not_set`, and the baseline lists the value as missing |
| AC-12 | BR-7, BR-15, E-20 | A count at 08:00 with 8 available and an average daily issue of 2.0 | The value is changed to 4.0 at 11:00 | At 11:01 the current figure shows 2.0 days; the 08:00 history row shows 4.0 days; that day's daily figure uses 4.0 and shows 2.0 days |
| AC-13 | BR-8, E-21 | `issued` recorded with 30 covered days in the window, against `stock.observed_issue_min_days` = 28 | The rate is computed; later the Task is answered "Keep configured values" | One Task is created; S4 shows the observed rate beside the configured one; nothing changes until "Use observed values", which is audited with source `observed`; with 20 covered days nothing is offered. "Keep configured values" closes the Task, is audited, keeps the values, and no new Task opens before `stock.observed_issue_window_days` have passed |
| AC-14 | BR-9 | P-RBC variant left as `unknown` | A count is saved; the variant is then set to `cpda1` and the next count saved | The first update's P-RBC lines store `unknown` and the next update's lines store `cpda1`; no shelf-life or expiry value appears before STK-04 |
| AC-15 | BR-10, E-13, E-15, E-54 | 10 units sent to a department site and not yet shelved; units with a provisional group; 4 units issued to a hospital in a counted period and later returned unused | Both sites count; the returned units are re-released and the next count is saved | The sender counts the 10 and the receiver does not, and neither records them as issued; provisional-group units count under that group; the returned units appear in `available` and the `issued` already recorded is unchanged |
| AC-16 | BR-11, E-14, E-37 | S2 and an import file | The values 2.5, −1, 100 000, "450 ml" and a blank `available` are entered | Each is refused with a field or row error; 99 999 is accepted |
| AC-17 | BR-12, E-12, E-53 | A P-PLT block with A+ blank; a P-RBC block with `issued` filled for six groups | "Save" | Refused with "Enter 0 if there are no units" and "Fill issued for every group or leave it blank" |
| AC-18 | BR-12, E-11 | Three tracked products, one of them newly added | An update includes only P-PLT; then the new product is counted for the first time | P-PLT gets the new count time and the others keep theirs; the new product's block asks for no `issued` |
| AC-19 | BR-13, E-3 | Server time 10:00; `stock.future_tolerance_minutes` = 5 | Count times of 10:07 and 10:04 are tried | 10:07 is refused and 10:04 accepted |
| AC-20 | BR-13, E-4, E-5, E-6 | A current count at 24.10.2026 08:00; `stock.backentry_max_days` = 7 | Counts are entered for 23.10.2026 16:00, for nine days ago, and again for 24.10.2026 08:00 | The first becomes an earlier record without `issued` and changes neither the current figures nor need levels; the second and third are refused |
| AC-21 | BR-14 | One product counted at 21.10.2026 08:00; another never counted; `need_level.stale_after_hours` = 72 | S1 opens at 24.10.2026 08:01 | Both are labelled "Stale" with time and age, never by colour alone; STK-02 receives both stale flags |
| AC-22 | BR-14, BR-15, E-16, E-64 | All sites in scope, with sites A and B fresh and site C stale for P-RBC; 5 units counted by both A and B; P-PLT tracked only at A and B, each with an average daily issue of 0.0 | S1 opens | The P-RBC total includes A and B only, with "2 of 3 sites included" and the oldest included count time, and its days are summed units over the summed average daily issue; the 5 units appear twice and are not merged; P-PLT shows "2 of 2 sites included" and "—" with `no_regular_issue` |
| AC-23 | BR-16, E-9, E-10 | Current available of 40; `stock.change_warning_percent` = 50 and `stock.change_warning_min_units` = 10 | 4 is entered; another update repeats every current value; a correction changes 40 to 4; an earlier record repeats those values | The first two saves and the correction each need their tick, and the ticks are stored; the earlier record raises no warning |
| AC-24 | BR-17, E-1, E-2 | Users X and Y open S2 on the same current update; separately, users P and Q open S2 on update U | X saves; X's form is resubmitted; Y saves; P voids U, then Q saves | X's update is saved once and the resubmission shows "Already saved at TIME"; Y and Q are refused with "Someone changed this count at TIME", see the figures now current and keep the typed values |
| AC-25 | BR-18 | Channel "From paper" | Saved without a reference; then saved with reference, time and counter | The first is refused; the second is saved, flagged "entered from paper" with the counter recorded, and the RPT-05 close-out is unaffected |
| AC-26 | BR-19, E-7 | Current update U2, entered two hours ago by X for the wrong site; previous update U1, counted three days ago | Y voids U2 with a note | U2 is labelled void; U1 is current and stale at once; STK-02 recomputes; X receives "Your count was corrected or voided" |
| AC-27 | BR-19, E-8 | Updates entered 23 and 25 hours ago, with `stock.correction_window_hours` = 24 | A full-rights user opens S3 | The first offers "Correct" and "Void", and a correction without a 10 to 300 character note is refused; the second offers neither |
| AC-28 | BR-20, E-22, E-24, E-26 | Four files: one with a row for an untracked product, one naming a site of another centre, one with 2 001 rows, one with two count times for one site | Each is uploaded | Each file is rejected whole with a row report, and nothing is stored |
| AC-29 | BR-20, E-23 | A valid two-site file using "Криопреципитат/альбумин" and "первая отрицательная" | It is previewed and committed | P-CRYO and O− are mapped; one update per site is stored with channel `import`; the file is deleted and the audit keeps its name, size, checksum and rows |
| AC-30 | BR-20, E-25 | An import of two sites previewed at 09:00 | A manual count for one of its sites is saved at 09:05, and the import is committed at 09:10 | Nothing is committed, the report names that site, and a new preview is required |
| AC-31 | BR-21, E-27 | P-RBC-FRZ closed in CFG-03 and tracked at site A | Site B tries to add it; A counts it, then saves zero in every recorded bucket and 3 in `issued` | B cannot add it; A sees "(no longer offered)"; after that update it leaves A's list |
| AC-32 | BR-21, E-28 | The catalogue fails to load | S2 opens and a count is entered | The last loaded version is used, and nothing shows as saved before the commit is confirmed |
| AC-33 | BR-22, E-41 | A draft site with tracked products and a fresh count, but no average daily issue for B− P-FFP; another site whose CL-10 is waived | S4 and CL-10 are viewed; the value is entered; the other site goes live | The baseline shows "no" and lists the missing value, then "yes" with CL-10 done; the waived site goes live with `need_level.unknown`, and its reminders start at `site.active` |
| AC-34 | BR-23, E-34 | Opening hours Monday to Friday 09:00 to 17:00; last count Friday 16:00; `need_level.stale_reminder_hours` = 48, `need_level.stale_after_hours` = 72 and `stock.stale_repeat_hours` = 24 | Time passes | The Task opens on Sunday at 16:00; the reminder reaches the staff bot and inbox on Monday at 09:00; on Monday at 16:00 the covering `centre_admin`s are told once; repeats follow every 24 hours inside opening hours |
| AC-35 | BR-23, E-33, E-35 | No `centre_inventory` covers the site; one of two covering `centre_admin`s has no linked staff-bot chat | A reminder falls due | Both get the Task and the inbox item, only the linked one gets the bot message, and "Set need levels" opens STK-02 |
| AC-36 | BR-23 | An open stock Task | A count covering every tracked product is saved | The Task closes and no further reminders follow |
| AC-37 | BR-24, E-38 | Counts at 23:58 on 24.10.2026 and 00:01 on 25.10.2026; another day whose last count is 80 hours old at 23:59 | Daily figures are computed | 24.10.2026 uses the 23:58 count; the other day is "missing", and stock days exclude it and report the missing share |
| AC-38 | BR-25 | A save, a correction, a void and a change of the average daily issue | Each commits | STK-02 is signalled each time, and no message reaches any donor, requester or public channel |
| AC-39 | BR-26, E-43 | A history export; records older than `stock.history_retention_months`; a deleted staff account | The export runs, then the monthly reduction | The CSV holds counts, times, channel, labels and roles, without names; old records become monthly figures; the deleted author shows as a role |
| AC-40 | BR-27, E-32 | A user whose assignment loses the site while S2 is open; a `platform_admin` | The user saves; the `platform_admin` opens S1 | The save is refused at commit; S1 is read-only for the `platform_admin`, with no write action |
| AC-41 | BR-27, E-36 | Updates by several authors | A `centre_admin` filters S3 by author | Each update shows its author, and PRV-03 holds the matching audit entries |
| AC-42 | BR-28 | V1; a site that records units in STK-05 | A unit-derived update arrives | It carries channel `units` and follows the same validation, current and freshness rules |
| AC-43 | E-39 | An engagement-layer centre that records `available` only | It imports its daily export | The import is accepted with `available` only; days of supply are computed as at any other site |
| AC-44 | E-40 | A ru-locale user and an en-locale user | They type "1 200" units and an average daily issue of "4.5", then "4,5"; an import holds "1 200" and "1,5" in unit cells | Units are stored as 1200 and shown as "1 200"; both decimals are stored as 4.5 and shown as "4,5" in ru and "4.5" in en; the import cell "1 200" is read as 1200 and "1,5" is a row error |
| AC-45 | E-44 | A site closed in error, with settings and history | It is re-opened within `site.reopen_window_days` | Settings and history return, every product shows "Stale" until counted, and reminders restart |
| AC-46 | BR-4, E-50 | P-PLT tracked with a current count of 5 A+ units, then removed with the tick | P-PLT is tracked again | It shows "not yet counted" and "Stale"; the old count stays in history and never becomes current; its first new count asks for no `issued` |
| AC-47 | BR-6, E-49 | Collection point A linked to draft site B; collection point C linked to draft site D | B stays a draft; D's draft is discarded | A's readers receive B's figures flagged "stock source not yet open"; C returns to "Here" with nothing tracked and the `centre_admin`s covering C get a Task |
| AC-48 | BR-8 | O+ P-RBC updates U1 (Monday 08:00), U2 (Tuesday 08:00, issued 6, based on U1) and U3 (Tuesday 20:00, issued 12, based on U2), each entered at its count time | The rate is computed at Tuesday 21:00; then U2 is voided within its window | Covered days are 1.5 and the rate is 12.0; after the void neither period counts, U2 being void and U3's base being void, so covered days fall to 0 and no rate is shown |
| AC-49 | BR-9, E-63 | A site that stocks P-RBC in CPDA-1 and additive solution | Its `centre_inventory` sets the variant and counts | `unknown` is chosen and every new P-RBC line stores `unknown` |
| AC-50 | BR-13, E-51, E-52, E-65 | A current P-FFP count from 20.10.2026 08:00; server time 24.10.2026 10:00; `need_level.stale_after_hours` = 72; a device set to UTC+3 | One user picks 19.10.2026 16:00; another enters a paper count for 21.10.2026 09:00 | The first sees "Older than the current count of P-FFP" before saving and saves an earlier record; the second becomes current and shows "Stale"; every time is shown in Asia/Tashkent |
| AC-51 | BR-18 | Channel "From paper"; the night nurse who counted has no account | "Not on Bedonor" is saved with the position "night nurse"; then with a position of one character | The first is saved without a name and S3 shows the position; the second is refused |
| AC-52 | BR-19, E-55 | Update U, corrected once, entered three hours ago | U is voided; then its right values are entered with U's count time | U and its correction are labelled void; the new update is accepted and becomes current if newest |
| AC-53 | BR-20, E-58 | A CSV in Windows-1251 with semicolons and "1 200" in a unit cell; a macro-enabled workbook | Each is uploaded | The CSV is mapped and previewed with 1200 units; the workbook is refused |
| AC-54 | BR-20, E-59 | A preview made at 09:00 with `stock.import_preview_valid_hours` = 24 | Nothing is done until 09:01 the next day | The preview is discarded, its file deleted and the audit shows the outcome "expired"; "Commit import" is no longer offered |
| AC-55 | BR-22, E-61 | A draft site whose baseline was reached on 01.11.2026 at 08:00; `need_level.stale_after_hours` = 72 | Go-live is requested on 05.11.2026 | CL-10 shows "In progress", S4 shows "Count again before go-live", and no reminder is sent |
| AC-56 | BR-23 | A site in `site.temporarily_closed` during which a reminder fell due and a product turned stale | The site reopens at 00:00 and opens at 09:00 | Nothing was sent during the closure; at 09:00 the reminder and one stale notice reach the staff bot and inbox |
| AC-57 | BR-24, E-66, E-67 | A day whose last count, at 16:00, is entered from paper two days later; another day on which the site was temporarily closed at 23:59 | Daily figures are computed before and after the paper entry | The first day's figure changes to the 16:00 count once it is entered, and RPT-01 reads the new value; the second day is "closed" and left out of stock days |
| AC-58 | BR-25, E-62 | STK-02 unavailable | An update is saved | It is saved and current; S1 shows STK-02's last level with its own time; once STK-02 acknowledges the repeated signal, it recomputes |
| AC-59 | BR-26, E-60 | A note beginning "=HYPERLINK("; a second note holding +998901234567 | The history with the first note is exported; the second note is saved | The CSV cell starts with an apostrophe and shows the text, and the export is audited; the second note needs the tick "This names no donor or patient" |
| AC-60 | BR-27, E-56 | A user holding `centre_inventory` at centres K and L, working in K's context | They open a reminder about a site of L | The portal asks to switch to L; until they switch, S1 shows only K's sites and a save for L's site is refused |
| AC-61 | BR-29, E-45 | Site 03 with a permanent closure effective tomorrow and 6 available and 2 reserved A+ P-RBC units | The units are moved to site 01, which counts them when shelved, and site 03 saves zeros | Before the zero count S1 shows "Closing on DATE" with P-RBC under "Stock held"; after it, "No stock held"; neither count records the move as issued, and ONB-03 can close the site |
| AC-62 | BR-29, E-46 | A closing site tracking P-PLT never counted and P-FFP whose last all-zero count is 80 hours old | The status is read | "Stock held", listing P-PLT (no count) and P-FFP (stale); fresh zero counts for both, or their removal with the tick, give "No stock held" |
| AC-63 | BR-29, E-47, E-48 | Site A with a closure scheduled and the capability withdrawn; centre B closed through CTR-02 with stock recorded | The statuses are read and the cascade runs | A reports "Not managed"; B's sites close without the stock check and their last figures stay in history |
| AC-64 | BR-30, E-57 | A request whose donation site has fresh stock | A `centre_moderator` of the centre, a `platform_moderator` acting on its behalf and a `centre_registrar` open it | Only the `centre_moderator` sees the panel, with the donation site's figures and count times; the panel neither blocks nor proposes a decision |
| AC-65 | BR-19, BR-27, E-68 | One account voids five updates of other authors within an hour | A `centre_admin` filters S3 by that author | Every void is listed with its note, each author was told, PRV-03 holds the entries, and the `centre_admin` can end the account's sessions through ACC-05 |

## 14. Open questions

Rows this PRD depends on [00 §5.5 RF-5]:

| Row | Behaviour that depends on it | Default assumed | Owner | How the PRD stays changeable |
|---|---|---|---|---|
| `OD-04` | No stock screens at private plasma centres (BR-1) | Profile only; no request moderation, public need indicator, appeals or donor recruitment unless licensed for it | Ministry / RBTC | CTR-05 capability with per-facility override |
| `OD-06` | No stock context panel for a `platform_moderator` approving on a centre's behalf (BR-30) | On-call centre moderator, then regional coordinator, then a platform moderator with the centre notified | RBTC with each centre | The panel follows M34 rights, whoever approves |
| `OD-10` | Plasma held in quarantine counts as `untested_or_quarantine` (BR-10) | Rule-profile parameters seeded with the 120/150/170-day schedule until confirmed | RBTC | Read from `quarantine.plasma.enabled` [01 §9.2] (CNF-48) |
| `OD-13` | Whether a centre types its counts in or imports them (A5) | Record system for stations without a BECS and for hospital blood departments; engagement layer elsewhere | RBTC with each centre | The same rules apply under both stances; only the entry route differs |
| `OD-14` | Operators in section 10 | Platform operates accounts, requests, pledges, recognition; centres operate medical records, deferrals, results; Telegram, SMS gateways, maps and OneID/MyID are processors | Legal | Section 10 table; PRA-03 terms |
| [02 §17 OI-17] | Freshness, reminder and manual-level timers (BR-14, BR-22 to BR-24, BR-29, A7) | The values of [02 §16.12] | STK-02 with OUT-03, CNT-03, CNT-05, NTF-05 | Parameters read, not owned |
| CNF-52 | Product variants and shelf lives (BR-9) | As [01 §11] | RBTC | The variant is stored on each line; STK-04 computes from V1 |
| [03 U11] | Number and date formats (section 11) | Space between thousands, decimal comma (point in en) | LOC-01, checked against CLDR | LOC-01 formats |

Feature questions:

| # | Question | Recommended default | Owner |
|---|---|---|---|
| 1 | Register the ten `stock.*` parameters of section 6 in [02 §16.12]? | Yes, with the defaults and ranges of section 6 | Lead product manager (owner of 02-lifecycles) |
| 2 | Allow direct entry of days of supply for a BECS that exports only days? | No: units only, which keeps totals and regional figures computable; such a centre imports units or uses STK-02's manual level | RBTC with the centres |
| 3 | Count K-negative red cells (and other phenotype-selected units) separately at MVP? | No; unit attributes arrive with STK-05 (V1) and rare donors with DEF-08 (V1) | RBTC |
| 4 | Should STK-02 derive a linked site's levels from its source (BR-6), including while the source is a draft or temporarily closed? | Yes: the source's levels, and `need_level.unknown` while the source is a draft or shows unknown | STK-02 author |
| 5 | Split the CTR-05 capability so that a facility can record stock without publishing need levels? | No; keep the single capability "publish stock and need levels" | Lead product manager with the CTR-05 author |
| 6 | Publish counts or days of supply anywhere public, as NHS Blood and Transplant publishes days of stock, for example by feeding qonber.uz's reserve table, which shows raw counts today? | No at MVP: counts stay internal [00 §2.8] and the RBTC can link to STK-02's levels; revisit at V2 with PUB-09 and ANA-04. A qonber.uz feed would be an OPS-03 integration that first needs an RBTC decision that public counts are acceptable | RBTC with product |
| 7 | Should the RBTC set a national counting rhythm, for example every working day by 10:00? | No fixed time; freshness rules and reminders only; each centre may agree its own rhythm | RBTC |
| 8 | Amend [00 §2.8 Days of supply], which says the average daily issue is configured "per site and product", to "per site, product and group"? | Yes: STK-02's bands are per group, so days of supply need a per-group average (BR-7) | Lead product manager (owner of 00-glossary-and-roles) |
| 9 | Count albumin and immunoglobulin as group-less totals, as SHD-03's E-39 and AC-44 anticipate? | No at MVP: stock is expressed in components and these products feed no need level; revisit with STK-04 and STK-05 if the RBTC wants them | RBTC with the SHD-03 author |
| 10 | Split one stock line by variant when a site stocks several variants of a product (SHD-03 open question 6)? | No at MVP: such a site records `unknown`, the conservative shelf life; decide with STK-04 for V1 | STK-04 author with the RBTC |
| 11 | Confirm that pending stock back-entry never blocks the RPT-05 close-out, as an exception to [00 §5.3 DP-6] (BR-18)? | Yes: stock is not a close-out record and the platform cannot know of a paper count before it is entered | RPT-05 author with the owner of 00-glossary-and-roles |
| 12 | Should ONB-03 BR-13 (d) treat a site reported "Not managed" (BR-29) as holding no stock? | Yes: Bedonor cannot record stock there, and its last figures stay in history | ONB-03 author |
