# Domain rules: Uzbekistan default rule profile

| Field | Value |
|---|---|
| Document | Foundations 01, Domain rules |
| Status | Draft for medical and legal review |
| Version | 0.1, 13 October 2026 |
| Owner | Lead product manager |
| Reviewers required | Republican Blood Transfusion Center (RBTC), Ministry of Health (MoH), legal |
| Cited by | Every PRD, in particular RUL-01..06, ELG-01..05, DEF-01..10, GAM-01..09, DNR-02..06, SHD-03, SHD-05, SHD-06, CFG-01..03, APT-02, APT-05, LCY-01, LCY-02, RSP-01, STK-04, DPR-05..07 |
| Related | Open decisions register (foundations 04), Feature inventory (foundations 05 and docs/research/00-feature-inventory.md) |

## How to use this document

This page is the single source for every medical, legal and recognition number Bedonor uses. A PRD never restates a value: it cites the parameter name and its section in the format of 00-glossary-and-roles.md §5.5 (for example `interval.whole_blood_to_whole_blood.male_months` [01 §3.3]) or the rule code and its section (for example deferral TD-07 [01 §5.2], question Q-11 [01 §7.3], rule R-INT-03 [01 §3.1]). Every value here is a default of the Uzbekistan rule profile that RUL-01 seeds and CFG-01/CFG-03 later edit with versions and effective dates, so a Ministry order changes a parameter, not a PRD. Each row names its source and a verification status, and every value that the Ministry of Health or the Republican Blood Transfusion Center still has to confirm carries a confirmation ID (CNF-nn) listed in §17; PRDs assume the stated default until the owner decides, and link the CNF row and, where one exists, the row of the open decisions register (OD-nn). The rules engine is advisory for donors and becomes authoritative only when a centre physician records a decision; nothing here is clinical guidance for staff beyond what the cited acts already say.

## 1. Conventions and sources

### 1.1 Source codes

| Code | Act or source | What it supplies | How it was checked |
|---|---|---|---|
| UZ-LAW | Law No. 402-II "On donation of blood and its components" (30.08.2002, amended to ZRU-1109 of 30.12.2025) | Age 18, free and paid donation, donor rights, frequency cap, days off, Faxriy donor reward | Arts. 2, 4–9, 17–21 read on lex.uz, 13.10.2026 |
| UZ-REG | MoH Regulation on the procedure for donating blood and its components (Order 423 of 16.12.2013, registered No. 2556 on 15.01.2014; amendments 2556-1 of 2016, 3313 of 2021, 2556-2 of 2022, 3831 of 06.05.2026) | Thresholds, volumes, intervals, tests, questionnaire (Appendix 1), deferral lists (Appendix 2), emergency care (Appendix 3), records | Full consolidated Uzbek text read on lex.uz, 13.10.2026 |
| UZ-RES202 | Cabinet of Ministers Resolution No. 202 of 23.07.2014 on the "O'zbekiston Respublikasi faxriy donori" badge (as amended by PP-348 and PP-19) | Faxriy donor thresholds, process, reward, rights | Uzbek and Russian texts read, 13.10.2026 |
| UZ-PP348 | Presidential Resolution PP-348 of 09.08.2022 | 15 BRV reward, regular-donor family entitlement, meal norm, Donor Week, donor app duties, two-stage testing from 2024 | Relevant items read, 13.10.2026 |
| UZ-PP19 | Presidential Resolution PP-19 of 20.01.2026 | Mandatory two-stage screening and SOPs from 01.10.2026, e-accounting from 01.03.2027, 2030 targets | Read, 13.10.2026 |
| UZ-LC | Labor Code ZRU-798 of 28.10.2022, Arts. 228 and 283 | Release from work, extra rest day, proof by blood-service certificate, leave at a convenient time for Faxriy donors | Read, 13.10.2026 |
| UZ-PRAC | Republican Blood Transfusion Center practice (qonber.uz, hematology.uz, interviews, nchpl.uz) | Standard volume, age practice, procedure times, preparation advice | Research reports only |
| UZ-HL / UZ-PDL | Health Law 265-I (Art. 45 confidentiality); Personal Data Law ZRU-547 | Confidentiality and consent constraints | Research reports only |
| RU-1166n | Russian MoH Order 1166n of 28.10.2020 | Reference interval matrix, deferral lists, laboratory algorithm, apheresis volumes | Appendices read on legalacts.ru, 13.10.2026 |
| RU-797 | Russian Government Decree 797 of 22.06.2019 | Plasma quarantine, shelf lives, compatibility, withdrawal | Research reports only |
| UK | JPAC Donor Selection Guidelines, Red Book, NHSBT | Reference values, adverse-event standard, aftercare | Research reports only |
| US | 21 CFR 630.10 and 610.53, American Red Cross | Reference values, shelf lives | Research reports only |
| EU / UA / BY | Directive 2004/33/EC, DonorUA and Ukrainian MoH, blood.by | Reference values | Research reports only |
| WHO | WHO fact sheet on blood safety | Four mandatory markers, voluntary unpaid donation | Research reports only |
| ISBT-2014 | ISBT/IHN/AABB Standard for Surveillance of Complications Related to Blood Donation (2014) | Adverse-reaction taxonomy | Recalled in research; not read |

### 1.2 Verification status and confirmation markers

| Marker | Meaning |
|---|---|
| V | Verified: the value was read in the primary Uzbek or Russian text on 13.10.2026 |
| R | Research: taken from the research reports (foreign primary sources or secondary Uzbek sources) |
| P | Proposal: a Bedonor default with no regulatory value behind it |
| Confirm: owner (CNF-nn) | The value must be confirmed by the named owner (MoH, RBTC, MoH + RBTC or legal) before launch; the PRDs assume the default until then; §17 lists every item |
| No | No confirmation needed from the MoH or RBTC: V values with unambiguous wording, and P values that are pure product decisions owned by Bedonor; all still pass the routine medical sign-off of the profile |

### 1.3 Parameter names and units

1. Names are lowercase dotted paths: `family.subject.qualifier_unit`, for example `eligibility.hb.male_min_g_per_l`.
2. Families: `donation_type`, `interval`, `cap`, `eligibility`, `clearance`, `deferral`, `result`, `quarantine`, `matching`, `shelf_life`, `recognition`, `benefit`, `constant`, `adverse`, `aftercare`.
3. Donation-type tokens used in names: `whole_blood`, `plasma`, `platelets`, `red_cells_single` (one red-cell unit by apheresis), `red_cells_double`, `granulocytes`, `multicomponent`, `autologous`.
4. Unit suffixes: `_hours`, `_days`, `_months`, `_years`, `_ml`, `_l`, `_kg`, `_cm`, `_g_per_l`, `_percent`, `_mmhg`, `_bpm`, `_c`, `_count`, `_x10e9_per_l`, `_uzs`. A value without a suffix is a flag, an enumeration or a list.
5. Each parameter carries in the profile: value, unit, source code with article, status (V, R, P), effective-from date, version and confirmation ID.

### 1.4 Date arithmetic and time zone

| Rule | Definition |
|---|---|
| R-DATE-01 Time zone | All dates and times are Asia/Tashkent (UTC+5). |
| R-DATE-02 Day intervals | "N days after date D" means eligible from D + N calendar days (RU-1166n counts calendar days between donations). |
| R-DATE-03 Month intervals | "N months after date D" means eligible from the same day of the month N months later; if that day does not exist, from the first day of the following month. This is never earlier than the act's wording (UZ-REG states months, not days). |
| R-DATE-04 Year intervals | Same calendar date N years later; 29 February maps to 1 March. |
| R-DATE-05 Hour intervals | Counted from the recorded time of the event; when only the date is known, from the end of that day (conservative). |
| R-DATE-06 "Per year" limits | Counted over a rolling 365-day window ending on the planned donation date (P, confirm: MoH + RBTC, CNF-14). UZ-REG says "in a year" without defining the window. |
| R-DATE-07 Unknown start date | Donor self-check: the deferral starts today (conservative). Centre: the physician records the date or applies "pending review". |

### 1.5 Rule strength and overrides

| Level | Name | Behaviour | Who may override |
|---|---|---|---|
| L1 | Legal hard stop | Blocks booking, pledges and recording of a donation | Nobody; a centre may only tighten |
| L2 | Legal with physician exception | Blocks unless the physician records the exception the act allows (for example the written conclusion of UZ-REG Art. 24) | Physician (shifokor-terapevt), with written justification |
| L3 | Clinical default | Blocks for the visit; physician may override with justification where §4 says so | Physician |
| L4 | Advisory | Shown to donors only (self-check, self-reported data); never blocks a centre | Not applicable |

R-OVR-01: A centre may tighten any value (longer interval, lower cap, narrower range) within its settings (ONB-05); it may never loosen a value below the legal floor shown in this document.
R-OVR-02: Every override records the physician, reason, date and the rule overridden (PRV-03 audit).
R-OVR-03: Self-reported donations, self-deferrals and home questionnaire answers are L4: they move donor-facing dates later and flag bookings "verify at desk", but only centre-recorded donations and deferrals block (RUL-02).

### 1.6 Terms used

| Term | Uzbek | Russian | Meaning here |
|---|---|---|---|
| Free donation | beg'araz, bepul | безвозмездная | Donation without payment; a meal or meal compensation is a statutory guarantee, not payment (UZ-LAW Art. 17) |
| Paid (active) donor | pullik (faol) donor | платный (активный) донор | Person who donates for a fee (UZ-REG Art. 1); "active" is a synonym of paid in the act |
| Honorary donor | "O'zbekiston Respublikasi faxriy donori" | Почётный донор Республики Узбекистан | State badge under UZ-LAW Art. 21 and UZ-RES202 |
| Donor certificate | Donor guvohnomasi | удостоверение донора | Issued after a repeat donation (UZ-REG Art. 40) |
| Unified Donor Centre | Yagona donorlik markazi | Единый донорский центр | National donor information base checked at registration and told of exclusions (UZ-REG Arts. 13, 41); the inventory calls it the National Donor Centre |
| Examining physician | shifokor-terapevt | врач-терапевт | Decides suitability and volume (UZ-REG Art. 21) |
| Regular donor | not verified | постоянный донор | Donor giving blood at least three times a year (UZ-PP348 item 4(в)) |
| Temporary / permanent deferral | vaqtincha chetlashtirish / butunlay rad etish | временный / постоянный отвод | UZ-REG Appendix 2 Sections II and I |

### 1.7 Corrections to the research reports

PRD authors who read the research should apply these corrections; they come from the primary texts read on 13.10.2026.

| Topic | Research said | Primary text says | Source |
|---|---|---|---|
| Russian interval matrix | 2-unit red cells → 1-unit red cells 120 days; → plasma, platelets, granulocytes 30 days (inferred) | 90 days; 60, 60 and 60 days | RU-1166n Appendix 7 |
| Uzbek type-switch rule | Whole blood → apheresis 1 month only | Also UZ-REG Art. 48: when donation types differ, the interval before plasmapheresis is 1 month | UZ-REG Arts. 37, 48 |
| Plasma-donor clearances | "Regulation 2556 paragraph 46" (also cited in RUL-06 and DEF-06) | Arts. 30–33 (paragraph 46 is the plasma volume cap) | UZ-REG |
| Platelet donors and aspirin | Not mentioned for Uzbekistan | No platelet donation within 3 days of aspirin or platelet-function drugs | UZ-REG Art. 35 |
| Heavy or harmful work | Not mentioned | At least 12 hours between donation and return to such work | UZ-REG Art. 49 |
| Temporary list | Partial list from qonber.uz | 25 items including typhoid 1 year, acute rheumatic fever 2 years, other infections 6 months, brucellosis 2 years with a fractionation exception | UZ-REG Appendix 2 Section II |
| Donor categories | free, paid, active, reserve, replacement, immune plasma | Current text has free and paid (active) by basis; whole-blood, plasma (immune, isoimmune) and blood-cell donors by type; no "reserve" or "replacement" category | UZ-REG Arts. 1, 11, 15 |
| Faxriy reward unit | 15 BRV | Uzbek text: 15 BRV (Law and Resolution agree); the Russian translation of Resolution 202 wrongly says "minimum wage" | UZ-LAW Art. 21; UZ-RES202 ¶3¹ |
| Regular-donor relatives | "close relatives" | Parents, spouse, children, brothers and sisters, spouse's parents | UZ-PP348 item 4(в) |
| Milestone certificates | Product idea (badges at 10/20/30) | PP-348 programme item 11.3 orders certificates of I, II and III degree for 10, 20 and 30 donations | UZ-PP348 Appendix 1 |

## 2. Donation types, volumes and session durations

### 2.1 Donation-type catalogue

UZ-REG Art. 11 groups donors by type into whole-blood donors, plasma (immune, isoimmune) donors and blood-cell donors; Art. 21 makes the examining physician decide the donation type and volume. The catalogue below is what SHD-03 seeds. Slot lengths are planning defaults for SCH-01, not clinical limits.

| Code | Type | Volume per donation (UZ default) | Needle or procedure time | Slot default | Prerequisites | Source (status) | Confirm |
|---|---|---|---|---|---|---|---|
| WB | Whole blood (yaxlit qon; цельная кровь) | 450 mL standard; maximum 500 mL excluding anticoagulant plus at most 40 mL for laboratory samples | 10–15 min (UK 5–10 min) | 60 min | §4 thresholds; weight and height or the physician's written conclusion (§4.2) | UZ-LAW Art. 19, UZ-REG Arts. 43–45 (V); 450 mL and times UZ-PRAC (R); slot P | RBTC (CNF-01, CNF-02) |
| PL | Plasma apheresis (plazmaferez; плазмаферез), including the immune-plasma programme | Maximum 600 mL per procedure and 12 L per year | About 30 min (UK 35–45, UA about 40) | 75 min; 90 min for a first plasma donation | Initial checks and periodic clearances of §4.3; immune donors also an antibody titre (Art. 34) | UZ-REG Arts. 30–34, 46–48 (V); times R; slot P | RBTC (CNF-02, CNF-03) |
| PLT | Platelet apheresis (trombotsitoferez; тромбоцитаферез) | Device-determined dose; donor platelet count at the end of the procedure at least 100×10⁹/L | About 90 min (UK up to 90 min; US 2.5–3 h visit) | 120 min | Coagulation time at the first cytapheresis, ECG every 12 months, no aspirin for 3 days (§4.3) | UZ-REG Arts. 35–37 (V); end count RU-1166n App. 5 (R); slot P | RBTC (CNF-02, CNF-03) |
| RC1 | Red cells, one unit by apheresis (eritrotsitaferez) | Maximum 200 mL excluding anticoagulant | Not published | 60 min | As whole blood plus cytapheresis checks | RU-1166n App. 5 (R) | RBTC (CNF-03, CNF-04) |
| RC2 | Double red cells by apheresis | Maximum 400 mL excluding anticoagulant | About 1.5 h visit (US) | 90 min | Men only, at least 20 years, 70 kg and Hb 140 g/L (§4.2) | RU-1166n Apps. 2, 5 (R); US (R) | RBTC (CNF-04, CNF-23) |
| GRN | Granulocyte apheresis | Yield at least 10×10⁹ cells; transfused within 24 h | 1–2 h (UA) | 120 min | Donor stimulation before collection where the centre practises it (UA) | RU-1166n App. 5 (R); UA (R) | RBTC (CNF-03, CNF-04) |
| MCA | Multicomponent apheresis (two or more components in one procedure) | Total at most 750 mL excluding anticoagulant, of which at most 400 mL red cells and 700 mL plasma | Not published | 120 min | Each component's prerequisites | RU-1166n App. 5 (R) | RBTC (CNF-03) |
| AUT | Autologous donation (autodonorlik) | Per the hospital's surgical plan | Not applicable | Not bookable | The donor's own planned surgery; regulated by a separate MoH procedure | UZ-LAW Art. 8 (V); 2026 procedure (R) | None for this document |

### 2.2 Volume parameters

| Parameter | Default | Source (status) | Confirm |
|---|---|---|---|
| `donation_type.whole_blood.standard_volume_ml` | 450 | UZ-PRAC (R); RU-1166n 450 ± 50 mL | RBTC (CNF-01) |
| `donation_type.whole_blood.max_volume_ml` | 500, excluding anticoagulant | UZ-LAW Art. 19; UZ-REG Art. 43 (V) | No |
| `donation_type.whole_blood.max_sample_volume_ml` | 40 | UZ-LAW Art. 19; UZ-REG Art. 43 (V) | No |
| `donation_type.whole_blood.standard_volume_min_weight_kg` | 50: below it the standard volume is not applied | UZ-REG Art. 44 (V) | MoH (CNF-06) |
| `donation_type.whole_blood.standard_volume_min_height_cm` | 150: below it the standard volume is not applied | UZ-REG Art. 44 (V) | MoH (CNF-06) |
| `donation_type.plasma.max_volume_ml` | 600 | UZ-REG Art. 46 (V) | No |
| `donation_type.plasma.max_volume_ml_per_kg` | 10; the lower of this and 600 mL applies | RU-1166n App. 5 (R); P for Uzbekistan | RBTC (CNF-03) |
| `donation_type.red_cells_single.max_volume_ml` | 200 | RU-1166n App. 5 (R) | RBTC (CNF-03) |
| `donation_type.red_cells_double.max_volume_ml` | 400 | RU-1166n App. 5 (R) | RBTC (CNF-03) |
| `donation_type.multicomponent.max_total_volume_ml` | 750 | RU-1166n App. 5 (R) | RBTC (CNF-03) |
| `donation_type.multicomponent.max_red_cells_ml` | 400 | RU-1166n App. 5 (R) | RBTC (CNF-03) |
| `donation_type.multicomponent.max_plasma_ml` | 700 | RU-1166n App. 5 (R) | RBTC (CNF-03) |
| `donation_type.platelets.end_of_procedure_min_platelets_x10e9_per_l` | 100 | RU-1166n App. 5 (R) | RBTC (CNF-03) |
| `donation_type.granulocytes.min_yield_x10e9_cells` | 10 | RU-1166n App. 5 (R) | RBTC (CNF-03) |
| `donation_type.whole_blood.slot_minutes` | 60 | P (UK and US about 1 h) | RBTC (CNF-02) |
| `donation_type.plasma.slot_minutes` | 75 | P (UK just over 1 h, up to 90 min) | RBTC (CNF-02) |
| `donation_type.plasma.first_donation_slot_minutes` | 90 | P | RBTC (CNF-02) |
| `donation_type.platelets.slot_minutes` | 120 | P (UK about 2 h) | RBTC (CNF-02) |
| `donation_type.red_cells_single.slot_minutes` | 60 | P | RBTC (CNF-02) |
| `donation_type.red_cells_double.slot_minutes` | 90 | P (US 1.5 h) | RBTC (CNF-02) |
| `donation_type.granulocytes.slot_minutes` | 120 | P (UA 1–2 h) | RBTC (CNF-02) |
| `donation_type.multicomponent.slot_minutes` | 120 | P | RBTC (CNF-02) |

