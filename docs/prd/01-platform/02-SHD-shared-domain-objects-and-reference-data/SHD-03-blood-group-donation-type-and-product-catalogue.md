# SHD-03 — Blood group, donation-type and product catalogue

| Field | Value |
|---|---|
| Feature ID | SHD-03 |
| Portal | Platform (cross-cutting) |
| Area | Shared Domain Objects and Reference Data |
| Priority | MVP |
| Status | Draft |
| Depends on | None |
| Related | SHD-04, SHD-05, SHD-06, RUL-01, RUL-06, DPR-01, SCH-01, DNR-04, DEF-08, STK-01, STK-04, CFG-03; also REQ-01, MOD-01, MOD-02, MOD-06, RSP-01, RSP-03, APT-01, APT-02, DPR-05, GAM-01, GAM-06, LOC-01, CTR-05, ONB-03, ONB-05, DNR-07, DNR-08, GMA-08, DEF-04, DEF-10, CFG-07 |

## 1. Summary

SHD-03 is the reference catalogue [00 §2.15 Reference data] that gives every feature one vocabulary for blood: the donation types a donor gives [00 §2.3 Donation type]; the components that requests name and the products that centres stock [00 §2.3 Component]; the ABO, RhD, Kell and extended-antigen value sets with their confirmation levels [01 §8.4]; links to the compatibility tables of [01 §10]; the per-component unit-to-donor conversion of `OD-08`; and the bases, programme flags and type categories of Ministry of Health Regulation 2556 (registered 15.01.2014, amended 2016 and 2022). Each entry has a stable code, names in four languages, flags that say where it may be used, and references to the rule-profile parameters that hold its numbers [01 §2, §3, §4, §9, §11]; the catalogue stores no number of its own. Booking, pledges, requests, desk recording, the ledger, stock and recognition all read it, so "plasma" or "O(I) Rh−" means the same at the desk, in the bot and in a report. It serves donors and requesters [00 P1 to P4], centre staff [00 P6 to P8] and the platform administrator [00 P9], who maintains it through CFG-03. Comparable services (research): DonorSearch keeps a fixed component list with an "any" option and eight group flags; the American Red Cross gives each procedure its time, frequency and ideal blood groups and books AB plasma only for confirmed AB donors; qonber.uz publishes stock by group for erythrocyte mass, frozen erythrocytes and a combined "cryoprecipitate/albumin" column.

## 2. Goals and non-goals

**Goals**

- G1: 100% of bookings, intents, pledges, requests, replacement cases, ledger records and stock lines hold catalogue codes valid at their event time (BR-3); no type, component, group or basis is stored as free text (an unmapped original is kept only beside the code `unknown`, BR-21).
- G2: an approved change takes effect at 00:00 Asia/Tashkent on its date, and no record validates against the wrong version.
- G3: at least 98% of group, type and basis values from imports, self-reports and paper back-entry map automatically; the rest stay `unknown` with the original text. No value is guessed, and no Bombay, conflicting or patient weak-D text becomes a definite group (BR-21, BR-30).
- G4: every replacement request and case stores its conversion snapshot, and overridden targets are reported monthly so that the RBTC can calibrate `OD-08`.
- G5: no booking, intent or pledge is stored for a type the site does not offer on its date (BR-6), and autologous donation never appears on donor or public surfaces.

**Non-goals**

- Editing, approval and change notices (CFG-03); rule values (RUL-01; CFG-01 from V1); evaluating eligibility, intervals, volumes and clearances (RUL-02, RUL-04, RUL-06, DEF-06).
- A person's group and its confirmation (DPR-01, DNR-03, DEF-02); the group reveal and certificate (DPR-05); notation and SMS lettering (LOC-01).
- Matching (RSP-01), the request form (REQ-01), moderation (MOD-01) and crediting (SHD-06, MOD-02, MOD-03): these features read their inputs from here.
- Stock, need levels, expiry, units and irradiation records (STK-01, STK-02, STK-04, STK-05); capabilities (CTR-05); site kinds (ONB-03) and site enablement (ONB-05); slots (SCH-01); recognition logic and weights (SHD-05, GMA-01, GAM-02 to GAM-07); deferrals (RUL-03, CFG-02); operational reason codes (CFG-07); programme management (DEF-10, V1).

## 3. Users and roles

| Role | What SHD-03 gives the role | Rights over the catalogue [00 §4.6 M50] |
|---|---|---|
| `platform_admin` [00 P9] | Maintains entries, flags, names and parameter values through CFG-03, with a different `platform_admin` as checker [00 §4.7 SG-3] | Full |
| `centre_admin` [00 P8] | Read-only reference page; enables `centre_opt_in` types per site in ONB-05; receives the list of plans affected by a withdrawal | Read |
| `centre_physician` [00 P7] | Read-only reference page; sees each type's maxima and prerequisites at screening; chooses the type at acceptance ([02 §7.1]) | Read |
| `super_admin`, `compliance_officer` | Read-only view with history | Read |
| `centre_registrar`, `centre_moderator` [00 P6]; `centre_nurse`, `centre_lab`, `centre_inventory`, `centre_coordinator` | Pickers, labels, the compatible-groups panel, the conversion and product pickers inside the DNR, MOD, STK, OUT and SCH features | None; use through host features |
| `platform_moderator`, `support_agent` [00 P10]; from V1 `regional_coordinator`, `hospital_dept_user`, `org_lead`, `platform_analyst` | Labels and pickers inside their host features, for example the evidence reviewer setting a type in GMA-08 or routing in TRS-02 | None; use through host features |
| `donor`, `requester`, `guest` [00 P1 to P4] | Type cards, group picker and labels, component picker | None; use through host features |
| `system` | Resolves versions, runs the offer check, normalises outside values, proposes groups and targets | — |

The Ministry of Health and the RBTC confirm values [01 §17] through CFG-03 evidence and never log in. The hospital transfusiologist [00 P5] has no role at MVP; quotas reach the platform through the family or the desk.

## 4. User stories

1. As a first-time donor [00 P1], I see which types my nearest station offers and how long each visit takes, so I choose whole blood without guessing.
2. As a donor on the way to the Faxriy title [00 P2], with a laboratory-confirmed AB group, I see that plasma is especially helpful for my group.
3. As a relative [00 P3] told "3 doza", I pick the component or "Not sure", and after approval I see "3 donors needed".
4. As a centre moderator [00 P6], I get compatible groups and donors needed proposed for me, so I approve in one step or correct either with a reason.
5. As a registrar [00 P6], I record "plasma, free" from a list the site offers, so the ledger, the Faxriy counters and the registers agree.
6. As a centre physician [00 P7], I see the maxima of the type I approve, so no volume above the legal maximum is recorded.
7. As a station director [00 P8], I enable platelet apheresis only at the site with the device.
8. As a platform administrator [00 P9], I can add a pathogen-reduced platelet variant, but I cannot invent a donation type or edit a compatibility table.
9. As an evidence reviewer [00 P10], I set single or double red-cell apheresis on a certificate that only says "eritrotsitaferez", and nothing counts until I do.
10. Unhappy path: as a registrar importing a card that reads "Bombay", I see the group stored as unknown, never as O.
11. Unhappy path: as a donor who self-declared A+, I am reached for group-specific requests only with a warning until a centre types me.
12. Unhappy path: as a centre moderator, I am warned before approval that no site of my centre can serve a platelet request.
13. Unhappy path: as a relative who types "weak D" for my father, I see that the centre will confirm the Rh group, and nothing RhD-positive is proposed from my text.

## 5. How it works

### 5.1 Entry points

SHD-03 has no menu of its own. People meet it through:

- The shared elements of section 5.5, placed by host features: the group picker (DPR-01, REQ-01, DNR-01), group chips (DPR-02, DPR-03, DNR-09), type cards and pickers (APT-01, APT-02, APT-07, PUB-03, RSP-03, DNR-04, GAM-01), the component picker (REQ-01, MOD-06), the compatible-groups panel (MOD-01, MOD-06) and product pickers (STK-01).
- The catalogue reference view: Admin Portal "Configuration › Reference data › Catalogue", where CFG-03 edits, and the read-only Blood Center Portal page "Rules and reference data".
- System reads by the features listed in section 9.

### 5.2 Main flow

A replacement request touches every part of the catalogue.

1. At launch the section 7 seed loads as version 1 of every entry (BR-5).
2. A host feature asks for the entries valid at an event time, for a purpose and, where relevant, a site. The catalogue returns those that pass the offer check (BR-6) and the channel flags (BR-8), with names in the user's locale and the version used (BR-3).
3. In REQ-01 the requester picks a requestable component or "Not sure" (BR-13); typed text maps through the synonyms (BR-21).
4. On submission the catalogue proposes accepted donor groups (BR-23), "any" for a replacement request, and a donors-needed target from the hospital quota (BR-16).
5. At approval in MOD-01 the centre moderator keeps or changes the groups, the ticked serving types and the target; the conversion is fixed with the version then in force. The request and case store the snapshot of section 7.8.
6. RSP-01 matches on accepted groups, ticked serving types and the confirmation-level gates (BR-20); RSP-03 pledges name a ticked serving type the site offers (BR-6, BR-13).
7. At the desk DNR-04 records the type from the site's list, the basis and any programme flag (BR-25), and checks the volume against the type's maxima (BR-9). SHD-05 derives the recognition family (BR-17) and the type category (BR-26).
8. MOD-02 credits the case with the units of BR-18; the case settles when credited units reach the quota ([02 §5.1]). Recognition features read only the family.
9. Where a centre records stock in Bedonor (STK-01; `OD-13`), products carry stock lines per group, with expiry estimated unless a label date is recorded (BR-14).

### 5.3 Alternative flows

- **A1 Group-specific request.** The target is entered as donors needed [02 §3.2]; groups come from the expansion of the patient's group (BR-23, BR-30), and "K-negative required", set only by the centre moderator, narrows matching (BR-24).
- **A2 Pooled platelets.** At a centre that makes platelets from whole blood, the centre moderator ticks "whole-blood donors for pooled platelets" and sets the target with a reason (BR-13; open question 1).
- **A3 Catalogue change.** A change approved in CFG-03 applies at 00:00 on its date; `not_offered` and closing stop new uses only (BR-3, BR-4, BR-27).
- **A4 Site enablement.** Enabling or disabling a type in ONB-05 changes new actions at once and never existing ones (BR-6).
- **A5 Outside values.** Values from DNR-07 imports, GAM-01 self-reports, paper back-entry ([00 §5.3] DP-6) and hospital notes are normalised; unmapped ones stay unknown (BR-21), and a record with an unresolved type waits for the verifier (BR-25).
- **A6 Offline mobile session (V1).** SCH-07 downloads the version in force with the roster; synced records validate against the version in force at device time (BR-3).
- **A7 Autologous donation.** Only `hospital_blood_department` sites record AUT (BR-10).

