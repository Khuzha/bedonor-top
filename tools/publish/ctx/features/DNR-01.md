# Foundation extract: DNR-01 — Donor lookup and check-in

_For the PRD of feature DNR-01 (Donor lookup and check-in; area DNR — Donor Record, Intake and Donation Recording; portal BCP; depends on DPR-03, ACC-03, LOC-02, SCH-03, DNR-09). This file was generated from the five foundation documents in docs/foundations and contains only the sections that concern it. The full documents remain the source of truth: cite them by their own section numbers (for example [02 §7.1], [01 §3.2], [00 §4.6]) exactly as 00 §5.5 requires, and never cite this extract. For a term, state, parameter, role or rule that is not here, grep the full files and read only the matching section rather than reading them end to end (they are 20-50k words each): /Users/st/projects/bedonor/docs/foundations/00-glossary-and-roles.md, /Users/st/projects/bedonor/docs/foundations/01-domain-rules.md, /Users/st/projects/bedonor/docs/foundations/02-lifecycles.md, /Users/st/projects/bedonor/docs/foundations/03-uzbekistan-context.md, /Users/st/projects/bedonor/docs/foundations/04-open-decisions-register.md. Not included here: 00 §7 (index of shared names: every parameter, machine, state, timer, role, class and OD row with its section), 01 §18 (sources), glossary rows of other areas, machines owned by other features._

## Sections included

- 00-glossary-and-roles.md: How to use this document; 1.3 Markers used in this document; 1.4 Language and spelling rules for this document; 2.1 People and parties (matching rows only); 2.3 Donations, donation types, products and documents; 2.4 Blood groups, phenotypes and compatibility (matching rows only); 2.5 Eligibility, screening, deferral and laboratory; 2.6 Visits: venues, appointments, walk-in intents and queues (matching rows only); 2.7 Facilities and the blood service (matching rows only); 2.13 Accounts, identity and access (matching rows only); 2.17 Words to avoid; 3.1 How to use the personas; 3.2 Persona index; 3.3 P1 — Student first-time donor from a region; 3.8 P6 — Desk registrar and centre moderator; 4.1 How roles work; 4.2 Identity levels; 4.3 Role catalogue; 4.4 Designations; 4.5 Names used in the inventory and retired actor codes; 4.6 Permission matrix (rows and notes that mention DNR-01, DPR-03, ACC-03, LOC-02, SCH-03, DNR-09); 4.7 Segregation of duties and access safeguards; 5.1 Message sensitivity classes; 5.3 Degraded connection and paper fallback for BCP PRDs; 5.4 Citing legal sources; 5.5 Referencing open decisions, parameters and lifecycle states; 5.6 Wording rules; 6.2 Proposed items (matching rows only)
- 01-domain-rules.md: How to use this document; 1. Conventions and sources; 4.4 Screening rules; 16 (rows for DNR-01); 17 Confirmation register (matching rows only)
- 02-lifecycles.md: How to use this document; 1. Conventions shared by all lifecycles; 2. Lifecycle index and object links; 6. Appointment and walk-in intent (`appointment`, `walk_in_intent`; APT, SCH); 7.1 Attendance (`attendance`, DNR-04 with DNR-01..DNR-03); 7.2 Donation record verification (`donation`, SHD-05); 8.2 Next-eligible-date derivation (RUL-02) as it affects status; 8.4 Identity level (`identity_level`, ACC-03 with ACC-04); 10.1 User account (`account`, ACC-01 with ACC-05, ACC-06, USR-04, USR-09); 10.2 Phone, Telegram and identity verification (`phone_verification`, `telegram_link`; sub-lifecycles of the account; ACC-02, ACC-05, reading ACC-03 and ACC-04); 11.2 Event, drive and campaign (`event`, SHD-07); 12.5 Milestone award delivery (`milestone_award`, GAM-04); 15.1 Rules for every cascade; 16.4 Appointment and walk-in intent (`appointment`, `walk_in_intent`, section 6.4); 16.13 Rule-profile parameters that the machines read; 17 Open items (matching rows only)
- 03-uzbekistan-context.md: whole document
- 04-open-decisions-register.md: whole document


---

> **Source document: docs/foundations/00-glossary-and-roles.md** (extract)

# Bedonor glossary, personas, roles and conventions

Foundation document 00. Status: draft for PRD authors. Date: 13 October 2026. Owner: lead product manager.


## How to use this document

This is the shared vocabulary of Bedonor. Every PRD uses the terms, persona IDs, role keys and conventions defined here and cites this document instead of restating them: write a domain term exactly as it appears in the glossary (section 2), refer to personas by their ID (P1 to P10, section 3), to roles by their role key (for example `centre_physician`, section 4), and follow the conventions in section 5 for message sensitivity, channel matrices, degraded mode and paper fallback, legal citations and links to the open decisions register. Numbers (intervals, thresholds, caps, amounts, timers) are deliberately left out of sections 1 to 6 and live in `01-domain-rules` (medical, legal and recognition values) and in section 16 of `02-lifecycles` (lifecycle timers and limits); state names and transitions live in `02-lifecycles`; legal and local background lives in `03-uzbekistan-context`; policy unknowns live in `04-open-decisions-register`. Section 7 indexes every shared name of the foundation set in one place (the parameters of `01-domain-rules` with their defaults, the machines, states and timers of `02-lifecycles`, the role keys, the message sensitivity classes and the open decisions); it repeats defaults for lookup only, and the owning document wins if the two ever differ. When a PRD needs a term, role or convention that is missing or ambiguous here, the author proposes an addition to this document rather than defining it locally, so that hundreds of PRDs keep one meaning per word.

| What a PRD cites | Format | Example |
|---|---|---|
| A glossary term | `[00 §<section> <Term>]` | `[00 §2.2 Replacement case]` |
| A persona | `[00 P<n>]` | `[00 P3]` (relative of a patient needing blood tonight) |
| A role | `[00 role <role_key>]` | `[00 role centre_moderator]` |
| A convention | `[00 §<section>]` | `[00 §5.1]` for message sensitivity classes |


### 1.3 Markers used in this document

| Marker | Meaning |
|---|---|
| (unverified) | A fact or translation that the research did not confirm from a primary source, or that this document infers; every occurrence is listed in section 6 |
| (proposed) | A convention, role key or role split introduced here that the owning PRD (usually `ACC-07`) must confirm or reject |
| (legal) | The Uzbek or Russian wording is the term used in a legal act or an official source as quoted in the research; unmarked translations are working terms |
| (research) | The Uzbek or Russian wording was observed in the research sources (sites, press, apps) but is not a legal term |
| MVP, V1, V2 | Inventory priority at which the term or capability first matters |
| `AREA-NN` | A feature ID in the inventory, for example `REQ-01` |
| `OD-NN` | A row of the open decisions register, for example `OD-05` |


### 1.4 Language and spelling rules for this document