R-VOL-01: The examining physician sets the volume of each donation (UZ-REG Arts. 21, 43); the platform validates the recorded volume against these maxima (DNR-04) and never proposes a volume to the donor.
R-VOL-02: The plasma volume recorded excludes anticoagulant; the annual plasma volume of §3.4 is the sum of recorded plasma volumes.

### 2.3 Donor categories and basis of donation

| Category | Definition | Source (status) | How Bedonor records it | Recognition effect (§12.4) |
|---|---|---|---|---|
| Free (beg'araz) | Donation without payment; the free meal or meal compensation and paid days off are statutory guarantees, not payment | UZ-LAW Arts. 8, 17, 20; UZ-REG Arts. 2, 22 (V) | Ledger basis = free (SHD-05) | Counts |
| Paid (pullik, "faol" = active) | Person who donates blood or components for a fee | UZ-LAW Art. 8; UZ-REG Art. 1 (V) | Ledger basis = paid; statutory paid-donor medical card at the centre (UZ-REG Art. 15) | Excluded from Faxriy counters by law; excluded from leaderboards and tiers per OD-03 |
| Immune and isoimmune plasma donor | Plasma donor immunised with Rh antigens (men 18–50; women sensitised by pregnancy or in menopause) or staphylococcal toxoid (men 20–50 only; women prohibited) | UZ-REG Arts. 11, 34, 38, 39 (V) | Programme flag on plasma donations (DEF-10); pay indexed to the minimum wage (UZ-PP348 item 4(д)) | Normally paid, so excluded from Faxriy counters; a donation recorded as free counts as a component |
| Whole-blood, plasma and blood-cell donor | Grouping by donation type | UZ-REG Art. 11 (V) | Donation type on each ledger record | Type decides which Faxriy counter applies |
| Autologous donor | Gives blood for his or her own later use | UZ-LAW Art. 8 (V) | Donation type = autologous | Never counts (SHD-03) |
| Replacement (relative) donor | Not a category in the current UZ-REG text; in practice a person donating for a named patient | Practice (R) | Link from the ledger record to a replacement case (SHD-06), basis normally free | Counts as free (OD-02 default) |
| Reserve donor | Mentioned in research; not in the current UZ-REG text | (R) | Optional practice tag only | None until MoH confirms (CNF-05) |

R-CAT-01: Every ledger record carries exactly one basis (free or paid) and one donation type; replacement is a link, not a basis.
R-CAT-02: Meal compensation never turns a free donation into a paid one.

## 3. Minimum intervals and annual limits

### 3.1 Calculation rules

| Rule | Definition | Source (status) |
|---|---|---|
| R-INT-01 Next eligible date | For each donation type T, the next eligible date is the latest of: every prior donation's date plus the interval from its type to T (§3.3); the date the annual caps of §3.4 allow; the end of a plasma break; the end of every active deferral (§5, §6); the expiry of a required clearance (§4.3). | RUL-02; UZ-REG Arts. 36–37, 45–48 (V) |
| R-INT-02 Start of the interval | Intervals run from the collection date of the previous donation, using R-DATE-02..05. | RU-1166n App. 7 (R) |
| R-INT-03 Multicomponent procedures | When one apheresis procedure collects two or more components, the interval after it is the longest interval of any component collected. | RU-1166n App. 7 note (R); P for Uzbekistan; confirm RBTC (CNF-11) |
| R-INT-04 Under-collection | A donation the centre records as under-collected or interrupted after venepuncture counts as a donation of that type for intervals and caps. | P; confirm RBTC (CNF-12) |
| R-INT-05 Samples only | A visit with samples only, or a deferral at screening, starts no interval. | P (NHSBT outcome codes) |
| R-INT-06 Autologous | An autologous whole-blood donation starts the whole-blood interval unless the physician records another date. | P; confirm RBTC (CNF-13) |
| R-INT-07 Self-reported donations | Unverified donations move donor-facing dates and matching later (L4) and never block a centre. | RUL-02 |
| R-INT-08 Sex | The interval and cap for the donor's sex on the verified identity record apply; while sex is unverified, donor-facing dates use the stricter (female) values. | P |
| R-INT-09 Plasma break | After every 10 plasmapheresis procedures the donor takes a one-month break before the next plasmapheresis; the counter resets after a gap of at least one month between plasmaphereses. | Break: UZ-REG Art. 48 (V); counter reset P, confirm RBTC (CNF-14) |
| R-INT-10 Remaining plasma volume | A plasma donation is allowed only if the planned volume does not exceed the remaining annual volume of §3.4. | UZ-REG Art. 46 (V) |
| R-INT-11 Legal floor | Defaults may be stricter than the legal floor; centres may tighten; nobody may go below the floor shown in §3.3. | R-OVR-01 |

### 3.2 Interval matrix (summary, Uzbekistan defaults)

Read the row as the previous donation and the column as the next one. "mo" = calendar months (R-DATE-03), "d" = days. Status in brackets.

| Previous ↓ / Next → | Whole blood | Plasma | Platelets | Red cells, 1 unit | Red cells, 2 units | Granulocytes |
|---|---|---|---|---|---|---|
| Whole blood | men 2 mo; women 3 mo (V) | 1 mo (V) | 1 mo (V) | men 2 mo; women 3 mo (P) | 90 d (R) | 1 mo (V) |
| Plasma | 1 mo (V, reading to confirm) | 14 d; legal floor 7 d (V) | 1 mo (V, reading to confirm) | 1 mo (V, reading to confirm) | 1 mo (V, reading to confirm) | 1 mo (V, reading to confirm) |
| Platelets | 1 mo (V) | 1 mo (V) | 14 d (V) | 14 d (R) | 14 d (R) | 14 d (R) |
| Red cells, 1 unit | men 2 mo; women 3 mo (P) | 1 mo (V) | 30 d (R) | men 2 mo; women 3 mo (P) | 90 d (R) | 30 d (R) |
| Red cells, 2 units | 120 d (R) | 60 d (R) | 60 d (R) | 90 d (R) | 120 d (R) | 60 d (R) |
| Granulocytes | 1 mo (V) | 1 mo (V) | 30 d (R) | 30 d (R) | 30 d (R) | 60 d (R) |

How the Uzbek articles were applied: Art. 45 sets whole blood to whole blood; Art. 36 sets platelets to platelets; Art. 37 sets one month "between a whole-blood donation and a cytapheresis procedure", read in both directions for platelets, red-cell and granulocyte apheresis; Art. 47 sets 7–14 days between plasmaphereses; Art. 48 sets one month for plasmapheresis "when different donation types are performed". Bedonor reads Art. 48 in both directions (plasma to any other type also one month), which is stricter than the Russian 14 days (CNF-07). Red-cell apheresis follows the whole-blood interval because Art. 45 justifies that interval by iron replacement; Art. 37's one month remains the legal floor (CNF-09). Cells marked R take the Russian value where Uzbek law is silent (CNF-10).

### 3.3 Interval parameters (every type pair)

| Parameter | Default | Uzbek legal floor | Source (status) | Confirm |
|---|---|---|---|---|
| `interval.whole_blood_to_whole_blood.male_months` | 2 | 2 months | UZ-REG Art. 45 (V) | No |
| `interval.whole_blood_to_whole_blood.female_months` | 3 | 3 months | UZ-REG Art. 45 (V) | No |
| `interval.whole_blood_to_plasma_months` | 1 | 1 month | UZ-REG Art. 48 (V) | No |
| `interval.whole_blood_to_platelets_months` | 1 | 1 month | UZ-REG Art. 37 (V) | No |
| `interval.whole_blood_to_red_cells_single.male_months` | 2 | 1 month | P (Art. 45 rationale; RU 60 d) | RBTC (CNF-09) |
| `interval.whole_blood_to_red_cells_single.female_months` | 3 | 1 month | P | RBTC (CNF-09) |
| `interval.whole_blood_to_red_cells_double_days` | 90 | 1 month | RU-1166n App. 7 (R) | RBTC (CNF-09) |
| `interval.whole_blood_to_granulocytes_months` | 1 | 1 month | UZ-REG Art. 37 (V) | No |
| `interval.plasma_to_whole_blood_months` | 1 | Not explicit | UZ-REG Art. 48 read both ways (V; RU 14 d) | RBTC + MoH (CNF-07) |
| `interval.plasma_to_plasma_days` | 14 | 7 days | UZ-REG Art. 47 range 7–14 days (V); default at the top of the range (P) | RBTC (CNF-08) |
| `interval.plasma_to_plasma.floor_days` | 7 | 7 days | UZ-REG Art. 47 (V) | No |
| `interval.plasma_to_platelets_months` | 1 | Not explicit | UZ-REG Art. 48 read both ways (V; RU 14 d) | RBTC + MoH (CNF-07) |
| `interval.plasma_to_red_cells_single_months` | 1 | Not explicit | UZ-REG Art. 48 read both ways (V; RU 14 d) | RBTC + MoH (CNF-07) |
| `interval.plasma_to_red_cells_double_months` | 1 | Not explicit | UZ-REG Art. 48 read both ways (V; RU 14 d) | RBTC + MoH (CNF-07) |
| `interval.plasma_to_granulocytes_months` | 1 | Not explicit | UZ-REG Art. 48 read both ways (V; RU 14 d) | RBTC + MoH (CNF-07) |
| `interval.platelets_to_whole_blood_months` | 1 | 1 month | UZ-REG Art. 37 (V) | No |
| `interval.platelets_to_plasma_months` | 1 | 1 month | UZ-REG Art. 48 (V) | No |
| `interval.platelets_to_platelets_days` | 14 | 14 days | UZ-REG Art. 36 (V) | No |
| `interval.platelets_to_red_cells_single_days` | 14 | None | RU-1166n App. 7 (R) | RBTC (CNF-10) |
| `interval.platelets_to_red_cells_double_days` | 14 | None | RU-1166n App. 7 (R) | RBTC (CNF-10) |
| `interval.platelets_to_granulocytes_days` | 14 | None | RU-1166n App. 7 (R) | RBTC (CNF-10) |
| `interval.red_cells_single_to_whole_blood.male_months` | 2 | 1 month | P (RU 60 d) | RBTC (CNF-09) |
| `interval.red_cells_single_to_whole_blood.female_months` | 3 | 1 month | P | RBTC (CNF-09) |
| `interval.red_cells_single_to_plasma_months` | 1 | 1 month | UZ-REG Art. 48 (V) | No |
| `interval.red_cells_single_to_platelets_days` | 30 | None | RU-1166n App. 7 (R) | RBTC (CNF-10) |
| `interval.red_cells_single_to_red_cells_single.male_months` | 2 | None | P (RU 60 d) | RBTC (CNF-09) |
| `interval.red_cells_single_to_red_cells_single.female_months` | 3 | None | P | RBTC (CNF-09) |
| `interval.red_cells_single_to_red_cells_double_days` | 90 | None | RU-1166n App. 7 (R) | RBTC (CNF-09) |
| `interval.red_cells_single_to_granulocytes_days` | 30 | None | RU-1166n App. 7 (R) | RBTC (CNF-10) |
| `interval.red_cells_double_to_whole_blood_days` | 120 | 1 month | RU-1166n App. 7 (R) | RBTC (CNF-09) |
| `interval.red_cells_double_to_plasma_days` | 60 | 1 month | RU-1166n App. 7 (R) | RBTC (CNF-10) |
| `interval.red_cells_double_to_platelets_days` | 60 | None | RU-1166n App. 7 (R) | RBTC (CNF-10) |
| `interval.red_cells_double_to_red_cells_single_days` | 90 | None | RU-1166n App. 7 (R) | RBTC (CNF-09) |
| `interval.red_cells_double_to_red_cells_double_days` | 120 | None | RU-1166n App. 7 (R) | RBTC (CNF-09) |
| `interval.red_cells_double_to_granulocytes_days` | 60 | None | RU-1166n App. 7 (R) | RBTC (CNF-10) |
| `interval.granulocytes_to_whole_blood_months` | 1 | 1 month | UZ-REG Art. 37 (V) | No |
| `interval.granulocytes_to_plasma_months` | 1 | 1 month | UZ-REG Art. 48 (V) | No |
| `interval.granulocytes_to_platelets_days` | 30 | None | RU-1166n App. 7 (R) | RBTC (CNF-10) |
| `interval.granulocytes_to_red_cells_single_days` | 30 | None | RU-1166n App. 7 (R) | RBTC (CNF-10) |
| `interval.granulocytes_to_red_cells_double_days` | 30 | None | RU-1166n App. 7 (R) | RBTC (CNF-10) |
| `interval.granulocytes_to_granulocytes_days` | 60 | None | RU-1166n App. 7 (R) | RBTC (CNF-10) |
| `interval.plasma_break.after_procedures_count` | 10 | 10 | UZ-REG Art. 48 (V) | No |
| `interval.plasma_break_months` | 1 | 1 month | UZ-REG Art. 48 (V) | No |
| `interval.multicomponent_rule` | longest component interval | None | RU-1166n App. 7 (R) | RBTC (CNF-11) |
| `interval.undercollected_counts_as_donation` | true | None | P | RBTC (CNF-12) |
| `interval.autologous_counts_as` | whole_blood | None | P | RBTC (CNF-13) |

### 3.4 Annual maximums and procedure counters

All counts use the rolling window of R-DATE-06 (`cap.counting_window` = rolling 365 days; P; CNF-14).

| Parameter | Men | Women | Source (status) | Confirm |
|---|---|---|---|---|
| `cap.whole_blood_per_year.male_count` / `cap.whole_blood_per_year.female_count` | 5 | 4 | UZ-REG Art. 45 (V); UZ-LAW Art. 19 caps blood donation at 5 a year, at most 500 mL plus 40 mL each (V) | No; RBTC practice is 4 for both sexes (CNF-16) |
| `cap.plasma_procedures_per_year_count` | 20 | 20 | UZ-REG Art. 47 (V) | No |
| `cap.plasma_volume_per_year_l` | 12 | 12 | UZ-REG Art. 46 (V) | Whether anticoagulant and samples are excluded: RBTC (CNF-17) |
| `cap.platelets_per_year_count` | 24 | 24 | P from UK (24, or 26 plasma plus platelets) and US (24); Russia has no numeric cap | RBTC (CNF-15) |
| `cap.red_cells_double_per_year_count` | 2 | Not eligible | RU-1166n App. 5 (R) | RBTC (CNF-15) |
| `cap.granulocytes_per_year_count` | 3 | 3 | RU-1166n App. 5 (R) | RBTC (CNF-15) |
| `cap.red_cell_equivalents` | whole blood 1; red cells single 1; red cells double 2, all counted toward the whole-blood cap | Same | P (US red-cell-loss practice) | RBTC (CNF-15) |
| `cap.counting_window` | rolling_365_days | Same | P; RU counts whole blood over the year from the first donation and plasma volume per calendar year | MoH + RBTC (CNF-14) |

### 3.5 Reference values from other jurisdictions

For the reference profiles of CFG-01 and for explaining differences to staff. None of these is an Uzbek default.

| Rule | Uzbekistan default | Russia (RU-1166n) | UK (JPAC, Red Book) | US (FDA, Red Cross) | EU, Ukraine | Belarus |
|---|---|---|---|---|---|---|
| Whole blood → whole blood | men 2 mo; women 3 mo | 60 d | men 12 weeks; women 16 weeks | 56 d | UA 60 d | 60 d; 90 d after every 5th |
| Whole blood per year | men 5; women 4 | men 5; women 4 | men 4; women 3 | up to 6 | UA 6 | Not stated |
| Plasma → plasma | 14 d (floor 7 d) | 14 d | 2 weeks | 28 d (AB Elite) | UA 14 d | 14 d |
| Plasma per year | 20 procedures; 12 L; break after 10 | 16 L per calendar year | 26 plasma plus platelets | 13 (AB Elite) | UA 26; 12 L | Not stated |
| Platelets → platelets | 14 d | 14 d | 2 weeks | 7 d; 24 a year | UA 14 d | 14 d |
| Whole blood → apheresis | 1 mo | 30 d | 4 weeks | Not stated | Not stated | 30 d |
| Apheresis → whole blood | 1 mo | 14 d | 4 weeks and 12 weeks since last whole blood | Not stated | Not stated | 30 d |
| Double red cells | 120 d; 2 a year; men | 120 d; 2 a year; men only | 26 weeks | 112 d; 3 a year | Not stated | Not stated |

Sources: RU-1166n Apps. 5 and 7 (V for Russia); all other columns from the medical-rules research report (R).

## 4. Eligibility thresholds

Levels L1–L4 are defined in §1.5. "Reference" gives other jurisdictions for CFG-01 reference profiles only.

### 4.1 Age

| Threshold | Default | Parameter | Level | Source (status) | Confirm | Reference |
|---|---|---|---|---|---|---|
| Minimum age | 18 years | `eligibility.age.min_years` = 18 | L1 | UZ-LAW Art. 9; UZ-REG Art. 6 (V) | No | RU 18; UK 17; US 17 (16 with consent); EU 18 |
| Routine upper age | Through age 60; from the 61st birthday physician approval is needed | `eligibility.age.routine_max_years` = 60 | L2 | No statutory upper limit (UZ-LAW, UZ-REG, V); 60 is RBTC practice (R) | MoH + RBTC (CNF-18) | RU none; US none; EU 65; BY 65 |
| Upper age with physician approval | Through age 65; no donation from the 66th birthday | `eligibility.age.physician_approval_max_years` = 65 | L2 | nchpl.uz guidance (R) | MoH + RBTC (CNF-18) | EU above 65 with annual approval; UK returning donors to the 72nd birthday |
| Validity of the physician's age approval | 12 months | `eligibility.age.physician_approval_validity_months` = 12 | L2 | P (EU annual approval) | MoH + RBTC (CNF-18) | — |
| First-time donor upper age | Through age 60; first-time donors aged 61 or more only with physician approval and only at fixed sites | `eligibility.age.first_time_max_years` = 60; `eligibility.age.first_time_over_max_fixed_site_only` = true | L2 | P (EU physician discretion above 60; Israel fixed sites; RUL-04) | RBTC (CNF-19) | UK first donation before the 66th birthday |
| Lapsed donor treated as first-time | No donation recorded for 24 months | `eligibility.lapsed_after_months` = 24 | L4 for questionnaire choice | P (NHSBT "new or inactive 2+ years") | RBTC (CNF-19) | — |
| Rh-antigen immunisation (immune plasma) | Men 18–50; women only if sensitised by pregnancy or in menopause | `eligibility.immune.rh_male_min_years` = 18; `eligibility.immune.rh_male_max_years` = 50 | L1 | UZ-REG Art. 38 (V) | No | — |
| Staphylococcal toxoid immunisation | Men 20–50; women prohibited | `eligibility.immune.staph_male_min_years` = 20; `eligibility.immune.staph_male_max_years` = 50 | L1 | UZ-REG Art. 39 (V) | No | — |
| Double red cells | At least 20 years | `eligibility.red_cells_double.min_age_years` = 20 | L1 | RU-1166n App. 2 (R) | RBTC (CNF-23) | — |

### 4.2 Body measurements and vital signs

| Threshold | Default | Parameter | Level | Source (status) | Confirm | Reference |
|---|---|---|---|---|---|---|
| Weight | At least 50 kg; a donor weighing 50 kg or less is admitted only on the physician's written conclusion, and the standard volume is not used below 50 kg | `eligibility.weight.min_kg` = 50 | L2 | UZ-REG Arts. 24, 44 (V) | MoH (CNF-06): Art. 24 says "50 kg or less", Art. 44 "less than 50 kg"; Bedonor applies Art. 24 | RU 50 kg and BMI 18.5–40; UK 50–158 kg; US 50 kg; BY 55 kg |
| Height | At least 150 cm, with the same written-conclusion exception | `eligibility.height.min_cm` = 150 | L2 | UZ-REG Arts. 24, 44 (V) | MoH (CNF-06): whether either condition alone triggers the exception; Bedonor treats either as triggering | — |
| Haemoglobin | Men at least 128 g/L; women at least 120 g/L | `eligibility.hb.male_min_g_per_l` = 128; `eligibility.hb.female_min_g_per_l` = 120 | L1 | UZ-REG Art. 23 (V) | No | RU 130/120; UK 135/125; US 130/125; EU 135/125 |
| Haematocrit (when measured) | Men at least 40 %; women at least 38 % | `eligibility.hct.male_min_percent` = 40; `eligibility.hct.female_min_percent` = 38 | L1 | UZ-REG Art. 23 (V) | No | RU 0.40/0.38 |
| High haemoglobin | No Uzbek upper limit; values above 180 g/L (men) or 165 g/L (women) prompt physician review | `eligibility.hb.review_above_male_g_per_l` = 180; `eligibility.hb.review_above_female_g_per_l` = 165 | L3 warning | P from UK upper limits (R) | RBTC (CNF-21) | US maximum 200 g/L |
| Borderline haemoglobin | A capillary value up to 5 g/L below the threshold may be retested on a venous sample in the same visit; the venous value decides | `eligibility.hb.venous_retest_band_g_per_l` = 5 | L3 | P (NHSBT venous retest, R) | RBTC (CNF-21) | — |
| Double red cells | Men only, at least 70 kg, Hb at least 140 g/L | `eligibility.red_cells_double.male_only` = true; `eligibility.red_cells_double.min_weight_kg` = 70; `eligibility.red_cells_double.min_hb_g_per_l` = 140 | L1 | RU-1166n App. 2 (R); UK same Hb and weight (R) | RBTC (CNF-23) | US women 19–74 by height and weight chart |
| Systolic blood pressure | 90–170 mmHg | `eligibility.bp.systolic_min_mmhg` = 90; `eligibility.bp.systolic_max_mmhg` = 170 | L1 for the visit | UZ-REG Art. 23 (V) | Re-measurement and override: RBTC (CNF-20) | RU 90–149; US 90–180; UA 100–180 |
| Diastolic blood pressure | 60–90 mmHg | `eligibility.bp.diastolic_min_mmhg` = 60; `eligibility.bp.diastolic_max_mmhg` = 90 | L1 for the visit | UZ-REG Art. 23 (V) | RBTC (CNF-20) | RU 60–89; US 50–100; UA 60–100 |
| Pulse | 60–80 beats per minute, regular rhythm | `eligibility.pulse.min_bpm` = 60; `eligibility.pulse.max_bpm` = 80; `eligibility.pulse.regular_rhythm_required` = true | L1 for the visit | UZ-REG Art. 23 (V) | RBTC (CNF-20) | RU 55–95; US 50–100; UA 50–100 |
| Body temperature | 36.0–37.0 °C | `eligibility.temperature.min_c` = 36.0; `eligibility.temperature.max_c` = 37.0 | L1 for the visit | UZ-REG Art. 23 (V) | No | RU up to 37.0; US up to 37.5 |
| Re-measurement of vital signs | One repeat after 10 minutes of rest; the repeat decides | `eligibility.vitals.remeasure_after_rest_minutes` = 10 | L3 | P | RBTC (CNF-20) | — |

### 4.3 Apheresis laboratory thresholds and periodic clearances

| Requirement | Applies to | Default | Parameter | Source (status) | Confirm |
|---|---|---|---|---|---|
| Initial panel: total serum protein, platelet and reticulocyte counts, serum protein fractions | Plasma | Before the first plasmapheresis | `clearance.plasma.initial_panel_required` = true | UZ-REG Art. 30 (V) | No |
| Repeat panel: Hb or Hct, ESR, total protein, leukocytes | Plasma | At every repeat plasmapheresis | `clearance.plasma.repeat_panel_each_procedure` = true | UZ-REG Art. 31 (V) | No |
| Serum protein fractions | Plasma | After every 5 plasmaphereses | `clearance.plasma.protein_fractions_every_procedures_count` = 5 | UZ-REG Art. 32 (V) | No |
| Clinical blood and urine analysis | Plasma | Every 12 months | `clearance.plasma.blood_urine_analysis_validity_months` = 12 | UZ-REG Art. 32 (V) | No |
| Certificate of no link to hepatitis A, B or C from the territorial sanitary-epidemiological service | Plasma | Every 6 months | `clearance.plasma.hepatitis_certificate_validity_months` = 6 | UZ-REG Art. 33, as amended 06.05.2026 (V) | No |
| Chest X-ray and ECG | Plasma | Every 12 months | `clearance.plasma.chest_xray_validity_months` = 12; `clearance.plasma.ecg_validity_months` = 12 | UZ-REG Art. 33 (V) | No |
| Gynaecologist's certificate | Plasma, women | Every 12 months | `clearance.plasma.female_gynaecology_validity_months` = 12 | UZ-REG Art. 33 (V) | No |
| Specific immune antibody titre | Immune plasma | Per programme | `clearance.immune.antibody_titre_required` = true | UZ-REG Art. 34 (V) | No |
| Coagulation time at the first cytapheresis; ECG | Platelets, red-cell and granulocyte apheresis | First cytapheresis; ECG every 12 months | `clearance.cell_donor.coagulation_time_at_first` = true; `clearance.cell_donor.ecg_validity_months` = 12 | UZ-REG Art. 35 (V) | No |
| No aspirin, aspirin-containing or platelet-function drugs | Platelets | 3 days before donation | `eligibility.platelets.antiplatelet_free_days` = 3 | UZ-REG Art. 35 (V) | No |
| Platelet count before plateletpheresis | Platelets | At least 180×10⁹/L | `eligibility.platelets.min_platelets_x10e9_per_l` = 180 | RU-1166n App. 6 (R); EU and UA 150 | RBTC (CNF-22) |
| Total serum protein | Plasma | 65–85 g/L | `eligibility.plasma.total_protein_min_g_per_l` = 65; `eligibility.plasma.total_protein_max_g_per_l` = 85 | RU-1166n App. 6 (R); UK at least 60 | RBTC (CNF-22) |
| Leukocytes | All apheresis | 4–9×10⁹/L | `eligibility.apheresis.wbc_min_x10e9_per_l` = 4; `eligibility.apheresis.wbc_max_x10e9_per_l` = 9 | RU-1166n App. 6 (R) | RBTC (CNF-22) |
| Red-cell count | All apheresis | Men at least 4.0, women at least 3.8 ×10¹²/L | `eligibility.apheresis.rbc_male_min_x10e12_per_l` = 4.0; `eligibility.apheresis.rbc_female_min_x10e12_per_l` = 3.8 | RU-1166n App. 6 (R) | RBTC (CNF-22) |
| Programme entry for platelets | Platelets | Prior whole-blood donation, vein assessment, HLA or HNA antibody screen for donors with past pregnancies | `clearance.platelets.entry_steps` | UK (R); P for Uzbekistan | RBTC (CNF-22) |
| ALT | All donations | Within the laboratory's reference range | `eligibility.alt.upper_limit` = laboratory reference range | Test required by UZ-REG Art. 25 (V); limit and action P | RBTC (CNF-24) |
| Clearance reminder | All programmes | 30 days before a clearance expires | `clearance.reminder_before_expiry_days` = 30 | P | No |

R-CLR-01: A missing or expired clearance hides that donation type in booking and is a hard stop for that type at the desk (DEF-06, deferral TS-06); it never affects whole-blood eligibility.
R-CLR-02: Validity runs from the date on the document or test.

### 4.4 Screening rules

| Rule | Definition | Source (status) |
|---|---|---|
| R-SCR-01 Unified Donor Centre check | Before the questionnaire, staff check the Unified Donor Centre information base; a person not yet in it is registered with an identification number. The questionnaire is given only if the base holds no contraindication. Until an integration exists, DNR-01 records that the check was made. | UZ-REG Arts. 13–14 (V) |
| R-SCR-02 Pre-donation tests | Haemoglobin and blood group are determined before every donation. | UZ-REG Art. 25(a) (V) |
| R-SCR-03 Physician decides | The examining physician decides suitability, donation type and volume and may refer the donor for further tests; no platform rule replaces this decision. | UZ-REG Art. 21 (V) |
| R-SCR-04 Infection-screening validity | Results of screening for transfusion-transmissible infections are valid for 7 days from sampling (`eligibility.tti_screening_validity_days` = 7). | UZ-REG Art. 27 (V); operational use RBTC (CNF-25) |
| R-SCR-05 Information duty | Staff explain the procedure, apheresis methods, examination and why blood is tested, and warn that blood found to carry HIV, hepatitis B or C or other transfusion-transmissible markers is destroyed and the donor removed from donation. | UZ-REG Arts. 8, 10 (V) |
| R-SCR-06 Disclosure duty | The donor must report known past and current diseases. | UZ-LAW Art. 18; UZ-REG Art. 8 (V) |
| R-SCR-07 Consent to testing | Written consent to testing for viral hepatitis, brucellosis, syphilis, tuberculosis, malaria and HIV is taken; question Q-20. | UZ-REG Art. 19 (V) |
| R-SCR-08 Heavy or harmful work | A donor working in heavy or harmful conditions has at least 12 hours between the donation and return to work (`eligibility.heavy_work.min_rest_hours` = 12); see also §13. | UZ-REG Art. 49 (V) |
| R-SCR-09 Free examination | The examination and health documents are free of charge. | UZ-LAW Art. 9 (V) |

## 5. Temporary deferrals

### 5.1 Duration semantics

| Duration type | Meaning | Example |
|---|---|---|
| Fixed | A duration counted from a start event | Tattoo: 6 months from the procedure |
| Until normalised | Until the value is in range again, never earlier than a minimum | Low haemoglobin: at least 30 days |
| Until confirmed | Until a repeat or confirmatory result is available | Blood-group discrepancy |
| Pending review | Until the physician reviews the case | Condition not on any list |
| Event-based | Until a named event happens | Release from prison: after examination and pre-donation infection testing |
| Indefinite | No end date; reviewed case by case | Chronic complications of rheumatic fever |
| Permanent | Lifetime (§6) | HIV |

Start events used below: procedure date, last contact, full (clinical and, where stated, laboratory) recovery, last dose of a medicine, delivery, end of breastfeeding, end of menstruation, completion of vaccination, return to Uzbekistan, last stay in a malaria focus, end of an attack.

R-DEF-01: With several active deferrals the latest end date applies; a permanent deferral overrides all others.
R-DEF-02: A deferral applies to every donation type unless its row names types.
R-DEF-03: The physician may lengthen any deferral and may shorten one only where the act provides an exception (TD-09); P.
R-DEF-04: For a condition on no list, the physician decides, consulting a specialist where necessary (UZ-REG Appendix 2 note, V); code TS-13.
R-DEF-05: The donor self-check (ELG-01) uses the same codes at level L4.

### 5.2 Statutory temporary deferrals

Source for every row: UZ-REG Appendix 2 Section II, items 1–25, as amended 12.12.2022 (V). Class is the confidentiality class of §5.4 (P, CNF-33).

| Code | Reason (item) | Default duration and start | Parameter | Class | Confirm | Reference |
|---|---|---|---|---|---|---|
| TD-01a | Endoscopy or biopsy (1) | 6 months from the procedure | `deferral.endoscopy_biopsy_months` = 6 | B | No | RU 120 d; UK flexible endoscope 4 months |
| TD-01b | Tattoo, piercing, needle puncture including acupuncture (1) | 6 months from the procedure | `deferral.tattoo_piercing_needle_months` = 6 | A | Whether licensed acupuncture is included: RBTC (CNF-26) | RU 120 d; UK 4 months; US 3 months if unregulated |
| TD-01c | Tooth extraction (1) | 6 months | `deferral.tooth_extraction_months` = 6 | A | No | UK 7 days |
| TD-01d | Abortion (1) | 6 months | `deferral.abortion_months` = 6 | B | Miscarriage mapping: RBTC (CNF-28) | RU 120 d; UK 6 months |
| TD-01e | Outpatient surgery (1) | 6 months | `deferral.outpatient_surgery_months` = 6 | B | Inpatient surgery is not listed: RBTC (CNF-28) | RU 120 d; UK major 4 months, minor 7 days |
| TD-01f | Tissue injury during vaccination (1, literal translation) | 6 months | `deferral.vaccination_tissue_injury_months` = 6 | A | Meaning: RBTC (CNF-26) | — |
| TD-01g | Administration of allogeneic stem cells (1) | 6 months | `deferral.allogeneic_stem_cells_months` = 6 | B | MoH (CNF-27) | — |
| TD-01h | Corneal transplant (1) | 6 months | `deferral.cornea_transplant_months` = 6 | B | MoH (CNF-27) | Permanent in the EU for prion risk (recalled, verify) |
| TD-01i | Dura mater transplant (1) | 6 months | `deferral.dura_mater_transplant_months` = 6 | B | MoH (CNF-27) | US permanent (R); EU permanent (recalled) |
| TD-02 | Transfusion of blood components (2) | 6 months from the transfusion | `deferral.transfusion_months` = 6 | B | No | RU 120 d; UK permanent if since 1980; US 3 months |
| TD-03 | Acute respiratory infection: tonsillitis, influenza, ARVI (3) | 1 month from recovery | `deferral.acute_respiratory_infection_months` = 1 | A | No | RU 30 d; UK 14 days |
| TD-04a | Antibiotics (4) | 14 days after the last dose | `deferral.antibiotics_days` = 14 | A | No | RU 14 d; UK 7 days |
| TD-04b | Analgesics, salicylates (4) | 72 hours after the last dose | `deferral.analgesics_salicylates_hours` = 72 | A | No | RU 3 d, also anticoagulants and antiplatelets |
| TD-05 | Menstruation (5) | 5 days after it ends | `deferral.menstruation_days_after_end` = 5 | A | No | RU not listed; UK may donate |
| TD-06a | Pregnancy and delivery (6) | During pregnancy and 12 months after delivery | `deferral.after_delivery_months` = 12 | B | No | RU 1 year; UK 6 months; US 6 weeks |
| TD-06b | Breastfeeding (6) | 3 months after breastfeeding ends, and not before TD-06a ends | `deferral.after_lactation_months` = 3 | B | No | RU 90 d |
| TD-07 | Alcohol (7) | 48 hours | `deferral.alcohol_hours` = 48 | A | No | RU 48 h |
| TD-08 | Acute rheumatic fever (8) | 2 years after the attack; chronic complications give PL-05 | `deferral.acute_rheumatic_fever_years` = 2 | B | No | — |
| TD-09 | Brucellosis (9) | 2 years after full recovery; the physician may accept the donor if the plasma goes to fractionation | `deferral.brucellosis_years` = 2; `deferral.brucellosis_fractionation_exception` = true | B | RBTC (CNF-34) | RU permanent |
| TD-10 | Contact with a person infected with HIV (10) | 12 months after the last contact | `deferral.hiv_contact_months` = 12 | C | No | RU 120 d; UK 3 months |
| TD-11a | Past malaria (11) | 3 years after full clinical and laboratory recovery | `deferral.malaria_history_years` = 3 | A | No | RU 3 years; UK 3 years plus test |
| TD-11b | Stay in a malaria-endemic area (11) | 6 months after the last stay in the focus; legal range 4–6 months | `deferral.malaria_area_months` = 6; `deferral.malaria_area.floor_months` = 4 | A | Default and list of areas: RBTC (CNF-29) | UK 4 months with test; US 3 months |
| TD-12 | Contact with hepatitis B or C patients (12) | 6 months after the last contact | `deferral.hepatitis_bc_contact_months` = 6 | C | No | RU 120 d |
| TD-13 | Contact with a hepatitis A patient (13) | 3 months after the last contact | `deferral.hepatitis_a_contact_months` = 3 | B | No | — |
| TD-14 | Typhoid fever (14) | 12 months after full clinical and laboratory recovery, without marked functional disorders | `deferral.typhoid_months` = 12 | B | No | RU 1 year |
| TD-15 | Live vaccines: BCG, yellow fever, rubella, measles, polio, mumps, cholera, typhoid, brucellosis, plague, tularaemia (15) | 1 month after vaccination | `deferral.live_vaccine_months` = 1 | A | No | RU 30 d; UK 4 weeks |
| TD-16 | Killed vaccines: cholera, typhoid, hepatitis B, pertussis, paratyphoid, influenza (16) | 1 month | `deferral.killed_vaccine_months` = 1 | A | No | RU 10 d inactivated, 30 d recombinant |
| TD-17 | Toxoids: diphtheria, tetanus (17) | 1 month | `deferral.toxoid_months` = 1 | A | No | RU 10 d |
| TD-18 | Rabies vaccination (18) | 12 months | `deferral.rabies_vaccine_months` = 12 | A | No | RU 1 year; UK 12 months after exposure |
| TD-19 | Mantoux (tuberculin) test (19) | 14 days | `deferral.mantoux_days` = 14 | A | No | — |
| TD-20 | Infectious disease not on the permanent list (20) | 6 months after recovery | `deferral.other_infection_months` = 6 | B | No | RU 120 d |
| TD-21 | Allergic disease in exacerbation (21) | 2 months after the attack subsides | `deferral.allergy_exacerbation_months` = 2 | A | No | RU 60 d |
| TD-22 | Release from a penitentiary institution (22) | Until medical examination and pre-donation infection testing are done | `deferral.prison_release_rule` = examination_and_pretest | C | Operational rule: RBTC (CNF-32) | US 12 months after more than 72 h detention |
| TD-23 | Stay abroad longer than 2 months (23) | 6 months from return | `deferral.stay_abroad_months` = 6; `deferral.stay_abroad.trigger_months` = 2 | A | Continuous or cumulative stay: MoH (CNF-30) | — |
| TD-24 | COVID-19 vaccination (24) | 1 month after the course is complete | `deferral.covid_vaccine_months` = 1 | A | No | RU 30 d; UK none |
| TD-25 | COVID-19 illness, uncomplicated (25) | 2 months after full recovery | `deferral.covid_illness_months` = 2 | B | No | UK 7 days; BY 1 month; UA 28 days |

### 5.3 Screening, laboratory and process deferrals

| Code | Reason | Default | Parameter | Applies to | Class | Source (status) | Confirm |
|---|---|---|---|---|---|---|---|
| TS-01 | Haemoglobin or haematocrit below threshold | Until normalised, at least 30 days, with a retest date | `deferral.low_hb_min_days` = 30 | All | A | RU-1166n App. 2 item 26 (R); UK at least 3 months | RBTC (CNF-21) |
| TS-02 | Blood pressure, pulse or temperature out of range after re-measurement | The visit; may return the next day | `deferral.vitals_out_of_range_days` = 1 | All | A | P (RU "until normalised") | RBTC (CNF-20) |
| TS-03 | Weight or height at or below the limit without the physician's written conclusion | Until the conclusion is recorded | `deferral.low_weight_height_rule` = written_conclusion | Whole blood at standard volume | A | UZ-REG Arts. 24, 44 (V) | MoH (CNF-06) |
| TS-04 | Age above the routine limit without valid physician approval | Until approval is recorded | — | All | A | §4.1 (R, P) | MoH + RBTC (CNF-18) |
| TS-05 | Apheresis laboratory values out of range (§4.3) | Until normalised, at least 30 days | `deferral.apheresis_labs_min_days` = 30 | Apheresis types | A | RU-1166n App. 2 item 26 (R) | RBTC (CNF-22) |
| TS-06 | Plasma-donor clearance missing or expired | Until provided | — | Plasma | A | UZ-REG Arts. 32–33 (V) | No |
| TS-07 | Aspirin or platelet-function drugs in the last 3 days | 3 days after the last dose | `eligibility.platelets.antiplatelet_free_days` = 3 | Platelets | A | UZ-REG Art. 35 (V) | No |
| TS-08 | ALT above the laboratory limit | Until normalised, retest after at least 30 days; units not released | `deferral.alt_min_days` = 30 | All | B | P (RU general rule for abnormal values) | RBTC (CNF-24) |
| TS-09 | Reactive infection screen awaiting confirmation | Until confirmed | — | All | C | RU-1166n App. 4 ¶15–16 (R) | RBTC (CNF-42) |
| TS-10 | Indeterminate result after repeat testing | 120 days, then retest | `result.indeterminate_retest_after_days` = 120 | All | C | RU-1166n App. 4 ¶16–20 (R) | RBTC (CNF-43) |
| TS-11 | Blood group or phenotype differs from an earlier result | Until confirmatory typing | — | All | B | RU-1166n App. 2 item 9 (R); DEF-02 | RBTC (CNF-45) |
| TS-12 | Alloantibodies detected for the first time | Retest after at least 180 days; units from that donation discarded | `result.alloantibody_retest_after_days` = 180 | All except plasma for fractionation | B | RU-1166n App. 4 ¶10 (R) | RBTC (CNF-43) |
| TS-13 | Pending physician review (questionnaire flag, unlisted condition) | Until reviewed | — | All | B | UZ-REG Appendix 2 note (V) | No |
| TS-14 | Post-donation information case open (illness reported within 14 days, look-back) | Until the case is closed | — | All | C | P (DEF-07) | RBTC (CNF-65) |
| TS-15 | Adverse-reaction follow-up | Until physician review (§14.4) | — | All | B | P (DNR-05) | RBTC (CNF-63) |
| TS-16 | Self-deferral declared by the donor | Advisory only; extends donor-facing dates (L4) | — | All | A | RUL-02 (P) | No |
| TS-17 | Positive brucellosis serology | Pending physician review; TD-09 if disease is confirmed | — | All | B | Test: UZ-REG Art. 25 (V); action P | RBTC (CNF-34) |
| TS-18 | Positive malaria test | 3 years after full recovery (as TD-11a) | — | All | B | UZ-REG Art. 25; Appendix 2 item 11 (V) | No |
| TS-19 | Sexual-risk exposure: casual unprotected sex (Q-12), or treatment for a sexually transmitted infection other than syphilis (Q-16) | 6 months from the last contact or from recovery | `deferral.sexual_risk_months` = 6; `deferral.other_sti_months` = 6 | All | C | P (look-back of UZ-REG Appendix 1; TD-20 for other infections) | MoH + RBTC (CNF-31) |
| TS-20 | Shared needles, syringes or scarifiers (Q-17) | 6 months from the last use; physician review for possible drug use (PD-04) | `deferral.shared_needles_months` = 6 | All | C | P (as TD-01b) | MoH + RBTC (CNF-31) |

### 5.4 Confidentiality classes

The class decides the notification policy of DEF-01 and the template sensitivity of NTF-03. Source: P built on UZ-REG Art. 9, UZ-HL Art. 45 and PRV-02; confirm RBTC and legal (CNF-33).

| Class | Notification policy | Donor's in-app view (second factor) | SMS or Telegram text | Example codes |
|---|---|---|---|---|
| A Routine | Automated notice allowed | Reason in plain words and end date | Neutral "new message" with a deep link (health class) | TD-03, TD-04a, TD-05, TD-07, TD-15..19, TD-23, TS-01 |
| B Confidential | Automated notice without the reason | "Deferred until DATE; your centre can explain" | Same neutral text | TD-01d, TD-02, TD-06a, TD-08, TD-20, TS-08, TS-11 |
| C Restricted | No automated notice; staff contact task only | "Please contact your centre", shown only after staff contact | Nothing until staff decide | TD-10, TD-12, TD-22, TS-09, TS-10, TS-14, TS-19, TS-20, every PD and PL code |

## 6. Permanent deferrals

### 6.1 Statutory permanent deferrals

Source for every row: UZ-REG Appendix 2 Section I, items 1–21, as amended 12.12.2022 (V). Every permanent deferral is class C: the physician explains it in person and the platform sends no automated notice; the donor's status screen shows only "not able to donate, please contact your centre" (P; CNF-33).

| Code | Condition group (item) | Includes | Notes | Confirm |
|---|---|---|---|---|
| PD-01 | Oncological diseases (1) | Malignant tumours and blood diseases | — | No |
| PD-02 | Transmissible spongiform encephalopathies (2) | Kuru, Creutzfeldt-Jakob disease, Gerstmann-Sträussler syndrome, family history of these diseases, amyotrophic leukospongiosis | — | No |
| PD-03 | Endocrine diseases with irreversible metabolic or functional disorders (3) | Insulin-dependent diabetes | — | No |
| PD-04 | Addictions (4) | Drug addiction, alcoholism, toxicomania | — | No |
| PD-05 | Cardiovascular diseases (5) | Angina, acute arrhythmia, hypertension grade II–III, atherosclerosis, atherosclerotic cardiosclerosis, obliterating endarteritis, recurrent thrombophlebitis, endocarditis, myocarditis, heart defects | — | No |
| PD-06 | Infectious diseases (6) | Viral hepatitis including hepatitis B and C, HIV infection, AIDS, leprosy, tuberculosis (all forms), tularaemia, syphilis, typhus; positive results for their markers | Brucellosis left this list in 2022 (now TD-09) | Item wording: MoH (CNF-37); past hepatitis A: RBTC (CNF-35) |
| PD-07 | Respiratory diseases (7) | Bronchial asthma, bronchiectasis, emphysema, obstructive bronchitis with respiratory failure, decompensated diffuse pneumosclerosis | — | No |
| PD-08 | Digestive diseases (8) | Gastric or duodenal ulcer in exacerbation, chronic pancreatitis in attack, non-specific ulcerative colitis in attack | Listed as permanent although qualified "in exacerbation"; Russia treats ulcer exacerbation as a 1-year deferral | MoH (CNF-36) |
| PD-09 | Liver and biliary diseases (9) | Hepatitis including toxic and unknown aetiology, cirrhosis, calculous cholecystitis with cholangitis | — | Past hepatitis A: RBTC (CNF-35) |
| PD-10 | Eye diseases (10) | Glaucoma, myopia of 6 dioptres or more, retinopathy, retinal detachment, uveitis, iritis, iridocyclitis, chorioretinitis, complete blindness, trachoma | — | No |
| PD-11 | Skin diseases (11) | Widespread psoriasis, lupus erythematosus, pyoderma, vesicular eczema, dermatoses, vitiligo, deep mycoses | — | No |
| PD-12 | Kidney and urinary diseases (12) | Decompensated diffuse or focal kidney damage | — | No |
| PD-13 | Radiation sickness (13) | — | — | No |
| PD-14 | Ear, nose and throat diseases (14) | Ozaena, severe chronic purulent inflammation | — | No |
| PD-15 | Parasitic diseases (15) | Leishmaniasis, echinococcosis, toxoplasmosis, trypanosomiasis, dracunculiasis (rishta) | — | No |
| PD-16 | Organ removal (16) | Operations removing an organ, except reproductive organs | — | No |
| PD-17 | Organic diseases of the central nervous system (17) | — | — | No |
| PD-18 | Diffuse connective-tissue diseases (18) | — | — | No |
| PD-19 | Osteomyelitis, chronic or acute (19) | — | — | No |
| PD-20 | Organ transplantation (20) | Organ transplant recipients | — | No |
| PD-21 | Mental disorders (21) | — | — | No |

### 6.2 Laboratory-driven permanent and indefinite deferrals

| Code | Trigger | Effect | Source (status) | Confirm |
|---|---|---|---|---|
| PL-01 | Confirmed positive HIV, hepatitis B, hepatitis C or syphilis marker | Permanent; the donor's blood is destroyed; the donor is removed from donation; reason and date recorded and sent to the Unified Donor Centre | UZ-REG Arts. 10, 41 and Appendix 2 item I.6 (V) | Reporting format: MoH (CNF-47) |
| PL-02 | Positive or indeterminate again at the retest after at least 120 days | Permanent | RU-1166n App. 4 ¶20 (R) | RBTC (CNF-43) |
| PL-03 | Repeated non-specific reactions to HIV, hepatitis B or C or syphilis markers | Permanent | RU-1166n App. 2 Section 2 item 20 (R) | RBTC (CNF-38) |
| PL-04 | Alloantibodies confirmed at the retest | Permanent, except donors of plasma for fractionation | RU-1166n App. 2 Section 2 item 21; App. 4 ¶11 (R) | RBTC (CNF-38) |
| PL-05 | Acute rheumatic fever with chronic complications | Indefinite | UZ-REG Appendix 2 item II.8 (V) | No |
| PL-06 | Female donor for double red cells | Not eligible for that donation type only | RU-1166n App. 2 Section 2 item 19 (R) | RBTC (CNF-23) |
| PL-07 | Repeated anti-A1 extra-agglutinin | Permanent except plasma for fractionation (reference only) | RU-1166n App. 2 Section 2 item 22 (R) | RBTC (CNF-38) |

### 6.3 Reinstatement and visibility

R-PRM-01: A permanent deferral is lifted only to correct an error (wrong donor, sample mix-up, data-entry error) by a physician with a written reason and a second approval, under audit (DEF-01). P; confirm RBTC (CNF-39).
R-PRM-02: Permanent and indefinite deferrals imported from legacy registries (DNR-07) keep the issuing centre and date. Other centres see existence, class and end date only, never the reason (OD-05).
R-PRM-03: Indefinite deferrals (PL-05, TS-09, TS-13) end only by a recorded physician decision.

## 7. Pre-donation questionnaire

### 7.1 Rules

| Rule | Definition | Source (status) |
|---|---|---|
| R-QST-01 Official form | The legal questionnaire is UZ-REG Appendix 1 in the version of 12.12.2022. It is completed before every donation by the donor alone or, at the donor's request, by the physician. | UZ-REG Art. 14, Appendix 1 (V) |
| R-QST-02 Declaration | The donor signs and dates "I understood these questions and why they are asked, and answered honestly" (D-01). No signature, no donation. | UZ-REG Appendix 1 (V) |
| R-QST-03 Consent to testing | Q-20 is the written consent of Art. 19; a "no" stops the donation. | UZ-REG Art. 19 (V) |
| R-QST-04 Drafts | Answers given at home (APT-05) are drafts; the donor confirms or corrects them at the centre and signs; DNR-02 stores the signed answers and the form version. Home answers expire at midnight of the donation day. | P (RUL-05, APT-05) |
| R-QST-05 Flags, not decisions | At the centre a flagged answer never defers automatically; it shows the suggested code to the physician (DNR-02). In the self-check (ELG-01) the same mapping gives an L4 result. | P |
| R-QST-06 Pre-check is additional | The pre-check questions of §7.4 may be asked before the visit; they never replace or shorten the official form. | P |
| R-QST-07 Repeat donors | A "since your last donation" variant may pre-fill unchanged answers, but every official question is still shown and confirmed. | P; RBTC (CNF-40) |
| R-QST-08 Wording | The signed form keeps the official Uzbek text. Digital screens may show an RBTC-approved plain-language version next to it; Q-02 in particular is phrased negatively in the original ("do you not suffer…"), which makes yes and no ambiguous. | P; RBTC (CNF-40) |
| R-QST-09 Languages | The official text is Uzbek Cyrillic; Uzbek Latin and Russian versions need RBTC approval (LOC-03). | P |

### 7.2 Official form: identification, open and women's questions

| Code | Field or question | Official wording (uz-Cyrl) | Use and effect | Status |
|---|---|---|---|---|
| Q-H1 | Region where blood is given (Karakalpakstan, viloyat, city, district) | Қон топшириладиган ҳудуд | Recorded | V |
| Q-H2 | Date and place (facility) | Сана; Қон топшириладиган жой | Recorded | V |
| Q-H3 | Donor's name, registration number, date of birth, sex, donor identification number | Донор; Рўйхат рақами; Туғилган санаси; Жинси; Донорнинг идентификация рақами | Identity (UZ-REG Arts. 12–13); sex selects thresholds | V |
| Q-O1 | Age | Ёшингиз? | Under 18: not eligible (L1); over the routine limit: TS-04 | V |
| Q-O2 | Weight | Вазнингиз? | 50 kg or less: TS-03 | V |
| Q-O3 | Workplace | Иш жойингиз? | Heavy or harmful work: R-SCR-08; employer certificate (§13) | V |
| Q-O4 | When did you last give blood? | Сўнгги марта қачон қон топширгансиз? | Interval check (§3); a donation not in the ledger is self-reported (R-INT-07) | V |
| Q-O5 | When did you last see a doctor, and why? | Сўнгги марта қачон шифокор қабулида бўлгансиз? Қандай сабаб билан? | TS-13 | V |
| Q-W1 | Women: are you pregnant? | Ҳомиладормисиз? | Yes: TD-06a | V |
| Q-W2 | Women: in the last 6 months have you given birth or had a miscarriage? | Сўнгги 6 ой ичида туғиш ёки ҳомила тушишини бошдан кечирганмисиз? | Birth: TD-06a; miscarriage: TD-01d until RBTC decides (CNF-28) | V; mapping P |
| Q-W3 | Women: are you breastfeeding now? | Айни пайтда кўкрак билан эмизаяпсизми? | Yes: TD-06b | V |
| Q-P1 | Would you like to give blood regularly? | Сиз мунтазам равишда қон топширишни истайсизми? | No deferral; recorded as interest | V |
| Q-P2 | May we contact you in future? | Келгусида биз Сиз билан боғлана оламизми? | No deferral; a paper consent of the centre. Platform messaging consent stays in PRV-01 and NTF-02 | V |

### 7.3 Official form: yes/no health questions and answer mapping

| Code | Question | Official wording (uz-Cyrl) | Look-back | Trigger | Effect | Confirm |
|---|---|---|---|---|---|---|
| Q-01 | Do you feel well today? | Бугун Сиз ўзингизни яхши ҳис қилаяпсизми? | Today | No | No donation today (TS-02 logic); TS-13 | No |
| Q-02 | Do you suffer from a chronic disease (epilepsy, diabetes, cancer, heart or kidney disease, blood disease, chronic anaemia, stomach ulcer)? | Сурункали касалликлардан (эпилепсия, диабет, саратон, юрак, буйрак касалликлари, қон касаллиги, сурункали камқонлик, меъда яраси) азият чекмайсизми? | Ever | Has a disease | TS-13; physician checks PD-01, PD-03, PD-05, PD-08, PD-12, PD-17 | Phrasing: RBTC (CNF-40) |
| Q-03 | Are you regularly treated for any illness? | Сиз мунтазам равишда бирорта хасталикдан даволанасизми? | Current | Yes | TS-13 | No |
| Q-04 | Do you regularly receive treatment or take tablets? | Мунтазам равишда бирорта муолажа ва таблеткалар қабул қиласизми? | Current | Yes | TD-04a, TD-04b, TS-07 by medicine; otherwise TS-13 | No |
| Q-05 | Have you ever had hepatitis (jaundice) or brucellosis? | Илгари гепатит (сариқ), бруцеллёз билан касал бўлганмисиз? | Ever | Yes | Hepatitis: PD-06 or PD-09 after the physician confirms; brucellosis: TD-09 | Past hepatitis A: RBTC (CNF-35) |
| Q-06 | Has a doctor ever told you not to give blood? | Шифокор илгари Сизга қон топширмаслик ҳақида айтганми? | Ever | Yes | TS-13; Unified Donor Centre check (R-SCR-01) | No |
| Q-07 | Have you had any dental treatment in the last 2 weeks? | Сўнгги 2 ҳафта ичида бирорта стоматологик муолажаларни олганмисиз? | 2 weeks | Yes | Extraction: TD-01c; other dental work: TS-13 | Other dental work: RBTC (CNF-28) |
| Q-08 | Have you had a raised temperature in the last 3 weeks? | Сизда сўнгги 3 ҳафта ичида тана ҳарорати кўтарилганми? | 3 weeks | Yes | Respiratory infection: TD-03; other infection: TD-20; cause unknown: TS-13 | No |
| Q-09 | Have you had any vaccination in the last month? | Сўнгги бир ой ичида Сиз бирорта вакцинация олганмисиз (эмланганмисиз)? | 1 month | Yes | TD-15, TD-16, TD-17 or TD-24 by vaccine; rabies: TD-18 | No |
| Q-10 | In the last 3 months have you had night sweats, weight loss, chills, unexplained diarrhoea or enlarged lymph nodes? | Сўнгги 3 ой ичида ўзингизда тунда терга ботиш, вазн йўқотиш, қалтираш, диарея (сабабсиз ич кетиш) ва лимфатик тугунларнинг катталишишини кузатганмисиз? | 3 months | Yes | TS-13, class C | No |
| Q-11 | In the last 6 months have you been in contact with a person infected with hepatitis (jaundice) or HIV/AIDS? | Гепатит (сариқ) ва ОИВ/ОИТС билан зарарланган одам билан сўнгги 6 ой ичида алоқада бўлганмисиз? | 6 months | Yes | HIV: TD-10; hepatitis B or C: TD-12; hepatitis A: TD-13 | No |
| Q-12 | In the last 6 months have you had casual unprotected sex? | Сўнгги 6 ой ичида Сизда тасодифий, ҳимояланмаган жинсий алоқалар бўлганми? | 6 months | Yes | TS-19 (no duration is listed in Appendix 2) | MoH + RBTC (CNF-31) |
| Q-13 | In the last 6 months were you admitted to hospital, and why? | Сўнгги 6 ой ичида касалхонага ётқизилганмисиз? Қандай сабаб билан? | 6 months | Yes | TS-13 | No |
| Q-14 | Have you had surgery or another medical intervention (endoscopy)? | Жарроҳлик ёки бошқа тиббий аралашувларни (эндоскопия) бошдан кечирганмисиз? | No window | Yes | Endoscopy or biopsy: TD-01a; outpatient surgery: TD-01e; organ removal: PD-16; transplant: PD-20; otherwise TS-13 | Inpatient surgery: RBTC (CNF-28) |
| Q-15 | In the last 6 months have you received blood, plasma or albumin? | Сўнгги 6 ой ичида Сизга қон, плазма ёки альбумин қуйилганми? | 6 months | Yes | Blood or plasma: TD-02; albumin: TS-13 | Albumin: RBTC (CNF-28) |
| Q-16 | In the last 6 months have you been treated for a sexually transmitted infection (syphilis, gonorrhoea, chlamydia, genital ulcers or herpes)? | Сўнгги 6 ой ичида таносил инфекциялардан (захм, сўзак, хламидия, жинсий органлар яраси ёки герпес) даволанганмисиз? | 6 months | Yes | Syphilis: PD-06; other infections: TS-19 | MoH + RBTC (CNF-31) |
| Q-17 | In the last 6 months have you used shared needles, syringes or scarifiers? | Сўнгги 6 ой ичида умумий игналардан, шприцлардан ёки скарификаторлардан фойдаланганмисиз? | 6 months | Yes | TS-20 | MoH + RBTC (CNF-31) |
| Q-18 | In the last 6 months have you had a tattoo or a piercing (ear or body)? | Сўнгги 6 ой ичида татуировка (танага расм тушириш) ёки пирсинг (қулоқ, танани тешиш) қилганмисиз? | 6 months | Yes | TD-01b | No |
| Q-19 | Have you been held in a penitentiary institution? | Жазони ижро этиш муассасаларида бўлганмисиз? | Ever | Yes | TD-22 | RBTC (CNF-32) |
| Q-20 | Do you consent to your blood being tested for HIV/AIDS, hepatitis and syphilis? | Қонингизни ОИВ/ОИТС, гепатит, захм бўйича текширишга розилик берасизми? | Today | No | No donation (R-SCR-07) | No |
| Q-21 | What else would you like to add about your health? | Соғлиғингиз хусусида яна нималарни қўшимча қилишингиз мумкин? | Free text | Any text | TS-13 | No |
| D-01 | Declaration, date and signature | Мазкур саволларни ва нима учун бундай саволлар берилганлигини тушундим ва виждонан жавоб бердим. | Today | Missing | No donation | No |

The physician's block of Appendix 1 records blood group, haemoglobin, weight, temperature, pulse, blood pressure and signs of acute or chronic infection including HIV or hepatitis (yellow sclera, enlarged lymph nodes, skin rash, injection marks), then the decision: rejected permanently, rejected temporarily until a date, or selected with total volume, donation number and donation type, signed by the physician (V). DNR-02 and DNR-03 carry these fields.

### 7.4 Bedonor pre-check questions

Asked in the self-check (ELG-01), the home questionnaire (APT-05) and the bot; they cover Appendix 2 items the official form does not ask, or asks with a shorter look-back. All P; confirm RBTC (CNF-41).

| Code | Pre-check question | Trigger | Code applied | Why |
|---|---|---|---|---|
| PQ-01 | Have you drunk alcohol in the last 48 hours? | Yes | TD-07 | Not on the form |
| PQ-02 | Have you taken antibiotics in the last 14 days, or painkillers or aspirin in the last 3 days? When was the last dose? | Yes | TD-04a, TD-04b, TS-07 | The form asks only about regular medicines |
| PQ-03 | Women: are you menstruating, or did your period end less than 5 days ago? | Yes | TD-05 | Not on the form |
| PQ-04 | In the last 6 months: tattoo, piercing, acupuncture, endoscopy, biopsy, outpatient surgery, tooth extraction or abortion? On what date? | Yes | TD-01a to TD-01e | Q-14 has no date; Q-07 looks back 2 weeks only |
| PQ-05 | In the last 6 months did you come back from more than 2 months abroad? | Yes | TD-23 | Not on the form |
| PQ-06 | Have you had malaria in the last 3 years, or been in a malaria area in the last 6 months? | Yes | TD-11a, TD-11b | Not on the form |
| PQ-07 | Rabies vaccine in the last 12 months? COVID-19 or another vaccine in the last month? Mantoux test in the last 2 weeks? | Yes | TD-18, TD-24, TD-15 to TD-17, TD-19 | Q-09 looks back one month only |
| PQ-08 | COVID-19 in the last 2 months? | Yes | TD-25 | Not on the form |
| PQ-09 | Contact with a person living with HIV in the last 12 months? | Yes | TD-10 | Q-11 looks back 6 months but the deferral is 12 |
| PQ-10 | Typhoid in the last 12 months; rheumatic fever or brucellosis in the last 2 years; another infection in the last 6 months? | Yes | TD-14, TD-08, TD-09, TD-20 | Not on the form |
| PQ-11 | An allergy flare in the last 2 months? | Yes | TD-21 | Not on the form |
| PQ-12 | Are you fasting today, for example in Ramadan? | Yes | Advice: do not donate while fasting; choose a session after the fast is broken, having eaten and drunk (SCH-01 evening sessions) | Safety; the wording also needs a religious adviser |
| PQ-13 | Have you had a light meal today? | No | Advice only | UZ-PRAC light breakfast; UA "ate in the last 4 hours" |
| PQ-14 | In the next 24 hours will you do heavy or harmful work, drive professionally or work at height? | Yes | Advice; R-SCR-08 | UZ-REG Art. 49; UZ-LC Art. 283 |
| PQ-15 | Plasma donors: are your 6-monthly hepatitis certificate and yearly X-ray and ECG valid? | No | TS-06 | UZ-REG Art. 33 |

### 7.5 Gaps between the form and the deferral list (for RBTC)

| Gap | Official form | Appendix 2 | Bedonor handling |
|---|---|---|---|
| HIV contact | Looks back 6 months | 12 months | PQ-09 |
| Vaccinations | Looks back 1 month | Rabies 12 months | PQ-07 |
| Dental | Looks back 2 weeks | Extraction 6 months | PQ-04 |
| Surgery | No time window | 6 months (outpatient) | PQ-04; physician |
| Alcohol, menstruation, antibiotics, analgesics, travel, malaria, COVID-19, Mantoux, allergy, typhoid, rheumatic fever | Not asked | Listed | PQ-01 to PQ-11 |
| Sexual risk, other STIs, shared needles | Asked | No duration listed | Defaults pending CNF-31 |
| Q-02 | Negative phrasing | — | R-QST-08 |

## 8. Laboratory screening and result handling

### 8.1 Tests on every donation

| Test | Stage | Source (status) | Notes |
|---|---|---|---|
| Haemoglobin | Before donation | UZ-REG Art. 25(a) (V) | Thresholds §4.2 |
| ABO blood group | Before donation | UZ-REG Art. 25(a) (V) | Gives the "express-typed" level (§8.4) |
| ABO group and Rh (Rh-Hr system) | After donation, laboratory | UZ-REG Art. 25(b) (V) | Gives the "lab-confirmed" level |
| Incomplete immune antibodies and natural ABO antibody titre | After donation | UZ-REG Art. 25(b) (V) | Irregular-antibody screen (R-11); high titre (R-14) |
| ALT activity | After donation | UZ-REG Art. 25(b) (V) | Limit: CNF-24 |
| HBsAg | After donation | UZ-REG Art. 25(b) (V) | Hepatitis B |
| Anti-HCV antibodies | After donation | UZ-REG Art. 25(b) (V) | Hepatitis C |
| HIV-1 and HIV-2 antibodies and antigen | After donation | UZ-REG Art. 25(b) (V) | — |
| Antibodies to Treponema pallidum | After donation | UZ-REG Art. 25(b) (V) | Syphilis |
| Brucellosis serology | After donation | UZ-REG Art. 25(b) (V) | Uzbek-specific (R-08) |
| Malaria | After donation, in areas whose climate allows malaria | UZ-REG Art. 25(b) (V) | Area list: CNF-29 |
| Bilirubin | When the physician asks | UZ-REG Art. 26 (V) | — |
| Two-stage screening: immunoassay then nucleic-acid testing (PCR) | After donation | UZ-PP348 item 3(б): to be introduced by 01.01.2024; UZ-PP19 item 5: mandatory from 01.10.2026 (V) | Record both stages per marker (DEF-02); rollout per centre: RBTC (CNF-44) |
| Kell (K), C, c, E, e and weak D | First and second donations | Required in Russia, not in UZ-REG (RU-1166n App. 4, R) | RBTC (CNF-45) |
| HTLV, HEV, anti-HBc, West Nile virus, T. cruzi, CMV | — | UK and US (R) | Reference only; not Uzbek defaults |

Programme-specific tests (plasma, immune plasma and cell donors) are in §4.3. The minimum WHO set (HIV, hepatitis B, hepatitis C, syphilis) is covered (WHO, R).

### 8.2 Result statuses and consequences

Uzbek acts state the end points (blood destroyed, donor removed, exclusion reported; UZ-REG Arts. 10, 41) but not the testing algorithm. Bedonor uses the Russian algorithm of RU-1166n Appendix 4 as the default until RBTC confirms its own (CNF-42).

| Code | Result | Units | Donor status | Retest | Who tells the donor and how | Reporting | Source (status) | Confirm |
|---|---|---|---|---|---|---|---|---|
| R-01 | Negative on all markers | Released for processing; plasma enters quarantine (§9) | Unchanged | None | No message about infection tests; lab-confirmed group may be released (DPR-05) | None | RU-1166n App. 4 ¶15 (R) | No |
| R-02 | Initially reactive (first immunoassay) | Held | Unchanged | Repeat twice under the same conditions; two negatives make it negative | Nobody | None | RU-1166n App. 4 ¶15 (R) | RBTC (CNF-42) |
| R-03 | Repeat reactive, or PCR positive | Discarded; the donor's other units in stock held for look-back (DEF-07) | TS-09, class C | Confirmatory test at a reference laboratory (in Russia the AIDS centre for HIV) | Physician task only; no automated message | Journal of positive results (UZ-REG Art. 15) | RU-1166n App. 4 ¶16–17, 21–23 (R); UZ-REG Art. 15 (V) | RBTC (CNF-42) |
| R-04 | Confirmed positive: HIV, hepatitis B, hepatitis C or syphilis | All of the donor's units in stock destroyed; issued units traced | PL-01, permanent | None | Physician in person, or by phone after an identity check, with referral; contact recorded | Reason and date on the donor account card; sent to the Unified Donor Centre | UZ-REG Arts. 10, 18, 41 (V); RU-1166n App. 4 ¶26 (R); RU-797 ¶53 (R) | MoH (CNF-46, CNF-47) |
| R-05 | Indeterminate after repeat testing (HIV confirmation negative; HBV with anti-HBc negative; HCV or syphilis equivocal) | Units from that donation discarded | TS-10, 120 days | After at least 120 days, including anti-HBc; positive or indeterminate gives PL-02, negative reinstates | Physician contact task; the donor learns that a retest is needed in conversation only | Journal entry | RU-1166n App. 4 ¶16–20 (R) | RBTC (CNF-43) |
| R-06 | Anti-HBc positive after an equivocal HBsAg | Discarded | PL-01 | None | As R-04 | As R-04 | RU-1166n App. 4 ¶18 (R) | RBTC (CNF-42) |
| R-07 | Repeated non-specific reactions | Discarded | PL-03 | None | Physician contact | Journal | RU-1166n App. 2 (R) | RBTC (CNF-38) |
| R-08 | Positive brucellosis serology | Not used for transfusion; plasma for fractionation only if the physician applies the TD-09 exception | TS-17 | Physician decides | Physician contact | Journal | UZ-REG Art. 25, App. 2 item 9 (V); action P | RBTC (CNF-34) |
| R-09 | Positive malaria test | Discarded | TS-18 | — | Physician contact with referral | Journal | UZ-REG Art. 25, App. 2 item 11 (V); action P | RBTC (CNF-42) |
| R-10 | ALT above the limit | Not released | TS-08 | After at least 30 days | Class B notice after the physician confirms | None | P | RBTC (CNF-24) |
| R-11 | Irregular (allo)antibodies | Units from that donation not used for transfusion | TS-12 | After at least 180 days; positive again gives PL-04 | Physician contact | None | RU-1166n App. 4 ¶10–11 (R) | RBTC (CNF-43) |
| R-12 | ABO or Rh differs from an earlier or express result | Units held | TS-11; the group's confirmation level drops (DPR-01) | Confirmatory typing | Never automated | None | RU-1166n App. 2 item 9 (R); DEF-02 | RBTC (CNF-45) |
| R-13 | Weak or partial D in the donor | Normal use | Recorded as RhD-positive | — | The group certificate shows RhD-positive | None | RU-1166n App. 4 ¶7 (R) | RBTC (CNF-45) |
| R-14 | High natural anti-A or anti-B titre | Group O plasma-rich components flagged for group-specific use | Unchanged | — | Not notified | None | Titre measured under UZ-REG Art. 25 (V); use P | RBTC (CNF-51) |

| Parameter | Default | Source (status) | Confirm |
|---|---|---|---|
| `result.repeat_tests_after_initial_reactive_count` | 2 | RU-1166n App. 4 ¶15 (R) | RBTC (CNF-42) |
| `result.indeterminate_retest_after_days` | 120 | RU-1166n App. 4 ¶20 (R) | RBTC (CNF-43) |
| `result.alloantibody_retest_after_days` | 180 | RU-1166n App. 4 ¶10 (R) | RBTC (CNF-43) |
| `result.positive_contact_task_due_working_days` | 5 | P | MoH (CNF-46) |

### 8.3 Donor notification rules

| Rule | Definition | Source (status) |
|---|---|---|
| N-01 | No automated message (Telegram, SMS, push, email, in-app banner) ever states or implies a reactive, indeterminate or positive infection result. | UZ-REG Art. 9 (V); UZ-HL Art. 45 (R); PRV-02, NTF-03 |
| N-02 | A physician of the testing centre informs the donor of a confirmed positive in private (in person, or by phone after an identity check), gives a referral and records the contact. The platform creates the staff task and, only after staff decide, sends a neutral "please contact your centre" message. | UZ-REG Arts. 8, 10 (V); workflow P; MoH (CNF-46) |
| N-03 | Before every donation the donor is told that blood with infection markers is destroyed and the donor removed, and gives written consent to testing (Q-20). | UZ-REG Arts. 10, 19 (V) |
| N-04 | Negative infection results are not messaged one by one. Non-infection results the centre releases (lab-confirmed group, Hb, vital signs, other non-sensitive values) appear in the donor's results screen behind a second factor. | P; DPR-05, DPR-07 |
| N-05 | UZ-PP348 Appendix 1 item 14.1 requires the donor app to give "results of the donation and its laboratory tests, blood group and Rh". Bedonor meets it through N-04 and gives infection-related outcomes only through N-02. | UZ-PP348 (V); interpretation MoH (CNF-46) |
| N-06 | Deferral notices follow the class of §5.4. | P; CNF-33 |
| N-07 | Other centres see existence, class and end date only (OD-05). The exclusion report to the Unified Donor Centre is made by the centre (UZ-REG Art. 41), not by the platform, until OD-05 is settled. | UZ-REG Art. 41 (V); OD-05 |
| N-08 | SMS never carries medical terms; health-class templates say only that a message is waiting (NTF-03). | P |

### 8.4 Blood-group confirmation levels

| Level | How it is reached | Shown to the donor as | Used for | Source (status) |
|---|---|---|---|---|
| Self-declared | Entered by the donor | "Not confirmed" | Donor-facing only; matching shows a warning | P (DPR-01) |
| Express-typed | Pre-donation typing at a centre or at a typing event (DRV-07) | "Typed at a centre (express test)" | Replacement and general matching; not for group badges | UZ-REG Art. 25(a) (V); P |
| Lab-confirmed | Post-donation laboratory ABO and Rh | "Confirmed by laboratory" | All matching, group badges, group certificate (DPR-05) | UZ-REG Art. 25(b) (V) |
| Phenotype established | Two matching laboratory typings of extended antigens on different donations | "Phenotype confirmed" | Rare-donor registry (DEF-08), K-negative matching | RU-1166n App. 4 ¶7(в) (R); RBTC (CNF-45) |

R-GRP-01: A discrepancy (R-12) lowers the level until confirmatory typing, and removes group badges until then.

## 9. Plasma quarantine and recall

### 9.1 Status

UZ-REG contains no plasma quarantine rule (V: no such provision in the consolidated text). Its six-monthly hepatitis certificate for plasma donors (Art. 33) is a donor clearance, not a quarantine of the unit. PP-19 makes SOPs and safety protocols mandatory from 01.10.2026, which may introduce one. In Russia, fresh frozen plasma for clinical use is held at −25 °C or colder for at least 120 days and released only after a repeat sample from the donor tests negative (RU-797 ¶51–52; sanitary rules require a sample at least 4 months later; R). Ukraine uses six months (R). The open decision is OD-10 (owner RBTC); the defaults below apply until RBTC decides (CNF-48).

### 9.2 Parameters

| Parameter | Default | Source (status) | Confirm |
|---|---|---|---|
| `quarantine.plasma.enabled` | true for every plasma unit intended for clinical transfusion | P (RU-797) | RBTC (CNF-48, OD-10) |
| `quarantine.plasma.min_hold_days` | 120 | RU-797 (R) | RBTC (CNF-48, OD-10) |
| `quarantine.plasma.retest_sample_min_days_after_donation` | 120 | RU-797; Russian sanitary rules 4 months (R) | RBTC (CNF-48, OD-10) |
| `quarantine.plasma.retest_markers` | HIV, hepatitis B, hepatitis C, syphilis | RU-797 (R); markers of UZ-REG Art. 25 (V) | RBTC (CNF-48) |
| `quarantine.plasma.recall_reminder_days` | 120, 150 and 170 days after the donation | OD-10 default (P) | RBTC (CNF-48, OD-10) |
| `quarantine.plasma.decision_deadline_days` | 180; without a retest by then the centre records fractionation, pathogen reduction or discard | P (Russian practice inferred in research) | RBTC (CNF-48, OD-10) |
| `quarantine.plasma.retest_any_connected_centre` | true | DEF-04 (P); Russian national system practice (R) | RBTC (CNF-48) |
| `quarantine.plasma.next_donation_counts_as_retest` | true, when the sample is taken at least `retest_sample_min_days_after_donation` after the quarantined donation | P | RBTC (CNF-48) |
| `quarantine.plasma.source_donations` | Plasma apheresis; whole-blood donations only when the centre records that plasma for clinical use was made from them | P | RBTC (CNF-49) |
| `quarantine.plasma.storage_max_c` | −25 | RU-797; UK Red Book (R) | RBTC (CNF-52) |

### 9.3 Rules

| Rule | Definition | Source (status) |
|---|---|---|
| R-QUA-01 | The quarantine clock is per donation and starts on the collection date. | DEF-04 (P) |
| R-QUA-02 | Release needs a negative repeat sample on every retest marker. A reactive retest follows §8.2 and also condemns the quarantined unit. | RU-797 (R) |
| R-QUA-03 | The donor sees "Your plasma from DATE is waiting for your return after DATE" (ELG-05), class A. Reminders follow `recall_reminder_days` within the contact budget (SHD-08) and stop once a qualifying sample is recorded. | P |
| R-QUA-04 | The return visit counts as the retest and, if the donor donates, as a new donation; it earns the plasma-retest returner badge (GAM-03). | P |
| R-QUA-05 | Recall messages stop while the donor has a permanent deferral or a class C deferral; the unit then goes to the deadline decision. | P |

## 10. Compatibility (ABO, RhD and Kell)

The platform does not decide transfusions. It uses these tables to choose which donor groups a request may reach (RSP-01, MOD-01), to explain "who you can help" (DPR-05) and to name segments and badges (NTF-05, GAM-03).

### 10.1 Red cells and whole blood (ABO and RhD)

Rows are the recipient, columns the donor. Source: Australian Lifeblood matrix via research (R); RU-797 requires red cells identical or compatible by ABO, RhD and K (R).

| Recipient ↓ / Donor → | O− | O+ | A− | A+ | B− | B+ | AB− | AB+ |
|---|---|---|---|---|---|---|---|---|
| O− | Yes | No | No | No | No | No | No | No |
| O+ | Yes | Yes | No | No | No | No | No | No |
| A− | Yes | No | Yes | No | No | No | No | No |
| A+ | Yes | Yes | Yes | Yes | No | No | No | No |
| B− | Yes | No | No | No | Yes | No | No | No |
| B+ | Yes | Yes | No | No | Yes | Yes | No | No |
| AB− | Yes | No | Yes | No | Yes | No | Yes | No |
| AB+ | Yes | Yes | Yes | Yes | Yes | Yes | Yes | Yes |

### 10.2 Plasma and cryoprecipitate (ABO; RhD not required)

Source: Lifeblood via research (R); RU-797: AB plasma may be given to a recipient of any group in an emergency, and RhD and K compatibility are not required for plasma in adults (R). Cryoprecipitate follows this table (P; CNF-51).

| Recipient ↓ / Donor → | O | A | B | AB |
|---|---|---|---|---|
| O | Yes | Yes | Yes | Yes |
| A | No | Yes | No | Yes |
| B | No | No | Yes | Yes |
| AB | No | No | No | Yes |

### 10.3 Platelets

| Recipient | First choice | Alternatives the centre may accept | Notes |
|---|---|---|---|
| O | O | A, B, AB | RhD: RU-797 does not require RhD or K matching for apheresis platelets (R); many services prefer RhD-negative platelets for RhD-negative girls and women who may become pregnant (recalled, verify) |
| A | A | AB; O only if low-titre anti-A | As above |
| B | B | AB; O only if low-titre anti-B | As above |
| AB | AB | A, B; O only if low-titre | As above |

Sources: ABO-identical preference (research, inferred, R); RU-797: in an emergency group O or AB platelets may be given to any recipient (R); NHSBT: "A negative is the universal platelet type" (R). The policy Uzbek hospitals use: RBTC (CNF-51).

### 10.4 Kell

| Recipient | Compatible donor red cells | Source (status) |
|---|---|---|
| K-negative | K-negative only | RU-797 requires K-compatible red cells (R) |
| K-positive | K-positive or K-negative | RU-797 (R) |
| K status unknown | K-negative preferred for girls and women who may become pregnant and for emergency stock; emergency red cells in Russia are O RhD-negative K-negative | RU-797 (R); UK practice recalled (verify) |

Kell is not considered for plasma or platelets (RU-797, R). A donor's K status is known only after laboratory typing, which UZ-REG does not require (CNF-45).

### 10.5 Universal donors

| Component | Universal donor | Universal recipient | Notes | Source (status) |
|---|---|---|---|---|
| Red cells | O RhD-negative; K-negative for emergency stock | AB RhD-positive | 14 % of UK donors are O-negative; the Uzbek distribution is unknown (CNF-50) | Research (R) |
| Plasma, cryoprecipitate | AB, any RhD | O | AB donors are scarce, so AB plasma donors matter as much as O-negative red-cell donors | Research (R) |
| Platelets | No true universal type; NHSBT calls A RhD-negative the universal platelet type | None (antigen and plasma compatibility pull in opposite directions) | ABO-identical preferred (§10.3) | Research (R) |
| Granulocytes | Must be red-cell compatible with the recipient because the concentrate contains red cells | — | Recalled, verify | RBTC (CNF-51) |

### 10.6 Rules for matching and donor-facing copy

| Rule | Definition | Source (status) |
|---|---|---|
| M-01 | Replacement requests accept any group by default; the centre may set a need profile (SHD-06, MOD-01). | P |
| M-02 | For a group-specific request the accepted donor groups default to the compatible donors for the requested component: §10.1 for whole blood and red cells, §10.2 for plasma and cryoprecipitate, first choice plus the alternatives the moderator ticks for platelets and granulocytes. The moderator may narrow or widen (MOD-01). | P |
| M-03 | Group-specific matching uses lab-confirmed groups first, express-typed next; self-declared donors are reached only with a warning that their group may be wrong (RSP-01). | P |
| M-04 | Red cells for an RhD-negative recipient: RhD-negative donors only. | §10.1 (R) |
| M-05 | A request marked "K-negative required" reaches only donors with a laboratory K-negative result. | P |
| M-06 | "Who you can help" (DPR-05) uses the donor's lab-confirmed group with §10.1–10.3 in plain words and adds that every group helps a replacement case. | P |
| M-07 | Group badges ("universal donor", "Rh-negative club"; GAM-03) need the lab-confirmed level; a weak-D donor is RhD-positive (R-13). | P |
| M-08 | Need indicators (STK-02) and appeals target groups whose own stock is low; substituting compatible groups is a clinical step outside the platform. | P |

## 11. Component shelf lives and storage

Sources: RU-797 Appendix 2, UK Red Book chapter 7 and 21 CFR 610.53, via research (R). No Uzbek act with shelf lives was found; every default needs RBTC confirmation for the bag systems, additives and pathogen-reduction methods Uzbek centres use (CNF-52).

| Component | Storage | Default shelf life | Parameter | Russia | UK | US |
|---|---|---|---|---|---|---|
| Whole blood in CPDA-1 | +2 to +6 °C | 35 days | `shelf_life.whole_blood_cpda1_days` = 35 | Per anticoagulant | — | CPD 21 days; CPDA-1 35 days |
| Red cells in CPD, no additive | +2 to +6 °C | 21 days | `shelf_life.red_cells_cpd_days` = 21 | Per preservative | — | 21 days |
| Red cells in CPDA-1 | +2 to +6 °C | 35 days | `shelf_life.red_cells_cpda1_days` = 35 | Per preservative | — | 35 days |
| Red cells in additive solution | +2 to +6 °C | 42 days | `shelf_life.red_cells_additive_days` = 42 | Per preservative | 35 days | 42 days |
| Red cells after the system is opened (for example washed) | +2 to +6 °C | 24 hours | `shelf_life.red_cells_open_system_hours` = 24 | — | — | 24 hours |
| Frozen red cells | −65 °C or colder | 10 years | `shelf_life.red_cells_frozen_years` = 10 | — | — | 10 years |
| Platelets, apheresis or pooled | +20 to +24 °C with continuous agitation | 5 days; 7 days with pathogen reduction or bacterial screening | `shelf_life.platelets_days` = 5; `shelf_life.platelets_extended_days` = 7 | 5 days; 7 with pathogen inactivation | 5 days; 7 with screening or pathogen inactivation | 5 days |
| Fresh frozen plasma | −25 °C or colder | 36 months | `shelf_life.plasma_frozen_months` = 36 | 36 months | 36 months | 1 year at −18 °C or colder |
| Thawed plasma | +22 °C or +4 °C | 4 hours at room temperature or 120 hours refrigerated; never refrozen | `shelf_life.plasma_thawed_room_hours` = 4; `shelf_life.plasma_thawed_fridge_hours` = 120 | — | Same | — |
| Cryoprecipitate | −25 °C or colder | 36 months | `shelf_life.cryoprecipitate_months` = 36 | 36 months | 36 months (inferred) | 1 year |
| Granulocytes | +20 to +24 °C, no agitation | 24 hours | `shelf_life.granulocytes_hours` = 24 | 24 hours | By midnight of day 1 after collection; irradiated | 24 hours |
| Albumin, immunoglobulin | Per label | Per the manufacturer's batch label | — | — | — | — |

R-SHL-01: The expiry on the unit label, when the centre records it, always wins; catalogue values only estimate expiry when no label date exists (STK-04). P.
R-SHL-02: Short shelf lives make platelet and granulocyte needs perishable: appeals for them always carry an end time; plasma availability also depends on §9. P.

## 12. Regular-donor and honorary-donor (Faxriy donor) rules

### 12.1 Regular donor and the family entitlement

| Item | Rule | Parameter | Source (status) | Confirm |
|---|---|---|---|---|
| Definition | A donor who gives blood at least three times a year | `recognition.regular_donor.min_donations_count` = 3 | UZ-PP348 item 4(в) (V) | No |
| Counting window | Rolling 12 months ending today | `recognition.regular_donor.window` = rolling_12_months | P; PP-348 says "a year" | MoH (CNF-53) |
| Donation types | All allogeneic types (whole blood and components) | `recognition.regular_donor.types` = all_allogeneic | P; PP-348 says "give blood" | MoH (CNF-53) |
| Basis | Free donations only | `recognition.regular_donor.counts_paid` = false | P (GAM-07); PP-348 does not say "free" | MoH (CNF-53) |
| Replacement donations | Count | `recognition.regular_donor.counts_replacement` = true | OD-02 default | MoH (OD-02, CNF-53) |
| Entitlement | During inpatient treatment the donor and close relatives receive blood and its components free of charge when needed | — | UZ-PP348 item 4(в) (V) | How hospitals verify it: MoH (CNF-53) |
| Close relatives | Parents, spouse, children, brothers and sisters, the spouse's parents | `recognition.regular_donor.relatives` = parents, spouse, children, siblings, parents_in_law | UZ-PP348 item 4(в) (V) | No |
| Expiry | Status ends when fewer than 3 counted donations remain in the window; the countdown shows that date | — | P (GAM-07) | No |
| Proof | Regular-donor proof issued by the centre (DNR-06) with a verification code (PUB-10) | — | P | MoH (CNF-53) |

### 12.2 Honorary donor: "O'zbekiston Respublikasi faxriy donori"

| Item | Rule | Parameter | Source (status) | Confirm |
|---|---|---|---|---|
| Whole-blood threshold | At least 40 free donations of blood | `recognition.faxriy.whole_blood_count` = 40 | UZ-RES202 ¶1; UZ-LAW Art. 21 (V) | No |
| Component threshold | At least 60 free donations of components | `recognition.faxriy.component_count` = 60 | UZ-RES202 ¶1 (V) | No |
| Mixed history | Two separate counters; whole-blood and component donations do not combine | `recognition.faxriy.mixed_counting` = separate | P; the Uzbek text is silent (Russia combines, for example 25 blood donations plus plasma to a total of 40) | MoH (CNF-54) |
| Cell apheresis | Platelet, red-cell and granulocyte donations count as components, because blood cells are components under the law | — | UZ-LAW Art. 2 (V); application P | MoH (CNF-54) |
| Paid donations | Never count | `recognition.faxriy.counts_paid` = false | UZ-LAW Art. 21 "systematically and free of charge"; UZ-RES202 "free" (V) | No |
| Citizenship | Citizens; non-citizens may also be awarded | — | UZ-RES202 ¶1 (V) | No |
| Award decision | Order of the Minister of Health on nominations by heads of the Ministry's central, territorial and structural units; the order is published in Ministry media | — | UZ-RES202 ¶2 (V) | No |
| Ceremony | 14 June, World Blood Donor Day, by the Minister or on the Minister's behalf | `recognition.faxriy.award_day` = 06-14 | UZ-RES202 ¶3 (V) | No |
| One-time reward | 15 times the base calculation amount (BRV) | `recognition.faxriy.reward_brv_multiple` = 15 | UZ-LAW Art. 21; UZ-RES202 ¶3¹; UZ-PP348 item 4(а) (V) | No |
| Reward amount | 6,600,000 so'm at a BRV of 440,000 so'm from 01.09.2026 | `constant.brv_uzs` = 440000, effective 2026-09-01 | Research (R) | Legal (CNF-56) |
| Rights after the award | Annual leave at a convenient time; free use of all urban public transport except route and line taxis; out-of-turn vouchers to state sanatoriums and resorts | — | UZ-LAW Art. 21; UZ-RES202 ¶3¹; UZ-LC Art. 228 (V) | No |
| Frequency | As a rule once per person | `recognition.faxriy.awarded_once` = true | UZ-RES202 ¶4 (V) | No |
| Badge | Worn on the left of the chest below state awards; the official design is never reused in platform badges | — | UZ-RES202 ¶5 and Appendix 2 (V) | No |
| Platform states | In progress → application-ready (threshold reached on verified free donations) → nominated by the centre (RPT-03) → consolidated nationally (GMA-04) → awarded (order reference recorded) | — | P (GAM-06) | No |

### 12.3 Milestone certificates and platform tiers

| Item | Rule | Source (status) | Confirm |
|---|---|---|---|
| State certificates | PP-348's programme orders a system of certificates of I, II and III degree for donors who gave blood 10, 20 and 30 times | UZ-PP348 Appendix 1 item 11.3 (V) | Degree per count and whether it is in force: MoH (CNF-55) |
| Path badges | Badges at 10, 20 and 30 counted donations on the way to 40 or 60 (GAM-06), aligned with the state certificates | P | No |
| Tier names | GAM-02 tiers are product rules (GMA-02). Tier names must not use "regular" (doimiy) or "honorary" (faxriy), which are legal statuses | P | No |

### 12.4 What counts toward each status

| Ledger record | Regular-donor status | Faxriy whole-blood counter | Faxriy component counter | Tiers, badges, leaderboards | Source (status) |
|---|---|---|---|---|---|
| Free whole blood, centre-recorded | Yes | Yes | No | Yes | §12.1, §12.2 |
| Free plasma, platelet, red-cell or granulocyte apheresis | Yes (CNF-53) | No | Yes | Yes | UZ-RES202 (V); P |
| Paid donation, including immune plasma | No (CNF-53) | No | No | Ledger only with a "paid" chip; excluded from leaderboards and tiers (OD-03) | UZ-LAW Art. 21 (V); OD-03 |
| Free replacement (relative) donation | Yes (OD-02) | Yes | Yes | Yes | OD-02 |
| Autologous donation | No | No | No | No | SHD-03 |
| Self-reported, not yet verified | No | No | No | No | SHD-05, GAM-01 |
| Verified historical or outside donation (DNR-08, GMA-08) | Yes, if inside the window | Yes, if free | Yes, if free | Yes | GAM-01; donations abroad and before 2014: MoH (CNF-54) |
| Under-collected or interrupted donation | No (CNF-53) | No (CNF-54) | No (CNF-54) | "Attempted donation" behaviour badge only | P |
| Visit deferred at screening | No | No | No | Behaviour badge only | P |
| Ledger record reversed | Recalculated | Recalculated | Recalculated | Recalculated | SHD-05 |

## 13. Donor guarantees: days off, meals and compensation

| Guarantee | Rule | Value | Parameter | Legal basis (status) | Confirm |
|---|---|---|---|---|---|
| Release from work | On the day of the medical examination and the day of donation the donor is released from work and keeps average earnings; if both happen in one visit this is one day | 1 day, or 2 if examination and donation fall on different days | `benefit.paid_release_exam_day` = true; `benefit.paid_release_donation_day` = true | UZ-LAW Art. 20; UZ-LC Art. 283 (V) | No |
| Students and military | Students are released from classes; military personnel from duties, watches and other service on those days | — | — | UZ-LAW Art. 20 as amended by ZRU-957 (V) | No |
| Extra rest day | One paid rest day immediately after each donation day; at the donor's wish added to annual leave or used at another time within one year | 1 day per donation day | `benefit.extra_rest_days_per_donation` = 1; `benefit.extra_rest_day_use_within_months` = 12 | UZ-LAW Art. 20; UZ-LC Art. 283 (V) | No |
| Donation during leave, a weekend or a public holiday | Another rest day at the employee's wish | 1 day | — | UZ-LC Art. 283 (V) | No |
| Working on the donation day | Only by agreement with the employer and never in harmful or dangerous work; then another rest day at the employee's wish | 1 day | — | UZ-LC Art. 283 (V) | No |
| Heavy or harmful work | At least 12 hours between donation and return to such work | 12 hours | `eligibility.heavy_work.min_rest_hours` = 12 | UZ-REG Art. 49 (V) | How it combines with the next row: legal (CNF-58) |
| Especially harmful or heavy work, evening shifts, overtime | PP-348's programme orders local authorities to ban such work on the donation day and the next day | Donation day and next day | `benefit.no_hazardous_work_days` = 2 | UZ-PP348 Appendix 1 item 7.6 (V, a programme measure) | Whether it is codified: legal (CNF-58) |
| Proof for the employer | Certificate (spravka) or other document issued by the blood service | — | — | UZ-LC Art. 283 (V); DNR-06 | No |
| Donor deferred at screening | Certificate of examination stating the time spent | — | — | UZ-REG Art. 42 (V) | No |
| Drink before donation | Cold drink or sweet tea | — | — | UZ-REG Art. 22 (V) | No |
| Meal after donation | Free meal or money for the meal | — | — | UZ-LAW Art. 17; UZ-REG Art. 22 (V) | Cash or meal per centre: RBTC (CNF-57) |
| Meal norm | 3 % of the minimum wage (MROT), the same in every region | 40,800 so'm at an MROT of 1,360,000 so'm from 01.09.2026 | `benefit.meal_allowance_percent_of_mrot` = 3; `constant.mrot_uzs` = 1360000, effective 2026-09-01 | UZ-PP348 item 4(г) (V); MROT value (R) | Legal (CNF-57) |
| Donor certificate | Donor guvohnomasi after a repeat donation, approved by the head of the blood service | — | — | UZ-REG Art. 40 (V) | What counts as "repeat": RBTC (CNF-60) |
| Free examination | Medical examination and health documents are free | — | — | UZ-LAW Art. 9 (V) | No |
| Harm to health | Right to compensation for harm to health | — | — | UZ-LAW Art. 17 (V) | No |
| Free blood for the family | See §12.1 | — | — | UZ-PP348 item 4(в) (V) | CNF-53 |
| Faxriy donor rights | See §12.2 | — | — | UZ-LAW Art. 21 (V) | No |
| Income tax | Donor compensation and the Faxriy reward are exempt from personal income tax | — | — | Tax Code Art. 369 per the LexUz note to UZ-LAW Art. 17; buxgalter.uz (R) | Legal (CNF-59) |
| Immune donors' pay | Indexed with increases in the minimum wage; no money passes through Bedonor (DEF-10) | — | — | UZ-PP348 item 4(д) (V) | No |

R-BEN-01: Bedonor never pays donors and never handles money; it issues documents (DNR-06) and explains rights (DPR-06).
R-BEN-02: Every amount derived from MROT or BRV is computed from `constant.*` values with effective dates (CFG-03), never typed into copy.

## 14. Adverse reactions

### 14.1 Categories

Source: UK Red Book 5.10, which adopts the ISBT/IHN/AABB 2014 standard, via research (R). The standard itself was not read; categories and grades need RBTC confirmation (CNF-61).

| Code | Category | Examples |
|---|---|---|
| A | Local complications | Haematoma or bruise, arterial puncture, delayed bleeding, nerve injury or irritation, other arm pain, thrombophlebitis |
| B | Vasovagal reactions | Immediate or delayed; with or without loss of consciousness; with or without injury |
| C | Apheresis complications | Citrate reaction, haemolysis, air embolism, infiltration |
| D | Allergic reactions | Local; generalised, including anaphylaxis |
| E | Major cardiovascular events | Acute cardiac symptoms, myocardial infarction, cardiac arrest, transient ischaemic attack, stroke, death |
| F | Other | Anything not above |

### 14.2 Severity, imputability and timing

| Attribute | Values | Parameter | Source (status) | Confirm |
|---|---|---|---|---|
| Severity grade | 1 mild, 2 moderate, 3 severe, 4 life-threatening, 5 death | `adverse.severity_grades` = 1..5 | Research, recalled (R) | RBTC (CNF-61) |
| Serious complication | Grade 3 or higher, or any hospital admission, intervention to prevent permanent damage, disability lasting more than a year, or death | `adverse.serious_min_grade` = 3 | Research, recalled (R) | RBTC (CNF-61) |
| Imputability | Definite, probable, possible, unlikely, excluded | — | Recalled (verify) | RBTC (CNF-61) |
| Timing | Immediate (on site) or delayed (after leaving the site) | — | Research, recalled (R) | RBTC (CNF-61) |
| Observation after donation | At least 15 minutes of seated rest | `adverse.observation_minutes` = 15 | UK and UA 15 minutes; Belarus 30 minutes (R) | RBTC (CNF-63) |

### 14.3 Uzbek emergency-care list

UZ-REG Appendix 3 (V) lists the emergencies every blood service must be equipped for, with the emergency kit and first measures: fainting (category B), collapse (B or E), exertional angina (E), anaphylactic shock (D) and clinical death (E). In every such complication a specialised ambulance team is called at the same time as first aid is given. Appendix 3 also lists the emergency equipment a blood service must keep. These are clinical instructions for staff; Bedonor only records them (R-ADV-02).

### 14.4 Recording, reporting and follow-up

| Rule | Definition | Parameter | Source (status) | Confirm |
|---|---|---|---|---|
| R-ADV-01 Record | Every reaction is recorded on the visit with category, grade, timing, imputability, actions taken, whether an ambulance was called and the outcome (DNR-05). | — | P | No |
| R-ADV-02 Appendix 3 events | Fainting, collapse, angina, anaphylaxis and clinical death record "ambulance called". | — | UZ-REG Appendix 3 (V) | No |
| R-ADV-03 Serious events | Grade 3 or higher: the centre's medical lead is told within 24 hours and the event enters the regulator report. | `adverse.serious_notify_lead_hours` = 24 | P; the UK reports serious donor complications to its regulator yearly (R) | National duty: MoH (CNF-62) |
| R-ADV-04 Vasovagal with loss of consciousness | The next donation needs physician review (a flag, not a deferral). | — | P | RBTC (CNF-63) |
| R-ADV-05 Vasovagal with injury, anaphylaxis, major cardiovascular event | TS-15 until physician review. | — | P | RBTC (CNF-63) |
| R-ADV-06 Apheresis complication | The apheresis programme is suspended until physician review; whole blood is unaffected. | — | P | RBTC (CNF-63) |
| R-ADV-07 Delayed reactions | Collected through the day-3 check (LCY-01) or a self-report (ELG-04) within 14 days and attached to the visit. | `aftercare.reaction_check_day` = 3; `aftercare.self_report_window_days` = 14 | P (NHSBT two-week window, R) | RBTC (CNF-65) |
| R-ADV-08 Illness after donation | An illness reported within 14 days opens a post-donation information case (DEF-07, TS-14). | `aftercare.illness_report_window_days` = 14 | UK and Scottish practice (R) | RBTC (CNF-65) |
| R-ADV-09 Messages | Messages about reactions are class B, never imply fault and reuse the advice of §15. | — | P | No |

## 15. Preparation and post-donation advice

Donor-facing copy for the knowledge base (PUB-02), reminders (APT-04) and aftercare messages (LCY-01). Wording is non-emotive by default and needs medical review before publication (CNF-64).

| Phase | Advice | Source (status) | Confirm |
|---|---|---|---|
| Days before | Sleep well, eat normally, avoid fatty, fried and spicy food the day before | UZ-PRAC qonber.uz (R); Belarus (R) | RBTC (CNF-64) |
| 72 hours before | No painkillers or salicylates such as aspirin; platelet donors no aspirin-type medicines for 3 days | UZ-REG Appendix 2 item 4; Art. 35 (V) | No |
| 48 hours before | No alcohol | UZ-REG Appendix 2 item 7 (V) | No |
| Morning of the donation | A light breakfast, never on an empty stomach; drink extra water (about 500 mL before donating) | UZ-PRAC (R); NHSBT (R) | RBTC (CNF-64) |
| What to bring | Passport, ID card or new-format driving licence; military personnel their military document; foreigners an ID card or national passport | UZ-REG Art. 12 (V) | No |
| Fasting | Do not donate while fasting; in Ramadan choose a session after the fast is broken, having eaten and drunk | P | RBTC and religious adviser (CNF-41) |
| At the centre | A cold drink or sweet tea is offered before the donation | UZ-REG Art. 22 (V) | No |
| Immediately after | Rest at least 15 minutes; tell staff if you feel unwell; if you feel faint, lie down with your legs raised; if the arm bleeds, press on it and raise it for 5 minutes | UK, UA (R); UZ-REG Appendix 3 position (V) | RBTC (CNF-64) |
| Bandage | Keep the bandage on for 2–4 hours | UZ-PRAC qonber.uz, hematology.uz (R); UK plaster 6 hours | RBTC (CNF-64) |
| Meal | Take the meal or the meal money you are entitled to | UZ-REG Art. 22 (V) | No |
| Rest of the day | No heavy lifting with the donation arm; no strenuous exercise or alcohol for 24 hours; extra fluids and regular meals for 2 days; avoid driving for 2 hours | UK, US, UA, Belarus (R) | RBTC (CNF-64) |
| Work | You are entitled to the rest day after the donation; no heavy or harmful work for at least 12 hours (§13) | UZ-LAW Art. 20; UZ-LC Art. 283; UZ-REG Art. 49 (V) | Legal (CNF-58) |
| Plasma donors | Drink 1.5–2 litres of water a day around plasma donations | UA (R) | RBTC (CNF-64) |
| Why intervals exist | Plasma volume recovers in 2–3 days, red cells in about 5 weeks, haemoglobin in 6–12 weeks | Research citing published literature and NHSBT (R) | RBTC (CNF-64) |
| Report back | Contact the centre if you fall ill within 14 days or notice a reaction (bruise, fainting, numbness); answer the day-3 check | NHSBT, SNBTS (R); LCY-01, ELG-04 | RBTC (CNF-65) |
| Impact | You will be told when your blood was used, within 5 days of the centre recording it | UZ-PP348 Appendix 1 item 9.4 (V); LCY-04 | No |

## 16. Where each feature uses these rules

| Feature | Sections and codes |
|---|---|
| SHD-03 Catalogue | §2, §10, §11 |
| SHD-05 Ledger | §2.3, §12.4 |
| SHD-06 Replacement case | §2.3, M-01, §12.4 |
| RUL-01 Rule profiles | §1 and every parameter |
| RUL-02 Next-eligible-date calculator | §1.4, §3, §4.3, R-DEF-01 |
| RUL-03 Deferral catalogue | §5, §6 |
| RUL-04 Screening thresholds | §4 |
| RUL-05 Questionnaire | §7 |
| RUL-06 Volume, apheresis and clearances | §2.2, §4.3, §9 |
| CFG-01, CFG-02, CFG-03 Editors and constants | Every parameter; §12 and §13 constants |
| ELG-01 Self-check | §5, §7.4, level L4 |
| ELG-03 Travel, medication and vaccine check | TD-04, TD-11, TD-15 to TD-19, TD-23, TD-24 |
| ELG-04 Illness and reaction self-report | §14.4 |
| ELG-05 Plasma recall | §9 |
| DEF-01 Deferral management | §5, §6, §5.4, §8.3 |
| DEF-02 Laboratory results | §8.1, §8.2, §8.4 |
| DEF-03 Positive and indeterminate results | §8.2, §8.3 |
| DEF-04 Plasma quarantine | §9 |
| DEF-06 Apheresis qualification | §4.3, TS-06 |
| DEF-07 Look-back | R-03, R-04, TS-14 |
| DEF-08 Rare donors | §8.4, §10 |
| DEF-10 Paid and immune programmes | §2.3, §4.1 |
| DNR-01 Check-in | R-SCR-01 |
| DNR-02 Questionnaire review | §7 |
| DNR-03 Vital signs | §4.2 |
| DNR-04 Donation recording | §2.2, §3.1 |
| DNR-05 Adverse reactions | §14 |
| DNR-06 Documents | §13, §12.1 |
| DPR-05 Group reveal | §8.4, M-06 |
| DPR-06 Benefits | §13 |
| DPR-07 Health results | §8.3 |
| GAM-02, GAM-03, GAM-05 Tiers, badges, leaderboards | §12.3, §12.4, M-07 |
| GAM-06 Faxriy tracker | §12.2, §12.4 |
| GAM-07 Regular donor | §12.1, §12.4 |
| RPT-03, GMA-04 Nominations | §12.2 |
| APT-02, APT-07 Booking and walk-in intent | §3, §4.3 |
| APT-04, APT-05 Reminders and home questionnaire | §7, §15 |
| LCY-01 Aftercare | §14.4, §15 |
| LCY-02 Deferral and interval-end notices | §5.4 |
| LCY-04 Impact messages | §15 |
| RSP-01 Matching | §3, §10.6 |
| SCH-01 Slots | §2.1, §2.2 |
| STK-02, STK-04 Stock | §10.5, §11 |
| PUB-02 Knowledge base | §5, §6, §15 |

## 17. Confirmation register

Every value marked "Confirm" above. Until the owner answers, PRDs assume the default and link the CNF row. Owners: MoH = Ministry of Health; RBTC = Republican Blood Transfusion Center; legal = Bedonor's legal counsel.

| ID | Item to confirm | Default assumed | Owner | Section | Related |
|---|---|---|---|---|---|
| CNF-01 | National standard whole-blood volume | 450 mL (legal maximum 500 mL plus 40 mL samples) | RBTC | §2.1, §2.2 | SHD-03, DNR-04 |
| CNF-02 | Needle and procedure times and slot lengths per donation type | WB 60, plasma 75 (first 90), platelets 120, red cells 60/90, granulocytes 120, multicomponent 120 minutes | RBTC | §2.1, §2.2 | SCH-01 |
| CNF-03 | Apheresis volume and yield rules absent from Uzbek law | Plasma 10 mL/kg with 600 mL cap; red cells 200/400 mL; multicomponent 750 mL; granulocytes 10×10⁹; end-of-procedure platelets 100×10⁹/L | RBTC | §2.1, §2.2 | RUL-06, DNR-04 |
| CNF-04 | Whether single and double red-cell and granulocyte apheresis are offered in Uzbekistan, and to whom | Offered only where a centre enables them (ONB-05) | RBTC | §2.1 | SHD-03, ONB-05 |
| CNF-05 | Whether "reserve" and "replacement (relative)" remain official donor categories (absent from the current UZ-REG text) | Practice tags only; replacement is a case link | MoH | §2.3 | SHD-03, DNR-01 |
| CNF-06 | Weight and height boundary: Art. 24 "50 kg or less, 150 cm or less" versus Art. 44 "less than"; whether either condition alone triggers | Art. 24 applies; either condition triggers the written conclusion | MoH | §2.2, §4.2, TS-03 | RUL-04, DNR-03 |
| CNF-07 | Art. 48 read in both directions (plasma followed by any other type: one month) | One month both ways | RBTC + MoH | §3.2, §3.3 | RUL-02; proposed OD |
| CNF-08 | Plasma-to-plasma default within the legal 7–14 days | 14 days, floor 7 days | RBTC | §3.3 | RUL-02, APT-02 |
| CNF-09 | Red-cell apheresis intervals relative to whole blood | Single unit treated as whole blood (men 2, women 3 months); double units per Russia (90/120 days) | RBTC | §3.2, §3.3 | RUL-02 |
| CNF-10 | Intervals between cell-apheresis types and after double red cells or granulocytes | Russian values (14–60 days) | RBTC | §3.2, §3.3 | RUL-02 |
| CNF-11 | Multicomponent procedure uses the longest component interval | Yes | RBTC | R-INT-03 | RUL-02 |
| CNF-12 | Under-collected donations count as full donations for intervals and caps | Yes | RBTC | R-INT-04 | RUL-02, DNR-04 |
| CNF-13 | Autologous donation starts the whole-blood interval | Yes, unless the physician records otherwise | RBTC | R-INT-06 | RUL-02 |
| CNF-14 | Calendar-month arithmetic; rolling 365-day window for "per year"; plasma-break counter reset after a one-month gap | As stated | MoH + RBTC | R-DATE-03, R-DATE-06, R-INT-09, §3.4 | RUL-02 |
| CNF-15 | Annual caps absent from Uzbek law and red-cell equivalents | Platelets 24, double red cells 2, granulocytes 3; double red cells count 2 toward the whole-blood cap | RBTC | §3.4 | RUL-02 |
| CNF-16 | National whole-blood cap for men: law 5 a year, RBTC practice 4 | 5 (law); centres may tighten to 4 | RBTC | §3.4 | RUL-02, ONB-05 |
| CNF-17 | Whether the 12 L annual plasma cap excludes anticoagulant and samples | Excludes them | RBTC | §3.4 | RUL-06 |
| CNF-18 | Upper age: routine 60, physician-approved to 65, approval valid 12 months, none after 65 | As stated | MoH + RBTC | §4.1, TS-04 | RUL-04 |
| CNF-19 | First-time donors over 60 (approval and fixed sites only); lapsed after 24 months | As stated | RBTC | §4.1 | RUL-04, RUL-05 |
| CNF-20 | Vital signs: one re-measurement after 10 minutes; no physician override of the legal ranges; next-day return | As stated | RBTC | §4.2, TS-02 | RUL-04, DNR-03 |
| CNF-21 | Haemoglobin rules absent from Uzbek law: venous retest band 5 g/L, review above 180/165 g/L, low-Hb deferral at least 30 days | As stated | RBTC | §4.2, TS-01 | RUL-04, DNR-03 |
| CNF-22 | Apheresis laboratory thresholds and platelet-programme entry steps (Russian and UK values) | As in §4.3 | RBTC | §4.3, TS-05 | RUL-06, DEF-06 |
| CNF-23 | Double red cells: men only, at least 20 years, 70 kg, Hb 140 g/L | As stated | RBTC | §4.1, §4.2, PL-06 | RUL-04 |
| CNF-24 | ALT upper limit and consequence | Laboratory reference range; units not released; donor deferred at least 30 days | RBTC | §4.3, TS-08, R-10 | DEF-02 |
| CNF-25 | Operational meaning of the 7-day validity of infection screening (Art. 27) | Stored as a parameter; no workflow uses it until RBTC explains | RBTC | R-SCR-04 | DEF-02 |
| CNF-26 | Appendix 2 item 1 terms: "tissue injury during vaccination" and "needle puncture" (does licensed acupuncture count) | Both defer 6 months | RBTC | TD-01b, TD-01f | RUL-03 |
| CNF-27 | Corneal and dura mater grafts and allogeneic stem cells listed as 6-month (not permanent) deferrals despite prion risk | 6 months as written | MoH | TD-01g to TD-01i | RUL-03; proposed OD |
| CNF-28 | Unlisted situations: miscarriage, inpatient surgery, non-extraction dental treatment, albumin received | Miscarriage 6 months (as abortion); the others physician review | RBTC | TD-01d, TD-01e, Q-07, Q-14, Q-15, Q-W2 | RUL-03, RUL-05 |
| CNF-29 | Malaria-endemic stay: default within the legal 4–6 months, and the list of endemic areas and climates | 6 months; list maintained in CFG-02 | RBTC | TD-11b, §8.1 | ELG-03 |
| CNF-30 | Stay abroad over 2 months: continuous or cumulative, counted from return | Continuous stay, 6 months from return | MoH | TD-23 | ELG-03 |
| CNF-31 | Durations for sexual risk, other sexually transmitted infections and shared needles (asked but not listed) | 6 months from the last exposure; other STIs 6 months after recovery | MoH + RBTC | Q-12, Q-16, Q-17, TS-19, TS-20 | RUL-03, RUL-05 |
| CNF-32 | Release from prison: how "examination and pre-donation infection testing" works in practice | Physician review plus a test sample before collection | RBTC | TD-22, Q-19 | RUL-03 |
| CNF-33 | Confidentiality class of every deferral code | As in §5.2, §5.3, §5.4 | RBTC + legal | §5.4 | DEF-01, NTF-03, LCY-02 |
| CNF-34 | Brucellosis: fractionation exception and handling of positive serology | Physician review; plasma to fractionation only by recorded exception | RBTC | TD-09, TS-17, R-08 | DEF-02, DEF-03 |
| CNF-35 | Whether past hepatitis A or childhood jaundice falls under PD-06 or PD-09 | Physician review (no automatic permanent deferral) | RBTC | PD-06, PD-09, Q-05 | RUL-03 |
| CNF-36 | Ulcer, pancreatitis and colitis "in exacerbation" listed as permanent | Permanent as written | MoH | PD-08 | RUL-03 |
| CNF-37 | Wording of permanent item 6 (typhus; positive marker results) | As translated | MoH | PD-06 | RUL-03 |
| CNF-38 | Adoption of Russian laboratory-driven permanent deferrals (repeated non-specific reactions, repeated alloantibodies, anti-A1) | Adopted | RBTC | PL-03, PL-04, PL-07, R-07 | DEF-01, DEF-03 |
| CNF-39 | Procedure for lifting a permanent deferral entered in error | Physician with written reason and second approval | RBTC | R-PRM-01 | DEF-01 |
| CNF-40 | Pre-filled drafts, a "since your last donation" variant and plain-language wording (Q-02 phrased negatively) | Allowed with the official text kept on the signed form | RBTC | R-QST-07, R-QST-08, Q-02 | RUL-05, APT-05 |
| CNF-41 | Pre-check questions PQ-01 to PQ-15 and fasting guidance | As in §7.4 | RBTC (fasting wording also a religious adviser) | §7.4, §15 | ELG-01, APT-05 |
| CNF-42 | Repeat-testing and confirmatory algorithm and the reference laboratory in Uzbekistan | Russian algorithm (two repeats; confirmatory test; anti-HBc for equivocal HBsAg) | RBTC | §8.2 | DEF-02, DEF-03 |
| CNF-43 | Retest intervals: indeterminate 120 days, alloantibodies 180 days; permanent if positive again | As stated | RBTC | TS-10, TS-12, PL-02, R-05, R-11 | DEF-03 |
| CNF-44 | Rollout of two-stage screening per centre and how each stage is recorded | Both stages recorded per marker where performed | RBTC | §8.1 | DEF-02 |
| CNF-45 | Kell and extended phenotype typing, weak D donors as RhD-positive, phenotype established after two matching typings, discrepancy handling | As stated | RBTC | §8.1, §8.4, TS-11, R-12, R-13, §10.4 | DPR-01, DEF-02, DEF-08 |
| CNF-46 | Who tells the donor of a confirmed positive, by when, referral destination; whether PP-348's in-app laboratory results must include infection markers | Centre physician within 5 working days of confirmation; infection results never in-app | MoH | R-04, N-02, N-05 | DEF-03, DPR-07; proposed OD |
| CNF-47 | Format and timing of exclusion reports to the Unified Donor Centre | Sent by the centre at close-out (RPT-05) | MoH | PL-01, R-04, N-07 | RPT-05, OD-05 |
| CNF-48 | Plasma quarantine: practised or not, hold period, recall days, decision deadline, disposal | 120 days; reminders at 120/150/170; decision at 180 | RBTC | §9 | OD-10, DEF-04, ELG-05 |
| CNF-49 | Which donations produce quarantined plasma | Plasma apheresis; whole blood only when the centre records plasma made for clinical use | RBTC | §9.2 | DEF-04 |
| CNF-50 | ABO, RhD and K distribution of the Uzbek population and donor base | Unknown; no "rare" labels by frequency until supplied | RBTC | §10.5 | STK-02, DEF-08 |
| CNF-51 | Group-substitution policy for platelets, plasma, cryoprecipitate and granulocytes, and use of high-titre flags | As in §10.2, §10.3, §10.5, R-14 | RBTC | §10, R-14 | RSP-01, MOD-01 |
| CNF-52 | Shelf lives and storage temperatures by bag system, additive and pathogen-reduction method | As in §11 | RBTC | §9.2, §11 | STK-04, SHD-03 |
| CNF-53 | Regular donor: window, donation types, paid donations, replacement and under-collected donations, proof accepted by hospitals | Rolling 12 months; all free allogeneic types; paid and under-collected excluded; replacement counts; centre-issued proof | MoH | §12.1, §12.4, §13 | GAM-07, DNR-06, OD-02, OD-03; proposed OD |
| CNF-54 | Faxriy counting: mixed histories, cell apheresis as components, donations abroad and before 2014, under-collected donations | Separate counters; cell apheresis counts as components; verified free donations abroad count; under-collected do not | MoH | §12.2, §12.4 | GAM-06, GMA-04; proposed OD |
| CNF-55 | PP-348 certificates of I, II and III degree: which degree for 10, 20, 30 donations, and whether they are issued | Not issued by Bedonor until confirmed; path badges only | MoH | §12.3 | GAM-04, GAM-06 |
| CNF-56 | BRV value and effective date | 440,000 so'm from 01.09.2026 | Legal | §12.2 | CFG-03 |
| CNF-57 | MROT value and effective date; whether each centre gives a meal or cash | 1,360,000 so'm from 01.09.2026; meal norm 40,800 so'm; per-centre setting | Legal + RBTC | §13 | CFG-03, DNR-06, RPT-05 |
| CNF-58 | Work restrictions: PP-348 ban on especially harmful or heavy work, evening shifts and overtime on the donation day and the next day, versus the 12-hour rule of UZ-REG Art. 49 and UZ-LC Art. 283 | Employer certificate states the PP-348 ban and the 12-hour rule | Legal | §13, §15 | DNR-06, DPR-06 |
| CNF-59 | Income-tax exemption of donor compensation and the Faxriy reward | Exempt | Legal | §13 | DPR-06 |
| CNF-60 | When a Donor guvohnomasi is issued ("after a repeat donation") | After the second recorded donation at any connected centre | RBTC | §13 | DNR-06 |
| CNF-61 | Adverse-reaction taxonomy, severity grades, imputability and "delayed" definition against the ISBT 2014 standard | As in §14.1, §14.2 | RBTC | §14 | DNR-05 |
| CNF-62 | National reporting duty for serious donor reactions | Grade 3 or higher reported by the centre's medical lead | MoH | R-ADV-03 | DNR-05 |
| CNF-63 | Observation time and reaction-to-deferral defaults | 15 minutes; rules R-ADV-04 to R-ADV-06 | RBTC | §14.2, §14.4, TS-15 | DNR-05, LCY-01 |
| CNF-64 | Donor-facing preparation and aftercare copy | As in §15 | RBTC | §15 | PUB-02, LCY-01, APT-04 |
| CNF-65 | Illness-report window and reaction check timing | 14 days; check on day 3 | RBTC | R-ADV-07, R-ADV-08, TS-14 | ELG-04, LCY-01, DEF-07 |

Proposed new rows for the open decisions register (IDs to be assigned by its owner):

| Decision | Owner | Default assumed | Affects | From |
|---|---|---|---|---|
| Whether UZ-REG Art. 48's one-month interval applies when plasmapheresis is followed by another donation type | RBTC + MoH | Yes | RUL-02, APT-02, RSP-01 | CNF-07 |
| Regular-donor counting rules for the PP-348 family entitlement | MoH | Rolling 12 months; free allogeneic donations of any type | GAM-07, DNR-06, REQ-04 | CNF-53 |
| Faxriy counting of mixed whole-blood and component histories | MoH | Separate counters, no combination | GAM-06, GMA-04, RPT-03 | CNF-54 |
| Whether PP-348's in-app laboratory results include infection markers | MoH + legal | No; infection results only through a physician | DPR-07, DEF-03, PRV-02 | CNF-46 |
| Corneal, dura mater and stem-cell recipients deferred 6 months rather than permanently | MoH | As written (6 months) | RUL-03 | CNF-27 |

## 18. Sources

Primary texts read on 13 October 2026:

1. Regulation 2556, consolidated Uzbek text with the amendments published on 13.06.2016 (2556-1, registered 06.06.2016), 28.07.2021 (3313), 12.12.2022 (2556-2) and 07.05.2026 (3831, registered 06.05.2026, the date §1.1 and §4.3 cite): https://lex.uz/docs/2320451
2. Law No. 402-II "On donation of blood and its components" (Russian text, amended to 2025): https://lex.uz/acts/49695
3. Cabinet Resolution No. 202 on the Faxriy donor badge: Uzbek https://lex.uz/docs/2434762 and Russian https://lex.uz/docs/2434764
4. Presidential Resolution PP-348 of 09.08.2022: https://lex.uz/ru/docs/6148392
5. Presidential Resolution PP-19 of 20.01.2026: https://lex.uz/ru/docs/8011653
6. Labor Code ZRU-798, Arts. 228 and 283: https://lex.uz/ru/docs/6257291
7. Russian MoH Order 1166n of 28.10.2020 (Appendices 2, 4, 5, 6, 7): https://legalacts.ru/doc/prikaz-minzdrava-rossii-ot-28102020-n-1166n-ob-utverzhdenii/

Research reports in docs/research (secondary and foreign sources, each with its own source list):

8. medical-rules.md: Russian Decree 797, JPAC guidelines and Red Book, 21 CFR 630.10 and 610.53, American Red Cross criteria, Directive 2004/33/EC, DonorUA, blood.by, WHO fact sheet, Lifeblood compatibility, ISBT 2014 standard (recalled).
9. uzbekistan-context.md: RBTC practice (qonber.uz, hematology.uz, nchpl.uz), BRV and MROT values (buxgalter.uz), Health Law 265-I, Personal Data Law ZRU-547, Faxriy donor statistics.
10. center-operations.md, nhs-give-blood.md, american-red-cross.md, national-services.md, gamification.md, donorsearch.md: screening flows, aftercare, outcome codes, recognition practice.
11. Feature inventory (docs/research/00-feature-inventory.md) and open decisions register (docs/foundations/04-open-decisions-register.md).