### 5.4 States and transitions

SHD-03 owns no machine of [02 §2.1] and adds none [00 §5.5 RF-3]. An entry's availability is derived from its availability value and dates, not from a lifecycle; changes travel through the `config_change` workflow that CFG-03 proposes.

| Derived availability | Meaning | Reached when | Effect for readers |
|---|---|---|---|
| Not yet in force | Approved with a future available-from date | Approval in CFG-03 | Offered only for actions dated on or after available-from (BR-3); listed with "From DD.MM.YYYY" |
| In force | Between available-from (none for seeded entries, BR-5) and available-until | 00:00 Asia/Tashkent on available-from [02 R-5] | Offered under BR-6 and BR-8 |
| Not offered (types only) | Availability `not_offered` from its version date | 00:00 on that date | No booking, intent, pledge, listing or recording; self-reports and imports of donations made elsewhere remain (BR-27) |
| Closed | After available-until (inclusive last valid day) | 00:00 after the last valid day | No new reference dated later; existing references keep their code (BR-27) |

The catalogue feeds other machines without moving them:

- The target of `request` [02 §3.2] and the credited units that move a `replacement_case` from `replacement_case.open` through `replacement_case.in_progress` to `replacement_case.settled` [02 §5.1] (BR-16, BR-18).
- Records created from `attendance.completed` and `attendance.under_collected` [02 §7.1] (BR-9, BR-18).
- The counting of `donation.verified` records [02 §7.5] (BR-17).
- The flag `donation_processing.plasma_held`, set while a record is `donation_processing.collected` [02 §7.3] (BR-15).

### 5.5 Screens and key UI elements

These elements are defined here and placed by host features, which own the layout.

