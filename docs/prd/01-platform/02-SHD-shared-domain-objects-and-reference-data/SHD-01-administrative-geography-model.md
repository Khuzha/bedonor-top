# SHD-01 — Administrative geography model

| Field | Value |
|---|---|
| Feature ID | SHD-01 |
| Portal | Platform (cross-cutting) |
| Area | Shared Domain Objects and Reference Data |
| Priority | MVP |
| Status | Draft |
| Depends on | None |
| Related | Built on it: SHD-02, SHD-07, HOS-01, NTF-05, PUB-01, DPR-01, RSP-06, GAM-05, CTR-01, GMA-03. Also: ACC-01, ACC-07, BOT-01, BOT-04, APT-01, PUB-03, RSP-01, ONB-02, ONB-03, DNR-01, DNR-02, USR-03, USR-06, CFG-02, CFG-03, CFG-06, CFG-07, CNT-02, LOC-01, LOC-02, LOC-04, PRV-01, PRV-03, SAF-02, TRS-01, RPT-04, RPT-05, ANA-01 |

## 1. Summary

SHD-01 keeps Uzbekistan's administrative geography as one reference catalogue [00 §2.15 Reference data]: 14 regions, about 175 tumans and 31 cities (shahar) at district level, and about 9,000-10,000 mahallas [03 §3], each with a permanent code, official names in Uzbek Latin, Uzbek Cyrillic, Russian and English, aliases, validity dates and, above mahalla level, a centroid. Every stored place is a unit code, never free text, so a district typed in either script, without apostrophes or in Russian is found, and a decree renaming, splitting or merging districts reaches every feature at 00:00 of its date without rewriting history [03 §7]. It serves people choosing places [00 P1, P4], desk staff [00 P6], directors of sites in changing districts [00 P8] and its maintainers [00 P9]. DonorSearch keeps a comparable directory (405 regions, 53,068 cities); the American Red Cross uses ZIP codes and NHS Give Blood the current location (research: donorsearch, american-red-cross, nhs-give-blood); neither handles two scripts or decreed boundary changes.

## 2. Goals and non-goals

- **Goals:** G1, every stored place is a unit code (BR-10). G2, every region and district complete at launch (BR-28). G3, every approved change applied at 00:00 of its date with no manual repair or rewritten history (BR-13, BR-18). G4, in 95% of searches ending in a selection the chosen unit was among the first five results, in every script (BR-8). G5, 90% of mahalla suggestion items resolved within `geo.mahalla_suggestion_review_working_days` (BR-21). G6, 80% of `needs_update` flags cleared within 30 days of their split (BR-15).
- **Non-goals:** maps, geocoding and distance (SHD-02); hospitals and serving-centre routing (HOS-01); centres, sites and their seats (CTR-01, ONB-02, ONB-03); people's place fields, prompts and notices (DPR-01, RSP-06, ACC-01); region detection (PUB-01); rollout flags (CFG-06); team and leaderboard scopes (GRW-02, GAM-05, GMA-03); segments (NTF-05); area pages (PUB-03); streets, house numbers, postal codes and boundary polygons [03 §7]; foreign countries (ELG-03, CFG-02); bulk imports with reconciliation (OPS-04, V1).

## 3. Users and roles

