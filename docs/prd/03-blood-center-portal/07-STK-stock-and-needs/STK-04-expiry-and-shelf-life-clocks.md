# STK-04 — Expiry and shelf-life clocks

| Field | Value |
|---|---|
| Feature ID | STK-04 |
| Portal | Blood Center Portal |
| Area | Stock and Needs |
| Priority | V1 |
| Status | Draft |
| Depends on | STK-01, SHD-03 |
| Related | No feature depends on STK-04. It interacts with STK-02, STK-05, SHD-05, DEF-02, DEF-03, DEF-04, DEF-07, DNR-04, LCY-04, MOD-01, OUT-03, OUT-04, SCH-02, RPT-01, RPT-05, CTR-03, CTR-04, ANA-01, CFG-03, CFG-05, CFG-06, CFG-07, CTR-05, ONB-02, ONB-03, ONB-04, ONB-06, ACC-07, NTF-01, NTF-03, PRV-02, PRV-03, PRV-04, LOC-01, OPS-03; V2: HOS-05, RPT-04 |

## 1. Summary

STK-04 puts a clock on the units a centre holds. For each site [00 §2.7 Site] and each product tracked in STK-01, inventory staff record when units were collected or processed and, whenever they read it, the expiry printed on the bag label; STK-04 dates the units by the shelf lives the product catalogue references [00 §2.8 Shelf life] (SHD-03 BR-14; `shelf_life.*` [01 §11]), and the label always wins, also when it is recorded later ([01 §11] R-SHL-01; [02 §16.5]). It lists what expires soon and what has expired, records every discard [00 §2.8 Discard] with a product-quality reason (SHD-03 §7.7), and turns expiry into urgency: units likely to expire unused, usable days of supply, and a shortfall-ahead Task when expiries are about to take a product below a threshold. Sites that keep stock as counts track expiry batches that every STK-01 count keeps in step; once STK-05 records units at a site, each unit carries its own clock and the final discard of a donation's last unit moves its processing state [02 §7.3]. STK-04 serves the inventory manager (`centre_inventory`, a role without a persona [00 §3.1]), the station director [00 P8], who answers to the Ministry of Health for wastage, and the centre moderator [00 P6] and centre coordinator, who decide whether stock covers a request or donors must be called. Reference practice (research center-operations §2.5, §2.9; medical-rules §2.11, §4): a BECS such as WellSky handles "returns, outdates, and product quarantine" and charts "the number of products within specific expiration date ranges"; ISBT 128 labels print the expiry beside the product code; NHS Blood and Transplant tells donors how long red cells, platelets and plasma keep; the medical-rules research recommends shelf-life clocks, platelets above all, to decide whom to call. Bedonor does not rebuild BECS labelling or issue control [00 §2.7 BECS]: the bag label stays the authority at issue, and STK-04 is the store's early warning and discard record, mainly for stations without a BECS (`OD-13`).

## 2. Goals and non-goals

**Goals** (targets proposed, to be agreed with the RBTC)

- G1 Dating coverage: 90 days after a site switches tracking on, at least 90% of the held units of its tracked products carry an expiry at each current count (BR-17).
- G2 No limbo: at sites that record discards in Bedonor, 100% of expired units leave "Expired, awaiting discard" within `expiry.auto_discard_after_hours` of their expiry instant while STK-04 runs there (BR-1, BR-2), at least 80% of them through a staff record rather than an automatic one (BR-25).
- G3 Less outdating: platelet units discarded as `expired` per 100 platelet units issued fall by a quarter between a site's first and fourth full month of tracking.
- G4 Warnings acted on: at least half of shortfall-ahead Tasks are followed within 24 hours by a manual need level (STK-02), a call-up (OUT-04) or a shortage declaration (OUT-03) (BR-31).
- G5 Containment: zero expiry, discard or unit data on any public, donor, requester, hospital or partner surface or message, and zero unit counts, days figures or unit numbers in staff-bot messages (BR-5, BR-33; checked at each release).
- G6 Traceable dates: every expiry on a staff surface states its source, label (marked "recorded later" where it applies) or parameter with version (BR-6, BR-9).

**Non-goals** (owner in brackets)

- Stock counts, buckets, the average daily issue and freshness (STK-01); need levels and their bands (STK-02).
- Unit identifiers, unit statuses, issue events, returns and transfers between centres (STK-05; HOS-05 at V2); look-back withdrawals [00 §2.5 Component withdrawal] (DEF-07); laboratory results and their release (DEF-02, DEF-03); plasma quarantine clocks, retests and the quarantine decision (DEF-04).
- Shortage declarations (OUT-03), call-ups (OUT-04), demand-based capacity (SCH-02).
- The product catalogue and the shelf-life values (SHD-03, CFG-03); other reason-code families (CFG-07).
- Labelling, crossmatch, issue control (including refusing to issue an expired unit, proposed to STK-05) and temperature monitoring, which stay in a BECS or on paper; connections to a BECS or to the electronic blood-products accounting that Presidential Resolution PP-19 (20.01.2026) orders from 01.03.2027 [03 §1] (OPS-03 at V1; RPT-04 and HOS-05 at V2). STK-04 never becomes a rival accounting system.
- KPI display (RPT-01, CTR-03, CTR-04, ANA-01), which read the figures of BR-35.

## 3. Users and roles

Rights follow [00 §4.6 M34] and its note. Every centre role needs identity level 1, the role's current undertaking and a second factor [00 §4.7 SG-4, SG-5], and scope is checked at every action (SG-6). Stock belongs to the site where it is kept (ACC-07 BR-8). A person with assignments at several centres works in one centre's context at a time, and lists, Tasks and staff-bot messages show only that context (ACC-07 BR-12). "Full-rights users" are `centre_inventory` and `centre_admin` users whose scope covers the site.

| Actor | In STK-04 | Rights |
|---|---|---|
| `centre_inventory` | Sets up tracking; records batches, labels, thaws, washes, moves and discards; confirms automatic discards; receives summaries and Tasks | M34 full, own sites |
| `centre_admin` [00 P8] | As above for the sites its assignment covers; receives reminders, large-discard notices and the Tasks of sites without inventory staff | M34 full |
| `centre_coordinator` | Reads S1 and S4 in aggregate; receives shortfall-ahead Tasks | M34 read |
| `centre_moderator` [00 P6] | Reads S1 in aggregate and STK-04's line in the stock context panel that MOD-01 places | M34 read |
| `centre_lab` | Reads S1 and S4, unit numbers and laboratory reasons included (BR-36); records no discard: DEF-02 and DEF-03 hand discard Tasks to full-rights users | M34 read |
| `regional_coordinator` (V1) | Reads aggregates for the viloyat through CTR-04 | M34 read |
| `platform_admin` [00 P9] | Reads any centre's S1 and S4 in aggregate from CTR-01 and CTR-03; changes `expiry.*` through CFG-03 | M34 read |
| `platform_analyst` (V1) | Aggregates in ANA-01 under cell-size suppression [00 §4.7 SG-11] | M34 read, aggregates only |
| `centre_registrar`, `centre_nurse`, `centre_physician`, `platform_moderator`, `support_agent`, `super_admin`, `compliance_officer` | No STK-04 screen; `compliance_officer` reads the audit through PRV-03 | M34 none |
| `system` | Expiries, reconciliation, labels, at-risk and usable figures, Tasks, summaries, automatic discards, processing requests | — |

Guests, donors, requesters, organisation leads and hospital department users [00 P1 to P5] never see STK-04 data.

## 4. User stories

1. As an inventory manager, I want to add this morning's processed units as batches in one grid by group, so that every bag has an expiry without one row per bag.
2. As an inventory manager, I want a list of what expires today and this week, earliest first, so that those units go out first or are offered to the hospitals we serve.
3. As an inventory manager, I want my morning count to update the batches by itself, so that I never tell Bedonor which bags went out.
4. As an inventory manager, I want expired units to stay on my list until I record their discard, and a reminder if I forget, so that the write-off book and Bedonor agree.
5. As a station director [00 P8], I want discards by reason and group each month, so that I can show the Ministry where and why we lose blood.
6. As a centre coordinator, I want to know two days ahead that our A+ platelets will run out because units expire, so that I can call platelet donors in time (OUT-04).
7. As a centre moderator [00 P6], I want to see that red cells of a group are about to expire unused when a request for that group arrives, so that I can consider covering it from stock (MOD-01).
8. As a station director, I want to hear at once, even at night, when a large discard is recorded, so that a failed refrigerator is dealt with before more blood is lost.
9. Unhappy: as an inventory manager who typed a collection date wrong, I want to correct it the same day and see the expiry change.
10. Unhappy: as an inventory manager whose bags carry a later label than Bedonor's estimate, I want to record the label date whenever I read it, so that in-date units are neither flagged nor discarded as expired.
11. Unhappy: as an inventory manager, when the system records automatic discards of units that we issued before they expired or that are still on the shelf, I want to confirm only what we destroyed, so that our wastage figure stays honest.
12. Unhappy: as an inventory manager at a centre with its own BECS, I want to upload its daily export instead of typing batches, and to keep discards in the BECS.
13. Unhappy: as an inventory manager during an outage, I want to note discards on the printed list and enter them later with their real times.
14. Unhappy: as an inventory manager at a site being closed, I want to see which expired units still need their discard recorded before the closing date.

## 5. How it works

### 5.1 Entry points

- The Blood Center Portal menu "Stock", tab "Expiry" (yaroqlilik muddatlari / сроки годности), shown to M34 roles where BR-1 holds; it opens S1 on the user's sites in the current working context.
- The STK-01 board (a per-cell expiry marker) and the STK-01 update form (the expiry panel of BR-29), proposed to STK-01 for V1 (question 18).
- Staff-bot messages, portal notices and portal Tasks (section 9).
- STK-04's line in the stock context panel (STK-01 BR-30) that MOD-01 and the OUT-03 declaration draft place (question 18).
- CTR-03 and CTR-04 oversight views, in aggregate.

### 5.2 Main flow (batch mode)

1. A full-rights user opens S5 for a site, switches tracking on for chosen products and keeps or adjusts the warning horizons (BR-1, BR-13).
2. When units are shelved, usually after the day's processing, the user adds batches in S2: product, variant, collection date, the label expiry where the bag carries one, and a quantity per group. Each row shows "Usable until" and its source before saving (BR-6 to BR-11, BR-14).
3. S1 lists open batches earliest expiry first with the labels "Expiring", "Expires today" and "Expired, awaiting discard", and per product and group the units at risk of expiring unused and the usable days of supply (BR-12, BR-30).
4. Each STK-01 update that becomes current reconciles the batches with the held count, earliest expiry first; the save shows the units assumed issued or moved and any undated units (BR-16, BR-17).
5. When staff read a label that differs from the estimate, they record it on the batch at any time (BR-20).
6. Every opening day the staff bot sends the expiry summary, and when a batch expires a Task asks for its discard (BR-25, BR-33).
7. The user records the discard in S3, usually from the Task, with `expired` preselected and the write-off act reference; S3 then offers "Update stock" so that the next STK-01 count leaves the units out (BR-23, BR-29).
8. If nobody records it by `expiry.auto_discard_after_hours`, the system records the discard, flagged "Automatic", and staff confirm what was destroyed, what was not found and what is still held in date under its label (BR-25, BR-26).
9. When expiries will take usable days of supply below `expiry.shortfall_threshold_days`, a shortfall-ahead Task goes to inventory and coordination staff with links to STK-02, OUT-04 and OUT-03 (BR-31).

### 5.3 Alternative flows

- **A1 Unit mode.** Where STK-05 records units, there are no batches: each unit's clock starts from its donation's collection time or its processing time, discards name unit numbers, and the final discard of a donation's last unit moves its processing state (BR-4, BR-28).
- **A2 Thaw, wash, move.** Frozen plasma or red cells are thawed, red cells washed, or batches moved to another site of the centre, each with its own clock (BR-21).
- **A3 Import.** Batches are added from a file, or a product's open batches are replaced by a snapshot from a BECS export (BR-22).
- **A4 Discards kept in the centre's own system.** An engagement-layer centre [00 §2.7 Engagement layer] gets the expiry view without S3, discard Tasks or automatic discards (BR-22).
- **A5 Other discards.** Breakage, collection fault, visual quality, storage excursion, laboratory result or quarantine not released, the last two usually from DEF-02, DEF-03 or DEF-04 Tasks (BR-23, BR-24).
- **A6 Paper back-entry.** Batches and discards noted on paper are entered later with their original times (BR-14, BR-18, BR-23).
- **A7 Correct or void.** Within `stock.correction_window_hours` of entry (BR-19, BR-27).
- **A8 Label recorded later.** A label read after the batch was entered replaces the estimate at any time, also after the estimate has passed (BR-20).
- **A9 Pauses and closures.** A withdrawn capability, a flag turned off or a suspended centre pause Tasks and automatic discards; a site being closed is warned and its remaining expired items are closed out (BR-1, BR-2).

### 5.4 States and transitions

STK-04 owns no machine [02 §2.1] and adds no state or transition [00 §5.5 RF-3]. It reads these states and requests these transitions:

| State or transition | What STK-04 does |
|---|---|
| `site.draft` while the centre is `centre.onboarding` or `centre.active` | Settings and batches allowed with the stock baseline; labels computed; no Task, message, automatic discard or shortfall episode until `site: draft → active` (BR-2) |
| `site.active` in `centre.active` | Everything |
| `site.temporarily_closed` | Entries, Tasks and automatic discards continue; staff-bot messages pause (BR-33); no shortfall episode (BR-31) |
| A permanent closure scheduled under ONB-03 BR-13 | "Closing on DATE: record the discard of N expired units" in S1 while items await discard (BR-2) |
| `site: → closed`; `site.archived` | Items still awaiting discard get automatic discards flagged "Site closed", final at once; other open batches close as "Site closed"; afterwards read-only (BR-2) |
| `centre.suspended` | Read-only for staff (ACC-07 BR-17; [02 §15.4]); labels keep updating; no new Task, message, automatic discard or shortfall episode until reinstatement (BR-2) |
| `centre: → closed` | Its sites close by the cascade [02 §15.4] and the `site: → closed` row applies; former staff lose access; history kept (BR-35) |
| `donation_processing: collected → discarded`, `donation_processing: lab_cleared → discarded`, `donation_processing: lab_reactive → discarded` | Requested in unit mode under BR-28 |
| `donation_processing.released`, `donation_processing.withdrawn` | Read; never changed by a discard |
| `donation_processing.lab_reactive` | Gate for the reason `laboratory_result` in unit mode where DEF-02 records results (BR-23) |
| Flag `donation_processing.plasma_held` | Read; DEF-04 ends it on reading a final `quarantine_not_released` discard in unit mode (BR-28) |
| `role_assignment.active` | Decides who receives Tasks and messages (BR-33; NTF-01 BR-12) |
| `need_level.critical`, `need_level.needed`, `need_level.sufficient`, `need_level.unknown` | Shown by STK-02 beside STK-04's figures on staff surfaces (proposed to STK-02, question 6); never set by STK-04 |

STK-04's own labels are derived values, not lifecycle states; people change their inputs, never the labels:

| Derived label | Meaning | Reached when | Ends when | Side effects |
|---|---|---|---|---|
| Open (batch) | The batch has open units | Shelved (BR-14), produced by a thaw, wash, move or label split (BR-20, BR-21), or imported (BR-22) | Its open units reach zero, or it closes with a closing reason (section 7.2) | Counted in labels and reconciliation |
| Expiring | The expiry instant falls within the warning horizon | BR-12, BR-13 | "Expires today", "Expired, awaiting discard" or closure | Summary line |
| Expires today | The expiry instant is no later than 00:00 of the next day | BR-12 | Expiry or closure | Summary line |
| Expired, awaiting discard | The expiry instant has passed and no discard or closure covers the units | BR-12, BR-25 | A discard, a later label (BR-20) or a closure | Task, reminder, automatic discard (BR-25) |
| Undated | Held units without a dated batch at a count | BR-17 | A later count with enough batches | "Estimate incomplete" |
| At risk | An available unit expected to expire before its turn to be issued | BR-30 | Recomputation | Shortfall episode (BR-31) |
| Automatic (discard) | Recorded by `system` | BR-1, BR-2, BR-4, BR-25 | Never; the flag stays | Confirmation on the Task (BR-26) |
| Unconfirmed (discard) | An automatic discard nobody confirmed | Recorded | Confirmation (BR-26) or finality (BR-27) | Counted separately (BR-35) |
| Final (discard) | Its correction window has ended, or it is a closure discard | BR-27 | — | Processing request in unit mode (BR-28) |

### 5.5 Screens and key UI elements