- English uses British spelling (centre, organisation, haemoglobin, anonymised). The portal names are proper names and keep the owner's spelling: Donor and Recipient Portal, Blood Center Portal, Admin Portal.
- Uzbek is given in the Latin script with the letters oʻ and gʻ and the tutuq belgisi written with a plain apostrophe (o', g', ma'lumot), as the research reports do. The product renders the official characters and handles the revised Latin alphabet approved in September 2026 under `LOC-01` and `LOC-02`.
- Russian uses established transfusion-service terminology where it exists (донация, отвод, явка, карантинизация плазмы).
- Uzbek and Russian equivalents in the glossary are working terms for PRD drafting and mock-ups. Final interface strings and legal terms go through the multilingual content model (`LOC-03`) and the legal-term glossary of the localisation workbench (`CFG-04`) with native-speaker and legal review (unverified until then).


## 2. Part A — Glossary

Each table gives the English term in bold with the Uzbek (Latin) and Russian equivalents in parentheses, a definition that PRDs use verbatim, and the inventory features, research reports or legal acts the term comes from. Terms are grouped by domain. Numbers are given only where they are part of a legal definition and are then repeated in `01-domain-rules` with a parameter name; a PRD always uses the parameter, never the number in this table.


### 2.1 People and parties

| Term (uz-Latn / ru) | Definition | Source and related |
|---|---|---|
| **Replacement donor** (qarindosh donor (research) / замещающий донор) | A donor who donates for a replacement case, recorded at check-in with a relation to the patient (relative, acquaintance or unknown). A replacement donation is a free donation unless the centre records otherwise. | `SHD-06`, `DNR-01`, `MOD-02` |
| **Registrar** (registrator / регистратор) | The centre staff member at the desk who identifies donors, checks them in, records category and relation, creates walk-in records and desk requests. Also called desk operator. | `DNR-01`, `MOD-06`, role `centre_registrar` |

_(39 rows that do not concern this extract are omitted; see the full document)_


### 2.3 Donations, donation types, products and documents

| Term (uz-Latn / ru) | Definition | Source and related |
|---|---|---|
| **Attendance** (tashrif / явка) | A donor's visit to a venue that reaches check-in, whatever its result. Every attendance ends with an attendance outcome; only some produce a donation. At close-out, booked appointments and pledge visits that never reached check-in become no-shows and walk-in intents lapse ([02 §6.2]). Its states are `attendance` in `02-lifecycles`. | `DNR-01`, `DNR-04`, `RPT-05`, `SCH-03` |
| **Attendance outcome** (tashrif natijasi / исход явки) | The coded result of an attendance: donated, low haemoglobin, samples only, and the no-donation variants (for example deferred at screening, aborted collection). Outcome codes make no-show, deferral and conversion rates computable. The code list lives in `DNR-04`; the outcomes are the states `attendance.completed`, `attendance.under_collected`, `attendance.aborted`, `attendance.samples_only`, `attendance.deferred_at_screening` and `attendance.left_without_donating`, onto which the NHSBT codes map ([02 §2.3], [02 §7.1]). | `DNR-04`, `center-operations` |
| **Donation** (donatsiya, qon topshirish / донация) | One collection of blood or a blood component from a donor, recorded by centre staff with type, date, site or session, Regulation 2556 category, free or paid basis, optional replacement case and event code. Recording a donation writes one record to the verified donation ledger. | `DNR-04`, `SHD-05` |
| **Attempted donation** (urinilgan donatsiya / попытка донации) | An attendance in which screening or collection took place but no full donation resulted: `attendance.deferred_at_screening`, `attendance.aborted` or `attendance.under_collected` ([02 §7.5] C-9; a person who left without donating does not qualify). It may earn behavioural recognition (the "attempted donation" badge) but never counts toward tiers, leaderboards, Faxriy or regular-donor counts. | `DNR-04`, `GAM-03` |
| **Under-collection** (to'liq olinmagan donatsiya / недобор) | A collection stopped below the minimum volume, or an apheresis procedure interrupted after venepuncture (`attendance.under_collected`). It starts intervals and counts toward caps (`interval.undercollected_counts_as_donation` [01 §3.3], CNF-12) but counts for no recognition except the attempted-donation badge. | `RUL-02`, `DNR-04` |
| **Verified donation ledger** (tasdiqlangan donatsiyalar reyestri / реестр подтверждённых донаций) | The single record of donations that every mechanic, document and report reads. Only verified records count anywhere; recognition counts are unaffected by test results unless the donor is excluded; autologous donations never count. Abbreviated "ledger". | `SHD-05` |
| **Verified donation** (tasdiqlangan donatsiya / подтверждённая донация) | A ledger record with one of three verification sources: centre-recorded (entered by the centre that collected it), certificate-verified (a self-reported donation accepted by a centre or the platform queue) or legacy import (loaded from a centre's legacy registry). | `SHD-05`, `GAM-01`, `DNR-07`, `DNR-08`, `GMA-08` |
| **Self-reported donation** (donor bildirgan donatsiya / донация со слов донора) | A donation the donor adds (made before joining or at a centre not on Bedonor) with a certificate or photo. It is pending until verified and counts nowhere before that; self-reported donations extend the next-eligible date conservatively for alerts but never hard-block booking. | `GAM-01`, `RUL-02`, `DNR-08` |
| **Ledger record status** (yozuv holati / статус записи) | The two status dimensions of a ledger record, both defined in `02-lifecycles`: its verification (`donation`: pending verification, verified, rejected, withdrawn, unclaimed, reversed, archived), which decides whether it counts, and its processing after collection (`donation_processing`: collected, laboratory cleared, not cleared by laboratory, released, discarded, withdrawn). The inventory's chain "collected, tested, released, discarded, withdrawn" (`SHD-05`) maps onto the processing states ([02 §2.3]). | `SHD-05`, `STK-05`, `DEF-07`, [02 §7.2], [02 §7.3] |
| **Reversal** (bekor qilish / сторнирование) | Withdrawal of a ledger record entered in error (`donation: verified → reversed`). It needs a reason, a second approval after the day's close-out, recalculates tiers and counters and revokes issued documents. | `SHD-05`, `DNR-04`, `PUB-10` |
| **Weighting** (vazn / вес донации) | A ledger attribute that says how much a donation counts in mechanics that weigh donation types differently. The weights are configuration, not hard-coded. | `SHD-05`, `GMA-01` |
| **Donation type** (donatsiya turi / вид донации) | The procedure the donor undergoes: whole blood, plasma apheresis, platelet apheresis, red-cell apheresis, granulocyte apheresis or autologous donation. Each type has its own volume, chair time, interval and prerequisites. A donation type is what a donor books; a component is what a request asks for. | `SHD-03`, `01-domain-rules` |
| **Whole blood** (yaxlit qon (research) / цельная кровь) | A donation of whole blood, later separated into components at the centre. | `SHD-03` |
| **Apheresis** (aferez / аферез) | A donation in which a machine collects one component and returns the rest to the donor. Apheresis donation types need programme qualification. | `SHD-03`, `DEF-06` |
| **Plasma donation** (plazmaferez / плазмаферез (донация плазмы)) | Apheresis collection of plasma. Plasma from a donation is quarantined until the donor is retested. | `SHD-03`, `DEF-04` |
| **Platelet donation** (trombotsitaferez / тромбоцитаферез) | Apheresis collection of platelets; one collection can give more than one adult dose. | `SHD-03` |
| **Red-cell apheresis** (eritrotsitaferez / эритроцитаферез) | Apheresis collection of red cells, single or double unit; called erythrocyte apheresis in the inventory. | `SHD-03` |
| **Granulocyte apheresis** (granulotsitaferez / гранулоцитаферез) | Apheresis collection of granulocytes for a specific patient, usually after donor preparation and over several visits; the component must be transfused within about a day. | `SHD-03`, `REQ-01` |
| **Autologous donation** (autodonorlik (legal) / аутодонорство) | A patient's donation of their own blood before surgery, at the operating hospital. Recorded in the ledger for completeness, never counted for recognition. A separate 2026 procedure governs it; whether that act replaces parts of Regulation 2556 is (unverified). | `SHD-03`, `SHD-05` |
| **Component** (qon komponenti, qonning tarkibiy qismi (legal) / компонент крови) | What is made from donations, stocked and issued: red cells (including frozen and washed red cells), plasma, cryoprecipitate, platelets, granulocytes. Requests and stock are expressed in components. Albumin and immunoglobulin are plasma-derived medicinal products made by the production enterprise, not components a centre issues from a single donation. | `SHD-03`, `STK-01` |
| **Red cells** (eritrotsitlar, eritrotsit massasi (research) / эритроциты, эритроцитная масса) | The red-cell component, the most common transfusion need and the basis of most replacement quotas. | `SHD-03` |
| **Plasma** (qon plazmasi / плазма) | The plasma component, stored frozen (fresh frozen plasma) and released only after quarantine. | `SHD-03`, `DEF-04` |
| **Platelets** (trombotsitlar / тромбоциты) | The platelet component; shortest shelf life, so platelet needs are the most time-critical. | `SHD-03`, `STK-04` |
| **Cryoprecipitate** (krioprecipitat / криопреципитат) | A plasma-derived component rich in clotting factors, stored frozen. | `SHD-03` |
| **Unit** (doza / доза) | One labelled bag of a component prepared from one donation or one apheresis collection. Requests, quotas and stock count units. | `SHD-03`, `OD-08` |
| **Dose** (terapevtik doza / лечебная доза) | The amount a patient receives at one time. An adult platelet dose may come from one apheresis collection or from several whole-blood donations, which is why the catalogue holds a per-component unit-to-donor conversion. | `SHD-03`, `OD-08` |
| **Unit number and sample number** (doza raqami, namuna raqami / номер дозы, номер образца) | Identifiers optionally recorded with a donation to link lab results and stock; site-scoped and never shown on public or donor surfaces. | `DNR-04`, `DEF-02`, `STK-05` |
| **Donor category (Regulation 2556)** (donor toifasi / категория донора) | The category the centre records for each donation. The current text of Regulation 2556 groups donors by basis into free and paid donors, where "active" is a synonym of paid (Art. 1), and by type into whole-blood, plasma (immune, isoimmune) and blood-cell donors (Arts. 11, 15); autologous donation is allowed by Law 402-II Art. 8. "Reserve" and "replacement", which the inventory lists (`SHD-03`), are absent from the current text and stay practice tags until the Ministry decides (CNF-05); replacement is recorded as a link to a replacement case, not as a basis. The official Uzbek wording of each category is (unverified). | `SHD-03`, `DNR-01`; Regulation 2556 Arts. 1, 11, 15; [01 §2.3] |
| **Free donation** (beg'araz donatsiya (legal) / безвозмездная донация) | A donation for which the donor is not paid. Statutory guarantees (meal allowance, paid days off) do not make a donation paid. Only free donations count toward Faxriy and regular-donor status. | `SHD-05`, `GAM-06`, `GAM-07`; Law 402-II Art. 8 |
| **Paid donation** (pulli donatsiya (legal) / платная донация) | A donation for which the blood service pays the donor under a programme the centre is authorised to run. No money moves through Bedonor. Paid donations enter the ledger with a "paid" chip and are excluded from leaderboards and Faxriy counts (`OD-03` default). | `SHD-05`, `DEF-10`, `OD-03` |
| **Immune plasma donor** (immun plazma donori / донор иммунной плазмы) | A paid-programme donor immunised to produce plasma with specific antibodies, tracked with immunisation schedules and antibody titres. | `DEF-10` (V1) |
| **Donation programme** (donorlik dasturi / донорская программа) | A centre-run programme with its own membership and qualification: plasma, platelets, double red cells, granulocytes, immune plasma; paid programmes only where the facility type allows. | `DEF-06`, `DEF-10`, `CTR-05` |
| **Programme qualification** (dasturga ruxsat / допуск к программе) | A donor's time-limited eligibility for an apheresis programme: qualification steps, lab thresholds, periodic clearances and physician approval with a validity date. Expired qualification hides that donation type in booking. | `DEF-06`, `RUL-06` (V1) |
| **Periodic clearance** (davriy tibbiy ko'rik / периодическое обследование) | A time-limited medical clearance a programme donor needs, such as the six-monthly certificate on hepatitis contacts from the sanitary-epidemiological service or the annual chest X-ray and ECG under Regulation 2556 Arts. 30-33 (the inventory's "paragraph 46" is the plasma volume cap). Validity windows are the `clearance.*` parameters [01 §4.3]. | `RUL-06`, `DEF-06`; Regulation 2556 Arts. 30-33 |
| **Statutory donor guarantees** (donor kafolatlari / гарантии донору) | What the law gives a donor for a donation: release from work or study with average pay on the examination day and the donation day, one additional paid rest day, a free meal or meal allowance, and no hazardous work on the donation day and the next. Amounts and rules are in `01-domain-rules`. | `DPR-06`, `DNR-06`; Law 402-II Arts. 17, 20; Labor Code Art. 283; PP-348 |
| **Meal allowance** (ovqatlanish kompensatsiyasi / компенсация питания) | The meal money paid to a free donor, set as a percentage of the minimum wage (MROT). | `CFG-03`, `DPR-06`; PP-348 |
| **Employer certificate** (ma'lumotnoma (research) / справка для работодателя) | The centre-signed document the donor gives the employer or school for the paid examination and donation days and the extra rest day, with the no-hazardous-work clause and a verification code. | `DNR-06`, `DPR-06` (V1) |
| **Deferred-attendance document** (vaqt sarflangani haqida hujjat / справка о явке) | The document given to a person rejected at screening that records the time spent at the centre. | `DNR-06`; Regulation 2556 Art. 42 |
| **Donor guvohnomasi** (Donor guvohnomasi (legal) / удостоверение донора) | The donor certificate signed by the facility director that a centre issues after a repeat donation and that lists donations; it can serve as evidence for many historical donations at once. | `DNR-06`, `GAM-01`, `DNR-08`; Regulation 2556 Art. 40 |
| **Donation confirmation** (donatsiya tasdiqnomasi / подтверждение донации) | The per-donation document in the donor's history with its verification code. | `DPR-04`, `DNR-06` |
| **Blood-group certificate** (qon guruhi sertifikati / справка о группе крови) | The downloadable certificate issued after the first centre typing, stating group and Rh and whether they were express-typed or lab-confirmed. | `DPR-05` |
| **Replacement-donation certificate** (o'rnini to'ldirish sertifikati / справка о замещающей донации) | The certificate naming the case ID and credited units, with a verification QR, that the family or hospital uses to show the quota was replaced. | `MOD-02`, `DNR-06` |
| **Regular-donor proof** (doimiy donor maqomi hujjati / подтверждение статуса регулярного донора) | The document a regular donor or a close relative shows to a hospital to claim the PP-348 free-blood entitlement. | `GAM-07`, `DNR-06` |
| **Verification code** (tekshirish kodi / код проверки подлинности) | The code and QR printed on every platform-issued document; a public page confirms the document type, issuing centre, issue date and status without revealing other personal data. Documents are revoked when the underlying record is reversed. | `PUB-10` |


### 2.4 Blood groups, phenotypes and compatibility

| Term (uz-Latn / ru) | Definition | Source and related |
|---|---|---|
| **Kell (K)** (Kell antigeni / антиген Kell) | A red-cell antigen recorded as K-positive or K-negative. K-negative red cells matter for emergency stock and for women of child-bearing age; Kell is part of the donor card QR payload. | `SHD-03`, `DPR-03`, `medical-rules` |

_(12 rows that do not concern this extract are omitted; see the full document)_


### 2.5 Eligibility, screening, deferral and laboratory

| Term (uz-Latn / ru) | Definition | Source and related |
|---|---|---|
| **Eligibility** (donorlikka yaroqlilik / допуск к донации) | Whether a donor may give a given donation type on a given date. Bedonor's evaluation is advisory for donors and becomes authoritative only when a centre physician records a decision. | `RUL-01`, `DNR-02` |
| **Rule profile** (qoidalar profili / профиль правил) | A versioned set of medical rules for a jurisdiction. The Uzbekistan profile is seeded from Regulation 2556 and other acts; every rule carries its source and effective date; a centre may tighten rules within the law but never loosen them. Reference profiles (Russia, UK, EU) arrive with `CFG-01`. | `RUL-01`, `CFG-01`, `ONB-05` |
| **Rule evaluation** (qoidani baholash / оценка по правилам) | The rules engine's answer to an eligibility question: a decision plus the rules that produced it, so every screen can explain why. | `RUL-01` |
| **Eligibility self-check** (o'z-o'zini tekshirish / самопроверка допуска) | A short questionnaire for guests and donors that returns eligible, temporarily deferred until a date, or see a physician, with the rule that produced the result. It never replaces screening. | `ELG-01`, `ELG-03` |
| **Next-eligible date** (keyingi topshirish mumkin bo'lgan sana / дата следующей возможной донации) | The earliest date a donor may give a given donation type, computed per type from the interval matrix, annual caps, active deferrals and the donor's verified history. Also called eligibility date. Unverified self-reported data moves the date later for alerts and matching but only centre-recorded donations and deferrals hard-block booking. | `RUL-02`, `DPR-02`, `APT-02` |
| **Interval** (donatsiyalar oralig'i / интервал между донациями) | The minimum time between two donations, read from a previous-type to next-type matrix that is asymmetric and sex-specific; includes the "break after N procedures" counters for plasma. Values in `01-domain-rules`. | `RUL-02` |
| **Annual cap** (yillik chegara / годовой лимит) | The maximum number or volume of donations of a type per year, counted on a rolling or calendar basis as each rule states. | `RUL-02`, `RUL-06` |
| **Waiting period** (kutish davri / период ожидания между донациями) | The time between a donation and the next-eligible date. It is not a deferral and must never be worded as one. | `DPR-02`, `LCY-02` |
| **Deferral** (donorlikdan chetlatish / отвод от донорства) | A decision that a donor may not donate (all or some donation types) for a time or permanently, for a medical or safety reason, with a coded deferral reason. Applied by a centre physician or automatically from lab-driven codes; it always has an end rule. | `DEF-01`, `RUL-03` |
| **Temporary deferral** (vaqtinchalik chetlatish (research) / временный отвод) | A deferral with a fixed end date or an end condition (`donor_status.temporarily_deferred` while it blocks every willing type); alerts are suppressed until it ends and the donor gets a reminder before and an "eligible again" message at the end. | `DEF-01`, `LCY-02` |
| **Indefinite deferral** (muddatsiz to'xtatish / отвод до решения) | A deferral without an end date that ends only by a recorded physician decision: pending a clinical review or a confirmatory result, or open-ended as for the chronic complications of rheumatic fever (PL-05, TS-09, TS-13; [01 §6.3] R-PRM-03). While it blocks every willing type the donor status is `donor_status.deferred_pending_review`. | `DEF-01`, `DEF-03`, [01 §5.1] |
| **Permanent deferral** (doimiy chetlatish / постоянный отвод) | A deferral for life, for an absolute contraindication or a confirmed transfusion-transmissible infection (PD and PL codes [01 §6]); always confidentiality class C. It is never reinstated: it can only be cancelled as an error, by a physician with a written reason and a second approval ([01 §6.3] R-PRM-01; `deferral.cancelled` in `02-lifecycles`). | `DEF-01`, `DEF-03` |
| **Absolute contraindication** (mutlaq kontrendikatsiya (legal) / абсолютное противопоказание) | A condition on the Regulation 2556 permanent list (Appendix 2, section I) that excludes a person from donation. | `RUL-03`; Regulation 2556 |
| **Deferral reason** (chetlatish sababi / причина отвода) | A coded entry of the deferral catalogue with a duration type, the donation types it applies to, donor-facing copy in four languages and a confidentiality class. | `RUL-03`, `CFG-02` |
| **Deferral catalogue** (chetlatish sabablari katalogi / справочник причин отвода) | The versioned list of deferral reasons, including the permanent list and lab-driven or open-ended codes (elevated ALT until normalised, low haemoglobin with a retest date, reactive or indeterminate markers, alloantibodies, group discrepancy, pending clinical review, medical referral). | `RUL-03`, `CFG-02` |
| **Duration type** (muddat turi / тип срока) | How a deferral ends [01 §5.1]: fixed (a duration from a start event), until normalised (a value returns to range, never before a minimum), until confirmed (a repeat or confirmatory result), pending review (a physician decides), event-based (a named event happens), indefinite (no end date, reviewed case by case) or permanent (for life). `RUL-03` names the first four. | `RUL-03`, [01 §5.1] |
| **Confidentiality class of a deferral reason** (maxfiylik toifasi / класс конфиденциальности причины отвода) | The attribute of a deferral reason that decides how the donor may be told [01 §5.4]: class A Routine (an automated notice with the reason in plain words and the end date), class B Confidential (an automated notice without the reason) or class C Restricted (no automated notice, only a staff contact task). Class C covers transfusion-transmissible infection results and exposures (for example contact with HIV or hepatitis B or C, reactive or indeterminate markers, sexual-risk exposure, shared needles), release from prison, open look-back cases and every permanent deferral; a blood-group discrepancy (TS-11) is class B, while its result is never notified automatically. The class of every code is in [01 §5.2], [01 §5.3] and [01 §6] (CNF-33). `DEF-01` words the classes as notification policies (automated confidential notice, human contact task only, none). The class maps onto message sensitivity (section 5.1). | `RUL-03`, `DEF-01`, `NTF-03`, [01 §5.4] |
| **Self-deferral** (o'z-o'zini chetlatish / самоотвод) | A temporary deferral the donor records after a self-check or travel check (`deferral.self_declared`, deferral code TS-16; donor status `donor_status.self_deferred`). It pauses alerts and extends the next-eligible date conservatively but never blocks booking; the centre decides on the day. | `ELG-01`, `ELG-03`, `RUL-02` |
| **Reinstatement** (qayta tiklash / снятие отвода) | Ending a temporary or pending-review deferral before its rule would end it, with physician sign-off and a reason, only where the act allows (`deferral.reinstated` in `02-lifecycles`; [01 §5.1] R-DEF-03). A permanent deferral is never reinstated, only cancelled as an error (see Permanent deferral). | `DEF-01` |
| **Physician override** (shifokor qarori bilan istisno / решение врача вопреки правилу) | A physician's recorded decision that departs from a rule (for example accepting a donor under 50 kg with a written conclusion), always with a justification and an audit entry. | `RUL-04`, `DNR-02` |
| **Cross-centre deferral visibility** (markazlararo chetlatish ko'rinishi / видимость отвода между центрами) | What other centres see of a deferral issued elsewhere: by default only its existence, class and end date, never the reason, each read logged; until the legal basis is settled they see "deferred, contact issuing centre" (`OD-05`). | `DEF-01`, `OD-05` |
| **Questionnaire** (donor anketasi / анкета донора) | The versioned pre-donation health questionnaire with per-question codes that map to deferrals or extra tests, a fasting question, mandatory acknowledgements and the consent declaration. Two variants: first-time or lapsed, and regular ("since your last donation"). The exact version answered is stored per visit. | `RUL-05`, `DNR-02` |
| **Questionnaire look-back window** (savol davri / период, охватываемый вопросом) | The time frame a question asks about, for example "in the last 12 months". Always written in full to avoid confusion with a look-back case. | `RUL-05` |
| **Home questionnaire** (uyda to'ldiriladigan anketa / предварительная анкета) | The same-day questionnaire a donor completes before arriving, behind an acknowledgement gate; it produces a QR pass that expires at midnight. Answers are drafts for the screener, never a decision. | `APT-05` (V1) |
| **Screening** (tibbiy ko'rik / медицинское обследование донора) | The on-site assessment before collection: identity check, questionnaire review and private interview, vitals and haemoglobin, then the physician's decision. | `DNR-02`, `DNR-03` |
| **Vitals** (hayotiy ko'rsatkichlar / показатели осмотра) | The measurements taken at screening: haemoglobin or haematocrit, blood pressure, pulse, temperature, weight and height, checked against thresholds per sex and donation type that distinguish hard stops from warnings. | `DNR-03`, `RUL-04` |
| **Haemoglobin (Hb)** (gemoglobin / гемоглобин) | The pre-donation blood test (finger-prick, with a same-visit venous retest when borderline); low haemoglobin is a short deferral with a retest date. | `DNR-03`, `RUL-04` |
| **Screening-result validity** (natijaning amal qilish muddati / срок действия результатов) | How long the results of screening for transfusion-transmissible infections stay valid from sampling (seven days under Regulation 2556 Art. 27); the value is `eligibility.tti_screening_validity_days` ([01 §4.4] R-SCR-04) and its operational use awaits CNF-25. | `RUL-04`; Regulation 2556 Art. 27 |
| **Medical referral** (tibbiy yo'llanma / направление к врачу) | A screener decision that sends the donor to a doctor outside the blood service, usually with a pending-review deferral. | `DNR-02` |
| **Lab screening** (laboratoriya skriningi / лабораторный скрининг) | The tests run on every donation after collection: ABO and Rh confirmation, irregular antibodies, ALT, HBsAg, anti-HCV, HIV-1/2, syphilis, brucellosis, and malaria in endemic areas, using two-stage screening (ELISA then PCR), compulsory everywhere from 1 October 2026. | `DEF-02`; Regulation 2556; PP-348; PP-19 |
| **Two-stage screening** (ikki bosqichli skrining (IFA va PZR) / двухэтапный скрининг (ИФА + ПЦР)) | Serological screening (ELISA) followed by molecular testing (PCR); the donation record keeps the status of each stage. | `DEF-02`; PP-19 |
| **Reactive result** (reaktiv natija / реактивный результат) | An initial positive screen that awaits confirmation. It is never shown to the donor or put in any message; it leads to a confirmatory test and a clinician task. | `DEF-03` |
| **Indeterminate result** (noaniq natija / сомнительный результат) | A result that is neither negative nor confirmed; it sets an indefinite deferral and schedules a retest. | `DEF-03` |
| **Confirmed positive** (tasdiqlangan musbat natija / подтверждённый положительный результат) | A confirmed transfusion-transmissible infection marker. It sets a permanent deferral, withdraws the donor's units through a look-back case and is reported by the centre to the Unified Donor Centre (section 2.7; [01 §8.3] N-07). The donor is told only by a clinician in person or by phone. | `DEF-03`, `DEF-07` |
| **Result release** (natijani donorga ochish / выдача результатов донору) | The centre's act of making non-sensitive results (vitals trends and the released lab panel) visible on the donor's health screen behind a second factor. Infection-related results are never released through Bedonor. | `DEF-02`, `DPR-07` |
| **Plasma quarantine** (plazma karantini (research) / карантинизация плазмы) | Holding plasma from a donation frozen until the donor is retested after the quarantine period, then releasing or discarding it. Duration and recall schedule are rule-profile parameters (`OD-10` default: the 120/150/170-day schedule until confirmed). | `DEF-04`, `RUL-06`, `OD-10` |
| **Quarantine recall** (karantin bo'yicha qayta chaqirish / вызов донора для повторного обследования) | The reminders that ask a plasma donor to return for a retest or a new donation at any connected centre; the return visit counts as the retest and is credited. | `ELG-05`, `DEF-04` (V1) |
| **Look-back** (retrospektiv tekshiruv / ретроспективная проверка (look-back)) | A centre-side case opened by new information about a donor (an illness report after donating, a later positive or indeterminate result, a retrospective deferral, a staff-found error): it lists affected donations and components, withdraws or quarantines units in stock, notifies hospitals for issued units, tasks donor recall and reports serious cases to the regulator. | `DEF-07` (V1) |
| **Post-donation information** (donatsiyadan keyingi xabar / постдонационная информация) | A donor's report of illness within the report window after donating (`aftercare.illness_report_window_days` [01 §14.4]); it opens a look-back case at the centre. | `ELG-04`, `DEF-07` |
| **Component withdrawal** (komponentni qaytarib olish / изъятие компонентов) | Removing units from use because of a look-back or a confirmed positive. | `DEF-07`, `STK-05` |
| **Adverse reaction** (donordagi nojo'ya reaksiya / нежелательная реакция у донора) | A donor complication during or after donation, recorded by category (A local, B vasovagal, C apheresis, D allergic, E major cardiovascular, F other [01 §14.1]), grade, immediate or delayed, imputability and follow-up; a configurable rule may turn some reactions into deferrals. | `DNR-05`, `ELG-04` (V1) |
| **Haemovigilance** (gemovigilans / гемонадзор) | Surveillance of adverse events and reactions across the blood chain. In Bedonor it covers donor reactions, post-donation information and look-back; recipient transfusion reactions are out of scope. | `DNR-05`, `DEF-07` |
| **Fasting and Ramadan guidance** (ro'za davrida tavsiyalar / рекомендации в период поста) | Questionnaire, content and scheduling support for donors who fast: a fasting question, preparation advice and evening-session exceptions during Ramadan. | `ELG-01`, `PUB-02`, `SCH-01` |
| **Preparation and aftercare** (tayyorgarlik va keyingi parvarish / подготовка и уход после донации) | Donor-facing advice before the visit and after the donation; delivered in the reminder journey and the post-visit message. | `APT-04`, `LCY-01` |


### 2.6 Visits: venues, appointments, walk-in intents and queues

| Term (uz-Latn / ru) | Definition | Source and related |
|---|---|---|
| **Walk-in** (yozilmasdan kelish / приход без записи (живая очередь)) | Arriving to donate without an appointment. The normal way to donate in Uzbekistan today. | `ONB-05`, `SCH-03` |
| **Walk-in intent** ("Kelaman" rejasi / намерение прийти («Я приду»)) | A donor's declaration "I plan to come on DATE to CENTRE for DONATION TYPE", producing an intent record with a QR code that appears in the centre's planned arrivals and that the desk attaches at check-in. It carries reminders, converts into a booking where slots exist and can carry a pledge, replacement case or event code. Its states are in `02-lifecycles`. | `APT-07`, `SCH-03` |
| **Appointment** (qabulga yozilish / запись на донацию) | A booked slot at a venue for a donation type, available only where a centre publishes slots. Booking is never blocked on self-declared data: such slots are flagged "verify at desk". States are in `02-lifecycles`. | `APT-02`, `APT-03`, `SCH-03` |
| **Session** (qon yig'ish seansi / сеанс заготовки) | A dated period of collection at one venue with its own roster and close-out: a fixed site's working day or a mobile session. | `SCH-03`, `SCH-05`, `RPT-05` |
| **Planned arrivals** (kutilayotgan tashriflar / ожидаемые явки) | The centre's list of bookings and walk-in intents for a day and site. | `SCH-03` |
| **Arrival monitor** (kelganlar monitori / монитор прибытия) | The centre's live view of who has arrived or completed the home questionnaire. | `SCH-03` |
| **Check-in** (ro'yxatga olish / регистрация явки) | The desk step that identifies the donor (QR card, PINFL, document number, phone, intent or request code, or name in either script), verifies the identity document and attaches the visit to an appointment, walk-in intent, pledge, event code or replacement case. | `DNR-01` |
| **Staff-created booking** (xodim yaratgan yozuv / запись, созданная сотрудником) | A booking entered by staff for a donor who phones or arrives in person. | `SCH-03` |
| **No-show** (kelmaslik / неявка) | A booked appointment or pledge visit that did not reach check-in by close-out (`appointment.no_show`, `pledge.no_show`). No-shows feed reliability scoring (V1) except when the centre cancelled or the donor was medically deferred. A walk-in intent whose date passes becomes `walk_in_intent.lapsed`: reports count it as a no-show for the show rate, but it never feeds reliability scoring. | `SCH-03`, `RPT-05`, `SAF-04`, [02 §6] |
| **Donor card** (donor kartasi / карта донора) | The digital card with the donor number and a signed QR code carrying donor ID, identity level, group, Rh and Kell with their confirmation level, readable offline by centres; printable, with a name-plus-date-of-birth fallback at the desk. Activation needs consent; withdrawing consent deletes the card. | `DPR-03` |
| **Donor number** (donor raqami / номер донора) | The donor's Bedonor identifier shown on the card. It is not a medical record number. | `DPR-03` |

_(13 rows that do not concern this extract are omitted; see the full document)_


### 2.7 Facilities and the blood service

| Term (uz-Latn / ru) | Definition | Source and related |
|---|---|---|
| **Unified Donor Centre** (Yagona donorlik markazi (legal) / Единый донорский центр) | The national donor information base named in Regulation 2556 (Arts. 13, 41): staff check it before the questionnaire, and centres report exclusions to it. Until an integration exists, Bedonor records that the check was made and the centre, not the platform, sends exclusion reports. The inventory and the research call it the National Donor Centre; its placement in the blood service is (unverified). | `DNR-01`, `DEF-03`, `RPT-05`, `DEF-09`; [01 §1.6], [01 §4.4] R-SCR-01, [01 §8.3] N-07, [03 §2] |

_(26 rows that do not concern this extract are omitted; see the full document)_


### 2.13 Accounts, identity and access

| Term (uz-Latn / ru) | Definition | Source and related |
|---|---|---|
| **PINFL** (JShShIR (research) / ПИНФЛ) | The 14-digit personal identification number of a natural person, assigned at birth and never changed; the person key of Bedonor. Sex and date of birth are read from it only at identity level 2, and foreigners without a PINFL are keyed on their document number. | `ACC-03`, [03 §4], [03 U1] |
| **Identity document** (shaxsni tasdiqlovchi hujjat / документ, удостоверяющий личность) | The document a person shows or declares: passport, ID card, new-format driving licence, military document, or a foreigner's passport, ID card or citizenship document. At the desk the document decides identity. | Regulation 2556 Art. 12; `ACC-03`, `DNR-01`, [03 §4] |
| **Identity level** (shaxsni tasdiqlash darajasi / уровень подтверждения личности) | How far the platform trusts that an account belongs to the person it names: phone only (level 0), self-declared (level 1) or state-verified (level 2), with a separate state while the identity is under review. Levels gate actions (section 4.2) and say nothing about medical eligibility. Its states are `identity_level` in `02-lifecycles`. | `ACC-03`, `ACC-04`, section 4.2, [02 §8.4] |
| **Deceased flag** (vafot etganlik belgisi / отметка о смерти) | The operational flag that centre staff set on the staff donor record when they learn of a death. It starts the verified deceased-user process (`USR-09`), after which the account becomes `account.deceased` and every message stops. | `DNR-09`, `USR-09` (V1), [02 §10.1] |

_(23 rows that do not concern this extract are omitted; see the full document)_


### 2.17 Words to avoid

Retired names and words that PRDs must not use, with the form to write instead. Under section 1.5 a renamed term or role key moves here with a pointer to its replacement; section 5.6 WR-11 lists the ambiguous words that always need a qualifier.

| Do not write | Write instead | Why | Defined in |
|---|---|---|---|
| "trust moderator", actor code `trust_moderator` | `platform_moderator` (platform moderator) | Inventory name and retired actor code | Section 4.3, 4.5 |
| "privacy officer", actor code `privacy_officer` | `compliance_officer` (compliance officer, proposed) | The duties also cover agreements, disclosures and access reviews | Section 4.3, 4.5 |
| "organisation coordinator", actor code `org_coordinator` | `org_lead` (organisation lead) | Inventory name; "coordinator" alone is ambiguous | Sections 2.1, 4.3 |
| "screener/physician", actor code `physician` | `centre_physician` for decisions; `centre_nurse` (proposed) for screening and collection without decisions | Decision rights stay with physicians | Section 4.3, 4.7 SG-1 |
| Actor codes `registrar`, `lab`, `inventory`, `moderator`, `hospital_user`, `volunteer`, `support` | `centre_registrar`, `centre_lab`, `centre_inventory`, `centre_moderator`, `hospital_dept_user`, `event_volunteer`, `support_agent` | Retired short codes of early `02-lifecycles` drafts | Section 4.5 |
| "Phone-verified", "Document-declared" (identity levels) | "Phone only" (`identity_level.level_0`), "Self-declared" (`identity_level.level_1`); "State-verified" (`identity_level.level_2`) is unchanged | Display names follow `02-lifecycles` and `ACC-03` | Section 4.2, [02 §8.4] |
| "PINFL-verified" for level 1 | Self-declared | Only OneID or MyID verifies an identity (level 2) | Section 4.2 |
| "verification code" for a code sent to a phone | One-time code | A verification code is the code printed on a document | Sections 2.3, 2.13 |
| "National Donor Centre" | Unified Donor Centre | Name of the body in Regulation 2556; the inventory and research use the other name | Section 2.7 |
| "submitted", "on moderation" (request states) | `request.pending_moderation` | Canonical state name | [02 §2.3] |
| "donors found" | `request.covered` | Canonical state name | [02 §2.3] |
| "partially fulfilled" as a request state | The outcome `partially_fulfilled` of `request.closed` or `request.expired` | An outcome, not a state | [02 §3.3] |
| "transferred" as a request state | The transfer transition; the state is kept | A transfer changes the responsible centre only | [02 §2.3] |
| "confirmed" for a booked slot | Booked (`appointment.booked`) | "Confirmed" means the donor re-confirmed | [02 §1.2] |
| "no-show" for a walk-in intent | `walk_in_intent.lapsed` | Intents are soft plans and never reliability events; reports may count them as no-shows | Section 2.6, [02 §6.2] |
| "running", "closed" (event states) | `event.in_progress`, `event.finished` | Canonical state names | [02 §2.3] |
| "received" (badge) | `badge_award.earned` | Canonical state name | [02 §2.3] |
| "collected, tested, released, discarded, withdrawn" as a ledger status chain | The `donation_processing` states (collected, laboratory cleared, not cleared by laboratory, released, discarded, withdrawn) | Canonical states; verification is a separate machine | Section 2.3, [02 §7.3] |
| "potential", "first", "regular" as tier names | `tier.prospective`, `tier.beginner`, `tier.dedicated` | "First" clashes with first-time donor and "regular" with the legal status | [02 §12.2] |
| "regular", "honorary" or "Faxriy" in a tier, badge or list name | A product name | These words are reserved for the legal statuses | [01 §12.3], [02 §12] |
| "deferral" for an interval | Waiting period | A waiting period is not a deferral | Section 2.5 |
| "blood type" | Blood group (ABO and Rh) or donation type | Two different things | Sections 2.3, 2.4 |
| "blood bank", "hospital blood bank" | Hospital blood department, or hospital | Informal term | Section 2.7 |
| "recipient" for the patient or the requester | Patient; requester | Bedonor does not record transfusions | Section 2.1 |
| "reserve donor", "replacement donor" as Regulation 2556 categories | Practice tags; the categories are free and paid | Absent from the current text (CNF-05) | Section 2.3, [01 §2.3] |
| "active donor" for a paid donor | Paid donor; "active donor (statistic)" only in reports | "Active" is a synonym of paid in Regulation 2556 | Sections 2.1, 2.3 |
| "your blood will go to the patient", "donate for X" | The replacement-donation wording | Bedonor never promises directed donation | Section 2.2, 5.6 WR-10 |
| "Regulation 2556 paragraph", "para.", "Article" | Regulation 2556 Art. | Citation style | Section 5.4 LC-2 |
| "Labour Code" | Labor Code ZRU-798 | English title of the act | Section 5.4 |
| "points", "bonus points" before V2 | Nothing | Points arrive with `GMA-05` at V2 | Section 2.9 |
| "reward money", "payment for blood", "transport money" between users | Statutory guarantees (section 2.3); transport codes (V2, section 2.10) | No money moves between users or through Bedonor | Sections 2.3, 2.10, 2.14 |
| "urgent need", "appeal", "campaign", "moderator" or "coordinator" alone | The qualified forms of WR-11 | Ambiguous words | Section 5.6 WR-11 |
| "save a life", "someone will die without you" | Non-emotive wording | Tone rule | Section 5.6 WR-10 |


## 3. Part B — Personas


### 3.1 How to use the personas

Personas are composite portraits of the people Bedonor serves and of the people who run it. They are built from the research reports and `03-uzbekistan-context`; names, ages and places are illustrative, and a claim about behaviour that the sources do not support carries a marker from section 1.3. A PRD names the personas it serves in its actors section, uses their goals and pain points to justify flows and edge cases, and takes permissions from the role keys of section 4, never from the persona: the persona says who the person is, the role key says what they may do.

| Rule | Detail |
|---|---|
| Citation | `[00 P<n>]`, several as `[00 P3, P4]` |
| Fixed set | P1 to P10 are fixed for the PRD phase; adding or changing a persona follows section 1.5 |
| Merged briefs | P2 covers the regular donor and the honorary (Faxriy) donor; P6 covers the desk registrar and the centre moderator; P10 covers the platform moderator and the support agent |
| Roles without a persona | `family_proxy`, `team_champion`, `org_lead`, `event_volunteer`, `centre_nurse`, `centre_lab`, `centre_inventory`, `centre_coordinator`, `regional_coordinator`, `super_admin`, `platform_analyst`, `compliance_officer`: PRDs for their features work from the role definitions in section 4.3 and may propose a persona |
| Features touched | Listed by priority; a persona "touches" a feature when it uses the feature or waits for its outcome |


### 3.2 Persona index

| ID | Persona | Portal | Role keys (section 4) | Main channels |
|---|---|---|---|---|
| P1 | Jasur, 19, student first-time donor from a region | DON | `donor` | Telegram bot and mini app, desk |
| P2 | Gulnora, 38, regular donor on the way to the Faxriy title | DON | `donor` | Telegram bot, mini app, desk |
| P3 | Sardor, 34, relative of a patient who needs blood tonight | DON | `guest`, then `requester` | Telegram, web link, SMS, phone |
| P4 | Malika, 33, mother of a child with thalassaemia | DON | `requester`, `donor` | Telegram, mini app, desk, phone |
| P5 | Dr Akmal, 52, hospital transfusiologist | PLT (`HOS`) | none at MVP; `hospital_dept_user` from V1 | Phone, paper, web from V1 |
| P6 | Nodira, 27, desk registrar and centre moderator | BCP | `centre_registrar`, `centre_moderator` | Blood Center Portal, staff bot, phone, paper |
| P7 | Dr Shoira, 47, examining physician | BCP | `centre_physician` | Blood Center Portal, staff bot, paper |
| P8 | Dr Farhod, 57, director of a regional station | BCP | `centre_admin` | Blood Center Portal, Telegram, print |
| P9 | Aziza, 31, platform administrator | ADM | `platform_admin` | Admin Portal |
| P10 | Timur, 26, platform moderator and support agent | ADM | `platform_moderator`, `support_agent` | Admin Portal, Telegram support chat, phone |


### 3.3 P1 — Student first-time donor from a region

Jasur, 19, is a second-year student at a university in Samarqand who grew up in a district of Surxondaryo viloyati. He has never donated and does not know his blood group. He lives in a dormitory, uses Telegram all day on a mid-range Android phone with a monthly data package and reads Uzbek in the Latin script.

| Aspect | Detail |
|---|---|
| Goals | Find out his blood group; donate once to see what it is like, ideally with classmates; help when a classmate's relative needs blood; keep the visit clear of lectures and exams; get the document that releases him from classes on the examination and donation days, a release the law gives students too [01 §13]; have something to show (a badge, the blood-group card). |
| Context | In a walk-in country he will most likely walk in or declare a walk-in intent rather than book. First-time rules apply: the first-time questionnaire variant, express typing at the first visit and the blood-group reveal afterwards (section 2.1 First-time donor). He splits the year between the study city and his home district, so his location and nearest station change (`RSP-06`). His family repeats the belief that donating "takes something away" [03 §13]. During Ramadan he may be fasting. |
| Channels | Telegram bot and mini app first; web from a search result, a poster QR code or a classmate's link; SMS only when a code does not arrive in Telegram; the desk, where he shows his ID card and the QR code on his phone. |
| Pain points | Does not know whether a cold, a recent tattoo or his weight rules him out; does not trust bots he has not heard of (look-alike bots, [03 §6]); a long registration that asks for his PINFL before he understands why; not knowing what to bring or how long a visit takes; queues; being turned away in front of friends; data costs; silence after the donation. |
| Features touched | MVP: `ACC-01`, `ACC-02`, `ACC-03`, `BOT-01`, `BOT-02`, `BOT-04`, `PUB-01`, `PUB-02`, `PUB-03`, `ELG-01`, `APT-01`, `APT-07`, `APT-04`, `DPR-01`, `DPR-02`, `DPR-03`, `DNR-01` (at the desk), `LCY-01`, `LCY-02`, `DPR-05`, `GAM-02`, `GAM-03`, `GAM-05`, `RSP-02`, `RSP-03`, `RSP-06`. V1: `DRV-07`, `GRW-01`, `GRW-02`, `GRW-05`, `GRW-08`, `LCY-03`, `DPR-06`, `APT-05`, `APT-08`, `BOT-03`, `PUB-06`. V2: `GRW-03`. |
| Roles | `donor`: identity level 0 to register, plan and walk in; level 1 to pledge (section 4.2). |
| Design cues | Ask for each piece of data at the moment it is needed and say why; make the blood-group reveal the reward of the first visit; word a deferral as "not today" with the next date; never show a deferral on a public surface; offer Telegram before SMS. |


### 3.8 P6 — Desk registrar and centre moderator

Nodira, 27, is a registrar at the regional station of Qashqadaryo viloyati in Qarshi. She wears two hats: she also holds the centre moderator role and is on the after-hours rota one week a month. She works on the shared desk computer and, through the staff bot, on her own phone, in Uzbek and Russian.

| Aspect | Detail |
|---|---|
| Goals | A short morning queue; finding any donor in seconds whatever the spelling or script; attaching intents, pledges, event codes and cases at check-in without mistakes; calm handling of families at the desk; approving genuine requests quickly and stopping fakes; closing the day without hunting for missing outcomes. |
| Context | Walk-ins on top of planned arrivals; families arriving with hospital quotas; statutory registers still kept on paper (`RPT-05`); an unstable connection; names in two scripts and maiden names; donors without phones; urgent requests reaching her phone at night (`MOD-07`); Bedonor is the station's donor system of record by default (`OD-13`). |
| Channels | Blood Center Portal on the desk computer; staff Telegram bot (`ONB-06`); phone calls to hospital callback numbers; paper registers, printouts and short-code slips for families. |
| Pain points | Duplicate records and spelling variants; slow searches; the connection dropping in the middle of a check-in; insistent relatives; requests with missing data; being woken at night; fear of approving a scam; entering the same data on paper and on screen. |
| Features touched | MVP: `DNR-01`, `DNR-09`, `DNR-07` (claims of unclaimed records at the desk), `DNR-08`, `SCH-03`, `SCH-04`, `MOD-01`, `MOD-02`, `MOD-03`, `MOD-06`, `MOD-07`, `ONB-06`, `RPT-05`, `HOS-01`, `PUB-10`. V1: `DNR-06`, `SCH-06`, `APT-05`, `APT-08`, `DRV-05`, `SCH-07`. |
| Roles | `centre_registrar` and `centre_moderator`, scoped to her site; the on-call moderator designation in rota weeks (section 4.4). |
| Design cues | Every desk task a few keystrokes from one search box; script-tolerant search everywhere; a clear "not saved" state and a paper route when the connection drops (section 5.3); a night alert she can act on from the bot. |


## 4. Part C — Roles and permissions

This part is the role model that `ACC-07` turns into a PRD and that every portal enforces. Role keys, the identity level each role needs and the permission matrix are written here once; PRDs cite them (`[00 role centre_moderator]`, `[00 §4.6 M29]`) and do not restate them. Role keys and splits marked (proposed) are not in `ACC-07` as written and need its confirmation.


### 4.1 How roles work

1. **Role key.** A role is named by a stable snake_case key such as `centre_registrar`. PRDs use the key; display names in four languages come from the multilingual content model (`LOC-03`), and section 4.3 gives working Uzbek and Russian names.
2. **Assignment and scope.** A role assignment gives one role to one account inside one scope, optionally until an expiry date (`ACC-08`). Scopes are: self; one object (a request, a replacement case, a dependant, a team, an event or shift); an organisation; a hospital department; one or more sites of a centre; a whole centre; a viloyat (or Karakalpakstan, or Tashkent city); national. The states of an assignment are those of `role_assignment` in `02-lifecycles` (owner `ACC-08`).
3. **Several roles, one account.** One account may hold several assignments (`ACC-07`). The person's rights are the union of their assignments, and the safeguards of section 4.7 apply to every action.
4. **Contextual and assigned roles.** `requester`, `family_proxy`, `team_champion`, `org_lead` and `event_volunteer` arise from an action on an object: submitting or claiming a request, creating a dependant profile, a team or an organisation, signing up for a shift. Centre, regional, hospital and platform roles are invited, accepted with an undertaking and assigned by an administrator (`ACC-08`, `HOS-02`, `USR-03`).
5. **Statuses are not roles.** Prospective, first-time, lapsed, regular, Faxriy and rare donor, "deferred" and "verified" are statuses of a person or a record (section 2, `02-lifecycles`). They change what a person sees and is offered; they never grant a permission.
6. **Caps above roles.** The capability policy (`CTR-05`) caps what a centre's roles may do by facility type, for example no request moderation at a private plasma centre by default (`OD-04`). Feature flags and kill switches (`CFG-06`) block actions whatever the role [02 R-7].
7. **Medical authority.** Only `centre_physician` records medical decisions; the rules engine and donor self-assessment stay advisory ([02 R-11], `RUL-01`).
8. **Staff safeguards.** Every centre, regional, hospital and platform role needs an accepted undertaking (`PRA-03`) and a second factor (`ACC-05`, `ACC-08`). Every read of personal data and every change is audited (`PRV-03`).
9. **Own account.** Every account holder, whatever their roles, manages their own account, sign-in, identity level, preferences, consents, inbox, reports and block list (`ACC-01`..`ACC-06`, `NTF-02`, `NTF-04`, `PRV-01`, `SAF-02`). The matrix in section 4.6 lists rights over shared objects and other people's data only.
10. **Visibility inside a capability.** The matrix says which capability a role may use. Which fields the role sees inside it is decided by `PRV-02` and by the "Visible to whom" columns of `02-lifecycles`.


### 4.2 Identity levels

`ACC-03` defines the levels and `ACC-04` adds state verification at V1. The level belongs to the account (`identity_level` in `02-lifecycles` §8.4, whose display names this table uses). An account whose identity is disputed is in `identity_level.under_review` and acts as level 0 for gated actions until the review ends. Each role in section 4.3 states the minimum level its holder needs; some capabilities inside a role need a higher level than the role itself.

| Level | Name | How it is reached | From | What it unlocks |
|---|---|---|---|---|
| 0 | Phone only (`identity_level.level_0`) | A phone number confirmed by a one-time code (`ACC-01`); non-+998 numbers through Telegram-linked verification | MVP | Registration, the self-check, walk-in intents and bookings, anonymised requests |
| 1 | Self-declared (`identity_level.level_1`) | A self-declared PINFL plus an identity document (passport, ID card, new-format driving licence, foreign passport or citizenship document); foreigners without a PINFL are keyed on the document number (`ACC-03`) | MVP | Named requests and patient photos (`PRV-05`), accepting a delegation (`REQ-03`); pledging, receiving certificates and counting toward Faxriy progress (proposed reading of the gates `ACC-03` lists); every staff, hospital, regional and platform role |
| 2 | State-verified (`identity_level.level_2`) | A one-time OneID login or MyID face check (`ACC-04`); Bedonor keeps the result, never images or biometric templates | V1 | Nothing at MVP. From V1: sex and date of birth read from the PINFL replace the declared values, which ends the stricter interval assumption ([01 §3.1] R-INT-08); the electronic-signature route for health-data consent (`OD-09`); and what section 4.3 marks "2 once `ACC-04` is live" ([02 §8.4]) |

No capability requires level 2 before `ACC-04` is live; a requirement written as "2 once `ACC-04` is live" accepts level 1 until then. The former names "Phone-verified" and "Document-declared" are retired (section 2.17).


### 4.3 Role catalogue

Every role lists its key, working Uzbek and Russian names, a definition PRDs use verbatim, its scope, the minimum identity level, who grants it and the release in which it first matters.

**Donor and Recipient Portal (DON) and partner roles.**

| Role key | Name (uz-Latn / ru) | Definition | Scope | Minimum identity level | Granted by | From |
|---|---|---|---|---|---|---|
| `guest` | Guest (mehmon / гость) | A person using Bedonor without signing in: public pages, the request board, the self-check, invitation links and the guest request. The role ends when the person registers or claims a guest request. | Public surfaces | None; a guest request needs a phone confirmed by a one-time code (`REQ-01`) | Nobody (default) | MVP |
| `donor` | Donor (donor / донор) | A registered person with a donor profile who plans, books, pledges and donates and holds their own history, documents and recognition. A donor also acts through this role as `family_proxy`, `team_champion` or `event_volunteer` on their own objects. | Own account and profile | 0 to register, plan and book; 1 to pledge, receive certificates and count toward Faxriy progress (section 4.2) | Self-registration (`ACC-01`, `DPR-01`); a desk record for an unregistered walk-in (`DNR-01`); a claimed legacy record (`DNR-07`) | MVP |
| `requester` | Requester (so'rov muallifi / автор запроса) | The author or manager of a specific blood request: the patient, a relative, a legal representative, an accepted delegate or a guest who claimed a guest request. Held per request; any account holder becomes the requester of a request they submit, claim or accept. Organisations and hospital departments author requests through `org_lead` and `hospital_dept_user`, and desk staff through their centre roles (section 2.1 Requester). | Own requests and their replacement cases | 0 for an anonymised request; 1 to name the patient or show a photo (`PRV-05`) and to accept a delegation (`REQ-03`) | Submitting or claiming a request (`REQ-01`, `MOD-06`); accepting a delegation (`REQ-03`) | MVP |
| `family_proxy` | Proxy (ishonchli vakil / доверенное лицо) | A verified account that creates and manages dependant profiles: books, receives reminders, documents and recognition on the dependant's behalf. Uses the `donor` column of the matrix on each dependant's profile; the two ledgers stay separate. | Own dependants | 1 (`DPR-09` asks for a verified account) | Creating a dependant profile (`DPR-09`) | V1 |
| `team_champion` | Team champion (jamoa sardori / капитан команды) | The donor who creates and manages a team: members, sub-teams, pledges and the link to a request. | Own teams | 1 (proposed) | Creating a team (`GRW-02`) | V1 |
| `org_lead` | Organisation lead (tashkilot rahbari / руководитель организации на платформе) | Runs an organisation's presence: profile, members, drive requests, teams, volunteer pools and, under a confidentiality undertaking, the roster of its events; books or registers intents on behalf of members. The inventory says "organisation coordinator". | Own organisation and its events | 1, plus organisation verification (`USR-05`) and the undertaking (`PRA-03`) before any roster access | Registering the organisation (`ACC-09`); further leads invited by an existing lead (proposed) | V1 |
| `event_volunteer` | Event volunteer (tadbir ko'ngillisi / волонтёр акции) | Works a non-medical shift at a mobile session or drive (registration desk, navigation, refreshments, photo, Telegram outreach); sees the roster only when the shift needs it. | Own shifts | 0 to sign up; 1 and the undertaking (`PRA-03`) for roster access | A shift sign-up accepted by the event's `centre_coordinator` or `org_lead` (`DRV-08`) | V1 |
| `hospital_dept_user` | Hospital department user (shifoxona bo'limi foydalanuvchisi / пользователь отделения больницы) | A verified representative of a clinical department who posts and manages the department's requests, confirms that a patient case exists and follows credited units and the remaining quota. Works in a department workspace reached through the web portal (proposed); the features stay in `HOS`. | Own department | 1, plus department verification (`HOS-02`), the undertaking (`PRA-03`) and a second factor (proposed) | The serving centre's `centre_admin`, or `platform_admin` for a hospital without a serving centre (`HOS-02`) | V1 |

**Blood Center Portal (BCP) roles.** All are invited and granted as the table shows (`ONB-04`, `ACC-08`), need identity level 1, an accepted undertaking and a second factor, and are scoped to one or more sites of one centre unless the table says otherwise.

| Role key | Name (uz-Latn / ru) | Definition | Scope | Minimum identity level | Granted by | From |
|---|---|---|---|---|---|---|
| `centre_registrar` | Registrar (registrator / регистратор) | Works the desk: identifies and checks in donors, records category and relation, creates walk-in records, staff-created bookings and intents, desk requests and replacement cases, credits pledges and cases, verifies self-reported donations, issues documents and prepares the close-out. | Sites | 1 | `centre_admin` | MVP |
| `centre_nurse` (proposed) | Screening and collection nurse (hamshira / медицинская сестра) | Takes vitals and haemoglobin, performs express typing, prepares the questionnaire review, collects blood, records the attendance outcome and donation, and records adverse reactions. Makes no medical decision. Split from the inventory's "screener/physician" so that decision rights stay with physicians. | Sites | 1 | `centre_admin` | MVP |
| `centre_physician` | Centre physician (markaz shifokori; shifokor-terapevt (legal) / врач-терапевт) | The licensed physician who makes the medical decisions of a visit: accept, defer, refer, override a rule with justification, reinstate. Manages deferrals, positive results, look-back and programme qualification, and can do everything `centre_nurse` does. | Sites | 1 | `centre_admin` | MVP |
| `centre_lab` | Laboratory staff (laboratoriya xodimi / сотрудник лаборатории) | Records and imports results, runs confirmatory and retest steps, confirms blood groups at laboratory level and works plasma release and unit withdrawal with inventory. Most of its capabilities arrive with `DEF-02` (V1). | Sites | 1 | `centre_admin` | MVP (assignable), V1 (main use) |
| `centre_inventory` | Inventory manager (zaxira mas'uli / ответственный за запас компонентов) | Keeps stock levels and the published need level, expiry, unit status and issue events, and withdraws units for look-back. | Sites | 1 | `centre_admin` | MVP |
| `centre_moderator` | Centre moderator (so'rovlar moderatori / модератор запросов центра) | Reviews requests addressed to the centre: verifies, asks for information, approves, rejects and transfers; works replacement cases, desk requests and pledge crediting; may hold the on-call designation. | The centre for moderation; sites for desk work | 1 | `centre_admin` | MVP |
| `centre_coordinator` | Centre coordinator (markaz koordinatori / координатор центра) | Runs outreach and organised collection: the outreach composer, call lists, recall and shortage appeals, mobile sessions, drives, typing events and volunteers; writes the contact log. `ONB-04` says "coordinator"; some briefs say "outreach". | Centre | 1 | `centre_admin` | MVP |
| `centre_admin` | Centre administrator (markaz administratori / администратор центра) | Runs the centre on the platform: profile, sites, settings and policies, slot templates, staff and roles, the on-call rota, KPIs, legacy import, nominations and the verification of departments of the hospitals it serves; usually the director or a deputy. | Whole centre | 1 | First holder: `platform_admin` at onboarding (`ONB-01`, `CTR-02`); others: a `centre_admin` | MVP |

**Regional role.**

| Role key | Name (uz-Latn / ru) | Definition | Scope | Minimum identity level | Granted by | From |
|---|---|---|---|---|---|---|
| `regional_coordinator` | Regional coordinator (hududiy koordinator / региональный координатор) | Sees all centres of one viloyat in aggregate, is the second after-hours escalation step, hears appeals of centre rejections, coordinates cross-centre cases and publishes regional honour lists; works in the regional views of the Admin Portal (`CTR-04`). Which body employs or nominates the coordinator is (unverified). | One viloyat, Karakalpakstan or Tashkent city | 1, an undertaking and a second factor | `platform_admin` (`USR-03`) | V1 |

**Admin Portal (ADM) roles.** All are held by people working for the platform operator, need identity level 1, an accepted undertaking and a second factor, and have national scope.

| Role key | Name (uz-Latn / ru) | Definition | Scope | Minimum identity level | Granted by | From |
|---|---|---|---|---|---|---|
| `super_admin` (proposed) | Super administrator (bosh administrator / главный администратор) | Administers platform roles, including `platform_admin` and `compliance_officer`, and grants break-glass access; holds no day-to-day duties. Split from the inventory's "platform admin". | National | 1; 2 once `ACC-04` is live (proposed) | Two existing super administrators (proposed) | MVP |
| `platform_admin` | Platform administrator (platforma administratori / администратор платформы) | Runs the centre network and configuration: centre registry, onboarding approvals, capability policy, hospital directory, rule profiles and catalogues after medical sign-off, reference data, templates, flags and kill switches, reason codes, gamification definitions, content and national campaigns, integrations and imports; assigns centre first administrators, regional coordinators and the platform roles other than `super_admin` and `compliance_officer`. | National | 1 | `super_admin` (`USR-03`) | MVP |
| `platform_moderator` | Platform moderator (platforma moderatori / модератор платформы) | Works the global moderation queue, oversees and routes requests nationally, is the last after-hours escalation step with authority to approve on a centre's behalf (`OD-06`), applies sanctions, investigates fraud and impersonation, moderates leaderboards and works the platform evidence queue. `ACC-07` says "trust moderator". | National | 1 | `platform_admin` | MVP |
| `support_agent` | Support agent (qo'llab-quvvatlash xodimi / специалист поддержки) | Answers the support inbox and uses the support console: user lookup, delivery log, resend code, phone change with re-verification, unlock, unlink Telegram, open-pledge resolution; handles complaints and reports of deceased users from V1; acts on a user's behalf only under audit. | National | 1 | `platform_admin` | MVP |
| `platform_analyst` (proposed) | Analyst (tahlilchi / аналитик) | Builds national, regional and centre analytics and scheduled reports from aggregated, suppressed data; never sees record-level personal data and sends no messages. Not in `ACC-07`. | National, aggregates only | 1 | `platform_admin` | V1 (`ANA-01`); before that `platform_admin` exports the national counters of `RPT-01` |
| `compliance_officer` (proposed) | Compliance officer (muvofiqlik mas'uli / комплаенс-офицер) | Owns legal texts and consent versions, the agreements and undertakings register, data-subject and disclosure requests, the breach register, access reviews and the audit viewer; approves minimised exports. The key replaces `ACC-07`'s "privacy officer" because the duties also cover agreements, disclosures and access reviews. | National | 1 | `super_admin` (proposed, so that compliance does not depend on the administrators it reviews) | MVP (`PRA-01`, `PRA-03`), V1 (`PRA-02`, `PRA-04`..`PRA-06`) |


### 4.4 Designations

A designation is a marker on an existing role assignment that adds one duty; it is not a role and grants nothing outside the role it sits on.

| Designation | Held on | What it adds | Source |
|---|---|---|---|
| Physician in charge (mas'ul shifokor / ответственный врач смены) | `centre_physician` | Signs off a site's daily or session close-out, after which the records lock | `RPT-05` |
| On-call moderator (navbatchi moderator / дежурный модератор) | `centre_moderator` | Receives urgent requests outside the centre's moderation hours as the first escalation step | `MOD-07`, `ONB-04`, `OD-06` |
| First centre administrator | `centre_admin` | Is invited when the centre is onboarded and completes the onboarding checklist to go-live | `ONB-01`, `CTR-02` |
| Authorised signatory | `centre_admin` | Accepts the platform terms and the data-processing or joint-operator agreement for the centre; as facility director signs the Donor guvohnomasi (Regulation 2556 Art. 40) | `PRA-03`, `ONB-01`, `DNR-06` |
| Second approver | `centre_admin` or `centre_physician`, never the person who made the entry | Approves corrections and reversals of donation records after the close-out | `SHD-05`, `DNR-04` |
| Outreach approver | `centre_admin` | Approves centre outreach that the centre's approval rules or the recipient threshold require | `OUT-01`, `NTF-05` |
| Mobile team member | Any centre role | Works a mobile session under their own roles, scoped to the session's site; records offline under `SCH-07` from V1 | `SCH-05`, `SCH-07` |
| Attesting physician | `hospital_dept_user` | A treating physician who attests that a department request or case is genuine | `HOS-02`, `HOS-03` |
| Broadcast co-approver | `platform_admin` | Gives the second approval of national or above-threshold broadcasts | `NTF-05`, `CNT-03` |
| Evidence reviewer | `platform_moderator` | Is the assigned reviewer of an item in the platform evidence queue | `GMA-08` |
| Disclosure approvers | `compliance_officer` with a second approver from `super_admin` or `platform_admin` (proposed) | Give the two-person approval of an authority or third-party disclosure | `PRA-04` |
| Ambassador | `donor` | Joins the ambassador programme with initiatives and "people brought" metrics; reviewed by a community manager, a duty `platform_admin` holds until a role is defined (proposed) | `GRW-07` (V2) |


### 4.5 Names used in the inventory and retired actor codes

The inventory (`ACC-07`, `ONB-04`) names roles differently from the role keys, and early drafts of `02-lifecycles` used short actor codes that are now retired: `02-lifecycles` §1.3 writes the role keys, plus `invitee` and `system`, which are not roles. PRDs write the role key; this table maps every other name to it, and section 2.17 lists the retired names as words to avoid.

| Name in `ACC-07` or `ONB-04` | Retired actor code | Role key used in `02-lifecycles` §1.3 | Note |
|---|---|---|---|
| — | — | `guest` | |
| donor | — | `donor` | A proxy acting for a dependant is `family_proxy` (V1) |
| requester | — | `requester` | Includes an accepted delegate |
| — | — | `invitee` (not a role) | A holder of a request's family invitation link or code who acts as `guest` or `donor` (`REQ-05`) |
| organisation coordinator | `org_coordinator` | `org_lead` | Section 2.1 Organisation lead |
| event volunteer | `volunteer` | `event_volunteer` | |
| hospital department user | `hospital_user` | `hospital_dept_user` | |
| centre registrar; registrar | `registrar` | `centre_registrar` | |
| screener/physician | `physician` | `centre_physician`; `centre_nurse` (proposed) | Nurses who screen and collect without deciding hold `centre_nurse` |
| lab | `lab` | `centre_lab` | |
| inventory manager; inventory | `inventory` | `centre_inventory` | |
| request moderator; moderator | `moderator` | `centre_moderator` | Includes the on-call designation |
| coordinator | — | `centre_coordinator` | Outreach, sessions and events |
| centre admin; admin | — | `centre_admin` | |
| regional coordinator | — | `regional_coordinator` | |
| platform admin | — | `platform_admin`; `super_admin` (proposed) | Role administration and break-glass move to `super_admin` |
| trust moderator | `trust_moderator` | `platform_moderator` | `MOD-07` and `OD-06` say "platform moderator" |
| support | `support` | `support_agent` | |
| privacy officer | `privacy_officer` | `compliance_officer` (proposed) | |
| — | — | `platform_analyst` (proposed) | New |
| — | — | `system` (not a role) | An automatic rule, count or timer |
| team champion (`GRW-02`) | — | `team_champion` | |
| proxy (`DPR-09`) | — | `family_proxy` | |


### 4.6 Permission matrix

Rows are capabilities grouped by the portal in which they are used; cross-cutting PLT features appear under the portal that exposes them. Columns are the role keys of section 4.3. `family_proxy`, `team_champion` and `event_volunteer` have no column of their own because they act through the `donor` column on their own objects (notes M10, M11 and M12). Every account holder also has the own-account rights of rule 9 in section 4.1, which the matrix does not repeat. A PRD cites a row as `[00 §4.6 M29]`, and a PRD that needs a capability the matrix lacks proposes a new row under section 1.5.

_(table omitted: no rows concern this extract; see the full document)_

A capability marked V1 or V2 does not exist before that release, and the roles that start at V1 (`org_lead`, `hospital_dept_user`, `regional_coordinator`, and in practice `platform_analyst`) hold no rights before V1. Notes after the tables qualify individual rows.

**Donor and Recipient Portal (DON).** Capabilities used by donors, requesters, organisations and hospital departments, with the staff rights on the same objects.

_(table omitted: no rows concern this extract; see the full document)_

**Blood Center Portal (BCP).** Capabilities used at a centre's desk, screening room, laboratory, store and office.

| Row | Capability (features) | `guest` | `donor` | `requester` | `org_lead` | `hospital_dept_user` | `centre_registrar` | `centre_nurse` | `centre_physician` | `centre_lab` | `centre_inventory` | `centre_moderator` | `centre_coordinator` | `centre_admin` | `regional_coordinator` | `super_admin` | `platform_admin` | `platform_moderator` | `support_agent` | `platform_analyst` | `compliance_officer` |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| M14 | Donor lookup and check-in; records for unregistered walk-ins (`DNR-01`) | none | none | none | none | none | full | read | read | none | none | none | none | read | none | none | none | none | none | none | none |
| M15 | Open the staff donor record in the sections `PRV-02` allows the role (`DNR-09`) | none | none | none | none | none | read | read | read | read | none | read | read | read | none | none | none | none | none | none | none |
| M16 | Write staff notes, operational flags and contact-log entries (`DNR-09`, `OUT-02`) | none | none | none | none | none | full | none | full | none | none | full | full | full | none | none | none | none | none | none | none |
| M31 | Day view, planned arrivals, arrival monitor, staff-created bookings and intents, no-shows, walk-in queue, centre-initiated cancellation and rebooking (`SCH-03`, `SCH-04`, `SCH-06` V1) | none | none | none | none | none | full | read | read | none | none | none | none | full | none | none | none | none | none | none | none |

_(21 rows that do not concern this extract are omitted; see the full document)_

**Admin Portal (ADM).** Capabilities of the platform operator, regional coordinators and centre administrators acting on national objects.

_(table omitted: no rows concern this extract; see the full document)_

**Notes to the matrix.**

- M14: The QR card is readable without a connection (`DPR-03`); a record for an unregistered walk-in needs consent (`DNR-01`).
- M15: Every read is audited (`PRV-03`); deferral reasons are visible to physicians of the issuing centre only, other roles see existence, class and end date (`PRV-02`, `OD-05`).
- M16: Medical notes are written by physicians only (proposed); the deceased flag starts `USR-09`; a suspected duplicate goes to `USR-02` as a merge request.
- M31: Cancelling by blood type without an explanation is not allowed ([02 §6.3]).


### 4.7 Segregation of duties and access safeguards

These rules hold for every role and every portal. `ACC-07` enforces them; the PRD that owns the action describes the user-facing behaviour. Cite them as `[00 §4.7 SG-3]`.

| Rule | Safeguard | Source |
|---|---|---|
| SG-1 | Medical decisions (accept, defer, refer, override a rule, reinstate) are recorded by `centre_physician` only; `centre_nurse`, the rules engine and the donor's self-assessment never decide. | [02 R-11], `RUL-01`, `DNR-02` |
| SG-2 | No self-dealing: staff never check in, screen, record, correct, credit or verify their own donations, never moderate or credit a request they authored or in which they are the patient's relative, and never change their own role assignments (proposed). | `ACC-07`, `DNR-04`, `MOD-01` |
| SG-3 | Four eyes: a second approver who is not the author for reversals after the close-out (`SHD-05`, `DNR-04`); two-person approval for national or above-threshold broadcasts (`NTF-05`) and for disclosures (`PRA-04`); approval before rule-profile and catalogue changes take effect (`CFG-01`, `CFG-02`, maker and checker proposed); two super administrators to create a third (proposed). | `SHD-05`, `DNR-04`, `NTF-05`, `PRA-04`, `CFG-01`, `CFG-02` |
| SG-4 | A second factor for every centre, regional, hospital and platform role, and step-up confirmation for sensitive actions for everyone (results, deletion, phone change, pledging, contact reveal). | `ACC-05`, `ACC-08` |
| SG-5 | No staff, hospital, organisation-roster or volunteer-roster access before the role's current undertaking is accepted; a new undertaking version blocks access until it is accepted again. | `ACC-08`, `PRA-03` |
| SG-6 | Scope is checked at the moment of every action; assignments may expire; dormant staff accounts expire and staff lists are recertified each quarter from V1. | `ACC-08`, `PRA-06` |
| SG-7 | The capability policy and the kill switches override every role grant. | `CTR-05`, `CFG-06`, [02 R-7] |
| SG-8 | Minimum disclosure: registry searches show a purpose prompt and are logged, contact data is never exported, calls go through the in-app dialler or the bot relay, record views are rate-limited and unavoidable printouts are watermarked. | `PRV-02`, `OUT-02` |
| SG-9 | Acting on behalf (support, `platform_admin` under `CTR-03`, `org_lead` bookings under `DRV-04`) is always recorded as such with a reason; nobody records a consent, a medical decision or a new pledge on another person's account. Withdrawing a pledge or cancelling an appointment at the person's request is allowed ([02 §4.1], [02 §6.1]). | `USR-06`, `USR-07`, `CTR-03`, `DRV-04` |
| SG-10 | Break-glass access is granted only by `super_admin`, with a written justification and a time limit, and every session is reviewed in the next access review. | `USR-03`, `PRA-06` |
| SG-11 | `platform_analyst` works on aggregates with cell-size suppression only and never on record-level personal data. | `ANA-03`, `GMA-03` |
| SG-12 | The logged emergency override of the contact budget is invoked by `platform_admin` for national scope or by `centre_admin` for the centre's own budget, and `super_admin` is notified (proposed). | `SHD-08`, `NTF-05` |
| SG-13 | Every grant of access to personal data writes an audit entry with the actor's role and scope. | `PRV-03`, [02 R-2] |


## 5. Part D — Shared conventions

The conventions below are written once and cited by every PRD (`[00 §5.2]`). The inventory's working rules for the PRD phase require each of them: the sensitivity class of every outbound message, a channel matrix with an offline and low-literacy section in every DON PRD, degraded-connection and paper-fallback behaviour in every BCP PRD, legal references by article and links to the open decisions register.


### 5.1 Message sensitivity classes

Every message template carries exactly one sensitivity class (`NTF-03`). The class decides what the message may say and which channels may carry its content. Deferral notices take their class from the confidentiality class of the deferral reason [01 §5.4].

| Class | Definition | Channels that may carry the content | Examples |
|---|---|---|---|
| `public` | Content meant for anyone. It says nothing about the recipient and names no identifiable person beyond what is already public. | Every channel: regional Telegram channels (`NTF-06`), bot, mini app and web, SMS, email, voice (`NTF-07`, V2), banners, posters and print | An approved anonymised request posted to a regional channel; a centre closure or mobile-session notice; the Donor Week announcement; a change of need level |
| `personal` | Content about the recipient or their own activity, with no health information about anyone. It may name the groups a request or appeal needs, never the recipient's own medical data. | Bot (linked chat), mini app and web inbox, SMS (GSM-7 Latin variant), email, voice (V2); never a public channel; never a number marked foreign or dormant until it is re-verified (`ACC-05`) | A one-time code; booking and intent confirmations and reminders; a request alert; "approved" to a requester; "a donor cannot come" and "one donor could not donate today" to a requester; a pledge credited; a badge earned; a document ready; an impact message (V1) |
| `health` | Content that states or implies the recipient's medical status, a medical decision about them or their results. | The content only on authenticated surfaces (web and mini app status, health screen and inbox) behind login, PIN or a second factor (`ACC-05`, `NTF-04`); bot, SMS, email and voice carry only the neutral notice "you have a new message" with a deep link; in person at the desk or in the screening room | A deferral notice for a class A or B reason; the "eligible again" message after a deferral (`LCY-02`); new results released (`DPR-07`, V1); the follow-up of a reported reaction or illness (`ELG-04`, V1) |

**Human contact only.** Some content never travels in an automated message of any class: reactive, indeterminate or confirmed positive infection results, a blood-group discrepancy, class C deferral reasons and the reasons behind a look-back recall. Staff get a contact task; once staff have decided, the only automated message allowed is a `health`-class neutral "please contact your centre" [01 §8.3 N-01, N-02].

| Deferral reason class [01 §5.4] | Message class | Bot, SMS, email and voice | Authenticated view |
|---|---|---|---|
| A Routine | `health` | Neutral notice with a deep link | Reason in plain words and the end date |
| B Confidential | `health` | Neutral notice with a deep link | "Deferred until DATE; your centre can explain" |
| C Restricted | Human contact only | Nothing until staff decide; then the neutral "please contact your centre" | "Please contact your centre", shown only after staff contact |

Rules for every PRD:

- **MS-1 One class per template.** Each outbound message is listed with its class in the PRD's message table (below); when in doubt the stricter class applies.
- **MS-2 Delivery type is a separate axis.** Transactional messages (T) are always delivered and sit outside the contact budget; budgeted messages (B) count against the shared contact budget with their budget class: urgent request alerts, shortage appeals, recall or promotional (`SHD-08`). Write side effects as in [02 §1.5]: Notify requester [personal, T]; Notify matched donors [personal, B].
- **MS-3 Third parties hear only neutral facts.** Messages about a donor to anyone else (requester, invitees, host, organisation, hospital, another centre) are `personal` at most and use only the fixed neutral wordings ([02 R-12], [02 §4.2]).
- **MS-4 SMS stays clean.** No health terms and no patient names; every SMS template has a GSM-7 Latin variant; Cyrillic only when the user chose it (`NTF-03`, [01 §8.3 N-08], [03 §5]).
- **MS-5 Verified destinations only.** `personal` and `health` messages go only to a verified, active number or linked chat. One-time codes and guest claim links are the exception: they go to the number being verified (`ACC-01`, `ACC-05`, `REQ-01`, `PRV-02`).
- **MS-6 Cascades win.** Suspension, deletion and death cascades and the compassionate closure stop or override every message a feature would otherwise send ([02 R-9], `SHD-04`, `USR-09`).
- **MS-7 Wording.** Non-emotive by default, in the recipient's language and script, with the official-handle footer on every bot message (`NTF-03`, `LOC-01`, `BOT-01`, `SAF-01`).
- **MS-8 The class is a floor.** The recipient's channel preferences (`NTF-02`), quiet hours and caps (`SHD-08`) may restrict delivery further, never loosen it.

**Message table template.** Every PRD that sends messages includes this table; `NTF-03` assigns the template keys.

| Message | Trigger | Recipient | Class | T or B (budget class) | Channels | Notes |
|---|---|---|---|---|---|---|
| Request approved | `request: pending_moderation → active` | Requester | `personal` | T | Bot, SMS fallback, inbox | Expected next steps |
| Request alert | Fan-out on entry to `request.active` | Matched donors | `personal` | B (urgent request alerts) | Bot, SMS fallback | Groups needed, never the patient's identity |
| Deferral notice | Deferral recorded with a class B reason | Donor | `health` | T | Neutral notice by bot or SMS; content in web or mini app | Wording from the deferral catalogue (`RUL-03`) |


### 5.3 Degraded connection and paper fallback for BCP PRDs

Regional stations work on unstable connections and keep paper registers [03 §2], so every BCP PRD includes a section titled "Degraded connection and paper fallback". It uses four connection states and one table.

| State | Meaning | Typical cause |
|---|---|---|
| Online | Normal operation | — |
| Degraded | Pages load slowly or partly; a save may time out | Weak mobile data, an overloaded network |
| Offline | The device has no connection | A network outage, a mobile session at a remote venue |
| Platform unavailable | Bedonor itself is down or in maintenance | An incident or planned maintenance (`OPS-05`, V1) |

**Required table.** One row per step of the feature, with the columns Step, Degraded, Offline or platform unavailable, Paper fallback, and Back-entry and reconciliation, as in the example after the rules.

Rules for every BCP PRD:

- **DP-1 Never fake a save.** A change the platform has not confirmed is shown as "not saved", with the paper route, and is never shown as done.
- **DP-2 Safety before speed.** Blood is never collected without a recorded screening decision, on paper if necessary. When a donor's own-centre or cross-centre deferral status cannot be checked, the screen (or the paper questionnaire) shows "deferral status unknown" and the physician acknowledges it before collection: the `SCH-07` rule, applied to fixed sites in degraded mode (proposed).
- **DP-3 What works without a connection at MVP.** The signed QR payload of the donor card (`DPR-03`, `DNR-01`) and printed material. Recording without a connection exists only for mobile sessions from V1 (`SCH-07`) and in features whose PRD defines it; everything else falls back to paper.
- **DP-4 The staff bot is the second channel.** When the desk computer is offline, the actions `ONB-06` supports (moderation, confirming a donation by QR code or PINFL, the need level) continue on mobile data as the same audited operations.
- **DP-5 Name the paper.** For each step the PRD names the paper form: one of the Regulation 2556 records the centre keeps anyway (daily donor log, questionnaire, donor account card, journal of positive results and exclusions, `RPT-05`) or a Bedonor printout. Printouts carry the minimum data and a watermark (`PRV-02`) and are kept under the centre's records rules.
- **DP-6 Back-entry.** Paper entries are entered later with the paper reference, the original date and time and the staff member who did the step, and are marked "entered from paper". Back-entry is due before the site's close-out, which cannot lock while back-entry is pending (`RPT-05`, proposed).
- **DP-7 Conflicts.** Back-entered and offline records follow the `SCH-07` conflict rules: the same donor at two sites, a deferral applied centrally in the meantime, a duplicate PINFL, a donation recorded twice.
- **DP-8 Credits and messages wait.** Ledger credits, pledge and case credits, recognition and donor messages follow only the confirmed online record ([02 R-8]).
- **DP-9 Time.** Records keep the device time of the step in Asia/Tashkent and a recorded-offline or entered-from-paper flag ([02 R-5], [02 R-8]).
- **DP-10 Moderation does not wait for the centre.** If a centre is offline, urgent requests still escalate on the `MOD-07` timers; the on-call moderator can act from the staff bot and the platform moderator remains the last step (`OD-06`).

Example, for `DNR-01` (check-in) with `DNR-04` (recording):

| Step | Degraded | Offline or platform unavailable | Paper fallback | Back-entry and reconciliation |
|---|---|---|---|---|
| Identify the donor | Search may be slow; the QR card is read from its signed payload without a lookup | The QR payload gives identity, group and its confirmation level; no history, intents or deferral status | Daily donor log entry with the identity document details (`RPT-05`) | Check-in entered with the paper reference and original time; intents and pledges attached then |
| Check the deferral status | The last loaded status is shown with its time | "Deferral status unknown"; the physician acknowledges before collection (DP-2) | The physician notes the acknowledgement on the paper questionnaire | A deferral applied in the meantime is shown to the physician at back-entry; `SCH-07` conflict rules |
| Record the outcome and donation | Shown as saved only when confirmed, otherwise "not saved" | Not recorded in Bedonor at a fixed site at MVP; mobile sessions record offline from V1 (`SCH-07`) | Daily donor log and the centre's collection record | Entered before the close-out; credits and donor messages follow the online record (DP-8) |


### 5.4 Citing legal sources

PRDs cite Uzbek law in the style of `03-uzbekistan-context` §1: the short English name of the act with its number, then the article. The first mention in a PRD uses the full form; later mentions use the short form.

| Act | First mention in a PRD | Later mentions | Source code in `01-domain-rules` §1.1 | Typical PRD topics |
|---|---|---|---|---|
| Law on donation | Law 402-II "On donation of blood and its components" (2002, last amended 30.12.2025) | Law 402-II Art. 9; Law 402-II Arts. 17, 20 | UZ-LAW | Voluntary, free and paid donation, minimum age, the annual cap, employer release, recruitment by NGOs, the Faxriy reward (Art. 21) |
| Regulation 2556 | Ministry of Health Regulation 2556 (registered 15.01.2014, amended 2016 and 2022) | Regulation 2556 Art. 17; Regulation 2556 Arts. 23-24; Regulation 2556 App. 2 | UZ-REG | Thresholds, intervals, volumes, questionnaire, deferral lists, documents, records and registers |
| Resolution 202 | Cabinet Resolution 202 (23.07.2014) | Resolution 202 item 3 | UZ-RES202 | Faxriy donor thresholds, award and rights |
| PP-348 | Presidential Resolution PP-348 (09.08.2022) | PP-348 item 4 | UZ-PP348 | Meal allowance, regular-donor family entitlement, Donor Week, the "your blood was used" notice, non-cash rewards |
| PP-19 | Presidential Resolution PP-19 (20.01.2026) | PP-19 | UZ-PP19 | 2030 targets, two-stage screening from 01.10.2026, electronic blood-products accounting from 01.03.2027 |
| Labor Code | Labor Code ZRU-798 Art. 283 | Labor Code Art. 283 | UZ-LC | Paid release on the examination and donation days, the extra rest day, public holidays (Art. 208), annual leave at a convenient time for Faxriy donors (Art. 228, [01 §12.2]) |
| Personal Data Law | Personal Data Law ZRU-547 (2019) | ZRU-547 Art. 25 | UZ-PDL | Health data as special data, consent, minors, deletion and correction, transfer notices, data kept in-country |
| Health Law | Health Law 265-I Art. 45 | Health Law 265-I Art. 45 | UZ-HL | Medical secrecy |
| ZRU-1041 | ZRU-1041 (2025) | ZRU-1041 | — | Amendments to the Faxriy donor rules |

Rules:

- **LC-1 Article, not "the law".** Every legal rule in a PRD names the act and the article, so that a legal change maps to a rule version and not to a rewrite (inventory working rule 4). "Uzbek law requires" without an article is not acceptable.
- **LC-2 Abbreviations.** Art. and Arts. for articles; App. and Apps. for appendices; "item" for the items of a resolution (PP-348 item 4(в), Resolution 202 item 3¹, where `01-domain-rules` writes ¶); hyphens for ranges (Arts. 23-24) and commas for lists (Arts. 40, 42); sub-articles as numbered in the act (ZRU-547 Art. 27-1). Never "Article", "para." or "§": the section sign is reserved for sections of the foundation documents.
- **LC-3 Amendments.** Cite the act as amended. `01-domain-rules` §1.1 also lists the 2021 and 2026 amendments to Regulation 2556 (3313 of 2021; 3831, registered 06.05.2026 and published 07.05.2026) that the first-mention form above leaves out; the rule profile carries the version history (`RUL-01`), the PRD does not.
- **LC-4 Values live elsewhere.** A citation never carries the number it supports; the parameter does (section 5.5). Write "the donor keeps average pay on the donation day (Labor Code ZRU-798 Art. 283; `benefit.paid_release_donation_day` [01 §13])", never the number of days.
- **LC-5 The act versus Bedonor's reading.** When the PRD applies an interpretation, it says so and links the confirmation item: "PP-348 says 'a year'; Bedonor counts a rolling window (`recognition.regular_donor.window`, CNF-53)".
- **LC-6 Uncertain articles.** An article number the sources do not confirm is marked (unverified) and linked to its confirmation item [01 §17] or its tag in `03-uzbekistan-context` §14.
- **LC-7 Foreign references.** Russian, UK, US, EU and WHO sources appear only through the source codes of `01-domain-rules` §1.1 (for example RU-1166n) as reference values, never as the legal basis of an Uzbekistan rule.
- **LC-8 Data flows.** Every data flow names its legal basis under ZRU-547 and its operator as `OD-14` assigns it.

Known corrections. Where the inventory or the research differ from the primary texts read for `01-domain-rules`, PRDs write the corrected form; Part A of this document and `01-domain-rules` already use it.

| Seen in | Write instead | Source |
|---|---|---|
| "Regulation 2556 paragraph 46" for plasma-donor clearances (`RUL-06`, `DEF-06`; corrected in section 2.3 Periodic clearance) | Regulation 2556 Arts. 30-33; Art. 46 is the plasma volume cap | [01 §1.7] |
| "Regulation 2556 para. 40" with an unverified mapping (research; corrected in section 2.3 Donor guvohnomasi) | Regulation 2556 Art. 40 for the Donor guvohnomasi; Art. 42 for the deferred-attendance document | [01 §1.6], [03 §1] |
| "para." and "Article" for Regulation 2556 (the inventory and the research; corrected in section 2) | Regulation 2556 Art. 17, Art. 42 | [03 §1] |
| "Labour Code" (earlier drafts of `01-domain-rules`; corrected in [01 §1.1]) | Labor Code ZRU-798, the act's English title as `03-uzbekistan-context` writes it | [03 §1] |
| "National Donor Centre" (`DEF-03`, `DEF-09`, `RPT-05`; the research) | Unified Donor Centre, the body named in Regulation 2556 Arts. 13 and 41 | [01 §1.6], section 2.7 |
| "reserve" and "replacement" as legal donor categories | Practice tags only; the current text has free and paid (active) donors by basis | [01 §1.7], CNF-05 |
| A Faxriy reward expressed in minimum wages (Russian translation of Resolution 202) | 15 BRV, as `recognition.faxriy.reward_brv_multiple` | [01 §1.7], [01 §12.2] |

Example: "On the examination day and the donation day the donor is released from work with average pay and then has paid rest (Labor Code ZRU-798 Art. 283; Law 402-II Art. 20; `benefit.extra_rest_days_per_donation` [01 §13]); the employer certificate states both dates (`DNR-06`)." The sentence names no number of days: the parameters hold them.


### 5.5 Referencing open decisions, parameters and lifecycle states

A PRD points to the foundation documents instead of restating them. It never invents an `OD-` row, a parameter, a state or a transition: if it needs one that does not exist, the author proposes the change to the owner of the foundation document first (section 1.5 here; the "How to use" section of `02-lifecycles`; the introduction of `04-open-decisions-register`).

| What | Write | Example |
|---|---|---|
| Open decision | `OD-nn`, with the owner and the default exactly as `04-open-decisions-register` words them | "Cross-centre crediting is allowed with hospital consent (`OD-01` default; owner Ministry of Health / RBTC)" |
| Confirmation item of `01-domain-rules` | `CNF-nn` | `recognition.faxriy.mixed_counting` (CNF-54) |
| Unverified Uzbekistan fact | The tag of `03-uzbekistan-context` §14 | [03 U5] |
| Rule value | The dotted parameter name in code format and its section; never the value | `recognition.regular_donor.min_donations_count` [01 §12.1] |
| Rule code | The code and its section | deferral TD-07 [01 §5.2]; rule R-DATE-06 [01 §1.4] |
| Lifecycle state | `machine.state`; the display name in quotes only when quoting the interface | `request.pending_moderation` ("Pending moderation") [02 §3.1] |
| Transition | `machine: from → to` | `pledge: confirmed → arrived` [02 §4.1] |
| Flag | `machine.flag` | `request.on_hold` [02 §3.1] |
| Lifecycle timer | `machine.parameter_unit`, values in section 16 of `02-lifecycles` | `request.search_until_max_days` |
| Message side effect | Notify recipient [class, T or B] | Notify requester [personal, T] [02 §1.5] |
| Glossary term, persona, role, convention | The formats of "How to use this document" | `[00 §2.2 Replacement case]`, `[00 P3]`, `[00 role centre_moderator]`, `[00 §5.1]` |
| Matrix row or safeguard | `[00 §4.6 M<nn>]`, `[00 §4.7 SG-<n>]` | `[00 §4.6 M29]`, `[00 §4.7 SG-2]` |
| Other foundation sections | `[01 §n]`, `[02 §n]`, `[03 §n]` | [03 §5] |
| Feature | `AREA-NN` | `MOD-07` |
| Legal source | Section 5.4 | Regulation 2556 Art. 17 |

Rules:

- **RF-1 Defaults are quoted, not paraphrased.** A PRD behaves according to the register's default and states how it stays changeable when the owner decides otherwise: a parameter, a centre setting, a capability-policy entry or a feature flag.
- **RF-2 One home for every number.** Values live in `01-domain-rules` (medical, legal and recognition rules) or in section 16 of `02-lifecycles` (timers). A PRD cites the parameter even when the value seems obvious; a new parameter is proposed to the owner of the document that will hold it.
- **RF-3 States are not redefined.** A PRD may add screens, copy, channel behaviour and business rules around a state, but it never adds, renames, merges or skips states or adds transitions (`02-lifecycles`, How to use this document; [02 R-1]).
- **RF-4 Roles in decisions.** When a default names actors (`OD-06`, `OD-07`), the PRD writes their role keys from section 4.3.
- **RF-5 Open-decisions section.** Every PRD ends with a table of the rows it depends on:

| Row | Behaviour that depends on it | Default assumed | Owner | How the PRD stays changeable |
|---|---|---|---|---|
| `OD-06` | Who approves an urgent request when the centre is closed | On-call centre moderator, then regional coordinator, then a platform moderator with the centre notified | RBTC with each centre | Escalation steps and timers are parameters of `MOD-07`; the roles are `centre_moderator` (on-call), `regional_coordinator` and `platform_moderator` |
| CNF-53 | Regular-donor counting window | Rolling window, `recognition.regular_donor.window` | Ministry of Health | Parameter of the rule profile |

**Machines and their glossary terms.** `02-lifecycles` names this document as the index of its machine names. The table links each machine to its glossary term and owner; the full index of shared names, with every state, parameter, role, sensitivity class and open decision, is section 7, and states and transitions stay in `02-lifecycles`.

| Machine | Glossary term (section) | Owner feature | `02-lifecycles` section |
|---|---|---|---|
| `request` | Blood request (2.2) | `SHD-04` | 3 |
| `pledge` | Pledge (2.2) | `RSP-03` with `RSP-04`, `MOD-03` | 4 |
| `replacement_case` | Replacement case (2.2) | `SHD-06` | 5 |
| `appointment` | Appointment (2.6) | `APT-02` | 6.1 |
| `walk_in_intent` | Walk-in intent (2.6) | `APT-07` | 6.2 |
| `attendance` | Attendance, Attendance outcome (2.3) | `DNR-04` | 7.1 |
| `donation` | Verified donation (2.3) | `SHD-05` | 7.2 |
| `donation_processing` | Ledger record status (2.3) | `SHD-05` | 7.3 |
| `adverse_reaction` | Adverse reaction (2.5) | `DNR-05` | 7.4 |
| `donor_status` | Eligibility, Waiting period, Deferral (2.5) | `DPR-02` | 8.1 |
| `deferral` | Deferral (2.5) | `DEF-01` | 8.3 |
| `identity_level` | Identity level (2.13); levels (4.2) | `ACC-03` with `ACC-04` | 8.4 |
| `centre` | Blood centre (2.7) | `ONB-01` with `CTR-02` | 9.1 |
| `site`, `mobile_unit` | Site, Mobile unit (2.7) | `ONB-03` | 9.2 |
| `account` | Account (2.13); User (2.1) | `ACC-01` | 10.1 |
| `phone_verification`, `telegram_link` | Phone binding, Telegram link (2.13) | `ACC-05`, `ACC-02` | 10.2 |
| `role_assignment` | Role assignment (2.13); section 4.1 | `ACC-08` | 10.3 |
| `drive_request` | Drive request (2.10) | `DRV-01` | 11.1 |
| `event` | Event (2.10) | `SHD-07` | 11.2 |
| `badge_award` | Badge, Claim (2.9) | `GAM-03` | 12.1 |
| `tier` | Tier (2.9) | `GAM-02` | 12.2 |
| `regular_donor_status` | Regular donor (2.1) | `GAM-07` | 12.3 |
| `faxriy_progress` | Faxriy progress tracker (2.9) | `GAM-06` | 12.4 |
| `milestone_award` | Milestone, Physical award (2.9) | `GAM-04` | 12.5 |
| `leaderboard_period` | Leaderboard (2.9) | `GAM-05` | 12.6 |
| `report` | Moderation report (2.14) | `SAF-02` with `TRS-01` | 13.1 |
| `sanction` | Sanction (2.14) | `SAF-04` | 13.2 |
| `appeal` | Appeal against a decision (2.14) | `SAF-04` with `MOD-01`, `TRS-02` | 13.3 |
| `need_level` | Need level (2.8) | `STK-02` | 14.1 |
| `shortage` | Shortage declaration (2.8) | `OUT-03` | 14.2 |
| `broadcast` | Broadcast (2.11); Shortage appeal (2.8) | `NTF-05` | 14.3 |


### 5.6 Wording rules

- **WR-1 Language.** PRDs are written in English with the British spelling of section 1.4: centre, organisation, programme, licence (noun), haemoglobin, thalassaemia, anonymised, catalogue, behaviour, honour, cancelled, dialler, enrol. Proper names keep their own spelling: Blood Center Portal, Republican Blood Transfusion Center, State Personalization Center, Labor Code.
- **WR-2 "Centre".** Any facility on the Blood Center Portal is a "centre"; the facility type is named when the kind matters (regional station, hospital blood department), as section 2.7 sets out.
- **WR-3 Interface terms.** The English working label comes first, with the Uzbek Latin and Russian terms in parentheses separated by a slash, as in section 2: Donor card (donor kartasi / карта донора). Interface strings and button labels go in double quotes and sentence case ("Confirm"). Uzbek is written with plain apostrophes (o', g', ma'lumot); the product renders the official characters [03 §8]. The markers (legal) and (research) of section 1.3 apply. Uzbek Cyrillic, Karakalpak and donor English are not written in PRDs: `LOC-02` derives Cyrillic, `LOC-04` adds the others, and final strings go through `LOC-03` and `CFG-04`.
- **WR-4 Russian.** The established transfusion-service terms of section 1.4 (донация, отвод, явка).
- **WR-5 Places.** Regions use the Uzbek Latin names of [03 §3] (Samarqand viloyati), with the ISO code where precision matters (UZ-SA); English prose may keep "Tashkent" and "Karakalpakstan". [03 §3] gives the names with the official characters (Fargʻona viloyati) because it seeds reference data; PRD prose writes the same names with plain apostrophes under WR-3 (Farg'ona viloyati), and the two forms are one name. A station city is never derived from a regional capital [03 §3].
- **WR-6 Phone numbers.** Displayed as +998 90 123 45 67 (country code, two-digit operator code, seven digits grouped 3-2-2); stored and shown in data examples in E.164 (+998901234567). Mock-ups use obviously fictional numbers. Landlines are valid contacts but never receive codes [03 §5].
- **WR-7 Time.** Every time in a PRD is Asia/Tashkent (UTC+5, no daylight saving); "today", "midnight", deadlines and quiet hours are computed there ([01 §1.4 R-DATE-01], [02 R-5]). Dates are written DD.MM.YYYY, times on the 24-hour clock, and weeks start on Monday [03 §9]. Working hours and days come from the centre's settings (`ONB-05`) and the holiday calendar (`CFG-03`).
- **WR-8 Numbers and money.** No rule value appears in prose (section 5.5 RF-2). Amounts are whole so'm (UZS) computed from `constant.*` values ([01 §13] R-BEN-02); interface examples follow the locale's number format [03 §9].
- **WR-9 People in examples.** Personas by ID, actors by role key. A patient never has a name in an example. Example people get invented names in the order Familiya Ism Otasining ismi on documents and the given name in messages [03 §8].
- **WR-10 Tone.** Non-emotive by default (`NTF-03`): no guilt and no "someone will die without you". Copy never promises that a donor's blood goes to a named patient (section 2.2 Directed donation), and closures for a patient's death follow the compassionate closure (section 2.2).
- **WR-11 One meaning per word.** Ambiguous words always appear in their qualified form:

| Do not write alone | Write |
|---|---|
| moderator | centre moderator (`centre_moderator`) or platform moderator (`platform_moderator`) |
| coordinator | organisation lead, centre coordinator or regional coordinator |
| appeal | appeal against a decision (`appeal`) or shortage appeal (`broadcast`) [02 §1.2] |
| campaign | national campaign, virtual campaign or recall campaign (section 2.10) |
| urgent need | critical need level, urgent request or shortage declaration (section 2.8) |
| recipient | patient, for the person a request is about; requester, for the person who manages it (section 2.1) |
| hospital blood bank | hospital blood department, or hospital (section 2.7) |
| regular (as a tier) | the tier `tier.dedicated` ("Dedicated"); "regular" is only the legal status [02 §2.3], [01 §12.3] |
| deferral (for an interval) | waiting period (section 2.5) |
| confirmed (for a reserved slot) | booked; "confirmed" means the donor re-confirmed [02 §1.2] |
| trust moderator, privacy officer | `platform_moderator`, `compliance_officer` (section 4.5) |
| points | nothing before V2 (`GMA-05`) |

Section 2.17 lists the retired names, codes and other words to avoid, each with the form to write instead.


### 6.2 Proposed items

Items marked (proposed) in sections 3 to 5 (section 2.17 only repeats the role proposals), with the PRD that confirms or rejects each. Until then PRDs assume the proposal and link this row.

| # | Section | Proposal | Confirmed or rejected in |
|---|---|---|---|
| PR-1 | 4.2, 4.3 | Identity level 1 to pledge, to receive certificates and to count toward Faxriy progress; level 1 for `team_champion`; level 2 for `super_admin` once `ACC-04` is live | `ACC-03`, `ACC-07` |
| PR-8 | 4.6 | Notes M16 (medical notes by physicians only), M19 (registrars record "left without donating" and no-shows at the close-out), M49 (who assigns which role) and M51 (kill switch out of hours) | `DNR-09`, `DNR-04`, `USR-03`, `CFG-06` |
| PR-10 | 5.3 | DP-2 applied to fixed sites; DP-6 close-out blocked while back-entry is pending | `DNR-01`, `RPT-05` |

_(7 rows that do not concern this extract are omitted; see the full document)_



---

> **Source document: docs/foundations/01-domain-rules.md** (extract)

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


## 4. Eligibility thresholds

Levels L1–L4 are defined in §1.5. "Reference" gives other jurisdictions for CFG-01 reference profiles only.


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


## 16. Where each feature uses these rules

| Feature | Sections and codes |
|---|---|
| DNR-01 Check-in | R-SCR-01 |

_(43 rows that do not concern this extract are omitted; see the full document)_


## 17. Confirmation register

Every value marked "Confirm" above. Until the owner answers, PRDs assume the default and link the CNF row. Owners: MoH = Ministry of Health; RBTC = Republican Blood Transfusion Center; legal = Bedonor's legal counsel.

| ID | Item to confirm | Default assumed | Owner | Section | Related |
|---|---|---|---|---|---|
| CNF-05 | Whether "reserve" and "replacement (relative)" remain official donor categories (absent from the current UZ-REG text) | Practice tags only; replacement is a case link | MoH | §2.3 | SHD-03, DNR-01 |

_(64 rows that do not concern this extract are omitted; see the full document)_

Proposed new rows for the open decisions register (IDs to be assigned by its owner):

_(table omitted: no rows concern this extract; see the full document)_



---

> **Source document: docs/foundations/02-lifecycles.md** (extract)

# Bedonor lifecycles: canonical state machines

| Field | Value |
|---|---|
| Document | 02 Lifecycles (foundation reference) |
| Status | Draft for the PRD phase |
| Date | 13 October 2026 |
| Applies to | Donor and Recipient Portal (DON), Blood Center Portal (BCP), Admin Portal (ADM), Platform (PLT) |
| Companion documents | 00-glossary-and-roles.md (terms, personas, roles, index of shared names), 01-domain-rules.md (medical and legal rule values), 03-uzbekistan-context.md, 04-open-decisions-register.md |
| Primary source | docs/research/00-feature-inventory.md (rows SHD-04..SHD-08, REQ, RSP, MOD, APT, SCH, DNR, DEF, GAM, GMA, TRS, SAF, USR, ACC, ONB, CTR, DRV, OUT, STK, CNT) and the ten research reports |


## How to use this document

Every PRD that shows, changes or reacts to the status of a shared object cites the state machine defined here instead of restating it. Cite a state as `machine.state` (for example `request.pending_moderation`, `pledge.no_show`, `donation.verified`) and a transition as `machine: from → to`. A PRD may add screens, copy, channel behaviour and feature-specific business rules, but it may not add, rename, merge or skip states, and it may not add transitions: if a feature needs a change, this document is changed first, and the index of shared names in 00-glossary-and-roles.md is updated with it. Display names are English working labels; their Uzbek (Latin and Cyrillic) and Russian forms come from the glossary and the translation catalogue (LOC-03). Timers are configurable parameters with proposed defaults collected in section 16; a value marked (unverified) or "proposed" needs confirmation by the owner named in section 17, and where an open-decisions row (OD-xx) applies, its default is used exactly as the register states it. Architecture is out of scope: "state" means the business status that users and staff see and act on, not a storage design.


## 1. Conventions shared by all lifecycles

### 1.1 Naming and citation

| Element | Rule | Example |
|---|---|---|
| Machine name | snake_case singular noun, unique across the platform | `request`, `pledge`, `replacement_case`, `walk_in_intent` |
| State machine name | snake_case, unique inside its machine; the same name is reused in another machine only when it means the same thing (see 1.2) | `appointment.checked_in` and `attendance.checked_in` name the same moment |
| Display name | Short sentence-case label used in all three portals and both bots; never replaced by a portal-specific synonym | "Pending moderation", not "Under review" in one portal and "Waiting" in another |
| Citation | `machine.state` for a state, `machine: from → to` for a transition | `request: covered → fulfilled` |
| Reason codes | Transitions into rejected, cancelled, closed, released, withdrawn, suspended and similar states carry a coded reason from the CFG-07 catalogue; this document names the reason groups, CFG-07 owns the codes and their four-language text | `request.closed` with reason `covered_from_stock` |
| Parameters | Dotted names `machine.parameter_unit`, values in section 16 | `request.search_until_max_days = 30` |
| Flags | A flag is a yes/no attribute shown next to a state; it changes allowed transitions only where this document says so | `request.on_hold`, `walk_in_intent.donor_confirmed` |
| Derived state | A state the system computes from counts or dates; people change the inputs (credit a donation, mark a no-show), never the state itself | `request.partially_covered`, `donor_status.waiting_period`, `tier.veteran` |

### 1.2 Shared state vocabulary

These words mean the same thing in every machine. A PRD that needs a different meaning must use a different word.

| Word | Meaning everywhere |
|---|---|
| `draft` | Being prepared by its author; not submitted; visible only to the author (and the author's centre for staff-created drafts) |
| `pending_*` | Waiting for a named actor's decision, with an SLA timer |
| `booked` | A capacity slot is reserved for a named person |
| `confirmed` | The donor explicitly re-confirmed that they will come (one tap, reply or fresh booking) |
| `checked_in` | The desk identified the person at a site and attached the visit; an attendance exists from this moment |
| `active` | Live and usable for its purpose (a request recruiting donors, an account that can be used, a centre that can work, a sanction in force) |
| `completed` | The planned activity happened (for an appointment: the visit took place and has an outcome, whatever the medical result) |
| `cancelled` | Stopped by a person (or by the platform for invalidity) before it achieved its purpose |
| `expired` | Stopped by time: a deadline passed with nothing more happening |
| `closed` | Ended by a person after it went live, for a coded reason |
| `lapsed` | A soft plan or status that passed without action and without blame (no sanction, no reliability event) |
| `no_show` | A firm commitment (appointment or pledge) passed without arrival; may feed reliability scoring (SAF-04) unless exempt |
| `withdrawn` | The committed person took their own commitment back |
| `released` | Ended by the system or a centre without fault of the person; never feeds reliability scoring |
| `revoked` | A granted artefact (badge, document, role) was taken back because its basis no longer holds |
| `archived` | Retention end state: anonymised or read-only, out of every working list, kept only as aggregates and audit (PRV-04) |

Two words are deliberately split because the inventory uses them in two senses: an **appeal against a decision** is the `appeal` machine (section 13.3); a **shortage appeal** to donors is a `broadcast` with purpose `shortage_appeal` (section 14.3). A PRD must never write "appeal" without saying which one.

### 1.3 Actors used in the "Who or what triggers" columns

Actors are written as the role keys of 00-glossary-and-roles.md §4.3, which also holds the permission matrix (§4.6) and the segregation-of-duties safeguards (§4.7); the short actor codes of earlier drafts (`registrar`, `physician`, `moderator`, `trust_moderator` and others) are retired and mapped in 00-glossary-and-roles.md §4.5 and §2.17. Two actors are not roles: `invitee` and `system`. Plain words in a trigger cell (holder, applicant, reporter, appellant, author, approver, declarer, parent, new holder of the number) name an account holder acting in that capacity under the role the feature gives them. `family_proxy`, `team_champion`, `platform_analyst` and the other roles of the catalogue trigger no transition of their own.

| Actor | Who | Source |
|---|---|---|
| `guest` | Visitor without an account (guest request submission with an OTP claim link) | REQ-01 |
| `donor` | The donor acting for themselves; a proxy acting for a dependant uses the donor's rights on the dependant's profile as `family_proxy` (DPR-09, V1) | DPR, APT, RSP |
| `requester` | Patient, relative or legal representative who posted or manages a request, including an accepted delegate | REQ-01, REQ-03, PRV-05 |
| `invitee` (not a role) | A person using the family invitation link or short code of a request, as a guest or donor | REQ-05 |
| `org_lead` | Organisation lead (V1); the inventory's "organisation coordinator" | ACC-09, DRV-04 |
| `event_volunteer` | Event volunteer (V1) | DRV-08 |
| `hospital_dept_user` | Hospital department user (V1) | HOS-02 |
| `centre_registrar` | Registrar at the desk | ONB-04, DNR-01 |
| `centre_nurse` | Screening and collection nurse (proposed role, 00-glossary-and-roles.md §6.2 PR-2); records vitals, collection and outcomes but makes no medical decision | DNR-03, DNR-04 |
| `centre_physician` | Centre physician, the only role that records medical decisions (rule R-11) | DNR-02, DEF-01 |
| `centre_lab` | Laboratory staff | DEF-02 |
| `centre_inventory` | Inventory manager | STK-01, STK-05 |
| `centre_moderator` | Centre moderator, including the on-call designation of the rota | MOD-01, MOD-07 |
| `centre_coordinator` | Centre coordinator for outreach, sessions and events | ONB-04, OUT-01, DRV-01 |
| `centre_admin` | Centre administrator | ONB-04, ONB-05 |
| `regional_coordinator` | Regional coordinator for one viloyat, Karakalpakstan or Tashkent city (V1) | CTR-04 |
| `super_admin` | Super administrator (proposed): administers the platform roles and grants break-glass access | USR-03 |
| `platform_admin` | Platform administrator | CTR, USR, CFG |
| `platform_moderator` | Platform moderator: global moderation queue, national request oversight, the last after-hours step, sanctions and the platform evidence queue; the inventory's "trust moderator" | TRS-01, TRS-02, USR-04, GMA-08 |
| `support_agent` | Support agent | USR-06 |
| `compliance_officer` | Compliance officer (proposed); the inventory's "privacy officer" | PRA |
| `system` (not a role) | An automatic rule, count or timer | — |

### 1.4 Visibility vocabulary used in the "Visible to whom" columns

| Term | Who sees the object in that state |
|---|---|
| Public | Anyone, including guests, on public pages, the request board, share links and regional channels; always anonymised (PRV-05) and never indexed when ended |
| Self | The person the record is about |
| Requester | The request's author and any accepted delegate |
| Invitees | Holders of the family invitation link or code (status and anonymised card only) |
| Matched donors | Donors the matching engine selected and alerted (RSP-01, RSP-05) |
| Pledged donors | Donors with a pledge on that request |
| Centre | Staff of the responsible centre (moderating, case, site or crediting centre) whose role and site scope cover the object (ACC-07, ONB-04; 00-glossary-and-roles.md §4.6) |
| Other centres | Staff of other connected centres, only the minimised view a rule allows (for example deferral existence, class and end date, OD-05) |
| Hospital | Hospital department users (V1, HOS-02, HOS-04) for their own department's requests and cases |
| Region | Regional coordinator (V1, CTR-04) for centres in their viloyat |
| Host | The organisation lead (`org_lead`) of the host organisation, or the donor who created the event, for their own event (counts and roster under confidentiality terms, DRV-04) |
| Platform | Platform roles within their permissions (00-glossary-and-roles.md §4.6): `platform_admin`, `platform_moderator`, `support_agent`, `compliance_officer`, `super_admin` and, for aggregates only, `platform_analyst` |

### 1.5 Side-effect notation

| Notation | Meaning |
|---|---|
| Notify X [class, T] | Message to X through the NTF-01 cascade (Telegram first, SMS fallback, in-app inbox), using an NTF-03 template of sensitivity class public, personal or health; T = transactional, always delivered and outside the contact budget |
| Notify X [class, B] | Budgeted message: counts against the shared contact budget, quiet hours and digest rules (SHD-08); may be capped, delayed or routed to a staff list instead (OUT-02) |
| Ledger | Creates or changes a record of the verified donation ledger (SHD-05) |
| Counter | Updates a progress counter (request, case, event, team) |
| Doc | Issues or revokes a platform document with a verification code (PUB-10) |
| Task | Creates a work item for a named staff role, visible in its queue |
| Feed | Creates, edits or deletes a public card, share image or regional-channel post (PUB-04, REQ-04, NTF-06) |

Health-class messages carry only "you have a new message" with a link behind login or PIN; SMS never carries health terms (NTF-03). Every transition writes an audit entry (rule R-2), so audit is not repeated in the tables.

### 1.6 Rules that apply to every machine

1. **R-1 Single owner.** Each machine has one owner feature (section 2.1). Other features read states and request transitions through the owner's rules; they never define their own copy of the machine.
2. **R-2 Audit.** Every transition records actor, role and scope, channel (web, donor bot, mini app, staff bot, desk, system), previous and new state, reason code and timestamp (PRV-03). Corrections never delete history; they add a reversing transition.
3. **R-3 Reasons and wording.** Transitions that end, refuse or restrict something carry a CFG-07 reason code. User-facing text comes from the code; codes flagged internal-only are never shown outside staff screens.
4. **R-4 Concurrency.** A transition is checked against the state at the moment it is committed. If the state has moved (for example a donor taps "Confirm" on a pledge that was just released), the action is refused with a plain "this is no longer possible" message showing the current status (BOT-02 graceful degradation). When two actors act at once, the first committed action wins.
5. **R-5 Time.** All timers run in Asia/Tashkent (UTC+5, no daylight saving). Date timers fire at 00:00 (start of day) or 23:59 (end of day) local time as stated. "Working hours" and "working days" come from the centre's moderation hours and opening hours (ONB-05) and the holiday calendar (CFG-03).
6. **R-6 Terminal states.** A terminal state changes only through the re-open or correction transitions named in its row. Re-opening never resurrects a compassionate, takedown, fraud or deceased ending.
7. **R-7 Switches block, they do not move.** Kill switches and regional enablement (CFG-06: public request board, request fan-out, guest submissions, pledging) block the transitions they cover but never move objects between states; when a switch is turned back on, objects continue from where they were.
8. **R-8 Offline.** Transitions recorded on an offline mobile session (SCH-07) carry device time and a recorded-offline flag, are applied in time order on sync, follow the SCH-07 conflict rules, and trigger ledger credits and donor messages only after sync.
9. **R-9 Messages.** Messages named in a side effect obey the sensitivity classes of NTF-03, consent and preferences (NTF-02) and, when budgeted, the contact budget (SHD-08). The cascades of section 15 (suspension, deletion, death) override every message listed in a machine.
10. **R-10 Derived states.** Coverage, eligibility, tier and recognition states are recomputed whenever their inputs change, including reversals; staff cannot set them by hand.
11. **R-11 Medical authority.** Medical states (deferrals, screening outcomes, lab outcomes) are set only by authorised centre roles. Donor self-assessment can reach only the advisory state `donor_status.self_deferred`; the physician's decision on the day overrides any platform status (RUL-01).
12. **R-12 Minimum disclosure.** A state that implies medical information (deferral, lab result, "could not donate") is shown to requesters, hosts and other centres only in the neutral form defined in its row (PRV-02, REQ-05).


## 2. Lifecycle index and object links

### 2.1 Index

| # | Lifecycle | Machine(s) | Owner feature | Main readers | First used |
|---|---|---|---|---|---|
| 3 | Blood request | `request` | SHD-04 | REQ-01, REQ-03, REQ-04, MOD-01, MOD-06, MOD-07, RSP-01, RSP-02, RSP-05, PUB-04, NTF-06, TRS-02, ANA-01 | MVP |
| 4 | Pledge (per pledge visit) | `pledge` | RSP-03 with RSP-04 and MOD-03 | REQ-03, ONB-06, OUT-02, SAF-04 | MVP |
| 5 | Replacement case | `replacement_case` | SHD-06 | MOD-02, MOD-06, REQ-05, RSP-04, HOS-04, PUB-10 | MVP |
| 6.1 | Appointment | `appointment` | APT-02 with APT-03, SCH-03, SCH-04 | APT-04, BOT-02, DNR-01, RPT-05 | MVP |
| 6.2 | Walk-in intent | `walk_in_intent` | APT-07 | SCH-03, DNR-01, RPT-05, DPR-02 | MVP |
| 7.1 | Attendance (visit) | `attendance` | DNR-04 with DNR-01..DNR-03 | RPT-05, SCH-03, LCY-01, DRV-05, RSP-04 | MVP |
| 7.2 | Donation record verification | `donation` | SHD-05 | DPR-04, GAM-01..GAM-07, DNR-07, DNR-08, GMA-08, PUB-10 | MVP |
| 7.3 | Donation processing (lab and product chain) | `donation_processing` | SHD-05, updated by DEF-02, DEF-04, STK-04, STK-05, DEF-07 | LCY-04, ELG-05, DPR-02 | MVP (`collected`), V1 (other states) |
| 7.4 | Adverse reaction | `adverse_reaction` | DNR-05 | ELG-04, LCY-01 | V1 |
| 8.1 | Donor status (composite) | `donor_status` | DPR-02, reading RUL-02, DEF-01, ACC, SAF-04 | RSP-01, APT-02, NTF-05, DNR-09, LCY-02 | MVP |
| 8.3 | Deferral record | `deferral` | DEF-01 (self-deferral: ELG-01) | RUL-02, LCY-02, DNR-09, DNR-07 | MVP |
| 8.4 | Identity level | `identity_level` | ACC-03 with ACC-04 | REQ-01, RSP-03, DNR-01, GAM-06, USR-02 | MVP (levels 0-1), V1 (level 2) |
| 9.1 | Blood centre | `centre` | ONB-01 with CTR-02 | CTR-01, CTR-05, PUB-03, TRS-02 | MVP |
| 9.2 | Site and mobile unit | `site`, `mobile_unit` | ONB-03 | APT-01, SCH-01, SCH-05 | MVP |
| 10.1 | User account | `account` | ACC-01 with ACC-05, ACC-06, USR-04, USR-09 | all features | MVP |
| 10.2 | Phone binding and Telegram link (sub-lifecycles of the account) | `phone_verification`, `telegram_link` | ACC-05 (phone) and ACC-02 (Telegram), reading ACC-03 and ACC-04 | NTF-01, USR-06, OPS-02, SAF-03, BOT-01 | MVP |
| 10.3 | Staff role assignment | `role_assignment` | ACC-08 | ONB-04, USR-03, PRA-03, PRA-06 | MVP |
| 11.1 | Drive request | `drive_request` | DRV-01 | CTR-03 | V1 |
| 11.2 | Event, drive and campaign | `event` | SHD-07 | DRV-01, SCH-05, GRW-04, GRW-05, DRV-05, CNT-03, GAM-09 | V1 |
| 12.1 | Badge award | `badge_award` | GAM-03 with GMA-01 | DPR-08, GRW-08 | MVP |
| 12.2 | Tier | `tier` | GAM-02 with GMA-02 | GAM-05, DPR-08 | MVP |
| 12.3 | Regular donor status | `regular_donor_status` | GAM-07 | REQ-04, DNR-06, DPR-02 | MVP |
| 12.4 | Faxriy donor progress | `faxriy_progress` | GAM-06 with RPT-03, GMA-04 | DPR-06, DNR-09 | MVP (counting), V1 (nomination) |
| 12.5 | Milestone award delivery | `milestone_award` | GAM-04 | RPT-03 | V1 |
| 12.6 | Leaderboard period | `leaderboard_period` | GAM-05 with GMA-03, GMA-07 | GRW-03, PUB-09 | MVP |
| 13.1 | Moderation report | `report` | SAF-02 with TRS-01 | SAF-05, TRS-03 | MVP |
| 13.2 | Sanction | `sanction` | SAF-04 (ladder), applied by USR-04 and TRS-01 | all donor and requester features | MVP (mechanics), V1 (ladder) |
| 13.3 | Appeal against a decision | `appeal` | SAF-04 with MOD-01 and TRS-02 | CTR-04, USR-07 | MVP |
| 14.1 | Need level | `need_level` | STK-02 | PUB-03, APT-01, DPR-02, MOD-01 | MVP |
| 14.2 | Shortage declaration | `shortage` | OUT-03 with CNT-03, CNT-05 | GAM-09, GMA-06, SCH-01 | V1 |
| 14.3 | Broadcast (including shortage appeals) | `broadcast` | NTF-05 with OUT-01 | OUT-02..OUT-04, CNT-03, RSP-05 | MVP |

Sections 15 to 17 are not lifecycles: section 15 lists the cascades that one machine's transition causes in the others, section 16 holds the parameters and timer defaults of every machine, and section 17 lists the open items with their owners.

### 2.2 How the objects link

| From | To | Cardinality | Rule |
|---|---|---|---|
| Request | Pledge | 1 to many | A pledge belongs to exactly one request |
| Pledge | Pledge visit | 1 to many | Single-visit pledges have one visit; multi-visit pledges (platelets, plasma, granulocytes) have one visit per planned date (RSP-03); `pledge` states apply per visit |
| Pledge visit | Appointment or walk-in intent | 0..1 | A visit may be served by one appointment or one intent; an appointment or intent serves at most one pledge visit |
| Request | Replacement case | many to 0..1 | A replacement request links exactly one case once the case exists; a case may link several requests for the same patient admission |
| Appointment or walk-in intent | Attendance | 0..1 | An attendance can also exist without either (unplanned walk-in) |
| Attendance | Donation record | 0..1 | Created only for the outcomes `completed` and `under_collected` |
| Donation record | Request credit, case credit, event attribution | 0..1 each | One request, one case and one event code at most per donation (SHD-06, SHD-07) |
| Donation record | Badges, tier, regular status, Faxriy progress, leaderboards, team tallies | derived | Only `donation.verified` records that the counting rules admit (section 7.5) |
| Deferral record | Donor status | many to 1 | The most restrictive active deferral drives the eligibility dimension |
| Event | Appointments, intents, pledges, donations | 1 to many | Through the event code; one code per booking, intent or pledge |

### 2.3 Mapping from inventory and research wording to canonical names

| Term seen in the inventory or research | Canonical name | Note |
|---|---|---|
| "submitted", "on moderation" (SHD-04); `on_moderation` (DonorSearch); "Pending" (open-source centre tools) | `request.pending_moderation` | |
| "approved/active", `search_in_progress` (DonorSearch), "approved (live)" | `request.active` or `request.partially_covered` | Split by coverage, section 3.2 |
| "donors found" (SHD-04, DonorSearch `donors_found`) | `request.covered` | Pledges cover the target; credits do not yet |
| "fulfilled" (SHD-04), "search completed" (DonorSearch) | `request.fulfilled` | Credited donations reached the target |
| "partially fulfilled" (SHD-04) | outcome `partially_fulfilled` of `request.closed` or `request.expired` | An outcome, not a state |
| "transferred" (SHD-04, MOD-01) | transition "transfer" | The state is kept and the responsible centre changes |
| Brief's appointment "confirmed" | `appointment.booked` | Slot reserved and accepted by the system or centre |
| Brief's appointment "confirmed by one-tap" | `appointment.confirmed` | Same meaning as `pledge.confirmed` |
| "DNA", "not seen" (NHSBT) | `appointment.no_show` | |
| "intents become no-shows" (RPT-05) | `walk_in_intent.lapsed` | Intents never create reliability events |
| DonorSearch plan `done` and `abort` | `walk_in_intent.arrived` and `walk_in_intent.cancelled` | |
| NHSBT outcome codes 01 Donated, 02 Low Hb, 03 Samples only, 04 No donation (no numbers), 05 and 06 No donation (numbers issued, pack labelled) | `attendance.completed`, `attendance.deferred_at_screening` (reason low Hb), `attendance.samples_only`, `attendance.deferred_at_screening` or `attendance.left_without_donating`, `attendance.aborted` | Section 7.1 |
| SHD-05 status chain "collected, tested, released, discarded, withdrawn" | `donation_processing.collected`, `.lab_cleared` or `.lab_reactive`, `.released`, `.discarded`, `.withdrawn` | Section 7.3 |
| DonorSearch "Без справки", "На модерации", confirmed, rejected | `donation.pending_verification` (with or without evidence), `donation.verified`, `donation.rejected` | |
| "unclaimed" legacy records (DNR-07) | `donation.unclaimed` | |
| "temporary, indefinite, permanent" deferrals (DEF-01) | `donor_status.temporarily_deferred`, `.deferred_pending_review`, `.permanently_deferred` | |
| "just donated / in waiting period / eligible" (DRK, Lifeblood) | `donor_status.waiting_period`, `donor_status.eligible` | A waiting period is not a deferral |
| SHD-07 "running", "closed" | `event.in_progress`, `event.finished` | |
| DonorSearch achievement "received", "claimed" | `badge_award.earned`, `badge_award.claimed` | |
| GAM-02 example tier "regular at 5" | `tier.dedicated` (proposed display "Dedicated") | Renamed so that "regular" only ever means the legal regular-donor status of GAM-07 |
| Stock traffic light critical / need / no need / unknown (DonorSearch); Green to Red (NHSBT) | `need_level.critical`, `.needed`, `.sufficient`, `.unknown` | |
| "urgent appeal", "shortage appeal" (OUT-03) | `shortage` plus a `broadcast` with purpose `shortage_appeal` | Not the `appeal` machine |


## 6. Appointment and walk-in intent (`appointment`, `walk_in_intent`; APT, SCH)

Which of the two a donor sees at a site is decided by the centre's walk-in policy (ONB-05): walk-in only, intent plus walk-in, or slots. Walk-ins without any record are always accepted at the desk. Happy paths: appointment `booked → reminded → confirmed → checked_in → completed`; intent `declared → expected_today → arrived`.

### 6.1 Appointment states

| State (display / machine) | Meaning | Visible to whom | Allowed transitions | Who or what triggers | Side effects |
|---|---|---|---|---|---|
| Requested / `requested` | The donor asked for a visit that needs centre approval before a slot is held: "request an appointment" for needed groups (SCH-02, V1), a pool or type that requires staff approval, or a type awaiting a qualification check. | Self; Centre (registrar, centre admin) | → `booked`: centre accepts and assigns a slot. → `cancelled_by_centre`: declined, or not answered within `appointment.request_response_hours` (reason `request_declined` or `request_lapsed`). → `cancelled_by_donor`: donor withdraws. | `centre_registrar`, `centre_admin`, `donor`, `system` | Notify donor of the decision with alternatives when declined [personal, T] |
| Booked / `booked` | A slot is reserved for the donor (the brief's "confirmed" by system or centre); counts against capacity and the relevant pool (SCH-01). | Self; Centre (day view, planned arrivals); Host (count, and roster for organisation leads under DRV-04 terms, V1); Requester sees only the planned date of a linked pledge | → `reminded`: confirmation request sent. → `confirmed`: donor confirms early. → `checked_in`. → `cancelled_by_donor`. → `cancelled_by_centre`. → `rescheduled`. → `no_show`. | `donor`, `centre_registrar` (staff-created booking, SCH-03), `system` | Notify donor with booking details and calendar export [personal, T]; conflict check with open pledges and intents; "verify at desk" flag when booked on self-declared data (APT-02); linked pledge visit attached; reminder journey scheduled (section 6.4) |
| Reminded / `reminded` | Awaiting confirmation: the Confirm or Reschedule message was sent and not answered. | Self; Centre (arrival monitor shows "unconfirmed") | → `confirmed`: one tap. → `rescheduled`: Reschedule button. → `checked_in`: donor comes without answering. → `cancelled_by_donor`. → `cancelled_by_centre`. → `no_show`. | `system`, `donor`, `centre_registrar` | Second nudge at T-24h [personal, T]; an unconfirmed slot may be offered to a waitlisted donor at T-24h while this booking stays valid (APT-04) |
| Confirmed / `confirmed` | The donor confirmed with one tap, or booked less than `appointment.confirm_request_hours_before` before the slot (a fresh booking counts as confirmation). | Self; Centre | → `checked_in`. → `cancelled_by_donor`. → `cancelled_by_centre`. → `rescheduled`. → `no_show`. | `donor`, `system` | Final reminder 2 hours before with address, documents to bring and checklist [personal, T]; questionnaire pass invitation on the day (APT-05, V1) |
| Checked in / `checked_in` | The desk identified the donor and attached the visit to this appointment (DNR-01); an attendance exists (`attendance.checked_in`). | Self; Centre; Host (counter only) | → `completed`: the linked attendance reaches an outcome state. | `centre_registrar`, `system` | Attendance created; linked pledge visit → `pledge.arrived`; appointment holders are served before walk-ins (SCH-03) |
| Completed / `completed` | The visit happened and its attendance has an outcome, whatever the medical result. | Self (history); Centre | Terminal. | `system` | "Kept appointment" behaviour credit where GMA-01 defines it; the post-visit journey (LCY-01) is driven by the attendance outcome, not by this state |
| No-show / `no_show` | The slot passed without check-in; marked by staff after `appointment.no_show_after_minutes` or automatically at close-out (RPT-05). | Self (neutral "we missed you" with a rebooking link); Centre; Platform (reliability) | → `checked_in`: staff correction on the same day before close-out (the donor was present but not attached). Terminal after close-out; later corrections follow DNR-04 reversal rules. | `centre_registrar`, `system` | Reliability event (SAF-04, V1) unless exempt; Notify donor [personal, T]; linked pledge visit → `pledge.no_show` after its own grace |
| Cancelled by donor / `cancelled_by_donor` | The donor cancelled; marked late when inside the centre's cancellation notice (ONB-05). | Self; Centre | Terminal (a new booking is a new appointment). | `donor`, `support_agent` (on request) | Slot released at once (APT-03) and offered to the waitlist; late cancellation is a reliability event (SAF-04, V1); linked pledge visit → `pledge.withdrawn` unless the donor keeps the pledge with a new date |
| Cancelled by centre / `cancelled_by_centre` | The centre cancelled the slot or session with a coded reason (staff sickness, equipment, transport, blood-type prioritisation; SCH-04), or declined or lapsed a request, or the system cancelled it because the date became medically ineligible (reason `not_eligible_on_date`). Short notice when inside `appointment.short_notice_hours`. | Self; Centre; Platform (KPI) | Terminal (rebooking creates a new appointment). | `centre_registrar`, `centre_admin`, `system` | Notify donor with the reason and one-tap alternatives [personal, T]; this notice cannot be switched off (NTF-02); short-notice cancellation KPI (RPT-01); never a reliability event for the donor; a linked pledge visit returns to `pledge.pledged` without a date link and the donor is asked to choose a new date |
| Rescheduled / `rescheduled` | Replaced by a successor appointment; this record keeps the history and points to the successor. | Self; Centre | Terminal; the successor starts in `booked`, or `confirmed` when inside the confirmation window. | `donor`, `centre_registrar` | Old slot released; reminders re-planned; linked pledge visit and event code move to the successor; `initiated_by` (donor or centre) recorded so centre-initiated changes count in the cancellation KPI; rescheduling inside the notice period is not a late cancellation |

### 6.2 Walk-in intent states

| State (display / machine) | Meaning | Visible to whom | Allowed transitions | Who or what triggers | Side effects |
|---|---|---|---|---|---|
| Declared / `declared` | The donor said "I plan to come on DATE to SITE for TYPE" (APT-07), optionally with a pledge, case or event code. The intent appears in the site's planned-arrivals list for that date (SCH-03). | Self; Centre (planned arrivals); Requester (planned date of a linked pledge); Host (count) | → `expected_today`: at 00:00 of the planned date. → `arrived`: the desk attaches it early, inside `walk_in_intent.attach_window_days`. → `converted`: the donor turns it into a booking where the site publishes slots. → `cancelled`: the donor cancels or the site is closed that day. | `donor`, `centre_registrar` (staff-created intent), `system` | Notify donor with QR, site hours and documents to bring [personal, T]; one-tap confirmation sets the flag `donor_confirmed`, which orders the planned-arrivals list; "verify at desk" flag on self-declared data |
| Expected today / `expected_today` | The planned date is today. | Self (home countdown with map, DPR-02); Centre (today's planned arrivals and arrival monitor) | → `arrived`: check-in attaches it. → `lapsed`: at the site's close-out of the planned date, or 23:59 if the site has no close-out that day. → `cancelled`. | `system`, `centre_registrar`, `donor` | Morning reminder with address and documents [personal, T]; questionnaire pass invitation (APT-05, V1) |
| Arrived / `arrived` | The desk attached the intent at check-in; an attendance exists. | Self; Centre; Host (count) | Terminal. | `centre_registrar` | Attendance created; linked pledge visit → `pledge.arrived`; event attribution from the intent's code |
| Lapsed / `lapsed` | The planned date ended without arrival (RPT-05 counts these as no-shows in reports). A soft plan: never a sanction. | Self; Centre (show-rate KPI) | → `arrived`: the desk attaches it inside `walk_in_intent.attach_window_days` after the date (the donor came a day late). Otherwise terminal. | `system`, `centre_registrar` | Notify donor "plan another day?" [personal, B]; a linked pledge visit follows its own arrival grace (section 4.3) |
| Cancelled / `cancelled` | The donor dropped the plan, or the site is closed that day (SCH-04), or the date became medically ineligible (reason `not_eligible_on_date`). | Self; Centre | Terminal. | `donor`, `centre_registrar`, `centre_admin`, `system` | Removed from planned arrivals; centre-side reasons Notify donor with alternatives [personal, T] |
| Converted / `converted` | Replaced by an appointment with the same purpose and codes. | Self; Centre | Terminal; the appointment starts in `booked`. | `donor`, `system` | Codes and pledge link move to the appointment |

### 6.3 Invariants

1. A donor holds at most one open intent per date and one open appointment per time slot; all future appointments, intents and pledge visits are validated together against RUL-02 (warning on self-declared data, block on centre-recorded donations and deferrals).
2. Booking is never blocked on self-declared data; the slot is flagged "verify at desk" (APT-02). Apheresis types require a valid qualification once DEF-06 exists (V1) and show "checked at the desk" before.
3. An appointment or intent carries at most one event code and serves at most one pledge visit.
4. Appointment holders are served before walk-ins, within the same-day walk-in cap per site (SCH-03).
5. Template or capacity changes never drop bookings silently: affected appointments become `cancelled_by_centre` or `rescheduled` through SCH-04 with notices (SCH-01).
6. After a site's close-out no appointment for that day remains `booked`, `reminded` or `confirmed` and no intent remains `expected_today` (RPT-05).
7. A new centre-recorded deferral or donation cancels future appointments and intents whose dates fall inside it, with reason `not_eligible_on_date`, a confidential neutral notice and an offer of a date after the end; this is centre-side and never a reliability event.
8. Lapsed intents never create reliability events; appointment no-shows and late cancellations do, unless exempt (SAF-04, V1).
9. Centre cancellations are visible to the donor with a reason; cancelling by blood type without an explanation is not allowed (NHS lesson, SCH-04).

### 6.4 Timers

| Timer | Default | Effect |
|---|---|---|
| Booking confirmation | immediately on `booked` | Message with calendar export |
| Early reminder (`appointment.early_reminder_days_before`) | 3 days before the slot (APT-04) | Preparation tips |
| Confirmation request (`appointment.confirm_request_hours_before`) | 48 hours before the slot (APT-04) | `booked → reminded` |
| Second nudge and waitlist offer (`appointment.second_nudge_hours_before`) | 24 hours before, if unanswered | Nudge; slot may be offered to a waitlisted donor |
| Final reminder (`appointment.final_reminder_hours_before`) | 2 hours before the slot (APT-04) | Address, documents, checklist |
| Centre response to a requested appointment (`appointment.request_response_hours`) | 24 hours | → `cancelled_by_centre` (reason `request_lapsed`) |
| No-show marking (`appointment.no_show_after_minutes`) | staff may mark 60 minutes after slot start; system marks at close-out | → `no_show` |
| Donor cancellation notice (`appointment.cancellation_notice_hours`) | per centre (ONB-05); default 24 hours | Later cancellations are late |
| Short-notice centre cancellation (`appointment.short_notice_hours`) | inside 48 hours of the slot (NHSBT definition) | KPI flag |
| Intent reminders (`walk_in_intent.eve_reminder_time`, `walk_in_intent.morning_reminder_time`) | 18:00 on the day before and 08:00 on the planned date | Messages |
| Intent day start | 00:00 of the planned date | `declared → expected_today` |
| Intent lapse | site close-out of the planned date, or 23:59 | → `lapsed` |
| Intent attach window (`walk_in_intent.attach_window_days`) | 1 day before or after the planned date | Desk may attach the intent |
| Questionnaire pass validity | until midnight of the day it was produced (APT-05) | Pass expires |
| Intent planning horizon (`walk_in_intent.planning_horizon_days`) | up to 30 days ahead | Later dates refused |


## 7. Attendance and donation

A visit that reaches check-in is an **attendance**, and every attendance ends in exactly one outcome. Two outcomes, `completed` and `under_collected`, create one **donation record** in the verified donation ledger (SHD-05); every other outcome leaves no ledger record (section 2.2). A donation record has two independent status dimensions: its **verification** (`donation`, section 7.2), which decides whether it counts anywhere, and its **processing** (`donation_processing`, section 7.3), which follows the collected blood through the laboratory and stock. Donor complications are recorded against the attendance (`adverse_reaction`, section 7.4). Section 7.5 states which records count for each recognition mechanic.

In sections 7 to 9, "01 §n" cites 01-domain-rules.md. Codes such as TD-01b, TS-01, PD-06, PL-01, R-INT-04, R-QUA-04, CNF-12 and the laboratory result codes (written "result R-04") are defined there; "rule R-n" means the rules of section 1.6 of this document.


### 7.1 Attendance (`attendance`, DNR-04 with DNR-01..DNR-03)

An attendance starts when the desk identifies the person at a site or mobile session (DNR-01) and ends with an outcome recorded by staff (DNR-04); the daily close-out of the site (RPT-05) locks it. It may serve one appointment or walk-in intent, one pledge visit, one replacement case and one event code, or none of them (an unplanned walk-in). Happy path: `checked_in → in_screening → accepted → in_collection → completed`. The six outcome states (`completed`, `under_collected`, `aborted`, `samples_only`, `deferred_at_screening`, `left_without_donating`) carry the NHSBT outcome codes mapped in section 2.3. Taking part in a typing event (DRV-07) is not an attendance; a walk-in turned away at the desk because the same-day walk-in cap is reached (SCH-03) is not checked in and has no attendance.

#### 7.1.1 States

| State (display / machine) | Meaning | Visible to whom | Allowed transitions | Who or what triggers | Side effects |
|---|---|---|---|---|---|
| Checked in / `checked_in` | The registrar identified the person (QR card, PINFL, document number, phone, intent or request code, or name in either script), verified the identity document, recorded that the Unified Donor Centre check was made (01 R-SCR-01), recorded the Regulation 2556 category and, for replacement donors, the relation to the patient, and attached the visit to an appointment, intent, pledge visit, case or event code, including cases and pledges held at another connected centre. The same moment as `appointment.checked_in`. | Self; Centre (planned arrivals and arrival monitor, SCH-03); Host (V1, counter only); Requester only through `pledge.arrived` ("donor at the centre"); the centre holding an attached case or pledge sees the arrival without medical detail | → `in_screening`: questionnaire review starts. → `left_without_donating`: the person leaves before screening, or the check-in was recorded in error (internal reason `checked_in_in_error`, excluded from show-rate and deferral KPIs). | `centre_registrar`; `centre_nurse` or `centre_physician` when the questionnaire review starts; `system` (QR scan; offline sync under rule R-8) | Attendance created with site, session and time; linked appointment → `appointment.checked_in`, intent → `walk_in_intent.arrived`, pledge visit → `pledge.arrived`; Counter: case linked donors (section 5.1) and event arrivals; arrival for a case or pledge of another centre notifies that centre (RSP-04, OD-01); an unregistered walk-in gets a person record with consent (DNR-01) and the identity level is updated (section 8.4); the desk sees donor status, hard and soft next-eligible dates and "verify at desk" flags (sections 8.1, 8.2) and deferrals of other centres in the minimised form (OD-05) |
| In screening / `in_screening` | Questionnaire (home draft confirmed or completed on site, exact version stored), private interview, vitals and haemoglobin with the same-visit venous retest when borderline, express ABO and Rh at a first visit (DNR-02, DNR-03). At the first visit the written health-data consent and the infection-testing consent are captured here (PRV-01, OD-09; questions Q-20 and D-01). | Self; Centre (arrival monitor shows "in screening"); Host (V1, counter only) | → `accepted`: the physician accepts the donor. → `deferred_at_screening`: the physician records a deferral, a medical referral or "not today". → `samples_only`: the physician decides that only samples are taken. → `left_without_donating`: the person leaves before a decision, or declines the testing consent or the declaration (reason `declined_consent`). | `centre_physician` (decisions); `centre_nurse` (vitals, haemoglobin, express typing and the review it prepares, without decisions); `centre_registrar` (the person leaves); `donor` (leaves or declines) | Flagged answers show the suggested codes to the physician and never defer automatically (01 R-QST-05); threshold checks separate hard stops from warnings (RUL-04); an express-typed group is written to the profile (DPR-01); physician overrides are recorded with justification (01 R-OVR-02) |
| Accepted for donation / `accepted` | The physician accepted the donor and set the donation type and volume (01 R-SCR-03, R-VOL-01); the donor waits for or sits in the chair. | Self; Centre | → `in_collection`: venepuncture succeeded. → `aborted`: no collection achieved (failed venepuncture, the donor withdrew or felt unwell before the needle, equipment failure). → `samples_only`: the plan changed to samples only. → `left_without_donating`: the donor left before the chair. | `centre_nurse` or `centre_physician` (collection staff, 00-glossary-and-roles.md §4.3), `donor`, `system` (offline sync) | Unit and sample numbers may be issued (DNR-04); on an offline mobile session an unknown cross-centre deferral status needs the physician's acknowledgement before → `in_collection` (SCH-07) |
| In collection / `in_collection` | Venepuncture done; the collection or apheresis procedure is running; start time recorded. | Self; Centre | → `completed`: full collection. → `under_collected`: stopped below the minimum volume for the type, or interrupted after venepuncture (01 R-INT-04). | `centre_nurse` or `centre_physician`, `system` (offline sync) | The observation clock starts at the end of collection (section 7.1.3); reactions are recorded against this attendance (section 7.4) |
| Donated / `completed` | A full donation was collected (NHSBT 01): type, volume validated against the rule profile, start and end time, category, free or paid basis, case and event code recorded. | Self (history and confirmation, DPR-04); Centre; Other centres (visit and outcome in DNR-09); Host (V1, counts only); Requester only through `pledge.credited` (section 4); Public only through counters and the public profile (DPR-08) | → another outcome state: correction (section 7.1.2, invariant 4). Otherwise terminal. | `centre_nurse` or `centre_physician` (one-click confirmation under the segregation-of-duties checks of ONB-04 and 00-glossary-and-roles.md §4.7), `system` (offline sync) | Ledger: donation record created as `donation.verified` (source centre-recorded) and `donation_processing.collected`; next-eligible dates and donor status recomputed (sections 8.1, 8.2); linked pledge visit ready for crediting (`pledge: arrived → credited` when the centre confirms); case credit (SHD-06) and event attribution (SHD-07); appointment → `appointment.completed`; post-visit thank-you with aftercare advice (LCY-01) [personal, T]; at a first donation the group-reveal hook (DPR-05); Doc: donation confirmation and, from V1, the employer certificate (DNR-06); recognition recalculated (section 7.5) |
| Under-collected / `under_collected` | Collection started but stopped below the minimum volume for the type, or an apheresis procedure was interrupted after venepuncture. | As `completed`; Self sees "donation not completed" in neutral words | → another outcome state: correction. Otherwise terminal. | As `completed` | Ledger: donation record created with the flag `under_collected`; it starts intervals and counts toward caps (01 R-INT-04, `interval.undercollected_counts_as_donation`, CNF-12) but counts for no recognition except the attempted-donation badge (section 7.5); the centre decides whether a linked pledge visit is credited (`pledge.credited`) or released (reason `could_not_donate`); appointment → `appointment.completed`; aftercare message [personal, T]; Doc: as `completed` (V1) |
| No collection / `aborted` | Accepted for collection, but no blood was collected: failed venepuncture, the donor withdrew or felt unwell before the needle, or equipment failed (NHSBT 05 and 06). | Self ("visit recorded, no donation today"); Centre; Other centres (visit and outcome); Host (V1, counted as "did not donate") | → another outcome state: correction. Otherwise terminal. | `centre_nurse` or `centre_physician` | No ledger record and no interval; linked pledge visit → `pledge.released` (reason `could_not_donate`) with the neutral notice to the requester; appointment → `appointment.completed`; attempted-donation badge (section 7.5); Doc: deferred-attendance document (DNR-06, V1); a reaction before the needle is recorded under section 7.4 |
| Samples only / `samples_only` | Samples were taken without a donation, by plan or by decision: plasma quarantine retest (DEF-04, ELG-05), programme entry or clearance tests (DEF-06), confirmatory or retest samples (DEF-03) (NHSBT 03). | Self ("samples taken, no donation"); Centre; Other centres (visit and outcome) | → another outcome state: correction. Otherwise terminal. | `centre_physician` (the decision), `centre_nurse` (records the samples) | No ledger record and no interval (01 R-INT-05); a qualifying quarantine retest sample counts as the retest of the held plasma (section 7.3) and earns the plasma-retest returner badge (01 R-QUA-04); linked pledge visit → `pledge.released` (reason `could_not_donate`); appointment → `appointment.completed` |
| Deferred at screening / `deferred_at_screening` | The physician decided not to collect today: low haemoglobin (TS-01), vital signs out of range (TS-02), another temporary, pending-review or permanent deferral, a medical referral, or an active deferral found at check-in (NHSBT 02 and 04). | Self (the deferral as section 8.3 allows for its confidentiality class); Centre (the reason for the issuing physician; other roles per PRV-02); Other centres (visit, neutral "no donation" and the deferral in the minimised form of OD-05); Host (V1, counted as "did not donate"); Requester only "one donor could not donate today" | → another outcome state: correction. Otherwise terminal. | `centre_physician` | Deferral record created (section 8.3) unless an existing active deferral was the reason; donor status recomputed (section 8.1); future appointments, intents and pledge visits inside the deferral cancelled or released (section 6.3, invariant 7); linked pledge visit → `pledge.released` (reason `could_not_donate`); appointment → `appointment.completed`; the LCY-01 thank-you is replaced by the neutral message of the deferral's class [health, T], or by a staff-contact Task for class C; Doc: deferred-attendance document (DNR-06, V1; Regulation 2556 Art. 42); attempted-donation badge (section 7.5) |
| Left without donating / `left_without_donating` | The person left before a screening decision or before the chair, declined the testing consent or the declaration, or the check-in was recorded in error. No medical decision is implied. | Self ("visit recorded, no donation"); Centre; Host (V1, counted as "did not donate"); Requester only "one donor could not donate today" | → another outcome state: correction. Otherwise terminal. | `centre_registrar` (00-glossary-and-roles.md §4.6, note M19), `centre_nurse`, `centre_physician`, `system` (attendance still open at the cutoff, section 7.1.3) | No ledger record, no interval, no deferral; linked pledge visit → `pledge.released` (reason `could_not_donate`); appointment → `appointment.completed`; never a reliability event (the donor came); no attempted-donation badge |

#### 7.1.2 Invariants

1. A person has at most one open attendance (`checked_in`, `in_screening`, `accepted`, `in_collection`) across all sites; a second attendance on the same day is possible only after the first has an outcome.
2. Every attendance ends in exactly one outcome state. The site's close-out (RPT-05) cannot be signed while an attendance of that site and day is in `accepted` or `in_collection`; attendances still in `checked_in` or `in_screening` at the cutoff become `left_without_donating` with the internal reason `no_outcome_recorded` (section 7.1.3).
3. Only `completed` and `under_collected` create a donation record, exactly one each. The record takes its donation type, date, site or session, Regulation 2556 category, free or paid basis, case, event code and crediting centre from the attendance (SHD-05, 01 R-CAT-01).
4. Outcome corrections: before the close-out is signed the recording roles may change an outcome under audit; after it, a correction needs a coded reason and a second approval (DNR-04, SHD-05). A correction that removes the donation record reverses it (`donation: verified → reversed`); a correction that adds one creates it. Every side effect of the table is re-run: pledge and case credits, event attribution, documents, next-eligible dates and recognition.
5. Medical states are set only by authorised centre roles (rule R-11): `accepted`, `deferred_at_screening` and a decision for `samples_only` need the physician's recorded decision; the rules engine stays advisory (RUL-01).
6. Minimum disclosure (rule R-12): requesters, invitees, hosts and other centres see only the neutral forms given in the table. Host reports (DRV-05, V1) show deferrals only as an aggregate count and merge any count below the minimum cell size (GMA-03) into "did not donate".
7. An attendance serves at most one appointment or intent, one pledge visit, one case and one event code (section 2.2). Before close-out the desk may move an attachment, or the attendance itself to the correct person record, under audit; this changes links, not states. Arrival at another connected centre is valid for pledges and cases (RSP-04, OD-01).
8. Appointment holders are served before walk-ins within the site's same-day walk-in cap (SCH-03).
9. Attendances recorded on an offline mobile session follow rule R-8 and the SCH-07 conflict rules; donation records, credits and donor messages are created only after sync, and the session's close-out needs the SCH-07 sync-completeness check.
10. Reliability events come only from appointments and pledges (sections 4 and 6); no attendance outcome is ever a reliability event, and a donor who came but could not donate is never sanctioned (SAF-04).
11. Bedonor never proposes a volume to the donor. The recorded volume is validated against the maxima of 01 §2.2 (R-VOL-01): a legal maximum can never be exceeded, and every other check has the strength 01 §1.5 gives it.

#### 7.1.3 Timers

| Timer | Default | Effect |
|---|---|---|
| Unresolved attendance cutoff (`attendance.unresolved_cutoff_time`) | 23:59 of the visit day | `checked_in` and `in_screening` → `left_without_donating` (reason `no_outcome_recorded`); Task to the physician in charge |
| Open collection at the cutoff | 23:59 of the visit day | `accepted` and `in_collection` stay open and block close-out; Task to the physician in charge and the centre admin |
| Close-out reminder (`attendance.closeout_reminder_hours`) | 2 hours after the site's last session hour | Task to the physician in charge; repeated at 09:00 the next day to the centre admin; missing close-outs feed CTR-03 (V1) |
| Correction without second approval | until the site's close-out is signed | Later corrections need a reason and a second approval |
| Post-donation observation (`adverse.observation_minutes`) | 15 minutes after the end of collection | Reaction prompt on the staff screen; reactions recorded under section 7.4 |
| Day-3 reaction check (`aftercare.reaction_check_day`) | day 3 after a `completed` or `under_collected` attendance | LCY-01 message asking about reactions; a reported reaction opens `adverse_reaction.reported` |
| Reaction and illness report windows (`aftercare.self_report_window_days`, `aftercare.illness_report_window_days`) | 14 days after the attendance | Reaction self-reports attach to the attendance (ELG-04) and illness reports open a post-donation information case (DEF-07); later reports go to the centre by phone |


### 7.2 Donation record verification (`donation`, SHD-05)

Every ledger record has one verification state. A centre-recorded donation (DNR-04) is born `verified`. A self-reported donation (GAM-01) starts in `pending_verification` and is decided by the named centre (DNR-08) or by the platform queue (GMA-08). A legacy import (DNR-07) starts in `unclaimed` and becomes `verified` when the person claims it. The verification source (centre-recorded, certificate-verified, legacy import) stays on the record. Only `verified` records count anywhere, and section 7.5 decides where. Happy paths: centre-recorded `verified`; self-reported `pending_verification → verified`; imported `unclaimed → verified`.

#### 7.2.1 States

| State (display / machine) | Meaning | Visible to whom | Allowed transitions | Who or what triggers | Side effects |
|---|---|---|---|---|---|
| Pending verification / `pending_verification` | A donation the donor added (made before joining or at a centre not on Bedonor) with type, date, centre and basis, singly or in bulk from a Donor guvohnomasi. The flag `awaiting_evidence` marks a record without a certificate or photo (the research's "Без справки"); with evidence it waits in a review queue ("На модерации"). It counts nowhere; its date is a soft input to next-eligible dates (section 8.2). | Self ("pending" chip, DPR-04); Centre (the named centre's DNR-08 queue: claim and evidence only); Platform (GMA-08 reviewers, anti-gaming review) | → `verified`: accepted by the named connected centre (DNR-08) or, when no connected centre can verify it, by the platform queue (GMA-08), singly or in bulk. → `rejected`: refused with a coded reason. → `withdrawn`: the donor removes the claim. A routing change (the issuing centre joins and the item moves from GMA-08 to DNR-08) keeps the state. | `centre_registrar`, `centre_admin` (DNR-08), `platform_moderator` as evidence reviewer of the GMA-08 queue (00-glossary-and-roles.md §4.4), `donor`, `system` | Uploading evidence starts the verification SLA (section 7.2.3); on submission, duplicate checks run against the ledger, legacy imports and other accounts (same certificate on two accounts; DNR-08, GMA-08); records without evidence get reminders [personal, B]; Notify donor of the decision [personal, T] |
| Verified / `verified` | A ledger record with a verification source: centre-recorded (DNR-04), certificate-verified (DNR-08, GMA-08) or legacy import claimed by the person (DNR-07). It counts as section 7.5 allows and is a hard input to next-eligible dates (section 8.2). | Self (history, documents, counters); Centre (the recording centre in full; other centres in DNR-09); Requester only as a credited donation (DPR-08); Host (V1, counts); Public only through counts on the public profile, leaderboards and team pages (DPR-08) | → `reversed`: entered in error (wrong person, duplicate, a donation that did not happen), removed by an attendance correction (section 7.1.2, invariant 4), or the evidence was found false in anti-gaming review (GMA-03, GMA-08). A wrong type, date, basis, case or event code is an audited edit before the site's close-out and a reversal plus re-entry after it. | `centre_registrar`, `centre_nurse` and `centre_physician` (own entries before the close-out), `centre_physician` or `centre_admin` as second approver after the close-out (00-glossary-and-roles.md §4.4), `platform_moderator` (false evidence), `system` (attendance correction; merge of duplicate accounts, USR-02) | On entry: recognition recalculated (section 7.5); next-eligible dates and donor status recomputed (sections 8.1, 8.2); a certificate-verified or claimed record sends Notify donor [personal, T]; Doc: donation confirmation available (DPR-04) |
| Rejected / `rejected` | The reviewer refused the claim with a coded reason (CFG-07 evidence rejection: unreadable, name does not match, the certificate does not show this donation, the centre holds no such record, duplicate of a ledger record, suspected forgery). It counts nowhere. | Self (reason text unless internal-only, with the resubmit route); Centre (reviewing centre); Platform | → `pending_verification`: the donor adds evidence or corrects the claim within `donation.resubmit_window_days`, at most `donation.max_resubmissions` times; beyond the cap only `support_agent` can reopen it. → `withdrawn`: the donor removes it. | `donor`, `support_agent` | Notify donor with the reason [personal, T]; suspected forgery raises an anti-gaming flag (GMA-03) and, from V1, a TRS-03 case; except for the reason `duplicate_of_ledger_record`, the claimed date stays a soft input to next-eligible dates (section 8.2) |
| Withdrawn / `withdrawn` | The donor took back their own claim. | Self (claim history); Platform (audit) | Terminal; a new claim is a new record. | `donor`, `support_agent` (on the donor's request) | Removed from every queue; no longer an input to dates |
| Unclaimed / `unclaimed` | A donation loaded from a centre's legacy registry (DNR-07, second pass) for a person keyed by PINFL or document number, held under the importing centre's legal basis: no account link, no messages, no recognition. | Centre (the importing centre only, through the person record in DNR-09); Self only as a claim prompt (section 8.4 says who may claim); Platform (import reconciliation, OPS-04) | → `verified` (source legacy import): the person claims it with consent on a PINFL or document match, in the app (identity level 1 with the document number matching the import) or at the desk during check-in (DNR-01). → `archived`: not claimed within `donation.unclaimed_retention_years` of the import. → `reversed`: the centre rolls the import back (DNR-07, OPS-04). | `donor`, `centre_registrar`, `centre_admin`, `system` | A hard input to the person's next-eligible dates at the importing centre's desk (section 8.2); on claim: duplicate check against pending self-reports and existing records (DNR-08), recognition recalculated (section 7.5), Notify donor [personal, T] |
| Reversed / `reversed` | A verified record, or an unclaimed import rolled back by its centre, withdrawn because it should not exist in that form (SHD-05 reversal), with a coded reason. | Self (neutral reason unless internal-only); Centre; Platform | Terminal; the correct record is entered as a new record. | Reached through the triggers of `verified` and `unclaimed` | Recognition recalculated downward (section 7.5) and awards whose basis no longer holds revoked (section 12.1); Doc: documents based on the record revoked (PUB-10); request and case credits reversed (`pledge: credited → released`, reason `credit_reversed`; request and case recomputed under sections 3 and 5); event and team counts decremented; next-eligible dates recomputed; the centre closes the processing chain or moves it to the corrected record (section 7.3); Notify donor [personal, T] |
| Archived / `archived` | Retention end state: an unclaimed import past its retention, or the record of a deleted account once the deletion cascade (section 15) has run; anonymised aggregates and audit remain (PRV-04). | Centre and Platform (anonymised record and audit); aggregates in reports | None (terminal). A legal hold delays entry (PRV-04). | `system` | Anonymisation; the centre's own statutory registers, such as the donor account card kept for 50 years (RPT-05), are not affected |

**Flags on a donation record.** `paid`: basis paid (01 R-CAT-01); shown with the paid chip. `replacement`: linked to a replacement case. `under_collected`: created from `attendance.under_collected`. `autologous`: donation type autologous. `awaiting_evidence`: self-report without evidence. `bulk_claim`: verified as part of a bulk claim; enters leaderboards only after anti-gaming review (section 7.5). `excluded_from_counts`: set by the exclusion rule of section 7.5. `recorded_offline`: recorded on an offline session (rule R-8).

#### 7.2.2 Invariants

1. Only `verified` records count anywhere (SHD-05); records in every other state count nowhere.
2. One donation, one record. A self-report that duplicates a verified record or a legacy import is rejected (`duplicate_of_ledger_record`) and is never verified a second time; the same certificate on two accounts goes to anti-gaming review (GMA-08); a merge of duplicate accounts (USR-02) moves records to the surviving account and reverses duplicates.
3. Centre staff create a centre-recorded record only through an attendance outcome (section 7.1); outside donations are verified self-reports and historical registries are imports, never direct entries.
4. A connected centre verifies claims that name its own sites; the platform queue verifies claims for centres that are not connected, closed or unknown, and pre-platform history; when the named centre goes live, its open items move to its queue (GMA-08).
5. Every record carries exactly one basis and one donation type (01 R-CAT-01); replacement is a link, not a basis. The verification source never changes once set.
6. Reversal needs a coded reason and, after the recording site's close-out, a second approval (SHD-05); it never deletes the record (rule R-2) and always revokes the documents built on it (PUB-10).
7. Self-reports never hard-block booking or pledging (01 R-OVR-03); a verified record of any source is a hard input (section 8.2).
8. Claiming imported records needs consent and a PINFL or document match; a level-0 account never sees imported data (section 8.4).
9. Verification messages use the personal sensitivity class, never the health class; reason texts come from CFG-07 (rule R-3).

#### 7.2.3 Timers

| Timer | Default | Effect |
|---|---|---|
| Verification SLA (`donation.verification_sla_working_days`) | 5 working days from the evidence upload | Breach: Task to the centre; counted in the verification backlog (DNR-08, RPT-01) |
| Escalation to the platform queue (`donation.verification_escalation_working_days`) | 15 working days without a centre decision | Item offered to the GMA-08 queue; the centre is told |
| Evidence reminders (`donation.evidence_reminder_days`) | 7 and 30 days after a record is saved without evidence | Reminder to upload [personal, B]; the record never expires |
| Resubmission (`donation.resubmit_window_days`, `donation.max_resubmissions`) | within 30 days of the rejection; at most 2 resubmissions | Later only through support |
| Reversal without second approval | until the recording site's close-out is signed | Afterwards reason plus second approval |
| Unclaimed retention (`donation.unclaimed_retention_years`) | 5 years after the import (proposed, PRV-04) | → `archived` |


## 8. Donor status, deferral and identity

Three machines describe what a donor may do now and how far the platform trusts who they are: the composite `donor_status` (section 8.1), which is derived and never set by hand; the `deferral` record (section 8.3); and the `identity_level` (section 8.4). Section 8.2 states how the next-eligible dates (RUL-02) feed the status.


### 8.2 Next-eligible-date derivation (RUL-02) as it affects status

RUL-02 owns the calculation (01 §3, rule R-INT-01). This section fixes which inputs it reads, which inputs may block, and how the result drives `donor_status`. Two dates are computed for every donation type: the **hard date** from hard inputs only, and the **soft date** from hard and soft inputs together, so the soft date is never earlier than the hard date. This is a derivation, not a lifecycle, so it has no states table.

| Input | Kind | Effect on the date for donation type T |
|---|---|---|
| Verified donation of any source (centre-recorded, certificate-verified, claimed import), including `under_collected` records (01 R-INT-04) | Hard | Collection date plus the interval from its type to T (01 §3.3), sex-specific; a multicomponent procedure uses the longest component interval (R-INT-03); an autologous donation starts the whole-blood interval (R-INT-06) |
| Annual caps, plasma volume and the plasma break (01 §3.4, R-INT-09, R-INT-10) | Hard | The first date on which the rolling 365-day window allows another donation of T |
| Unclaimed import (section 7.2) | Hard, at the importing centre's desk only | As a verified donation |
| Active centre-recorded deferral that applies to T (section 8.3) | Hard | Its end date; for an undated deferral, "not before a decision" |
| Missing or expired clearance or programme qualification (01 §4.3, R-CLR-01; DEF-06, V1) | Hard, for that programme type only | The type is hidden in booking until the clearance is provided |
| Self-reported donation in `pending_verification`, or in `rejected` for any reason other than a duplicate | Soft | As a verified donation of the claimed type and date (01 R-INT-07) |
| Self-declared deferral (TS-16) | Soft | Its end date |
| Home questionnaire answers (APT-05, V1) | Soft, for that day only | Flags for the screener; no date |
| Planned appointments, intents and pledge visits | Provisional | Each counts as a donation of its type on its date when later plans are validated (sections 4.2 and 6.3); never changes the status |
| `samples_only`, `deferred_at_screening`, `aborted` and `left_without_donating` attendances | None | Start no interval (01 R-INT-05) |

| Reader | Date used | Behaviour |
|---|---|---|
| Donor home and interval calendar (DPR-02, APT-07) | Soft date, labelled when it differs from the hard date | Countdown per type |
| Matching, alerts, segments and recall (RSP-01, RSP-05, NTF-05, OUT-04) | Soft date | Matched when the soft date for the requested type is on or before the needed-by date |
| Booking, intents and pledges (APT-02, APT-07, RSP-03) | Hard date blocks; soft date warns | A plan before the hard date is refused; a plan between the hard and soft dates is allowed and flagged "verify at desk" |
| Desk and staff record (DNR-01, DNR-09) | Hard date as the rule result; soft inputs shown as information | The physician decides (01 R-SCR-03) |
| Interval-end notice (LCY-02) | Soft date | Sent when the soft date of a willing type arrives |

**How the dates set the status.**

1. Deferral states come from deferral records (section 8.3), not from dates: a dated centre deferral gives `temporarily_deferred` until its end date, an undated one `deferred_pending_review` and a self-declared one `self_deferred`; `age_limit_reached` comes from the age rule; the precedence of section 8.1 decides between them.
2. When no deferral blocks every willing type and the soft date of every willing type is after today, the status is `waiting_period`; the flag `soft_dates` is set when the hard date of at least one willing type is today or earlier.
3. Otherwise the status is `eligible`, or `prospective` when no verified donation exists.
4. Willing types are the types the donor is willing to give (RSP-06) and that a reachable centre offers; programme types count only with a valid qualification from V1 (DEF-06) and are shown "checked at the desk" before it.
5. Dates are calendar dates in Asia/Tashkent and a donor becomes eligible at 00:00 of the date (01 §1.4, rule R-5); "per year" means the rolling 365 days ending on the planned donation date (R-DATE-06, CNF-14).
6. While the donor's sex is not verified (identity level below 2 and not checked at a desk), the stricter female intervals and caps apply to donor-facing dates (01 R-INT-08).
7. A reversed record or a cancelled deferral recomputes the dates at once; when a date moves earlier, only the interval-end notice is sent, and only if the new date has already arrived.
8. A rule-profile change (CFG-01, V1) recomputes every affected donor, and donors whose date changes are told [personal, B].


### 8.4 Identity level (`identity_level`, ACC-03 with ACC-04)

The identity level says how far the platform trusts that an account belongs to the person it names (ACC-03): level 0 phone only, level 1 self-declared PINFL plus document, level 2 state-verified through OneID or MyID (ACC-04, V1). The PINFL is the person key; foreigners without a PINFL are keyed on their document number (03-uzbekistan-context §4). The level travels in the donor card QR payload (DPR-03) and gates actions; it says nothing about medical eligibility. Happy path: `level_0 → level_1 → level_2`. ACC-03 owns the full gating matrix; the summary below lists only what the readers of this machine check.

| Action | Minimum level | Source |
|---|---|---|
| Register as a donor, run the self-check, declare a walk-in intent, book an appointment (identity checked at the desk), post an anonymised or guest request | 0 | ACC-01, ELG-01, APT-07, APT-02, REQ-01 |
| Pledge for a request (proposed reading of ACC-03, 00-glossary-and-roles.md §6.2, PR-1); accept a delegation; post a request that names the patient or shows a photo | 1 | RSP-03, REQ-03, REQ-01, PRV-05 |
| Receive platform documents with a verification code and run Faxriy counters (both the proposed reading of ACC-03, PR-1); claim imported records in the app (the document number must match the import) | 1 | DNR-06, PUB-10, GAM-06, DNR-07 |
| Use sex and date of birth from the PINFL for intervals and age rules; sign the health-data consent electronically | 2 (V1) | 03-uzbekistan-context §4, 01 R-INT-08, OD-09 |

#### 8.4.1 States

| State (display / machine) | Meaning | Visible to whom | Allowed transitions | Who or what triggers | Side effects |
|---|---|---|---|---|---|
| Phone only / `level_0` | A verified phone number (ACC-01), including a non-+998 number verified through Telegram; no PINFL or document recorded. | Self (the level and what it unlocks); Centre (at check-in, in the QR payload and DNR-09); Platform (USR-01); requesters and the public never see the level, only the verified mark that SAF-01 and DPR-08 define | → `level_1`: the person enters a PINFL (or, for a foreigner without one, a document number) and an identity document, or the registrar records them at check-in (DNR-01). → `level_2`: a OneID login or MyID check succeeds (V1). → `under_review`: the PINFL or document number is already bound to another account (SAF-03). | Account holder (`donor`, `requester`), `centre_registrar`, `system` (OneID or MyID result; duplicate detection) | Gated actions show an "add your PINFL" step; no imported data is shown |
| Self-declared / `level_1` | A PINFL (14 digits; a failed check digit only prompts a re-check until the layout is confirmed, 03-uzbekistan-context §4) or a foreign document number, plus document type and number and names in both scripts (LOC-02). The flag `desk_checked` records that a registrar compared the document at check-in (DNR-01). | As `level_0` | → `level_2`: OneID or MyID verification succeeds (V1). → `under_review`: a duplicate PINFL or document, a name or date-of-birth mismatch at the desk or against state data, or a dispute. | Account holder, `centre_registrar`, `system` | Duplicate check (SAF-03); a PINFL match with unclaimed imports shows the claim prompt (section 7.2); Faxriy counters start (section 7.5, rule C-5); pledging, delegation, named requests and documents unlocked |
| State-verified / `level_2` | A OneID login or MyID face check matched the PINFL; PINFL, passport data, full name, date of birth and address were imported with consent; only the result, token and attributes are stored, never images or biometric templates (ACC-04). | As `level_0` | → `level_1`: a document change (new passport or ID card) awaits re-verification (ACC-04); the PINFL binding stays. → `under_review`: a mismatch with state data or a dispute. | Account holder, `system` | Verified sex and date of birth replace the declared values: the stricter interval assumption ends (01 R-INT-08), age rules use the verified date and a verified age under 18 blocks the donor profile (ACC-01); the electronic-signature route for health-data consent opens (OD-09) |
| Under review / `under_review` | The identity is disputed: the PINFL or document is bound to another account, the desk or state data shows a mismatch, a merge is disputed, or impersonation is suspected. Existing records stay; gated actions pause. | Self ("we are checking your identity", with the support route); Centre (check-in flag "identity under review, check the document"); Platform (USR-02 queue) | → `level_0`, `level_1` or `level_2`: the review clears or corrects the binding (a PINFL found to belong to another person is removed and the account returns to `level_0`). A merge of duplicate accounts moves the records to the surviving account; the merged-away account ends through the account machine (section 10.1). | `platform_admin` (USR-02; 00-glossary-and-roles.md §4.6, M43), `system` | Task in the USR-02 queue; before a merge both accounts are told on all channels and a dispute window opens, and the merge stays reversible for a set period (USR-02); after a merge recognition is recalculated and duplicate records are reversed (sections 7.2, 7.5); while under review the account acts as `level_0` for gated actions, no documents are issued and Faxriy counters are frozen |

#### 8.4.2 Invariants

1. One verified person, one account: a PINFL or document number is bound to at most one account at a time, and a second binding attempt goes to `under_review` (ACC-03, SAF-03).
2. Self-declaration raises the level to 1 at most; level 2 comes only from a OneID or MyID result (ACC-04). A desk check sets `desk_checked`, never level 2.
3. The level never drops silently: a downgrade passes through `under_review` or is a document re-verification (`level_2 → level_1`), and the person is told [personal, T].
4. Images and biometric templates are never stored; only the verification result, token and identity attributes (ACC-04).
5. Sex and date of birth are derived from the PINFL only at level 2 (03-uzbekistan-context §4); below it the declared values are used, and an unverified sex makes donor-facing dates use the stricter female values (01 R-INT-08).
6. At the desk the identity document decides (01 R-SCR-01; Regulation 2556 Art. 12): a mismatch with the account's PINFL or name moves the account to `under_review`, and the visit continues on the identity of the document.
7. A phone change (ACC-05) does not change the level; dormant-number re-verification belongs to the account (section 10.1).
8. A level change recomputes everything that reads it: matching filters (RSP-01), Faxriy counting (section 7.5), document issuance (DNR-06) and claim prompts (section 7.2).
9. Staff see the level with its source (self-declared, desk-checked, state-verified); requesters and the public see at most the verified mark that SAF-01 and DPR-08 define, never a PINFL or document number.

#### 8.4.3 Timers

| Timer | Default | Effect |
|---|---|---|
| Review SLA (`identity_level.review_sla_working_days`) | 5 working days in `under_review` | Task escalated to the platform admin |
| Merge dispute window (`account.merge_dispute_days`, section 10.1.3) | 14 days after both accounts are told (proposed) | Without a dispute the merge proceeds |
| Merge reversal window (`account.merge_reversal_days`, section 10.1.3) | 90 days after the merge (proposed) | The merge can be reversed; afterwards it is final |
| Document re-verification | at the next gated action after a document change (V1) | Prompt to verify again; the account stays at `level_1` until then |


## 10. Accounts and staff

Section 10 covers the sign-in identity every person uses and the roles granted on top of it. The account (10.1) answers whether the person may sign in and use the platform at all; the phone binding and the Telegram link (10.2) answer whether the platform can reach the person safely and whether the number is still theirs; the identity level (section 8.4) answers how sure the platform is who the person is; a role assignment (10.3) answers what the person may do for a centre, region, organisation or the platform. None of these carries medical meaning: eligibility, deferral and screening live in sections 7 and 8, and no account or role state ever decides whether a person may donate at a centre (R-11). In this section "holder" means the person an account or assignment belongs to, whichever actor code of section 1.3 they act under.


### 10.1 User account (`account`, ACC-01 with ACC-05, ACC-06, USR-04, USR-09)

An account is the sign-in identity of one person: one verified phone at a time and an optional linked Telegram chat (10.2), an identity level (section 8.4), consents (PRV-01) and any roles granted to the person (10.3). One verified person maps to one account, and one account may hold several scoped roles (ACC-07). Donor profiles (DPR-01), requests, pledges, appointments, recognition and staff work all hang off it. An account exists only once its holder has verified a phone (ACC-01): records the desk creates for people without an account are centre records that the person can claim later (DNR-01, DNR-07), a guest request attaches to an account only when it is claimed (REQ-01), and organisation profiles (ACC-09) and dependant profiles (DPR-09) are not accounts. Happy path: registration → `active`, which most accounts never leave. MVP, except `deceased` (V1) and `pre_member` (V2).

#### 10.1.1 States

| State (display / machine) | Meaning | Visible to whom | Allowed transitions | Who or what triggers | Side effects |
|---|---|---|---|---|---|
| Active / `active` | Registered with a verified phone (ACC-01), or created when a guest claims a request or an invitee without an account accepts a role invitation (ACC-08). The holder signs in by phone code, Telegram (ACC-02) or the mini app (BOT-04) and may use what the identity level, consents and roles allow; the flags below can narrow this. | Self; Centre (status and identity level on the staff donor record of a person who visited, booked, declared an intent or pledged there, DNR-09, within PRV-02 scope); Platform (USR-01, every read audited). The public sees only the public donor profile (DPR-08), never the account. | → `locked`: failed sign-in attempts reach the limit. → `suspended`: a suspension comes into force (section 13.2). → `banned`: a ban comes into force. → `pending_deletion`: the holder asks for deletion on the web or in the bot, or the compliance officer records a verified deletion request (PRA-02, V1). → `deceased`: verified death report (V1). → `merged`: duplicate merge executed at the end of the dispute window (USR-02). | holder, `guest` (claim of a guest request), invitee (ACC-08), `system`, `support_agent`, `compliance_officer`, `platform_admin` | On creation: ordinary-data consent captured (PRV-01), acquisition source tag recorded (ACC-01), duplicate checks on phone, PINFL, document and device (SAF-03); Notify holder welcome [personal, T]; donor registration refused under 18 by declared date of birth (ACC-01) |
| Locked / `locked` | Sign-in is blocked for a set time after too many failed code or PIN entries (ACC-05). Commitments keep running and messages keep flowing; only signing in and step-up actions are blocked. | Self (unlock time and support route); Platform (support) | → `active`: the lock period ends, or support unlocks after an identity check (USR-06). → `suspended`, `banned`, `pending_deletion` (compliance officer only), `deceased`, `merged`: as for `active`. | `system`, `support_agent` | Notify holder of the lock with a suspicious-login warning [personal, T] (ACC-05); repeated locks feed SAF-03 rate limiting |
| Suspended / `suspended` | A suspension is in force (`sanction.active` of type suspension, section 13.2). Derived (R-10): staff apply sanctions, never this state. The holder can sign in only to the sanction notice, their own data, documents and inbox, data rights and the appeal route; requests, pledges, bookings, intents, team actions and public visibility are blocked. | Self (reason text unless internal-only, end date, appeal route); Centre (only "platform account suspended" on the staff donor record, never the reason); Platform | → `active`: no suspension or ban remains in force (expired, lifted or overturned). → `banned`: a ban comes into force. → `pending_deletion`: the holder asks for deletion (data rights stay available). → `deceased`. | `system` (from sanctions applied by `platform_moderator` through USR-04 and TRS-01), holder | Suspension cascade of section 15 on open pledges, live requests, appointments, intents, team memberships and public rows (USR-04); Notify holder with reason, end date and appeal route [personal, T]; budgeted messages stop; staff assignments of the account → `role_assignment.blocked` (10.3) |
| Banned / `banned` | A permanent ban is in force (section 13.2), for fraud, scams, impersonation, harassment or ban evasion. Sign-in shows only the ban notice, data rights and the appeal route. While the ban stands, the phone, the PINFL or document and known devices are refused for new registrations (SAF-03, TRS-03). | Self (notice and appeal route); Centre (only "platform account banned", never the reason); Platform | → `active` (or `suspended` if a suspension is still in force): the ban is overturned on appeal (section 13.3) or lifted. → `pending_deletion`: the holder asks for deletion; the ban record and blocklist entries are kept as fraud-prevention data under PRV-04. → `deceased`. | `system` (from sanctions), holder | Ban cascade of section 15 (as for suspension, with no end date); Notify holder [personal, T]; every session ends; staff assignments → `role_assignment.blocked` |
| Pending deletion / `pending_deletion` | The holder asked to delete the account (ZRU-547 Art. 31, ACC-06), or the compliance officer recorded a verified request; the cooling-off period runs and the holder can still cancel. New requests, pledges, bookings and intents are refused; open ones keep running until execution, and the holder is shown which of them will be ended. | Self (execution date, what is deleted, what survives and why, cancel button); Platform (compliance officer, support) | → the state it came from (`active`, `suspended` or `banned`, recomputed): the holder cancels during the cooling-off. → `deleted`: the cooling-off ended and the deletion is executed, manually at launch and automatically later, within the statutory term tracked in PRA-02; a legal hold (PRV-04) postpones execution and the holder is told why. | holder, `compliance_officer` (records verified requests and executes deletions by hand at launch, PRA-02, ACC-06), `support_agent` (receives and routes requests, 00-glossary-and-roles.md §4.6, note M57), `system` | Notify holder on entry with the execution date and a cancel link [personal, T], and again before execution [personal, T]; budgeted messages stop; public profile and leaderboard rows hidden at once |
| Deleted / `deleted` | The deletion was executed: the phone and Telegram bindings end, and the profile, preferences and other personal data held for the account are erased or anonymised. Centre-held records that Regulation 2556 Art. 17 requires stay with the centre without an account link, together with pseudonymised audit entries and aggregates; what else survives follows ACC-06. | Platform (pseudonymised record: dates, reason category, audit); each centre keeps its own donor record (DNR-09), unlinked | None (terminal). The person may register again as a new account, which may claim centre records by PINFL like an unclaimed record (ACC-06, DNR-07) unless a ban blocks registration. | `system`, `compliance_officer` | Deletion cascade of section 15: open pledges released, live requests handed to a delegate or the centre or closed with reason `requester_account_closed` (section 3.3), appointments and intents cancelled, team memberships, leaderboard rows and public profile removed; Faxriy counters and issued documents handled as ACC-06 specifies; confirmation to the phone before it is erased [personal, T]; `phone_verification` → `detached`, `telegram_link` → `not_linked` |
| Deceased / `deceased` | V1. Marked deceased from a verified report: a relative with a document, a centre, or a registry feed when one exists (USR-09). Every message stops at once on every channel; the donation ledger and awards are kept so the family can obtain certificates. | Centre ("deceased" flag on the staff donor record, DNR-09); Platform. No public trace remains. | → the state before: reversal when reported in error, with evidence (USR-09); objects the death cascade ended stay ended (R-6). → `archived`: after the retention period. | `support_agent` or `platform_admin` on a verified report (a relative with a document, or centre staff through the deceased flag of the staff donor record, 00-glossary-and-roles.md §4.6, note M16), `system` (registry feed) | Death cascade of section 15: public profile, leaderboard rows, honour lists and feeds removed; open pledges, appointments, intents and requests closed with neutral notices to counterparties (USR-09); delivery suppressed on every channel (NTF-01); certificates for the family through support or the centre |
| Merged / `merged` | The account was a duplicate of another account of the same person (same PINFL or document; SAF-03, USR-02) and was merged into the surviving account when the dispute window ended. Signing in with its identifiers leads to the surviving account or to support. | Self (both accounts are told on all channels); Platform | → `active`: the merge is reversed within the reversal window (USR-02) and the ledgers are split back. Terminal after the window. | `platform_admin` after identity review (USR-02; 00-glossary-and-roles.md §4.6, M43), `system` (execution) | Ledger: records move to the surviving account with the USR-02 field precedence (centre-confirmed over self-declared); open pledges, appointments and intents move to the survivor unless they conflict there (then released or cancelled with reason `duplicate_merged`); tiers, badges, regular status, Faxriy progress and leaderboards recomputed (R-10); Notify both accounts on all channels [personal, T]; bindings of the merged account end (`phone_verification.detached`, `telegram_link.not_linked`) |
| Pre-member / `pre_member` | V2. The minimal account of a 16- or 17-year-old created with parental written consent (the parent's OneID or a signed form; LCY-05): no health data, no requests, no leaderboards or public feeds, a countdown to eligibility. | Self; the consenting parent (status only); Platform | → `active`: on or after the 18th birthday the holder gives fresh consent and converts to a donor account. → `pending_deletion`: the parent withdraws consent, the holder asks, or no fresh consent arrives within the conversion window. | holder, parent, `system` | Conversion invitation at 18 [personal, T]; countdown, quiz and volunteering content [personal, B] |
| Archived / `archived` | Retention end state of a `deceased` account: personal data anonymised and out of every working list; ledger records stay with the centres; aggregates and audit remain (PRV-04). | Platform (anonymised) | None (terminal). A legal hold delays entry (PRV-04). | `system` | Anonymisation |

**Flags on an account.** `restricted`: a cooling-off sanction is in force (section 13.2); it lists the blocked actions (for example pledging or posting requests) and their end date while the account stays `active`. `merge_proposed`: identity review concluded that this account and another belong to one person; both stay usable, both holders are told, and the merge executes at the end of the dispute window unless disputed (USR-02). `identity_review`: identity data conflict (10.2.3); actions that depend on the conflicting data wait. `legal_hold`: deletion and archiving are postponed (PRV-04, PRA-02).

#### 10.1.2 Invariants

1. One person, one account: one active account per phone (ACC-01) and one per PINFL or document number (ACC-03, SAF-03). Duplicates are resolved only through the merge of USR-02, never by silently deleting one of them.
2. Overlapping conditions: the account shows the most restrictive of `banned`, `suspended` and `locked`; `pending_deletion` shows over all three while it lasts, and a cancelled deletion returns the account to the most restrictive condition still in force.
3. `suspended`, `banned` and the flag `restricted` are derived from sanctions in force (R-10). USR-04 and TRS-01 apply sanctions (section 13.2); nobody sets these states directly.
4. Platform restrictions never bar donation: a suspended or banned person can still donate as an unplanned walk-in, the physician decides as for anyone (R-11), and the donation enters the ledger (SHD-05); recognition stays hidden until the restriction ends.
5. Withdrawing health-data consent (PRV-01, ACC-06) is not deletion: the account stays `active` with the effects PRV-01 defines.
6. Messages: nothing is sent to `deleted`, `deceased`, `merged` or `archived` accounts; `suspended` and `banned` accounts receive only transactional notices about the sanction, the appeal and data rights; budgeted messages stop in `suspended`, `banned` and `pending_deletion` (R-9, section 15).
7. Entering `suspended`, `banned`, `deleted`, `deceased` or `merged` ends every session; suspended and banned holders can sign in again only to the restricted screens.
8. Staff accounts always use a second factor (ACC-05); an account without one keeps its role assignments but cannot use them (`role_assignment.blocked`, 10.3).
9. Donor registration is refused under 18 by declared date of birth (ACC-01); the only accounts designed for minors are pre-member accounts (LCY-05, V2).
10. Reversing `deceased` or `merged` restores the account but never resurrects pledges, requests, appointments or intents that a cascade ended (R-6).

#### 10.1.3 Timers

| Timer | Default | Effect |
|---|---|---|
| Failed sign-in lock (`account.max_failed_attempts`, `account.failed_attempts_window_minutes`, `account.lockout_minutes`) | 5 failed code or PIN entries within 15 minutes; a lock of 30 minutes, doubled for each repeat within 24 hours (proposed) | → `locked`; back to `active` when the lock ends |
| Deletion cooling-off (`account.deletion_cooling_off_days`) | 7 days (proposed; legal to confirm against the statutory term tracked in PRA-02) | → `deleted` unless cancelled or on legal hold |
| Deletion reminder (`account.deletion_reminder_hours`) | 24 hours before execution | Notice with a cancel link |
| Merge dispute window (`account.merge_dispute_days`) | 14 days (proposed; USR-02) | Merge executes; the duplicate → `merged` |
| Merge reversal window (`account.merge_reversal_days`) | 90 days (proposed; USR-02) | Reversal no longer possible |
| Deceased retention (`account.deceased_archive_days`) | 1 year (proposed; PRV-04 schedule) | → `archived` |
| Pre-member conversion window (`account.pre_member_conversion_days`) | 90 days after the 18th birthday (V2, proposed) | → `pending_deletion` without fresh consent |


### 10.2 Phone, Telegram and identity verification (`phone_verification`, `telegram_link`; sub-lifecycles of the account; ACC-02, ACC-05, reading ACC-03 and ACC-04)

Three dimensions under the account decide whether the platform can reach the holder safely and how far it trusts who the holder is. The phone binding (`phone_verification`) and the Telegram link (`telegram_link`) are sub-lifecycles of the account and share its row in the index (10.1), with ACC-05 owning the phone rules and ACC-02 the Telegram rules; they never change `account` states. The only identity condition that leads to an account transition is a confirmed duplicate (`merge_proposed`, then `account: active → merged`). Identity is the `identity_level` machine of section 8.4 (ACC-03, ACC-04); 10.2.3 says only how its levels and two account flags affect the account. Dormant-number protection exists because Uzbek numbers are reissued after inactivity and households share phones (03-uzbekistan-context §5, U5). MVP; identity level 2 is V1.

#### 10.2.1 Phone binding states (`phone_verification`)

The machine applies to each binding of one number to one account. A phone change ends the old binding (`detached`, reason `replaced`) and starts a new one at `verified`, so an account has at most one binding that is not `detached`; with none, it has no reachable number.

| State (display / machine) | Meaning | Visible to whom | Allowed transitions | Who or what triggers | Side effects |
|---|---|---|---|---|---|
| Verified / `verified` | The holder proved possession of the number: a Telegram Gateway or SMS code, the last digits of a missed call, or Telegram-linked verification for numbers outside +998 (ACC-01). Messages of every class may be delivered (NTF-01, NTF-03). | Self (security settings); Platform (support, number masked); Centre sees only that a contact route exists and calls through the in-app dialler or the bot relay (PRV-02) | → `dormant`: no activity for the dormancy period, the Telegram link breaks (`telegram_link.broken`, ACC-02), or support records a suspected reissue. → `marked_foreign`: a "wrong person" reply, a person who passed a code on this number declares at registration or recovery that it is now theirs, or support records the holder's report that the number is no longer theirs. → `detached`: the holder replaces the number (phone change with step-up and a code to the new number, ACC-05), or the account ends (`deleted`, `merged`). | holder, new holder of the number, `system`, `support_agent` | On a phone change: Notify the linked Telegram chat and the old number [personal, T] (ACC-05); masked relay threads keep working because numbers are never shown (SAF-01) |
| Dormant / `dormant` | No activity (sign-in, bot or mini-app action, or a successful code on this number) for the dormancy period, or a reissue is suspected. Because the number may belong to someone else now, only public-class messages and the re-verification challenge are sent on any channel; personal and health messages wait in the in-app inbox (NTF-04) until the holder re-verifies (ACC-05). | Self (challenge at the next sign-in or bot use); Centre (call lists and the staff donor record show "number not recently confirmed" so staff do not call a reissued number, OUT-02); Platform | → `verified`: the holder passes the re-verification challenge (a code to the number or the PINFL or date-of-birth check, as ACC-05 defines it). → `marked_foreign`: a "wrong person" or STOP reply to the challenge, or the knowledge check fails the maximum number of times. → `detached`: phone change or end of the account. | `system`, holder, `support_agent` | Non-public content for the account suppressed (NTF-01); budgeted messages stop; one challenge message [public, T] |
| Marked foreign / `marked_foreign` | The number is reported or shown not to belong to the holder any more (ACC-05). Delivery to it is suspended and a grace period runs before the number is detached. | Self (through the linked Telegram chat, the inbox and at sign-in: "confirm or add a new number"); Centre (as for `dormant`); Platform (support; OPS-02 lists numbers marked foreign) | → `verified`: within the grace period the holder proves possession and passes the challenge (a mistaken report). → `detached`: the grace period ends, or the holder adds a new number. | `system`, holder, new holder of the number, `support_agent` | SMS and voice delivery to the number suspended (NTF-01); Notify the holder through any other verified channel with a link to confirm or replace the number [personal, T]; a new holder who declared the number is told when it becomes free |
| Detached / `detached` | The binding ended: the number was replaced, the grace period ran out, or the account ended. The number becomes free under the one-active-account-per-phone rule (ACC-01). An account whose last binding is detached keeps its state but cannot sign in by phone until a new number is verified; Telegram sign-in still works if linked, otherwise recovery runs through support (USR-06). | Self; Platform | None (terminal for this binding; a new number starts a new binding at `verified`). | `system`, holder, `support_agent` | Prompt to add a number in the app and the bot [personal, T]; staff call lists drop the number |

#### 10.2.2 Telegram link states (`telegram_link`)

One Telegram chat may be linked to an account at a time, and one account to a chat (ACC-02, BOT-01). Telegram is the primary channel and SMS the fallback (NTF-01).

| State (display / machine) | Meaning | Visible to whom | Allowed transitions | Who or what triggers | Side effects |
|---|---|---|---|---|---|
| Not linked / `not_linked` | No chat is linked: never linked, unlinked by the holder or support, or cleared after a long break. Messages go by SMS and to the in-app inbox. | Self; Platform | → `linked`: Login Widget, bot share-contact or a web deep link (BOT-01) where the Telegram phone matches the verified number, or the holder links while signed in. → `pending_confirmation`: the shared Telegram contact differs from the verified number. | holder, `system` | None |
| Pending confirmation / `pending_confirmation` | The chat's shared contact differs from the account's verified number (a second or shared phone, ACC-02). The link waits until the holder confirms with a code sent to the verified number, or replaces the verified number with the Telegram one through a phone change. | Self | → `linked`: code confirmed, or the phone change completes. → `not_linked`: not confirmed within the confirmation window, or the holder cancels. | holder, `system` | Code to the verified number [public, T] |
| Linked / `linked` | The chat is linked: the bot is the default channel, every message carries the official-handle footer (BOT-01, SAF-01) and the holder can sign in from Telegram (ACC-02, BOT-04). | Self; Platform (link status only) | → `broken`: Telegram reports the bot blocked or the chat or Telegram account deleted, or delivery fails permanently. → `not_linked`: the holder unlinks (bot or web), support unlinks (USR-06), the chat is linked to another account that proves its own number, or the account ends (`deleted`, `merged`, `deceased`). | holder, `support_agent`, `system` | When support unlinks or the chat moves to another account: Notify this account by SMS [personal, T] |
| Broken / `broken` | Telegram delivery stopped without an unlink. Messages fall back to SMS (NTF-01). Because a broken link can mean the person lost the number, it starts the dormancy challenge (ACC-02, ACC-05). | Self; Platform | → `linked`: the holder presses Start again or re-links the same chat. → `not_linked`: no recovery within the clean-up period, or the holder links a different chat. | `system`, holder | `phone_verification: verified → dormant` (reason `telegram_link_broken`) |

#### 10.2.3 Identity conditions on the account

Identity levels and their transitions are defined in section 8.4: level 0 phone only, level 1 self-declared PINFL plus document, level 2 state-verified through OneID or MyID (V1) (ACC-03, ACC-04). The account reads the level and carries two flags. Which level unlocks which action is set by ACC-03, which names posting a named request, responding to requests, receiving certificates, counting toward honorary status and what centres may match against; the gates fixed by their own features are level 1 for accepting a request delegation (REQ-03, section 3.4) and for publishing a patient's name or photo (PRV-05), and section 8.4 applies level 1 to pledging, platform documents and Faxriy counting as the proposed reading of ACC-03 (00-glossary-and-roles.md §6.2, PR-1).

| Condition | Meaning | Visible to whom | Effect on the account | Who or what sets and clears it | Side effects |
|---|---|---|---|---|---|
| Identity level 0, 1 or 2 (section 8.4) | How sure the platform is who the holder is | Self; Centre (staff donor record, DNR-09); Platform | Gates actions per ACC-03 and never changes the `account` state. A raise unlocks gated actions; a fall (document change, mismatch) refuses new gated actions while open commitments continue and the desk checks identity on the day (DNR-01). | Transitions of section 8.4 | Recognition recomputed where ACC-03 makes counting depend on the level (R-10) |
| `identity_review` flag | Identity data conflict: name or date of birth differs from the document or from OneID or MyID data, a PINFL fails its check, or a PINFL or document is already bound to another account (ACC-04, USR-02, SAF-03) | Self (a neutral "we need to check your details"); Platform (USR-02 queue) | Actions that depend on the conflicting data wait (for example a level raise or a certificate); everything else continues | Set by `system`; cleared by `platform_admin` after manual verification from documents (USR-02) | Task in the identity review queue (USR-02) |
| `merge_proposed` flag | Review concluded that two accounts belong to one person | Self (both accounts); Platform | Both accounts stay `active` through the dispute window; at its end the duplicate becomes `account.merged` unless the holder disputes, which returns the case to review | Set by `platform_admin`; executed by `system`; disputed by the holder | Notify both accounts on all channels [personal, T] (USR-02) |
| Claim of an unclaimed record or a dependant profile | An account at level 1 or above whose PINFL matches a centre's unclaimed record claims it with consent (DNR-07); a dependant claims the profile a proxy created for them (DPR-09, V1) | Self; Centre (the importing or recording centre); Platform | Ledger: the claimed history joins the account; after a dependant's claim the proxy keeps no access | holder, `system` | Recognition recomputed (R-10) |

#### 10.2.4 Invariants

1. Content never reaches a number the platform is not sure of: only public-class content goes to an account whose binding is `dormant`, and nothing goes to a number `marked_foreign` (ACC-05, NTF-01). Health-class content always waits behind sign-in or PIN (NTF-03).
2. A number with a binding in `verified`, `dormant` or `marked_foreign` cannot register a second account; the new holder of a reissued number waits for `detached` (ACC-01).
3. Phone change, deletion, health results, pledging and contact reveal require a fresh code or PIN (step-up, ACC-05); a phone change always ends with the old binding `detached`.
4. A linked chat is a delivery channel, not proof of the number: a Telegram phone that differs from the verified number replaces it only through a phone change (ACC-02).
5. A chat linked to one account moves to another only after that account proves its own number, and the first account is told by SMS.
6. Phone and Telegram states and identity levels never change the `account` state; the only account transition that starts here is the merge of a confirmed duplicate. A detached number leaves the account usable through Telegram or recoverable through support.
7. Identity level changes never cancel open commitments; they gate new actions only (ACC-03).
8. Every change in these dimensions is audited (R-2) and visible to support in the delivery log (USR-06, OPS-02).

#### 10.2.5 Timers

| Timer | Default | Effect |
|---|---|---|
| Dormancy (`phone_verification.dormancy_months`) | 6 months without activity (proposed) | `verified → dormant` |
| Challenge failures (`phone_verification.max_challenge_failures`) | 3 failed knowledge checks (proposed) | `dormant → marked_foreign` |
| Foreign-number grace (`phone_verification.detach_grace_days`) | 30 days (proposed) | `marked_foreign → detached` |
| Telegram confirmation (`telegram_link.confirm_window_minutes`) | 30 minutes (proposed) | `pending_confirmation → not_linked` |
| Broken-link clean-up (`telegram_link.broken_clear_days`) | 30 days (proposed) | `broken → not_linked` |


## 11. Drives and events

Organised collection is owned by the centre and built on one Event object (SHD-07). An organisation asks for a donor day with a drive request (11.1); every event type then runs through one lifecycle (11.2). Teams (GRW-02) are standing groups, not events, and entries of the national campaign calendar (CNT-03) are not events either, although an event may be attached to one. V1; at MVP a mobile session is announced only as a centre notice (ONB-02).


### 11.2 Event, drive and campaign (`event`, SHD-07)

An event is the single object for organised donation and awareness (SHD-07). Types: `mobile_session` (an on-site collection at a workplace, university, mahalla, market or military unit; SCH-05), `centre_drive` (a group visit to a centre), `awareness` and `typing` (express ABO and RhD typing as donor acquisition; DRV-07), `virtual_campaign` (an "in honour of" or occasion campaign; GRW-04) and `joint_donation` (friends donating together; GRW-05). Each has a host, an optional partner organisation, a venue or "virtual", one or more session dates, a goal, requirements, an incentive rule, a visibility (public or private link-only), volunteer shifts (DRV-08) and one attribution code (short code, link and QR). Centre types are created by the centre, from an approved drive request (11.1) or directly; virtual campaigns by any donor with an account (GRW-04); joint donations by a donor (GRW-05). The inventory's states map as draft → `draft`, published → `published`, running → `in_progress`, closed → `finished`, reported → `reported` (section 2.3). Happy path: `draft → published → in_progress → finished → reported → archived`. V1.

#### 11.2.1 States

| State (display / machine) | Meaning | Visible to whom | Allowed transitions | Who or what triggers | Side effects |
|---|---|---|---|---|---|
| Draft / `draft` | Being set up: sessions and dates, venue, team and vehicle (mobile sessions), capacity and slots or walk-in mode (SCH-01), goal, requirements, incentive, visibility and volunteer shifts. Texts and images of donor-created events pass the auto-hold (SAF-05). | Centre (the creating centre); for donor-created events, Self (the author); Platform | → `published`: required fields complete, any incentive approved by the centre, not `on_hold`, and for centre types the slots or walk-in band published (SCH-01). → `cancelled`: discarded. | `centre_coordinator`, `centre_admin`, `donor` (virtual campaign, joint donation), `platform_moderator` (clears a hold), `system` | Attribution code, link and QR issued (SHD-07) |
| Published / `published` | Visible and recruiting: appointments, walk-in intents, event registrations and campaign pledges may carry the code; the counter shows registrations against the goal. Changes of date, venue or capacity are made in this state with notices (SCH-04). | Public (public events: calendar and event page, GRW-05; venue page, PUB-03; regional channels, NTF-06), link holders only for private events; Host (counter; roster for organisation leads under DRV-04 terms; a donor host sees campaign pledges as counts and aliases, DPR-08); Centre; Platform | → `in_progress`: start of the first session, or 00:00 of the campaign start date. → `draft`: unpublished while nothing carries the code. → `cancelled`. | `system`, `centre_coordinator`, `centre_admin`, `donor` (own campaign or joint donation) | Feed: event page, calendar entry and channel post (NTF-06, SCH-05); bookings and intents follow section 6; Notify host per campaign pledge [personal, B] (GRW-04); invitations to donors go only as broadcasts (14.3) or as the organisation lead's templated reminders (DRV-04) |
| In progress / `in_progress` | Collection or the campaign window is running, from the start of the first session to the end of the last. Check-in reuses DNR-01 and SCH-03 filtered by the code, and the host sees a live counter (DRV-05). Mobile sessions may run offline (SCH-07, R-8). | As `published`; the host counter shows counts only (registered, arrived, donated) | → `finished`: end of the last session, or 23:59 of the campaign end date; the centre may end it early (reason `ended_early`). → `cancelled`: stopped before any check-in. | `system`, `centre_coordinator`, `centre_admin` | Counter; reminders for later sessions continue (section 6.4); walk-ins who give the code at the desk are attributed at check-in |
| Finished / `finished` | Collection is over. The attribution window runs: staff may attribute a donation to the event, and donors may use the post-event "add my donation" link (GRW-05); the host has a provisional summary from the close-outs. | Host (provisional summary); Centre; Platform; the public page shows "finished, thank you" with counts | → `reported`: the attribution window has ended and every session's close-out is complete (RPT-05). | `system` | Feed: event page and channel post edited to the final state (NTF-06); campaign pledges that never became an appointment or intent lapse; thanks to donors come from the visit itself (LCY-01), not from the event |
| Reported / `reported` | The post-event report is issued (DRV-05): registered, arrived, donated, deferred (aggregate only), volume, new donors and lives helped, with photos and certificates for the organisation and its organisation lead; counts feed team tallies and awards. | Host; Centre; Platform; Public (counts only) | → `archived`: after retention. A later reversal adds a correction line to the report and updates tallies (R-10) without leaving this state. | `system` | Doc: certificates for the organisation and its organisation lead (PUB-10); Notify the host's organisation leads [personal, T]; team tallies (GRW-02) and event badges (12.1) final; volunteer-hours certificates (DRV-08) |
| Cancelled / `cancelled` | Stopped before it achieved its purpose, with a coded reason: by the centre (team, vehicle, weather, safety, low registration), by the host, or by the platform for an invalid or abusive campaign. | Host; Centre; Platform; registrants; the public page shows "cancelled" with alternatives | → the previous state: restored by the centre within the re-open window when cancelled in error and the dates are still ahead; appointments and intents the cancellation ended are not restored (R-6), and registrants are invited to book again. Otherwise terminal. | `centre_coordinator`, `centre_admin`, `donor` (own campaign or joint donation), `platform_moderator`, `platform_admin` | Centre types: appointments carrying the code → `appointment.cancelled_by_centre` and intents → `walk_in_intent.cancelled`, with alternatives (SCH-04) [personal, T]; donor-created types: only the code is dropped and the donors' own appointments and intents stay; volunteer shifts cancelled with notice; Feed: page and channel post edited |
| Archived / `archived` | Retention end state: rosters and registration lists anonymised; the report, aggregates and certificates remain (PRV-04). | Centre; Platform; Host (report only) | None (terminal). | `system` | Anonymisation |

**Flags on an event.** `on_hold`: content held by SAF-05 until a platform moderator clears it (13.1). `private`: link-only visibility. `attached_campaign`: linked to one national campaign entry (CNT-03).

#### 11.2.2 Invariants

1. One code per appointment, intent, pledge or event registration (SHD-07). A donation counts for an event only when it is `donation.verified` and carries the code from its appointment, intent or pledge, or staff attributed it within the attribution window; a donation counts for one event at most.
2. A campaign pledge (GRW-04) is a counter entry, not a `pledge` (a `pledge` always belongs to a request): it counts as pledged until it becomes an appointment or intent carrying the code, and it lapses at `finished`.
3. Registrations for events without collection (awareness, typing) are attendance-list entries with reminders, not appointments, and never create reliability events.
4. Hosts and coordinators see per person only registered and arrived; donated, deferred and volume appear only as aggregates with cell-size suppression (R-12, GMA-03, ANA-03), and rosters only under the DRV-04 undertaking (PRA-03).
5. Incentive rule: any gift goes to every attendee, donors and volunteers alike, and needs centre approval before publication (DRV-02, SHD-07).
6. Changes after publication never drop bookings silently: they go through SCH-04 with notices (section 6.3, invariant 5).
7. Private events are never listed, posted or indexed; anyone with the link or code can register.
8. Only centre types create capacity at a venue; virtual campaigns and joint donations send donors to ordinary venues.
9. Joint donations keep separate appointments that cancel independently; the team badge is granted only when every participant's donation is verified (GRW-05).
10. Attaching an event to a national campaign entry (CNT-03) never changes its state; badge windows read the attachment (GAM-09, GMA-06).

#### 11.2.3 Timers

| Timer | Default | Effect |
|---|---|---|
| Draft purge (`event.draft_retention_days`) | 60 days after the last edit (proposed) | Draft deleted |
| Start | start time of the first session, or 00:00 of the campaign start date | `published → in_progress` |
| End | end time of the last session, or 23:59 of the campaign end date | `in_progress → finished` |
| Attribution window (`event.attribution_window_days`) | 14 days after the donation (SHD-07) | Staff attribution closes |
| Report | when the attribution window after the last session has ended and all close-outs are complete | `finished → reported` |
| Joint-donation pairing (`event.joint_confirm_hours`) | 48 hours for the paired friend to confirm (proposed; GRW-05) | The pairing dissolves; the author's booking stays |
| Virtual campaign length (`event.campaign_max_days`) | 90 days (proposed) | Longer windows refused |
| Re-open window (`event.reopen_window_hours`) | 72 hours (proposed) | A cancellation in error can no longer be undone |
| Archive (`event.archive_after_days`) | 1 year after `reported` (proposed; PRV-04) | → `archived` |


## 12. Recognition

Every recognition machine reads the verified donation ledger (SHD-05) through the counting rules of section 7.5 and 01 §12.4: only `donation.verified` records count, self-reported donations only once verified (GAM-01), paid donations never count toward tiers, leaderboards or Faxriy progress (OD-03), autologous donations never count, and replacement donations count as free donations (OD-02 default). Whether a donor qualifies is always derived (R-10) and recomputed at once whenever an input changes, including verification, reversal and merge; only the steps after qualifying are actions (claiming a badge, delivering an award, nominating for the title, finalising a period). Recognition never rewards donating more often than the intervals allow, never shows medical facts beyond the donor's visibility settings (DPR-08), and no tier, badge or list name uses the legal words "regular" (doimiy) or "honorary" (faxriy), which belong to the statuses of 12.3 and 12.4 (01 §12.3). Suspended, banned and deceased accounts keep their records, but nothing of theirs is public (section 10.1, section 15).


### 12.5 Milestone award delivery (`milestone_award`, GAM-04)

A milestone award is the item a donor earns at a count threshold of the award ladder (certificate PDF, pin, tiered card or medal; GAM-04, configured with GMA-02) and its delivery. A milestone is not a tier: tiers are ranks, milestones are awards (glossary §2.9). Every award gets an in-app record and a certificate with a verification code at once; physical items follow the delivery states below. If the Ministry confirms that the PP-348 state certificates of I, II and III degree are in force (CNF-55), they are delivered as milestone items through the centre. Happy path: `earned → to_collect → delivered`, or through `mailed` or `ceremony_listed`. V1.

#### 12.5.1 States

| State (display / machine) | Meaning | Visible to whom | Allowed transitions | Who or what triggers | Side effects |
|---|---|---|---|---|---|
| Earned / `earned` | The count threshold was reached on counted donations; the digital certificate is issued; the physical item waits for a delivery method: collection at a centre, mail, or a ceremony when the item type is ceremony-only. | Self; Centre (milestone list of the donor's preferred centre, RPT-03); Platform | → `to_collect`, `mailed` or `ceremony_listed`: the donor chooses a method, or the item type sets it. → `queued`: the souvenir rule allows no further physical item in the current period. → `opted_out`: the donor declines physical gifts. → `revoked`: the basis no longer holds. | `system`, `donor`, `centre_coordinator` | Doc: award certificate with a verification code (PUB-10); Notify donor with the delivery choice [personal, T]; share card (GRW-08) |
| Queued / `queued` | The donor already received a physical item in the current souvenir period; this one waits for the next period (GAM-04). | Self; Centre; Platform | → `earned`: the next period starts and the delivery choice is offered again. → `opted_out`. → `revoked`. | `system`, `donor` | Notify donor when the item is released [personal, T] |
| To collect / `to_collect` | The item is ready at the chosen centre; the donor collects it at a visit or a short stop at the desk. | Self; Centre (shown at check-in and on the RPT-03 list); Platform | → `delivered`: staff mark it collected. → `mailed`: the donor switches to mail where the item allows it. → `expired`: not collected within the collect window. → `revoked`. | `centre_registrar`, `centre_coordinator`, `donor`, `system` | Notify donor [personal, T]; the desk sees "award to hand over" at check-in (DNR-01) |
| Mailed / `mailed` | Posted to the address the donor gave for this purpose. | Self; Centre; Platform | → `delivered`: the donor confirms receipt, or no "not received" report arrives within the mail window. → `to_collect`: returned undeliverable or reported not received (re-issued at a centre). | `centre_coordinator`, `platform_admin`, `donor`, `system` | Notify donor with the expected delivery time [personal, T] |
| Ceremony listed / `ceremony_listed` | On a ceremony list for presentation (for example on the award day, RPT-03). | Self (invitation); Centre; Platform; Public only in honour lists with consent | → `delivered`: presented, and staff mark it. → `to_collect`: the donor did not attend. | `centre_coordinator`, `centre_admin`, `system` | Invitation with date and place [personal, T] |
| Delivered / `delivered` | The item reached the donor. | Self; Centre; Platform | → `revoked`: a reversal removes the basis (the certificate is revoked; physical items are never recalled). Otherwise terminal. | staff (`centre_registrar`, `centre_coordinator`), `donor`, `system` | Starts the souvenir period; the mailing address is deleted (PRV-04) |
| Opted out / `opted_out` | The donor declined physical gifts for this item or for all items (GAM-04); the in-app record and the certificate stay. | Self; Centre; Platform | None (terminal for this award). | `donor` | None |
| Expired / `expired` | Not collected within the collect window; the item returns to stock while the record and the certificate stay. | Self; Centre; Platform | None (terminal). | `system` | None (a reminder went 14 days earlier) |
| Revoked / `revoked` | The basis no longer holds: a reversal, a merge recomputation or an anti-gaming finding. | Self; Centre; Platform | → its previous state: the correction is itself reversed. Otherwise terminal. | `system`, `platform_admin` | Doc: certificate revoked (PUB-10); Notify donor neutrally [personal, T]; an undelivered item returns to stock |

#### 12.5.2 Invariants

1. One award per donor per milestone. When several milestones are reached at once (verified history arriving together), each is recorded and the highest physical item goes first under the souvenir rule.
2. Earning is derived (R-10) from donations admitted by section 7.5; the delivery steps are staff or donor actions.
3. Items are never cash or a cash equivalent (R-BEN-01, GRW-06).
4. Mailing addresses are collected only for delivery and deleted afterwards.
5. While an account is suspended, banned or deceased, nothing is posted or presented; certificates stay obtainable by the family of a deceased donor (USR-09, section 15).
6. Ceremony lists are published only with each donor's consent and under the leaderboard privacy rules (GMA-03).

#### 12.5.3 Timers

| Timer | Default | Effect |
|---|---|---|
| Souvenir period (`milestone_award.souvenir_period`) | calendar year (GAM-04 once-per-year rule) | `queued → earned` at 00:00 on 1 January |
| Collect window (`milestone_award.collect_window_days`, `milestone_award.collect_reminder_days`) | 180 days, with a reminder 14 days before the end (proposed) | `to_collect → expired` |
| Mail window (`milestone_award.mail_window_days`) | 8 weeks (proposed; mailed items take 4 to 8 weeks in the research) | `mailed → delivered` |
| Ceremony lists | prepared for the award day (`recognition.faxriy.award_day`) and other ceremony dates set in RPT-03 | Entries move to `ceremony_listed` |


## 15. Cross-machine cascades

A cascade is the set of transitions that one triggering transition causes in other machines. The machines name their cascades in their side effects (sections 3, 9.1, 10.1 and 13.2); this section lists, per trigger, what happens to every other object, so that each owner feature applies the same effects and no PRD invents its own. Rule R-9 makes the message rules of a cascade override every message a machine would otherwise send. Effects marked (proposed) are this document's reading of an inventory row that names the effect without defining it; section 17 lists them with their owners.


### 15.1 Rules for every cascade

1. **CS-1 Trigger and audit.** A cascade starts only from the triggering transition named in its table and runs at once. Every resulting transition writes its own audit entry with the trigger as its cause (rule R-2).
2. **CS-2 Messages first.** Message suppression takes effect before any other effect: nothing budgeted reaches the affected account after the trigger, and counterparties (requesters, invitees, hosts, centres) receive only the neutral notices the tables name (rules R-9, R-12).
3. **CS-3 Medical and ledger records stay.** No cascade deletes, moves or edits an attendance, a donation record, a deferral, a reaction or a laboratory result, except the merge of duplicate accounts (15.2) and the archiving of a deleted account's ledger view; these records stay with the recording and issuing centres (rule R-11; section 9.1.2, invariant 5). Recognition may leave public surfaces, but it is recomputed only when the counted records change (rule R-10).
4. **CS-4 No resurrection.** Objects that a cascade ended stay ended when the trigger is reversed, lifted or expires (rule R-6); the person is told how to start again with a new pledge, booking, intent or request.
5. **CS-5 Never a reliability event.** Nothing a cascade ends is a reliability event (SAF-04), and a cancellation made by a cascade never counts in the short-notice cancellation KPI (RPT-01).
6. **CS-6 Donation is never barred.** An account restriction never stops a person donating as an unplanned walk-in; the physician decides as for anyone (section 10.1.2, invariant 4; rule R-11).
7. **CS-7 Reason groups.** Every transition a cascade makes carries one reason group: `account_cascade` (suspension, ban, death), `account_closed` (deletion), `duplicate_merged` (merge), `requester_account_closed` (requests of a deleted or deceased requester), `request_ended` (a request ending) or `centre_unavailable` (a centre suspended or closed). CFG-07 owns the codes and their four-language texts (rule R-3).
8. **CS-8 Owners.** The account cascades belong to USR-04 and SAF-04 (suspension and ban), ACC-06 (deletion), USR-09 (death) and USR-02 (merge); the request cascades to SHD-04; the centre and site cascades to CTR-02 with SCH-04 and TRS-02. Each owner PRD details screens and copy and may not change the effects listed here.


## 16. Parameters and timer defaults

Every timer and limit of the machines is a parameter `machine.parameter_unit`. This section is the single home of their defaults (00-glossary-and-roles.md §5.5, rule RF-2); medical, legal and recognition values stay in 01-domain-rules.md, and 16.13 only points to the ones the machines read. Times are Asia/Tashkent (rule R-5), and working hours and days follow the centre's settings (ONB-05) and the holiday calendar (CFG-03). Basis: a feature, act or decision named in the machine's section; "product default" for a value this document sets for the PRD phase, which the owner feature confirms or changes in its PRD; "proposed" for a value the machine's section marks as proposed. Section 17 names the owner of every value that is not settled by a source.


### 16.4 Appointment and walk-in intent (`appointment`, `walk_in_intent`, section 6.4)

| Parameter | Default | Effect | Basis |
|---|---|---|---|
| `appointment.early_reminder_days_before` | 3 | Preparation tips | APT-04 |
| `appointment.confirm_request_hours_before` | 48 | `booked → reminded`; a fresh booking inside it counts as confirmed | APT-04 |
| `appointment.second_nudge_hours_before` | 24 | Nudge; the slot may be offered to a waitlisted donor | APT-04 |
| `appointment.final_reminder_hours_before` | 2 | Address, documents, checklist | APT-04 |
| `appointment.request_response_hours` | 24 | Unanswered requested appointment `→ cancelled_by_centre` (reason `request_lapsed`) | Product default |
| `appointment.no_show_after_minutes` | 60 after slot start | Staff may mark `no_show`; the system marks at close-out | Product default |
| `appointment.cancellation_notice_hours` | 24, set per centre | Later donor cancellations are late | ONB-05 (centre setting) |
| `appointment.short_notice_hours` | 48 | Centre cancellation inside it is flagged for the KPI | NHSBT definition |
| `walk_in_intent.eve_reminder_time` | 18:00 on the day before | Intent reminder | Product default (APT-04) |
| `walk_in_intent.morning_reminder_time` | 08:00 on the planned date | Intent reminder | Product default (APT-04) |
| `walk_in_intent.attach_window_days` | 1 before or after the planned date | Desk may attach the intent | Product default |
| `walk_in_intent.planning_horizon_days` | 30 | Later dates refused | Product default |

Fixed rules without a parameter: the booking confirmation is sent at once; `declared → expected_today` at 00:00 of the planned date; `expected_today → lapsed` at the site's close-out, or 23:59 when the site has none that day; the questionnaire pass is valid until midnight of the day it was produced (APT-05; 01 R-QST-04).


### 16.13 Rule-profile parameters that the machines read

The values of these parameters live only in 01-domain-rules.md; this table says where each machine reads them.

| Parameters | Read by | 01-domain-rules section |
|---|---|---|
| `interval.*`, `cap.*`, including `interval.undercollected_counts_as_donation` | Next-eligible dates (section 8.2); under-collected records (section 7.1) | §3.3, §3.4 |
| `eligibility.age.routine_max_years`, `eligibility.age.physician_approval_max_years`, `eligibility.age.physician_approval_validity_months` | `donor_status.age_limit_reached` and the flag `age_approval_needed` (section 8.1) | §4.1 |
| `eligibility.lapsed_after_months` | The donor-status flag `lapsed` (section 8.1) | §4.1 |
| `deferral.low_hb_min_days`, `deferral.apheresis_labs_min_days`, `deferral.alt_min_days` | Until-normalised deferral ends (section 8.3) | §5.3 |
| `result.indeterminate_retest_after_days`, `result.alloantibody_retest_after_days`, `result.positive_contact_task_due_working_days` | Retest and contact Tasks (sections 7.3, 8.3) | §5.3, §8.2 |
| `quarantine.plasma.source_donations`, `quarantine.plasma.retest_sample_min_days_after_donation`, `quarantine.plasma.recall_reminder_days`, `quarantine.plasma.decision_deadline_days` | The processing flag `plasma_held` and plasma recall (section 7.3) | §9.2 |
| `adverse.observation_minutes`, `adverse.serious_min_grade`, `adverse.serious_notify_lead_hours` | Observation and serious-event notices (sections 7.1, 7.4) | §14.2, §14.4 |
| `aftercare.reaction_check_day`, `aftercare.self_report_window_days`, `aftercare.illness_report_window_days` | Day-3 check, reaction self-reports and post-donation illness reports (sections 7.1, 7.4) | §14.4 |
| `recognition.regular_donor.min_donations_count`, `recognition.regular_donor.window`, `recognition.regular_donor.counts_paid`, `recognition.regular_donor.counts_replacement` | Counting rules and regular-donor status (sections 7.5, 12.3) | §12.1 |
| `recognition.faxriy.whole_blood_count`, `recognition.faxriy.component_count`, `recognition.faxriy.mixed_counting`, `recognition.faxriy.awarded_once`, `recognition.faxriy.award_day`, `recognition.faxriy.reward_brv_multiple`, `constant.brv_uzs` | Faxriy progress (section 12.4) and the award-day ceremony lists (section 12.5) | §12.2 |


## 17. Open items and owners

Values and rules of this document that are not settled, with the default PRDs assume and the owner who confirms or changes it. Rows of 04-open-decisions-register.md (OD-nn) and confirmation items of 01-domain-rules.md §17 (CNF-nn) are referenced, not repeated. The open items owned through this document carry the local IDs OI-nn; cite one as [02 §17 OI-09]. A PRD that relies on an item links its row and states the default as a parameter, a setting or a flag, so that the owner's decision changes configuration rather than the PRD.

### 17.1 Items owned through this document

| ID | Item | Default assumed | Owner | Sections |
|---|---|---|---|---|
| OI-04 | Appointment and walk-in intent timers | Section 16.4 | APT-02, APT-03, APT-04, APT-07, SCH-03, SCH-04 | 6.4, 16.4 |
| OI-08 | Donor-status, deferral and identity-review timers | Section 16.6 | DPR-02, LCY-02, DEF-01, ELG-01, ACC-03 | 8.1.3, 8.3.3, 8.4.3, 16.6 |
| OI-18 | Identity level 1 as the gate for pledging, platform documents and Faxriy counting | Level 1 (rule C-5; section 8.4) | ACC-03 and ACC-07 (00-glossary-and-roles.md §6.2 PR-1) | 7.5, 8.4, 10.2.3 |

_(22 rows that do not concern this extract are omitted; see the full document)_

### 17.2 Decisions and confirmations owned elsewhere

_(table omitted: no rows concern this extract; see the full document)_



---

> **Source document: docs/foundations/03-uzbekistan-context.md** (extract)

# Uzbekistan context

Draft of 13 October 2026, built on docs/research (uzbekistan-context first); gaps checked the same day against Golden Pages, the dhp.uz FHIR guide, lex.uz and Wikipedia.

## How to use this document

PRDs cite this page instead of restating country facts, in the citation format of 00-glossary-and-roles.md §5.5, for example [03 §5]. Values the state can change, such as BRV, minimum wage, thresholds and holiday dates, seed reference data (CFG-03) or the rule profile (RUL-01) and never live in PRD prose. Tags [U1] to [U15] mark unverified facts listed in §14; a PRD relying on one cites the tag as [03 U5] and keeps the value configurable. OD-nn refers to the open decisions register (document 04). Architecture is out of scope.

## 1. Legal basis and product implications

| Act | What it sets | Product implications |
|---|---|---|
| Law 402-II "On donation of blood and its components" (2002, last amended 30.12.2025) | Voluntary donation (Art. 4); free (begʻaraz) or paid (pulli), autologous allowed (Art. 8); 18+ after a free examination (Art. 9); at most 5 donations a year, 500 ml plus 40 ml samples (Art. 19); employers release donors (Art. 15); NGOs may recruit (Art. 16) | Free or paid basis on every ledger record (SHD-05); under-18 registration blocked (ACC-01); caps in the rule profile (RUL-02); organisations recruit, centres collect |
| Ministry of Health Regulation 2556 (registered 15.01.2014, amended 2016 and 2022) | Documents (Art. 12), thresholds (Arts. 23-24), intervals and volumes (Arts. 36, 43, 46-47), questionnaire and contraindications (Apps. 1-2), certificates (Arts. 40, 42); donor cards kept 50 years, other records 5 (Art. 17) | Rule profile citing articles (RUL-01 to RUL-06); statutory registers (RPT-05); centre records outlive account deletion (ACC-06) |
| Cabinet Resolution 202 (23.07.2014), Law Art. 21, ZRU-1041 (2025) | Faxriy donor: 40 free whole-blood or 60 free component donations, paid excluded, foreigners eligible, awarded once by ministerial order, badge on 14 June; 15 BRV, leave when convenient, free urban transport except route taxis, sanatorium priority | Exact counters and application-ready state (GAM-06); nominations (RPT-03, GMA-04) |
| Presidential Resolution PP-348 (09.08.2022) | Meal allowance 3% of minimum wage; 3+ donations a year earn free hospital blood for the donor and close relatives; no hazardous work on the donation day and the next; Donor Week each second week of the month; live stock and a "your blood was used" notice within 5 days; tickets and sport passes as rewards | Regular-donor status (GAM-07); benefits (DPR-06); impact message (LCY-04); need indicator (STK-02); campaigns (CNT-03); non-cash perks only (GRW-06) |
| Presidential Resolution PP-19 (20.01.2026) | 2030 targets: 900,000 donors, 1 million donations a year, 30 per 1,000; more mobile collection; two-stage ELISA plus PCR and unified SOPs from 01.10.2026; electronic blood-products accounting from 01.03.2027 | Targets (ANA-01); mobile venues (SCH-05); two-stage results (DEF-02); PINFL and INN/SHIF keys, no rival ordering system (RPT-04, HOS-05) |
| Labor Code ZRU-798 Art. 283; Law Art. 20 | Paid release on examination and donation days, plus a paid rest day after each donation (attachable to leave; replaced when the donation falls on leave, a weekend or a holiday); students and military too | Employer certificate with both dates (DNR-06, DPR-06) |
| Personal Data Law ZRU-547 (2019) | Health is special data (Art. 25): written or electronic-document consent, withdrawn the same way; parental consent for minors (Art. 21); State Register filing, purpose-bound deletion, access, correction, 3-day notice of transfers to third parties (Art. 31); since 26.03.2026 only biometric, genetic and telecom-user data must stay in-country (Art. 27-1); regulator: State Personalization Center | Tiered consent (PRV-01, OD-09); deletion from launch (ACC-06); transfer notices (PRA-02, GMA-04); State Register filing gates launch (PRV-04); no biometrics held (ACC-04); hosting and processors set by legal (OD-14) |
| Health Law 265-I Art. 45 | Medical secrecy (tibbiy sir) covers seeking care, health status and diagnosis; disclosure without consent only in listed cases | Visibility rules (PRV-02); no diagnosis on requests (REQ-01); content-free health messages (NTF-03); deferral reasons stay with the issuing centre (DEF-01, OD-05) |

Constants for CFG-03 (BRV and MROT per buxgalter.uz):

| Constant | Value |
|---|---|
| BRV (base calculation amount) | 440,000 soʻm from 01.09.2026 (412,000 before) |
| MROT (minimum wage) | 1,360,000 soʻm from 01.09.2026 (1,271,000 before) |
| Meal allowance | 3% of MROT, about 40,800 soʻm [U2] |

## 2. National blood service

The Ministry of Health (Sogʻliqni saqlash vazirligi) regulates; the Republican Blood Transfusion Center (RBTC) runs the network and co-owns most OD rows. Counts per Anhor.uz, January 2026.

| Unit | Count | Role and platform treatment |
|---|---|---|
| RBTC (Respublika qon quyish markazi), Tashkent, Telegram @SaxiyQahramon | 1 | Collects in Tashkent, runs qonber.uz; in the Tashkent pilot (CFG-06) |
| Regional stations (viloyat qon quyish stansiyasi) | 13 | One per region outside Tashkent city (§3): collect, test, issue, run mobile teams, moderate requests (MOD-01); mostly no donor system, so Bedonor is the donor record (OD-13) |
| Republican stations | 2 | Not identified [U3] |
| Hospital blood departments | 13 | Centre sites tied to their hospital (ONB-03, HOS-01) |
| Departmental stations (Railway, Military Clinical Hospital) | several | Own facility type (CTR-05) |
| Mobile units, three donors at a time | 13, plus 14 under PP-19 | Sessions are venues (SCH-05) |
| "Qon preparatlari" production enterprise | 1 | Registry entry only |
| Private plasma centres (Haemalogic, Haematech) | 2 | Paid plasma, profile only (OD-04) |
| Unified Donor Centre (Yagona donorlik markazi; the inventory's "National Donor Centre") | n/a | The national donor information base of Regulation 2556 Arts. 13 and 41: checked before the questionnaire and told of exclusions by the centres; placement unknown [U3] |

The inventory's "14 stations" are qonber.uz's 14 collection points: the RBTC plus 13 regional stations [U3]. Weekday hours: RBTC 08:00-16:00, regional stations 09:00-17:00; Saturdays until 15:00. Stations often list personal email and mobile contacts: expect low digital maturity (ONB-06).

## 3. Regions (reference data)

Fourteen first-level units; below them about 175 districts (tuman) and 31 cities (shahar), then about 9,000-10,000 mahallas. ISO 3166-2 codes key the first level; districts take national SOATO codes [U4].

| ISO | Uzbek Latin | Uzbek Cyrillic | Russian | Station city |
|---|---|---|---|---|
| UZ-QR | Qoraqalpogʻiston Respublikasi | Қорақалпоғистон Республикаси | Республика Каракалпакстан | Nukus |
| UZ-AN | Andijon viloyati | Андижон вилояти | Андижанская область | Andijon |
| UZ-BU | Buxoro viloyati | Бухоро вилояти | Бухарская область | Buxoro |
| UZ-JI | Jizzax viloyati | Жиззах вилояти | Джизакская область | Jizzax |
| UZ-QA | Qashqadaryo viloyati | Қашқадарё вилояти | Кашкадарьинская область | Qarshi |
| UZ-NW | Navoiy viloyati | Навоий вилояти | Навоийская область | Navoiy |
| UZ-NG | Namangan viloyati | Наманган вилояти | Наманганская область | Namangan |
| UZ-SA | Samarqand viloyati | Самарқанд вилояти | Самаркандская область | Samarqand |
| UZ-SU | Surxondaryo viloyati | Сурхондарё вилояти | Сурхандарьинская область | Termiz |
| UZ-SI | Sirdaryo viloyati | Сирдарё вилояти | Сырдарьинская область | Guliston |
| UZ-TO | Toshkent viloyati | Тошкент вилояти | Ташкентская область | Chirchiq |
| UZ-FA | Fargʻona viloyati | Фарғона вилояти | Ферганская область | Fargʻona |
| UZ-XO | Xorazm viloyati | Хоразм вилояти | Хорезмская область | Urganch |
| UZ-TK | Toshkent shahri | Тошкент шаҳри | город Ташкент | Toshkent (RBTC) |

The station cities of Qoraqalpogʻiston Respublikasi and of the Qashqadaryo, Surxondaryo, Sirdaryo, Toshkent and Xorazm viloyats come from qonber.uz; the rest are assumed capitals, and Cyrillic spellings need confirming [U4]. The station of Toshkent viloyati is in Chirchiq, not in its seat Nurafshon, so never derive a station from a capital. Karakalpak names come with LOC-04.

## 4. Identity

| Item | Format and rules | Product use |
|---|---|---|
| PINFL (JShShIR) | 14 digits, assigned at birth, never changes; on the ID card back ("Shaxsiy raqami") and passport data page. Digit 1 sex and century (3 or 4: man or woman born in the 1900s; 5 or 6: 2000s), 2-7 birth date DDMMYY, 8-10 region, 11-13 serial, 14 check digit (weights 7-3-1 on digits 1-13, modulo 10; the dhp.uz example 30211975910033 passes) [U1] | Person key (ACC-03): hard-validate 14 digits; a failed check digit or birth date only prompts a re-check until [U1] is confirmed; derive sex and birth date only at level 2 |
| Passport and ID card | 2 Latin letters plus 7 digits (AC1234567) for both; ID cards mandatory 2023-2030, old passports void from 01.01.2031 | Level-1 document (ACC-03) |
| Other documents | New-format driving licence, military ID; foreigners' passport, ID card or citizenship document (Regulation 2556 Art. 12) | Document picker (DNR-01); foreigners without PINFL are keyed on document number |
| OneID (id.egov.uz) | State single sign-on, open to commercial operators after approval and testing; returns PINFL, passport data, name, birth date, phone, address | One-time level-2 upgrade (ACC-04), not a login per action; e-signature route for health consent (OD-09) |
| MyID (UZINFOCOM) | Remote face check against state records; 22 million users; price not public | Keep only the result; images stay with the processor |
| Organisation codes | INN, 9-digit tax number; SHIF, health facility code of 3 letters and 6 digits (OAA000024) | Centre and hospital identifiers (ONB-01, HOS-01) |

## 5. Phone numbers and SMS

| Topic | Rule |
|---|---|
| Format | +998, 2-digit code, 7 digits (+998 90 123 45 67); store E.164 (+998901234567); accept spaces, dashes, brackets or no +998; landlines (+998 71 in Tashkent) are valid contacts but never receive codes |
| Mobile codes (Golden Pages) | Beeline 90, 91, 92; Ucell 93, 94, 50; Mobiuz 87, 88, 97; Uzmobile 77, 99, 95; Perfectum 98, 80; Humans 33. Keep as reference data; never infer the operator for routing or price [U5] |
| Dormant and shared numbers | Numbers are reissued after inactivity and households share phones [U5]: re-verify dormant numbers (ACC-05); message bodies reveal nothing sensitive (NTF-03) |
| Gateways | Eskiz.uz (about 85 soʻm per SMS), PlayMobile, OperSMS (transactional 115, promotional 160, untyped 365 soʻm), TextUp, Sayqal; Telegram Gateway codes cost about $0.01, up to 50 times less |
| Sender name | Alphanumeric sender registered per legal entity via the gateway, templates pre-approved [U6]; sender and SMS budget are centre settings (ONB-05, SHD-08) |
| Encoding | oʻ, gʻ, ʼ and Cyrillic are outside GSM-7, cutting a segment from 160 to 70 characters: each template gets a plain-apostrophe Latin variant (NTF-03); Cyrillic only by choice; no health terms |

## 6. Telegram and other channels

| Topic | Norm and implication |
|---|---|
| Reach | 76% of the internet audience (about 25 million users), about 124,000 Uzbek channels: primary channel for donors and staff (NTF-01, ONB-06) |
| Bots | A bot writes only after the user presses Start; deep links join web, posters and request codes (BOT-01); a shared Telegram contact may differ from the registered number (ACC-02) |
| Sign-in | Login Widget on the web; the mini app signs users in from Telegram launch data (BOT-04) [U7] |
| Channels | Official regional channels post approved requests and schedules, then edit or delete them when requests close (NTF-06) |
| Impersonation | Expect look-alike bots and channels: official-handle footer on every message, takedowns (SAF-01, TRS-03) |
| Others | YouTube has the widest reach, Instagram 11.7-14.1 million users, TikTok is blocked; share cards fit Telegram and Instagram stories (GRW-08) |

## 7. Maps and addresses

| Topic | Rule |
|---|---|
| Providers | Of Uzbek sites with maps, 65.3% use Google, 33.9% Yandex, 2.1% OpenStreetMap; Yandex navigates Tashkent, Andijon and Namangan in detail; 2GIS maps Tashkent in 3D and lists stations. One provider at launch (OD-11), fallback at V1 (SHD-02) |
| Independence | Store coordinates and address text, not provider IDs; offer "open in Yandex, Google or 2GIS" links |
| Hierarchy | Viloyat (or the Republic, or Tashkent city), tuman or shahar, mahalla, street (koʻcha), house (uy), flat (xonadon) |
| Donor address | Region and district required, mahalla optional, no street or postal code (SHD-01, RSP-06); a missing location falls back to the district centroid |
| Venue address | Full address in both scripts plus a landmark (moʻljal), which locals use for directions; Tashkent often numbers quarters (kvartal, massiv) [U8] |
| Change | Districts get created and renamed: geography carries effective dates and records keep the code valid at capture |

## 8. Language, script and names

| Locale | Audience | Launch |
|---|---|---|
| uz-Latn, default | Official script since 1993 | MVP |
| uz-Cyrl | Still used by much of the population, media and web | MVP |
| ru | Russian speakers; state sites also publish in Russian | MVP |
| en | Centre and admin portals, later donors | MVP staff, V1 donors |
| kaa, Karakalpak (Latin and Cyrillic) | Co-official in Karakalpakstan; extra Latin letters such as á, ó, ú, ı, ń, ǵ [U9] | V1 (LOC-04) |

Script is a per-user choice, never inferred from region; Telegram language "uz" maps to uz-Latn. The Senate approved a revised Latin alphabet without digraphs in September 2026 and old spellings stay valid [U9], so accept both (LOC-01). Store oʻ and gʻ with U+02BB, the tutuq belgisi with U+02BC, and match straight, curly and backtick apostrophes alike in search.

Transliteration pitfalls (LOC-02) [U9]:

| Cyrillic | Latin | Pitfall |
|---|---|---|
| ш, ч | sh, ch | Reverse is ambiguous: s plus h is written sʼh (Исҳоқ, Isʼhoq) |
| ў, ғ | oʻ, gʻ | Apostrophe glyphs vary; Russian spellings turn ў into у (Ўткир, Уткир) |
| х, ҳ | x, h | Two letters; Russian romanisation gives kh (Xorazm, Khorezm) |
| е, э | ye or e, e | е is ye at word start and after vowels (ер, yer) |
| ц | s or ts | Russian loanwords (цирк, sirk) |
| ъ | ʼ | маълумот, maʼlumot |

Russian spellings also shift vowels in Uzbek names (Тошкент and Ташкент, Шоҳруҳ and Шахрух) and document Latin may drop apostrophes [U10]: transliteration aids search; PINFL decides identity.

| Element | Pattern | Rule |
|---|---|---|
| Order | Familiya, Ism, Otasining ismi (surname, given name, patronymic) | Documents and certificates; messages use the given name |
| Surname | -ov or -ova, -ev or -eva (Karimov, Karimova) | Form follows sex, so relatives differ; keep previous surnames for certificate matching (DNR-08) |
| Patronymic | Russian style (Karimovich, Karimovna) or Uzbek style (Karim oʻgʻli, son of Karim; Karim qizi, daughter of Karim) [U10] | Optional free text, never parsed; may be absent |

## 9. Date, time and numbers

| Item | Rule |
|---|---|
| Time zone | Asia/Tashkent, UTC+5, no daylight saving; deadlines, quiet hours, "today" and midnight expiries use it |
| Date | DD.MM.YYYY everywhere; long forms "13-oktabr, 2026-yil" and "13 октября 2026 г." [U11] |
| Time and week | 24-hour clock; weeks start on Monday |
| Numbers | Space between thousands, decimal comma: 1 360 000; 12,5 [U11] |
| Currency | Soʻm (UZS) in whole amounts: soʻm, сўм (uz-Cyrl), сум (ru) [U11] |
| Age | From birth date in local time; registration opens on the 18th birthday |

## 10. Public holidays and donor days

Labor Code Art. 208 lists the holidays; the government also shifts working days around them yearly [U12], so CFG-03 keeps a yearly calendar.

| Date | Day | Platform effect |
|---|---|---|
| 1 Jan | Yangi yil (New Year) | Holiday, low-supply window (GAM-09) |
| 8 Mar | Xalqaro xotin-qizlar kuni (Women's Day) | Holiday |
| 21 Mar | Navroʻz | Holiday, low-supply window |
| 9 May | Xotira va qadrlash kuni (Remembrance) | Holiday |
| 1 Sep | Mustaqillik kuni (Independence) | Holiday |
| 1 Oct | Oʻqituvchi va murabbiylar kuni (Teachers' Day) | Holiday |
| 8 Dec | Konstitutsiya kuni (Constitution) | Holiday |
| Movable | Ramazon hayiti, about 10 Mar 2027; Qurbon hayiti, about 16 May 2027 [U12] | Holidays announced yearly |
| Movable | Ramazon, about 8 Feb to 9 Mar 2027 [U12] | Evening sessions, fasting guidance (SCH-01, APT-04) |
| 14 Jun | World Blood Donor Day | Faxriy ceremony, honour lists (GMA-04) |
| Second week monthly | Qon donorligi haftaligi (Donor Week, PP-348) | Campaign rhythm (CNT-03) |
| February | "Biz donormiz!" (Yuksalish; 19-25 Feb 2025, all regions, walk-in) | Event template (SHD-07) |
| Recurring | Monthly "Together we save lives" campaign; workplace, military and police donor days (PP-19); "Mehr ulash" (Ministry of Justice, yearly; 1 Nov in 2024) | Campaign calendar, events (DRV-01) |

## 11. Replacement donation today

| Today | What Bedonor must respect |
|---|---|
| Hospitals ask families to bring donors (qarindosh donorlar) before surgery and in oncology and transplant care; relatives gave 85% of donations a decade ago, 50-70% now [U13] | A first-class case (SHD-06, REQ-05, MOD-06) |
| The relative donates at a station or hospital department, gets a certificate, and the hospital marks the patient's quota replenished [U13] | The centre confirms, credits and certifies each donation; the hospital is told by phone or printout at launch (MOD-02, PUB-10) |
| Blood need not match the patient and joins general supply; transfusion follows clinical need [U13] | Any group by default; requests say treatment never waits for donors (REQ-04) |
| Hospitals state a quota | Units stored, donors needed shown (OD-08) |
| Relatives elsewhere donate locally | Cross-centre crediting with hospital consent (OD-01) |
| Families sometimes pay strangers; stations once paid about 25-30 USD [U13] | No money between users, scam warnings, repeat "unknown relation" donors flagged (SAF-01) |
| Replacement donors are screened normally | Same rules; families hear only "could not donate today" |
| Policy favours voluntary donors; regular donors' families get free blood | Count as free donations (OD-02); pitch regular donation as family cover (GAM-07, REQ-08) |

## 12. Existing services and groups

| Service | Today | Implication |
|---|---|---|
| qonber.uz (RBTC) | Email-based form and registration without PINFL, consent or OTP; stock dates from July 2025 to October 2026 | Link to it; Bedonor adds freshness (STK-01) |
| Telegram and Facebook groups | Families post "qon kerak" (blood needed); hospital channels relay them; stations announce mobile teams [U14] | Intake of outside posts (TRS-05); official channels (§6) |
| Donortop.uz | Volunteer matching, stopped | No live competitor |
| 2GIS, Golden Pages, Top.uz | List stations | Keep listings consistent (CTR-01) |
| my.soliq.uz, dhp.uz | PINFL lookup by document and birth date; PINFL-keyed health platform | Help text (ACC-03); later cross-check (DEF-09) |
| "Qon xizmati" (PP-348, due 2023) | No launched system found [U14] | Coexist, do not duplicate |
| Blood-products accounting (PP-19) | Due 01.03.2027 | Consume or integrate (HOS-05, RPT-04) |

## 13. Cultural notes

| Topic | Note | Implication |
|---|---|---|
| Family | Families mobilise relatives and friends and post requests; elders often lack smartphones [U15] | Relationship and legal basis (PRV-05); proxy profiles (DPR-09); family link (REQ-05); compassionate closure (SHD-04) |
| Mahalla | About 3,000 residents each; not an administrative tier but the main mobilisation channel (PP-348) | Optional on profiles; mahalla teams and tops with minimum sizes (GRW-02, GAM-05) |
| Gender | Social media identities are 68% male; women have longer intervals and lower Hb thresholds; some prefer contact through family or female staff [U15] | Alias by default (DPR-08); safe message bodies, quiet hours (SHD-08); optional gender-adjusted tiers (GAM-02) |
| Ramadan | Many donors fast from dawn to sunset; supply drops [U15] | Evening sessions, fasting question (RUL-05), Ramadan challenges (GAM-09); never rule whether donating breaks the fast |
| Paid donation | Paid plasma is legal and pays up to about 400,000 soʻm; informal paid replacement persists; many feel donating "takes something away" | Paid chip, excluded from tops and Faxriy counts (OD-03); myths in the knowledge base (PUB-02); no cash rewards |
| Authority | Campaigns use officials, athletes, celebrities and religious leaders (PP-348) | Official, non-emotive voice (NTF-03) |

## 14. Unverified facts

1. [U1] PINFL digit layout and 7-3-1 check digit (one example tested). Owner: State Personalization Center.
2. [U2] Meal allowance of about 40,800 soʻm (computed).
3. [U3] The 2 republican stations, the Unified Donor Centre (the inventory's National Donor Centre), qonber.uz's 14 points. Owner: RBTC.
4. [U4] Seven station cities; Uzbek Cyrillic region spellings; SOATO as the district code source.
5. [U5] Operator code completeness; number reissue; shared phones.
6. [U6] Sender-name registration and template approval.
7. [U7] Login Widget and share-contact as usual local sign-in.
8. [U8] Landmark and quarter-based addressing.
9. [U9] 2026 alphabet letters and dates; Karakalpak letters; transliteration rules.
10. [U10] Patronymic styles; apostrophes dropped in document Latin.
11. [U11] Long date and number formats (check CLDR).
12. [U12] 2027 Islamic dates (arithmetic estimate); yearly shifted working days.
13. [U13] Replacement shares (85%, 70%, about 50% by source), quota and group mechanics, paid-donor market. Owner: RBTC.
14. [U14] Hospital channels relaying requests; "Qon xizmati" status.
15. [U15] Family, elder and gender contact preferences; Ramadan supply drop; religious views on donating while fasting.


---

> **Source document: docs/foundations/04-open-decisions-register.md** (extract)

# Open decisions register

Policy unknowns surfaced by the research and critiques. Each PRD links to the relevant row instead of guessing; the default is what the PRDs assume until the owner decides.

| ID | Decision | Owner | Default assumed in PRDs | Affects |
|---|---|---|---|---|
| OD-01 | Cross-centre crediting of replacement donations (relative donates at the regional station for a patient treated in Tashkent) | Ministry of Health / Republican Blood Transfusion Center | Allowed with hospital consent; crediting centre recorded on the ledger; case centre notified | SHD-06, MOD-02, MOD-03, RSP-04, HOS-04 |
| OD-02 | Whether replacement (relative) donations count toward regular-donor status (3 in 12 months) and its family entitlement | Ministry / RBTC | They are free donations and count; flagged for review | GAM-07, SHD-05, REQ-05 |
| OD-03 | Paid donations in tiers, leaderboards and honorary counts | Ministry / RBTC / product | In the ledger, excluded from leaderboards and Faxriy counts, shown with a 'paid' chip | SHD-05, GAM-02, GAM-05, GAM-06, CTR-05 |
| OD-04 | Private plasma centres on a platform aligned with voluntary-donation policy | Ministry / RBTC | Profile only; no request moderation, public need indicator, appeals or donor recruitment unless licensed for it | CTR-05, CTR-01, ONB-05 |
| OD-05 | Legal basis and payload for cross-centre deferral visibility | Ministry / State Personalization Center | Existence, class and end date only; reason stays with the issuing centre; until settled, 'deferred, contact issuing centre' | DEF-01, DNR-07, PRV-04, RPT-04 |
| OD-06 | Who may approve an urgent request when the centre is closed | RBTC with each centre | On-call centre moderator, then regional coordinator, then a platform moderator with the centre notified | MOD-07, TRS-02, CTR-04 |
| OD-07 | Auto-approval for desk-authored and verified-department requests | RBTC / product | Desk-authored requests approved on creation; department auto-approval is a per-centre setting | MOD-06, MOD-07, HOS-03 |
| OD-08 | Hospital quota semantics: units versus donors per component | Ministry / RBTC with hospitals | Quota stored in units; per-component conversion from the catalogue; family sees donors needed | SHD-03, SHD-06, REQ-01 |
| OD-09 | Legal form of electronic consent for health data (checkbox plus OTP versus e-signature) | Legal / State Personalization Center | Tiered consent: ordinary data before the first visit, written or e-signed health-data consent at the desk or via OneID | PRV-01, DNR-02, ACC-04 |
| OD-10 | Plasma quarantine duration and donor recall schedule for Uzbekistan | RBTC | Rule-profile parameters seeded with the 120/150/170-day schedule until confirmed | RUL-06, DEF-04, ELG-05 |
| OD-11 | Single map provider at launch | Product | Choose on regional coverage, licensing and cost; record criteria; fallback provider at V1 | SHD-02 |
| OD-12 | Statutory complaint and appeal response terms that apply to the operator entity | Legal | Configurable SLAs seeded with NHSBT-style values | USR-07 |
| OD-13 | Whether Bedonor is the donor system of record per centre type | RBTC with each centre | Record system for stations without a BECS and for hospital blood departments; engagement layer elsewhere | ONB-01, RPT-05, DEF-02, DNR-07 |
| OD-14 | Operator and processor roles for each data set and the processors list | Legal | Platform operates accounts, requests, pledges, recognition; centres operate medical records, deferrals, results; Telegram, SMS gateways, maps and OneID/MyID are processors | PRV-04, PRA-03, PRV-01 |