- **Group picker:** eight group buttons in the order of BR-22, each with its Roman numeral and the words for the group, plus "I don't know" (the default) for a person or "Not known" for a patient. A text box accepts any synonym of BR-21 and previews the mapped group; unknown text gets "This does not look like a blood group. Choose from the list." The picker never offers "any" for a person.
- **Group chip:** the LOC-01 BR-16 notation with the [01 §8.4] confirmation label ("Not confirmed", "Typed at a centre (express test)", "Confirmed by laboratory"); "K−" or "K+" only when known; "Not known yet" when empty; a partially known value reads "A(II), Rh not known yet".
- **Donation-type card:** name, description and visit length (the site's SCH-01 slot length, else `donation_type.<token>.slot_minutes`, or `donation_type.plasma.first_donation_slot_minutes` for a first plasma donation [01 §2.2]). It adds "Programme qualification is checked at the desk" for apheresis types, "Arranged by the centre" for staff-booked types, and the ideal-group line of BR-12. Types the site does not offer are left out, never shown disabled; when none is offered the card area reads "No donation types are offered here at the moment."
- **Component picker:** the components of BR-13 with plain hints ("Red cells: the most common need"), plus "Not sure, the centre will check".
- **Compatible-groups panel (centre moderators):** proposed groups with their source table and ticks (BR-23), the ticked serving types (BR-13), "K-negative required" where allowed (BR-24), and donors needed with the formula, for example "3 units ÷ 1 unit per donor = 3 donors" with the seed values. Overrides require a reason; the panel warns when a widening leaves the source table and when no site of the centre offers a ticked serving type.
- **Catalogue reference view:** codes, flags, referenced parameters with current values and statuses, CNF rows and history; edited only through CFG-03.
- **Loading and errors:** pickers render only after the list loads; when it cannot load, BR-31 applies.

## 6. Business rules

**Governance and versions**

- **BR-1 Single source.** Features store types, components, products, group values, antigens, confirmation levels, bases, programme flags and tags only as catalogue codes, plus the scope values `any` and `unspecified` where this PRD allows them. Codes are immutable and never reused; entries close and are never deleted (CFG-03 BR-3, CFG-03 BR-15).
- **BR-2 Numbers by reference.** Volumes, slot defaults, intervals, caps, prerequisites, clearances, quarantine, storage and shelf lives are references to the parameters and rows of [01 §2.2, §3, §4, §9.2, §11]; compatibility is a reference to the tables of [01 §10]. No value is copied [00 §5.5 RF-2].
- **BR-3 Versions and event time.** A version applies from 00:00 Asia/Tashkent on its available-from date [02 R-5]. A record validates against, and stores, the version in force at its event time (CFG-03 BR-10); paper and offline records follow the same rule ([00 §5.3] DP-6, DP-9; [02 R-8]). The event time is:
  - for a donation, its collection time (for a self-reported or imported donation, the claimed collection date);
  - for a booking, intent or pledge visit, its visit date;
  - for a request or case, its submission or creation time, except the unit-to-donor conversion, which uses the version in force when the centre moderator approves or the desk creates it (CFG-03 BR-18);
  - for a stock line, its count time.

  Attributes are read as of the event time, except names, short names, descriptions, display order, synonyms and ideal groups, which always display from the current version. A save is checked against the catalogue when it is committed ([02 R-4]).
- **BR-4 Change route.** Only CFG-03 edits entries, using its classes (CFG-03 BR-6), with a maker and a different checker [00 §4.7 SG-3]. Products, product variants and antigens may be added there. A new donation type, requestable component or compatibility table, or a change to the ABO, RhD or Kell value sets, needs a RUL-01 release, so that the interval pairs of [01 §3] and the tables of [01 §10] exist first.
- **BR-5 Seed.** MVP launches with section 7 as version 1, source "seed", each value keeping its status and CNF row [01 §1.2]. Seeded entries have no lower date bound, so legacy imports (DNR-07), self-reports (GAM-01) and paper back-entry of any earlier date validate; entries added later start on their own available-from date. Until CFG-01 (V1), referenced volumes, intervals and prerequisites change only by RUL-01 releases.

**Donation types**

- **BR-6 Offer check.** A site offers type T for an action on date D only if all of these hold:
  1. T is in force on D and its availability is not `not_offered`;
  2. CTR-05 lets the site's facility type collect T and, for donor-facing actions, recruit donors; at a `hospital_blood_department` site the stricter of the centre's and the department's rows applies (ONB-03 Q-4 default); under the `OD-04` default a private plasma centre offers no booking, intent, pledge or listing;
  3. T is `standard`, or `centre_opt_in` and enabled for the site in ONB-05 (CNF-04);
  4. BR-8 allows the action, and the site's walk-in policy (ONB-05) and templates (SCH-01) take bookings or intents at all.

  The check covers the type only; whether the site is active and open on D belongs to ONB-03 and SCH-01. APT-01, APT-02, APT-07, ELG-01, ONB-02, PUB-03, RSP-01, RSP-03, MOD-01, SCH-01, SCH-03 and DNR-04 apply it. Disabling or withdrawing a type blocks new actions, recording included, and never cancels existing plans [02 R-7]; the `centre_admin` gets the list of affected plans and acts through SCH-04. A collection that already happened (paper back-entry, offline sync) is never refused for an offer condition, because its record protects the donor's intervals: it is stored with the version of its event time (the last version, if T had closed) and flagged to the `centre_admin`.
- **BR-7 Three levels.** Donors book, plan, pledge and are recorded by donation type. Requests, cases and shortage appeals name components and groups, need levels name a group per site [02 §14.1], and stock counts products. A request never names a type and a booking never names a component; a pledge names the serving type the donor will give (BR-13).
- **BR-8 Channel flags.** Each type carries the flags of section 7.2; a flag is necessary, never sufficient (BR-6). PL, PLT and GRN pledges may hold several planned visits [02 §2.2]. GRN and MCA show "Arranged by the centre" and are booked by staff only (SCH-03); a GRN pledge exists only on a granulocyte request and becomes a staff-arranged visit. Self-report verifiers (DNR-08, GMA-08) may set any type except AUT.
- **BR-9 References, not evaluation.** Each type lists the parameters that govern it: volume maxima, which DNR-04 enforces ([01 §2.2] R-VOL-01); intervals and caps, which RUL-02 reads [01 §3]; restrictions and clearances, which RUL-04, DEF-06 and APT-02 read [01 §4]. Only `centre_physician` decides [00 §4.7 SG-1]. A type whose L1 restriction a donor fails (for example `eligibility.red_cells_double.male_only` [01 §4.2]) is hidden by APT-02 and is a hard stop in DNR-04. The catalogue holds no minimum volume: an under-collected outcome is the recording staff's choice in DNR-04 ([02 §7.1]; open question 7).
- **BR-10 Autologous donation.** Staff record AUT only at `hospital_blood_department` sites, the sites linked to a hospital (ONB-03), and only where CTR-05 allows it. A separate 2026 Ministry of Health procedure governs AUT; whether it replaces parts of Regulation 2556 is unverified (owner: Ministry of Health). AUT is never listed, booked, planned, pledged, requested, matched, self-reported, credited or stocked. Its family is fixed to "none" (BR-17; CFG-03 BR-17); its basis is `free`, since [01 §2.3] R-CAT-01 allows only free or paid and no fee is paid (proposed); its interval follows `interval.autologous_counts_as` [01 §3.3] (CNF-13).
- **BR-11 Multicomponent apheresis.** MCA is staff-booked. DNR-04 checks the volume against `donation_type.multicomponent.max_total_volume_ml`, `donation_type.multicomponent.max_red_cells_ml` and `donation_type.multicomponent.max_plasma_ml`. The interval follows `interval.multicomponent_rule` (CNF-11). An MCA procedure is one donation for every counter ([02 §7.5] C-3).
- **BR-12 Ideal groups steer only.** Ideal groups appear on type cards and in booking suggestions and never restrict booking, matching or crediting (CFG-03 BR-19; [01 §10.6] M-02). They are seeded only where [01 §10.5] names a universal donor: AB for PL, and O RhD-negative for RC1 and RC2. The personal line "Especially helpful for your group" needs an `express_typed` or `lab_confirmed` group; otherwise the card shows the generic line, for example "Especially helpful for AB donors" (proposed). No group is called rare by frequency until CNF-50 supplies the Uzbek distribution.

**Components, products and conversion**

- **BR-13 Requestable components.** Requests and cases name one of the six components of section 7.3, never albumin or immunoglobulin [00 §2.3 Component]; whole blood is included although the glossary does not list it as a component ([01 §10.6] M-02, [01 §11]; open question 2).
  - "Not sure, the centre will check" stores `unspecified`, allowed only before approval: no proposal and no conversion run until the centre moderator sets the component, and approval needs one ([02 §3.4] invariant 3).
  - Section 7.3 marks each serving type ticked or unticked by default; the centre moderator may change the ticks at approval. The first ticked serving type offered at the responsible site is the default pledge type; MCA serves staff recording only. WB serves a platelet request only when ticked as "whole-blood donors for pooled platelets", and the centre moderator then sets the target with a reason (open question 1).
  - A replacement request's component describes the hospital quota and does not limit who may donate: every donor-bookable type the site offers serves it, unless the case has a need profile (BR-18; [02 §5.2] invariant 2).
  - MOD-01 warns before approval, and the receiving centre is warned on a transfer (TRS-02), when no site of the centre offers a ticked serving type.
- **BR-14 Products.** Each product belongs to one component, or to none for plasma-derived products, with its sources, storage row and `shelf_life.*` parameters [01 §11]. A recorded label expiry always wins ([01 §11] R-SHL-01). Otherwise expiry is estimated from the collection date as [01 §1.4] counts, or, for products made by opening the system (washed or thawed red cells, thawed plasma), from the recorded processing time, counted from 00:00 when only the date is known (proposed: the conservative reading for expiry). A product whose variant is unknown takes the shortest shelf-life parameter of its component (proposed; CNF-52). Albumin and immunoglobulin are plasma-derived medicinal products: manufacturer's label date, no blood group, never made from one donation, never in a need level (STK-02).
- **BR-15 Quarantine, perishability and irradiation.**
  - Fresh frozen plasma is quarantined when `quarantine.plasma.enabled` is true and its donation is a source under `quarantine.plasma.source_donations` [01 §9.2] (`OD-10`, CNF-48, CNF-49), which sets `donation_processing.plasma_held` [02 §7.3]. The seeded sources do not name MCA; until the RBTC decides, MCA plasma for clinical use counts as plasma apheresis (proposed; open question 8). Cryoprecipitate follows its source plasma (proposed).
  - Platelets and granulocytes are perishable: shortage appeals for them always carry an end time ([01 §11] R-SHL-02), and requests for them end at search-until like any request [02 §3.5].
  - STK-05 records irradiation (required, optional or not applicable) from V1.
- **BR-16 Unit-to-donor conversion (`OD-08`).** A hospital quota on a replacement case is stored in units of the case's component, a whole number of at least 1.
  - Donors needed is the quota divided by `matching.<component>.units_per_donation_count`, rounded up; with the seed values it equals the quota.
  - The conversion uses the version in force at approval or desk creation (BR-3). MOD-01, MOD-02 and MOD-06 may set another target with a reason. Replacement requests and cases store the snapshot of section 7.8 (CFG-03 BR-18); a later quota change on the same case converts with the stored version.
  - A group-specific request has no quota: its target is entered as donors needed [02 §3.2], and REQ-01 may show the conversion of a hospital-stated number of units as a hint only.
  - A new version never changes a live target. Staff may raise a live target; lowering one returns the request to `request.pending_moderation` ([02 §3.4] invariant 6).
- **BR-17 Recognition family.** WB is "whole blood"; PL, PLT, RC1, RC2, GRN and MCA are "component"; AUT is "none" and cannot be changed ([01 §12.4], CNF-54; CFG-03 BR-17).
  - GAM-06 picks the Faxriy counter by family (`recognition.faxriy.whole_blood_count`, `recognition.faxriy.component_count` [01 §12.2]); every recognition feature reads the family, never the type list.
  - Paid records drop out by basis (`OD-03` default), not by family.
  - A family change is legal class in CFG-03 and recomputes derived recognition for records dated on or after its effective date, which a legal change may back-date (CFG-03 BR-8; [02 R-10]; [02 §7.5] C-7). SHD-03 sends no message about it.
- **BR-18 Units credited.** A donation credited to a replacement case adds units as follows:
  - an RC2 donation on a red-cell case adds `matching.red_cells.red_cells_double_units_per_donation_count`;
  - any other donation adds the case component's `matching.<component>.units_per_donation_count`, whatever its type ([03 U13]);
  - an under-collected record [02 §7.1] adds nothing unless staff credit it, and a split apheresis collection adds what staff enter; staff-entered units are whole numbers from 1 to `matching.max_units_per_donation_count`, with a reason (MOD-02).

  With a need profile [00 §2.2 Need profile], a donation fits only if the donor's group is among the profile's groups (when set) and its type serves one of the profile's components (section 7.3, ticked or not); otherwise it is refused for the case and stays an ordinary donation ([02 §5.2] invariant 2). A request counts credited donor visits, never units [02 §3.2], so a case may settle before its linked request reaches its target; the request then ends with `case_settled` [02 §5.1].

**Blood groups and display**

- **BR-19 Value sets.** ABO is O, A, B, AB or unknown; RhD is positive, negative or unknown, recorded independently [00 §2.4].
  - Requests, cases, need levels, segments, shortage appeals and matrices use only the eight group codes of section 7.5; a patient's group follows BR-30. "Any" is a scope of requests, cases and shortage appeals, never a person's value.
  - A person value with RhD unknown fits an accepted-group list only when both RhD codes of its ABO are in the list; with ABO unknown it fits only "any" (proposed; applied by RSP-01).
  - Extended antigens use ISBT names: RH2 (C), RH3 (E), RH4 (c), RH5 (e) and KEL1 (K), each positive, negative or unknown, never self-declared (DPR-01 BR-16).
  - For a donor, weak or partial D maps to positive ([01 §8.2] R-13). A1 and A2 map to A, and A1B and A2B to AB (proposed, for CNF-45).
- **BR-20 Confirmation levels.** ABO and RhD rise from `self_declared` to `express_typed` to `lab_confirmed`; antigens carry `lab_confirmed` or `phenotype_established` [01 §8.4]. Readers apply these gates:
  - group-specific matching takes lab-confirmed donors first, then express-typed, then self-declared with a warning ([01 §10.6] M-03); unknown groups are reached only by "any";
  - group badges, "who you can help" and the group certificate need lab-confirmed (M-06, M-07);
  - the rare phenotype registry needs phenotype established (DEF-08).

  DPR-01 writes and lowers levels ([01 §8.4] R-GRP-01).
- **BR-21 Synonyms and unmapped values.** Typed or imported text is normalised, then matched against section 7.5:
  - uz-Cyrl text is transliterated to Latin first (LOC-02);
  - case, spaces, brackets and the words for "group", "blood", "rhesus" and "Rh" are ignored ("guruh", "gruppa", "группа", "qon", "кровь", "rezus", "резус");
  - Latin and Cyrillic look-alikes and the digit 0 are unified (O, О, 0; A, А; B, В);
  - Roman numerals and ordinal words give ABO; signs, Rh words and their abbreviations ("musbat", "manfiy", "положительный", "отрицательный", "пол.", "отр.", "positive", "negative") give RhD.

  Text that does not map, holds conflicting indicators ("A+ manfiy") or names Bombay (Oh), a seeded mapping to unknown, becomes unknown, with the original kept on the owning record for staff only; it is never guessed, and Bombay never maps to O. CFG-03 lists an unrecognised string under "Unrecognised values", with its count and never with a record or person, only when it has at most 30 characters and appears in at least three records; other strings stay in the importing centre's review (DNR-07). A new synonym affects later normalisation only (CFG-03 BR-29); centre-recorded values are never rewritten. Display follows LOC-01 BR-16.
- **BR-22 Order and surfaces.**
  - Types display as WB, PL, PLT, RC1, RC2, GRN, MCA; AUT appears only on staff screens of `hospital_blood_department` sites.
  - Components display as red cells, whole blood, plasma, platelets, cryoprecipitate, granulocytes.
  - Groups display as O−, O+, A−, A+, B−, B+, AB−, AB+, the order of [01 §10.1].

**Compatibility**

- **BR-23 Compatible-group expansion** [00 §2.4 Compatible-group expansion]. From the component and the patient's group (BR-30), the catalogue proposes:
  - red cells and whole blood: the donor groups of [01 §10.1], all ticked, RhD-negative only for an RhD-negative patient ([01 §10.6] M-04);
  - plasma and cryoprecipitate: the donor groups of [01 §10.2], both RhD, all ticked;
  - platelets: the [01 §10.3] first-choice ABO ticked with both RhD and its alternatives unticked; an O alternative for a non-O patient is labelled "only if low-titre (the centre checks)" ([01 §8.2] R-14); an RhD-negative patient adds the hint "RhD-negative platelets are often preferred for girls and women who may become pregnant" [01 §10.3];
  - granulocytes: the patient's own group ticked and the other red-cell-compatible groups of [01 §10.1] unticked ([01 §10.5], M-02; proposed);
  - replacement requests: "any" (M-01), or the case's need profile;
  - no patient group, or an `unspecified` component: no proposal.

  The centre moderator may narrow or widen (M-02). A widening beyond the source table needs a reason and shows a warning; widening an RhD-negative red-cell, whole-blood or granulocyte request to RhD-positive donors shows the stronger warning "RhD-positive donors for an RhD-negative patient". The proposal is a matching aid, never a transfusion decision (CNF-51). After approval a change of accepted groups is a material change ([02 §3.4] invariant 6).
- **BR-24 Kell and phenotype.** "K-negative required" exists only on group-specific requests for red cells, whole blood and granulocytes ([01 §10.4]; granulocytes proposed under CNF-51). Only the centre moderator sets it (MOD-01); REQ-01 may record that the hospital asked for it. It reaches only donors with a laboratory K-negative result, phenotype established first ([01 §10.6] M-05; [01 §8.4]). Phenotype-matched needs on C, c, E and e arrive with DEF-08 (V1) and REQ-07 (V2) on the same codes.

**Donor bases and Regulation 2556 categories**

- **BR-25 Basis, flags and tags.** Each ledger record has one basis, free or paid, and one type ([01 §2.3] R-CAT-01; Law 402-II "On donation of blood and its components" (2002, last amended 30.12.2025) Art. 8). A self-report in `donation.pending_verification` or an import in `donation.unclaimed` may carry an unresolved type but cannot become `donation.verified` until a type is set.
  - A meal or meal allowance never makes a donation paid (R-CAT-02). The interface writes "paid", never "active" [00 §2.17].
  - Immune and isoimmune plasma are two programme flags on PL records, `immune` and `isoimmune` (Regulation 2556 Arts. 11, 34; DEF-10, V1).
  - Replacement is a case link (SHD-06), never a basis. "Reserve" is an inactive tag, kept only on imported records (CNF-05).
- **BR-26 Type category (Regulation 2556).** The type part of the donor category [00 §2.3 Donor category (Regulation 2556)] is derived from the recorded type, never entered: WB whole-blood donor; PL plasma donor (immune or isoimmune when flagged); PLT, RC1, RC2, GRN and MCA blood-cell donor (MCA proposed; open question 3); AUT autologous donation (Law 402-II Art. 8), outside the categories of Regulation 2556 Art. 11. At check-in DNR-01 records the basis and shows the category expected from the plan or the last donation; the stored category follows the type recorded at the end of the visit. DPR-01, DNR-09, RPT-05 and RPT-04 (V2) read it.

**Closing and language**

- **BR-27 Closing and withdrawal.** CFG-03 BR-15 and CFG-03 BR-16 govern the mechanics; a collection that already happened is still stored and flagged (BR-6).
  - `not_offered`, from its version date: no booking, intent, pledge, listing or recording at any site; self-reports and imports of donations made elsewhere, and their verification, remain possible.
  - Closed, after the available-until date: no new reference dated later; records dated up to it stay valid.
  - Plans made earlier stay and are not cancelled, but the type cannot be recorded on their dates: CFG-03 tasks the centres to rebook or cancel through SCH-04, and a donor who arrives anyway is screened as usual while the physician chooses an offered type or no collection.
  - Records keep their code and show "(no longer offered)"; stock lines of a closed product run down to zero; a closed component stops new requests, not pending or live ones, which the centre moderator may still approve.
- **BR-28 Names.** An entry can be approved only with names in uz-Latn, ru and en of up to 60 characters and short names of up to 20. Names keep the official characters [03 §8]; the uz-Latn short name must still be at most 20 GSM-7 characters after LOC-01 BR-11 converts it for SMS, so a character with no GSM-7 form is refused ([00 §5.1] MS-4). Donor-facing types and components also need a description of up to 160 characters with the RBTC's medical sign-off (CFG-03 BR-6). LOC-02 derives uz-Cyrl for review, Karakalpak arrives with LOC-04 (V1), and longer articles belong to PUB-02.
- **BR-29 Product-quality reasons.** Unit discard and withdrawal reasons are the internal-only codes of section 7.7, held here because CFG-07 leaves them to the product catalogue (CFG-07 section 2). STK-04, STK-05, DEF-04 and DEF-07 use them from V1.

**Patient values and failure**

- **BR-30 Patient group on a request.** A patient's group is one of the eight codes or "not known". Text that maps to only one of ABO or RhD, or names weak D, partial D or "Du", is stored as "not known" with the original visible to the centre moderator only: [01 §8.2] R-13 is a donor rule, so a patient's weak or partial D never becomes RhD-positive (proposed; CNF-45). The centre moderator sets accepted groups independently of the patient's group ([02 §3.4] invariant 3).
- **BR-31 Catalogue unavailable.** A reader that cannot resolve the catalogue never stores free text or a guessed code. Donor and requester surfaces show "Lists could not load. Try again." and save nothing; staff screens use the last loaded version, shown "not saved" until confirmed ([00 §5.3] DP-1), else paper (section 8).

**Configurable parameters**

| Parameter or attribute | Default | Who can change |
|---|---|---|
| Rule-profile parameters referenced by entries | As [01 §2.2, §3, §4, §9.2, §11] | Slot defaults and `shelf_life.*`: `platform_admin` maker and checker in CFG-03, with RBTC sign-off; the rest: RUL-01 releases until CFG-01 (V1) |
| `matching.<component>.units_per_donation_count` for `red_cells`, `whole_blood`, `plasma`, `platelets`, `cryoprecipitate`, `granulocytes` (proposed for [01 §2]) | 1 each; whole numbers of at least 1 (P; `OD-08`; one bag per donation [00 §2.3 Unit]) | `platform_admin` in CFG-03, medical class, with RBTC sign-off |
| `matching.red_cells.red_cells_double_units_per_donation_count` (proposed for [01 §2]) | 2 (P; [00 §2.3 Red-cell apheresis]) | As above |
| `matching.max_units_per_donation_count` (proposed for [01 §2]) | 3 (P; bounds the staff-entered credits of BR-18) | As above |
| Availability, flags, serving types and their default ticks, sources, irradiation | Section 7 | CFG-03, medical class |
| Recognition family | Section 7.2; AUT fixed to "none" | CFG-03, legal class |
| Names, descriptions, ideal groups, synonyms, order | Section 7 | CFG-03, descriptive class; descriptions also need medical sign-off (BR-28) |
| Site enablement of `centre_opt_in` types | Disabled | `centre_admin` in ONB-05, within CTR-05 |

## 7. Data

No catalogue entry holds personal data; names and descriptions are public reference data. Section 7.8 lists the values reader features store about catalogue use, some of which are personal or health data.

### 7.1 Fields common to every entry

| Field | Type | Required | Validation / allowed values | Notes |
|---|---|---|---|---|
| Code | Text | Yes | Unique in its catalogue; immutable; never reused | BR-1 |
| Names; short names | Text per locale | Yes | Up to 60 and 20 characters; uz-Latn, ru, en entered, uz-Cyrl derived; uz-Latn short name GSM-7 after LOC-01 BR-11 conversion | BR-28 |
| Description | Text per locale | Donor-facing entries | Up to 160 characters; medical sign-off | BR-28 |
| Display order | Integer | Yes | Unique in its catalogue | BR-22 |
| Available from; until | Dates | From: yes, except seeded entries (BR-5) | 00:00 Asia/Tashkent; until is the inclusive last valid day, later than from | BR-3, BR-27 |
| Version; source; status; CNF or OD row | Integer; text; V, R or P [01 §1.2]; text | Yes; row if any | — | History in CFG-03 |

### 7.2 Donation-type seed

Flags: B donor-bookable, I walk-in intent, P pledgeable, M multi-visit, S self-reportable, L publicly listed, R staff-recordable.

- Every apheresis type (PL, PLT, RC1, RC2, GRN, MCA) also carries `eligibility.apheresis.*` [01 §4.3] and programme qualification. The physician checks qualification at MVP; DEF-06 checks it from V1 ([01 §4.3] R-CLR-01).
- Slot defaults are `donation_type.<token>.slot_minutes` and `donation_type.plasma.first_donation_slot_minutes` [01 §2.2] (CNF-02).
- Volumes await confirmation under CNF-01 and CNF-03.

| Code (rule token) | Availability | Flags | References that govern it | Family | Type category (BR-26) | Ideal groups |
|---|---|---|---|---|---|---|
| WB (`whole_blood`) | `standard` | B I P S L R | `donation_type.whole_blood.*`; `eligibility.weight.min_kg`, `eligibility.height.min_cm` [01 §4.2]; `interval.whole_blood_to_*`, `cap.whole_blood_per_year.*` [01 §3] | Whole blood | Whole-blood donor | None |
| PL (`plasma`) | `centre_opt_in` | B I P M S L R | `donation_type.plasma.*`; `clearance.plasma.*`, `eligibility.plasma.total_protein_*`, `eligibility.immune.*`, `clearance.immune.antibody_titre_required`; `interval.plasma_to_*`, `interval.plasma_break.after_procedures_count`, `interval.plasma_break_months`, `cap.plasma_procedures_per_year_count`, `cap.plasma_volume_per_year_l` | Component | Plasma donor | AB−, AB+ |
| PLT (`platelets`) | `centre_opt_in` | B I P M S L R | `donation_type.platelets.end_of_procedure_min_platelets_x10e9_per_l`; `eligibility.platelets.*`, `clearance.cell_donor.*`, `clearance.platelets.entry_steps`; `interval.platelets_to_*`, `cap.platelets_per_year_count` | Component | Blood-cell donor | None (CNF-51) |
| RC1 (`red_cells_single`) | `centre_opt_in` (CNF-04) | B I P S L R | `donation_type.red_cells_single.max_volume_ml`; the WB measurements; `clearance.cell_donor.*`; `interval.red_cells_single_to_*`, `cap.red_cell_equivalents` | Component | Blood-cell donor | O− |
| RC2 (`red_cells_double`) | `centre_opt_in` (CNF-04) | B I P S L R | `donation_type.red_cells_double.max_volume_ml`; `eligibility.red_cells_double.*` (CNF-23); `clearance.cell_donor.*`; `interval.red_cells_double_to_*`, `cap.red_cells_double_per_year_count`, `cap.red_cell_equivalents` | Component | Blood-cell donor | O− |
| GRN (`granulocytes`) | `centre_opt_in` (CNF-04) | P M S L R | `donation_type.granulocytes.min_yield_x10e9_cells`; `clearance.cell_donor.*`; `interval.granulocytes_to_*`, `cap.granulocytes_per_year_count` | Component | Blood-cell donor | None |
| MCA (`multicomponent`) | `centre_opt_in` | L R | `donation_type.multicomponent.*`; `interval.multicomponent_rule` (CNF-11); each collected component's references | Component | Blood-cell donor (proposed) | None |
| AUT (`autologous`) | `centre_opt_in`, `hospital_blood_department` sites only | R | `interval.autologous_counts_as` (CNF-13); volume per the hospital's surgical plan | None (fixed) | Autologous (Law 402-II Art. 8) | None |

### 7.3 Requestable components

| Code | Serving types (ticked by default unless marked) | Group proposal | "K-negative required" | Perishable | Conversion | Products |
|---|---|---|---|---|---|---|
| `red_cells` | WB, RC1, RC2; MCA by staff | [01 §10.1], all ticked | Offered | No | `matching.red_cells.units_per_donation_count`; RC2 per BR-18 | P-RBC, P-RBC-WSH, P-RBC-FRZ |
| `whole_blood` | WB | [01 §10.1], all ticked | Offered | No | `matching.whole_blood.units_per_donation_count` | P-WB |
| `plasma` | PL, WB; MCA by staff | [01 §10.2], both RhD | Not offered | No | `matching.plasma.units_per_donation_count` | P-FFP |
| `platelets` | PLT; WB unticked, "for pooled platelets" (BR-13); MCA by staff | [01 §10.3] first choice ticked, alternatives unticked | Not offered | Yes | `matching.platelets.units_per_donation_count` | P-PLT |
| `cryoprecipitate` | WB, PL | [01 §10.2] (CNF-51) | Not offered | No | `matching.cryoprecipitate.units_per_donation_count` | P-CRYO |
| `granulocytes` | GRN | Own group ticked, other [01 §10.1] groups unticked (CNF-51) | Offered (proposed) | Yes | `matching.granulocytes.units_per_donation_count` | P-GRN |

Scope value `unspecified`: a request component before approval only (BR-13).

### 7.4 Product seed

Names are working terms [00 §1.4]. Storage conditions are the rows of [01 §11], summarised here in words without values; storage values and shelf lives await CNF-52.

| Code | Name (uz-Latn / ru) | Component | Comes from | Storage row [01 §11] and shelf life | Per group | Quarantine | Irradiation |
|---|---|---|---|---|---|---|---|
| P-RBC | Red cells (eritrotsit massasi (research) / эритроцитная масса) | `red_cells` | WB, RC1, RC2, MCA | Refrigerated; variants CPD `shelf_life.red_cells_cpd_days`, CPDA-1 `shelf_life.red_cells_cpda1_days`, additive solution `shelf_life.red_cells_additive_days`, unknown (shortest) | Yes | No | Optional |
| P-RBC-WSH | Washed red cells (yuvilgan eritrotsitlar / отмытые эритроциты) | `red_cells` | P-RBC | Refrigerated; `shelf_life.red_cells_open_system_hours` from washing | Yes | No | Optional |
| P-RBC-FRZ | Frozen red cells (muzlatilgan eritrotsitlar (research) / замороженные эритроциты) | `red_cells` | P-RBC | Frozen; `shelf_life.red_cells_frozen_years`; after thawing `shelf_life.red_cells_open_system_hours` (proposed) | Yes | No | Optional |
| P-WB | Whole blood (yaxlit qon (research) / цельная кровь) | `whole_blood` | WB | Refrigerated; `shelf_life.whole_blood_cpda1_days` | Yes | No | Optional |
| P-PLT | Platelets (trombotsitlar / тромбоциты) | `platelets` | PLT, MCA; WB when pooled | Room temperature with agitation; `shelf_life.platelets_days`, or `shelf_life.platelets_extended_days` with pathogen reduction or bacterial screening | Yes | No | Optional |
| P-FFP | Fresh frozen plasma (qon plazmasi / свежезамороженная плазма) | `plasma` | WB, PL, MCA | Frozen (`quarantine.plasma.storage_max_c` [01 §9.2]); `shelf_life.plasma_frozen_months`; after thawing `shelf_life.plasma_thawed_room_hours` or `shelf_life.plasma_thawed_fridge_hours`, never refrozen | Yes | BR-15 | Not applicable |
| P-CRYO | Cryoprecipitate (krioprecipitat / криопреципитат) | `cryoprecipitate` | P-FFP | Frozen; `shelf_life.cryoprecipitate_months` | Yes | As its plasma (proposed) | Not applicable |
| P-GRN | Granulocytes (granulotsitlar / гранулоциты) | `granulocytes` | GRN | Room temperature without agitation; `shelf_life.granulocytes_hours` | Yes | No | Required where the centre irradiates (R, UK; open question 4) |
| P-ALB | Albumin (albumin / альбумин) | None: plasma-derived medicinal product | Production enterprise | Manufacturer's label date | No | No | Not applicable |
| P-IG | Immunoglobulin (immunoglobulin / иммуноглобулин) | None: plasma-derived medicinal product | Production enterprise | Manufacturer's label date | No | No | Not applicable |

### 7.5 Blood-group value sets and synonyms

| Code | ABO, RhD | Notation (LOC-01 BR-16) | Synonyms accepted (examples) |
|---|---|---|---|
| `o_neg` | O, negative | O(I) Rh−; ru and uz-Cyrl 0(I) Rh− | O−, 0-, О(I) Rh- (Cyrillic О), I−, O negative, "birinchi manfiy", "первая отрицательная" |
| `o_pos` | O, positive | O(I) Rh+ | O+, 0+, I+, O pos, "birinchi musbat", "первая положительная" |
| `a_neg` | A, negative | A(II) Rh− | A−, А(II) (Cyrillic А), II−, "ikkinchi manfiy", "вторая отрицательная" |
| `a_pos` | A, positive | A(II) Rh+ | A+, II+, "ikkinchi musbat", "вторая положительная" |
| `b_neg` | B, negative | B(III) Rh− | B−, В(III) (Cyrillic В), III−, "uchinchi manfiy", "третья отрицательная" |
| `b_pos` | B, positive | B(III) Rh+ | B+, III+, "uchinchi musbat", "третья положительная" |
| `ab_neg` | AB, negative | AB(IV) Rh− | AB−, АВ(IV) (Cyrillic), IV−, "to'rtinchi manfiy", "четвёртая отрицательная" |
| `ab_pos` | AB, positive | AB(IV) Rh+ | AB+, IV+, "to'rtinchi musbat", "четвёртая положительная" |

- Scope values: `any`, for requests, cases and shortage appeals; `unspecified`, for a request component before approval.
- Person values: ABO `unknown` and RhD `unknown`, independently. For donors weak D, partial D and "Du" map to positive; for patients they give "not known" (BR-30). A1 and A2 map to A; A1B and A2B map to AB; Bombay or Oh maps to unknown (BR-21).
- Confirmation levels [01 §8.4]: `self_declared`, `express_typed` and `lab_confirmed` for ABO and RhD; `lab_confirmed` and `phenotype_established` for antigens.
- Antigens: RH2 (C), RH3 (E), RH4 (c), RH5 (e) and KEL1 (K), each `positive`, `negative` or `unknown`. The ISBT names are recalled terminology, for the RBTC to confirm under CNF-45. The Uzbek ordinal and Rh words are working forms for LOC-03 review.

### 7.6 Donor bases, programme flags and practice tags

| Code | Kind | Meaning | Source | Use |
|---|---|---|---|---|
| `free` | Basis | Donation without payment; meals and paid days off are guarantees, not payment | Law 402-II Arts. 8, 17; Regulation 2556 Arts. 2, 22 | Ledger basis (SHD-05); also AUT (BR-10) |
| `paid` | Basis | Donation for a fee ("active" in Regulation 2556 Art. 1) | Law 402-II Art. 8; Regulation 2556 Art. 1 | Ledger basis with the paid chip (`OD-03`) |
| `immune` | Programme flag | Immune plasma: antibodies after immunisation with a toxoid such as staphylococcal toxoid (working definition) | Regulation 2556 Arts. 11, 34, 38, 39 | PL records (DEF-10, V1) |
| `isoimmune` | Programme flag | Isoimmune plasma: anti-erythrocyte antibodies after Rh immunisation or sensitisation by pregnancy (working definition) | Regulation 2556 Arts. 11, 34, 38, 39 | PL records (DEF-10, V1) |
| `reserve` | Practice tag, inactive | Seen in research; absent from the current text of Regulation 2556 | CNF-05 | Imported records only |

### 7.7 Product-quality reason codes (used from V1)

| Code | Meaning | Used by |
|---|---|---|
| `expired` | Shelf life or label date passed | STK-04 |
| `container_damage` | Bag broken or leaking, or seal faulty | STK-04 |
| `collection_fault` | Under-volume, clotted or wrong anticoagulant ratio | STK-04 |
| `visual_quality` | Haemolysis, lipaemia, discoloration or clots on inspection | STK-04 |
| `storage_excursion` | Temperature or agitation out of range | STK-04 |
| `laboratory_result` | Units not cleared by laboratory [02 §7.3] | STK-04, DEF-02 |
| `quarantine_not_released` | Plasma neither released nor fractionated by `quarantine.plasma.decision_deadline_days` | STK-04, DEF-04 |
| `lookback_withdrawal` | Pulled by a look-back case | STK-05, DEF-07 |
| `other` | A note of 10 to 300 characters is required | All |

### 7.8 Values stored by readers

Catalogue attributes are the columns of sections 7.1 to 7.7, classed by CFG-03 BR-6; flag M exists only with P. Reader features store these values about catalogue use:

| Field | Type | Required | Validation / allowed values | Notes (PII, visibility) |
|---|---|---|---|---|
| Entry code and version | Code; integer | Yes, on every record citing an entry | In force at the event time (BR-3) | Visible wherever the record is |
| Original text of an unmapped value | Text up to 100 characters; longer text truncated with a marker | When `unknown` came from text | Kept only on the owning record | A person's group text is health data; staff of the owning centre only (BR-21, BR-30) |
| Conversion snapshot | Component; quota (integer of at least 1); yield; version; proposed target; set target; override flag; reason of 10 to 300 characters | Replacement requests and cases | BR-16 | Targets visible to the requester; reason staff only |
| Group proposal snapshot | Group codes with ticks; source table; version; ticked serving types; "K-negative required"; widening reason | Group-specific requests | BR-13, BR-23, BR-24 | Staff only; the public card shows only the groups needed |
| Staff-entered credited units | Integer from 1 to `matching.max_units_per_donation_count`; reason | Split or under-collected credits | BR-18 | Staff only |

Lookups: the RUL-01 profile, LOC-03 locales, LOC-01 notation seeds, CTR-05 facility types and ONB-03 site kinds.

## 8. Edge cases and error handling

| # | Scenario | Expected behaviour / business handling |
|---|---|---|
| E-1 | Collected at 23:58, recorded at 00:10 after a midnight version change | The 23:58 version applies (BR-3) |
| E-2 | Offline (SCH-07, V1) or paper record entered after the type closed | Accepted with the original time's version and marked offline or "entered from paper"; credits and messages follow the confirmed record ([00 §5.3] DP-8) |
| E-3 | Desk records PLT live at a site where it is not enabled | Refused: "Platelet apheresis is not enabled at this site. Ask your centre administrator." (BR-6) |
| E-4 | Centre disables PL at a site with plasma bookings | New PL actions, recording included, stop; bookings stay and are listed for the `centre_admin`, who acts through SCH-04 (`appointment.cancelled_by_centre`) (BR-6) |
| E-5 | RC1 becomes `not_offered` with future RC1 bookings | No new booking, intent, pledge or recording from the date; plans stay and CFG-03 BR-16 tasks the centres; records keep RC1; self-reports of RC1 donations made elsewhere stay possible (BR-27) |
| E-6 | A private plasma centre under the `OD-04` default | Its CTR-05 row decides which types it collects; PL is recordable but never booked, planned, pledged or listed (BR-6) |
| E-7 | Female donor at a site offering RC2 | RC2 hidden in booking; an L1 stop at the desk (BR-9) |
| E-8 | Donor tries to self-report an autologous donation | Not offered; the form says it does not count (BR-10) |
| E-9 | Legacy "АВ(IV) Rh отр.", "0(I)Rh+", or "B" typed as Cyrillic В | `ab_neg`, `o_pos`, and ABO B with RhD unknown; never a Latin V (BR-21) |
| E-10 | Legacy "Bombay", "Oh", "A weak" or blank | Unknown with the original text for staff, listed for review in DNR-07; never O (BR-21) |
| E-11 | A donor's legacy record says "Weak D" or "Du" | RhD positive ([01 §8.2] R-13) (BR-19) |
| E-12 | A certificate or import says "erythrocytes" or "eritrotsitaferez" only | Type unresolved; the verifier chooses RC1 or RC2 (DNR-08, GMA-08); the record cannot be verified and counts nowhere before (BR-25) |
| E-13 | Group-specific request without a patient group | No proposal; the centre moderator sets groups or makes it a replacement request (BR-23) |
| E-14 | RhD-negative red-cell request widened to RhD-positive donors | Reason and the stronger warning required; audited (BR-23) |
| E-15 | "K-negative required" looked for on plasma or platelets | Not offered (BR-24) |
| E-16 | Self-declared or unknown donors for a group-specific request | Self-declared reached with the M-03 warning; unknown not reached (BR-20) |
| E-17 | Platelets for an RhD-negative girl | ABO first choice ticked with both RhD; the RhD-negative hint shown; unticking RhD-positive groups is the centre moderator's choice (CNF-51) (BR-23) |
| E-18 | Platelet request at a centre with no PLT site | Warning before approval; transfer (TRS-02), or WB ticked for pooled platelets (BR-13) |
| E-19 | Quota in adult platelet doses at a centre that pools whole blood | Replacement case: the seed converts one donor per dose and the centre moderator may set the target with a reason; group-specific request: WB ticked for pooled platelets, target in donors (BR-13, BR-16; open question 1) |
| E-20 | One apheresis split into two platelet doses | Staff credit two units with a reason; more than `matching.max_units_per_donation_count` is refused (BR-18) |
| E-21 | RC2 credited to a red-cell case with one unit left | The case settles one unit over its quota [02 §5.1] (BR-18) |
| E-22 | Under-collected donation credited to a case | No units unless staff credit them with a reason (BR-18) |
| E-23 | Conversion changes while a request is live | Live target unchanged; both versions in history (BR-16) |
| E-24 | P-RBC with an unknown preservative | Shortest red-cell shelf life until a label date is recorded (BR-14) |
| E-25 | Plasma from whole blood not recorded for clinical use | Not quarantined (`quarantine.plasma.source_donations`) (BR-15) |
| E-26 | MCA (platelets and plasma) credited to a platelet case | One donation, one count; the platelet yield (BR-11, BR-18) |
| E-27 | Paper register says "faol donor" or "zaxira donor" | Basis paid; "reserve" only on imports (BR-25) |
| E-28 | New entry without an English name, or a uz-Latn short name with a character that has no GSM-7 form after LOC-01 BR-11 conversion, or longer than 20 characters | Approval refused, naming the field; "oʻ" passes because SMS shows it as "o'" (BR-28) |
| E-29 | Reuse of a closed code | Refused (BR-1) |
| E-30 | Legacy import or self-report dated years before launch | Validates against the seed, which has no lower date bound (BR-5) |
| E-31 | Conversion version changes between submission and approval | Approval uses the new version; the requester sees donors needed only after approval (BR-3, BR-16) |
| E-32 | Component closed while a request is pending moderation | The request keeps it and may be approved; new requests cannot pick it (BR-27) |
| E-33 | Requester picks "Not sure" | `unspecified` stored; no proposal or target; approval blocked until the centre moderator sets the component; the family sees "The centre will confirm how many donors are needed" (BR-13) |
| E-34 | Patient group typed "A" only, or "weak D", "partial D" or "Du" | Stored "not known" with the text for the centre moderator only; nothing RhD-positive is proposed from it (BR-30) |
| E-35 | Conflicting text ("A+ manfiy") or a group typed in Uzbek Cyrillic | Conflict: unknown with the text for staff; Cyrillic: transliterated (LOC-02), then matched (BR-21) |
| E-36 | Donor with ABO A and RhD unknown | Fits a list holding both A− and A+ (plasma); not one holding only A− (BR-19) |
| E-37 | MCA collects plasma for clinical use | Quarantined as plasma apheresis until the RBTC decides (BR-15; open question 8) |
| E-38 | Washed red cells recorded with a date but no time | Expiry estimate runs from 00:00 of that date (BR-14) |
| E-39 | Albumin in stock; a source lists "cryoprecipitate/albumin" by group (qonber.uz) | P-ALB has no group and no need level; group counts go to P-CRYO (BR-14) |
| E-40 | Case with need profile "platelets" and a WB donor | Refused for the case with the reason; the donation stays ordinary (BR-18) |
| E-41 | Case settles through an RC2 before its request reaches its donor target | The request ends `request.closed` with `case_settled`; open pledges released [02 §5.1] (BR-18) |
| E-42 | Hospital blood department of a regional station whose two CTR-05 rows differ | The stricter row applies (BR-6) |
| E-43 | Self-declared AB donor opens the PL card | Generic line only, "Especially helpful for AB donors" (BR-12) |
| E-44 | GRN pledge on a non-granulocyte request; "K-negative required" on a replacement request | Neither offered (BR-8, BR-24) |
| E-45 | Centre moderator adds A donors to an O red-cell request | Reason and warning required; audited (BR-23) |
| E-46 | Catalogue cannot be read | Donor surfaces: "Lists could not load. Try again.", nothing saved; staff: last loaded version, "not saved" until confirmed (BR-31) |
| E-47 | A form shows a type, and before the save the site disables it or a change applying on approval removes it | "This is no longer possible" with the current list ([02 R-4]); nothing is saved (BR-3) |
| E-48 | Back-entry of a PLT collection at a site where PLT was disabled after the event, or of a type withdrawn before it | Stored with the event's version (the last one, if the type had closed), marked "entered from paper" and flagged to the `centre_admin` (BR-6) |
| E-49 | Donor arrives for a booking of a type withdrawn since booking | Screened as usual; the type cannot be recorded; the physician chooses an offered type or no collection (BR-27) |
| E-50 | Unmapped import string that may hold a name | Listed in CFG-03 only at 30 characters or fewer and in three or more records; otherwise only in the importing centre's review (BR-21) |
| E-51 | Booking for a type approved from a future date | Offered for visit dates on or after available-from; refused for earlier dates (BR-3, BR-6) |

**Degraded connection and paper fallback** ([00 §5.3]; desk and moderation screens depend on the catalogue):

| Step | Degraded | Offline or platform unavailable | Paper fallback | Back-entry and reconciliation |
|---|---|---|---|---|
| Choose a type, basis or group at the desk | Lists from the last loaded version; nothing shows as saved until confirmed (DP-1) | Staff bot (ONB-06) shows the same codes and short names; otherwise paper | Daily donor log in Regulation 2556 terms (RPT-05), with the printed CFG-03 code card showing version and date | Paper terms mapped through BR-21 and BR-25 with the original date's version (BR-3); enablement failures only flag (BR-6) |
| Approve a request with its proposal and target (MOD-01) | Panel from the last loaded version | Staff bot (ONB-06) shows groups, serving types and target as text; "Approve" accepts them unchanged; changes wait for the portal (proposed) | None: moderation never runs on paper; urgent requests escalate on the MOD-07 timers (DP-10) | Not applicable |
| Count stock by product | As the first row | Not recorded | The centre's stock register | Entered with the original count time; expiry estimated by BR-14 |

## 9. Notifications and integrations

SHD-03 sends no message of its own; CFG-03 sends the catalogue-change notices and Tasks. Catalogue content inside other features' messages follows [00 §5.1]:

| Content | Carried in | Class | T or B | Rule |
|---|---|---|---|---|
| Component and groups needed | Request alerts (RSP-05); regional posts (NTF-06, V1) | `personal`; posts `public` | B (urgent request alerts) | Groups needed only, never the patient's identity or group; SMS uses the hyphen notation of LOC-01 BR-16 |
| Type short name | Booking, intent and pledge confirmations and reminders (APT-02, APT-04, APT-07, RSP-03) | `personal` | T | GSM-7 form in SMS (BR-28; LOC-01 BR-11) |
| A person's own group, level, Kell or antigens | Never in bot, SMS, email or voice bodies | `health` | — | Authenticated screens only ([00 §2.12 Health data]; DPR-01 BR-24) |
| A patient's group | Never in any message | — | — | Public cards show only the groups needed (BR-30; PRV-05) |
| Product and place | Impact messages (LCY-04, V1) | `personal` | B | Region, city or hospital, never a patient |
| Type withdrawn or disabled at a site | SCH-04 cancellations | `personal` | T | Coded centre reason (CFG-07) |
| New catalogue version in force | CFG-03 notice to `centre_admin` holders | `public` | T | CFG-03 section 9 |

**Calls:** RUL-01 (values and versions), LOC-01 (notation, SMS lettering), LOC-02 (Cyrillic names, transliteration of typed text), LOC-03 (locales), CTR-05, ONB-03 and ONB-05 (offer check). **Read by:** the features in Related, plus RUL-02, RUL-03, RUL-04, DPR-02, DPR-03, ONB-02, ONB-06, SCH-03, SCH-04, SCH-07 (V1), APT-07, ELG-01, PUB-02, PUB-03, MOD-03, RSP-05, TRS-02, DNR-01, DNR-09, DEF-02, DEF-06, DEF-07, STK-02, STK-05, GAM-02, GAM-03, GAM-05, GAM-07, GMA-01, NTF-05, OUT-01, OUT-03, RPT-01, RPT-04, RPT-05 and CFG-02.

## 10. Permissions and privacy

- Rights follow [00 §4.6 M50] (section 3). Medical values change only after the sign-off named in [01 §17], and nobody approves their own change [00 §4.7 SG-3]. Names, descriptions and notation are public: every surface may read them, guests included.
- The catalogue holds no personal data; staff identities on changes belong to CFG-03. Operator of the catalogue: the platform, under the `OD-14` default.
- A person's values in these sets are health data: a donor's group and confirmation level, Kell and antigens [00 §2.12 Health data] are special data under Personal Data Law ZRU-547 (2019) Art. 25 and are covered by medical secrecy under Health Law 265-I Art. 45.
  - DPR-01, DNR-03 and DEF-02 store them under the PRV-01 consents (`OD-09` default); under the `OD-14` default the recording centre operates centre-recorded values.
  - An optional self-declared group rides the ordinary-data consent, marked unconfirmed [00 §2.12 Ordinary-data consent].
  - A patient's group on a request is the patient's health data. REQ-01 holds it under the PRV-05 attestation and consent; it is published only as the groups needed, and BR-30's original text is shown to the centre moderator only.
- An unmapped original text (BR-21) is health data when it is a person's group: it stays on the owning record, under that record's legal basis and retention, visible to staff of the owning centre only. The CFG-03 list holds only detached strings and counts.
- Retention: versions are kept at least as long as any record that cites them and never less than the donor-record retention of Regulation 2556 Art. 17 (CFG-03 section 10); entries are never deleted (BR-1).
- Audit (PRV-03): catalogue changes in CFG-03; target overrides, serving-type ticks, widened proposals, "K-negative required" and staff-entered credited units in MOD-01, MOD-02 and MOD-06, each with the catalogue version; back-entries flagged under BR-6. Reads of public reference data are not audited.

## 11. Localization and regional notes

- Names are entered in uz-Latn with the official characters [03 §8], ru and en. LOC-02 derives uz-Cyrl for review, and Karakalpak arrives with LOC-04 (V1). Final strings pass LOC-03 and, from V1, CFG-04.
- Working terms [00 §1.4], [00 §2.3]:
  - yaxlit qon (research) / цельная кровь;
  - plazmaferez / плазмаферез;
  - trombotsitaferez / тромбоцитаферез;
  - eritrotsitaferez / эритроцитаферез;
  - granulotsitaferez / гранулоцитаферез;
  - autodonorlik (legal) / аутодонорство;
  - beg'araz (legal) / безвозмездная;
  - pulli (legal) / платная.
- Notation follows LOC-01 BR-16: "O(I) Rh−" in uz-Latn and en, "0(I) Rh−" in ru and uz-Cyrl, compact "O(I)−" in lists, an ASCII hyphen in SMS and words for screen readers.
- Synonyms cover Latin and Cyrillic look-alikes, the digit 0, Uzbek Cyrillic through LOC-02, Roman numerals, ordinal words ("birinchi guruh", "первая группа"), Rh words ("musbat", "manfiy", "положительный", "отрицательный") and English forms ("O negative").
- Low literacy: each group button shows the Roman numeral and the words beside the letters, "I don't know" is the default, and the component picker uses plain hints rather than clinical names.
- Dates and times follow [03 §9]: DD.MM.YYYY, Asia/Tashkent; volumes are in mL.
- Product names follow the terms centres already publish on qonber.uz (eritrotsit massasi, muzlatilgan eritrotsitlar, krioprecipitat; research).

## 12. Analytics and success metrics

- **Events:**
  - `catalogue.version_applied` (entry, version, date);
  - `catalogue.value_refused` (feature, reason);
  - `catalogue.value_unmapped` (source feature, kind: no match, conflict, Bombay, patient weak D or partial group; never the text);
  - `catalogue.offer_blocked` (type, site, failed condition);
  - `catalogue.backentry_flagged` (type, site, failed condition);
  - `conversion.target_proposed` and `conversion.target_overridden` (component, units, proposed, set, reason code);
  - `proposal.widened` (component, beyond table or RhD).
- **KPIs:**
  - G1 to G5;
  - unmapped share per import batch below 2%;
  - overridden conversion targets per centre and component, with an `OD-08` review when the share stays above 20% for three months;
  - zero RhD-positive proposals generated from a patient's weak-D or partial text;
  - median days from an RBTC sign-off or decree to the version in force.

## 13. Acceptance criteria

| # | Covers | Given | When | Then |
|---|---|---|---|---|
| AC-1 | BR-1, E-29 | Any booking, request, stock line or ledger record | A feature submits a value that is not a code in force, or reuses a closed code | Refused with "Choose from the list"; nothing stored |
| AC-2 | BR-2 | PL references `donation_type.plasma.max_volume_ml` | RUL-01 publishes a new value | DNR-04 uses it from its date, with no catalogue edit |
| AC-3 | BR-3, E-1, E-47 | A version change at 00:00 on 01.03.2027; PL enabled at site S | A donation collected at 23:58 on 28.02.2027 is recorded at 00:10; a donor opens a PL booking form at S at 09:58, the `centre_admin` disables PL at S at 10:00 and the donor submits at 10:01 | The earlier version validates the donation and is stored; the booking is refused with "This is no longer possible" and the current list |
| AC-4 | BR-3, E-2 | A paper or offline (V1) record | It is entered after its type closed | Accepted with its original time's version and marked; credits follow the confirmed record |
| AC-5 | BR-4 | A `platform_admin` in CFG-03 | They try to add a donation type, requestable component, compatibility table or Kell value | Not offered (needs a RUL-01 release); adding a product variant or antigen is offered |
| AC-6 | BR-5, E-30 | Launch; a legacy WB record dated 12.03.2015 and a PL self-report dated 2019 | The catalogue loads; both records are validated | Every section 7 row is version 1, source "seed", with its status and CNF row; both records validate against it and neither returns "not available" |
| AC-7 | BR-6, E-3, E-4 | Site S with PL `centre_opt_in` and not enabled | A donor books at S, or the desk records PL there live | PL absent and recording refused; after enabling, PL is offered at once; after disabling, PL bookings stay, are listed for the centre and PL can no longer be recorded at S |
| AC-8 | BR-6, E-6, E-42 | A private plasma centre under the `OD-04` default; a `hospital_blood_department` site whose department row forbids PLT while its centre's row allows it | PL and PLT are looked up | At the private centre PL is recordable but never bookable, plannable, pledgeable or listed; at the department PLT is not offered |
| AC-9 | BR-7 | REQ-01, APT-02 and RSP-03 | A request, a booking and a pledge are saved | The request has a component and no type; the booking has a type and no component; the pledge names a ticked serving type |
| AC-10 | BR-8, E-44 | GRN and MCA enabled at S | A donor views S, then tries to pledge GRN on a red-cell request | Both listed as "Arranged by the centre", not bookable or plannable; the GRN pledge is refused because GRN pledges exist only on granulocyte requests; PL, PLT and GRN pledges may hold several visits |
| AC-11 | BR-9, E-7 | A female donor | She books at a site offering RC2, or the desk tries RC2 | RC2 hidden; recording refused as an L1 stop |
| AC-12 | BR-10, E-8 | AUT | Any donor, public, request, pledge, stock or self-report surface loads; a collection point and a `hospital_blood_department` site try to record it | AUT absent everywhere donor-facing; refused at the collection point; recorded at the department with basis `free` and family "none", counting nowhere |
| AC-13 | BR-11, E-26 | An MCA collecting platelets and plasma | DNR-04 records it | The three MCA maxima apply; one record; `interval.multicomponent_rule` applies; each counter adds one |
| AC-14 | BR-12, E-43 | PL ideal groups AB−, AB+ | Lab-confirmed A+, express-typed AB− and self-declared AB+ donors open PL | All can book; only the AB− donor sees "Especially helpful for your group"; the self-declared donor sees "Especially helpful for AB donors"; matching unchanged |
| AC-15 | BR-13, E-18 | Centre X offers PLT at one site; centre Y offers none | Group-specific platelet requests are approved at each | X reaches PLT-capable donors only; Y warns before approval; a replacement request at X is served by every donor-bookable type X's site offers |
| AC-16 | BR-14, E-24 | P-RBC line, unknown variant, no label date | It is counted | Expiry uses the shortest red-cell parameter; a recorded label date replaces it |
| AC-17 | BR-15, E-25 | `quarantine.plasma.enabled` true | P-FFP comes from a PL donation and from a WB donation not recorded for clinical plasma | Only the first sets `donation_processing.plasma_held`; platelet and granulocyte shortage appeals need an end time |
| AC-18 | BR-16 | Red-cell replacement case, quota 3 units, seed values | The request is submitted and approved | The panel shows "3 units ÷ 1 unit per donor = 3 donors"; the family sees "3 donors needed"; the snapshot of section 7.8 is stored |
| AC-19 | BR-16, E-23 | An approved replacement request with target 3 under conversion version 1 | Version 2 activates; later the centre moderator lowers the target to 2 | Version 2 leaves the target at 3; the lowering returns the request to `request.pending_moderation`, with override, reason and version 1 stored |
| AC-20 | BR-17 | Verified free WB, PL, PLT, RC1, RC2, GRN, MCA and AUT records, and a paid PL | GAM-06 counts | WB toward `recognition.faxriy.whole_blood_count`; the six apheresis types toward `recognition.faxriy.component_count`; AUT and the paid PL toward neither |
| AC-21 | BR-17 | A family change approved in CFG-03, effective 01.06.2027 | It takes effect | Records collected from 01.06.2027 recompute ([02 §7.5] C-7); earlier records keep their family; SHD-03 sends no message |
| AC-22 | BR-18, E-21, E-22 | A red-cell case, quota 3 | An RC2, a WB and an under-collected WB donation are credited | Units become 2, then 3, and the case is `replacement_case.settled`; the under-collected one adds none unless staff credit it with a reason |
| AC-23 | BR-18, E-20 | A platelet case; one apheresis split into two doses | Staff credit two units with a reason, then try four | Two units are added; four is refused above `matching.max_units_per_donation_count` |
| AC-24 | BR-19, E-11 | A donor import with "A2 Rh+", "Du" and "weak D" | It is mapped | A and positive; Kell stays unknown |
| AC-25 | BR-19 | A donor profile and a request form | "Any" is saved as a person's group, or a group with unknown RhD as a patient's group | "Any" is refused for the person; the patient's group is stored as "not known" (BR-30); "any" exists only as a request scope |
| AC-26 | BR-20, E-16 | O− donors at lab-confirmed, express-typed and self-declared levels, and one of unknown group | A group-specific O− request is matched | That order, the self-declared one with a warning; the unknown one not reached; only the lab-confirmed one may get group badges and the certificate |
| AC-27 | BR-21, E-9 | "0(I) Rh-", "О(I) rh–" (Cyrillic О, en dash), "I gruppa manfiy", "первая отрицательная", "O negative", "АВ(IV) отр." | They are normalised | The first five map to `o_neg`, the last to `ab_neg` |
| AC-28 | BR-21, E-10, E-50 | An import where "Bombay" appears in 5 records, "X guruh" in 4 and "Karimova A. B+?" in 1 | It is mapped | All give unknown with the text visible to staff only; "Bombay" is never O and, being a seeded mapping, is not listed; "X guruh" is listed in CFG-03 with count 4; the third is not listed and stays in the importing centre's review |
| AC-29 | BR-22 | Any donor or public list of types, components or groups | It renders | BR-22 order holds; AUT never appears |
| AC-30 | BR-23, E-13, E-17 | A− red cells; A plasma; B platelets; O− platelets for a girl; O+ granulocytes; red cells with no group | Each request is submitted | A−, O− ticked; A and AB, both RhD, ticked; B ticked, AB and O unticked with the O low-titre label; O ticked with both RhD and the RhD-negative hint shown; O+ ticked and O− unticked; no proposal |
| AC-31 | BR-23, E-14, E-45 | An O− red-cell proposal and an O+ one | The centre moderator adds O+ to the first and A+ to the second | Both need a reason; the first shows the RhD warning, the second the beyond-table warning; overrides stored and audited |
| AC-32 | BR-24, E-15, E-44 | A plasma request, a replacement request and a group-specific red-cell request | "K-negative required" is looked for | Absent on the first two; on the third only the centre moderator can set it, and it limits matching to laboratory K-negative donors, phenotype established first |
| AC-33 | BR-25, E-27 | A free donation with a meal allowance; paper "faol donor"; an import tagged "reserve" | They are recorded | Free; paid; "reserve" kept on the import but not selectable for new records; no "replacement" basis exists |
| AC-34 | BR-26 | PL with the `isoimmune` flag, RC2, MCA and AUT records; a donor checked in as a plasma donor who gives WB | RPT-05 prints the register | Plasma donor (isoimmune); blood-cell donor; blood-cell donor; autologous; the WB record shows whole-blood donor |
| AC-35 | BR-27, E-5, E-49 | RC1 `not_offered` from a date, with 5 future RC1 bookings | The date arrives; one booked donor comes anyway | No new RC1 bookings, intents, pledges or recordings; the bookings stay until the centre acts through SCH-04; the donor is screened and RC1 is not recordable; history shows "(no longer offered)"; an RC1 self-report from abroad is still accepted |
| AC-36 | BR-28, E-28 | A new product without an English name; one whose uz-Latn short name holds a Cyrillic letter; one of 21 characters; one with "oʻ" | Each is submitted | The first three are refused, naming the field; the fourth passes and SMS shows "o'" |
| AC-37 | BR-29 | A unit discarded (V1) | Staff pick a reason | Only section 7.7 codes are offered; none reaches donor or requester screens |
| AC-38 | BR-3, BR-16, E-31 | A replacement request submitted under conversion version 1; version 2 activates before approval | The centre moderator approves; later the case quota rises by 1 | The proposal refreshes; version 2 is stored; the quota change converts with version 2 |
| AC-39 | BR-13, E-33 | A requester picks "Not sure" | The request is submitted and opened by the centre moderator | `unspecified` stored; no proposal or target; "Approve" disabled until a component is set; the family sees "The centre will confirm how many donors are needed" |
| AC-40 | BR-30, E-34 | A red-cell request whose patient group is typed "A", "weak D" or "Du" | It is submitted | Stored "not known"; the text is shown to the centre moderator only; no proposal; the same "Du" in a donor import still maps to RhD-positive |
| AC-41 | BR-21, E-35 | "A+ manfiy" and a group typed in Uzbek Cyrillic | They are normalised | The first is unknown with the text kept for staff; the second is transliterated and mapped |
| AC-42 | BR-19, E-36 | A donor with ABO A and RhD unknown | Matched against an A plasma request (A−, A+, AB−, AB+ accepted) and an A− red-cell request (O−, A−) | Fits the first, not the second |
| AC-43 | BR-15, E-37 | `quarantine.plasma.enabled` true; an MCA collecting plasma for clinical use | It is recorded | `donation_processing.plasma_held` is set as for plasma apheresis |
| AC-44 | BR-14, E-38, E-39 | P-RBC-WSH recorded with a washing date and no time; P-ALB counted; a stock source with "cryoprecipitate/albumin" by group | They are counted | Washed-cell expiry runs from 00:00 of that date; P-ALB has no group and feeds no need level; group counts go to P-CRYO |
| AC-45 | BR-18, E-40, E-41 | A case with need profile "platelets"; separately a red-cell case, quota 3, linked to a request with target 3 | A WB donor is credited to the first; an RC2 and a WB are credited to the second | The first credit is refused with the reason and stays an ordinary donation; the second case settles after two donors and its request ends `request.closed` with `case_settled` |
| AC-46 | BR-6, E-48 | PLT disabled at site S on 10.03 | A paper PLT collection of 08.03 is back-entered on 11.03 | Accepted with its 08.03 version, marked "entered from paper" and flagged to the `centre_admin` |
| AC-47 | BR-31, E-46 | The catalogue cannot be read | A donor opens booking; a registrar records a donation | The donor sees "Lists could not load. Try again." and nothing is saved; the registrar works from the last loaded version, shown "not saved" until confirmed |
| AC-48 | BR-25, E-12 | A certificate claim reading "eritrotsitaferez" | The evidence reviewer opens it in GMA-08 | Type unresolved; verification is blocked until RC1 or RC2 is chosen; nothing counts before |
| AC-49 | BR-13, E-19 | A centre without PLT that pools platelets | Its centre moderator approves a group-specific platelet request | "Whole-blood donors for pooled platelets" can be ticked; the target is set in donors with a reason; WB pledges are then accepted |
| AC-50 | BR-27, E-32 | A pending plasma request; plasma closes the next day | The centre moderator approves it after the closure | Approval succeeds with the component kept; a new plasma request is refused |
| AC-51 | BR-3, BR-6, E-51 | RC1 `not_offered`, with a change back to `centre_opt_in` approved from 01.04.2027; RC1 enabled at site S | A donor books RC1 at S on 20.03.2027 for 25.03 and for 05.04 | 25.03 refused; 05.04 accepted; the card shows "From 01.04.2027" |
| AC-52 | Section 8 degraded rows | The desk computer offline; a request awaiting moderation | Staff use the staff bot, then paper; the centre moderator approves from the bot | The bot shows codes and short names; paper terms are mapped later with the original date's version; the bot approval stores the proposal unchanged |

## 14. Open questions

Open decisions and confirmations this PRD relies on [00 §5.5 RF-5]:

| Row | Behaviour that depends on it | Default assumed | Owner | How the PRD stays changeable |
|---|---|---|---|---|
| `OD-08` | Donors needed and units credited (BR-16, BR-18) | "Quota stored in units; per-component conversion from the catalogue; family sees donors needed" | Ministry / RBTC with hospitals | `matching.*` parameters; centre moderator override |
| `OD-03` | Paid basis (BR-17, BR-25) | "In the ledger, excluded from leaderboards and Faxriy counts, shown with a 'paid' chip" | Ministry / RBTC / product | Basis on every record; readers recompute |
| `OD-04` | Private plasma centres (BR-6) | "Profile only; no request moderation, public need indicator, appeals or donor recruitment unless licensed for it" | Ministry / RBTC | CTR-05 policy |
| `OD-09` | Consent under which group values are held (section 10) | "Tiered consent: ordinary data before the first visit, written or e-signed health-data consent at the desk or via OneID" | Legal / State Personalization Center | PRV-01 |
| `OD-10` | Plasma quarantine (BR-15) | "Rule-profile parameters seeded with the 120/150/170-day schedule until confirmed" | RBTC | `quarantine.plasma.*` |
| `OD-13` | Centres that record stock and processing in Bedonor (BR-14; section 5.2 step 9) | "Record system for stations without a BECS and for hospital blood departments; engagement layer elsewhere" | RBTC with each centre | Centre setting (ONB-05) |
| `OD-14` | Operators (section 10) | "Platform operates accounts, requests, pledges, recognition; centres operate medical records, deferrals, results; Telegram, SMS gateways, maps and OneID/MyID are processors" | Legal | Section 10 |
| CNF-01 to CNF-04, CNF-11, CNF-13, CNF-23 | Volumes, visit lengths, apheresis availability, MCA and AUT intervals, RC2 restrictions (BR-6, BR-9 to BR-11) | Defaults of [01 §17] | RBTC | Parameters; `centre_opt_in` |
| CNF-05 | "Reserve" and "replacement" (BR-25) | "Practice tags only; replacement is a case link" | Ministry of Health | Tag flag |
| CNF-45, CNF-50, CNF-51 | Antigens, weak D, subgroups, patient weak D; rare labels; proposals beyond red cells and K-negative granulocytes (BR-12, BR-19, BR-23, BR-24, BR-30) | As [01 §8.4, §10]; no frequency labels | RBTC | Seeds; [01 §10] tables |
| CNF-48, CNF-49 | Quarantine schedule and source donations, MCA included (BR-15) | Defaults of [01 §17] | RBTC | `quarantine.plasma.*` |
| CNF-52 | Storage and shelf lives (BR-14) | As [01 §11] | RBTC | `shelf_life.*` |
| CNF-54 | Recognition families (BR-17) | "Separate counters; cell apheresis counts as components; verified free donations abroad count; under-collected do not" | Ministry of Health | Family attribute, legal class |
| [03 U13] | Replacement accounting (BR-16, BR-18) | One credited donation replaces one unit | RBTC | Parameters and override |

Questions for the product owner:

| # | Question | Recommended default | Decision owner |
|---|---|---|---|
| 1 | How are platelet needs met and counted when a centre pools whole blood instead of collecting by apheresis? | WB as an unticked serving type that the centre moderator ticks; targets set by the moderator with a reason; a pooled conversion only after the RBTC confirms the practice | RBTC with hospitals |
| 2 | Do Uzbek hospitals still request whole blood, and should its proposal be ABO-identical rather than [01 §10.1]? | Keep `whole_blood` requestable with [01 §10.1] as M-02 says; add it to [00 §2.3 Component]; close it if the RBTC says it is not issued | RBTC; glossary owner |
| 3 | Which Regulation 2556 Art. 11 category does multicomponent apheresis belong to? | Blood-cell donor | Ministry of Health |
| 4 | Which components do Uzbek centres irradiate, and must granulocytes be irradiated? | Attribute recorded from V1; granulocytes "required where the centre irradiates" | RBTC |
| 5 | Register the `matching.*` parameters, `matching.max_units_per_donation_count` included, in [01 §2] and list the latter in CFG-03 BR-1 | Register as proposed (CFG-03 question 5) | Lead product manager with the RBTC |
| 6 | Which red-cell preservatives and platelet methods does each centre use? | `centre_inventory` picks the variant per stock line; unknown uses the shortest shelf life | RBTC with each centre |
| 7 | Is there a minimum volume per type below which a collection is under-collected? | None at MVP; staff choose the outcome in DNR-04; a `donation_type.<token>.min_volume_ml` parameter in [01 §2.2] if the RBTC sets one | RBTC |
| 8 | Does MCA plasma for clinical use join `quarantine.plasma.source_donations`? | Yes, treated as plasma apheresis (BR-15) | RBTC (CNF-49) |
| 9 | How are patients typed weak D or partial D treated in proposals? | "Not known"; the centre moderator decides (BR-30) | RBTC (CNF-45) |
| 10 | Are the working definitions of `immune` and `isoimmune` (section 7.6) right? | As written until DEF-10 (V1) | RBTC with DEF-10 |
| 11 | Should seeded catalogue entries have no lower date bound, unlike CFG-03 constants (CFG-03 BR-10)? | Yes (BR-5) | Lead product manager with CFG-03 |