- **S1 Expiry list.** A site selector over the user's sites in the current working context, with "All sites" for whole-centre scopes. Per site: a settings line ("Batches; discards recorded in Bedonor"), "Closing on DATE: record the discard of N expired units" when a closure is scheduled (BR-2), then per tracked product with tracking on: "Expired, awaiting discard", "Automatic discards to confirm", "Expires today", "Expiring" (within the horizon), "At risk of expiring unused", "Usable days of supply" with the STK-01 count time, and "Undated". Below, open batches (or units) earliest expiry first: group, variant, open units, clock start, "Usable until DD.MM.YYYY HH:MM" with its source ("Label", "Label, recorded later" or "Estimated: PARAMETER, version N"), time left, label, and flags "Thawed", "Washed", "Moved from SITE", "Entered from paper", "Re-estimated". Filters by product, group, label and horizon. Full-rights users get "Add batches", "Record discard", "Thaw", "Wash", "Move", "Import", "Print", "Discard log" and "Settings", and per row "Record label" (any time while open), "Correct" (within the window) and "History". Read roles see counts per product, group and label only (BR-36). Loading shows placeholder rows. Empty states: "Expiry tracking is off for this site" (with "Set up" for full-rights users) and "Nothing expires within the horizon". Error: "The expiry list could not load. Try again."; a cached view says "As of TIME" and never passes for live.
- **S2 Add batches.** Site, product, variant (the site's by default; "Variant unknown: the shortest shelf life is used; record the label expiry if the bag shows it"), clock start (date, optional time; the time is asked for P-GRN), optional label expiry (date, optional time), "Shelved at" (now by default; "Shelved earlier" opens a picker within BR-14), channel (portal; "From paper" adds the register reference and "Recorded by"), eight group rows with a quantity each, and a per-row preview of "Usable until" with its source. For P-WB without a label: "Estimate assumes CPDA-1: record the label expiry for other bags" (BR-7). Warnings of BR-11 need a tick. Times are entered and shown in Asia/Tashkent whatever the device's time zone. On failure: "Not saved, try again", with typed values kept [00 §5.3 DP-1]; a repeated submission is answered "Already saved at TIME". S2 works at phone width.
- **S3 Record discard.** Not offered where discards are kept in the centre's own system (BR-22). The reason comes first and filters what can be picked (BR-23). Batch mode lists the site's open batches with their open units at the discard time and a quantity field each, plus "Undated units" with the number still discardable; for `expired`, expired batches are preselected. Unit mode takes scanned or typed unit numbers, each shown with product, group, status and expiry. Then discard time, channel (portal or "From paper"), write-off act reference, note, a summary ("5 units of B(III) Rh+ red cells will be recorded as discarded: expired") and "Record discard". After saving, batch mode offers "Update stock" (STK-01). Opened from a staff-bot message, S3 comes prefilled with the listed items and works in a phone browser over mobile data.
- **S4 Discard log.** Per site and period: time, product, groups, units, reason, "Automatic" with its trigger, "Unconfirmed", author (name for full-rights users, role for others), act reference, labels; totals by reason; inside the window "Confirm" (automatic discards, with the three outcomes of BR-26), "Correct" and "Void"; "Export CSV" for full-rights users. Empty state: "No discards in this period".
- **S5 Expiry settings.** Per product tracked in STK-01: tracking on or off (switching off first lists the items awaiting discard that will be recorded as automatic discards, BR-1), mode (batches; units once STK-05 records them), warning horizon (a site value within the range; thawed batches always use the parameter), shortfall alerts on or off; per site: "Discards are recorded in: Bedonor / the centre's own system". Read-only for read roles.
- **S6 Printouts.** "Expiry list": open batches or units earliest expiry first, with blank columns "Units discarded", "Act no.", "Date" and "Signature" and a column "Label date if different"; "Discard sheet" for paper recording. Both carry the site number, the print time and the printout watermark [00 §5.3 DP-5] and no personal data; unit numbers appear only in unit mode.
- **Placed panels** (question 18). On the STK-01 board, a per-cell marker ("3 expiring", "1 expired") that opens S1; on the STK-01 update form, the expiry panel of BR-29; in the stock context panel of MOD-01 and the OUT-03 draft, "Usable days of supply" and "N units at risk of expiring unused, earliest DATE", for viewers with M34 rights only (STK-01 BR-30).
- **Staff-bot messages** (section 9): site, products, groups, labels and times, never a unit count, days figure or unit number; buttons "Open expiry list" (S1) and, on messages about expired items, "Record discard" (S3 prefilled), both opening in the browser after sign-in.

## 6. Business rules

**Availability and scope**

- **BR-1 Where it works.** STK-04 works for a site only while STK-01 works there (the CTR-05 capability "publish stock and need levels", STK-01 BR-1; under the `OD-04` default a private plasma centre has none) and the CFG-06 flag "Expiry tracking" (proposed; off by default for the staged V1 rollout) is on for the centre's region and the centre. A site whose stock is kept at another site (STK-01 BR-6) has no tracking of its own; its units are dated at the source. A full-rights user switches tracking on in S5 per product, among the products STK-01 tracks at the site; S5 pre-ticks P-PLT, P-GRN, P-RBC, P-RBC-WSH and P-WB where tracked (proposed).
  - When the capability or the flag stops, entries, Tasks, messages, automatic discards and shortfall episodes stop and open STK-04 Tasks close, while records stay readable [00 §4.7 SG-7; 02 R-7]. When it returns, items awaiting discard get their Task at once and the automatic-discard timer of BR-25 counts from the return.
  - Switching a product off in S5 first lists its items awaiting discard; at the save they get automatic discards flagged "Tracking ended" (confirmable under BR-26), or close under BR-22 where discards are kept elsewhere, and its other open batches close as "Tracking switched off". STK-01 removing the product from the site's tracked products (STK-01 BR-4) has the same effect. Switching tracking on again starts from new batches.
- **BR-2 Centre and site states.** STK-04 follows section 5.4, with states checked at commit [02 R-4]:
  - `site.draft` while the centre is `centre.onboarding` or `centre.active`: settings and batches may be entered with the stock baseline (proposed reading of ACC-07 BR-17); labels are computed, but no Task, message, automatic discard or shortfall episode runs. At `site: draft → active`, items already awaiting discard get their Task at once and the automatic-discard timer counts from the activation. A discarded draft takes its STK-04 settings and batches with it (ONB-03 BR-14 (c)).
  - `site.temporarily_closed`: entries, Tasks and automatic discards continue; staff-bot messages pause (BR-33) and no shortfall episode starts (BR-31).
  - Permanent closure: from the moment ONB-03 schedules it (ONB-03 BR-13), S1 shows "Closing on DATE", extended to "Closing on DATE: record the discard of N expired units" while items await discard; those items are already on the Task of BR-25, and no extra message is sent (question 16). At `site: → closed`, open Tasks close; every item still awaiting discard gets an automatic discard flagged "Site closed", final at once and counted as unconfirmed, or closes as "Expired; discard kept in the centre's system" where discards are kept elsewhere (BR-22); every other open batch closes as "Site closed"; the site's STK-04 data become read-only (ACC-07 BR-17). A closure by the centre cascade [02 §15.4] runs the same way.
  - `centre.suspended`: staff read only (ACC-07 BR-17); labels keep updating, but no Task, message, automatic discard or shortfall episode starts, while the windows of discards recorded earlier keep running. On reinstatement, items awaiting discard get their Task at once and the automatic-discard timer counts from the reinstatement.
  - `centre.closed`: former staff have no access; history is kept (BR-35).
- **BR-3 Products.** Only products STK-01 tracks at the site (STK-01 BR-4): P-RBC, P-RBC-WSH, P-RBC-FRZ, P-WB, P-PLT, P-FFP, P-CRYO and P-GRN. P-ALB and P-IG carry the manufacturer's date and are never tracked (SHD-03 BR-14); autologous donations are never stocked (SHD-03 BR-10). A batch validates against the catalogue version in force at its clock start, or at its shelved time when it has only a label expiry (SHD-03 BR-3). A product closed in the catalogue (CFG-03 BR-15) shows "(no longer offered)" and accepts batches whose clock start is on or before its available-until date, so that stock STK-01 still counts can be dated and run down (SHD-03 BR-27; STK-01 BR-21); a later clock start is refused ("PRODUCT is no longer offered after DATE"). Every batch and unit has one of the eight group codes; there is no unknown group (STK-01 BR-11).
- **BR-4 Two modes.** Per site and product, expiry is tracked in batch mode (expiry batches recorded in STK-04, the default) or in unit mode, available only while STK-05 records units of that product at the site and the site records its discards in Bedonor (BR-22). One mode at a time. Switching to unit mode records automatic discards flagged "Tracking ended" for the items awaiting discard and closes the other open batches as "Replaced by unit records"; switching back starts from new batches. When STK-05 stops recording units of the product at the site, the product returns to batch mode with no batches and its unit records stay readable. Unit mode needs no reconciliation (BR-16), because STK-05's statuses say which units are held.
- **BR-5 Internal only.** Expiries, batches, discards and the figures of BR-30 appear only on the staff surfaces of section 3 and in RPT-01, CTR-03, CTR-04 and ANA-01 within their rights; never on public, donor, requester, hospital, organisation or partner surfaces, in messages to such people, regional channels, share images, search indexes, public statistics (PUB-09) or open data (ANA-04) (as STK-01 BR-3). Staff-bot messages carry no unit count, days figure or unit number, because staff chats sit on personal phones (as STK-01 BR-3 rules for stock figures; BR-33). Staff of one centre never see another centre's data; HOS-05 (V2) owns any inter-centre view. Donors are never told that a donation was discarded ([02 §7.3.1]; LCY-04 BR-13).

**Expiry**

- **BR-6 Label first.** A recorded label expiry is the expiry, earlier or later than the estimate, whether recorded with the batch (BR-14) or later (BR-20) ([01 §11] R-SHL-01; CFG-03 BR-19). The **expiry instant** is the first minute at which a unit is expired; S1 and printouts show "Usable until" one minute earlier. A label with a time expires at that time; a label with a date only is usable to the end of that date, so its expiry instant is 00:00 of the next day (proposed reading under CNF-52; owner RBTC). Without a label, BR-7 and BR-8 estimate the expiry. Every displayed expiry names its source: "Label", "Label, recorded later" or "Estimated: PARAMETER, version N" (G6).
- **BR-7 Clock start and parameter.** The estimate uses this clock start and parameter [01 §11]:

  | Product | Clock starts at | Parameter |
  |---|---|---|
  | P-WB | Collection date | `shelf_life.whole_blood_cpda1_days`; the catalogue has no whole-blood shelf life for other anticoagulants, so S2 asks for the label of any other bag (question 12) |
  | P-RBC | Collection date | By variant: `cpd` `shelf_life.red_cells_cpd_days`; `cpda1` `shelf_life.red_cells_cpda1_days`; `additive_solution` `shelf_life.red_cells_additive_days`; `unknown` the shortest of the three (SHD-03 BR-14) |
  | P-RBC-WSH | Washing time | `shelf_life.red_cells_open_system_hours` |
  | P-RBC-FRZ | Collection date; once thawed, the thaw time | `shelf_life.red_cells_frozen_years`; thawed `shelf_life.red_cells_open_system_hours` (SHD-03 §7.4, proposed) |
  | P-PLT | Collection date; for a pool, the earliest collection date in it | `standard` and `unknown` `shelf_life.platelets_days`; `extended` (pathogen reduction or bacterial screening) `shelf_life.platelets_extended_days` |
  | P-FFP | Collection date; once thawed, the thaw time | `shelf_life.plasma_frozen_months`; thawed `shelf_life.plasma_thawed_room_hours` or `shelf_life.plasma_thawed_fridge_hours` by the storage recorded at thaw |
  | P-CRYO | Collection date of the source plasma | `shelf_life.cryoprecipitate_months`; [01 §11] has no thawed clock, so thaw is not offered (question 5) |
  | P-GRN | Collection time | `shelf_life.granulocytes_hours` |

  A washed or thawed product never expires later than its source when the source batch or unit is known (proposed). In unit mode the collection date and time come from the unit's donation record (DNR-04), and a pooled unit takes its earliest donation (STK-05).
- **BR-8 Counting conventions.** Expiry uses the arithmetic of [01 §1.4], except that where those rules move a date later for donors, expiry moves it earlier, because a unit must never look usable longer than its shelf life (SHD-03 BR-14):
  - days: clock start on date D and a shelf life of N days give an expiry instant of 00:00 on D + N calendar days (as R-DATE-02);
  - months: 00:00 on the same day N months later or, when that day does not exist, on the last day of that month (R-DATE-03 moves to the next month instead);
  - years: 00:00 on the same date N years later, 29 February mapping to 28 February (R-DATE-04 maps it to 1 March);
  - hours: the clock-start time plus N hours (R-DATE-05); when only the date is known, the clock starts at 00:00 of that date (SHD-03 BR-14).

  All times are Asia/Tashkent ([01 §1.4] R-DATE-01; [02 R-5]). The RBTC confirms these conventions under CNF-52 (question 3); because they can date a unit earlier than its label, the label recorded later of BR-20 is always available.
- **BR-9 Parameter version.** An estimate uses the `shelf_life.*` version in force on its clock-start date (CFG-03 BR-10, BR-19), that is the collection date, or the washing or thaw date for those clocks (question 10), and stores the parameter and version. Shelf lives are medical-class items that CFG-03 never back-dates (CFG-03 BR-6 to BR-8), so a new version applies only to clocks that start on or after its effective date and never moves an existing estimate. A CFG-03 correction, which replaces a version for its whole period (CFG-03 BR-9), re-estimates every open batch remainder and held unit that used it: the history says "Re-estimated on DATE after a catalogue correction", labels and figures follow, and items that become expired join the Task (BR-25). Closed batches and final discards keep the version they used. A discard with reason `expired` recorded before the re-estimate stands, marked "expiry re-estimated after this discard", and changes only within its window (BR-27). The catalogue never changes a label expiry.
- **BR-10 Variant.** A P-RBC or P-PLT batch takes the site's STK-01 variant (STK-01 BR-9) unless the user sets another, so a site that stocks several variants of a product dates each batch by its own variant while its STK-01 lines stay unsplit (the answer proposed to STK-01 question 10; question 17). `unknown` takes the shortest shelf life (BR-7). A variant changed within the correction window (BR-19) recomputes the estimate; after it, a label recorded later corrects the expiry (BR-20). In unit mode the unit's variant (STK-05) applies, else the site's.
- **BR-11 Plausibility.** Refused: a clock start later than the shelved time, or more than `stock.future_tolerance_minutes` after now; a label expiry before the clock start; a batch with neither clock start nor label expiry ("Enter the collection date or the label expiry"). Warnings that need a tick and never block:
  - a label expiry later than the clock start plus the longest shelf life the product can have under BR-7, whatever its variant ("Check the label: this date is later than any catalogue shelf life");
  - a label expiry on the date of the clock start, except for P-GRN, P-RBC-WSH and thawed batches ("Check the label: it shows the collection date");
  - units already expired when saved ("These units have already expired and go straight to 'Expired, awaiting discard'");
  - a P-GRN batch without a collection time;
  - a batch with the same site, product, variant, group, clock start and label expiry as one entered by anyone within the last `stock.correction_window_hours` ("A batch with these dates was added at TIME by ROLE. Are these other units?").

  Ticks are stored with the batch.
- **BR-12 Status labels.** Each open batch remainder or unit carries one derived label, recomputed continuously [00 §5.5 RF-3]: "Expired, awaiting discard" once its expiry instant has passed, until a discard, a later label or a closure; "Expires today" when the expiry instant is no later than 00:00 of the next day; "Expiring" when it falls within the warning horizon (BR-13); otherwise none.
- **BR-13 Warning horizon.** The horizon follows storage: `expiry.warning_short_life_hours` for P-PLT, P-GRN and P-RBC-WSH and for every thawed batch or unit; `expiry.warning_refrigerated_days` for P-RBC and P-WB; `expiry.warning_frozen_days` for P-FFP, P-CRYO and P-RBC-FRZ. A full-rights user may set a site value per product within the parameter's range in S5; thawed batches and units always use `expiry.warning_short_life_hours`. A change applies to labels at once and is kept in history.

**Expiry batches (batch mode)**

- **BR-14 Recording batches.** In S2 a full-rights user records for one site and product a variant, a clock start, an optional label expiry, a shelved time (now by default; back-entry down to `stock.backentry_max_days` before now) and a whole quantity per group from 1 to 9 999; an empty group means none. Each non-empty group becomes one expiry batch.
  - Channel "From paper" requires the register reference (1 to 50 characters) and "Recorded by": a staff member of the centre (by default the user) or "Not on Bedonor" with a position of 2 to 60 characters and no name (as STK-01 BR-18); the batches are flagged "entered from paper" [00 §5.3 DP-6, DP-9].
  - A form submitted twice (a double tap or a browser retry) creates one set of batches, and the repeat is answered "Already saved at TIME". A batch identical to an existing one in site, product, variant, group, clock start, label expiry and shelved minute is refused ("This batch exists; correct its quantity instead").
  - Times are entered and shown in Asia/Tashkent whatever the device's time zone. The product must be accepted under BR-3.
- **BR-15 Batch what you count.** Batches stand for the units the site counts as held in STK-01: the buckets it records among `untested_or_quarantine`, `available` and `reserved` (STK-01 BR-5, BR-10). A site that records only `available` adds batches when units are released, not when they are collected; S2 shows the site's recorded buckets as a reminder. Issued, discarded and transferred units are not held.
- **BR-16 Reconciliation with counts.** Each STK-01 update that becomes current for a tracked product (STK-01 BR-14), with a count time T after the start of the product's tracking in STK-04, reconciles that product group by group at T:
  - held units H are the sum of the held buckets recorded in the update (BR-15);
  - dated units D are the open units at T of batches shelved at or before T whose expiry instant is later than T; expired batches are never reconciled, because expired units are in no STK-01 bucket (STK-01 BR-10) and wait for their discard (BR-25);
  - if D exceeds H, the difference is taken from those batches earliest expiry first, thawed batches included (ties: earliest shelved, then earliest entered), and recorded on each as "assumed issued or moved at the count of TIME"; a batch reaching zero closes;
  - if D is below H, H − D units are undated at T (BR-17).

  Earlier records, which never become current (STK-01 BR-13), are not reconciled, and reconciliation never changes STK-01 figures. The save of the STK-01 update shows the result per group with "Add batches" and "Review". Example: B(III) Rh+ red-cell batches of 4 (usable until 29.10.2026), 6 (01.11.2026) and 5 (08.11.2026) and a count of 12 held units: 3 units are taken from the first batch, which keeps 1.
- **BR-17 Undated units and coverage.** Undated units appear on S1 and in the STK-01 save result with their count time; they have no clock and count neither as expiring nor at risk, and figures that leave them out say "Estimate incomplete: N undated". A batch shelved at or before that count fills the gap. Dating coverage per site and product is dated units ÷ held units at the latest current count (G1), shown as "—" when no units are held.
- **BR-18 Time order and recomputation.** Batch quantities are always recomputed from the records in time order; at equal times shelving comes first, then processing actions and discards, then reconciliation. A back-dated batch, discard or processing action, a label recorded later (BR-20), a batch correction or void, and an STK-01 correction or void (STK-01 BR-19) recompute every later reconciliation of the product, marked "Recomputed on DATE" in history. A record is refused when the recomputation would leave any discard, processing action or move without enough open units at its own time; the message names the batch and its open units at that time.
- **BR-19 Batch corrections and voids.** Within `stock.correction_window_hours` of entry, a full-rights user may correct a batch's variant, clock start, label expiry, thaw storage, quantity or shelved time, or void it, with a note of 10 to 300 characters; both versions stay in history labelled "corrected" and "correction", or "void". After the window, a batch changes only through discards, processing actions, labels recorded later (BR-20) and reconciliation. When someone other than the author corrects or voids a batch, the author is told (section 9).
- **BR-20 Label recorded later.** While a batch is open, also when it shows "Expired, awaiting discard", a full-rights user may record the label expiry read on the bags at any time, without the correction window, for all or N of its open units:
  - for all open units the batch takes the label; for fewer, the N units split off into a new batch with the same site, product, variant, group, clock start, shelved time and channel, and the label;
  - the label becomes the expiry (BR-6), earlier or later than the estimate, shown "Label, recorded later" with the author's role and time;
  - a note of 10 to 300 characters ("The bag label reads DATE") is required when the label replaces a recorded label or makes "Expired, awaiting discard" units unexpired, which then leave the Task;
  - a discard already recorded for these units is not changed: within its window it is corrected or voided (BR-27), and an automatic one is confirmed with the units "still held" (BR-26);
  - reconciliations from the batch's shelved time are recomputed (BR-18).

  In unit mode the label is recorded the same way by unit number, unless STK-05 captured it with the unit (proposed to STK-05, question 14).
- **BR-21 Thaw, wash and move.** Full-rights users record:
  - **Thaw** of N units of a P-FFP or P-RBC-FRZ batch at a thaw time, with storage "Room temperature" or "Refrigerated" for P-FFP. The units leave the frozen batch and form a thawed batch of the same product with the thaw clock of BR-7. Thawed units are never refrozen, and no action does so.
  - **Wash** of N units of a P-RBC batch into P-RBC-WSH, only where the site tracks P-RBC-WSH with tracking on; the clock starts at the washing time.
  - **Move** of N units to another site of the same centre that tracks the product in batch mode with tracking on, recorded by a user whose scope covers both sites, at the time the receiving site shelved them (now by default). The new batch keeps the clock start, label expiry and variant and shows "Moved from SITE"; until that time the sender's counts include the units in transit (STK-01 BR-10). A user who covers only one site cannot record a move: the sender's next count takes the units out as "assumed issued or moved" and the receiving site adds its own batch with the original dates. There is no move to another centre, which is handled the same way.

  N is a whole number from 1 to the batch's open units at the action time, which may not be earlier than the shelved time nor at or after the source's expiry instant ("The source units expired at TIME"). In unit mode the same actions record the thaw or washing time on the selected units; STK-05 keeps the units, their site and, after washing, their product (proposed to STK-05).
- **BR-22 Import and discards kept elsewhere.** A full-rights user uploads batches for sites in their scope as a CSV or XLSX file in the columns of section 7.7, under the file, encoding (UTF-8 or Windows-1251, comma or semicolon), mapping, values and all-or-nothing rules of STK-01 BR-20; any error rejects the whole file with a report by row. A valid file shows a preview per site with the BR-11 warnings to tick, which the uploader commits before `stock.import_preview_valid_hours` passes, else the preview and the file are discarded. BR-1 to BR-4, BR-11, BR-14 and BR-18 are checked again at commit; if any site fails, nothing is committed.
  - **Add** creates the file's batches with channel "Import".
  - **Replace (snapshot)** states one snapshot time per site, no later than `stock.future_tolerance_minutes` after now and no earlier than `stock.backentry_max_days` before now. The preview lists the site's batch-mode products. For each product in the file, every unexpired open batch shelved before the snapshot time closes as "Replaced by snapshot" and the file's rows become the open batches, shelved at the snapshot time with channel "Snapshot". A product not in the file is kept unless the user ticks "Replace with no units" for it, which closes its unexpired open batches the same way. Items awaiting discard are never replaced; they follow BR-25, or the rule below. A snapshot time earlier than the product's latest batch, discard or reconciliation is refused ("A newer record exists; export again").

  A site whose tracked products are all in batch mode may set "Discards are recorded in the centre's own system" (`OD-13` engagement layer). It then gets no S3, discard Tasks, reminders or automatic discards; expired batches close as "Expired; discard kept in the centre's system" at the next snapshot or `expiry.auto_discard_after_hours` after their expiry instant, whichever comes first, without a discard record; and its discard figures read "Not recorded in Bedonor" (BR-35). Switching the setting back to Bedonor applies to items that expire afterwards.

**Discards**

- **BR-23 Discard record and reasons.** A discard records one site, the units (BR-24), one reason from SHD-03 §7.7 (SHD-03 BR-29), a discard time (now by default; back-entry down to `stock.backentry_max_days`; refused before the units were shelved or more than `stock.future_tolerance_minutes` ahead), an optional write-off act reference of 1 to 50 characters (the paper act the centre keeps; its legal form is unverified, owner Ministry of Health with the RBTC, question 11) and a note of 10 to 300 characters, required for `other`; notes and references follow BR-35. Channel "From paper" requires the paper reference and "Recorded by" as BR-14 does. Reasons offered:
  - `expired` only for units whose expiry instant is at or before the discard time;
  - `container_damage`, `collection_fault`, `visual_quality` and `storage_excursion` for any units;
  - `laboratory_result` in batch mode for any units; in unit mode, where DEF-02 records results for the site, only for units of donations in `donation_processing.lab_reactive`, and for any unit where it does not;
  - `quarantine_not_released` only for P-FFP and P-CRYO, and in unit mode only for units named in DEF-04's decision-deadline Task (`quarantine.plasma.decision_deadline_days` [01 §9.2]; `OD-10`);
  - `other`, with the note.

  `lookback_withdrawal` is never offered: withdrawn units belong to DEF-07 and STK-05. One discard covers one or more batches or units of one site with one reason. DEF-02, DEF-03 and DEF-04 Tasks that ask for a discard go to the site's full-rights users, who record it here.
- **BR-24 What can be discarded.** In batch mode the user picks batches (for `expired`, S3 preselects the expired ones; otherwise none), each with a quantity from 1 to its open units at the discard time (BR-18); undated units can be discarded without a batch, up to the undated units of the latest current count less those already discarded as undated since that count. In unit mode each unit number must belong to a unit at the site in STK-05 status quarantine, available or reserved; issued, used, withdrawn and discarded units are refused with their status. Unit numbers typed with Cyrillic look-alike letters are normalised to Latin (proposed; section 11).
- **BR-25 Expired units.** At a site that records discards in Bedonor (BR-22), while STK-04 runs there (BR-1, BR-2), when a batch remainder or held unit reaches its expiry instant:
  - it shows "Expired, awaiting discard" and leaves every expiring, at-risk and usable figure and every reconciliation (BR-16);
  - the site's Task "Discard expired units" opens at once, or gains the item if open: one open Task per site lists every item awaiting discard and every automatic discard awaiting confirmation, and closes when none remains;
  - if no discard covers the item `expiry.discard_reminder_hours` after its expiry instant, a reminder goes once to the site recipients and the `centre_admin`s covering the site (BR-33);
  - `expiry.auto_discard_after_hours` after the expiry instant, the system records a discard with reason `expired`, actor `system`, the run time as discard time and the flag "Automatic" with trigger "Timer" (the `system` trigger of [02 §7.3.1]), and the Task asks for confirmation (BR-26).

  Items that expire while STK-04 is paused (BR-1, BR-2) get the Task when it resumes, and the timer counts from the resumption. The system never records a second automatic discard for the same units and expiry instant: units returned by a void (BR-27) stay on the Task until a person records their discard. Automatic discards with the triggers "Tracking ended" (BR-1, BR-4) and "Site closed" (BR-2) follow the same record rules.
- **BR-26 Confirming automatic discards.** Until an automatic discard is final (BR-27), a full-rights user confirms it from the Task or S4.
  - In batch mode, per batch line, they state the units destroyed (all by default); the units not found, which leave the discard and are recorded on the batch as "Not found: assumed issued or moved before expiry"; and the units still held in date, which leave the discard and return to the batch with the label they carry, recorded under BR-20 and usable at the confirmation time. The three add up to the recorded number.
  - In unit mode, per unit, they accept it; change its reason; record a label under which the unit is still in date (the unit leaves the discard and returns to its earlier STK-05 status); or void it where STK-05 has recorded that the unit left the store before its expiry instant.

  A discard left with no unit is voided. A confirmed discard keeps the "Automatic" flag and adds the confirming user; one never confirmed becomes final as "Unconfirmed" and is counted separately in every figure (BR-35).
- **BR-27 Corrections, voids and finality.** Within `stock.correction_window_hours` of entry (for automatic discards, of the system's entry), a full-rights user may correct a discard's reason, time, quantities, act reference or note, or void it, with a note of 10 to 300 characters; both versions stay in history. A discard is final when that window ends, except the closure discards of BR-2, which are final at once. A voided discard returns its units to their batches or, in unit mode, to the status STK-05 held before; units past their expiry instant return as "Expired, awaiting discard" and to the Task (BR-25). Corrections and voids recompute reconciliations (BR-18). When someone other than the author corrects or voids a discard, the author is told (section 9).
- **BR-28 Unit status and processing chain.** In unit mode STK-04 owns the discard record and STK-05 the unit status: at commit each discarded unit's STK-05 status becomes discarded, so it can no longer be issued, and a void restores the earlier status (proposed to STK-05, question 14). When a discard becomes final and, with it, every unit made from a donation is discarded while none was ever released (STK-05 status available or issued) [02 §7.3.2 invariant 1], STK-04 requests from SHD-05 the matching transition: `donation_processing: collected → discarded`, `donation_processing: lab_cleared → discarded` or `donation_processing: lab_reactive → discarded`. It requests nothing while STK-05 does not report that it holds every unit made from the donation, for example when the donation's plasma is stocked in batch mode (question 14). A donation in `donation_processing.released` or `donation_processing.withdrawn` does not change. Batch-mode discards carry no donation link and never change processing. A final `quarantine_not_released` discard of a donation's plasma in unit mode is the outcome DEF-04 reads to end `donation_processing.plasma_held` [02 §7.3.1]; at a batch-mode site DEF-04 records its decision itself (question 15). Discards send no donor message and never change recognition [02 §7.3.2 invariant 6].
- **BR-29 Discards and STK-01.** A discard changes no STK-01 bucket (STK-01 BR-28). In batch mode S3 offers "Update stock" after saving, readers receive "discarded since the last count" per product and group until the next current count (BR-32), and the STK-01 update form shows the expiry panel (question 18): units expired since the last count ("Do not count these"), units discarded since it and batches added since it. In unit mode STK-05's unit-derived updates count discarded and expired units in no bucket (STK-01 BR-10, BR-28; proposed to STK-05).

**Urgency**

- **BR-30 Usable stock.** For each site, tracked product and group whose current STK-01 figure is fresh, STK-04 computes, at every change of its inputs and at each full hour (Asia/Tashkent):
  - the available dated units: in unit mode the units in STK-05 status available; in batch mode the A earliest-expiring unexpired open units (fewer when fewer are dated), A being STK-01's current available figure, on the assumption that the oldest held units are the released ones;
  - the units at risk E, by walking the available dated units in expiry order, earliest first, against the expected issue moments now + k ÷ r days (k = 1, 2, 3 …), r being the average daily issue in force (STK-01 BR-7): a unit whose expiry instant is at or before the next unused issue moment is at risk and uses no moment; any other unit uses that moment. Only units whose expiry instant falls within the warning horizon (BR-13) are counted. With r not set or 0,0, every available dated unit expiring within the horizon is at risk;
  - usable available units A − E, and usable days of supply (A − E) ÷ r, rounded down to one decimal as STK-01 BR-15 does, or absent with STK-01's reason (`adi_not_set`, `no_regular_issue`);
  - undated available units (A minus the available dated units), which make the figures "Estimate incomplete".

  On a stale STK-01 figure (STK-01 BR-14) the figures are labelled "Stale" and drive no Task. Example: A(II) Rh+ platelets with 6 available, r = 1,5 a day (one issue every 16 hours) and a 48-hour horizon; the units expire in 20, 20, 44, 44, 110 and 110 hours. The first unit uses the moment at 16 hours; the second expires (20) before the next moment (32) and is at risk; the third uses 32; the fourth expires (44) before the next moment (48) and is at risk; the last two expire beyond the horizon. E = 2, usable units 4, usable days of supply 2,6.
- **BR-31 Shortfall ahead.** An episode starts for a site, product and group when shortfall alerts are on for the product (S5; on by default for P-PLT, P-GRN, P-RBC and P-WB and off for frozen products, proposed), the site is `site.active` in `centre.active`, the STK-01 figure is fresh, current days of supply (STK-01 BR-15) are at or above `expiry.shortfall_threshold_days`, and usable days of supply (BR-30) fall below it. It opens one Task, for the site recipients (BR-33) and the centre's `centre_coordinator`s, with the product, group, units at risk, earliest expiry and both figures, and links to STK-02's manual level, OUT-04 call-ups and an OUT-03 declaration draft. The episode and its Task end when usable days of supply return to or above the threshold, when current days fall below it (the shortage is then in the current figures that STK-02's bands read), when the figure turns stale, or when another start condition stops holding. A new episode for the same site, product and group on the same calendar day re-opens that day's Task without a new staff-bot message. STK-04 never sets a need level or declares a shortage [02 §14.1; 02 §14.2.2 invariant 1].
- **BR-32 Readers.** Per site, product and group STK-04 provides: counts by label, items awaiting discard, earliest expiry, units at risk, usable available units and usable days of supply with their freshness, undated units, discarded since the last count, and discards by reason for any period; full-rights users and `centre_lab` also get each batch's and unit's expiry. Every reader shows reasons as BR-36 allows its viewer. Readers are STK-01 (board marker and update-form panel, question 18); STK-02, which keeps deriving levels from available units [02 §14.1.2 invariant 1] and may show the usable figures beside them on staff surfaces (proposed to STK-02, question 6); MOD-01 and the OUT-03 and OUT-04 drafts (context lines); SCH-02 (expiry discards per group); DEF-04 (`quarantine_not_released` discards in unit mode); STK-05 (the expiry of its units, with which it refuses to issue a unit past its expiry instant, proposed to STK-05); and RPT-01, CTR-03, CTR-04 and ANA-01 (BR-35). STK-04 sends nothing to donors, requesters, hospitals or the public.

**Messages, history and safeguards**

- **BR-33 Messages and timing.** Every STK-04 message is a staff-work message through NTF-01 with an NTF-03 template:
  - **Recipients.** The "site recipients" are every `centre_inventory` whose `role_assignment.active` assignment covers the site or, if none does, the `centre_admin`s covering it. Reminders also reach the `centre_admin`s covering the site (BR-25); large and storage discard notices go to those `centre_admin`s only (BR-34); shortfall Tasks also reach the centre's `centre_coordinator`s (BR-31). NTF-01 suppresses a message whose addressee no longer covers the site at the attempt (NTF-01 BR-12).
  - **Channels.** The portal Task and portal notice appear at once (NTF-01 BR-23); the staff bot (ONB-06) carries the message in the addressee's `staff_language` (LOC-01 BR-3); never SMS or email. Staff without a linked staff-bot chat get the portal notice and the Task (NTF-01 BR-17).
  - **Timing.** Staff-bot messages are attempted inside the site's opening hours (ONB-02) on its working days (CFG-03 holiday calendar), otherwise with a not-before time of the next opening (NTF-01 BR-2, BR-5); only "Large discard recorded" goes at any hour (BR-34). The "Expiry summary" goes at each opening on an open day when at least one line is not empty (awaiting discard, automatic discards to confirm, expires today, at risk, expiring within the horizon, open shortfall episodes); at a site whose day starts at 00:00, round the clock or with an overnight interval (ONB-02 BR-6), it goes at `quiet_hours.end_time` (CFG-05).
  - **Merging.** Staff-bot messages for the same addressee and site due at the same opening go as one, the summary absorbing the expired-item, reminder and confirmation lines; each message names its items and the states in which it still applies, so NTF-01 drops it when the items were discarded or closed meanwhile (NTF-01 BR-2).
  - **Content.** Staff-bot texts name the site, products, groups, labels and times only, never a unit count, days figure or unit number, and show `laboratory_result` as "Other reasons" (BR-5, BR-36); portal notices and Tasks add the counts after sign-in.
  - **Pauses.** No staff-bot message while the site is `site.temporarily_closed`, and no message at all for a site in `site.draft`, `site.closed` or `site.archived` or a centre in `centre.suspended` (BR-2). The suspension, deletion and death cascades override every message [00 §5.1 MS-6].
- **BR-34 Large and storage discards.** A manual discard of at least `expiry.large_discard_min_units` units sends "Large discard recorded" to the `centre_admin`s covering the site at once, inside or outside opening hours, because a storage failure may need action that night. A manual `storage_excursion` discard below that size sends "Storage discard recorded" to them at the next opening. Automatic discards notify only through BR-25. The staff-bot text names the site, products and reason; the portal notice and Task add groups, units and the author's role; neither ever shows unit numbers.
- **BR-35 History, figures and retention.** Batches, labels recorded later, reconciliations, processing actions, discards, confirmations, corrections, voids and settings are kept with author, role, channel and times. Notes, paper references and act references must not name a donor or patient; one that holds a run of nine or more digits, such as a phone number or PINFL, needs the tick "This names no donor or patient" (as STK-01 BR-26). Full-rights users export a site's batches and discards for a period as CSV with roles, never names; unit numbers appear only in unit-mode exports; a text cell that begins with =, +, - or @ is prefixed with an apostrophe so that a spreadsheet never runs it. RPT-01, CTR-03, CTR-04 and ANA-01 receive: discards by product, group and reason per 100 units issued (STK-01 `issued` or STK-05 issue events; not computed where neither is recorded) and per 100 units shelved; dating coverage; median hours from expiry instant to discard record; the shares of automatic and of unconfirmed automatic discards; labels recorded later; and "Not recorded in Bedonor" for sites that keep discards elsewhere. Records are kept for `stock.history_retention_months`, aligned with the retention of other records under Ministry of Health Regulation 2556 (registered 15.01.2014, amended 2016 and 2022) Art. 17 [03 §1], and then reduced to monthly figures per site, product, group and reason; unit-mode discard records follow the unit (STK-05) and donation (SHD-05) records; PRV-04 (V1) confirms the schedule. A deleted staff account shows as its role.
- **BR-36 Visibility of unit numbers and reasons.** Unit numbers [00 §2.3 Unit number and sample number] appear only to full-rights users and `centre_lab`, in their screens, exports and the site's printouts, never in staff-bot messages. `centre_moderator`, `centre_coordinator`, `regional_coordinator` and `platform_admin` see batches and units as counts by product, group and label, and discards in two reason classes, "Expired" and "Other reasons", so that a laboratory reason never reaches them [02 R-12; PRV-02]; `platform_analyst` sees reasons only in ANA-01 aggregates under cell-size suppression [00 §4.7 SG-11]. Opening a unit-mode discard with reason `laboratory_result` writes an audit entry (PRV-03).
- **BR-37 Safeguards and audit.** Every write checks at commit the role, its site scope, the working context (ACC-07 BR-12), the current undertaking and BR-1 [00 §4.7 SG-5, SG-6, SG-7]. Concurrency [02 R-4]: discards, processing actions, moves and labels are checked against the open units at their own time and refused only when the units no longer suffice (BR-18, BR-24); corrections, voids and confirmations based on an outdated version of their record are refused with "Someone changed this at TIME; review it" and the current figures; the first committed action wins. PRV-03 records every batch entry, label recorded later, correction and void, reconciliation recomputation, processing action, import (with file name, size, checksum, rows and outcome; the file is deleted at commit, discard or preview expiry), discard (manual or automatic), confirmation, export and settings change, with actor, role, scope, channel and time [00 §4.7 SG-13]. Other reads are not audited, because batch data hold no personal data, except the read of BR-36. `platform_admin` cannot write, and nobody acts on a centre's behalf in STK-04 [00 §4.7 SG-9].

**Configurable parameters.** The `expiry.*` parameters are new product parameters proposed for [02 §16.12] under [00 §5.5 RF-2] (question 1). They are seeded at deployment; once registered, a `platform_admin` changes them in CFG-03 within the ranges shown (CFG-03 BR-28), with a second `platform_admin` as checker (CFG-03 BR-4). A change applies from its approval (CFG-03 BR-7) to labels, timers not yet fired and episodes not yet started, never to records already stored. `expiry.discard_reminder_hours` must stay below `expiry.auto_discard_after_hours`; a change that breaks this is refused. Site values of the horizons are set in S5 within the same ranges.

| Parameter | Unit | Default | Who can change (range) |
|---|---|---|---|
| `expiry.warning_short_life_hours` | Hours before the expiry instant | 48 | `platform_admin`, maker and checker (12-120); site value per product by full-rights users, never for thawed batches |
| `expiry.warning_refrigerated_days` | Days before the expiry instant | 7 | `platform_admin` (1-21); site value by full-rights users |
| `expiry.warning_frozen_days` | Days before the expiry instant | 30 | `platform_admin` (7-180); site value by full-rights users |
| `expiry.discard_reminder_hours` | Hours after the expiry instant | 24 | `platform_admin` (4-72), below `expiry.auto_discard_after_hours` |
| `expiry.auto_discard_after_hours` | Hours after the expiry instant | 72 (covers a weekend) | `platform_admin` (24-168) |
| `expiry.large_discard_min_units` | Units in one discard | 10 | `platform_admin` (2-100) |
| `expiry.shortfall_threshold_days` | Days of supply, one decimal | 1,0 | `platform_admin` (0,5-5,0) |

Read, not owned: `shelf_life.*` [01 §11], seeded by CFG-03 BR-25 and changed only with RBTC sign-off (CFG-03 BR-6); `quarantine.plasma.decision_deadline_days` [01 §9.2] through DEF-04; `stock.backentry_max_days`, `stock.future_tolerance_minutes`, `stock.correction_window_hours`, `stock.import_preview_valid_hours` and `stock.history_retention_months` (STK-01, proposed for [02 §16.12]); `need_level.stale_after_hours` [02 §16.12] through STK-01's stale flag; `quiet_hours.end_time` (CFG-05). Per-site settings (BR-1, BR-4, BR-13, BR-22, BR-31) are changed in S5 by full-rights users.

## 7. Data

Batch-mode data describe products, never people. Unit-mode records link through unit numbers to donations and are health-related (section 10). Staff references are the only other personal data. Unless a row says otherwise, a field is organisation operational data, visible to the M34 roles whose scope covers the site (section 3) and never outside staff surfaces (BR-5).

### 7.1 Site expiry settings

| Field | Type | Required | Validation / allowed values | Notes (PII or medical; visible to) |
|---|---|---|---|---|
| Site | ONB-03 site | Yes | BR-1, BR-2; never a site whose stock is kept elsewhere (STK-01 BR-6) | Organisation data; M34 roles |
| Tracking | On or off per product tracked in STK-01 | Yes | BR-1, BR-3; off until switched on | Organisation data |
| Tracking started | Date-time per product | System | Set when switched on | Bounds reconciliation (BR-16) |
| Mode | `batches` or `units` per product | Yes | `units` only while STK-05 records units of the product at the site and discards are recorded in Bedonor (BR-4) | |
| Warning horizon | Hours or days per product (site value) | No | Within the parameter's range (BR-13) | Default: the parameter; not used for thawed batches |
| Shortfall alerts | On or off per product | Yes | Defaults of BR-31 | |
| Discards recorded in | `bedonor` or `own_system` | Yes | `own_system` only while every tracked product is in batch mode (BR-22) | Default `bedonor` |
| Changed by, at | Staff reference with role; date-time | System | — | Personal (staff, ordinary): name to full-rights users, role to read roles; audit (BR-37) |

### 7.2 Expiry batch

| Field | Type | Required | Validation / allowed values | Notes (PII or medical; visible to) |
|---|---|---|---|---|
| Batch ID | Identifier | System | Unique | Shown in history |
| Site | ONB-03 site | Yes | BR-1, BR-2 | A move creates a new batch |
| Product; catalogue version | SHD-03 code; integer | Yes | BR-3 | |
| Variant | P-RBC: `cpd`, `cpda1`, `additive_solution`, `unknown`; P-PLT: `standard`, `extended`, `unknown` (keys of STK-01 §7.1) | For P-RBC and P-PLT | Default: the site's (BR-10) | |
| Group | One of the eight codes of SHD-03 §7.5 | Yes | Never `any` or unknown | |
| Quantity shelved | Integer | Yes | 1 to 9 999 | |
| Open units | Integer | Derived | BR-16, BR-18 | Read roles see counts by label only |
| Clock start; clock basis | Date or date-time; `collection`, `washing` or `thaw` | Unless a label expiry is given | BR-7, BR-11 | |
| Thaw storage | `room_temperature` or `refrigerated` | Thawed P-FFP | BR-21 | Correctable within the window (BR-19) |
| Label expiry | Date or date-time | No | Not before the clock start (BR-11) | |
| Label recorded later: by, at; note | Staff reference with role; date-time; text of 10 to 300 characters | With BR-20; the note where BR-20 requires it | BR-20, BR-35 | Staff reference personal (ordinary): name to full-rights users |
| Split from | Batch reference | When BR-20 split it | BR-20 | |
| Expiry instant; source | Date-time; `label`, `label_recorded_later`, or parameter name and version | Derived | BR-6 to BR-9 | Shown as "Usable until" |
| Re-estimated | Date-time and CFG-03 correction reference | When BR-9 applied | BR-9 | |
| Source batch | Batch reference | Thaw, wash, move | BR-21 | |
| Shelved at | Date-time, Asia/Tashkent, to the minute | Yes | BR-14 | |
| Channel | `portal`, `paper`, `import`, `snapshot`, `processing`, `move` | Yes | BR-14, BR-21, BR-22 | |
| Paper reference; recorded by | Text of 1 to 50 characters; staff reference, or "Not on Bedonor" with a position of 2 to 60 characters | With `paper` | BR-14, BR-35; no donor or patient named | A position is never a name |
| Warning ticks | Set | When raised | BR-11 | |
| Entered by, at | Staff reference with role; date-time | System | — | Starts the correction window; name to full-rights users, role to others |
| Closing reason | `assumed_issued_or_moved`, `discarded`, `processed`, `moved`, `replaced_by_snapshot`, `replaced_by_unit_records`, `tracking_switched_off`, `site_closed`, `expired_discard_elsewhere`, `void` | When closed | BR-1, BR-2, BR-4, BR-16 to BR-22 | Labels of BR-12 are derived, not stored |
| Note | Text of 10 to 300 characters | When correcting or voiding | BR-19, BR-35 | No donor or patient named |

### 7.3 Unit expiry (unit mode)

| Field | Type | Required | Validation / allowed values | Notes (PII or medical; visible to) |
|---|---|---|---|---|
| Unit | STK-05 unit, by unit number | Yes | A unit of the site held in STK-05 | Health-related: leads to a donation; the number only to full-rights users and `centre_lab` (BR-36) |
| Product; variant | SHD-03 code; variant key | Yes | From STK-05; else the site's variant (BR-10) | |
| Clock start; clock basis | Date-time; `collection`, `washing` or `thaw` | Derived | The donation's collection time (DNR-04), the earliest one for a pool, or the recorded processing time (BR-7, BR-21) | |
| Thaw storage | `room_temperature` or `refrigerated` | Thawed P-FFP | BR-21 | |
| Label expiry; recorded by, at | Date or date-time; staff reference; date-time | No | BR-6, BR-20; or from STK-05 where it captures it (proposed) | |
| Expiry instant; source | Date-time; as section 7.2 | Derived | BR-6 to BR-9 | Read roles see counts only |

### 7.4 Reconciliation result (one per current STK-01 update, product and group)

| Field | Type | Required | Validation / allowed values | Notes (PII or medical; visible to) |
|---|---|---|---|---|
| STK-01 update; count time | Reference; date-time | System | A current update after the tracking start (BR-16) | Organisation data |
| Held units H; dated units D | Integers | System | BR-15, BR-16 | |
| Units assumed issued or moved, per batch | Integers | System | Earliest expiry first (BR-16) | |
| Undated units | Integer | System | H − D when positive (BR-17) | |
| Computed at; recomputations | Date-time; dates of recomputation | System | BR-18 | History shows "Recomputed on DATE" |

### 7.5 Discard

| Field | Type | Required | Validation / allowed values | Notes (PII or medical; visible to) |
|---|---|---|---|---|
| Discard ID | Identifier | System | Unique | |
| Site; mode | ONB-03 site; `batches` or `units` | Yes | BR-1, BR-4 | |
| Lines | Batch and units, or "undated" and units (batch mode); unit numbers (unit mode) | Yes | BR-24 | Health-related in unit mode; unit numbers per BR-36 |
| Total units | Integer | Derived | At least 1; a discard left with none is voided (BR-26) | |
| Reason | SHD-03 §7.7 code | Yes | BR-23 | Internal-only codes; reason classes per BR-36 |
| Discard time | Date-time, Asia/Tashkent, to the minute | Yes | BR-23; the run time for automatic discards (BR-25) | |
| Write-off act reference | Text of 1 to 50 characters | No | BR-35 | Question 11 |
| Note | Text of 10 to 300 characters | For `other`, corrections and voids | BR-35 | No donor or patient named |
| Channel; paper reference; recorded by | `portal`, `paper`, `system`; as section 7.2 | Yes; paper fields with `paper` | BR-23 | |
| Entered by, at | Staff reference with role, or `system`; date-time | System | — | Starts the window; name to full-rights users |
| Automatic; trigger | Flag; `timer`, `tracking_ended`, `site_closed` | For automatic discards | BR-1, BR-2, BR-4, BR-25 | |
| Confirmation | Confirming user and time; per line units destroyed, not found and still held with their label | For automatic discards | BR-26 | |
| Final at; unconfirmed | Date-time; flag | Derived | BR-27 | |
| Linked Task | DEF-02, DEF-03 or DEF-04 Task | No | BR-23 | |
| Labels | corrected, correction, void, expiry re-estimated after this discard | Derived | BR-9, BR-27 | |

### 7.6 Derived figures (per site, product and group)

| Field | Type | Required | Validation / allowed values | Notes (PII or medical; visible to) |
|---|---|---|---|---|
| Counts by label; items awaiting discard; earliest expiry | Integers; date-time | Derived | BR-12, BR-25 | Every M34 role in scope |
| Units at risk; usable available units; usable days of supply | Integers; decimal with one place, or absent with STK-01's reason | Derived | BR-30 | With freshness; "Stale" on a stale figure |
| Undated units; dating coverage | Integer; percent, or "—" when no units are held | Derived | BR-17 | |
| Discarded since the last count | Integers by reason class | Derived | BR-29 | |
| Shortfall episode | Start, end, end reason and Task | Derived | BR-31 | |

### 7.7 Import template

| Column | Content | Required |
|---|---|---|
| `site` | The site number printed on paper forms (ONB-03 BR-1) | Yes |
| `product` | SHD-03 code, name or synonym | Yes |
| `group` | SHD-03 group code or synonym | Yes |
| `variant` | Variant key or synonym | No (the site's variant) |
| `quantity` | Integer from 1 to 9 999 | Yes |
| `clock_start` | DD.MM.YYYY, DD.MM.YYYY HH:MM, YYYY-MM-DD, YYYY-MM-DD HH:MM or a spreadsheet date, in Asia/Tashkent | Unless `label_expiry` is filled |
| `label_expiry` | The same formats | No |
| `snapshot_time` | The same formats; one per site | Replace mode only |

A header row with these names is required; the template's second sheet (XLSX) or a separate help file (CSV) explains each column in the user's language. "Replace with no units" is a choice in the preview, not a column.

**Reference data:** SHD-03 products, variants, groups, synonyms and the reason codes of §7.7; `shelf_life.*` versions and corrections from CFG-03; STK-01 settings, current figures, average daily issue and updates; STK-05 units, statuses and issue events (V1); ONB-03 sites and states; ONB-02 hours; the CFG-03 holiday calendar; CFG-05 quiet hours; CTR-05 capabilities; CFG-06 flags; ACC-07 roles, scopes and working context; LOC-01 notation and number formats.

## 8. Edge cases and error handling

| # | Scenario | Expected behaviour / business handling |
|---|---|---|
| E-1 | Two users discard from the same batch at once | Both succeed while the open units suffice; otherwise the later commit is refused with the current figures (BR-24, BR-37) |
| E-2 | The S2 grid is submitted twice | One set of batches; the repeat is answered "Already saved at TIME" (BR-14) |
| E-3 | Device clock ahead of the server, or set to another time zone | Server time in Asia/Tashkent decides; times beyond `stock.future_tolerance_minutes` are refused (BR-11, BR-14, BR-23) |
| E-4 | Label with a date only | Usable to the end of that date (BR-6) |
| E-5 | Label earlier than the estimate, for example a bag system with a shorter life or irradiated red cells | The label wins (BR-6) |
| E-6 | Label year mistyped, far in the future | Warning tick; audited; correctable within the window, or recorded again with a note (BR-11, BR-19, BR-20) |
| E-7 | Collection date unknown, label known | The label alone suffices (BR-11) |
| E-8 | Old bags found with neither date | No batch; they stay undated and, if unusable, are discarded from "Undated units" with reason `other` and a note (BR-11, BR-24) |
| E-9 | Variant unknown | The shortest shelf life until the variant is corrected within the window or a label is recorded (BR-7, BR-10, BR-20) |
| E-10 | Pooled platelets from donations of different days | The earliest collection date (BR-7) |
| E-11 | Granulocytes entered late with a date only | Clock from 00:00; possibly expired at once, with the tick (BR-8, BR-11) |
| E-12 | 29 February and month-end clocks | The conservative month and year rules (BR-8) |
| E-13 | Shelf life changed in CFG-03 after collection | A new version applies only to clocks starting on or after its effective date; a CFG-03 correction re-estimates open items with a history note (BR-9) |
| E-14 | Product closed in the catalogue | Batches with a clock start up to its available-until date are accepted and run down (BR-3) |
| E-15 | Count lower than dated stock | Earliest expiry assumed issued or moved (BR-16) |
| E-16 | Count higher than dated stock | Undated units, with "Add batches" (BR-17) |
| E-17 | Expired units counted by mistake | They show as undated surplus; the STK-01 form says "Do not count these" (BR-17, BR-29) |
| E-18 | A site counting `available` only batches units at collection | Reconciliation would take them as issued; S2 reminds "Batch what you count" (BR-15) |
| E-19 | Back-dated discard of units a later count had assumed issued | Recomputed: the discard takes the units and the assumed figure falls (BR-18) |
| E-20 | A batch void would leave a later discard without units | Refused, naming the discard (BR-18) |
| E-21 | STK-01 update corrected or voided | Later reconciliations recomputed (BR-18) |
| E-22 | An older paper count entered after a newer one | An earlier record, never reconciled (BR-16) |
| E-23 | Thawed plasma recorded as refrigerated but left at room temperature | Storage corrected within the window, else discarded with `storage_excursion` (BR-19, BR-23) |
| E-24 | Someone wants to refreeze thawed plasma | No such action exists (BR-21) |
| E-25 | Washing or thaw recorded after the source expired | Refused (BR-21) |
| E-26 | Move to a site not tracking the product, or to another centre | Refused; the units leave through the sender's next count and the receiver dates them itself (BR-21) |
| E-27 | Expiry on a Saturday night or on Navro'z [03 §10] | Task at once; staff-bot lines at the next opening; automatic discard on its timer (BR-25, BR-33) |
| E-28 | Automatic discard of units actually issued before expiry | Confirmed with fewer destroyed, the rest "Not found"; in unit mode voided once STK-05 records the issue (BR-26) |
| E-29 | Nobody confirms an automatic discard | Final at the end of the window and counted as unconfirmed (BR-27, BR-35) |
| E-30 | `laboratory_result` for a unit of a cleared donation where DEF-02 records results | Refused (BR-23) |
| E-31 | Look-back withdrawal | Not an STK-04 discard; DEF-07 and STK-05 own it (BR-23) |
| E-32 | Plasma at the quarantine decision deadline in unit mode | `quarantine_not_released` from DEF-04's Task; DEF-04 ends `donation_processing.plasma_held` (BR-23, BR-28) |
| E-33 | A unit released, then expired and discarded | The donation stays `donation_processing.released` (BR-28) |
| E-34 | The only unit of a donation expires before results | `donation_processing: collected → discarded` once the discard is final (BR-28) |
| E-35 | Average daily issue not set or 0,0 | Every available unit expiring within the horizon is at risk; usable days absent with the reason (BR-30) |
| E-36 | STK-01 figure stale | Figures labelled "Stale"; no shortfall Task (BR-30, BR-31) |
| E-37 | Current days of supply already below the threshold | No shortfall-ahead Task; the current figures carry the shortage (BR-31) |
| E-38 | Refrigerator failure: 40 units discarded at 02:00 | "Large discard recorded" to the `centre_admin`s at once (BR-34) |
| E-39 | Staff record false discards to hide diverted units | Author on every record, act reference, large-discard notices, discard rates by site in CTR-03, unit traceability in unit mode (BR-34, BR-35, BR-37) |
| E-40 | Unit numbers typed with Cyrillic look-alike letters | Normalised to Latin before matching (BR-24) |
| E-41 | Capability withdrawn or flag off | Everything pauses and open Tasks close; on return Tasks reopen and timers count from the return (BR-1) |
| E-42 | Site temporarily closed | Entries, Tasks and automatic discards continue; staff-bot messages pause; no shortfall episode (BR-2, BR-31, BR-33) |
| E-43 | Site closing with expired batches | Warned from the scheduling; at closure, automatic discards flagged "Site closed", final at once; other batches close as "Site closed" (BR-2) |
| E-44 | Centre suspended | Staff read-only; labels update; no new Task, message, automatic discard or shortfall episode; on reinstatement Tasks open and timers count from then (BR-2) |
| E-45 | Centre with its own BECS and a daily export | Snapshot import; discards kept in its own system, without S3 (BR-22) |
| E-46 | Snapshot older than a newer record | Refused (BR-22) |
| E-47 | Import with an untracked product, a Russian product name or an ISO date | The untracked row rejects the whole file; names and dates map (BR-22, section 11) |
| E-48 | Role ended, scope narrowed or undertaking outdated with a form open | Refused at commit (BR-37) |
| E-49 | Staff member without a linked staff-bot chat | Portal notice and Task (BR-33) |
| E-50 | Discard of more units than a batch holds, or of an issued unit | Refused with the open units or the unit's status (BR-24) |
| E-51 | The estimate passes while the bag label shows a later date (variant `unknown`, the conservative day rule) | "Record label" at any time; units return to open; an automatic discard awaiting confirmation is confirmed with the units "still held" (BR-20, BR-26) |
| E-52 | A label recorded later is earlier than the estimate | The expiry moves earlier; units already past it join the Task at once (BR-20, BR-25) |
| E-53 | Two staff enter the same morning's batches a few minutes apart | Warning tick naming the earlier batch and its author's role (BR-11) |
| E-54 | The collection date typed into the label field | Warning tick "Check the label: it shows the collection date" (BR-11) |
| E-55 | Whole blood in a bag other than CPDA-1 | The estimate assumes CPDA-1; S2 asks for the label (BR-7; question 12) |
| E-56 | A CFG-03 correction after an `expired` discard was recorded for the units | The discard stands, marked "expiry re-estimated after this discard"; it changes only within its window (BR-9, BR-27) |
| E-57 | A batch of a closed product with a clock start after its available-until date | Refused (BR-3) |
| E-58 | A move by a user who covers only the sending site, or to a site where the product is in unit mode | Refused; the units leave the sender at its next count and the receiver dates them (BR-21) |
| E-59 | STK-05 stops recording units of a product at a site | Back to batch mode with no batches; unit records stay readable (BR-4) |
| E-60 | STK-01 stops tracking a product while STK-04 tracks it | STK-04 tracking switches off as in BR-1, with automatic discards flagged "Tracking ended" (BR-1) |
| E-61 | A site starts recording `untested_or_quarantine` in STK-01 | The next count shows those units as undated until batches are added (BR-15, BR-17) |
| E-62 | A snapshot file lacks a product the site tracks in batch mode | The product is kept unless "Replace with no units" is ticked (BR-22) |
| E-63 | Snapshot rows already expired at the snapshot time | Tick required; straight to "Expired, awaiting discard", or closed under the own-system rule (BR-11, BR-22) |
| E-64 | An import preview never committed; a Windows-1251 file with semicolons | Discarded after `stock.import_preview_valid_hours`; the file is accepted and mapped (BR-22) |
| E-65 | An undated discard larger than the undated units left since the count | Refused with the remaining number (BR-24) |
| E-66 | An automatic discard voided within the window while the units are still expired | No second automatic discard; the units stay on the Task until a person records their discard (BR-25, BR-27) |
| E-67 | Unit mode where DEF-02 does not record results for the site | `laboratory_result` allowed without the gate; processing `collected → discarded` when the last unit's discard is final (BR-23, BR-28) |
| E-68 | A donation whose units are not all recorded in STK-05, for example plasma stocked in batches | No processing transition is requested (BR-28) |
| E-69 | DEF-04's decision-deadline Task at a batch-mode site | The batch discard carries no donation link; DEF-04 records its own decision (BR-28; question 15) |
| E-70 | DEF-07 withdraws units at a batch-mode site | They leave their batch at the next count as assumed issued or moved; STK-04 records no discard (BR-16, BR-23) |
| E-71 | Usable days hover around the threshold | One Task per site, product and group per day, re-opened silently (BR-31) |
| E-72 | A unit expires unused before its turn, so the next unit is issued in its place | The at-risk walk gives its issue moment to the next unit (BR-30) |
| E-73 | No units held at the latest count | Dating coverage "—" (BR-17) |
| E-74 | A draft site with batches goes live, or its draft is discarded | Tasks open at activation and timers count from it; a discarded draft takes its STK-04 data with it (BR-2) |
| E-75 | A round-the-clock site (00:00-23:59) | The summary goes at `quiet_hours.end_time`, not at midnight (BR-33) |
| E-76 | A note or reference holding a run of nine or more digits | Tick "This names no donor or patient" (BR-35) |
| E-77 | An exported cell that begins with "=" | Neutralised with an apostrophe (BR-35) |
| E-78 | A staff member works at two centres | Lists, Tasks and messages show only the working context; a link to the other centre asks to switch first (BR-37; ACC-07 BR-12) |
| E-79 | Paper discards not yet entered when the day's close-out is signed | They never block the RPT-05 close-out (question 13) |
| E-80 | A one-unit storage excursion recorded at night | "Storage discard recorded" at the next opening; a large one at once (BR-34) |
| E-81 | Thawed and frozen P-FFP batches when a count is lower than dated stock | The thawed units, expiring first, are taken first (BR-16) |
| E-82 | A parameter change that puts the reminder at or after the automatic discard | Refused (section 6 parameters) |
| E-83 | A label recorded later was mistyped | Recorded again with a note; audited (BR-20) |

**Degraded connection and paper fallback** [00 §5.3]

| Step | Degraded | Offline or platform unavailable | Paper fallback | Back-entry and reconciliation |
|---|---|---|---|---|
| Add batches (S2) | Slow pages; nothing shows as saved until confirmed; typed values stay in the form (DP-1); S2 works in a phone browser over mobile data | Not recorded in Bedonor; the staff bot cannot add batches | The centre's component register with collection dates and label expiries, or new lines written on the S6 expiry list (DP-5) | "From paper" with the original shelved time within `stock.backentry_max_days`; later reconciliations recompute (BR-14, BR-18; DP-6, DP-9) |
| Record a label (BR-20) | As S2 | Not recorded; the bag label still decides at issue | The label date noted in the "Label date if different" column of the S6 list | Recorded later with its note; reconciliations recompute (BR-18, BR-20) |
| Read the expiry list (S1, panels) | The last loaded view with its load time; never shown as live | Not available; the last S6 printout and the bag labels | The bag label is the authority at issue, online or not (BR-6) | None needed |
| Record a discard (S3) | As S2 | Not recorded; the "Record discard" button of a staff-bot message opens S3 in a phone browser when mobile data work, but the bot itself records nothing (DP-4 does not apply; question 8) | The S6 columns or discard sheet, and the centre's write-off act (DP-5) | "From paper" with the original discard time; final after the window counted from entry (BR-23, BR-27); pending entries never block the RPT-05 close-out (question 13) |
| Confirm automatic discards (S4) | As S2 | Not possible; the window keeps running | A note on the S6 list of what was destroyed | Within the window; after it, final as unconfirmed (BR-26, BR-27) |
| Thaw, wash, move | As S2 | Not recorded | Noted on the S6 list with time and storage | Entered later with the original time; refused if the source had expired (BR-21) |
| Reconcile with counts (system) | Runs when the STK-01 save is confirmed | Waits for the STK-01 entry | The count sheet of STK-01 | Paper counts reconcile in time order when entered (BR-16, BR-18) |
| Tasks, summaries, automatic discards | Messages arrive when Telegram reaches staff | Tasks and messages wait; an automatic discard due during a platform outage is recorded at recovery with its run time | Daily label check in the store | Overdue Tasks appear at recovery; automatic discards keep their reason, trigger and actor (BR-25) |
| Import (from S1) | The upload may time out; nothing is committed until confirmed | Not possible | The export file the centre keeps | Re-imported later; a snapshot older than newer records is refused (BR-22) |

Expiry data never authorise issuing a unit: when Bedonor cannot be reached, the label decides, which keeps DP-2's safety-before-speed principle; no ledger credit or donor message depends on STK-04 (DP-8).

## 9. Notifications and integrations

Every STK-04 message goes to centre staff, is transactional (T) and has the class `personal` [00 §5.1 MS-1, MS-2]: it is about the addressee's work and holds no donor, patient or health data, no unit number, no unit count in its staff-bot text and no laboratory reason (BR-5, BR-33). Messages travel through NTF-01 with NTF-03 templates in the addressee's `staff_language`, by staff bot (ONB-06), portal notice and portal Task; their keys allow neither SMS nor email, and they never reach donors, requesters, hospitals or the public.

| Message | Trigger | Recipient | Class | T or B | Channels | Timing and throttling | Content |
|---|---|---|---|---|---|---|---|
| Expiry summary | Opening on an open day, when a line is not empty (BR-33) | Site recipients | `personal` | T | Staff bot, portal notice | Once a day at opening, or at `quiet_hours.end_time` where the day starts at 00:00; absorbs other lines due then | Products and groups per line: awaiting discard, automatic discards to confirm, expires today, at risk, expiring, shortfall ahead; "Open expiry list" |
| Discard expired units | An item reaches its expiry instant (BR-25) | Site recipients | `personal` | T | Task at once; staff bot, portal notice | Bot at the next opening, merged into the summary when due together; dropped when the items are discarded or closed meanwhile | Products, groups, expiry times; counts on the Task only; "Record discard" (S3 prefilled) |
| Discard still not recorded | `expiry.discard_reminder_hours` after the expiry instant | Site recipients and the `centre_admin`s | `personal` | T | Staff bot, portal notice; line on the Task | Opening hours; once per item; merged per opening | As above |
| Automatic discards to confirm | An automatic discard (BR-1, BR-2, BR-4, BR-25) | Site recipients | `personal` | T | Task, staff bot, portal notice | Next opening; none for closure discards, which are final at once | "Confirm before DATE TIME", the end of the window |
| Shortfall ahead | Episode start (BR-31) | Site recipients and the centre's `centre_coordinator`s | `personal` | T | Task, staff bot, portal notice | Opening hours; at most one staff-bot message per site, product and group per day | Product, group, earliest expiry; units at risk and both figures on the Task; links to STK-02, OUT-04, OUT-03 |
| Large discard recorded | A manual discard of at least `expiry.large_discard_min_units` units (BR-34) | `centre_admin`s covering the site | `personal` | T | Staff bot, portal notice, Task | At once, at any hour | Site, products, reason ("Other reasons" for `laboratory_result`); groups, units and author's role on the Task |
| Storage discard recorded | A smaller manual `storage_excursion` discard (BR-34) | As above | `personal` | T | Staff bot, portal notice | Next opening | As above |
| Your record was corrected or voided | BR-19 or BR-27 by another user | The original author, while their assignment covers the site | `personal` | T | Staff bot, portal notice | Next opening | Record, the other user's role, the note |

NTF-01 suppresses any of these when the addressee no longer covers the site at the attempt (NTF-01 BR-12), and the suspension, deletion and death cascades override them [00 §5.1 MS-6].

**Calls:** STK-01 (current figures, buckets, average daily issue, update and void signals, the form and board placements), SHD-03 (products, variants, groups, reason codes), CFG-03 (`shelf_life.*` versions and corrections, calendar), CFG-05 (quiet hours), STK-05 (units, statuses, issue events, unit-set completeness; V1), SHD-05 (processing transitions), ONB-02, ONB-03, ONB-04, CTR-05, CFG-06, ACC-07, NTF-01, NTF-03, ONB-06, PRV-03, LOC-01. **Called by:** STK-01, STK-02, STK-05, MOD-01, OUT-03, OUT-04, SCH-02, DEF-02, DEF-03, DEF-04, RPT-01, CTR-03, CTR-04, ANA-01; from V2 HOS-05 and RPT-04. **Outside systems:** file import only; live connections to a BECS or the national accounting system belong to OPS-03.

## 10. Permissions and privacy

- **Rights** are those of section 3 ([00 §4.6 M34] and its note; ACC-07 BR-8 for site scope; ACC-07 BR-12 for the working context). Safeguards: second factor and undertaking [00 §4.7 SG-4, SG-5], scope at every action (SG-6), the capability policy and flags above every role (SG-7), minimum disclosure and watermarked printouts (SG-8), aggregates only for analysts (SG-11) and audit (SG-13).
- **Data, legal basis and operators** [00 §5.4 LC-8], under the `OD-14` default:

| Data | Class | Legal basis | Operator | Retention |
|---|---|---|---|---|
| Batches, labels, batch-mode discards, settings, derived figures | Organisation operational data; neither personal nor health data | The platform agreement accepted by the centre's authorised signatory (PRA-03) | Centre for the content; platform for storage | `stock.history_retention_months`, then monthly figures (BR-35) |
| Unit-mode discards and unit expiries | Health-related: a unit number leads to a donation, and `laboratory_result` implies a test outcome; special data under Personal Data Law ZRU-547 (2019) Art. 25, covered by medical secrecy under Health Law 265-I Art. 45 [00 §2.12 Health data] | The centre's records duty for its components (Regulation 2556 Art. 17) and, for the link to the donation, the health-data consent under which the centre keeps the donation record (ZRU-547 Arts. 21, 25; PRV-01; `OD-09` default); a withdrawn consent does not stop a product-safety record (proposed reading, unverified; owner legal) | Centre (`OD-14`: centres operate medical records) | With the unit (STK-05) and donation (SHD-05) records, under PRV-04 |
| Staff identities on records, Tasks and audit entries; "Recorded by" | Personal, ordinary | Staff undertaking and platform agreement, a contract ground of ZRU-547 Art. 18 as the research reports it (unverified; owner legal) | Platform (`OD-14`: accounts) | As the record; the role only after account deletion (BR-35); "Not on Bedonor" kept as a position, never a name |
| Import files and previews | Organisation data | As batches | Centre | Deleted at commit, discard or preview expiry (BR-22, BR-37) |

- **Minimum disclosure.** STK-04 never shows a donor's identity, and a unit number never links to the donor from STK-04's screens; read roles see laboratory reasons merged (BR-36) [02 R-12]. Notes and references must not name a donor or patient (BR-35). Staff-bot texts carry no counts or unit numbers (BR-33). Printouts carry the minimum data and the watermark [00 §5.3 DP-5].
- **Consent.** No new consent is needed: batch data describe products, and unit data are read inside the centre's existing donation record.
- **Audit:** as BR-37, plus the audited read of BR-36. CSV exports are audited and neutralise spreadsheet formulas (BR-35).

## 11. Localization and regional notes

- Working labels (proposed; final through LOC-03 and CFG-04): Expiry (yaroqlilik muddati / срок годности) [00 §2.8 Shelf life]; Expiry list (yaroqlilik muddatlari ro'yxati / список сроков годности); Expiry batch (muddat partiyasi / партия по сроку годности); Usable until (gacha yaroqli / годен до); Label (yorliq bo'yicha / по этикетке); Label, recorded later (yorliqdan keyin kiritilgan / по этикетке, внесено позже); Estimated (hisoblangan / расчётный); Expires today (bugun tugaydi / истекает сегодня); Expired, awaiting discard (muddati o'tgan, yaroqsiz deb chiqarilmagan / просрочено, не списано); Discard (yaroqsiz deb chiqarish / списание) [00 §2.8 Discard]; Write-off act (hisobdan chiqarish dalolatnomasi / акт списания) (unverified); At risk of expiring unused (muddati o'tib ketish xavfi / риск истечения срока); Usable days of supply (yaroqli zaxira kunlari / дни годного запаса); Undated (muddatsiz / без срока); Thawed (eritilgan / размороженная); Washed (yuvilgan / отмытые); "Record discard" ("Yaroqsiz deb chiqarish" / "Оформить списание"); "Record label" ("Yorliq muddatini kiritish" / "Внести срок с этикетки"). "Discard" names the glossary concept everywhere; "write-off act" names only the paper document.
- Product names come from SHD-03 §7.4 (eritrotsit massasi / эритроцитная масса) and groups use LOC-01's notation, "B(III) Rh+", written "0(I) Rh−" for O in ru and uz-Cyrl (SHD-03 §7.5). Staff work in uz-Latn, uz-Cyrl, ru or en [03 §8], and screens and messages follow `staff_language` (LOC-01 BR-3); Karakalpak arrives with LOC-04 (V1).
- Dates are DD.MM.YYYY, times on the 24-hour clock in Asia/Tashkent whatever the device's time zone, and weeks start on Monday [03 §9]. Numbers use a space between thousands in every locale, a decimal comma in uz-Latn, uz-Cyrl and ru and a decimal point in en ("2,6 kun", "2.6 days") (LOC-01 BR-16; [03 §9]; [03 U11]); inputs accept either decimal sign (LOC-01 BR-19). Every "Usable until" shows a date and a time, because expiry instants at 00:00 are easy to misread.
- Imports accept DD.MM.YYYY and YYYY-MM-DD dates with optional times and spreadsheet dates, UTF-8 or Windows-1251 files with comma or semicolon separators, the Latin, Cyrillic and Russian product and group synonyms of SHD-03 BR-21 (for example "Эритроцитная масса", "третья положительная", "III+"), and Cyrillic look-alike letters in groups; unit numbers typed with Cyrillic look-alikes (А, В, Е, К, М, Н, О, Р, С, Т, Х) are normalised to Latin (proposed).
- Summaries follow each site's hours and the holiday calendar, including New Year, Navro'z and the movable holidays of [03 §10]. Regional stations keep paper registers and work on unstable connections [03 §2]; the S6 printouts, the phone-width S2 and S3 and paper back-entry serve them.

## 12. Analytics and success metrics

- **Events** (no personal data; authors recorded as roles):
  - `expiry_settings_changed` (product, setting); `expiry_batch_added` (channel, product, rows, seconds in the form, warnings ticked); `expiry_batch_corrected`; `expiry_batch_voided`;
  - `expiry_label_recorded_later` (product, estimate source, days moved, whether it made expired units unexpired, hours after the estimated expiry);
  - `expiry_reconciled` (units assumed issued or moved, undated units, recomputed); `expiry_processing_recorded` (thaw, wash, move); `expiry_import_committed` (mode, rows, products replaced with no units), `expiry_import_expired`;
  - `discard_recorded` (reason, units, product, mode, channel, hours after the expiry instant for `expired`); `discard_auto_recorded` (trigger); `discard_confirmed` (destroyed, not found, still held); `discard_corrected`; `discard_voided`;
  - `expiry_summary_sent`; `expiry_task_opened` and `expiry_task_closed` (hours open); `shortfall_episode_started`, `shortfall_task_reopened` and `shortfall_episode_ended` (end reason; action within 24 hours: manual level, call-up, declaration or none); `large_discard_notified`.
- **KPIs:**
  - G1 to G6;
  - expiry discards per 100 units issued by product and group, and discards by reason per 100 units shelved, per site and region;
  - median and 90th-percentile hours from expiry instant to discard record; share of automatic and of unconfirmed automatic discards;
  - dating coverage per site and product;
  - share of estimated expiries later replaced by a recorded label, and of those already passed when recorded (a signal for the CNF-52 conventions and `unknown` variants);
  - in unit mode, units once at risk that were issued before their expiry instant ("saved");
  - shortfall episodes per site per month and the share followed by an action within 24 hours.

## 13. Acceptance criteria

Test fixtures set parameter values where a criterion needs numbers; the defaults of section 6 and [01 §11] apply otherwise.

| # | Covers | Given | When | Then |
|---|---|---|---|---|
| AC-1 | BR-1 | The CFG-06 flag "Expiry tracking" on for Toshkent shahri and the RBTC and off for Namangan viloyati; a private plasma centre in Toshkent shahri under the `OD-04` default | The `centre_inventory` users of the RBTC, the Namangan station and the plasma centre sign in | Only the RBTC shows the "Expiry" tab |
| AC-2 | BR-1, E-41 | A batch reaching its expiry instant at 10:00; an open Task for another item; the CTR-05 capability withdrawn at 09:00 and restored at 15:00 | Time passes | At 09:00 the open Task closes; no Task, message or automatic discard between 09:00 and 15:00; at 15:00 the Task opens with both items and the automatic-discard timer counts from 15:00 |
| AC-3 | BR-1 | P-PLT with one expired remainder and two open batches at a site recording discards in Bedonor | Tracking for P-PLT is switched off in S5 | S5 first lists the expired remainder; at the save it gets an automatic discard (`expired`, trigger "Tracking ended") that S4 offers to confirm; the two batches close as "Tracking switched off"; history stays readable |
| AC-4 | BR-3, E-14, E-57 | A site tracking P-RBC, P-FFP and P-RBC-FRZ; P-RBC-FRZ closed in the catalogue with available-until 31.10.2026 | On 02.11.2026 S2 opens and P-RBC-FRZ batches collected 15.06.2026 and 01.11.2026 are entered | P-ALB and P-IG are not offered; P-RBC-FRZ shows "(no longer offered)"; the batch collected 15.06.2026 is saved and the other is refused |
| AC-5 | BR-4 | Batch-mode P-RBC at a site where STK-05 starts recording P-RBC units | P-RBC is switched to unit mode | Items awaiting discard get automatic discards flagged "Tracking ended", other batches close as "Replaced by unit records", and later STK-01 counts do not reconcile P-RBC |
| AC-6 | BR-5, G5 | Batches, discards and an open shortfall episode at a public site | A guest opens the venue page; a donor opens the dashboard and the bot; staff of another centre open S1 by link; the day's staff-bot summary is inspected | No expiry, discard or usable figure appears to the guest or donor; the other centre's staff are refused; the summary names products, groups and labels without any unit count, days figure or unit number |
| AC-7 | BR-6, E-4, E-5 | A P-RBC batch collected 01.10.2026 with label expiry 20.10.2026 and no time | It is saved | S1 shows "Usable until 20.10.2026 23:59 (Label)" and the estimate is not used |
| AC-8 | BR-7, BR-8, G6 | `shelf_life.red_cells_cpda1_days` = 35; a P-RBC batch, variant `cpda1`, collected 01.10.2026, no label | It is saved | The expiry instant is 00:00 on 05.11.2026 and S1 shows "Usable until 04.11.2026 23:59 (Estimated: `shelf_life.red_cells_cpda1_days`, version 1)" |
| AC-9 | BR-7, BR-10, E-9 | CPD 21, CPDA-1 35 and additive 42 days; a P-RBC batch with variant `unknown` collected 01.10.2026 | It is saved, then corrected to `additive_solution` within the window | First "Usable until 21.10.2026 23:59", then "Usable until 11.11.2026 23:59"; history shows both versions |
| AC-10 | BR-8, E-12 | `shelf_life.plasma_frozen_months` = 36 and `shelf_life.red_cells_frozen_years` = 10; P-FFP and P-RBC-FRZ batches collected 29.02.2028 | They are saved | P-FFP is usable until 27.02.2031 23:59 and P-RBC-FRZ until 27.02.2038 23:59 |
| AC-11 | BR-8, BR-11, E-11 | `shelf_life.granulocytes_hours` = 24; P-GRN batches collected 24.10.2026 14:30 and 24.10.2026 without a time, saved at 25.10.2026 01:00 | They are saved | The first is usable until 25.10.2026 14:29; the second needs the "already expired" and "no collection time" ticks and goes straight to "Expired, awaiting discard" |
| AC-12 | BR-7, BR-21, E-24 | `shelf_life.plasma_thawed_fridge_hours` = 120 and `shelf_life.plasma_thawed_room_hours` = 4; a P-FFP batch of 10 usable until 26.10.2026 23:59 | 2 units are thawed at 24.10.2026 10:00 refrigerated and 1 at room temperature; a refreeze action is looked for | The refrigerated batch is usable until 26.10.2026 23:59 (capped by its source), the room-temperature one until 24.10.2026 13:59, the frozen batch keeps 7, and no refreeze action exists |
| AC-13 | BR-9, E-13 | `shelf_life.red_cells_cpda1_days` version 1 = 35; two P-RBC batches, variant `cpda1`, collected 20.11.2026, one without a label and one labelled | On 01.12.2026 a version 2 = 30 takes effect; on 05.12.2026 a CFG-03 correction of version 1 to 28 is approved | Version 2 changes neither batch; the correction re-estimates the unlabelled batch to "Usable until 17.12.2026 23:59" with "Re-estimated on 05.12.2026 after a catalogue correction"; the labelled batch is unchanged |
| AC-14 | BR-11, E-6, E-7 | S2 | Rows are saved with: collection after the shelved time; a label before the collection; neither date; a label two years after a P-RBC collection; a label only | The first three are refused with their messages; the fourth needs the "Check the label" tick; the fifth is saved |
| AC-15 | BR-12 | A P-PLT batch with expiry instant 00:00 on 26.10.2026 and a 48-hour horizon | S1 opens at 24.10.2026 09:00, 25.10.2026 09:00 and 26.10.2026 00:00 | It shows "Expiring", then "Expires today", then "Expired, awaiting discard" |
| AC-16 | BR-13 | Default horizons | A full-rights user sets P-RBC at one site to 10 days, then to 30 days; a P-FFP batch is thawed at that site | 10 is saved for that site only and changes its labels; 30 is refused as outside the range; the thawed batch uses `expiry.warning_short_life_hours` |
| AC-17 | BR-14, E-2 | S2 for P-RBC with O(I) Rh+ 6, A(II) Rh+ 4 and the other groups empty | It is saved and the browser resubmits it; then a new entry with channel "From paper" and no reference is saved | Two batches are created; the resubmission is answered "Already saved at TIME" and creates nothing; the paper entry is refused until a reference is given |
| AC-18 | BR-15, E-18 | A site that records only `available` | S2 opens | It shows "This site counts available units only: add batches when units are released" |
| AC-19 | BR-16, E-15 | B(III) Rh+ red-cell batches of 4 (usable until 29.10.2026), 6 (01.11.2026) and 5 (08.11.2026) shelved before a count of 24.10.2026 08:00 with 12 held units | The count is saved | 3 units are taken from the first batch, which keeps 1, recorded "assumed issued or moved at the count of 24.10.2026 08:00", and the save result shows it |
| AC-20 | BR-16, BR-25, E-17 | An expired remainder of 2 awaiting discard and unexpired batches totalling 8 | A count of 8 held units is saved | The expired remainder is untouched and still awaits discard; no unit is assumed issued |
| AC-21 | BR-17, E-16 | Unexpired batches of 5 units | A count of 9 held units is saved, then a batch of 4 shelved before the count is added | 4 undated units appear with "Add batches"; after the batch they are dated and coverage is 100% |
| AC-22 | BR-18, E-19 | A batch of 5; a count at 08:00 with 3 held units, which took 2 as assumed issued | At 11:00 a discard of 2 units dated 07:30 is entered | The discard takes 2 units at 07:30, the 08:00 reconciliation is recomputed to 0 assumed issued and marked "Recomputed" |
| AC-23 | BR-18, E-20, E-21 | A batch with a later discard of 3 units; separately, a current STK-01 update | The batch is voided; the update is voided | The batch void is refused, naming the discard; the update void recomputes the reconciliations from its count time |
| AC-24 | BR-19 | Batches entered by X 23 and 25 hours ago, with a 24-hour window | Y corrects the first with a note and opens the second | The correction keeps both versions and X is told; the second offers no "Correct" but still offers "Record label" |
| AC-25 | BR-21, E-26 | A P-RBC batch at site A; site B tracks P-RBC with tracking on, site C does not; A does not track P-RBC-WSH; the user covers A, B and C | 2 units are moved to B, then to C; "Wash" is looked for at A | B gets a batch "Moved from A" with the same clock, label and variant; the move to C is refused; "Wash" is not offered at A |
| AC-26 | BR-21, E-25 | A P-RBC batch whose expiry instant passed at 00:00 | Washing is recorded at 08:00 | Refused with "The source units expired at 00:00" |
| AC-27 | BR-22, E-45, E-46 | A centre keeping discards in its own system; a snapshot file at 24.10.2026 07:00 | The snapshot is committed; later one dated 23.10.2026 18:00 is uploaded; S3 is looked for | Open batches shelved before 07:00 close as "Replaced by snapshot" and the file's rows become the open batches; expired batches close without a discard record or Task; the older snapshot is refused; S3 is not offered |
| AC-28 | BR-22, E-47 | An "Add" file with a row for an untracked product; then a file using "Эритроцитная масса", "третья положительная" and "2026-11-04" | Each is uploaded | The first is rejected whole with a row report; the second maps to P-RBC, B(III) Rh+ and 04.11.2026 and, once committed from the preview, has channel "Import" |
| AC-29 | BR-23, E-31 | Batch mode; an unexpired P-RBC batch and an expired P-PLT batch | The reason list is opened for each | P-RBC offers neither `expired` nor `quarantine_not_released`; P-PLT offers `expired`; `lookback_withdrawal` is never offered; `other` needs a note of 10 to 300 characters |
| AC-30 | BR-23, BR-36, E-30 | Unit mode at a site where DEF-02 records results; unit U1 of a donation in `donation_processing.lab_reactive` and U2 of one in `donation_processing.lab_cleared` | `laboratory_result` is chosen for both; later a `centre_moderator` and a full-rights user open the log | U1 is accepted and U2 refused; the moderator sees one discard under "Other reasons" without unit numbers; the full-rights user's opening of U1's record writes an audit entry |
| AC-31 | BR-24, E-1, E-8, E-50 | A batch with 3 open units; 2 undated units at the last count; a unit in STK-05 status issued | 4 units are discarded from the batch, then 2 undated units, then the issued unit | The first is refused with "3 units open at TIME"; the undated discard is saved without a batch; the issued unit is refused with its status |
| AC-32 | BR-25, BR-33, E-27 | Hours Monday to Friday 09:00 to 17:00; a batch expiring at 00:00 on Saturday 31.10.2026; reminder 24 hours; automatic discard 72 hours | Time passes without staff action | The Task opens Saturday 00:00; on Monday 02.11.2026 at 09:00 one staff-bot summary carrying the expired item and the reminder line reaches inventory staff, and the reminder reaches the `centre_admin`s, none with a unit count; on Tuesday 00:00 the system records the discard "Automatic"; the confirmation line goes Tuesday 09:00 with the summary |
| AC-33 | BR-26, E-28 | An automatic discard of 5 units from a batch; in unit mode, an automatic discard of unit U5 that STK-05 shows as issued before its expiry instant | A full-rights user confirms 2 destroyed and 3 not found; another voids U5's discard | The batch discard becomes 2 units, confirmed and still "Automatic", and 3 units are recorded "Not found: assumed issued or moved before expiry"; U5's discard is void and U5 keeps STK-05 status issued |
| AC-34 | BR-27, E-29 | A discard entered at 10:00 with a 24-hour window; an automatic discard nobody confirms | The first is voided at 11:00; the second's window ends | The first's units return to their batch and reconciliations recompute; the second becomes final and counts as unconfirmed |
| AC-35 | BR-27 | Unit mode; a unit discarded for `container_damage`, its expiry instant passed since | The discard is voided within the window | The unit returns as "Expired, awaiting discard" and joins the Task |
| AC-36 | BR-28, E-33, E-34 | Unit mode with STK-05 holding every unit of each donation; donation A with red cells issued and its plasma unit discarded `expired`; donation B whose only unit expired untested in `donation_processing.collected` | Both discards are saved at 10:00 and become final the next day | B's unit shows STK-05 status discarded from 10:00; A stays `donation_processing.released`; B moves `donation_processing: collected → discarded` at finality and not before; no donor message is sent and recognition is unchanged |
| AC-37 | BR-28, E-32 | Unit mode; a plasma unit named in DEF-04's decision-deadline Task | It is discarded with `quarantine_not_released` and the discard becomes final | DEF-04 receives the outcome and ends `donation_processing.plasma_held` |
| AC-38 | BR-29, E-17 | Batch mode; 2 B(III) Rh+ units discarded at 10:00 after an 08:00 count | S3 saves, then STK-01's update form opens | S3 offers "Update stock"; STK-01's figures are unchanged; the form shows "Discarded since the last count: 2" and the expired units not to count |
| AC-39 | BR-30, BR-32, E-72 | The A(II) Rh+ platelet example of BR-30 | S1 and a MOD-01 request for A(II) Rh+ platelets open | Units at risk 2, usable units 4, usable days of supply 2,6; the MOD-01 panel shows "2 units at risk of expiring unused" with the earliest expiry |
| AC-40 | BR-30, E-35, E-36 | Average daily issue not set for O(I) Rh− platelets with 2 available units expiring within the horizon; another product with a stale STK-01 figure | S1 opens | O(I) Rh−: 2 at risk and usable days "—" with `adi_not_set`; the other product's figures are labelled "Stale" and raise no Task |
| AC-41 | BR-31, E-37 | Threshold 1,0; A(II) Rh+ platelets with current days 2,0 and usable days 0,6; shortfall alerts on | The figures are computed; later a count raises usable days to 1,2; on another day current days are 0,8 | One Task goes to the site's `centre_inventory` and the centre's `centre_coordinator`s with links to STK-02, OUT-04 and OUT-03; it closes at 1,2; no Task is raised at current days 0,8 |
| AC-42 | BR-32 | Usable figures below the threshold for a group whose STK-02 level is `need_level.needed` | STK-02 recomputes | The published level still derives from STK-01's available units, and STK-04 hands the usable figures with their freshness to STK-02 |
| AC-43 | BR-2, BR-33, E-42, E-49 | A `site.temporarily_closed` site with an expiring batch; at another site a `centre_inventory` without a linked staff-bot chat | Expiries pass at both | The closed site gets the Task and, on the timer, an automatic discard, but no staff-bot message; the unlinked user gets the portal notice and the Task |
| AC-44 | BR-33 | A site with no expired, expiring, at-risk, confirmation or shortfall line | Its opening time passes | No summary is sent |
| AC-45 | BR-34, E-38, E-80 | Threshold 10; site hours 09:00-17:00; manual discards of 12 units for `visual_quality` at 15:00, of 40 units for `storage_excursion` at 02:00 and of 1 unit for `storage_excursion` at 03:00 | They are saved | The first two send "Large discard recorded" to the `centre_admin`s at once; the third sends "Storage discard recorded" at 09:00; no staff-bot text shows a unit count or unit number |
| AC-46 | BR-35, BR-36 | A month of discards at two sites, one keeping discards in its own system | RPT-01 opens for a `centre_admin` and for a `centre_moderator`; the CSV export runs | The `centre_admin` sees discards per 100 units issued and per 100 shelved by product, group and reason; the `centre_moderator` sees "Expired" and "Other reasons" only; the second site shows "Not recorded in Bedonor"; the export has roles, not names |
| AC-47 | BR-35 | Records older than `stock.history_retention_months` | The monthly reduction runs | Batch-mode records become monthly figures per site, product, group and reason; unit-mode discards stay with their unit and donation records |
| AC-48 | BR-36 | Unit mode; a `centre_coordinator`, a `centre_lab` user and a `platform_admin` | Each opens S1 and S4 | The coordinator and the `platform_admin` see counts and two reason classes without unit numbers; the lab user sees unit numbers and reasons |
| AC-49 | BR-37, E-1, E-48 | Two users confirming the same automatic discard; two users each discarding 1 unit of a batch with 3 open units at once; a user whose scope loses the site with S3 open; a `platform_admin` on S1 | Each acts | The first confirmation wins and the second sees "Someone changed this at TIME; review it"; both single-unit discards succeed; the out-of-scope save is refused at commit; the `platform_admin` has no write action |
| AC-50 | BR-24, E-40 | Unit numbers typed with Cyrillic "А" and "Е" | They are entered in S3 | They match the Latin unit numbers |
| AC-51 | BR-2, E-43 | A batch-mode site whose closure ONB-03 schedules for 01.12.2026, with an expired remainder of 2 awaiting discard; a zero count closes the unexpired batches as assumed issued or moved | The closure is scheduled, then `site: → closed` runs | From the scheduling S1 shows "Closing on 01.12.2026: record the discard of 2 expired units"; at closure the remainder gets an automatic discard flagged "Site closed", final at once and counted as unconfirmed, with no confirmation message; S1 becomes read-only |
| AC-52 | Section 8 (degraded), DP-1, DP-6 | The connection drops while S3 saves; the discard is later entered "From paper" with its original time | Each is attempted | The first shows "Not saved" with the typed values kept; the second is flagged "entered from paper" with its reference and original time, and later reconciliations recompute |
| AC-53 | BR-20, BR-26, E-51 | A P-RBC batch of 6, variant `unknown`, collected 01.10.2026 without a label, usable until 21.10.2026 23:59; an automatic discard of the 6 recorded 25.10.2026 00:00; the bags read 11.11.2026 | On 25.10.2026 at 09:00 a full-rights user confirms 0 destroyed, 0 not found and 6 still held with label 11.11.2026 | The discard, left with no unit, is voided; the batch is open with "Usable until 11.11.2026 23:59 (Label, recorded later)"; reconciliations since 22.10.2026 are recomputed; when the label expiry passes, the Task and timer of BR-25 apply again |
| AC-54 | BR-20, E-52, E-83 | An open P-PLT batch of 4 estimated usable until 27.10.2026 23:59 | On 26.10.2026 at 10:00 a label of 25.10.2026 is recorded for 2 units; that label is then recorded again as 28.10.2026 | The 2 units split into a batch "Usable until 25.10.2026 23:59 (Label, recorded later)" shown "Expired, awaiting discard" and added to the Task, and the source keeps 2 units with its estimate; the second recording needs a note, shows "Usable until 28.10.2026 23:59" and takes the 2 units off the Task |
| AC-55 | BR-11, E-53, E-54 | User X added a P-RBC A(II) Rh+ batch collected 23.10.2026 with label 27.11.2026 two hours ago | User Y enters the same batch, and a P-RBC batch whose label equals its collection date | Both rows need their ticks ("A batch with these dates was added at TIME by `centre_inventory`"; "Check the label: it shows the collection date"); with the ticks they are saved and the ticks are stored |
| AC-56 | BR-7, E-55 | S2 for P-WB without a label | The user saves | S2 shows "Estimate assumes CPDA-1: record the label expiry for other bags", and the batch is estimated with `shelf_life.whole_blood_cpda1_days` |
| AC-57 | BR-9, BR-27, E-56 | A P-PLT batch whose estimated expiry instant was 00:00, discarded `expired` at 10:00 | At 12:00 a CFG-03 correction of the version it used moves that expiry instant to 00:00 the next day | The discard stands, marked "expiry re-estimated after this discard", and can still be voided within its window; open remainders of other batches using that version are re-estimated |
| AC-58 | BR-21, E-58 | A user scoped to site A only; site B tracks P-RBC in batch mode; site C tracks P-RBC in unit mode | The user moves 2 units from A to B; a `centre_admin` covering every site moves 2 units from A to C | Both moves are refused, the first because the user does not cover B, the second because C records P-RBC as units |
| AC-59 | BR-4, E-59 | P-PLT in unit mode at a site | STK-05 stops recording P-PLT units there | P-PLT returns to batch mode with no batches; unit-mode records stay readable in S1 history and S4 |
| AC-60 | BR-1, E-60 | STK-04 tracks P-GRN with one expired remainder | STK-01 removes P-GRN from the site's tracked products | The remainder gets an automatic discard flagged "Tracking ended", confirmable in S4; P-GRN tracking in STK-04 is off |
| AC-61 | BR-15, BR-17, E-61 | A site that recorded only `available` starts recording `untested_or_quarantine` in STK-01 | The next count holds 5 B(III) Rh+ red-cell units in that bucket and no batch covers them | 5 undated units appear with "Add batches" and coverage falls until batches are added |
| AC-62 | BR-22, E-62, E-63, E-64 | A batch-mode site tracking P-RBC and P-FFP; a Replace snapshot in Windows-1251 with semicolons holding only P-RBC rows, one of them already expired | The file is previewed and committed; another preview is left uncommitted | The preview lists P-FFP as "Not in the file: keep" and asks for the "already expired" tick; at commit the P-RBC batches are replaced, the P-FFP batches are kept and the expired row goes straight to "Expired, awaiting discard"; the other preview and its file are discarded after `stock.import_preview_valid_hours` |
| AC-63 | BR-24, E-65 | 3 undated units at the 08:00 count, 2 of them discarded as undated at 09:00 | 2 more undated units are discarded at 10:00 | Refused: "1 undated unit left since the count of 08:00" |
| AC-64 | BR-25, BR-27, E-66 | An automatic discard of 4 units voided within its window because the units, still expired, are on the shelf | Time passes | No second automatic discard is recorded for them; they stay "Expired, awaiting discard" on the Task until a person records their discard |
| AC-65 | BR-23, BR-28, E-67 | Unit mode at a site where DEF-02 does not record results; STK-05 holds every unit of a donation in `donation_processing.collected`, of which unit U3 is the last held | U3 is discarded with `laboratory_result` and the discard becomes final | The reason is accepted and SHD-05 receives `donation_processing: collected → discarded` |
| AC-66 | BR-28, E-68 | Unit mode for P-RBC only; donation D whose red-cell unit is discarded and whose plasma is in a P-FFP batch | The discard becomes final | STK-05 does not report D's unit set as complete, and no processing transition is requested |
| AC-67 | BR-23, BR-28, E-69 | A batch-mode site; DEF-04's decision-deadline Task for a donation's plasma | A full-rights user discards 1 unit of the P-FFP batch with `quarantine_not_released` | The discard is saved without a donation link and no processing transition is requested |
| AC-68 | BR-16, E-70 | Batch mode; DEF-07 withdraws 2 units from a B(III) Rh+ red-cell batch of 5 | The next count shows 3 held | 2 units are taken as assumed issued or moved and no discard is recorded |
| AC-69 | BR-31, E-71 | Threshold 1,0; current days 2,0 all day; usable days 0,8 at 09:00, 1,1 at 11:00 and 0,9 at 14:00 for A(II) Rh+ platelets | The figures are evaluated | One Task opens at 09:00 with one staff-bot message, closes at 11:00 and re-opens at 14:00 without a new staff-bot message |
| AC-70 | BR-2, BR-31 | The figures of AC-41 at a site in `site.temporarily_closed` | The figures are evaluated | No shortfall episode starts |
| AC-71 | BR-17, E-73 | A current count with 0 held P-GRN units | S1 opens | Dating coverage shows "—" for P-GRN |
| AC-72 | BR-2, E-74 | A `site.draft` with an expired batch remainder | The site goes live at 10:00 | Before 10:00 no Task or message exists; at 10:00 the Task opens and the automatic-discard timer counts from 10:00 |
| AC-73 | BR-2, E-44 | A suspended centre with a batch that expires during the suspension; reinstatement three days later at 12:00 | Time passes | No Task, message or automatic discard during the suspension; at 12:00 on reinstatement the Task opens and the timer counts from 12:00 |
| AC-74 | BR-33, E-75 | A site with hours 00:00-23:59 and `quiet_hours.end_time` 08:00 | A day passes with an expired item | The summary goes at 08:00, not at 00:00 |
| AC-75 | BR-35, E-76, E-77 | A discard note "Called 901234567 about the bag" and an act reference beginning "=SUM" | They are saved and exported | The note needs the tick "This names no donor or patient"; the export prefixes the act reference with an apostrophe |
| AC-76 | BR-37, E-78 | A `centre_inventory` with assignments at two centres, working in centre X | A Task link about centre Y is opened | The portal asks to switch to Y first; while X is the context, lists and summaries show only X |
| AC-77 | Section 6 parameters, E-82 | `expiry.auto_discard_after_hours` = 48 | A `platform_admin` proposes `expiry.discard_reminder_hours` = 60; another proposes 24 and tries to approve it alone | The first is refused; the second needs a different checker (CFG-03 BR-4) and applies from its approval |
| AC-78 | BR-16, E-81 | P-FFP: a thawed batch of 2 usable until 13:59 today and a frozen batch of 10; a count of 10 held at 11:00 | The count is saved | The 2 thawed units are taken as assumed issued or moved first |
| AC-79 | Section 8, E-79 | Discards noted on the S6 list on 24.10.2026, not yet entered | The physician in charge signs the 24.10.2026 close-out | The close-out is not blocked; the discards are entered later "From paper" with their times |
| AC-80 | BR-7, BR-11, E-3, E-10 | `stock.future_tolerance_minutes` = 5; a P-PLT pool of donations collected 20.10.2026 and 21.10.2026 | It is entered with clock start 20.10.2026; on a device set to another time zone a discard time 20 minutes ahead of the server clock is typed | The pool is dated from 20.10.2026; the discard is refused, the server's Asia/Tashkent time deciding |
| AC-81 | BR-16, E-22 | A current count at 08:00 today | Yesterday's 16:00 paper count is entered in STK-01 | It is an earlier record and no reconciliation runs for it |
| AC-82 | BR-19, BR-21, E-23 | A thawed P-FFP batch recorded "Refrigerated" at 10:00 with a 24-hour window | At 11:00 its storage is corrected to "Room temperature"; the next day another correction is tried | The correction gives "Usable until 13:59" with both versions in history; the next day only a discard, for example `storage_excursion`, is possible |
| AC-83 | BR-34, BR-35, BR-37, E-39 | A full-rights user records a manual discard of 12 units with reason `other` and a note | A `centre_admin` opens S4 and the audit | The discard shows the author's name, role, channel and time; PRV-03 holds the entry; "Large discard recorded" reached the `centre_admin`s at once |

## 14. Open questions

Rows this PRD depends on [00 §5.5 RF-5]:

| Row | Behaviour that depends on it | Default assumed | Owner | How the PRD stays changeable |
|---|---|---|---|---|
| `OD-04` | No STK-04 at private plasma centres (BR-1) | Profile only; no request moderation, public need indicator, appeals or donor recruitment unless licensed for it | Ministry / RBTC | CTR-05 capability with per-facility override |
| `OD-09` | Legal basis of unit-mode discard records (section 10) | Tiered consent: ordinary data before the first visit, written or e-signed health-data consent at the desk or via OneID | Legal / State Personalization Center | PRV-01 |
| `OD-10` | `quarantine_not_released` discards and the plasma decision deadline (BR-23, BR-28) | Rule-profile parameters seeded with the 120/150/170-day schedule until confirmed | RBTC | `quarantine.plasma.*` read through DEF-04 |
| `OD-13` | Batches, units, imports or discards kept elsewhere (BR-4, BR-22) | Record system for stations without a BECS and for hospital blood departments; engagement layer elsewhere | RBTC with each centre | Site settings in S5 |
| `OD-14` | Operators in section 10 | Platform operates accounts, requests, pledges, recognition; centres operate medical records, deferrals, results; Telegram, SMS gateways, maps and OneID/MyID are processors | Legal | Section 10; PRA-03 terms |
| [02 §17 OI-17] | Staleness that labels usable figures "Stale" and stops shortfall Tasks (BR-30, BR-31) | The values of [02 §16.12] | STK-02 with OUT-03, CNT-03, CNT-05, NTF-05 | Read through STK-01's stale flag |
| CNF-52 | Shelf lives, variants and the expiry conventions (BR-6 to BR-10) | As in [01 §11] | RBTC | `shelf_life.*` in CFG-03 with RBTC sign-off; conventions in question 3; labels recorded later (BR-20) |
| [03 U11] | Number and date formats (section 11) | Space between thousands, decimal comma (point in en) | LOC-01, checked against CLDR | LOC-01 formats |

Feature questions:

| # | Question | Recommended default | Owner |
|---|---|---|---|
| 1 | Register the seven `expiry.*` parameters of section 6 in [02 §16.12]? | Yes, with the units, defaults and ranges of section 6 | Lead product manager (owner of `02-lifecycles`) |
| 2 | Add "Expiry batch", "Expiry instant", "Units at risk of expiring unused" and "Usable days of supply" to [00 §2.8]? | Yes, with the meanings of BR-6, BR-14 and BR-30 | Lead product manager (owner of `00-glossary-and-roles`) |
| 3 | Are the expiry conventions right: a date-only label usable to the end of its date, estimated day clocks expiring at 00:00 on collection date plus the shelf life, month and year clocks moving earlier at month ends (BR-6, BR-8)? | Yes; they are the conservative readings of [01 §1.4], and labels recorded later (BR-20) correct any unit dated too early | RBTC (CNF-52) |
| 4 | Should irradiation shorten red-cell shelf life through a new [01 §11] parameter? | Not at V1: staff record the label expiry of irradiated units, and STK-05 records irradiation | RBTC |
| 5 | Add a thawed-cryoprecipitate shelf life to [01 §11]? | Until it exists, thaw is not offered for P-CRYO (BR-7) | RBTC |
| 6 | Should STK-02 derive need levels for perishable products (P-PLT, P-GRN) from usable rather than available units, and show the usable figures beside levels on its staff surfaces? | No for derivation at V1: levels stay on available units [02 §14.1.2 invariant 1]; yes for showing usable figures to staff; revisit derivation with V1 data | STK-02 owner with the RBTC |
| 7 | Add a code `units_expiring` to CFG-07's `need_level_override` family for manual levels set after a shortfall-ahead Task? | Yes; until then staff use `other` with a note | CFG-07 owner |
| 8 | Should the staff bot (ONB-06) later offer an in-chat "Discarded as listed" action for expired items? | No at V1: staff-bot texts carry no counts (BR-33), so the button opens S3 prefilled in the phone browser, which works on mobile data; revisit if stations lack phone browsers | ONB-06 owner |
| 9 | Do centres accept system-recorded discards after `expiry.auto_discard_after_hours`, or must every discard be entered by staff? | Accept them, flagged "Automatic" and confirmed by staff (BR-25, BR-26) | RBTC with the centres |
| 10 | Which `shelf_life.*` version applies to washing and thaw clocks, given that CFG-03 BR-10 names the collection date for expiry estimates? | The version in force on the washing or thaw date; the collection date for every other clock (BR-9) | CFG-03 owner |
| 11 | Does a Ministry of Health order or Regulation 2556 prescribe the write-off act (form, commission, register), and should a large discard need a second approver [00 §4.7 SG-3]? | Unverified; an optional act reference, no second approver, and the large-discard notice of BR-34 | Ministry of Health with the RBTC |
| 12 | Should [01 §11] add whole-blood shelf lives for anticoagulants other than CPDA-1, as a P-WB variant? | Until then the estimate uses `shelf_life.whole_blood_cpda1_days` and S2 asks for the label of any other bag (BR-7) | RBTC (CNF-52) |
| 13 | Confirm that pending STK-04 paper back-entry never blocks the RPT-05 close-out, as STK-01 BR-18 rules for stock, an exception to [00 §5.3 DP-6]? | Yes: batches and discards are store records, not close-out records | RPT-05 author with the owner of `00-glossary-and-roles` |
| 14 | Adopt these proposals to STK-05: the unit status set to discarded at STK-04's commit and restored on void; a "complete unit set" indication per donation; the label expiry captured with the unit; refusal to issue a unit past its expiry instant; unit-derived updates counting expired and discarded units in no bucket; washing changing the unit's product to P-RBC-WSH? | Yes, all; until the unit-set indication exists, unit mode requests no processing transition (BR-28) | STK-05 author |
| 15 | At a batch-mode site, does DEF-04 record its own plasma decision (discard, fractionation or pathogen reduction) without a link to STK-04's batch discard? | Yes; STK-04's batch discard only removes the units (BR-28) | DEF-04 author |
| 16 | Should the outstanding-items Task of ONB-03 BR-13 (d) list expired units awaiting discard before a permanent closure? | Yes, listed but not blocking; STK-04 records any left as closure discards (BR-2) | ONB-03 author |
| 17 | Answer STK-01 question 10 with per-batch variants (BR-10) and unsplit STK-01 lines? | Yes | STK-01 author with the RBTC |
| 18 | Place STK-04's marker on the STK-01 board, its panel on the STK-01 update form and its line in the stock context panel (STK-01 BR-30) that MOD-01 and OUT-03 show? | Yes, as section 5.5 describes, for viewers with M34 rights only | STK-01 author with the MOD-01 and OUT-03 authors |
