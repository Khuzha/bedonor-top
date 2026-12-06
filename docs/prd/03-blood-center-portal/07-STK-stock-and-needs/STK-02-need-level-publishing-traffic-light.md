# STK-02 — Need level publishing (traffic light)

| Field | Value |
|---|---|
| Feature ID | STK-02 |
| Portal | Blood Center Portal |
| Area | Stock and Needs |
| Priority | MVP |
| Status | Draft |
| Depends on | STK-01 |
| Related | PUB-03, APT-01, ONB-06, MOD-01, SCH-02 (V1) and OUT-03 (V1) depend on this feature; also DPR-02, RSP-02, CNT-02, PUB-01, PUB-02, ONB-01, ONB-02, ONB-03, ONB-04, ONB-05, CTR-01, CTR-05, CFG-03, CFG-06, CFG-07, OUT-01, NTF-01, NTF-03, NTF-05, SHD-01, SHD-02, SHD-03, SHD-08, ACC-07, PRV-03, LOC-01; V1: STK-04, CNT-03, CNT-05, NTF-06, SCH-05, DRV-07, CTR-03, CTR-04, ANA-01, ANA-02, OPS-03; V2: PUB-09, ANA-04 |

## 1. Summary

STK-02 turns a centre's stock into the only stock signal that leaves the centre: one need level [00 §2.8 Need level] per site [00 §2.7 Site] and blood group, `need_level.critical`, `need_level.needed`, `need_level.sufficient` or `need_level.unknown` [02 §14.1], always shown with the time of its evidence. Levels are derived from the available bucket that STK-01 records, using bands in days of supply [00 §2.8 Days of supply] that each centre sets per site, product and group. Inventory staff may also set a level by hand, in the portal or with one tap in the staff bot [00 §2.11 Staff bot], with a coded reason and an expiry, and a level falls back to "No current information" by itself once its evidence reaches the freshness window. STK-02 decides where a level may be published; provides the "especially needed" and "also needed" lists that public pages, venue pages, the home page, donor dashboards and the needs feed render; opens one Task for the centre coordinators when a group turns critical; and, from V1, keeps a group covered by a shortage declaration [00 §2.8 Shortage declaration] from showing as sufficient. It never messages donors: only broadcasts do, under the contact budget [02 §14.1.2 inv. 4]. Presidential Resolution PP-348 (09.08.2022) asks for live stock information [03 §1] (the item number is unverified), while qonber.uz today shows raw counts with stock dates months apart [03 §12], from which a donor cannot tell what is needed. STK-02 serves the station director [00 P8], who must be able to defend every published colour; the centre moderator [00 P6], who reads the level beside requests; the inventory manager (`centre_inventory`, a role without a persona); and donors [00 P1, P2], who decide whether, when and where to go. Reference practice (research): DonorSearch's four-level "donor traffic light" per group (`critical` "очень нужна", `need` "нужна", `no_need`, `unknown`), imported nightly from yadonor.ru, with an "urgently needed" list of centres; blood.by's three percentage bands, each tied to an operational action; NHS Blood and Transplant's days of stock per group against a target, with Green to Red statuses; Canadian Blood Services' "especially needed" flag; the Ukrainian UTCC's per-centre demand levels; and eRaktKosh, whose "last updated" times expose stale rural data (donorsearch §2.7 and §2.8, medical-rules §2.15, center-operations §2.9, matching-platforms §2.9, nhs-give-blood §2.13).

## 2. Goals and non-goals

**Goals**

- G1 Known levels: 60 days after a centre goes live, at 12:00 Asia/Tashkent on its working days, at least 90% of its published site-and-group levels are not `need_level.unknown` (proposed target).
- G2 Honest freshness: no surface shows a level colour for evidence older than `need_level.stale_after_hours` [02 §16.12] plus the consumer's publication lag (PUB-03 `public_pages.publish_lag_minutes`). Derived levels meet this through BR-10, manual levels through the parameter constraint of section 6, and floors because they never hide unknown (BR-17). Checked at each release and by monthly sampling.
- G3 Containment: no count, days of supply or average daily issue in any published level, list, staff-bot message, other message or share image (with STK-01 G2).
- G4 Follow-up: of the critical-level Tasks that `system` has not closed within one working day, at least 90% receive a person's outcome within that working day (proposed).
- G5 Effort: keeping a site's levels through a weekend takes two taps in the staff bot after choosing the site ("Keep current levels", then "Confirm"); setting one group by hand takes four taps in the portal from the row's "Set" (Set, level, reason, Save) or six in the staff bot (Change, group, Next, level, reason, Confirm), plus a note when the reason is "other".

**Non-goals** (owner in brackets)

- Counting stock, days of supply, average daily issue and stock reminders (STK-01); expiry, discards and usable days of supply (STK-04, V1).
- Rendering levels on centre, area and venue pages (PUB-03, APT-01), the home page (CNT-02 with PUB-01), the donor dashboard (DPR-02), the needs feed (RSP-02), the moderation inbox (MOD-01) and the staff-bot shell (ONB-06); the explanation page (PUB-02).
- Messages to donors about needs: audiences and broadcasts (NTF-05, OUT-01), the contact budget (SHD-08), shortage declarations and shortage appeals (OUT-03, CNT-03, CNT-05; V1), regional channel posts (NTF-06, V1).
- Capacity controls by group (SCH-02, V1); the capability policy (CTR-05); feature flags (CFG-06); reason codes (CFG-07).
- Reports and oversight: RPT-01; CTR-03, CTR-04 and ANA-01 from V1; public statistics (PUB-09, V2); inter-centre stock and hospital orders (HOS-05, V2).
- Substitution between groups: a level describes one group's own stock; choosing compatible groups for a patient is a clinical step outside the platform [01 §10.6 M-08].

## 3. Users and roles

Rights follow [00 §4.6 M34] and its note: need levels are site objects (ACC-07 BR-8), so site-limited assignments act only on their sites. Every centre role needs identity level 1, the role's current undertaking and a second factor [00 §4.7 SG-4, SG-5]; scope is checked at the moment of every action (SG-6; ACC-07 BR-13); and a person with assignments at several centres works in one centre's context at a time (ACC-07 BR-12). "Full-rights users" means `centre_inventory` and `centre_admin` whose usable assignment covers the site.

| Actor | In STK-02 | Rights |
|---|---|---|
| `centre_inventory` | Chooses the need basis and bands; sets, renews and ends manual levels; uses "Keep current levels"; receives divergence, end and set-up notices | M34 full, own sites |
| `centre_admin` [00 P8] | As `centre_inventory` for the sites its assignment covers (the whole centre or a site list, ONB-04); receives Tasks and notices for a site that no `centre_inventory` or `centre_coordinator` covers | M34 full |
| `centre_coordinator` | Reads levels and history; receives and closes the critical-level Task and composes outreach in OUT-01 | M34 read |
| `centre_moderator` [00 P6], `centre_lab` | Read levels and history of their sites; see the level, its source and its status beside requests in MOD-01 | M34 read |
| `regional_coordinator` (V1) | Reads per-site levels of the viloyat in CTR-04, also when approving a request after hours (`OD-06`) | M34 read |
| `platform_admin` [00 P9] | Reads any centre's levels from its registry entry (CTR-01); switches public need levels per region and per centre in CFG-06; changes the `need_level.*` parameters through CFG-03 as maker or checker (CFG-03 BR-4) | M34 read |
| `platform_analyst` (V1) | Aggregated levels in ANA-01 | Aggregates only [00 §4.7 SG-11] |
| `compliance_officer` | Reads the audit through PRV-03 | M34 none |
| `platform_moderator` | Sees only the published level in MOD-01, also when approving a request on a centre's behalf (`OD-06`) | M34 none |
| `guest`, `donor`, `requester`, `org_lead`, `hospital_dept_user`, `centre_registrar`, `centre_nurse`, `centre_physician`, `support_agent`, `super_admin` | See published levels only, where the consumer features show them | M34 none |
| `system` | Derivation, freshness, floors, lists, Tasks and notices | — |

## 4. User stories

1. As an inventory manager, I want our need levels to follow this morning's count with no second step, so that donors see today's situation.
2. As a station director, I want to set the bands per group, so that O− turns critical earlier than AB+.
3. As an inventory manager before Navro'z, I want to keep the current levels from my phone with one tap, so that donors do not see "No current information" for the whole holiday.
4. As an inventory manager who knows a surgery list will use A− next week, I want to mark A− as critical with a reason, so that donors come before the shelves empty.
5. As a centre coordinator, I want to be told once when a group turns critical at our store or at a collection point it supplies, so that I can decide whether to message donors.
6. As a centre moderator, I want each group's level beside a request, so that I can weigh the request against our stock.
7. As a donor, I want to see which groups a venue needs and when that was last updated, so that I go when and where my group helps.
8. As a visitor, I want "No current information" instead of an old green, so that I am not misled.
9. Unhappy: as an inventory manager whose manual "Sufficient" is contradicted by a new count, I want to be told, so that I can end it.
10. Unhappy: as a platform administrator, I want to stop a centre's public levels without stopping its stock records, when the levels are misleading.
11. Unhappy: as one of two staff changing O− at the same moment, I want to be told that someone else just changed it instead of overwriting it.
12. Unhappy: as an inventory manager at a hospital department whose counts are not reliable, I want to run on levels set by staff, openly, without being asked again and again to choose products.

## 5. How it works

### 5.1 Entry points

- Blood Center Portal menu item "Need levels" (ehtiyoj darajalari / уровни потребности), next to "Stock", for roles with M34 rights where BR-1 holds; it opens S1 on the user's sites in the current working context.
- STK-01: the level column of the stock board and the "Set need levels" button of stock reminders (STK-01 BR-23).
- The staff bot (ONB-06): the "Need levels" menu and the notices of section 9.
- Portal Tasks and portal notices (NTF-01 BR-23) of BR-5, BR-13, BR-15 and BR-18; ONB-01 checklist item CL-10.
- From V1, STK-04's shortfall-ahead Task (STK-04 BR-29), which links to S2.
- The Admin Portal centre view (CTR-01), read-only; from V1, CTR-03 and CTR-04.

### 5.2 Main flow

1. During onboarding a full-rights user opens S3 for each opening site. As soon as STK-01 tracks P-RBC there (otherwise P-WB), that product joins the need basis with seeded bands (BR-5, BR-6); the user adjusts the bands per group, adds or removes products, checks the preview and saves.
2. Once STK-01 holds counts, STK-02 derives a level per group (BR-7, BR-8) with its level time (BR-9). Nothing is published while the site is a draft or the centre is onboarding (BR-3).
3. At go-live the levels of every site that passes BR-3 are published. ONB-01 CL-10 is done for a site with an STK-01 baseline or with manual levels in force for all eight groups, a linked site through its source (BR-11, BR-12).
4. Each time inventory staff save, correct or void a count, STK-01 signals STK-02 (STK-01 BR-25), which recomputes (BR-10). A change of effective level is a `need_level` transition [02 §14.1.1], audited with its change source and cause (BR-24) and visible to consumers within `public_pages.publish_lag_minutes`.
5. When a group enters `need_level.critical`, published sites list it as "especially needed" (BR-19) and, while an active site shows it, the centre coordinators receive one Task per stock-keeping site and group (BR-18).
6. Without a new count, STK-01 reminds inventory staff at `need_level.stale_reminder_hours`; when a count's age reaches `need_level.stale_after_hours`, the levels that relied on it turn `need_level.unknown` (BR-8, BR-10).
7. Consumers render published levels and lists (PUB-03, APT-01, CNT-02, DPR-02, RSP-02); MOD-01 and staff screens also read internal values (BR-19 to BR-21).

### 5.3 Alternative flows