| Role | In SHD-01 | Permission |
|---|---|---|
| `guest`, `donor`, `requester`; `org_lead`, `hospital_dept_user` (V1) | Choose places in their features (a guest's choice stays on the device); a `donor` suggests a missing mahalla and accepts the outcome | [00 §4.6 M01, M07]; owners' rows |
| `centre_registrar`; `centre_admin`; `centre_coordinator` | Donors' places at the desk, never suggesting; site districts and their Tasks; segments on units and their notices (NTF-05, OUT-01) | M07; M38; owners' rows |
| `platform_admin` [00 P9] | Maker or checker, never both on one change; reviews suggestions; sets centre and hospital seats | M50 full (proposed for SHD-01, Q3) |
| `centre_admin`, `centre_physician`, `super_admin`, `compliance_officer` | Read units, history and changes; `super_admin` is tasked when no checker exists | M50 read |
| `platform_moderator`; `support_agent` | Decides SAF-02 reports on abusive suggestions (E20); passes "Can't find your district?" contacts to `platform_admin` | TRS-01; USR-06 |
| `regional_coordinator` (V1) | Region-scoped access that never widens through a change (BR-31) | USR-03 |
| `system` | Applies changes, moves or flags references, raises Tasks, rejects changes whose date cannot be met | — |

Picker reads need no matrix row (ACC-07 BR-2, proposal P-15); M50 [00 §4.6] covers the editor, history and suggestion queue.

## 4. User stories

1. As a first-time donor [00 P1], I want my district found however I type it so that registering takes seconds.
2. As a mother mobilising her neighbours [00 P4], I want to choose my mahalla or report it missing so that our mahalla counts.
3. As a desk registrar [00 P6], I want to record a phoneless donor's district, on paper when offline, so that the donor stays reachable.
4. As a platform administrator [00 P9], I want a colleague to approve my split after we both see its impact so that one mistake cannot misplace thousands of donors.
5. As a station director [00 P8] or regular donor [00 P2] in a split district, I want uninterrupted service until the new district is chosen so that no listing or local request is lost.
6. As a donor whose suggestion was declined, or a maker whose change was rejected, I want a coded reason so that I can act on it.

## 5. How it works

### 5.1 Entry points

- Pickers in DPR-01, RSP-06, ACC-01, BOT-01, BOT-04, DNR-01, ONB-02, ONB-03, CTR-01, HOS-01, PUB-01, PUB-03, APT-01, NTF-05, OUT-01, GMA-03, CNT-02 and CFG-06; from V1 ACC-09 and SCH-05.
- Admin Portal "Configuration › Reference data › Geography", beside CFG-03; Blood Center Portal "Rules and reference data › Geography", read-only.
- Tasks and notices (section 9), including the "Use MAHALLA" offer (BR-21).

### 5.2 Main flow

**A. Choose a place**

1. The owning feature opens the picker at its levels, in the reader's language and script (LOC-01).
2. The person types (BR-8) or browses the regions (BR-7), then the region's current districts (BR-6); a lower unit fills its ancestors.
3. Where offered, mahallas follow with "Skip" and "My mahalla is not listed" (BR-20, BR-22).
4. The save re-checks currency at commit (BR-5) and stores unit codes (BR-10).

**B. Change the catalogue**

1. A `platform_admin` (maker) enters operations, dates and basis (BR-11, BR-12) and sees the impact preview (BR-17).
2. Submitting gives `config_change: draft → pending_approval`; another `platform_admin` approves with step-up or rejects with a code (BR-12).
3. A non-structural change dated today activates on approval; others are scheduled, owners are notified, and they activate at 00:00 of their date (BR-13).
4. At activation units change, then references move or are flagged (BR-15, BR-16, BR-31); dated records keep their units (BR-18).

**C. Suggest a mahalla.** Close matches come first, then an optional name (BR-20); the field stays empty (DPR-01 E-4) until the author taps the "Use MAHALLA" offer that follows an added or matched outcome (BR-21).

### 5.3 Alternative flows

- **A1 Seed and lists.** A reviewed file loads as one change (source `seed` or `list_load`) after a clean validation report (names, duplicates, codes, parents, centroids, slugs), made and approved by two platform administrators; one bad row blocks it all (BR-28).
- **A2 Bot.** BOT-01 shows regions, then districts, as two-column buttons paged by 20 with "Back", or answers typed text with up to 20 matching buttons; mahallas, suggestions and "Use my location" open in the mini app (BOT-04).
- **A3 Desk.** Staff choose for the person present, never suggest, may leave the mahalla empty and can settle a `needs_update` prompt at check-in (DNR-01).
- **A4 Guest.** Region or area only (PUB-01, APT-01), kept on the device.
- **A5 "Use my location".** SHD-02 proposes up to three districts by nearest centroid, with paths; the person confirms one (BR-23). Hidden when maps or location are unavailable.
- **A6 to A8.** Reversal (BR-19), alphabet switch (BR-30), no available checker (BR-12).

### 5.4 States and transitions

Units have no machine [02 §2.1]: validity derives from dates (BR-5), and "From DATE" or "Retired on DATE" are labels [00 §5.5 RF-3]. Changes use `config_change` as CFG-03 proposes it (its open question 1), adding no state or transition, with two rules stricter than CFG-03 BR-5: one change may hold several operations applied together, and scheduled changes also lock their units (BR-13). Suggestion items are Tasks [02 §1.5].

| State (proposed) | Meaning in SHD-01 | Allowed transitions | Who or what triggers | Side effects |
|---|---|---|---|---|
| `config_change.draft` | Being prepared; locks its units | → `pending_approval`; discarded by the maker, by another `platform_admin` after inactivity (BR-13) or after `reference_data.draft_expiry_days` | Maker, `platform_admin`, `system` | Notify maker on discard [personal, T] |
| `config_change.pending_approval` | Awaiting a checker | → `active` (non-structural, dated today or earlier); → `scheduled`; → `rejected` (checker; `system` with `wrong_effective_date`); → `withdrawn` (maker; `system` on role loss) | Checker, maker, `system` | Task to other platform admins; reminder after `reference_data.approval_reminder_working_days` [personal, T] |
| `config_change.scheduled` | Waiting for 00:00 of its date | → `active`; → `cancelled` | `system`; two `platform_admin` accounts with step-up | Notify owners and grantors [personal, T]; "From DATE", "Retires on DATE" |
| `config_change.active` | Applied; stays active as history | → `superseded` only by reversal (BR-19) | `system` | BR-15 to BR-18, BR-31; maintainer Tasks [personal, T] |
| `config_change.superseded` | Reversed; flag `corrected` | None | `system` | None |
| `config_change.rejected`, `.withdrawn`, `.cancelled` | Ended without effect, with a `config_change_decision` code | None | As above | Notify maker [personal, T]; "Copy to new draft" |

### 5.5 Screens and key UI elements

- **Picker:** "Type at least 2 letters"; results with kind words and paths; "D′ (formerly D)", "Keles is in Toshkent tumani"; a note telling Toshkent shahri, Toshkent viloyati and Toshkent tumani apart; "Did you mean …?"; unselectable "Retired on DD.MM.YYYY, now: …" with selectable successors; the mahalla step and its limit message ("You have sent several suggestions recently; please wait for the answers"); "Use my location"; "Can't find your district?" to support (USR-06); the last list kept while loading; "Could not load the list. Try again".
- **Geography workspace:** tree with filters (level, kind, current or retired, list status); unit page with names, aliases, codes, centroid map (SHD-02), history and reference counts; changes by state; suggestion queue by due date with typed variants and counters, never authors ("Add", "Match", "Decline", "Report the author"; "Nothing waiting").
- **Change editor and review:** before and after values; for a retirement, every current mahalla or district with a target successor or "Retire", bulk-selectable; basis and files; preview marking collisions and access scopes; "Approve" (step-up) and "Reject" (code), hidden from the maker; "Another change to this unit is open (NAME, since DATE)", "Every mahalla needs a target", "You cannot approve your own change", "No second approver available".

Channel matrix of donor and requester steps at MVP:

| Step | Web | Telegram bot | Telegram mini app | SMS | Desk |
|---|---|---|---|---|---|
| Choose region and district (browse or type) | Complete | Complete (buttons, BOT-01) | Complete | None | Assisted (DNR-01) |
| Choose or suggest a mahalla; "Use my location"; the "Use MAHALLA" offer | Complete | Handoff → mini app; Notify for the offer | Complete | None | Assisted choosing; staff never suggest |
| Recovery: unit retired meanwhile, or `needs_update` | Complete ("This district has changed, please choose again") | Complete ("This is no longer possible", fresh buttons) | Complete | Notify (owner's message, DPR-01) | Assisted at check-in |

## 6. Business rules

**Structure and codes**

- **BR-1 Levels.** Region, district, mahalla [00 §2.15], each lower unit with one parent, changed only by a correction of a data error (for all dates); a dated move is a transfer (BR-11).
- **BR-2 Kinds.** Regions: `republic` (Qoraqalpog'iston Respublikasi), `viloyat`, `city` (Toshkent shahri, whose districts are `tuman`). Districts: `tuman`, `shahar`. Mahallas: citizens' assemblies of kind `mahalla`, `qishloq`, `ovul` or `shaharcha` (unverified, Q1). The kind word is the official word in the full name. A "city" scope or page (GAM-05, PUB-03) is a `shahar` or the `city` region; towns and quarters that are not units are `locality` aliases.
- **BR-3 Codes.** Records store the unit code, never changed or reused: ISO 3166-2 for regions [03 §3]; SOATO for districts at seed or creation [03 U4], or a platform code (`UZ-SA-D031`) if unknown or used before; a platform code for mahallas (`UZ-SA-M00412`). Official codes are also dated attributes, and exports (RPT-04) use the one valid on the record's date (proposed refinement of [00 §2.15 District], Q3).

**Names, validity and search**

- **BR-4 Names.** Regions and districts become current only with full and short names in uz-Latn, uz-Cyrl, ru and en. Mahallas need uz-Latn and uz-Cyrl, ru showing uz-Cyrl and en uz-Latn (unlike `loc.fallback_chain.ru`, because Russian readers read Cyrillic). A missing Karakalpak name (LOC-04, V1) shows the Uzbek one of its script. Names are reviewed: LOC-02 only prefills uz-Cyrl, and Russian is typed, never derived [03 §8].
- **BR-5 Validity.** A unit is current on date D when its start is empty or not after D and its end is empty or after D; dates turn at 00:00 Asia/Tashkent by the platform's clock, never the device's [02 R-5]. New records use units current at commit; back-entered or corrected ones those valid on their own date [00 §5.3 DP-6].
- **BR-6 Display.** Current siblings never share a full name in any locale; units sharing a short name (Samarqand shahri, Samarqand tumani) always show the kind word; outside its parent's context a unit shows its path ("Chilonzor tumani, Toshkent shahri").
- **BR-7 Order.** Regions in [03 §3] order in every locale; districts and mahallas by full name in the locale's alphabet, uz-Latn with oʻ, gʻ, sh, ch and ng after z (unverified, owner LOC-01).
- **BR-8 Search.** Queries of 2-100 characters match names and aliases in every locale, folding case, apostrophe forms or their absence [03 §8], ё and е, Russian-keyboard Cyrillic (г, к, х, у for ғ, қ, ҳ, ў) and, once published, LOC-01's revised letters. Kind words and abbreviations (a seeded list: tum., sh., MFY, р-н and others) only raise units of that kind; other tokens must each match the unit or an ancestor ("Chilonzor Toshkent"). Ranking: exact, prefix, word prefix, substring, then higher level, the reader's region and BR-7; at most 20 results. With none, a query of five or more characters offers units one edit away, adjacent swaps included ("Did you mean …?"). Retired units show only as unselectable "Retired on DD.MM.YYYY, now: …" with selectable successors. Unmatched queries are kept without identifiers for `geo.unmatched_query_retention_days` (as APT-01 BR-27), except any holding seven or more digits, an "@" or a web address.
- **BR-9 Aliases.** `former_name` (from renames), `romanisation` (Khorezm, Ташкент), `spelling_variant` (revised and 1995 spellings [03 U9]) and `locality` (towns, Tashkent kvartal and massiv names [03 U8]) find units but never display as names: "D′ (formerly D)", "Keles is in Toshkent tumani".
- **BR-10 Storage.** Features store unit codes, never free text: the deepest unit chosen plus, if kept (DPR-01 BR-14), ancestors equal to SHD-01's parent chain; a region-only field (ACC-01) stores the region. No feature requires a person's mahalla [00 §2.15 Mahalla].

**Change**

- **BR-11 Operations.** `correct` (a data error, all dates, parent and kind included); `rename` (dated, possibly changing the kind, as for a town raised to `shahar`; old names become `former_name` aliases); `add_alias`, `remove_alias`; `create`, optionally carved out of continuing units with the mahallas the maker assigns; `retire` into successors (one: merge; several: split); `transfer` (retire and recreate under another parent with the current descendants, each new unit its old one's single successor); `reverse` (BR-19). Retiring a district places or retires each current mahalla in the same change, and a region likewise its districts. Nothing is deleted; codes and slugs are never reused.
- **BR-12 Maker and checker.** Every change, list load and `geo.*` setting needs a maker and a different `platform_admin` checker who did not edit that version and approves with step-up (CFG-03 BR-4, ACC-07 BR-21; [00 §4.7 SG-3, SG-4]). Without one, "No second approver available" shows and `super_admin` is tasked; the checker is never waived. A maker losing the role has open changes withdrawn by `system`. Structural operations, parent corrections and reversals cite the act (name, number, date) or source with 20-500 characters and up to five PDF, JPEG or PNG files of 10 MB, as in CFG-03; others give a 20-500-character reason. Ending a change carries a CFG-07 `config_change_decision` code.
- **BR-13 Timing and locks.** Corrections, renames, aliases and plain creations apply on approval or at 00:00 of a later date, and on approval if that date passed while pending. A change with a retirement, split, merge, transfer or carve-out (structural) applies at 00:00 at least `geo.change_min_lead_days` after approval; once that is impossible, `system` rejects it with `wrong_effective_date` and the maker may copy it. Nothing is retroactive: the act date is recorded and earlier records keep their units. A unit is in at most one open change (draft, pending or scheduled): others touching it are refused, naming that change, and any `platform_admin` may discard a draft untouched for `reference_data.approval_reminder_working_days` working days, notifying its maker.
- **BR-14 Successors.** A retired region or district names at least one successor at its level, current on the effective date (possibly created by the same change); a mahalla may retire without one.
- **BR-15 Current-place fields** (where a person, centre, site, hospital or, from V1, organisation is now: DPR-01, RSP-06, ACC-01, CTR-01, ONB-02, ONB-03, HOS-01; ACC-09 from V1). Renames, respellings and corrections move nothing; a single successor takes the field at activation, the owner informing (DPR-01 BR-15); a mahalla retired without successor leaves the field on its district, "Mahalla not set". After a split the field keeps the retired unit, flagged `needs_update`: targeting, matching and listings use its current equivalents (BR-29), one-place displays their common parent, the owner prompts the person and maintainers get a Task (`centre_admin` for sites, `platform_admin` for centres and hospitals, `org_lead` from V1). After a carve-out, source fields are flagged `needs_check` and stay outside the new unit until changed. Choosing a current unit clears a flag.
- **BR-16 Configuration** naming a unit (NTF-05 segments, HOS-01 routing, GMA-03 scopes, CFG-06 flags, CNT-02 banners, CFG-02 malaria-area districts; SAF-04 regional modes from V1) moves to a single successor with a notice to its owner, or expands to a split's successors with a review Task; a carve-out notifies its owner; nothing empties silently; BR-31 covers access and collisions.
- **BR-17 Preview.** Per reading feature, counts of references and their treatment (moved, expanded, flagged, collision, scope kept) and each successor's descendants, never personal data, refreshed for the checker and recorded at activation.
- **BR-18 History.** Dated records (requests, attendances, donations, events, broadcasts, documents, audit entries) keep the captured unit, named as on their date with "(now: …)" if its current equivalent differs. Reports offer "as captured" and "current geography", which maps to a single current equivalent and keeps split history under the old name, "split on DATE".
- **BR-19 Reversal.** Within `geo.change_reversal_window_days` of activation, a reversal approved as in BR-12 and applied on approval undoes one change as an error: units it retired become current again for all dates; units it created retire into the restored ones or, for a plain creation, into a successor the maker names unless unreferenced; old names return, without the reversed names as aliases; fields and configuration it moved return unless edited since; captured records stay. The reversed change becomes `config_change.superseded` with `corrected`. Corrections are undone by corrections, and a change touched by a later one is reversed only after it.

**Mahalla suggestions**

- **BR-20 Suggesting.** "My mahalla is not listed" is offered to a signed-in `donor` in a district with a mahalla list, after close matches. The optional name has 2-80 characters (letters of either script, digits, spaces, apostrophes, hyphens, full stops) and no web address, phone number or e-mail address; each account sends at most `geo.mahalla_suggestion_limit_count` per `geo.mahalla_suggestion_limit_window_days`. Names equal after folding case, apostrophes, script and kind words (mahallasi, MFY, МСГ and the like) share one item per district with a counter, nameless ones an "unnamed" item. The text stays in the item, never on the person's record (DPR-01 E-4).
- **BR-21 Review.** A `platform_admin` resolves each item within `geo.mahalla_suggestion_review_working_days` platform working days (CFG-03 BR-22): `added` (a create change under BR-12; offers follow its activation), `matched` (an existing unit; an alias may follow separately) or `declined` with a CFG-07 `mahalla_suggestion_decline` code (`abusive` is internal-only). Each author of an added or matched item gets one "Use MAHALLA" offer valid for `geo.suggestion_author_link_days`; nothing is set without the tap. Reviewers never see authors; pending items feed no team, leaderboard, affinity rule or segment.
- **BR-22 No list.** A district without a mahalla list shows "Mahalla list not available yet" and only "Skip".

**Boundaries**

- **BR-23 No inferred places.** Nothing is stored from PINFL digits [03 §4], phone codes [03 §5], Telegram language, network address or the donation site; PUB-01 detection and SHD-02 proposals wait for confirmation. SHD-01 keeps no person's coordinates.
- **BR-24 No centres.** No centre or station derives from a unit or its capital [03 §3]; CTR-01 and HOS-01 own those links.
- **BR-25 Slugs.** Regions and districts take a slug from the uz-Latn full name (oʻ to o, gʻ to g, other apostrophes dropped, lowercase, hyphens), at most 80 characters, nationally unique with the region slug prefixed on collision. Renames and slug corrections issue a new slug, respelling (BR-30) does not; old and retired slugs stay reserved for PUB-03's redirects and split choosers (PUB-03 BR-3).
- **BR-26 Coverage.** Uzbekistan only; every current unit is listed whatever CFG-06 enables, possibly labelled "not yet available", never hidden.
- **BR-27 Centroids.** Regions and districts become current only with a WGS 84 centroid within 37.1-45.6 N and 55.9-73.2 E, used by SHD-02 when no precise location exists [03 §7]; mahallas have none at MVP.
- **BR-28 Seed and lists.** The seed holds every region and district, complete under BR-3, BR-4, BR-25 and BR-27; mahallas follow by region (A1). A list load marks its districts as listed, maps rows equal after folding to existing units of the same district, and resolves open items of that name as `matched`.

**Resolution and safeguards**

- **BR-29 Current equivalents.** Following successors: the unit itself if current, renamed or not; one unit after merges and transfers; several after a split; for a mahalla retired without successor, its district's. They drive targeting, matching, listings, "(now: …)" and "current geography".
- **BR-30 Respelling.** When LOC-01 schedules `loc.uz_latn.display_orthography` (LOC-01 BR-18 leaves reference-data names to SHD-01), one correction respells all uz-Latn names for the same 00:00, given an approved orthography table; 1995 spellings become `spelling_variant` aliases, slugs stay and history shows no "(now: …)".
- **BR-31 Access scopes and collisions.** Unit-scoped role assignments (USR-03; regional roles from V1) never widen: renames, corrections and splits keep or expand them over the same territory, but a merge or transfer into a wider unit leaves them on the old unit, reaching only records still carrying it, with a re-scoping Task to the grantor at scheduling. Entries of one kind with different values landing on one successor (a CFG-06 flag on and off) both move, the owner is tasked, and the more restrictive value applies until resolved.
- **BR-32 Account events** ([02 §15.2], [00 §5.1 MS-6]). Deletion or death deletes author links at once and nothing is sent; a suspension or ban holds offers until it ends, then shows unexpired ones in-app; a merge moves links to the surviving account.

**Configurable parameters** (feature-local, proposed for [02 §16] with `config_change`, Q3)

| Parameter | Default | Range | Who can change |
|---|---|---|---|
| `geo.change_min_lead_days` | 1 | 1-30 | `platform_admin`, maker and checker (BR-12) |
| `geo.change_reversal_window_days` | 30 | 1-90 | Same |
| `geo.apply_alert_minutes` | 15 | 5-120 | Same |
| `geo.mahalla_suggestion_review_working_days` | 5 | 1-20 | Same |
| `geo.mahalla_suggestion_limit_count`; `geo.mahalla_suggestion_limit_window_days` | 3; 30 | 1-10; 7-365 | Same |
| `geo.suggestion_author_link_days` | 30 after resolution | 7-90 | Same; PRV-04's schedule from V1 |
| `geo.unmatched_query_retention_days` | 30 | 1-90 | Same |
| `reference_data.draft_expiry_days`, `reference_data.approval_reminder_working_days` | As CFG-03 | As CFG-03 | As CFG-03 |

## 7. Data

**Unit** (reference data, no personal data; public; history and reference counts for M50 roles)

| Field | Type | Required | Validation / allowed values | Notes |
|---|---|---|---|---|
| Unit code; level; kind; parent | Text; enumerations; unit code | Yes (parent below region) | BR-1 to BR-3 | What features store |
| Start; end | Dates | Set by changes | Start before end; empty start: valid since before launch | "From", "Retired on" |
| Names | Per locale (uz-Latn, uz-Cyrl, ru, en; Karakalpak from V1): full, short, valid from, valid to | BR-4 | 1-120 characters in the locale's script; U+02BB, U+02BC; BR-6 | Renames add versions; corrections overwrite |
| Aliases | Type (BR-9), text, locale or any, valid from, valid to | No | 2-120 characters | Search only |
| Official codes | Type (`iso_3166_2`, `soato`, `register`), value, valid from, valid to | ISO for regions; SOATO for districts where known | `UZ-` plus two letters; 4-10 digits until [03 U4] settles | RPT-04 exports |
| Predecessors; successors | Unit codes with change ID | Set by changes | BR-11, BR-14 | History |
| Centroid; slugs; region order | Coordinates, 6 decimals; text; 1-14 | Regions and districts | BR-27, BR-25, BR-7 | Never a person's location |
| Mahalla list status; population (V1) | Yes or no with change ID; integer, year, source | Districts; no | BR-28; positive | BR-20, BR-22; ANA-01 rates |

**Change** (`config_change`; M50 roles; effects public once active)

| Field | Type | Required | Validation / allowed values | Notes |
|---|---|---|---|---|
| Change ID; source | Text; `manual`, `seed`, `list_load`, `suggestion`, `respelling`, `reversal` | Yes | — | — |
| Operations | Type, units, before and after values, successors, assigned descendants | At least one | BR-11, BR-14 | Approved together |
| Effective date; act date | Dates | Yes; act date when structural | BR-13 | 00:00 Asia/Tashkent |
| Basis or reason; files | Text; PDF, JPEG, PNG | Yes | BR-12 | Checker confirms no personal data |
| Maker; checker; times | Staff accounts; timestamps | System | Different people | Staff personal data; M50 roles, audit |
| Impact; state; code; flag; links | Counts; `config_change` state; CFG-07 code; `corrected`; reversal and copy links | System | BR-17; section 5.4 | Counts only |

**Suggestions and other records**

| Field | Type | Required | Validation / allowed values | Notes (personal data; visible to) |
|---|---|---|---|---|
| Item: district, folded key, up to five typed variants, counter, opened, due | Unit code; text; integer; dates | Yes; variants only when named | BR-20, BR-21 | No author identity; `platform_admin`; declined texts deleted with their links |
| Item outcome: `added`, `matched` or `declined`; unit; CFG-07 code; resolver; time | Enumeration; references; date-time | At resolution | BR-21 | Resolver is staff personal data (M50) |
| Author link: account, item, created, offer state (`pending`, `offered`, `used`, `expired`, `declined`), deletion due | References; dates; enumeration | System | BR-21, BR-32 | Ordinary personal data; the author and `system`; `platform_moderator` only through a SAF-02 report |
| Reader flag on the owner's field | `needs_update` or `needs_check` with change ID | System | BR-15 | The person and maintainers |
| Unmatched query | Text up to 100 characters; locale; script; surface; date | System | BR-8 | No personal data; `platform_admin` |

**Seeded at MVP (A1):** regions with ISO codes, four-locale names and order [03 §3], Cyrillic spellings unverified [03 U4]; districts and cities with SOATO codes where confirmed (else platform codes, Q5), four-locale names, centroids, slugs and aliases, including APT-01's romanisations (Ташкент, Tashkent, Fergana, Bukhara, Karshi, Termez, Urgench); the kind-word list; mahallas where a register exists (Q1); Tashkent kvartal and massiv names as locality aliases [03 U8]; the `geo.*` defaults. Assumed from other features: the CFG-03 calendar, the CFG-07 families `config_change_decision` and `mahalla_suggestion_decline`, LOC-01 locales and orthography table (empty until [03 U9] settles), NTF-03 templates for section 9.

## 8. Edge cases and error handling

| # | Scenario | Expected behaviour / business handling |
|---|---|---|
| E1 | Concurrent edits or decisions | First commit wins; "This item has changed; reload" [02 R-4]; locked units refused (BR-13) |
| E2 | A pending change's date passes or enters the lead time | Non-structural applies on approval; structural is rejected by `system` with `wrong_effective_date`, copyable (BR-13) |
| E3 | Only one `platform_admin`, or the maker loses the role while pending | "No second approver available" and a `super_admin` Task, never waived; withdrawn by `system` (BR-12) |
| E4 | Abandoned draft locks a unit | Another `platform_admin` discards it after inactivity (BR-13) |
| E5 | Saving a unit retired meanwhile (open form, cached list, old bot button, resumed BOT-01 answers) | Refused at commit with "This district has changed, please choose again" and its successors; the bot says "This is no longer possible" (BR-5) |
| E6 | Platform down at 00:00, or application fails | Applies later, all or nothing, keeping its date; meanwhile `scheduled` with the old geography; urgent Task after `geo.apply_alert_minutes`; fields captured meanwhile follow BR-15 |
| E7 | Decree already in force when filed | Earliest permitted date, act date recorded, earlier records unchanged (BR-13, BR-18) |
| E8 | Romanisations, Russian spellings, apostrophe variants, Russian-keyboard Cyrillic, abbreviations, typos, district plus region | BR-8, BR-9 |
| E9 | "Toshkent" or "Samarqand" matches several units | Kind words and paths (BR-6); the picker note |
| E10 | Query holding a phone number, e-mail or web address; one character, punctuation only or over 100 characters | Searched but never kept (BR-8); "Type at least 2 letters" or "Too long" |
| E11 | Maps down, location refused, or a location near a border (Tashkent city and Toshkent viloyati) | "Use my location" hidden or "Location not available"; three proposals with paths, nothing stored unconfirmed (BR-23) |
| E12 | Person abroad, foreign resident, device in another time zone | No foreign units (BR-26); stays elsewhere in RSP-06; Tashkent date (BR-5) |
| E13 | Person in a split district never updates (bot-only, offline, no smartphone) | Still targeted through successors (BR-15, BR-29); the desk updates at check-in |
| E14 | Mahalla retired without successor | Field stays on its district (BR-15) |
| E15 | Split or merge under segments, scheduled broadcasts, flags, banners, malaria-area lists | BR-16; a `broadcast.scheduled` re-evaluates its audience at send time [02 §14.3] |
| E16 | Merge would widen a region-scoped role, or flag values collide | BR-31 |
| E17 | Site, centre seat or hospital in a split district | Maintainer Task; listed on every successor until updated (PUB-03 BR-7) |
| E18 | Centre closure; station outside its capital (Chirchiq) | No effect on units (BR-24) |
| E19 | Suggestion spam, repeats in other spellings or with "MFY"; district without a list | Limit and folding (BR-20); no suggestion without a list (BR-22) |
| E20 | Abusive suggestion | `abusive` decline with generic text to the author; "Report the author" files a SAF-02 report without revealing them; TRS-01 decides |
| E21 | Author deleted, deceased, suspended, banned or merged | BR-32 |
| E22 | A register later lists a suggested or suggestion-created mahalla | Mapped, no duplicate; open items matched (BR-28) |
| E23 | Seed error after go-live, one bad row in a list, unverified Cyrillic spellings [03 U4], no Karakalpak names yet | Correction (BR-11); the whole list blocked (A1); same-script fallback (BR-4) |
| E24 | Revised alphabet switch | BR-30 |
| E25 | Careless or malicious administrator; reversal after people chose a successor | BR-12, BR-17, BR-19 and audit; their choices stay (BR-19) |
| E26 | Very large change (a region merge with hundreds of mahallas) | Bulk assignment; counts in the preview; applied all or nothing |
| E27 | Same district name in two regions; shared short names | Region-prefixed slug (BR-25); kind word and path (BR-6) |
| E28 | Deferred, suspended or under-18 pre-member (LCY-05, V2) person | Same pickers; no age or eligibility rule here |

**Degraded connection and paper fallback** (desk use, [00 §5.3])

| Step | Degraded | Offline or platform unavailable | Paper fallback | Back-entry and reconciliation |
|---|---|---|---|---|
| Record a donor's district or mahalla (DNR-01, DPR-01) | Last loaded lists stay usable; "not saved" until confirmed (DP-1) | No picker | Region and district as stated, on the daily donor log (RPT-05) | Entered with the paper date and flag (DP-6) on units valid that day (BR-5); a unit retired since shows its successors |
| A change due at 00:00 | Nothing applies partly | Applies when the platform returns, keeping its date (E6) | None | Fields captured meanwhile follow BR-15 |

**Offline and low-literacy** ([00 §5.2]): the desk records places for people without a connection or smartphone (OL-1, OL-2); place names are ordinary data shown only to their holder (OL-3); kind words, paths, browsing and "Use my location" spare typing (OL-4); uz-Latn, uz-Cyrl and ru at MVP, Karakalpak from V1 (OL-5); lists load per parent, never the whole catalogue (OL-6).

## 9. Notifications and integrations

SHD-01 messages people only about their own suggestions; notices about a person's moved or flagged place belong to the owning feature (DPR-01 "Choose your district again"). Bot messages carry the official-handle footer (BOT-01 BR-2).

| Message | Trigger | Recipient | Class | T or B | Channels | Timing and throttling |
|---|---|---|---|---|---|---|
| Change awaiting approval | → `pending_approval` | Other platform admins | `personal` | T | Admin Portal Task; Telegram (NTF-01) if linked | At once; reminder after `reference_data.approval_reminder_working_days`, then a daily digest |
| No second approver | No eligible checker | `super_admin` | `personal` | T | Admin Portal Task | Once per change |
| Change decided or ended | Any decision, end or discard | Maker | `personal` | T | Admin Portal; Telegram if linked | At once |
| Configuration to move, expand or re-scope; collision | Structural change scheduled; reversal approved | Owners (BR-16), grantors (BR-31) | `personal` | T | Admin or Blood Center Portal Task | One digest per owner per change |
| Seat update needed | Activation leaving a flag on a seat | `centre_admin`, `platform_admin`, `org_lead` (V1) | `personal` | T | Portal Task | One per object |
| Change not applied | `geo.apply_alert_minutes` after 00:00 | Platform admins | `personal` | T | Urgent Task; Telegram if linked | At once, then hourly |
| Suggestions overdue | Due date passed | Platform admins | `personal` | T | Admin Portal Task | Daily digest |
| "Use MAHALLA" offer | Item matched, or its create change active | Each author | `personal` | T | Web and mini-app banner; bot deep link to a linked chat; inbox from V1 (NTF-04); never SMS | Once, outside quiet hours (SHD-08); expires (BR-21) |
| Suggestion declined | Item declined | Each author | `personal` | T | Web and mini-app banner | Once; the code's text, generic for `abusive` |

**Calls:** LOC-01, LOC-02, SHD-02, CFG-03 (working days, `reference_data.*`), CFG-07, NTF-01, NTF-03, ACC-05 (step-up), ACC-07, PRV-03, SAF-02, USR-06. **Called by:** the picker owners of 5.1 and readers of current equivalents and history (RSP-01, NTF-05, PUB-03, APT-01, CTR-01, HOS-01, GAM-05, GMA-03, RPT-04, ANA-01). DNR-02 fills questionnaire header Q-H1 (region where blood is given) [01 §7.2] from the site's units. SHD-01 ships its own editor at MVP, closing CFG-03 open question 6; OPS-04 (V1) adds bulk reconciliation.

## 10. Permissions and privacy

- **Rights.** As section 3; nobody approves their own change; reviewers never see authors; staff identities on changes and items are shown to M50 roles only.
- **Data classes.** Units, change content and unmatched queries hold no personal data. A person's places are ordinary personal data held by the owning feature (DPR-01, RSP-06, ACC-01), never health data: Health Law 265-I Art. 45 is not engaged, and nothing here is special data under Personal Data Law ZRU-547 (2019) Art. 25.
- **Legal basis** ([00 §5.4 LC-8]). Suggestion items and author links: the donor's ordinary-data consent, ZRU-547 Art. 21 (PRV-01); operator: the platform under the `OD-14` default. Staff identities: contract and undertaking (PRA-03), ZRU-547 Art. 18 (unverified, research reading; owner legal).
- **Retention.** Units, changes and history are kept permanently because dated records depend on them; author links and declined texts go per BR-21 and BR-32, unmatched queries per BR-8, and PRV-04's schedule replaces these parameters from V1. A donor's access request (ACC-06; PRA-02 from V1) includes their suggestions and outcomes.
- **Audit** (PRV-03, [02 R-2], [00 §4.7 SG-13]). `config_change` transitions with before and after values; `geo.*` setting changes; list loads with their validation report; each reference moved, expanded or flagged, with the change as cause; access scopes not moved (BR-31); suggestion outcomes, "Report the author" and author-link deletions; drafts discarded by another administrator. Public reads and searches are not audited.

## 11. Localization and regional notes

- Locales: uz-Latn (default), uz-Cyrl and ru on donor surfaces; staff surfaces add en (LOC-01 BR-1); Karakalpak and donor English from V1 (LOC-04).
- Full names carry the official kind word (Samarqand viloyati / Самаркандская область; Urgut tumani / Ургутский район); Russian forms are entered, never derived; English per Q2.
- U+02BB and U+02BC are stored; GSM-7 texts use plain apostrophes [00 §5.1 MS-4]; the revised alphabet arrives through BR-30 [03 U9]; Uzbek Cyrillic typed on Russian keyboards is folded (BR-8).
- Script is never inferred from region or phone, and a station never from a capital: Toshkent viloyati's station is in Chirchiq, not Nurafshon [03 §3].
- Dates DD.MM.YYYY; changes at 00:00 Asia/Tashkent; weeks from Monday [00 §5.6 WR-7].

## 12. Analytics and success metrics

Events, without personal identifiers: picker search (locale, script, query length band, match class, alias type, fuzzy used, result count, chosen rank or no result); location proposal accepted rank; mahalla chosen, skipped or not listed; suggestion opened and resolved (outcome, working days); `config_change` transitions (operations, lead days, impact counts); application delay after 00:00; flags set and cleared.

KPIs: G1 to G6; no-result rate below 3%; median district choice below 15 seconds on the web and in the bot; 99% of scheduled changes applied within 5 minutes of 00:00; 0 changes approved by their maker; mahalla fill rate (baseline after three months).

## 13. Acceptance criteria

| # | Covers | Given | When | Then |
|---|---|---|---|---|
| AC-1 | BR-1, BR-10, E28 | District D in region R; a deferred donor | The donor saves D | D's code is stored (R's too where DPR-01 keeps it), shown "D, R"; free text is refused |
| AC-2 | BR-1, BR-11 | D seeded under the wrong region | A maker edits D's parent | Only an all-dates correction is offered; a dated move only as "Transfer" |
| AC-3 | BR-2, BR-7 | The seed | Regions are listed in any locale | 14 in [03 §3] order with BR-2 kinds; a "city" scope offers each `shahar` and Toshkent shahri, no `tuman` |
| AC-4 | BR-3 | D's SOATO code changes on 01.03.2027; a new Samarqand viloyati district has no known SOATO code | Records are exported; the district is created | D's unit code stays and exports carry the code valid on each record's date; the new district gets an unused code such as `UZ-SA-D031` |
| AC-5 | BR-4, BR-27, BR-28, E23 | A district lacking an English name or centroid, or a list row with an unknown parent | Validation runs | Nothing is submitted or loaded; the report names the rows |
| AC-6 | BR-4, E23 | A mahalla named in uz-Latn and uz-Cyrl only | It shows in ru, en and (V1) Karakalpak Latin | ru shows uz-Cyrl; en and Karakalpak Latin show uz-Latn |
| AC-7 | BR-5, A2, E5, E12 | D retires at 00:00 on 01.01.2027 | D is saved at 23:59 on 31.12.2026; on the web at 00:30 from a phone set to Moscow time; by a bot button tapped at 00:05 | The first succeeds; the web save is refused, offering D's successors; the bot answers "This is no longer possible" with fresh buttons |
| AC-8 | BR-5, paper fallback | That retirement; a daily donor log entry dated 30.12.2026 | It is back-entered on 03.01.2027 | D is accepted with the paper flag |
| AC-9 | BR-6, E9, E27 | The seed | "Toshkent" is searched; a second current sibling named "Samarqand shahri" is added | Toshkent shahri, Toshkent viloyati and "Toshkent tumani, Toshkent viloyati" show with kind words; the duplicate is refused |
| AC-10 | BR-8, E8 | "Fargʻona", "Farg`ona", "Fargona", "Фарғона", "Фаргона", "Fergana", "Fargnoa" | Each is searched in each locale | Farg'ona viloyati ranks first without alias text; "Fargnoa" gets "Did you mean Farg'ona viloyati?" |
| AC-11 | BR-8, E8 | "Chilonzor Toshkent", "Urgut tum.", "Frg" | Each is searched | Chilonzor tumani and Urgut tumani rank first; "Frg" gets no suggestion |
| AC-12 | BR-8, E10 | "a", 120 characters, "+998 90 123 45 67", the unmatched "Qizilqum ovuli" | Each is searched | "Type at least 2 letters"; "Too long"; only "Qizilqum ovuli" is kept, without identifiers, for `geo.unmatched_query_retention_days` |
| AC-13 | BR-8, BR-9 | D renamed D′; alias "Keles" on Toshkent tumani; X retired into Y | "D", "Keles" and "X" are searched | "D′ (formerly D)"; "Keles is in Toshkent tumani"; X unselectable with "now: Y", and Y selectable |
| AC-14 | BR-11, BR-14 | A maker retires D | No successor is named, or a current mahalla lacks a target | Refused, naming the gap; a mahalla may retire without successor |
| AC-15 | BR-11 | A town raised to `shahar` from 01.02.2027 | The rename activates | Earlier records show the old name and kind, later ones the new |
| AC-16 | BR-11, BR-29 | D transferred to Toshkent shahri | It activates | D and its mahallas get new codes there as single successors; fields move |
| AC-17 | BR-12, E3, E25 | A's submitted change | A approves; B approves with step-up; or A is the only `platform_admin` | "You cannot approve your own change"; B's approval proceeds; "No second approver available" and a `super_admin` Task |
| AC-18 | BR-12, E3 | A's pending change; a structural change with a 10-character basis | A loses the role; the second is submitted | A's change is `withdrawn`; the second is refused |
| AC-19 | BR-13, E2 | A merge dated inside `geo.change_min_lead_days`; a rename dated 10.01.2027 still pending on 12.01.2027 | Each is approved | The merge is refused, then rejected by `system` with `wrong_effective_date` and copyable; the rename applies at once with its act date |
| AC-20 | BR-13, E7 | An act that created a district two months ago | The change is filed today | No past effective date is accepted; the act date is recorded; earlier records keep their units |
| AC-21 | BR-13, E1, E4 | D in A's draft | B touches D; later the draft idles for `reference_data.approval_reminder_working_days` working days | B is refused, naming A's draft; then B may discard it and A is notified |
| AC-22 | BR-15, E14 | M1 merged into M2; M3 retired without successor | It activates | M1 fields show M2, each move audited; M3 fields keep the district, "Mahalla not set" |
| AC-23 | BR-15, BR-29, E13, E17 | D split into D1 and D2 | It activates | D fields stay flagged `needs_update`, inside D1 and D2 segments, shown as the region; sites list on both; maintainers get Tasks; choosing D2 clears the flag |
| AC-24 | BR-15 | D3 carved out of D1 with mahallas Ma and Mb | It activates | Ma and Mb fields move to their new units; D1 fields are flagged `needs_check` and stay outside D3 segments |
| AC-25 | BR-16, E15 | A segment on D under a scheduled broadcast; a CNT-02 banner on D | D splits | Both cover D1 and D2 with review Tasks; the send-time audience includes both |
| AC-26 | BR-17 | A split touching 1,200 donor locations and three sites | B opens the review | Refreshed counts per feature and treatment; no personal data |
| AC-27 | BR-18 | A donation in D before its rename to D′; donations in a split unit | History and reports are viewed | "D (now: D′)"; D "as captured", D′ in "current geography"; split history under its name, "split on DATE" |
| AC-28 | BR-19, E25 | A merge active 10 days; one moved person has re-chosen | A reversal is approved | Retired units are current again; untouched fields return, the re-chosen one stays; captured records are unchanged; the merge is `superseded` with `corrected`; no "Reverse" after the window |
| AC-29 | BR-20, E19 | "Bog'ishamol", "Bogʻishamol MFY" and "Боғишамол" from three donors in one district | The queue is viewed | One item with counter 3; the authors' fields stay empty |
| AC-30 | BR-20 | Default limits | A donor sends "t.me/x", a phone number, then a fourth suggestion in the window | Each is refused with its reason |
| AC-31 | BR-21 | That item added and its create change active | The authors open the web portal, mini app or bot | Each gets "Use Bog'ishamol mahallasi" once; nothing is set without a tap; reviewers never saw authors; the pending item fed nothing |
| AC-32 | BR-21, E20 | An item declined `abusive`; another item past its due date | The author views it and the reviewer taps "Report the author"; the daily digest runs | Generic explanation; a SAF-02 report filed without revealing the author; an overdue Task |
| AC-33 | BR-22, E19 | A district without a list | The mahalla step opens | "Mahalla list not available yet" and only "Skip" |
| AC-34 | BR-23, E11 | A new account with a PINFL, a +998 number and Telegram "ru"; a person near the Tashkent city border | The picker opens; "Use my location" is tapped; maps go down | Nothing pre-filled; up to three proposals with paths, none stored unconfirmed; the button hides while maps are down |
| AC-35 | BR-24, BR-26, E12, E18 | CFG-06 enables only Toshkent shahri | A picker opens | All 14 regions are listed; no unit shows a centre; no foreign country is offered |
| AC-36 | BR-25, E27 | D renamed; same-named districts in two regions | Slugs are made | D gets a new slug and the old one redirects (PUB-03 BR-3); duplicates are region-prefixed; Samarqand shahri and Samarqand tumani differ |
| AC-37 | BR-28, E22 | An open item "Navbahor" in D | A register listing Navbahor mahallasi in D activates | No duplicate; the item is matched and its authors offered |
| AC-38 | BR-30, E24 | An approved orthography table; the switch on 01.01.2027 | The respelling activates | New spellings from 00:00; old ones still found; slugs unchanged; no "(now: …)" |
| AC-39 | BR-31, E16 | A V1 assignment on region A; A merging into B; a CFG-06 flag on for A and off for C, both merging into B | Scheduling and activation | The grantor is tasked; the assignment stays on A, reaching only records carrying A; B reads the flag as off until resolved |
| AC-40 | BR-32, E21 | Open items of a deleted, a banned and a merged author | The items are added | Deleted: link gone, nothing sent; banned: in-app offer after the ban if unexpired; merged: offer to the surviving account |
| AC-41 | E6, E26 | A region-wide merge due at 00:00; an outage until 01:10 | The platform returns | Applied all or nothing, dated 00:00; fields captured meanwhile follow BR-15; a failure stays `scheduled` with an hourly urgent Task |

## 14. Open questions

| Row [00 §5.5 RF-5] | Behaviour that depends on it | Default assumed | Owner | How the PRD stays changeable |
|---|---|---|---|---|
| `OD-11` | "Use my location" proposals (A5) | Choose on regional coverage, licensing and cost; record criteria; fallback provider at V1 | Product | Centroids are provider-independent data |
| `OD-14` | Operator of suggestions and changes | Platform operates accounts, requests, pledges, recognition; centres operate medical records, deferrals, results; Telegram, SMS gateways, maps and OneID/MyID are processors | Legal | Section 10 legal basis |
| [03 U4] | District codes; Cyrillic region spellings | SOATO where confirmed, platform codes otherwise; reviewed [03 §3] spellings | Product owner with the statistics agency (unverified) | Dated official codes (BR-3); corrections |
| [03 U8] | Tashkent quarters | Locality aliases | Product owner | BR-9 |
| [03 U9] | Revised alphabet | 1995 display; both spellings found | Product owner with legal (LOC-01) | BR-30 |

Questions for the product owner:

1. **Q1** Which official list seeds mahallas, and do qishloq, ovul and shaharcha assemblies count? Recommended: the register of citizens' assemblies, all four kinds; districts without it follow BR-22. Owner: product owner with the register keeper (unverified).
2. **Q2** English names? Recommended: conventional region names ("Samarkand Region", "Republic of Karakalpakstan", "Tashkent City"); districts as the uz-Latn name with an English kind word ("Urgut District", "Kattaqo'rg'on City"). Owner: product owner.
3. **Q3** Register in the foundations SHD-01's use of `config_change` (several operations per change, locks on scheduled changes), the `geo.*` parameters for [02 §16], the BR-3 refinement of [00 §2.15 District] and SHD-01 in row M50 (the picker note is accepted as ACC-07 P-15)? Recommended: adopt as written. Owner: lead product manager.
4. **Q4** Boundary polygons for coordinates-to-district? Recommended: none at MVP; nearest-centroid proposals confirmed by the person (A5). Owner: product owner with SHD-02.
5. **Q5** District codes if SOATO is unconfirmed at seed sign-off? Recommended: platform codes, with SOATO added later as dated official codes. Owner: product owner.
6. **Q6** Precedence when moved configuration collides on one successor? Recommended: the more restrictive value until the owner resolves it (BR-31); HOS-01 defines it for routing entries. Owner: product with the HOS-01 and CFG-06 authors.