- **A1 Manual level in the portal.** "Set levels" in S1 opens S2: the user picks groups, a level, a reason, a note where needed and an end time, ticks any warning and saves (BR-12). The level and its time are published at commit, and S1 keeps showing the stock-derived level beside it (BR-13).
- **A2 Staff bot.** The inventory manager opens "Need levels" in the staff bot, or taps "Set need levels" in an STK-01 reminder, and uses the same operations (BR-26), typically "Keep current levels" before a weekend or holiday, or "Change" for one group.
- **A3 Keep current levels.** One action with one confirmation turns the known base levels into manual levels with reason `stock_count_unavailable`, or renews those in force, and leaves out groups whose manual level contradicts fresher stock (BR-16).
- **A4 A manual level ends.** At its end time, or earlier with "End now", the group returns to its stock-derived level, which is unknown without fresh stock; the author and inventory staff are told (BR-15). Renewing before the end keeps it (BR-14).
- **A5 Linked site.** A collection point whose stock is kept at the main building (STK-01 BR-6) shows the main building's levels and times, also while the main building is temporarily closed; settings and manual levels are made at the main building (BR-11).
- **A6 Not published.** Where public need levels are not switched on for the region or the centre (CFG-06), the site is not a public venue (ONB-03 BR-5) or CTR-05 does not let the centre recruit donors, levels are derived and used inside the centre only, and a critical group still opens the Task (BR-3, BR-18, BR-21).
- **A7 Closure or suspension.** While a site is temporarily closed or its centre suspended, the public sees "No current information"; staff keep the derived levels, and manual levels remain possible at a temporarily closed site (BR-3, BR-12).
- **A8 Shortage floor (V1).** While a shortage declaration covers a group at a site, a group whose base level is sufficient shows `need_level.needed`; critical and unknown stay as they are; when the declaration ends, the level returns to its base (BR-17).
- **A9 Critical Task.** The centre coordinator opens the Task, reviews the stock and composes outreach in OUT-01, from V1 declares a shortage in OUT-03, or closes the Task with "No action needed" and a note; from V1 the Task also closes by itself when a covering declaration becomes active (BR-18).
- **A10 Centre without regular counts.** A centre whose own system exports only days of supply (STK-01 question 2, `OD-13`) runs on manual levels and renews them, or chooses "Manual levels only" for the site (BR-5); the manual share is visible to oversight (BR-14, BR-21, section 12).

### 5.4 States and transitions

STK-02 owns `need_level` [02 §2.1, §14.1] and adds no state or transition [00 §5.5 RF-3]. The state is the **effective level** of a site and group. Three computed values lead to it and are not lifecycle states: the **derived level** from stock (BR-8); the **base level**, which is the manual level while one is in force and otherwise the derived level (BR-12), and for a linked site its source's base level (BR-11); and the effective level, which is the base level, except that a floor shows a sufficient base level as needed (BR-17). Derivation and the freshness timer run whatever the site's publication status (BR-10): publication, capability, flags and site or centre states decide what consumers receive, never the state [02 §1.6 R-7]. Changes of bands, basis, average daily issue or stock source are inputs of the same derivation and trigger only the transitions below, as "a band crossed".

| State | Meaning in STK-02 | Allowed transitions | Who or what triggers | Side effects |
|---|---|---|---|---|
| `need_level.unknown` ("Unknown", shown as "No current information") | No usable evidence: an empty need basis, no fresh contributing stock, a manual level that ended without fresh stock, or a linked site's source in that position | → `sufficient`, `needed` or `critical`: a derivation from fresh stock (BR-8) or a manual level (BR-12); a floor never lifts unknown (BR-17) | `system`; `centre_inventory`, `centre_admin` | Never a level colour; STK-01 reminders continue; from V1 listed in CTR-03 |
| `need_level.sufficient` | Every contributing product is fresh and at or above its "sufficient from" band, or staff set it | → `needed`: a band crossed, a manual level or, from V1, a floor. → `critical`: a band crossed or a manual level. → `unknown`: the evidence reached `need_level.stale_after_hours`, or a manual level ended without fresh stock (BR-10, BR-15) | As above | Feed: indicator and time updated |
| `need_level.needed` | Between the bands, set by staff, or a sufficient base level under a floor (V1) | → `sufficient`: a band crossed, a manual level or a floor ending. → `critical`: a band crossed or a manual level. → `unknown`: the evidence reached the freshness window, or a manual level ended without fresh stock (BR-10, BR-15) | As above | Feed; "also needed" list (BR-19); needs feed (RSP-02); weekly digest of the regional channels (NTF-06, V1) |
| `need_level.critical` | Below the "critical below" band of a contributing product, or set by staff | → `needed` or `sufficient`: a band crossed or a manual level. → `unknown`: as above | As above | Feed; "especially needed" list (BR-19); one Task per stock-keeping site and group (BR-18); level beside requests in MOD-01 |

**Publication status.** Derived labels per site and group (BR-3), not lifecycle states:

| Status (proposed key) | When | What consumers receive |
|---|---|---|
| Published (`published`) | BR-3 (c) | The effective level with its word, icon and level time |
| Shown as unknown (`shown_unknown`) | BR-3 (b): site temporarily closed or centre suspended | `need_level.unknown` for every group, without a time or colour, whatever the internal state |
| Not published (`not_published`) | BR-3 (a) | Nothing: no need block, and the site adds nothing to lists or summaries |

### 5.5 Screens and key UI elements

- **S1 Need levels.** A site selector over the user's sites in the current working context; "All sites in scope", for users covering several, shows a grid of sites by groups with icons and times, never a centre colour.
  - Header: site name and number; the publication line, "Published", "Shown to the public as 'No current information': site temporarily closed until DATE" or "…: centre suspended", or "Not published: REASON" (BR-3); "Manual levels only" where chosen (BR-5). A linked site shows "Levels come from SITE, where its stock is kept" with a link and, while that source is a draft or temporarily closed, the notice of BR-11.
  - Eight rows in SHD-03 BR-22 order, groups in LOC-01 BR-18 notation. Columns: the level (icon and word); the source ("From the stock count", "Set by staff until DATE TIME, REASON", from V1 "Shortage declared: shown as Needed until DATE TIME"); the level time and age; "From stock", the derived level with each basis product's days of supply and count time, or "—" with the reason (stale, average daily issue not set, no regular issue, manual levels only), shown even when a manual level or floor applies, and from V1 STK-04's usable days of supply beside it (STK-04 BR-28, BR-30); row actions "Set", "Renew" and "End now".
  - Actions: "Set levels" (S2), "Keep current levels" (BR-16), "Back to automatic" (ends every manual level of the site after a confirmation listing them), "Settings" (S3), "History" (S4). Read roles see no actions.
  - Empty states: "Set up stock first", linking to STK-01, when the site tracks no product; "Choose the products that drive need levels", with "Open settings" for full-rights users, when the basis is empty. Error: "Need levels could not load. Try again."; an old view is never presented as current.
- **S2 Set levels.** Eight group toggles, each showing the effective and the derived level; level "Critical", "Needed" or "Sufficient"; reason (the five CFG-07 codes); note of 10 to 300 characters, required for "Other", with the hint "Do not name patients or donors" and the tick of BR-12 when it holds nine or more digits in a row; "Valid until", by default the commit time plus `need_level.manual_valid_hours`, an earlier time allowed. Warnings with a tick (BR-12, BR-14) and information lines: not published and why; the end falls outside reception hours or on a non-working day; from V1, the covering declarations. Result: "Set for GROUPS until DATE TIME", or "Not saved, try again" with the choices kept [00 §5.3 DP-1].
- **S3 Need-level settings.** The need basis as checkboxes over eligible tracked products, the default marked, and "Manual levels only" (BR-5); per basis product a grid of eight groups with "Critical below (days)" and "Sufficient from (days)", the seeds or the last saved values pre-filled, "Apply to all groups", "Reset to defaults" and a "Differs from default" marker (BR-6); the warnings of BR-6 with their ticks; a preview, "With these settings the current levels would be: …", computed from current stock before saving. Inputs accept a decimal comma or point (LOC-01 BR-19). Read-only for read roles; a linked site shows only the pointer to its source.
- **S4 History.** Filters by group, change source, cause and author. Entries: level changes with time, from and to, change source, cause, actor (name for full-rights users, role otherwise), reason code, note and a link to the triggering record (an STK-01 S3 update, a settings change or, from V1, a declaration); manual levels with validity, renewals and end cause; settings changes; publication status changes with their reasons; Task openings and outcomes; a chart of days per level over 30 or 90 days. A linked site lists its own effective-level changes; its settings and manual levels are recorded at its source. "Export CSV" for full-rights users (BR-25).
- **Staff bot** (ONB-06 owns the shell). "Need levels" → site (when the user covers several sites of the working context) → one message listing the eight groups with icon, word, level time and a manual marker, never a figure, with the buttons "Keep current levels", "Change", "Back to automatic" and "Open in portal" for full-rights users and "Open in portal" alone for read roles. "Change" → group toggles and "Next" → level → reason → a text reply for "Other" → a confirmation naming groups, level and end time, with the information lines of BR-12 → "Saved at TIME" or "Not saved". Warnings come as an extra confirmation step.

Where levels appear (the owners render them; STK-02 supplies BR-19 to BR-21):

| Surface | Owner | What is shown | From |
|---|---|---|---|
| Centre, city and region pages | PUB-03 (BR-11) | Per-site summary: "Especially needed", "Also needed" | MVP |
| Venue finder and venue pages | APT-01 (BR-16) | The need block per venue; the "Group needed" filter | MVP |
| Home page | CNT-02 widget `needs_by_group`, PUB-01 | Per-site levels and the "especially needed" list | MVP |
| Donor dashboard (web and mini app) | DPR-02 | Levels near the donor, the donor's group highlighted | MVP |
| Needs feed | RSP-02 | Sites where the donor's group is needed or critical | MVP |
| Moderation inbox; stock board | MOD-01; STK-01 S1 | Level, source and status beside requests (the published level only for viewers without M34 rights); level column | MVP |
| Staff bot | ONB-06 | Levels, "Keep current levels", "Change" | MVP |
| Typing-event next steps | DRV-07 | The groups the centre needs | V1 |
| Regional channels | NTF-06 | Weekly needs digest | V1 |
| Capacity controls; shortage drafts; national alerts; expiry views | SCH-02; OUT-03; CNT-03; STK-04 | Inputs and context; the floor | V1 |
| Oversight, regional and national views | CTR-03, CTR-04, ANA-01 | Per-site levels, counts of sites per level, data quality | V1 |
| Mobile session pages | PUB-03 and APT-01 with SCH-05 | Levels of the site the session is held under | V1 |
| Public statistics | PUB-09 | Aggregates under suppression rules | V2 |

## 6. Business rules

**Scope and publication**

- **BR-1 Capability.** STK-02 works for a site only while the CTR-05 capability "publish stock and need levels" [00 §2.7 Capability policy] holds for it, read exactly as STK-01 BR-1 reads it: a department site takes the stricter of its centre's facility-type row and the `hospital_blood_department` row (ONB-03 BR-4 (f)), and other sites take the centre's row. Under the `OD-04` default a private plasma centre has no need levels. When the capability is withdrawn, manual levels in force end (cause `capability_withdrawn`), open STK-02 Tasks close (`site_unavailable`), nothing is published, no Task or notice is raised, and the need-level menu and the staff-bot menu offer only read-only settings (S3) and history (S4). The level keeps being derived from STK-01's last figures, which age and turn it unknown, so the recorded state never looks fresher than its evidence (BR-10). When the capability returns, publication, Tasks and the setting of manual levels resume from the current figures; ended manual levels do not come back [00 §4.7 SG-7; 02 §15.1 CS-4].
- **BR-2 One level per site and group.** Each site has exactly one need level for each of the eight groups of SHD-03 §7.5. There is no level for `any`, an unknown group, a component, a product, a centre, a district or a region, and no surface merges sites into one colour [02 §14.1.2 inv. 6]; a national alert is a labelled banner (CNT-03 BR-15, V1), never a colour. No level carries a "rare" label (CNF-50).
- **BR-3 Publication.** For each site and group:
  - (a) Not published unless all of these hold: the site is publicly listed under ONB-03 BR-5 (b) (public venue switched on, `site.active` or `site.temporarily_closed`, centre in `centre.active` or `centre.suspended`, allowed by CTR-05 to recruit donors), BR-1 holds, and the CFG-06 feature flag for public need levels [00 §2.15 Feature flag] is on for the site's region and for its centre.
  - (b) Shown as unknown when every condition of (a) holds but the site is `site.temporarily_closed` or the centre `centre.suspended` [02 §9.1.1, §9.2.1, §15.4].
  - (c) Published otherwise.

  A not-published site is absent from every public, donor and channel surface and from the lists of BR-19; a site shown as unknown gives consumers `need_level.unknown` for every group and adds nothing to the lists. Staff surfaces (BR-21) show the state whatever the status, with the status and its reason. Publication never changes the state [02 §1.6 R-7], and every change of publication status is recorded with its reason (BR-24). The flag follows the regional rollout of CFG-06, and `platform_admin` may switch it off for one centre (BR-23).
- **BR-4 What a published level shows.** A published level carries its group, display name, icon and level time (BR-9) as a date and time in Asia/Tashkent. Nothing else leaves the centre: no counts, days of supply, average daily issue, source, manual marker, reason or note [00 §4.6 M34 note]; staff-bot messages carry no count, days of supply or average daily issue either (STK-01 BR-3). Each level has its own icon and word and is never conveyed by colour alone; "No current information" never takes the critical, needed or sufficient colour [02 §14.1.2 inv. 3]. Any copy of a level outside a live page (a staff-bot message; from V1 a channel post or share image) states its level time and is never refreshed silently. STK-02 offers no printable level sheet, because paper cannot turn unknown; centres post the PUB-03 QR sheet, which opens the live venue page.

**Derivation from stock**

- **BR-5 Need basis.** Each site that records its own stock (STK-01 BR-6) has a need basis: the tracked products (STK-01 BR-4) whose available stock drives its levels.
  - **Eligible products:** any tracked product except P-RBC-WSH and P-GRN, which are prepared for one patient and keep only hours (SHD-03 §7.4; [00 §2.3 Granulocyte apheresis]).
  - **Default:** while the basis is empty and "Manual levels only" is not chosen, P-RBC joins it at the moment it becomes tracked, otherwise P-WB at the moment it becomes tracked, with its last saved bands at the site or else the seeds of BR-6; a product already tracked when the basis empties never joins by itself, and the set-up Task asks instead. Full-rights users change the basis in S3, and every automatic join is recorded as a settings change by `system` (BR-24).
  - **Manual levels only:** an empty basis can be saved only by choosing "Manual levels only" with a confirmation; the site then derives nothing, every derived level is unknown, and the site runs on manual levels (A10). The choice is shown in S1 and to oversight (BR-21) and is reversed in S3.
  - **Changes:** a product that stops being tracked leaves the basis; a product closed in the catalogue stays while it is tracked (STK-01 BR-21); a product that rejoins gets its last saved bands at the site.
  - **Set-up Task:** "Choose need-level products" opens for the site's full-rights users when the site tracks at least one eligible product, the basis is empty and "Manual levels only" is not chosen. It closes when a product joins the basis, "Manual levels only" is saved, no eligible product is tracked any more, the site is linked or closed, or BR-1 fails. A site that tracks nothing gets no STK-02 Task: STK-01's set-up applies (STK-01 BR-6, BR-22).

  While the basis is empty every derived level is unknown.
- **BR-6 Bands.** For each basis product and group a site has two bands in days of supply with one decimal: "critical below", from 0.1 to 99.8, and "sufficient from", from 0.2 to 99.9, with "critical below" lower than "sufficient from". Because "critical below" is at least 0.1, a contributing product with no available units and a regular issue always makes its group critical.
  - **Seeds:** when P-RBC or P-WB joins the basis without saved bands, its sixteen values come from `need_level.default_critical_below_days` and `need_level.default_sufficient_from_days`; any other product needs all sixteen values entered before the basis can be saved. Changing a seed parameter never changes saved bands.
  - **Changes:** values may differ by group. A change takes effect at its save, is never back-dated, recomputes the site's levels at once without changing their level times (BR-9) and is kept with its author; S3 and every staff view mark values that differ from the seeds. Settings may be changed in the site and centre states of BR-12.
  - **Warnings** (a tick each, stored with the change, never blocking): (a) "sufficient from" is longer than the product's shelf life in days, from its `shelf_life.*` parameter [01 §11] for the variant the site stocks, `unknown` taking the shortest (STK-01 BR-9; SHD-03 BR-14): "Stock of PRODUCT keeps at most N days"; (b) neither the site nor any site linked to it (BR-11) offers a donation type the product comes from (SHD-03 §7.4; the SHD-03 BR-6 offer check with ONB-05 BR-18): "Donors who come because of this level cannot give PRODUCT here".
- **BR-7 Product level.** For each basis product and group, STK-02 reads the current STK-01 figures (STK-01 BR-25):
  - (a) stale or never counted (STK-01 BR-14): the product level is unknown;
  - (b) days of supply absent with `adi_not_set`: unknown;
  - (c) days of supply absent with `no_regular_issue`: the product does not contribute for that group;
  - (d) otherwise, with days of supply as STK-01 BR-15 rounds them: critical when they are lower than "critical below"; needed when they are at least "critical below" and lower than "sufficient from"; sufficient when they are at least "sufficient from".

  Only the available bucket counts [02 §14.1.2 inv. 1].
- **BR-8 Group level from stock.** The derived level of a group is critical if any contributing product is critical; otherwise needed if any is needed; otherwise sufficient if every contributing product is sufficient; otherwise unknown, including when no product contributes. A fresh shortfall therefore always shows, while "sufficient" needs fresh evidence from every contributing product. Each group reads only its own stock; compatible groups never stand in for one another [01 §10.6 M-08].
- **BR-9 Level time.** Every level carries the time of its evidence:
  - derived critical or needed: the latest count time among the contributing products at that level;
  - derived sufficient: the oldest count time among the contributing products;
  - manual: the time it was set or last renewed;
  - floor (V1), where the floor changes the level: the later of the base level's time and the time the most recently activated or changed covering declaration became active or changed;
  - unknown: no level time; staff surfaces show the latest count time of any basis product as "last count".

  A level time is never the time of a recomputation: a change of bands, average daily issue, link or publication may change the level but keeps the evidence time. Times are Asia/Tashkent [01 §1.4 R-DATE-01], with no daylight saving.
- **BR-10 Recomputation.** STK-02 recomputes a site's levels on every STK-01 signal (update, correction, void, tracked products, average daily issue, stock source; STK-01 BR-25); on every S3 save; at the moment the age of a contributing count reaches `need_level.stale_after_hours` (STK-01 BR-14), whatever the day or hour; when a manual level is set, renewed or ends; when a floor starts, changes or ends; and when the link changes. A change of site state, centre state, capability or flag re-evaluates publication (BR-3). Derivation and the freshness timer run for every site in `site.draft`, `site.active`, `site.temporarily_closed` or `site.closed` until it is archived, whatever its publication status. An effective level that changes is a `need_level` transition; one that stays the same only takes the new level time. Recomputation gives the same result however often it runs, so a repeated STK-01 signal changes nothing. A recomputation that cannot complete keeps the previous level and its time, and that level still turns unknown, or its manual level still ends, on time, so no level looks fresher than its evidence. Consumers show every change, including a turn to unknown, within `public_pages.publish_lag_minutes`.
- **BR-11 Linked sites.** A site whose stock is kept at another site (STK-01 BR-6) has no need basis, bands or manual levels of its own.
  - Its base level for each group is the source's base level with the source's level time, whatever the source's state (`site.draft`, `site.active` or `site.temporarily_closed`, the only states STK-01 BR-6 allows for a source) and publication status. Floors that cover the linked site apply to it (BR-17), and its publication follows its own state, listing, capability and flags (BR-3).
  - A collection point therefore stays published from a temporarily closed source while that source's stock is still counted. While the source is a draft or temporarily closed, S1 at both sites shows: "SOURCE is not open: levels at SITE still come from its stock. If SOURCE no longer stores SITE's blood, link SITE to another site (STK-01 S4) or set levels at SOURCE." This answers STK-01 question 4, and deliberately differs from its recommended default for a temporarily closed source (question 11).
  - Staff set manual levels for a linked site at its source; for ONB-01 CL-10 a linked site is ready when its source is (BR-12).
  - A site that becomes linked ends its manual levels with `site_linked` (BR-15). When the link ends, the site records its own stock with nothing tracked (STK-01 BR-6), so its derived levels are unknown until its basis fills (BR-5).

**Manual levels**

- **BR-12 Setting a manual level.** A full-rights user sets a manual level for one or more groups of a site:
  - level `critical`, `needed` or `sufficient`, never unknown (to return to stock, end the manual level, BR-15);
  - a reason from the CFG-07 family `need_level_override` [staff]: `stock_count_unavailable`, `known_demand_ahead`, `stock_data_wrong`, `regional_instruction` or `other`;
  - a note of 10 to 300 characters, required for `other`; a note holding a run of nine or more digits, such as a phone number or PINFL, needs the tick "This names no donor or patient", as in STK-01 BR-26;
  - "valid until", by default `need_level.manual_valid_hours` after the commit; the user may choose an earlier end at least one hour after the commit, never a later one. When the end falls outside the site's reception hours (ONB-02 BR-6) or on a non-working day (CFG-03 BR-22), S2 and the bot confirmation say "Ends DATE TIME, outside reception hours: renew before then, from the portal or the bot".

  It is allowed while the site is `site.draft`, `site.active` or `site.temporarily_closed` and the centre is `centre.onboarding` or `centre.active`, and refused on a linked site (BR-11) or where BR-1 fails. It takes effect at commit and is never back-dated. Setting a level less severe than the group's known derived level needs the warning tick "Stock counted at TIME indicates LEVEL", stored with the setting; from V1, setting `sufficient` for a group covered by a declaration shows "Shortage declared: the public sees 'Needed' until DATE TIME" (BR-17). Several groups set together share one commit, set time and "valid until". A new manual level for a group replaces the one in force, which ends with cause `replaced`. For ONB-01 CL-10, a site without an STK-01 baseline is ready when each of its eight groups has a manual level in force at the go-live commit; a linked site is ready when its source is.
- **BR-13 While in force.** A manual level is the group's base level until it ends [02 §14.1.2 inv. 2]: stock updates keep refreshing the stock and the derived level, which staff see beside it, but do not change the base level. When the derived level becomes more severe than the manual level (critical is more severe than needed, needed than sufficient), the author and the `centre_inventory` staff covering the site, or the `centre_admin`s covering it if none, receive one divergence notice per manual level and group.
- **BR-14 Renewal.** Before it ends, a full-rights user may renew a manual level: level, reason and note stay, the validity restarts at the renewal commit for `need_level.manual_valid_hours`, and the level time becomes the renewal time. A renewal is checked as a new setting: when the known derived level is then more severe, the BR-12 warning tick is needed again. Renewals are unlimited and each is recorded; their share is a KPI (section 12), so a centre that cannot count regularly can run on manual levels openly (A10).
- **BR-15 Ending.** A manual level ends at its "valid until" time; when a full-rights user ends it ("End now", which is its expiry brought forward); when it is replaced (BR-12); when the site reaches `site.closed` or becomes linked; or when BR-1 fails. The cause is recorded: `expired`, `ended_early`, `replaced`, `site_closed`, `site_linked` or `capability_withdrawn`. The base level then becomes the derived level, which is unknown without fresh stock [02 §14.1.3]. A manual level belongs to the site, not to its author: it runs on when the author's assignment ends. An expiry, and an end or replacement by someone other than the author, are notified to the author and to the `centre_inventory` staff covering the site, or the `centre_admin`s covering it if none (section 9); NTF-01 drops the message for anyone whose assignment no longer covers the site (NTF-01 BR-12).
- **BR-16 Keep current levels.** One action for a site, in S1 and the staff bot, with one confirmation that lists what will happen to each group and the end time, with the information line of BR-12.
  - For every group whose base level is known, it sets a manual level equal to that base level with reason `stock_count_unavailable` and the default validity, or renews the manual level in force (BR-14).
  - Two kinds of group are listed and left as they are: groups at unknown ("No current information: unchanged"), and groups whose manual level is less severe than their known derived level ("Check first: stock counted at TIME indicates LEVEL"), which the user renews or replaces one by one in S2 with the BR-12 tick.
  - A floor is never copied into a manual level.
  - The action is all or nothing: if any group's manual, base or derived level changed after the list was shown, nothing is saved and the refreshed list is shown (BR-22). It is offered when at least one group's base level is known.

**Shortage floor**

- **BR-17 Floor (V1).** While at least one shortage declaration in `shortage.active` [02 §14.2] covers a site and a group (centre scope from OUT-03, regional scope from the `regional_coordinator`, a national alert from CNT-03 or a mass-casualty emergency from CNT-05; a declaration naming `any` covers all eight groups), a group whose base level is `need_level.sufficient` has the effective level `need_level.needed`. A critical, needed or unknown base level is unchanged: the floor never sets `critical` and never hides `unknown`, so a site without fresh evidence never takes a colour from a declaration [02 §14.1.2 inv. 3, 5; 02 §17 OI-23; CNT-03 BR-15]. A declaration naming a component covers its named groups whatever the component, because a level is per group (BR-2); the banners of OUT-03 and CNT-03 name the component. The floor ends when no covering declaration is active, and the effective level returns to the base level. Manual levels keep running beneath a floor; S1 and S2 name the covering declarations. Before V1 no declaration exists and the rule has no effect.

**Readers and effects**

- **BR-18 Critical Task.** The Task [02 §1.5] belongs to a stock-keeping site (a site that records its own stock) and a group, so that a group critical at a store and at the collection points it supplies gives one Task.
  - **Opening:** when a group's level at a stock-keeping site enters `need_level.critical`, `system` opens a Task for that site and group, unless one is open, provided the site or a site linked to it is `site.active` in a `centre.active` centre and BR-1 holds. Publication does not matter: an unlisted department site's or an unlaunched region's critical stock is still the centre's to act on. A site that becomes active (go-live, reopening) while the group is critical, and from V1 a covering declaration that ends while it is critical, open the Task then.
  - **Named sites:** the Task names every active site that shows the group as critical, with its publication status (BR-3), and keeps that list current while it is open.
  - **Recipients:** the `centre_coordinator`s whose usable assignment covers the stock-keeping site or a named site, or the `centre_admin`s covering them when no `centre_coordinator` does.
  - **Content:** named sites, group, level time and source, and the basis products' days of supply with count times (portal only, never in the bot); "Compose outreach" opens the OUT-01 composer (OUT-01 S2), and from V1 "Declare a shortage" opens an OUT-03 draft.
  - **Notice:** a portal notice and a staff-bot notice accompany the opening inside the reception hours of a named site on its working days, otherwise at the next such opening, at most once per stock-keeping site and group per calendar day.
  - **Closing:** a person the Task is addressed to closes it with `outreach_composed`, optionally naming an OUT-01 broadcast of the centre created after the Task opened, `shortage_declared` (V1) or `no_action_needed` with a note of 10 to 300 characters; `system` closes it with `level_left_critical`, with `site_unavailable` when no named site is active any more, the centre leaves `centre.active` or BR-1 fails, and from V1 with `shortage_declared` when a declaration covering the group at a named site becomes active.
  - It is not opened while a shortage declaration covering that group at a named site is active (V1).

  The Task sends nothing to donors [02 §14.1.2 inv. 4; 02 §14.2.2 inv. 1].
- **BR-19 Lists and venue readers.** STK-02 provides:
  - per site, the publication status and, for a published site, the eight effective levels with their level times; for a site shown as unknown, `need_level.unknown` for every group without a time; for a site not published, nothing;
  - for an area (national; an SHD-01 region; an SHD-01 district or city; or a point with an SHD-02 radius preset), the "especially needed" list of every published site and group at `need_level.critical`, and the "also needed" list of every published site and group at `need_level.needed`. Each item carries the group, the site (name, number, centre, district, coordinates) and the level time. Groups come in SHD-03 BR-22 order; consumers order the sites (PUB-03 BR-8, APT-01 by distance). A site belongs to the area of its own current SHD-01 code [03 §3, §7].

  APT-01's "Group needed" filter matches venues whose published level for that group is critical or needed. From V1 a mobile session (SCH-05) shows the levels of the site it is held under (ONB-03). Readers: PUB-03 BR-11, APT-01 BR-16, CNT-02 `needs_by_group`, DPR-02, RSP-02; from V1 DRV-07 and NTF-06; from V2 PUB-09.
- **BR-20 Donor-facing rules.**
  - (a) No level and no level change sends a message to anyone outside the centre; donors hear about needs only through broadcasts (NTF-05, OUT-01, and OUT-03 from V1) under the contact budget (SHD-08) [02 §14.1.2 inv. 4].
  - (b) Copy says what a level means for that place and group and stays non-emotive [00 §5.6 WR-10]: it never says that another group can stand in, that a donation goes to a named patient, or that a family's request depends on the level. Working explanations are in section 11.
  - (c) DPR-02 and RSP-02 highlight the donor's group exactly as recorded, with its confirmation level (SHD-03 §7.5), and never infer it; a donor without a known group sees all eight.
  - (d) Levels change no eligibility, booking, intent, matching or request rule, and never tell a particular donor to come: DPR-02 and RSP-02 combine them with the donor's own status (waiting period, deferral). Demand-based capacity controls belong to SCH-02 (V1).
- **BR-21 Staff and oversight readers.** STK-01 S1, MOD-01 and, from V1, SCH-02, OUT-03, CNT-03, STK-04, CTR-03, CTR-04 and ANA-01 receive per site and group: the effective, base and derived levels; the level source (`stock`, `manual`, `floor` or `none`); the level time; the stock-keeping site; a manual level's "valid until" and reason code; "Manual levels only"; covering declarations; and the publication status with its reason. Notes appear only where S4 is visible. Viewers without M34 rights, including a `platform_moderator` approving a request on a centre's behalf (`OD-06`), see in MOD-01 only what BR-19 gives the public, as STK-01 BR-30 does for figures. Regional and national views list per-site levels and counts of sites per level, never one colour for an area [02 §14.1.2 inv. 6]; their counts use the level consumers receive, so a site shown as unknown counts as unknown (ANA-01 E-4).

**Safeguards and records**

- **BR-22 Concurrency.** Every S2, S3 and staff-bot write carries the values it was based on and is checked at commit [02 §1.6 R-4]: for setting, renewing or ending a manual level, the group's manual level in force (whether there is one, its level and its end) and, for setting or renewing, the derived level that decided the BR-12 warning; for S3, the site's settings; for "Keep current levels", every listed group (BR-16). If one of them changed in the meantime, the write is refused with "Changed by ROLE at TIME", or "Stock counted at TIME" for a new count, and the current values. A stock update that leaves those values unchanged does not refuse the write. A repeated submission or double tap gets "Already set at TIME". The first committed write wins. A stock update and a manual level committed at the same moment give the same result in either order, because a manual level in force always wins.
- **BR-23 Scope and safeguards.** Every write checks the role, its site scope, the working context (ACC-07 BR-12) and the current undertaking at commit [00 §4.7 SG-5, SG-6]. Nobody acts on a centre's behalf in STK-02: `platform_admin` reads only, and stops publication through the CFG-06 per-centre flag, which leaves stock and internal levels running, or through CTR-05, which stops STK-01 and STK-02 [00 §4.7 SG-7]. STK-02 handles no personal data about donors or patients and no health data, so none of its actions is a sensitive action under SG-4; the staff bot applies the session rules of ONB-06.
- **BR-24 Audit.** PRV-03 records, each with actor, role, scope, channel (`system`, `web` or `staff_bot` [02 §1.6 R-2]) and time [00 §4.7 SG-13]:
  - every effective-level transition with its change source (`automatic`, `portal` or `staff_bot` [02 §14.1.2 inv. 7]), its cause (a stock update, correction or void; a stock-settings change; a need-settings change; a manual level set, renewed or ended; the freshness timer; a link change; from V1 a declaration starting, changing or ending), the triggering record and the before and after values;
  - every manual level set, renewal and end with its cause; every S3 change, the basis and "Manual levels only" included; every publication status change with its reason; every Task opening and outcome; and every CSV export.

  Reads are not audited, because STK-02 shows no personal data beyond staff authorship.
- **BR-25 History and retention.** History is kept for `stock.history_retention_months`, aligned with Ministry of Health Regulation 2556 (registered 15.01.2014, amended 2016 and 2022) Art. 17 as in STK-01 BR-26, then reduced to the effective level, level source and publication status at 23:59 per site, group and day, which ANA-01 reads. Full-rights users export a site's history for a period as CSV with roles instead of names; a text cell that begins with =, +, - or @ is prefixed with an apostrophe so that a spreadsheet never runs it (STK-01 BR-26). After a staff account is deleted (ACC-06), its entries show the role only.
- **BR-26 Staff bot.** The staff bot (ONB-06) offers the S1 and S2 operations for the user's sites in the working context: view levels, "Keep current levels", set a level for one or more groups, renew, and end one or all manual levels. They are the same operations with the same checks, warnings (as an extra confirmation step) and audit, recorded with channel `staff_bot` [00 §5.3 DP-4]. Read roles get the level message without action buttons. Settings (S3) and history (S4) stay in the portal. A button tapped after the state moved gets "This is no longer possible" with the current level [02 §1.6 R-4].

**Configurable parameters.** The two seed parameters are new and proposed for [02 §16.12] under [00 §5.5 RF-2] (question 1). STK-02 owns the `need_level.*` timers ([02 §17 OI-17]) and sets their units, defaults and ranges here, as CFG-03 open question 11 asks. Until CFG-03 lists them under its BR-28 (question 6) they are seeded at deployment; then a `platform_admin` changes them through CFG-03 with a second `platform_admin` as checker (CFG-03 BR-4), audited. A change applies to commits and timers from its approval and never to records already stored: manual levels keep their "valid until", saved bands stay, and derived levels are recomputed at once against a new freshness window.

| Parameter | Default | Who can change (range) |
|---|---|---|
| `need_level.stale_after_hours` [02 §16.12] | 72 | `platform_admin` (24-168; at least 12 above the reminder; never below `need_level.manual_valid_hours`) |
| `need_level.stale_reminder_hours` [02 §16.12] | 48; STK-01 BR-23 reads it | `platform_admin` (12 up to the freshness window minus 12) |
| `need_level.manual_valid_hours` [02 §16.12] | 72 | `platform_admin` (12 up to the freshness window, so that no manual level is older than stock evidence may be, G2) |
| `need_level.default_critical_below_days` (new, proposed) | 2.0 | `platform_admin` (0.1-30.0; below the sufficient seed); seeds only |
| `need_level.default_sufficient_from_days` (new, proposed) | 5.0 | `platform_admin` (0.2-60.0); seeds only |
| Need basis, "Manual levels only" and bands per site | BR-5, BR-6 | Full-rights users of the site in S3 |
| CFG-06 feature flag for public need levels | On wherever the region is launched | `platform_admin` in CFG-06, per region and per centre (question 8) |

The seed values are proposed, modelled on NHS Blood and Transplant red-cell practice (a target of 6 days of stock; the national Amber alert of July 2024 came with O− at 1.6 days; research nhs-give-blood §2.13, center-operations §2.9); the RBTC confirms or replaces them (question 2). Read, not owned: `public_pages.publish_lag_minutes` (PUB-03), `stock.history_retention_months` (STK-01), `shelf_life.*` [01 §11] through SHD-03 for the BR-6 warning, and, from V1, the `shortage.*` timers [02 §16.12].

## 7. Data

No field holds personal data about donors or patients, or health data. The only personal data are staff references, and notes must not name anyone (BR-12; section 10).

### 7.1 Site need-level settings

| Field | Type | Required | Validation / allowed values | Notes (personal data; visible to) |
|---|---|---|---|---|
| Site | ONB-03 site | Yes | Records its own stock (STK-01 BR-6); BR-1 | Organisation data; M34 roles in scope |
| Need basis | Set of SHD-03 product codes | Empty only with "Manual levels only" | Tracked products except P-RBC-WSH and P-GRN (BR-5) | Not personal; staff only |
| Manual levels only | Yes or no | Yes; default no | Required to save an empty basis (BR-5) | Not personal; staff and oversight (BR-21) |
| Critical below | Decimal, one place, per basis product and group | Yes per basis product | 0.1 to 99.8; lower than "sufficient from" (BR-6) | Days of supply; staff only |
| Sufficient from | Decimal, one place, per basis product and group | Yes per basis product | 0.2 to 99.9 | Days of supply; staff only |
| Band origin | `seeded` or `custom`, per value | System | BR-6 | "Differs from default" marker; staff and oversight |
| Warnings ticked | Shelf life; donation types not offered | When raised | BR-6 | Stored with the change; staff only |
| Changed by, at | Staff reference; date-time | System | — | Staff personal data (section 10); audit (BR-24) |

### 7.2 Need level (one per site and group)

| Field | Type | Required | Validation / allowed values | Notes (personal data; visible to) |
|---|---|---|---|---|
| Site; stock-keeping site | Site references | System | The site itself, or its source when linked (BR-11) | Not personal; staff only |
| Group | Group code | Yes | The eight codes of SHD-03 §7.5 | Never `any` or unknown |
| Effective level | `need_level` state | System | `unknown`, `sufficient`, `needed`, `critical` [02 §14.1.1] | Public when published (BR-19) |
| Base level; derived level | Level values | System | BR-8, BR-11, BR-12 | Staff only; not lifecycle states |
| Product levels | Per basis product: level, days of supply or reason (`adi_not_set`, `no_regular_issue`, stale), count time | System | BR-7 | Staff only; never in a staff-bot message (BR-4) |
| Level source | `stock`, `manual`, `floor`, `none` | System | BR-21 | Staff only |
| Level time; last count | Date-time, Asia/Tashkent | System | BR-9 | Level time public when published |
| Publication status; reason | `published`, `shown_unknown`, `not_published`; reasons `site_not_listed`, `capability`, `flag_off_region`, `flag_off_centre`, `site_temporarily_closed`, `centre_suspended` (proposed keys) | System | BR-3 | Consumers receive the status; the reason is staff only |
| Covering declarations | Shortage references | V1 | BR-17 | Staff only; the banner is OUT-03's or CNT-03's |

### 7.3 Manual level (one record per site and group per setting)

| Field | Type | Required | Validation / allowed values | Notes (personal data; visible to) |
|---|---|---|---|---|
| ID | Identifier | System | Unique | Shown in S4 |
| Site; group | References | Yes | BR-12; not a linked site | |
| Level | `critical`, `needed`, `sufficient` | Yes | Never `unknown` | Public as the effective level when published |
| Reason | CFG-07 `need_level_override` code | Yes | Five codes (BR-12) | Staff only |
| Note | Text | For `other` | 10 to 300 characters; a run of nine or more digits needs the tick "This names no donor or patient" | Staff only, where S4 is visible; must not name a person |
| Set by; channel | Staff reference with role; `web` or `staff_bot` | System | — | Staff personal data; the name for full-rights users, the role elsewhere |
| Set at; valid until | Date-times, Asia/Tashkent | System; "valid until" chosen within BR-12 | — | Several groups set together share these times |
| Renewals | Date-times with staff references | System | BR-14 | Staff personal data |
| Warning ticked | Yes or no | When raised | BR-12, BR-14 | Staff only |
| Ended at; end cause | Date-time; `expired`, `ended_early`, `replaced`, `site_closed`, `site_linked`, `capability_withdrawn` | System | BR-15 | Staff only |

### 7.4 Level change

| Field | Type | Required | Validation / allowed values | Notes (personal data; visible to) |
|---|---|---|---|---|
| Site; group | References | System | — | |
| From; to | `need_level` states | System | Recorded only when the effective level changes | |
| Change source | `automatic`, `portal`, `staff_bot` [02 §14.1.2 inv. 7] | System | BR-24 | Staff only |
| Cause; trigger | `stock_update`, `stock_correction`, `stock_void`, `stock_settings`, `need_settings`, `manual_set`, `manual_renewed`, `manual_ended`, `freshness`, `link`, `floor_started`, `floor_changed`, `floor_ended` (proposed keys), with a reference to the triggering record | System | BR-10, BR-24 | Linked in S4; staff only |
| At; actor | Date-time; staff reference or `system` | System | — | Staff personal data |

### 7.5 Critical Task

| Field | Type | Required | Validation / allowed values | Notes (personal data; visible to) |
|---|---|---|---|---|
| Stock-keeping site; group | References | System | One open Task per stock-keeping site and group | |
| Named sites | Site references with publication status | System | Active sites showing the group as critical (BR-18) | Staff only |
| Opened at; recipients | Date-time; staff references | System | BR-18 | Staff personal data |
| Outcome | `outreach_composed`, `shortage_declared` (V1), `no_action_needed`, `level_left_critical`, `site_unavailable` (proposed keys) | When closed | A note of 10 to 300 characters for `no_action_needed` | Staff only |
| Broadcast | OUT-01 broadcast reference | No | A broadcast of the centre created after the Task opened | For `outreach_composed` |
| Closed at; by | Date-time; staff reference or `system` | When closed | — | Audit (BR-24) |

**Reference data:** SHD-03 products with their "comes from" types, shelf-life parameters, groups and display order; the CFG-07 family `need_level_override`; ONB-03 sites with states, listing and stock links; ONB-02 reception hours; ONB-05 opt-in donation types; the CFG-03 holiday calendar and working days; CTR-05 capabilities; CFG-06 flags; SHD-01 regions and districts; SHD-02 coordinates and radius presets; LOC-01 notation; ACC-07 roles and scopes. **Seeded data assumed at MVP:** the `need_level.*` values of section 6, seeded at deployment until CFG-03 lists them (question 6); the CFG-07 family `need_level_override`, accepted in CFG-07; the CFG-06 flag for public need levels, on in every launched region (question 8); SHD-03 seed version 1 with the `shelf_life.*` defaults of [01 §11] (CNF-52). No STK-02 rule waits for a V1 editor.

## 8. Edge cases and error handling

| # | Scenario | Expected behaviour / business handling |
|---|---|---|
| E-1 | A count moves O− below its "critical below" band | `need_level.critical`; on the "especially needed" list where published; one Task (BR-7, BR-8, BR-18) |
| E-2 | Days of supply exactly on a band | The upper level applies: on "critical below" the level is needed, on "sufficient from" it is sufficient (BR-7) |
| E-3 | Two basis products disagree | The more severe fresh level wins (BR-8) |
| E-4 | One basis product stale, another fresh | "Sufficient" is impossible; a fresh critical or needed still shows (BR-8) |
| E-5 | Average daily issue not set for a group | That product is unknown for the group; S1 gives the reason and links to STK-01 S4 (BR-7) |
| E-6 | Average daily issue 0.0 for every basis product of a group | Unknown with the reason "no regular issue"; S1 suggests entering a small average daily issue in STK-01 S4 or setting a level by hand (BR-7) |
| E-7 | A site goes live without counts (CL-10 waived) | Unknown until a count or a manual level (BR-3, BR-7) |
| E-8 | Last count on Friday afternoon, nobody counts at the weekend | Unknown when the count's age reaches the window, whatever the hour; STK-01 reminders come first (BR-10) |
| E-9 | A long holiday (Navro'z, New Year) [03 §10] | "Keep current levels" on the last working day; its confirmation says when the levels end during the holiday; renewal from the bot during it (BR-12, BR-14, BR-16) |
| E-10 | A manual level contradicted by a new count | The manual level stays; one divergence notice (BR-13) |
| E-11 | A manual level less severe than fresh stock | Warning tick required (BR-12) |
| E-12 | A manual level ends while stock is stale | Unknown (BR-15) |
| E-13 | A manual level ends while stock is fresh | The derived level with its own count time (BR-9, BR-15) |
| E-14 | Two staff change the same group at once | The first commit wins; the second is refused with the current values (BR-22) |
| E-15 | Double tap or resubmitted form | One change; "Already set at TIME" (BR-22) |
| E-16 | A bot button tapped after another user changed the level | "This is no longer possible" with the current level (BR-26) |
| E-17 | Reason `other` without a note | Refused at the field (BR-12) |
| E-18 | Staff want "unknown" because the figures are wrong | Not offered: void the count in STK-01 (STK-01 BR-19), set a level with `stock_data_wrong`, or use "End now" (BR-12, BR-15) |
| E-19 | A collection point whose stock is kept at the main building | The source's levels and times; a manual level there is refused with "Set levels at SITE" (BR-11) |
| E-20 | The source is temporarily closed while the linked point stays open | The point keeps showing levels from the source's stock while it is counted; S1 at both sites shows the BR-11 notice (BR-11) |
| E-21 | The link ends because the source closed | The point records its own stock with nothing tracked, so every level is unknown; STK-01's "Stock source ended" Task covers set-up, and the basis fills by BR-5 once products are tracked (BR-5, BR-11) |
| E-22 | A basis product stops being tracked | It leaves the basis; with no basis product left every level is unknown, and "Choose need-level products" opens if another eligible product is tracked (BR-5) |
| E-23 | A product other than P-RBC or P-WB joins the basis | All sixteen bands must be entered first (BR-6) |
| E-24 | Bands loosened to flatter the picture | Recomputed at save with the level times unchanged, audited and marked "Differs from default" for oversight (BR-6, BR-21, BR-24) |
| E-25 | Site temporarily closed | Shown as unknown; manual levels allowed, and published at reopening if still in force; no Task while no named site is active (BR-3, BR-12, BR-18) |
| E-26 | Centre suspended | Shown as unknown; screens read-only; manual levels run to their end; Tasks close with `site_unavailable` (BR-3, BR-12, BR-18) |
| E-27 | Site or centre closed | Not published; manual levels end with `site_closed`; history kept (BR-3, BR-15, BR-25) |
| E-28 | Capability withdrawn (facility type change, `OD-04`) | As BR-1: manual levels end, Tasks close, nothing is published, derivation continues on ageing figures |
| E-29 | Region or centre not switched on for public need levels (CFG-06) | Derived and used inside the centre; not published; a critical group still opens the Task (BR-3, BR-18) |
| E-30 | A department site that is not a public venue | Not published; MOD-01 still shows its levels; a critical group opens the Task (BR-3, BR-18, BR-21) |
| E-31 | A draft site during onboarding | Derivation and manual levels allowed, nothing published, no critical Task; CL-10 (BR-3, BR-12, BR-18) |
| E-32 | A shortage declared while stock is sufficient (V1) | Needed for the declared groups while it lasts (BR-17) |
| E-33 | A declaration naming `any` (V1) | Every sufficient group shows needed (BR-17) |
| E-34 | Overlapping centre declaration and national alert (V1) | One floor until the last covering declaration ends (BR-17) |
| E-35 | A group moves in and out of critical on one day | The Task closes and reopens; one bot notice per stock-keeping site and group per day (BR-18) |
| E-36 | Critical while a declaration covers the group (V1) | No Task (BR-18) |
| E-37 | No centre coordinator covers the site | The Task goes to the `centre_admin`s covering it (BR-18) |
| E-38 | STK-02 does not answer a consumer | Consumers show unknown (PUB-03 E9, APT-01 BR-30); no old colour (BR-10) |
| E-39 | A recomputation cannot complete | Previous level and time kept; it still turns unknown on time (BR-10) |
| E-40 | Staff game levels: critical everywhere to attract donors, or sufficient to keep them away | Audit with authors, the S4 author filter, the manual-share KPI, CTR-03 and CTR-04 from V1; `platform_admin` can switch the centre's publication off (BR-3, BR-23, BR-24) |
| E-41 | Staff want levels on the door or in their own Telegram channel | No printable level sheet; the PUB-03 QR sheet opens the live page (BR-4) |
| E-42 | An old bot message or (V1) channel post is forwarded | It carries its level time (BR-4) |
| E-43 | A donor with a self-declared group | Highlighted as recorded, with its confirmation level (BR-20) |
| E-44 | "Sufficient for all groups" shown while a family needs replacement donors | The explanation states that levels describe stock only and that families follow their request (REQ-04) (BR-20, section 11) |
| E-45 | Mass-casualty emergency (V1) | Sufficient groups show needed; critical and unknown stay; instructions such as "do not all come at once" come from CNT-05 (BR-17) |
| E-46 | STK-01 sends "Stock data stale" while manual levels cover every group | Public levels stay as set; STK-02 gives STK-01 the effective levels so that its notice names only groups that turned unknown (question 10) (BR-21) |
| E-47 | A manual level's author leaves and the account is deleted | Entries show the role only (BR-25) |
| E-48 | Time zone and clocks | Asia/Tashkent without daylight saving; the window counts calendar hours from the count time; server time decides (BR-9, BR-10) |
| E-49 | A basis product closed in the catalogue | It stays in the basis while tracked (BR-5) |
| E-50 | A declaration (V1) covers a group whose base level is unknown | Stays "No current information": the floor never hides unknown; S1 shows the declaration on the row so that staff count or set a level (BR-17) |
| E-51 | A declaration naming a component, for example platelets for O+ and AB− (V1) | The floor applies to the named groups whatever the component; the banner names platelets (BR-17) |
| E-52 | A covering declaration becomes active while the critical Task is open (V1) | The Task closes with `shortage_declared` by `system` (BR-18) |
| E-53 | A covering declaration ends while the group is still critical (V1) | The Task opens then (BR-18) |
| E-54 | A group critical at a store and at the collection point it supplies | One Task for the store and group, naming both sites with their publication status (BR-18) |
| E-55 | The source is temporarily closed and its stock is moved out and counted as zero | The linked point shows critical; S1 at both sites shows the BR-11 notice and the Task names the point; staff re-link the point (STK-01 S4) or set levels at the source (BR-11, BR-18) |
| E-56 | The source is still a draft while the linked point is active | The source's levels feed the point; S1 shows the BR-11 notice (BR-11; STK-01 BR-6) |
| E-57 | An implausible basis: platelets with "sufficient from" above their shelf life, or red cells at a plasma-only point | A warning tick each (BR-6) |
| E-58 | No available units of a product with a regular issue | Always critical, because "critical below" is at least 0.1 (BR-6, BR-7) |
| E-59 | A site whose counts cannot be trusted | "Manual levels only"; no repeated Task; the manual share is visible to oversight (BR-5, BR-21) |
| E-60 | P-RBC becomes tracked at a site whose basis is empty | It joins the basis with its last saved bands at the site, or the seeds, unless "Manual levels only" is chosen (BR-5) |
| E-61 | The average daily issue or the bands change without a new count | Recomputed at once; the level time stays the count time; the cause is recorded (BR-9, BR-10, BR-24) |
| E-62 | A void makes an older count current again, and that count is already stale | The level turns unknown at once. A paper back-entry cannot do this: it becomes current only when newer than the current count, so it can only freshen a level (BR-10; STK-01 BR-13, BR-19) |
| E-63 | A manual level is renewed while fresh stock indicates a more urgent level | The warning tick is needed again (BR-14) |
| E-64 | "Keep current levels" while a manual "Sufficient" contradicts fresh critical stock | That group is listed "Check first" and left as it is (BR-16) |
| E-65 | A manual level ends at night or on a holiday | Said at setting; the end notice waits for the next reception hours; the bot renews at any time (BR-12, BR-15, section 9) |
| E-66 | The author's assignment ends while the manual level is in force | The level runs to its end; notices go to the remaining inventory staff and never to the former author (BR-15; NTF-01 BR-12) |
| E-67 | A staff member without a linked staff-bot chat | Portal notice and Task (section 9; NTF-01 BR-23) |
| E-68 | Staff with assignments at two centres | Actions only in the current working context; the bot lists that context's sites (BR-23, BR-26; ACC-07 BR-12) |
| E-69 | A note holding a phone number or PINFL | The tick "This names no donor or patient" is required (BR-12) |
| E-70 | A CSV export of a note that begins with "=" | The cell is prefixed with an apostrophe (BR-25) |
| E-71 | `platform_admin` shortens the freshness window | Refused while it would fall below `need_level.manual_valid_hours`; once approved, derived levels are recomputed at once and older evidence turns unknown, while manual levels keep their end (section 6) |
| E-72 | SHD-01 renames or splits the district of a site | Lists use the site's current SHD-01 code; history keeps the code valid at the time (BR-19; [03 §7]) |
| E-73 | A `platform_moderator` approves a request for the centre after hours (`OD-06`) | MOD-01 shows only the published level and its time; no source, reason, note or figure (BR-21) |
| E-74 | A site with manual levels in force becomes linked | Its manual levels end with `site_linked`; the source's levels apply (BR-11, BR-15) |
| E-75 | Regional counts per level while a site is temporarily closed (V1) | The site counts as unknown (BR-21; ANA-01 E-4) |
| E-76 | A critical group at an active site whose region is not yet launched | The Task opens naming the site "Not published: region not switched on"; no public surface shows the level (BR-3, BR-18) |

**Degraded connection and paper fallback** [00 §5.3]

| Step | Degraded | Offline or platform unavailable | Paper fallback | Back-entry and reconciliation |
|---|---|---|---|---|
| Derive levels from a count | Only a confirmed STK-01 update recomputes; S1 shows the last loaded view with its load time | No count reaches Bedonor; published levels keep their own times and turn unknown on time | The store register or the STK-01 count sheet (STK-01 S6) [00 §5.3 DP-5] | STK-01 back-entry: an earlier record never changes levels; a back-entered count that becomes current recomputes at entry with its own count time as the level time, and a stale one leaves the level unknown; levels are never back-dated |
| Set, renew or end a manual level in the portal | Shown as set only when confirmed; otherwise "Not saved, try again" [00 §5.3 DP-1] | Use the staff bot on mobile data [00 §5.3 DP-4]; with Bedonor unavailable nothing changes and levels turn unknown on time, which is safe | None: paper cannot turn unknown, so the public signal degrades to "No current information" instead | Set again once online; a manual level starts at its commit |
| Staff-bot actions | Confirmed only after commit; repeated taps refused (BR-22) | Not possible without mobile data | — | — |
| Read levels (S1, MOD-01) | The last loaded view with its load time, never shown as live | Not available | A phone call to the store | None |
| Public display | Changes arrive within the publication lag | Cached pages show each level with its time; consumers show unknown past the window (BR-4) | The PUB-03 QR sheet points to the live page | None |
| Critical Task and notices | Bot notices are delivered when Telegram reaches the addressee; portal notices appear at the next load (NTF-01 BR-23) | Sent after recovery if still relevant; the Task stays | — | A Task whose level left critical meanwhile closes itself (BR-18) |
| Settings (S3) | As the portal | Not possible | — | Entered online; effective at save, never back-dated (BR-6) |

Need levels never gate a donor-safety step and create no ledger record, credit or donor message, so DP-2 and DP-8 do not apply.

## 9. Notifications and integrations

Every STK-02 message goes to centre staff and is transactional (T); none goes to donors, requesters or the public [02 §14.1.2 inv. 4]. Messages go through NTF-01 with NTF-03 templates in the addressee's `staff_language` (LOC-01 BR-3, BR-11): a portal notice is always placed (NTF-01 BR-23), and the staff bot carries the message where ONB-06 links a chat (NTF-01 BR-12); the template keys allow neither SMS nor email. NTF-01 sends them only while the addressee's assignment covers the site at the attempt and drops them otherwise (NTF-01 BR-12), and the suspension, deletion and death cascades override them [00 §5.1 MS-6]. Their class is `personal`: internal operational data with no health information about anyone, which must never reach a public channel [00 §5.1]; they name no donor or patient and carry no count, days of supply or average daily issue (BR-4). Tasks appear at once; notices that would fall outside the reception hours of the site concerned (ONB-02 BR-6) or on its non-working day (CFG-03 BR-22) carry a not-before time of its next opening (NTF-01 BR-5).

| Message | Trigger | Recipient | Class | T or B | Channels | Timing and throttling | Content |
|---|---|---|---|---|---|---|---|
| Group critical | BR-18 Task opened | `centre_coordinator`s covering the stock-keeping site or a named site, else the `centre_admin`s covering them | `personal` | T | Task; portal notice; staff bot | Inside the reception hours of a named site on its working days, else at the next opening; at most one notice per stock-keeping site and group per calendar day | Named sites with publication status, group, level time and source; "Compose outreach"; from V1 "Declare a shortage" |
| Stock indicates a more urgent level | BR-13 | The manual level's author; the `centre_inventory` covering the site, else the `centre_admin`s covering it | `personal` | T | Portal notice; staff bot; marker in S1 | Once per manual level and group; reception hours | Group, manual level and its end, derived level with its count time; "End now" |
| Manual level ended or replaced | BR-15: expiry, or an end or replacement by another user | As above | `personal` | T | Portal notice; staff bot | One message per site and moment, listing the groups; reception hours | Groups, cause, new effective level, the other user's role where relevant; "Set again" |
| Choose need-level products | BR-5 set-up Task opened | Full-rights users of the site | `personal` | T | Task; portal notice; staff bot | Once per Task; reception hours | Site; "Open settings"; "Manual levels only" |

Public renderings of a level are `public`-class content that the consumer features show (PUB-03, APT-01, CNT-02, DPR-02, RSP-02); the weekly needs digest is an NTF-06 post (V1).

**Calls:** STK-01 (figures, freshness, signals), SHD-03, ONB-02 (reception hours), ONB-03 (states, listing, links), ONB-04, ONB-05 (opt-in types), CTR-05, CFG-03 (calendar, parameters), CFG-06, CFG-07, ACC-07, NTF-01, NTF-03, ONB-06, PRV-03, SHD-01, SHD-02, LOC-01, OUT-01 (Task link); from V1 STK-04 (usable figures), OUT-03, CNT-03 and CNT-05 (declarations) and SCH-05. **Called by:** PUB-03, APT-01, CNT-02, DPR-02, RSP-02, MOD-01, STK-01 (level column), ONB-01 (CL-10), ONB-06; from V1 DRV-07, SCH-02, OUT-03, CNT-03, NTF-06, STK-04, CTR-03, CTR-04, ANA-01; from V2 PUB-09, ANA-04. **Outside systems:** none at MVP; a feed to qonber.uz would be the OPS-03 `public_stock_feed` integration (question 9).

## 10. Permissions and privacy

- **Rights** are those of section 3 ([00 §4.6 M34] and its note; ACC-07 BR-8 for site scope; ACC-07 BR-12 for the working context). Safeguards: second factor and undertaking [00 §4.7 SG-4, SG-5], scope at every action (SG-6), capability policy and flags above every role (SG-7), aggregates only for analysts (SG-11), audit (SG-13).
- **Data, legal basis and operators** [00 §5.4 LC-8], under `OD-14`:

| Data | Class | Legal basis | Operator | Retention |
|---|---|---|---|---|
| Need-level settings, levels, manual levels with reasons and notes, history, Tasks | Organisation operational data; published levels are public organisation data | The platform agreement accepted by the centre's authorised signatory (PRA-03) | Centre for the content; platform for derivation and publication | `stock.history_retention_months`, then daily levels (BR-25) |
| Staff identities on manual levels, settings, Tasks and audit entries | Personal, ordinary | Staff undertaking and platform agreement: a contract ground of Personal Data Law ZRU-547 (2019) Art. 18, as the research reports it (unverified; owner: legal) | Platform (`OD-14`: the platform operates accounts) | As the record; PRV-03 for audit; the role only after account deletion (BR-25) |

- **No health data.** A level describes products by group, never a person: it names no donor, patient or request, so the medical secrecy of Health Law 265-I Art. 45 is not engaged and no consent is needed. Notes are free text by staff: S2 asks staff not to name patients or donors, a run of nine or more digits needs a tick (BR-12), and notes never leave staff surfaces (BR-4, BR-21).
- **Audit:** BR-24. **Retention:** BR-25. The CSV export is audited and neutralises spreadsheet formulas (BR-25).

## 11. Localization and regional notes

- Working labels (proposed; final through LOC-03 and, from V1, CFG-04): Need levels (ehtiyoj darajalari / уровни потребности); Critical (juda zarur / очень нужна); Needed (zarur / нужна); Sufficient (yetarli / достаточно); No current information (joriy ma'lumot yo'q / нет актуальных данных); "Especially needed" (ayniqsa zarur / особенно нужна); "Also needed" (shuningdek zarur / также нужна); "Keep current levels" ("Joriy darajalarni saqlash" / "Сохранить текущие уровни"); "Back to automatic" ("Avtomatik rejimga qaytish" / "Вернуть автоматический режим"); "Manual levels only" ("Faqat qo'lda belgilangan darajalar" / "Только уровни, заданные вручную"); traffic light (svetofor / донорский светофор) [00 §2.8]. The Russian words follow yadonor and DonorSearch for the first two levels (research donorsearch §2.7) but replace "не нужна" with "достаточно", so that sufficient stock never reads as "donors not needed". The display names are those of [02 §14.1.1], shown as above; this answers APT-01 OQ-9.
- Working explanations for PUB-02's "What do these levels mean?", final copy through PUB-02 and LOC-03:
  - Critical: "Stock of this group is very low at this place. Donors of this group are especially welcome now."
  - Needed: "Stock of this group is below what the centre aims to keep. Donors of this group are welcome."
  - Sufficient: "Stock of this group is sufficient at the moment. Regular donations keep it that way."
  - No current information: "The centre has no up-to-date stock information for this group at this place." (Never "has not updated", which is false for a group without regular issue or a site run on manual levels.)
  - Footer: "Levels describe stock at this place only. If a hospital asked your family to bring donors, follow your request: any group may be accepted."
- Groups follow LOC-01 BR-18: "O(I) Rh−" in uz-Latn and en and "0(I) Rh−" in uz-Cyrl and ru, with the compact "O(I)−" in lists of all eight groups. APT-01 BR-16 and PUB-03 BR-11 already list groups in the SHD-03 BR-22 order that STK-02 uses.
- Numbers follow LOC-01 BR-16: a space between thousands, a decimal comma in uz-Latn, uz-Cyrl and ru and a decimal point in en ("2,0 kun", "2.0 days"); S3 accepts either decimal sign (LOC-01 BR-19) [03 §9; 03 U11].
- Times are Asia/Tashkent on the 24-hour clock and dates DD.MM.YYYY [03 §9]; screens on a device in another time zone add "Tashkent time" without converting, and bot messages never convert (LOC-01 BR-15). Notices follow each site's reception hours and the CFG-03 calendar, including New Year, Navro'z and the movable holidays [03 §10]; the freshness window counts calendar hours, which is why long holidays need "Keep current levels".
- Every level has an icon and a word as well as a colour, for low-literacy and colour-blind readers; icons use no flag, emblem or religious symbol, and the level colours are not reused by badges or tiers (GMA-01 BR-21, GAM-02).
- Staff screens and messages work in uz-Latn, uz-Cyrl, ru and en from MVP [03 §8], following `staff_language` (LOC-01 BR-3); Karakalpak arrives with LOC-04 (V1). Regional names follow SHD-01 and the per-site rule of [03 §3]: a station's region is never derived from a regional capital. STK-02 holds no phone number or address; venue pages take them from ONB-02, in the +998 format of [00 §5.6 WR-6].

## 12. Analytics and success metrics

- **Events** (no personal data; actors recorded as roles):
  - `need_level_changed` (site kind, group, from, to, change source, cause, publication status);
  - `need_manual_set`, `need_manual_renewed`, `need_manual_ended` (groups, reason code, validity hours, channel, warning ticked, end cause);
  - `need_keep_current_used` (channel, groups set, renewed, unchanged and "check first");
  - `need_divergence_notified` (group, manual and derived levels);
  - `need_settings_changed` (basis change, "Manual levels only", bands changed, share of values differing from the seeds, warnings ticked);
  - `need_critical_task_opened`, `need_critical_task_closed` (named sites, publication statuses, outcome, hours open);
  - `need_publication_changed` (status, reason).
- **KPIs:**
  - G1 to G5;
  - share of published level-hours that are unknown, manual or (V1) floor, per site, centre and region;
  - share of sites on "Manual levels only", per centre and region;
  - critical episodes per site and group per month and their median length;
  - effective-level changes per site and group per week (more than seven suggests bands set too close; proposed threshold, question 3);
  - share of sites whose bands differ from the seeds, and of band changes saved with a warning ticked;
  - Task outcome mix, the share of Tasks at unpublished sites, and median time to a person's outcome;
  - from V1, through ANA-02: walk-in intents and bookings of a group at a site in the seven days after it turns critical or needed, against the previous 28 days, aggregated under suppression rules.

## 13. Acceptance criteria

| # | Covers | Given | When | Then |
|---|---|---|---|---|
| AC-1 | BR-1, E-28 | A regional station allowed to publish stock and need levels; a private plasma centre under the `OD-04` default | Their staff sign in | The station's `centre_inventory` sees "Need levels"; the plasma centre has no need-level screen and its pages show no levels |
| AC-2 | BR-1, E-28 | A site with a manual level for O− and fresh stock | CTR-05 withdraws the capability, then restores it | The manual level ends with `capability_withdrawn`, nothing is published and only read-only settings and history are offered; after restoration levels follow current stock and the manual level does not return |
| AC-3 | BR-2, BR-4 | A published site with fresh stock | A guest opens its venue page and its area page | Eight groups show a word, an icon and "Updated DATE TIME"; no count, days of supply, source, reason, "rare" label or merged colour appears |
| AC-4 | BR-3, E-29, E-30 | Site A in a region whose public-need-levels flag is off; department site B with "Public venue" off; site C published | Levels are derived at all three | A and B appear on no public surface and in no list, and S1 states why; MOD-01 shows all three; C is published |
| AC-5 | BR-3, E-25, E-26 | A published site with O− critical | The site becomes `site.temporarily_closed`; later its centre becomes `centre.suspended` | Consumers receive unknown for every group without colour or time and the site leaves both lists; S1 still shows O− critical with "Shown to the public as 'No current information'" and the reason |
| AC-6 | BR-3, BR-23, E-40 | A centre whose levels are disputed | `platform_admin` switches its public-need-levels flag off | Its need blocks disappear from public surfaces within the publication lag; stock entry, derivation and MOD-01 context continue; S4 records the publication change with its reason |
| AC-7 | BR-4, E-41, E-42 | A staff-bot level message sent at 09:00 | It is forwarded and read at 15:00, after the level changed | The message states its level time and holds no figure; S1 offers no printable level sheet |
| AC-8 | BR-5 | Site X tracks P-RBC and P-FFP; site Y tracks P-WB only; site Z tracks P-PLT and P-RBC-WSH | They start tracking stock | X's basis is P-RBC and Y's P-WB; Z's basis is empty, its levels are unknown and its full-rights users get "Choose need-level products"; P-RBC-WSH and P-GRN are never offered |
| AC-9 | BR-5, E-22 | P-RBC is X's only basis product and X also tracks P-FFP | P-RBC is removed from X's tracked products | P-RBC leaves the basis, all eight levels turn unknown and "Choose need-level products" opens |
| AC-10 | BR-6, E-23 | P-PLT tracked at X | A user adds P-PLT to the basis without bands; then enters 1.5 and 1.5 for A+; then 1.0 and 2.0 | The first save is refused for missing bands, the second because "critical below" is not lower than "sufficient from"; the third saves |
| AC-11 | BR-6, E-24 | P-RBC with seeded bands | A user sets O− to 3.0 and 7.0; later a `platform_admin` changes a seed parameter | O− recomputes at save with its level time unchanged, S3 marks both values "Differs from default" and the change is audited; the seed change leaves the saved bands unchanged |
| AC-12 | BR-7, E-2 | P-RBC with bands 2.0 and 5.0 and an average daily issue of 2.0 | Counts of 3, 4, 9 and 10 available units are saved in turn | The levels are critical (1.5 days), needed (2.0), needed (4.5) and sufficient (5.0) |
| AC-13 | BR-7, E-5, E-6, E-7 | A+ with no average daily issue; AB− at 0.0 for the only basis product; another site live without any count | Counts are saved at the first site | A+ is unknown with "average daily issue not set"; AB− is unknown with "no regular issue" and the hint; every level of the other site is unknown |
| AC-14 | BR-8, E-3, E-4 | Basis P-RBC and P-PLT | (i) P-RBC sufficient, P-PLT critical; (ii) P-RBC sufficient, P-PLT stale; (iii) P-RBC needed, P-PLT stale | (i) critical; (ii) unknown; (iii) needed |
| AC-15 | BR-9 | B+ with P-RBC critical counted 24.10.2026 08:00 and P-PLT critical counted 23.10.2026 16:00 | Levels are shown; then a recount at 12:00 puts P-RBC at needed | B+ is critical at 24.10.2026 08:00; after the recount it stays critical at 23.10.2026 16:00 |
| AC-16 | BR-9 | Both basis products sufficient, counted at 08:00 and 10:00 | The level is shown | Sufficient at 08:00 |
| AC-17 | BR-10, E-8 | A count on Friday at 16:00; a window of 72 hours; the site closed at weekends | Time passes | The level turns unknown on Monday at 16:00, not at the next opening, and public surfaces show it within the publication lag |
| AC-18 | BR-10, E-38, E-39 | A sufficient level timed 08:00 | A recomputation fails at 09:00 | The level stays sufficient at 08:00 and turns unknown when the 08:00 evidence reaches the window; if STK-02 does not answer at all, PUB-03 shows unknown |
| AC-19 | BR-10 | O+ sufficient at 08:00 | A count at 12:00 is still sufficient | No transition is recorded; the level time becomes 12:00 |
| AC-20 | BR-11, E-19, E-20 | Collection point L linked to main building M; M temporarily closed with fresh stock | Levels are viewed; a user tries a manual level at L | L shows M's derived levels and times and is published under its own status, with the BR-11 notice in S1 at L and M; the manual level at L is refused with "Set levels at M" |
| AC-21 | BR-5, BR-11, E-21 | L linked to M | M closes; later P-RBC is tracked at L | The link ends and L's levels turn unknown with no STK-02 Task while L tracks nothing; once P-RBC is tracked it joins L's basis with seeded bands |
| AC-22 | BR-12 | A published site with O− and A− derived needed | A `centre_inventory` sets both to critical with `known_demand_ahead` and the default validity | Both are critical from the commit, valid for `need_level.manual_valid_hours`; public surfaces show the commit time; PRV-03 records change source `portal` and channel `web` |
| AC-23 | BR-12, E-17, E-18 | S2 open | The user picks `other` without a note, looks for "Unknown" and tries an end time later than the default | The note is required, there is no "Unknown" option and later end times cannot be chosen |
| AC-24 | BR-12, E-11 | O+ derived critical from a count two hours old | A user sets O+ to sufficient | A warning tick is required and stored with the setting |
| AC-25 | BR-12, E-31 | A draft site in `centre.onboarding` without an STK-01 baseline | Manual levels are set for all eight groups and the go-live commit runs within their validity | CL-10 counts the site as ready; nothing was published before go-live; the manual levels are published after it |
| AC-26 | BR-13, E-10 | A manual sufficient for O− until 27.10.2026 08:00 | A count makes O− derived critical; a later count keeps it critical | O− stays sufficient in public; S1 shows "From stock: Critical"; one divergence notice reaches the author and inventory staff, and the second count sends none |
| AC-27 | BR-14 | A manual level set on 24.10.2026 at 08:00 with a 72-hour validity | It is renewed on 26.10.2026 at 07:00 | It is valid until 29.10.2026 07:00, its level time is 26.10.2026 07:00 and the renewal is recorded |
| AC-28 | BR-15, E-12, E-13 | Manual levels for A+ and B+ ending at 10:00 on a working day; A+ stock fresh and needed, B+ stock stale | 10:00 passes | A+ becomes needed with its count time and B+ unknown; the author and inventory staff receive one message listing both groups |
| AC-29 | BR-15 | User X's manual levels for O− and A− | User Y ends O− with "End now", then sets a new level for A− | The causes are `ended_early` and `replaced`, and X is notified of both |
| AC-30 | BR-16, E-9 | Six groups known (two manual, four derived, none contradicted by stock) and two unknown | "Keep current levels" is confirmed in the staff bot | Four manual levels are set with `stock_count_unavailable`, two are renewed and two groups are listed as unchanged |
| AC-31 | BR-17, E-32, E-33, E-34 (V1) | At site S, O+ derived sufficient, B+ derived critical and AB− unknown | A centre declaration for O+ and a national alert naming `any` become active; the centre declaration ends first, the national alert later | O+ shows needed while either is active, timed at the later of its count time and the latest declaration change; B+ stays critical and AB− stays "No current information"; when the national alert ends O+ returns to sufficient |
| AC-32 | BR-16, BR-17, E-45 (V1) | A− derived sufficient at a site under a mass-casualty emergency (CNT-05) | A user taps "Keep current levels", then opens S2 for A− | The manual level for A− is sufficient, never the floor's needed; S2 names the emergency and says the public sees "Needed" until it ends; A− shows needed until the emergency ends and sufficient afterwards |
| AC-33 | BR-18, E-1, E-37 | No `centre_coordinator` covers the site | O− becomes critical at a published site at 10:00 on a working day, inside reception hours | One Task opens for the `centre_admin`s covering the site with "Compose outreach"; a portal notice and a staff-bot notice are sent at 10:00; no message reaches any donor |
| AC-34 | BR-18, E-35 | O− critical with its Task open | O− becomes needed at 12:00 and critical again at 15:00 | The first Task closes with `level_left_critical`; a second Task opens at 15:00 without a second bot notice that day |
| AC-35 | BR-18, E-25, E-36 | A− critical at a temporarily closed site; B+ critical there under an active declaration for B+ (V1) | The site reopens | No Task while closed; a Task for A− opens on reopening; none opens for B+ |
| AC-36 | BR-18 | An open critical Task | A `centre_coordinator` closes it with `no_action_needed` without a note, then with one | The first close is refused; the second closes the Task and is audited |
| AC-37 | BR-19 | In Samarqand viloyati: site A with O− critical; site B with O− needed and B+ critical; site C, not published, with A− critical | The region's lists are requested | "Especially needed" holds O− at A and B+ at B; "Also needed" holds O− at B; C is in neither |
| AC-38 | BR-19 | V1; a mobile session held under site A | Its page is opened | It shows A's levels and times, labelled with A |
| AC-39 | BR-20, E-43, E-44 | A donor whose O+ group is self-declared, near a site where O+ turns critical | The level changes; the donor opens the dashboard and the explanation | No message is sent; DPR-02 highlights O+ with its self-declared label; no text suggests that another group can stand in; the explanation carries the stock-only footer |
| AC-40 | BR-21 | A request for B− at a site with a manual B− level | A `centre_moderator` opens it in MOD-01 | The level, source "manual", "valid until", reason code and publication status are shown, and the note because a `centre_moderator` can see S4 |
| AC-41 | BR-22, E-14, E-15, E-16 | User X in the portal and user Y in the staff bot both open O− in the same state | X sets critical and resubmits by mistake; Y's tap arrives after X's commit | X's setting is stored once and the repeat gets "Already set at TIME"; Y gets "This is no longer possible" with the current level |
| AC-42 | BR-23 | A user whose assignment loses the site while S2 is open; a `platform_admin` | The user saves; the `platform_admin` opens S1 | The save is refused at commit; S1 shows the `platform_admin` no write action |
| AC-43 | BR-24, E-40 | A day with a derived change, a manual setting in the bot and a change to unknown by the freshness timer | S4 and PRV-03 are checked | The changes carry the change sources `automatic`, `staff_bot` and `automatic` and the causes `stock_update`, `manual_set` and `freshness`, with trigger and actor; S4 filters by change source, cause and author |
| AC-44 | BR-25, E-47 | History older than the retention period; an author whose account was deleted | The reduction runs and S4 opens | The 23:59 daily levels with level source and publication status remain; the author shows as a role; the CSV export holds roles only |
| AC-45 | BR-26 | A `centre_inventory` covering two sites | They open "Need levels" in the staff bot, choose a site, tap "Keep current levels" and confirm; then use "Change" | Two taps after the site choice keep the levels; "Change" walks group, level, reason and confirmation; settings and history are not offered in the bot |
| AC-46 | Degraded table, DP-1 | A portal save that times out | The user looks at S1 and retries | The first attempt shows "Not saved, try again" with the choices kept and nothing changes in public until a confirmed commit |
| AC-47 | E-48 | A count at 23:30 on 24.10.2026 Asia/Tashkent | Time passes | Its levels turn unknown at 23:30 on 27.10.2026 |
| AC-48 | Section 6 parameters | `need_level.stale_after_hours` at 72 | A `platform_admin` sets `need_level.stale_reminder_hours` to 66 in CFG-03 | Refused: the reminder must be at least 12 hours below the window |
| AC-49 | BR-5, E-49 | A basis product closed in the catalogue and still tracked | Counts continue, then reach zero everywhere | It stays in the basis while tracked and leaves it with the tracked list (STK-01 BR-21) |
| AC-50 | BR-21, E-46 | Manual levels for all eight groups and stale stock | STK-01's "Stock data stale" notice falls due | Public levels stay as set; STK-01 receives the effective levels, none of them unknown |
| AC-51 | BR-3, BR-15, E-27 | A published site with manual levels | The site reaches `site.closed` | Its levels are no longer published, the manual levels end with `site_closed` and S4 keeps the history |
| AC-52 | BR-1 | A hospital blood department site of a regional station; the `hospital_blood_department` row of CTR-05 withholds "publish stock and need levels" while the station's row allows it | Staff open "Need levels" | The department site has no need-level screen and no level, as in STK-01 BR-1; the station's other sites work |
| AC-53 | BR-5, E-59, E-60 | Site P tracks P-PLT only with an empty basis; site Q tracks nothing; site R has an empty basis without "Manual levels only" | (i) P's user saves "Manual levels only"; (ii) Q is viewed; (iii) R starts tracking P-RBC | (i) P's set-up Task closes and S1 shows "Manual levels only"; (ii) Q shows "Set up stock first" and has no STK-02 Task; (iii) P-RBC joins R's basis with its last saved bands at R, or the seeds |
| AC-54 | BR-6, E-57, E-58 | P-RBC in the basis with an average daily issue of 1.0; P-PLT stocked in its standard variant; a collection point offering plasma donation only | (i) A user enters "critical below" 0.0; (ii) available P-RBC units fall to 0; (iii) a user enters a "sufficient from" above `shelf_life.platelets_days` for P-PLT; (iv) the collection point adds P-RBC to its basis | (i) Refused: the lowest value is 0.1; (ii) the group is critical; (iii) and (iv) each need a warning tick, stored with the change |
| AC-55 | BR-9, BR-10, E-61 | O+ needed at 2.0 days from a count at 08:00 | At 11:00 the average daily issue is lowered in STK-01 so that O+ becomes sufficient; at 12:00 the bands are widened so that it becomes needed again | Both are transitions recorded with the causes `stock_settings` and `need_settings`; the level time stays 08:00 throughout |
| AC-56 | BR-11, BR-18, E-54, E-55 | Main building M and collection point L linked to it, both published; O− critical | M becomes `site.temporarily_closed` while its store keeps counting | One Task for M and O− was open naming M and L; it stays open and now names L only; S1 at M and L shows the BR-11 notice; L keeps showing O− critical |
| AC-57 | BR-12, E-65, E-69 | A site open 09:00-17:00 Monday to Friday | On Wednesday at 20:00 a user sets a manual level in the bot with the default validity of 72 hours and a note holding nine digits in a row | The confirmation says it ends on Saturday at 20:00, outside reception hours; the save needs the tick "This names no donor or patient" |
| AC-58 | BR-14, E-63 | A manual sufficient for O+ and a fresh count that makes O+ derived critical | The author renews it | The renewal needs the warning tick again; without it nothing is saved |
| AC-59 | BR-16, E-64 | A manual sufficient for A+ with A+ derived critical from a fresh count; B+ derived needed; the other groups unknown | "Keep current levels" is confirmed | B+ gets a manual needed; A+ is listed "Check first: stock counted at TIME indicates Critical" and keeps its old end; the unknown groups are listed as unchanged |
| AC-60 | BR-17, E-50, E-51 (V1) | At site S, O+ derived sufficient and AB− unknown | A centre declaration for platelets naming O+ and AB− becomes active | O+ shows needed and AB− stays "No current information"; S1 shows the declaration on both rows; the OUT-03 banner names platelets |
| AC-61 | BR-18, E-52, E-53 (V1) | O− critical with its Task open | A centre declaration covering O− becomes active; later it closes while O− is still critical | The Task closes with `shortage_declared` by `system`; when the declaration closes, a new Task opens |
| AC-62 | BR-18, E-30, E-76 | An active department site that is not a public venue; an active site in a region not yet switched on | B− becomes critical at both | Each opens a Task naming the site as not published with its reason; no public surface shows either level |
| AC-63 | BR-21, E-73 | A request for O− at a site with a manual O− level | A `platform_moderator` approves it after hours under `OD-06` | MOD-01 shows the published level and its time only: no source, reason, note or figure |
| AC-64 | BR-21, E-75 (V1) | Region R with three sites for O−: one critical, one temporarily closed and critical internally, one unknown | CTR-04's counts of sites per level for O− are read | Critical 1 and unknown 2; no regional colour appears |
| AC-65 | BR-22 | User X opens S2 for O−, derived needed with no manual level | (i) A count arrives that keeps O− needed, then X sets critical; (ii) in another case a count makes O− derived critical before X saves sufficient | (i) The save succeeds; (ii) it is refused with "Stock counted at TIME" and the new derived level, and the retry needs the warning tick |
| AC-66 | BR-25, E-70 | A manual level note beginning with "=SUM(" | A full-rights user exports S4 as CSV | The cell is prefixed with an apostrophe, names are replaced by roles and the export is audited |
| AC-67 | Section 6 parameters, E-71 | `need_level.stale_after_hours` and `need_level.manual_valid_hours` at 72; a manual level ending in 60 hours; a group whose count is 50 hours old | A `platform_admin` proposes a window of 48; then lowers the manual validity to 48 and the window to 48, and a second `platform_admin` approves both | The first proposal is refused because the window would fall below the manual validity; after approval the 50-hour-old evidence turns unknown at once and the manual level keeps its end |
| AC-68 | Section 9, E-67 | A `centre_inventory` without a linked staff-bot chat is the author of a manual level | The level expires | A portal notice is placed for them and counts as delivered (NTF-01 BR-23) |
| AC-69 | BR-23, BR-26, E-68 | A `centre_inventory` with assignments at centres C1 and C2, working in C1's context | They open "Need levels" in the bot, then act on a C2 site from a portal link | The bot lists C1's sites only; the C2 action is refused with "Switch to C2 to do this" (ACC-07 BR-12) |
| AC-70 | BR-19, E-72 | A site in district D, which SHD-01 splits so that the site's current code is D2 | District lists are requested | The site appears in D2's lists and not in D1's |
| AC-71 | BR-11, BR-15, E-66, E-74 | User X's manual levels at site S | X's assignment ends; later S is linked to source M | The manual levels run on after X leaves and their end notices go to the remaining inventory staff, never to X; when S is linked they end with `site_linked` and S shows M's levels |
| AC-72 | Section 11 | A guest reading in ru; a staff member working in en | The explanation page and S3 render | Unknown is explained as no up-to-date stock information for the group at this place; groups read "0(I) Rh−" in ru; days of supply read "2,0" in ru and "2.0" in en |
| AC-73 | BR-11, E-56 | Collection point L2, active and published, linked to D, a new main building still in `site.draft` with fresh counts | L2's venue page and S1 are opened | L2 shows D's derived levels and times; S1 at L2 and D shows the BR-11 notice; D itself publishes nothing |
| AC-74 | BR-10, E-62 | O− sufficient from a P-RBC count at 08:00, the previous P-RBC count being older than `need_level.stale_after_hours` | The 08:00 update is voided at 09:00 | The previous count is current again, O− turns unknown at once with cause `stock_void`, and public surfaces show it within the publication lag |

## 14. Open questions

Rows this PRD depends on [00 §5.5 RF-5]:

| Row | Behaviour that depends on it | Default assumed | Owner | How the PRD stays changeable |
|---|---|---|---|---|
| `OD-04` | No need levels at private plasma centres (BR-1) | Profile only; no request moderation, public need indicator, appeals or donor recruitment unless licensed for it | Ministry / RBTC | CTR-05 capability with per-facility override |
| `OD-06` | A `platform_moderator` approving on a centre's behalf sees only the published level in MOD-01 (BR-21) | On-call centre moderator, then regional coordinator, then a platform moderator with the centre notified | RBTC with each centre | Visibility follows M34 rights, whoever approves |
| `OD-13` | Centres with their own system import counts or run on manual levels (BR-5, BR-14, A10) | Record system for stations without a BECS and for hospital blood departments; engagement layer elsewhere | RBTC with each centre | The same derivation under both stances; only the entry route differs |
| `OD-14` | Operators in section 10 | Platform operates accounts, requests, pledges, recognition; centres operate medical records, deferrals, results; Telegram, SMS gateways, maps and OneID/MyID are processors | Legal | Section 10 table; PRA-03 terms |
| [02 §17 OI-17] | Freshness window, reminder and manual validity (BR-10, BR-12, BR-14) | The values of [02 §16.12] | STK-02 with OUT-03, CNT-03, CNT-05, NTF-05 | Parameters with the ranges of section 6; the `need_level.*` rows are confirmed here |
| [02 §17 OI-23] | Floor during a shortage declaration (BR-17) | Floor applies | STK-02 with OUT-03 | Confirmed here as a floor on `sufficient` only, never setting critical or hiding unknown, as CNT-03 BR-15 already reads it; OUT-03 and CNT-05 read the same rule |
| CNF-50 | No "rare" labels on levels (BR-2) | Unknown; no "rare" labels by frequency until supplied | RBTC | Any later label comes from SHD-03 or DEF-08, never from a need level |
| CNF-52 | Shelf lives behind the BR-6 band warning | As in [01 §11] | RBTC | Read through SHD-03 and CFG-03; a warning only, never a block |

Feature questions:

| # | Question | Recommended default | Owner |
|---|---|---|---|
| 1 | Register `need_level.default_critical_below_days` and `need_level.default_sufficient_from_days` in [02 §16.12]? | Yes, with the defaults and ranges of section 6 | Lead product manager (owner of 02-lifecycles) |
| 2 | Are 2.0 and 5.0 days the right seeds for P-RBC and P-WB, and should national values differ by group (higher for O−) or exist for platelets? | Keep the proposed seeds for red-cell products and seed nothing for other products until the RBTC sets national values | RBTC |
| 3 | Damp changes when stock hovers at a band (hysteresis)? | None at MVP, since levels change only with counts; revisit if the weekly-change KPI passes its threshold | Product |
| 4 | Tell the public that a level was set by staff rather than computed? | No; staff, regional and platform views show the source | Product with the RBTC |
| 5 | Limit band and need-basis changes to `centre_admin`? | No: both full-rights roles under M34, audited and visible to oversight | Lead product manager with the ACC-07 author |
| 6 | Should CFG-03 list the five `need_level.*` parameters under its BR-28, with the ranges and cross-constraints of section 6 (CFG-03 open question 11)? | Yes; seeded at deployment until then | CFG-03 author |
| 7 | Should OUT-01 open a pre-filled group call-up for the site and group from the critical Task? | Yes, proposed to OUT-01 as a new entry point; until then "Compose outreach" opens an empty composer | OUT-01 author |
| 8 | Confirm a CFG-06 feature flag for public need levels per region and per centre | Yes, on wherever the region is launched; per-centre switch for `platform_admin`, which tells the centre's `centre_admin`s the reason | CFG-06 author |
| 9 | Offer levels to qonber.uz or centre websites as a feed or widget? | Not at MVP: the RBTC links to Bedonor pages; a feed is OPS-03's `public_stock_feed` and widgets come with ANA-04 (V2), both after an RBTC decision | RBTC with product |
| 10 | Should STK-01's "Stock data stale" notice name only the groups whose effective level turned unknown (E-46)? | Yes, reading BR-21 | STK-01 author |
| 11 | STK-01 question 4 recommends unknown for a linked site while its source is a draft or shows unknown; STK-02 keeps such a source feeding its linked sites, with a staff notice (BR-11). Align STK-01? | Yes: STK-01 adopts BR-11 and keeps its "stock source temporarily closed" flag as the staff notice | STK-01 author |
| 12 | STK-04 question 6: keep need levels on available units, with STK-04's usable days of supply shown beside them on S1 from V1? | Yes (BR-21, S1); revisit with V1 data on platelet expiry | STK-04 author with the RBTC |
| 13 | Should the critical Task also open for active sites that are not published (unlisted department sites, regions not yet switched on)? | Yes (BR-18): the stock problem is the centre's whatever the public sees | Product with the RBTC |
